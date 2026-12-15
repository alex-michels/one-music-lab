import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { after } from 'node:test';
import { chromium, firefox, webkit } from 'playwright';
import { startPreview } from '../scripts/local-preview.mjs';

const { server, origin } = await startPreview({ port: 0 });
after(() => new Promise((resolve) => server.close(resolve)));

// Register all top-level cases before yielding. The test runner owns their
// completion and invokes the shared teardown when the last one finishes.
void test('Language addresses load a localized document before JavaScript', async () => {
  const config = await readFile('deploy/Caddyfile.private', 'utf8');
  const routes = new Map(
    [
      ...config.matchAll(
        /^\s*rewrite \/(en|ru|de) \/((?:en|ru|de)\.html)\s*$/gm,
      ),
    ].map(([, lang, file]) => [lang, file]),
  );
  for (const lang of ['en', 'ru', 'de']) {
    const response = await fetch(`${origin}/${lang}`);
    assert.equal(response.status, 200, lang);
    const body = await response.text();
    assert.match(body, new RegExp(`<html lang="${lang}"`));
    assert.ok(routes.has(lang), `Private server missing /${lang}`);
    assert.equal(
      body,
      await readFile(`dist/client/${routes.get(lang)}`, 'utf8'),
    );
  }
});

const ready = (page) =>
  page.locator('[data-slot="sidebar-wrapper"][aria-busy="false"]').waitFor();

async function journey(page) {
  const address = '/en#/en/t/staff/read';
  await page.goto(origin + address);
  await ready(page);
  const heading = page.getByRole('heading', { level: 1 });
  assert.equal(await heading.textContent(), 'Five lines, four spaces');
  await page.locator('.lesson-article').waitFor();
  await page.reload();
  await ready(page);
  assert.equal(page.url(), origin + address);

  async function move(lang, view) {
    const hash = `#/${lang}/t/staff/${view}`;
    const link = page.locator(`.lens-rail a[href="${hash}"]`);
    await link.press('Enter');
    await page.waitForURL(origin + '/en' + hash);
    await page.locator('h1:focus').waitFor();
    assert.equal(await link.getAttribute('aria-current'), 'page');
  }
  async function language(lang, view, title) {
    await page
      .getByRole('button', { name: lang.toUpperCase(), exact: true })
      .press('Space');
    await page.waitForURL(`${origin}/en#/${lang}/t/staff/${view}`);
    await page.locator(`html[lang="${lang}"]`).waitFor();
    assert.equal(await heading.textContent(), title);
  }

  await move('en', 'play');
  await page
    .getByRole('button', { name: 'Line 1', exact: true })
    .press('Space');
  const note = page.locator('.note-name');
  assert.equal(await note.textContent(), 'E4');
  await language('ru', 'play', 'Пять линеек, четыре промежутка');
  assert.equal(await note.textContent(), 'ми, первая октава');
  await move('ru', 'drill');
  await page.locator('.drill-question').waitFor();
  await page.locator('.practice-hints button').press('Enter');
  await page.locator('.practice-hints li').waitFor();
  await move('ru', 'define');
  await page
    .locator('.term-row')
    .filter({ hasText: /^Линейка/ })
    .press('Enter');
  const entry = page.locator('.term-entry');
  const permalink = entry.locator('a[href$="/define~Staff%20line"]');
  await permalink.press('Enter');
  await page.waitForURL(`${origin}/en#/ru/t/staff/define~Staff%20line`);
  await page.reload();
  await ready(page);
  assert.equal(await entry.locator('h2').textContent(), 'Линейка');
  await language(
    'de',
    'define~Staff%20line',
    'Fünf Linien, vier Zwischenräume',
  );
  assert.equal(await entry.locator('h2').textContent(), 'Notenlinie');
  await entry.locator('button.text-button').press('Enter');
  await page.locator('.lesson-article').waitFor();
  assert.equal(page.url(), `${origin}/en#/de/t/staff/read`);
  await page.goBack();
  await entry.getByRole('heading', { name: 'Notenlinie' }).waitFor();
  await page.goForward();
  await page.locator('.lesson-article').waitFor();
  await move('de', 'play');
  assert.equal(await note.textContent(), 'e′');
}

async function unavailableAudio(page) {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'AudioContext', { value: undefined });
  });
  await page.goto(`${origin}/ru#/ru/t/sound/play`);
  await ready(page);
  const field = page.locator('#frequency');
  assert.equal(await field.inputValue(), '220');
  for (const [draft, key, expected] of [
    ['19', 'Tab', '20'],
    ['99999', 'Enter', '20000'],
    ['432.5', 'Tab', '432.5'],
    ['', 'Enter', '432.5'],
  ]) {
    await field.fill(draft);
    await field.press(key);
    assert.equal(await field.inputValue(), expected);
  }
  const alert = page.getByRole('alert');
  assert.equal(await alert.count(), 0);
  await page.getByRole('button', { name: /Слушать тон/ }).press('Enter');
  assert.match(await alert.textContent(), /Звук не запустился/);
  await page.getByRole('button', { name: 'DE', exact: true }).press('Space');
  assert.match(await alert.textContent(), /Wiedergabe konnte nicht starten/);
  assert.equal(await field.inputValue(), '432.5');
  await page.locator('.lens-rail a[href$="/read"]').press('Enter');
  await page.locator('.lesson-article').waitFor();
  assert.equal(await alert.count(), 0);
}

// Keep the app's oscillators, envelopes, clock and real sample stream. Only
// the output is intercepted, immediately before the speakers, and muted.
function observeOutput() {
  if (!window.AudioContext) return;
  window.AudioContext = class extends AudioContext {
    constructor(...args) {
      super(...args);
      const meter = this.createAnalyser();
      meter.fftSize = 4096;
      const mute = this.createGain();
      mute.gain.value = 0;
      meter.connect(mute).connect(super.destination);
      window.output = meter;
      Object.defineProperty(this, 'destination', { value: meter });
    }
  };
  window.measure = () => {
    const meter = window.output;
    const samples = new Float32Array(meter.fftSize);
    meter.getFloatTimeDomainData(samples);
    const rises = [];
    for (let i = 1; i < samples.length; i++)
      if (samples[i - 1] <= 0 && samples[i] > 0) rises.push(i);
    return {
      peak: Math.max(...samples.map(Math.abs)),
      hz:
        ((rises.length - 1) * meter.context.sampleRate) /
        (rises.at(-1) - rises[0]),
      time: meter.context.currentTime,
    };
  };
}

async function sound(page, t) {
  await page.addInitScript(observeOutput);
  await page.goto(`${origin}/#/en/t/sound/play`);
  await ready(page);
  if (!(await page.evaluate(() => Boolean(window.AudioContext)))) {
    assert.equal(page.context().browser().browserType().name(), 'webkit');
    return t.skip('No Web Audio in this Playwright build');
  }
  assert.equal(await page.evaluate(() => Boolean(window.output)), false);
  const play = page.getByRole('button', { name: /Play tone/ });
  const audible = async (target) => {
    await page.getByRole('button', { name: /Stop tone/ }).waitFor();
    await page.waitForFunction((hz) => {
      const { peak, hz: actual } = window.measure();
      return peak > 0.001 && peak < 1 && Math.abs(actual - hz) < 1;
    }, target);
  };
  const silent = async () => {
    const end = await page.evaluate(() => window.measure().time + 0.25);
    await page.waitForFunction((time) => window.measure().time > time, end);
    assert.ok(await page.evaluate(() => window.measure().peak < 0.00001));
  };
  await play.press('Space');
  await audible(220);
  await page.getByRole('button', { name: 'One octave up' }).press('Enter');
  await audible(440);
  await page.keyboard.press('Escape');
  await play.waitFor();
  await silent();

  // Hold a real resume() result until after Escape. A late start would
  // leave a sustained 440 Hz signal even though the user requested silence.
  await page.evaluate(() => {
    const context = window.output.context;
    const resume = context.resume.bind(context);
    context.resume = async () => {
      await resume();
      await new Promise((resolve) => {
        window.releaseStart = resolve;
      });
    };
  });
  await play.press('Enter');
  await page.waitForFunction(() => Boolean(window.releaseStart));
  await page.keyboard.press('Escape');
  await page.evaluate(() => {
    delete window.output.context.resume;
    window.releaseStart();
  });
  await silent();
  await play.waitFor();

  await play.click();
  await audible(440);
  // Headless tabs need not report backgrounding when focus moves. Supply
  // that event explicitly, then measure the actual release in the graph.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {
      value: true,
      configurable: true,
    });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await play.waitFor();
  await silent();
  await play.press('Enter');
  await audible(440);
  await page.locator('.lens-rail a[href$="/read"]').press('Enter');
  await page.locator('.lesson-article').waitFor();
  await silent();
}

async function dictation(page) {
  await page.addInitScript(observeOutput);
  await page.goto(`${origin}/ru#/ru/t/beat-division/read`);
  await ready(page);
  const editor = page.locator('.rhythm-dictation');
  await editor.waitFor();
  assert.equal(await page.evaluate(() => Boolean(window.output)), false);
  assert.equal(await editor.locator('.rhythm-diagram').count(), 0);
  const button = (name) => editor.getByRole('button', { name, exact: true });
  await button('Слушать пример').press('Enter');
  if (await page.evaluate(() => Boolean(window.AudioContext))) {
    // Exclude the two higher count-in clicks. Require the actual bar tone.
    await page.waitForFunction(() => {
      if (!window.output) return false;
      const { peak, hz } = window.measure();
      return peak > 0.001 && peak < 1 && Math.abs(hz - 440) < 1;
    });
    await page.keyboard.press('Escape');
    await editor.locator('[aria-pressed=true]').waitFor({ state: 'detached' });
    const later = await page.evaluate(() => window.measure().time + 0.35);
    await page.waitForFunction((time) => window.measure().time > time, later);
    assert.ok(await page.evaluate(() => window.measure().peak < 0.00001));
  } else {
    await editor.getByRole('alert').waitFor();
  }
  await editor
    .getByRole('checkbox', { name: 'Показать схему примера' })
    .press('Space');
  assert.equal(await editor.locator('.rhythm-diagram circle').count(), 3);
  await button('Проверить такт').press('Enter');
  const feedback = editor.locator('.rhythm-feedback:focus');
  assert.match(await feedback.textContent(), /2-ю долю/);
  const second = editor.getByRole('combobox', { name: 'Вторая доля' });
  await second.selectOption('pair');
  await page.getByRole('button', { name: 'DE', exact: true }).press('Space');
  await page.locator('html[lang="de"]').waitFor();
  assert.equal(
    await editor.getByRole('combobox', { name: 'Zweiter Schlag' }).inputValue(),
    'pair',
  );
  assert.match(
    await editor.locator('.rhythm-diagram figcaption').textContent(),
    /Dauer/,
  );
  await page.getByRole('button', { name: 'RU', exact: true }).press('Space');
  await page.locator('html[lang="ru"]').waitFor();
  assert.equal(await second.inputValue(), 'pair');
  await button('Проверить такт').press('Enter');
  assert.match(await feedback.textContent(), /^Верно\./);
  await page.locator('.lens-rail a[href$="/drill"]').press('Enter');
  await page.locator('.drill-question').waitFor();
  await editor.waitFor();
  assert.equal(await editor.locator('.rhythm-feedback').textContent(), '');
  await button('Следующий такт →').press('Enter');
  assert.match(await editor.locator('h2:focus').textContent(), /2\/16/);
}

// Walk the shipped catalogue, so a missing chapter link cannot hide behind
// a test fixture that only knows about one example from each subject.
void test('All lessons open in each of the four views in all three languages', async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block',
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin)
      return route.continue();
    errors.push(route.request().url());
    return route.abort();
  });
  page.setDefaultTimeout(15000);
  const views = {
    read: '.lesson-article .lesson-goal',
    play: '.experiment-brief',
    drill: '.drill-question, .foundation-study',
    define: '.term-entry h2',
  };
  for (const lang of ['ru', 'de', 'en']) {
    await page.goto(`${origin}/${lang}#/${lang}/read`);
    await ready(page);
    await page.locator('.course-home .chapter-lessons').first().waitFor();
    const lessons = await page
      .locator('.course-home .chapter-lessons > li > a')
      .evaluateAll((links) =>
        links.map((link) => ({ hash: link.hash, title: link.textContent })),
      );
    assert.equal(lessons.length, 43);
    assert.equal(new Set(lessons.map(({ hash }) => hash)).size, lessons.length);
    for (const { hash, title } of lessons) {
      assert.match(hash, new RegExp(`^#/${lang}/t/[a-z-]+/read$`));
      for (const [lens, selector] of Object.entries(views)) {
        const address = hash.replace(/read$/, lens);
        await page.goto(`${origin}/${lang}${address}`);
        await page
          .locator(`.lens-rail [href="${address}"][aria-current="page"]`)
          .waitFor();
        await page.locator(selector).first().waitFor();
        if (lens === 'read') {
          const sources = page.locator('.lesson-sources');
          await sources.locator('summary').press('Enter');
          await sources.locator('li a.source-link').first().waitFor();
          assert.ok(await sources.locator('li p').count(), address);
        }
        assert.equal(await page.locator('h1').textContent(), title, address);
        assert.equal(
          await page.locator('html').getAttribute('lang'),
          lang,
          address,
        );
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          true,
          address,
        );
        if (
          lens === 'drill' &&
          (await page.locator('.foundation-study').count())
        ) {
          await page
            .locator('.foundation-study .answer-grid button')
            .first()
            .press('Enter');
          await page.locator('.foundation-study .answer-feedback').waitFor();
          const result = page.locator(
            '.foundation-study .answer-feedback:focus',
          );
          await result.waitFor();
          const correct = page
            .locator('.foundation-study .answer-correct > span')
            .first();
          assert.ok(
            (await result.textContent()).includes(await correct.textContent()),
            address,
          );
          assert.equal(
            await page.locator('.foundation-study .answer-correct').count(),
            1,
          );
          await page
            .locator('.foundation-study .primary-button')
            .press('Enter');
          await page
            .locator('.foundation-study .exercise-prompt:focus')
            .waitFor();
          assert.equal(
            await page.locator('.foundation-study .answer-feedback').count(),
            0,
            address,
          );
        }
      }
    }
  }
  assert.deepEqual(errors, []);
});

for (const engine of [chromium, firefox, webkit]) {
  void test(engine.name(), async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    for (const [name, run] of [
      [
        'A staff note survives all four views, language switches and reload',
        journey,
      ],
      ['Numeric boundaries and an unavailable audio device', unavailableAudio],
      [
        'Dictation with audio or the silent diagram, correction and a new bar',
        dictation,
      ],
      [
        'User activation, octave doubling, Escape, hiding and navigation',
        sound,
      ],
    ]) {
      await t.test(name, async (subtest) => {
        const page = await browser.newPage({ serviceWorkers: 'block' });
        subtest.after(() => page.close());
        page.setDefaultTimeout(10_000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.route('**/*', (route) => {
          if (new URL(route.request().url()).origin === origin)
            return route.continue();
          errors.push('Unexpected request outside the local artifact');
          return route.abort();
        });
        await run(page, subtest);
        assert.deepEqual(errors, []);
      });
    }
  });
}
