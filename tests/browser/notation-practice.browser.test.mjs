import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Practice } from '../../components/learning.tsx';
import { generateFrom, grade, RULES } from '../../lib/exercises.ts';
import {
  paragraphAnchors,
  ruleKind,
  ruleTopic,
  topics,
  ruleLabels,
} from '../../lib/topics.ts';
import { pitchName } from '../../lib/notation.ts';
import { DRILL_STORAGE_KEY } from '../../lib/client-store.ts';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
function render(lang, topic = null) {
  if (!container) {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
  }
  return act(() => root.render(createElement(Practice, { lang, topic })));
}
async function unmount() {
  if (root) await act(() => root.unmount());
  root = null;
  container?.remove();
  container = null;
}
/**
 * The ledger deliberately outlives the component — that is the whole point of
 * it — so it also outlives a test. Every test that starts from nothing has to
 * clear it through the one control that clears it, which is the same path a
 * reader takes.
 */
async function fresh(lang, topic = null) {
  await render(lang, topic);
  await click('Start a new session');
}
afterEach(async () => {
  await unmount();
  sessionStorage.removeItem(DRILL_STORAGE_KEY);
  vi.restoreAllMocks();
  await page.viewport(1280, 900);
});

const click = (name) =>
  act(async () => page.getByRole('button', { name, exact: true }).click());
const answers = () => [
  ...container.querySelectorAll('.drill-question .answer-grid button'),
];
const prompt = () => container.querySelector('.exercise-prompt').textContent;
const rows = () => [...container.querySelectorAll('.ledger-row')];
const rowFor = (rule) => rows().find((row) => row.dataset.rule === rule);

for (const lang of ['en', 'ru', 'de']) {
  test(`Practice groups skills under localized topic headings and keeps scoped routes in ${lang}`, async () => {
    await render(lang);
    const expected = topics.filter((topic) =>
      RULES.some((rule) => ruleTopic[rule] === topic.id),
    );
    const groups = [...container.querySelectorAll('.ledger-group')];
    expect(groups).toHaveLength(expected.length);
    for (const [index, group] of groups.entries()) {
      const topic = expected[index];
      const heading = group.querySelector('h3');
      expect(heading.id).toBe(group.getAttribute('aria-labelledby'));
      expect(heading.textContent).toBe(topic.title[lang]);
      expect(heading.querySelector('a').getAttribute('href')).toBe(
        `#/${lang}/t/${topic.id}/drill`,
      );
      const groupRules = [...group.querySelectorAll('.ledger-row')].map(
        (row) => row.dataset.rule,
      );
      expect(groupRules).toEqual(
        RULES.filter((rule) => ruleTopic[rule] === topic.id),
      );
      for (const rule of groupRules) {
        expect(rowFor(rule).querySelector('.rule-name').textContent).toBe(
          ruleLabels[rule][lang],
        );
        expect(container.textContent).not.toContain(rule);
      }
    }
    await unmount();
    await render(lang, 'dots-ties');
    expect(container.querySelectorAll('.ledger-group')).toHaveLength(1);
    const label = topics.find((topic) => topic.id === 'dots-ties').title[lang];
    expect(
      container.querySelector('.drill-question .eyebrow').textContent,
    ).toBe(label);
    expect(container.querySelector('.drill-skill').textContent).toBe(
      ruleLabels['dot-adds-half'][lang],
    );
    expect(rows().map((row) => row.dataset.rule)).toEqual([
      ...paragraphAnchors['dots-ties'],
    ]);
  });
}

test('The drill asks, grades, explains and waits, and files the answer under the rule', async () => {
  // Start it on the first rule of the interleaved drill, whose seed and kind
  // the test can reproduce without reading them off the page it is testing.
  await fresh('en');
  const item = generateFrom(ruleKind[RULES[0]], 1, 1, 'en');
  expect(prompt()).toBe(item.prompt);
  const wrong = item.options.find((o) => o.tag !== 'correct');
  expect(grade(item, wrong.id).correct).toBe(false);

  const buttons = answers();
  expect(buttons).toHaveLength(item.options.length);
  await act(async () => {
    buttons[item.options.indexOf(wrong)].click();
  });
  const feedback = container.querySelector('.answer-feedback');
  expect(feedback.className).toContain('incorrect');
  expect(feedback.textContent.length).toBeGreaterThan(20);

  // Deleted, not restyled: no counter, no bar, no percentage anywhere.
  expect(container.querySelector('.score')).toBeNull();
  expect(container.querySelector('[role="progressbar"]')).toBeNull();
  expect(container.textContent).not.toMatch(/\d+\s*%/);

  // What replaces them is a row for the rule this item actually tested.
  const row = rowFor(item.rule);
  expect(row, `no ledger row for ${item.rule}`).toBeDefined();
  expect(row.querySelector('.ledger-tally').textContent).toBe(
    '1 question · 1 mistake',
  );
  expect(row.dataset.missed).toBe('yes');
  // Both exits, and the read one carries the rule as its anchor.
  const exits = [...row.querySelectorAll('.ledger-exits a')].map((a) =>
    a.getAttribute('href'),
  );
  expect(exits).toEqual([
    `#/en/t/${ruleTopic[item.rule]}/read~${item.rule}`,
    `#/en/t/${ruleTopic[item.rule]}/define`,
  ]);

  // Answering again before moving on must not be possible, and nothing
  // advances on its own: the explanation is the point of getting it wrong.
  expect(answers().every((b) => b.disabled)).toBe(true);
  await click('Next question');
  expect(prompt()).not.toBe(item.prompt);
  expect(container.querySelector('.answer-feedback')).toBeNull();
  expect(rowFor(item.rule).querySelector('.ledger-tally').textContent).toBe(
    '1 question · 1 mistake',
  );
});

test('The ledger names every rule of its scope, counts unasked ones honestly and survives leaving the lens', async () => {
  await fresh('en');
  expect(rows()).toHaveLength(RULES.length);
  // A rule nobody has been asked about says so rather than showing a zero,
  // which would read as a score of nothing.
  const untouched = rowFor('sign-stops-at-the-barline');
  expect(untouched.querySelector('.ledger-tally').textContent).toBe(
    'not yet asked',
  );
  expect(untouched.dataset.missed).toBeUndefined();
  // The weighting is stated once, and only once there is a miss to weight.
  expect(container.querySelector('.ledger-note')).toBeNull();

  const item = generateFrom(ruleKind[RULES[0]], 1, 1, 'en');
  const wrong = item.options.find((o) => o.tag !== 'correct');
  await act(async () => {
    answers()[item.options.indexOf(wrong)].click();
  });
  expect(container.querySelector('.ledger-note').textContent).toContain(
    'twice as often',
  );

  // The ledger lives above the lens: unmounting the drill, as a round trip to
  // the passage does, must not lose what the reader has done.
  await unmount();
  expect(sessionStorage.getItem(DRILL_STORAGE_KEY)).toContain(item.rule);
  await render('en');
  expect(rowFor(item.rule).querySelector('.ledger-tally').textContent).toBe(
    '1 question · 1 mistake',
  );

  // And one explicit control clears it. Nothing else does.
  await click('Start a new session');
  expect(rowFor(item.rule).querySelector('.ledger-tally').textContent).toBe(
    'not yet asked',
  );
  expect(sessionStorage.getItem(DRILL_STORAGE_KEY)).toBe('{}');
});

test('A topic scopes the drill to the rules that topic teaches', async () => {
  await fresh('en', 'dots-ties');
  const scoped = paragraphAnchors['dots-ties'];
  expect(scoped.length).toBeGreaterThan(1);
  expect(rows()).toHaveLength(scoped.length);
  expect(rows().map((row) => row.dataset.rule)).toEqual([...scoped]);
  // Fifteen questions is more than enough to leave the scope if it could.
  for (let i = 0; i < 15; i += 1) {
    const chosen = answers()[0];
    await act(async () => chosen.click());
    await click('Next question');
  }
  const asked = rows().filter(
    (row) => row.querySelector('.ledger-tally').textContent !== 'not yet asked',
  );
  expect(asked.length).toBeGreaterThan(0);
  expect(asked.length).toBeLessThanOrEqual(scoped.length);

  // Sound has its own study and must never draw or record a notation rule.
  await unmount();
  await render('en', 'sound');
  expect(rows()).toHaveLength(0);
  expect(container.querySelector('.foundation-study')).not.toBeNull();
  await act(() =>
    container.querySelector('.foundation-study .answer-grid button').click(),
  );
  expect(container.querySelector('.answer-feedback')).not.toBeNull();
  expect(rows()).toHaveLength(0);
  expect(
    [...container.querySelectorAll('.study-links a')].map((link) => link.hash),
  ).toEqual(['#/en/t/sound/read', '#/en/t/sound/play', '#/en/t/sound/define']);
});

test('Every rule produces an answerable question in all three languages', async () => {
  for (const lang of ['en', 'ru', 'de']) {
    for (const rule of RULES) {
      await render(lang, ruleTopic[rule]);
      expect(prompt().trim().length).toBeGreaterThan(0);
      const buttons = answers();
      if (!buttons.length) {
        const review = container.querySelector('.notation-response button');
        expect(review).not.toBeNull();
        await act(async () => review.click());
        expect(container.querySelector('.answer-feedback')).not.toBeNull();
        await unmount();
        continue;
      }
      expect(buttons.length).toBeGreaterThan(1);
      // Answer whatever is offered first: the point is that every rule can be
      // played through in every language, not which option is right.
      await act(async () => {
        buttons[0].click();
      });
      expect(container.querySelector('.answer-feedback')).not.toBeNull();
      await unmount();
    }
  }
});

test('An engraved question never reads its own answer out', async () => {
  // The staff names itself from the pitches it drew, which on a question is
  // the answer key. Every engraved kind has to override it.
  for (const rule of RULES) {
    await render('en', ruleTopic[rule]);
    const staff = container.querySelector('.drill-question svg.staff');
    if (staff) {
      const title = staff.querySelector('title').textContent;
      expect(title.length, `${rule} drew a staff with no name`).toBeGreaterThan(
        0,
      );
      const spoken = [
        ...container.querySelectorAll('.drill-question .answer-grid button'),
      ].map((b) => b.textContent.trim());
      for (const option of spoken)
        expect(
          title,
          `${rule}: the staff says “${title}”, which contains the option “${option}”`,
        ).not.toContain(option);
      expect(staff.querySelectorAll('line').length).toBeGreaterThanOrEqual(5);
    }
    await unmount();
  }
});

test('A sign that stops at the barline is drawn with the barline', async () => {
  await fresh('en', 'accidental-scope');
  const score = container.querySelector('.notation-figure svg');
  // The contextual score includes the signature and both sides of the boundary.
  expect(score.querySelectorAll('.measure').length).toBe(2);
  expect(score.querySelectorAll('.barLine path').length).toBeGreaterThan(0);
  expect(prompt().length).toBeGreaterThan(10);
  expect(answers().length).toBeGreaterThanOrEqual(2);
});

test('Typed and placed answers reach the ledger and reset for the next question', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0); // Keep this input-mode regression on the pitch rule.
  await fresh('en', 'staff');
  const first = generateFrom('read-pitch', 1, 1, 'en');
  const wrong = first.options.find((option) => option.id !== first.answer);
  await click('Type a name');
  await act(() =>
    page.getByRole('textbox', { name: 'Note name' }).fill(wrong.label),
  );
  await click('Check answer');
  expect(container.querySelector('.answer-feedback').className).toContain(
    'incorrect',
  );
  expect(container.querySelector('input').disabled).toBe(true);
  expect(
    rowFor('read-a-notated-pitch').querySelector('.ledger-tally').textContent,
  ).toBe('1 question · 1 mistake');

  await click('Next question');
  expect(container.querySelector('.answer-feedback')).toBeNull();
  await click('Type a name');
  expect(container.querySelector('input').value).toBe('');
  const second = container.querySelector('svg.staff');
  expect(second).not.toBeNull();
  await act(() =>
    page
      .getByRole('textbox', { name: 'Note name' })
      .fill(pitchName(first.staff.pitches[0], 'en')),
  );
  await click('Check answer');
  expect(
    rowFor('read-a-notated-pitch').querySelector('.ledger-tally').textContent,
  ).toMatch(/^2 questions · [12] mistakes?$/);

  await click('Next question');
  await click('Place on the staff');
  expect(
    container.querySelector('.staff-position [aria-pressed="true"]'),
  ).toBeNull();
  expect(
    page.getByRole('button', { name: 'Check answer' }).element().disabled,
  ).toBe(true);
  await click('Line 1');
  await click('Check answer');
  expect(
    rowFor('read-a-notated-pitch').querySelector('.ledger-tally').textContent,
  ).toMatch(/^3 questions/);
});

test('The ledger becomes a disclosure on a phone without the page scrolling sideways', async () => {
  await page.viewport(390, 844);
  await fresh('en');
  const ledger = container.querySelector('.drill-ledger');
  expect(ledger.tagName).toBe('DETAILS');
  expect(ledger.open).toBe(true);
  expect(getComputedStyle(ledger).position).toBe('static');
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
    window.innerWidth + 1,
  );
  // Closing it is the reader's call, and closing it hides the rows.
  await act(async () => {
    ledger.open = false;
  });
  expect(container.querySelector('.ledger-row').checkVisibility()).toBe(false);
});

test('A short excerpt records each note and preserves partial success in the ledger', async () => {
  await fresh('en', 'staff');
  await act(async () => answers()[0].click());
  vi.spyOn(Math, 'random').mockReturnValue(0.999);
  await click('Next question');
  // Successive questions start at different levels — `itemForRule` derives the
  // first level from the seed — so the second question is level 2, the mixed
  // pitch-and-rhythm excerpt, not the plain four-note bar of level 1. Deriving
  // the count from the item rather than writing it here keeps this test about
  // per-note recording instead of about how many notes the generator happens
  // to emit today.
  const item = generateFrom('short-excerpt', 2, 102, 'en');
  const total = item.parts.length;
  expect(total).toBeGreaterThan(4);
  const fields = [...container.querySelectorAll('.notation-response fieldset')];
  expect(fields).toHaveLength(total);
  for (let i = 0; i < total; i++) {
    const part = item.parts[i],
      option = part.options.find((o) =>
        i === 1 ? o.id !== part.answer : o.id === part.answer,
      );
    await act(async () =>
      [...fields[i].querySelectorAll('button')]
        .find((b) => b.textContent === option.label)
        .click(),
    );
  }
  // One deliberate miss, so the ledger must show every note asked and exactly
  // one wrong — partial success, not a pass/fail for the whole excerpt.
  expect(
    rowFor('read-a-short-excerpt').querySelector('.ledger-tally').textContent,
  ).toBe(`${total} questions · 1 mistake`);
  expect(
    container.querySelector('.notation-response [aria-live]').textContent,
  ).toContain(`${total - 1} / ${total}`);
});
