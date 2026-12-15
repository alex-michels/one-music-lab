import { afterEach, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { EncodingLab } from '../../components/encoding-lab.tsx';
import { glyphs } from '../../lib/glyphs.ts';
import { exchange } from '../../lib/score-exchange.ts';
import '../../app/globals.css';

vi.mock('../../lib/score-exchange.ts', { spy: true });

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
async function render(lang = 'en', props = {}) {
  container ??= document.body.appendChild(document.createElement('main'));
  root ??= createRoot(container);
  await act(() => root.render(createElement(EncodingLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
const find = (s) => container.querySelector(s);
const all = (s) => [...container.querySelectorAll(s)];
const select = (i) =>
  act(async () => page.elementLocator(find('select')).selectOptions(String(i)));
const click = (s) => act(async () => page.elementLocator(find(s)).click());
const input = () => find('textarea').value;
const status = () => find('output').textContent;
const result = () => find('table').textContent;
const exported = (format) =>
  decodeURIComponent(
    find('a[download="bar.' + format + '"]').href.split(',')[1],
  );
const shapes = (g) =>
  all('figure path').filter((p) => p.getAttribute('d') === g);
const positions = () => all('figure g').map((g) => g.getAttribute('transform'));
const edit = (text) =>
  act(async () => {
    const el = find('textarea');
    Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      'value',
    ).set.call(el, text);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
async function upload(file) {
  const picker = find('input[type=file]');
  const items = new DataTransfer();
  let reading;
  if (file) {
    items.items.add(file);
    const read = file.arrayBuffer.bind(file);
    vi.spyOn(file, 'arrayBuffer').mockImplementation(() => {
      reading = read();
      return reading;
    });
  }
  await act(async () => {
    picker.files = items.files;
    picker.dispatchEvent(new Event('change', { bubbles: true }));
    if (reading) await reading;
  });
}
test('A failed round-trip report blocks both downloads while preserving the original bar for inspection.', async () => {
  await render();
  const source = input();
  const table = result();
  expect(all('a[download]')).toHaveLength(2);
  // Simulate a converter reporting a changed pitch. A valid input alone
  // cannot cause a mismatch in this lossless one-bar profile.
  vi.mocked(exchange).mockReturnValueOnce({
    text: source.replace('<step>G', '<step>A'),
    matches: false,
  });
  await click('input[type=checkbox]');
  expect(find('strong').textContent).toBe('Mismatch');
  expect(all('a[download]')).toHaveLength(0);
  expect(input()).toBe(source);
  expect(result()).toBe(table);
  await click('.primary-button');
  expect(find('strong').textContent).toBe('Match');
  expect(all('a[download]')).toHaveLength(2);
});
test('A sixteenth on the middle staff line carries two upward-facing flags at the lower end of its downward stem.', async () => {
  await render();
  await select(1);
  await edit(
    input()
      .replace('<step>A</step>', '<step>B</step>')
      .replace(
        '<step>B</step><alter>-1</alter>',
        '<step>A</step><alter>-1</alter>',
      ),
  );
  await click('.primary-button');
  expect(status()).toContain('Imported');
  const group = all('figure g')[1];
  const stem = group.querySelector('line');
  expect(stem.y2.baseVal.value).toBe(35);
  const flags = shapes(glyphs.flag8thUp);
  expect(flags).toHaveLength(2);
  expect(flags.every((flag) => flag.parentNode === group)).toBe(true);
  expect(
    flags.map((flag) => flag.transform.baseVal.getItem(0).matrix.f),
  ).toEqual([35, 27]);
  expect(
    flags.every((flag) => flag.transform.baseVal.getItem(1).matrix.d > 0),
  ).toBe(true);
});
test('A complete silent reading and spacing exercise fits Russian, German and English. Dots, flags and cancellations are visible and described.', async () => {
  await page.viewport(320, 840);
  await render('ru');
  expect(find('.lesson-listen')).toBeNull();
  expect(status()).toContain('Принято локально');
  expect(find('tbody i').textContent).toBe('фа-диез');
  expect(result()).toContain('Бекар');
  expect(result()).toContain('Восьмая с точкой');
  expect(find('figcaption').textContent).toContain('6 + 2 + 8 = 16');
  expect(shapes(glyphs.accidentalSharp)).toHaveLength(1);
  expect(shapes(glyphs.accidentalNatural)).toHaveLength(1);
  expect(shapes(glyphs.flag8thUp)).toHaveLength(3);
  expect(all('figure circle')).toHaveLength(1);
  const notes = result(),
    before = positions(),
    file = exported('musicxml');
  await click('input[type=checkbox]');
  expect(positions()).not.toEqual(before);
  expect(result()).toBe(notes);
  expect(exported('musicxml')).toBe(file);
  expect(find('figcaption').textContent).toContain('Равные промежутки');
  await select(1);
  expect(shapes(glyphs.accidentalFlat)).toHaveLength(1);
  expect(all('figure circle').map((dot) => dot.cy.baseVal.value)).toEqual([
    -5, -5,
  ]);
  expect(all('figure line').map((line) => line.y2.baseVal.value)).toEqual([
    35, -35,
  ]);
  expect(find('figcaption').textContent).toContain('14 + 2 = 16');
  await render('de');
  expect(result()).toContain('Doppelt punktierte Viertel');
  expect(status()).toContain('Lokal übernommen');
  await click('summary');
  expect(find('details').open).toBe(true);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  await select(2);
  expect(shapes(glyphs.accidentalSharp)).toHaveLength(1);
  expect(result()).toContain('Ohne Zeichen');
  await select(3);
  expect(find('figure path[d="M-10 0H10"]')).not.toBeNull();
  expect(result()).toContain('cis′');
  expect(result()).toContain('des′');
  await render('en');
  expect(result()).toContain('Quarter');
  expect(find('strong').textContent).toBe('Match');
});
test('Reopen both generated files. XML is well formed, has the intended hierarchy and carries the repeated pitch without a second printed sharp.', async () => {
  await render();
  await select(2);
  const previous = result(),
    music = exported('musicxml'),
    mei = exported('mei');
  const parser = new DOMParser();
  const part = parser.parseFromString(music, 'application/xml');
  const book = parser.parseFromString(mei, 'application/xml');
  expect(part.documentElement.localName).toBe('score-partwise');
  expect(part.querySelectorAll('part > measure > note')).toHaveLength(3);
  expect(part.querySelectorAll('note > accidental')).toHaveLength(2);
  expect(book.documentElement.namespaceURI).toBe(
    'http://www.music-encoding.org/ns/mei',
  );
  expect(book.getElementsByTagName('note')[1].getAttribute('accid.ges')).toBe(
    's',
  );
  expect(book.querySelector('meiHead fileDesc title').textContent).toBe(
    'Music',
  );
  await click('fieldset button:last-child');
  expect(input()).toBe(mei);
  expect(status()).toContain('MEI');
  await select(1);
  expect(input()).toContain('dots="2"');
  await upload(new File([music], 'bar.musicxml'));
  expect(input()).toBe(music);
  expect(exported('mei')).toBe(mei);
  expect(result()).toBe(previous);
  await select(3);
  await upload(new File([mei], 'bar.mei'));
  expect(exported('musicxml')).toBe(music);
  expect(result()).toBe(previous);
  await click('.secondary-button');
  expect(input()).toBe(music);
  await upload();
  expect(input()).toBe(music);
});
test('Repair all three flawed examples. Editing hides downloads until the bar passes validation.', async () => {
  await render();
  const original = result();
  await select(4);
  expect(status()).toContain('Note 1');
  expect(status()).toContain('dotted eighth');
  expect(result()).toBe(original);
  expect(all('a[download]')).toHaveLength(0);
  await edit(input().replace('duration>4', 'duration>6'));
  expect(status()).toContain('Draft only');
  expect(all('a[download]')).toHaveLength(0);
  await click('.primary-button');
  expect(all('a[download]')).toHaveLength(2);
  await select(5);
  expect(status()).toContain('exactly 16 units');
  await edit(input().replace('dur="8"', 'dur="16"'));
  await click('.primary-button');
  expect(result()).toContain('Double-dotted quarter');
  await select(6);
  expect(status()).toContain('Note 3');
  expect(status()).toContain('cancellation');
  expect(result()).toContain('Double-dotted quarter');
  await edit(
    input().replace(
      '</type></note>\n  </measure>',
      '</type><accidental>natural</accidental></note>\n  </measure>',
    ),
  );
  await click('.primary-button');
  expect(result()).toBe(original);
});

test('Reject large, binary and unsupported local files. A pasted tag stays plain text. A new complete bar can then replace the previous one.', async () => {
  await render();
  const original = result(),
    backing = exported('mei');
  await upload(new File(['x'.repeat(8193)], 'large.xml'));
  expect(status()).toContain('8192');
  await upload(new File([Uint8Array.of(255, 254)], 'binary.mei'));
  expect(status()).toContain('UTF-8');
  for (const [text, reason] of [
    ['<!DOCTYPE mei><mei/>', 'entities'],
    ['<score/>', 'score-partwise'],
    [backing.replace('pname="f"', 'pname="f" custom="1"'), 'template'],
    [
      backing.replace('<layer n="1">', '<layer n="1"><span id="foreign"/>'),
      'template',
    ],
  ]) {
    await upload(new File([text], 'invalid.xml'));
    expect(input()).toBe(text);
    expect(status()).toContain(reason);
    expect(result()).toBe(original);
    expect(find('#foreign')).toBeNull();
    expect(find('a[download]')).toBeNull();
  }
  await edit(
    backing.replace(
      /<note .*\/>(?:\s*<note .*\/>){2}/u,
      '<note dur="2" pname="c" oct="4"/>',
    ),
  );
  await click('.primary-button');
  expect(result()).toContain('Half');
  expect(shapes(glyphs.noteheadHalf)).toHaveLength(1);
  expect(all('tbody tr')).toHaveLength(1);
  expect(exported('musicxml')).toContain('<duration>16</duration>');
});
test('Sound is opt-in. Changing layout leaves the sound alone. Accepting a different line stops the current example.', async () => {
  const props = { listen: vi.fn().mockResolvedValue(), stopSound: vi.fn() };
  await render('en', props);
  expect(props.listen).not.toHaveBeenCalled();
  await click('.listen-button');
  expect(props.listen.mock.calls[0][0].total).toBe(1);
  await click('input[type=checkbox]');
  expect(props.stopSound).not.toHaveBeenCalled();
  await select(1);
  expect(props.stopSound).toHaveBeenCalledTimes(1);
  expect(props.listen).toHaveBeenCalledTimes(1);
});
