import { test, afterEach, expect, vi } from 'vitest';
import { page } from 'vitest/browser';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { ScalaLab } from '../../components/scala-lab.tsx';
import '../../app/globals.css';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root, container;
const find = (selector) => container.querySelector(selector);
const read = () => find('output').textContent;
const menu = (i) => container.querySelectorAll('select')[i];
const click = async (node) =>
  act(async () => page.elementLocator(node).click());
const scaleButton = (i) => container.querySelectorAll('fieldset button')[i];
const select = async (i, value) =>
  act(async () => {
    const el = menu(i);
    el.value = String(value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
async function open(lang = 'en', props = {}) {
  await page.viewport(360, 780);
  container = document.body.appendChild(document.createElement('main'));
  root = createRoot(container);
  await act(() => root.render(createElement(ScalaLab, { lang, ...props })));
}
afterEach(async () => {
  if (root) await act(() => root.unmount());
  container?.remove();
  container = root = null;
});
async function send(kind, file) {
  const input = find('input[accept=".' + kind + '"]');
  await act(async () => {
    Object.defineProperty(input, 'files', {
      configurable: true,
      value: file ? [file] : [],
    });
    input.dispatchEvent(new Event('change', { bubbles: true }));
    if (file instanceof File) await file.arrayBuffer();
  });
}
const fileOf = (text, name = 'example.scl') => new File([text], name);
const fits = () =>
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(361);

test('An octave and a tritave map the same key to different frequencies, never autoplaying a change', async () => {
  const listen = vi.fn().mockResolvedValue(),
    stopSound = vi.fn();
  await open('ru', { listen, stopSound });
  await select(3, 79);
  expect(read()).toContain('440 Гц');
  await select(0, 3);
  await click(scaleButton(2));
  expect(read()).toContain('660 Гц');
  expect(listen).not.toHaveBeenCalled();
  await click(find('.lesson-listen button'));
  expect(listen.mock.calls[0][0]).toMatchObject({
    wave: 'sine',
    duration: 4,
    spacing: 0,
    gain: 0.2,
  });
  expect(listen.mock.calls[0][0].frequencies[1]).toBeCloseTo(660);
  await select(2, 440);
  expect(stopSound).toHaveBeenCalled();
  expect(read()).toContain('1320 Гц');
  await select(1, 79);
  expect(read()).toContain('440 Гц');
  await select(3, 127);
  expect(find('.lesson-listen')).toBeNull();
  expect(container.textContent).toContain('2050 Гц');
  await click(scaleButton(7));
  expect(menu(0).value).toBe('2');
  expect(menu(3).value).toBe('71');
  expect(menu(2).value).toBe('220');
  expect(listen).toHaveBeenCalledOnce();
  fits();
});
test('A silent worked example has a real gap and an anchor different from its starting key', async () => {
  await open('de');
  await click(scaleButton(6));
  expect(menu(1).value).toBe('62');
  expect(menu(1).options[61].disabled).toBe(true);
  expect(read()).toContain('440 Hz');
  expect(find('tr[aria-current] th').textContent).toBe('60');
  await select(3, 61);
  expect(read()).toContain('Unbelegt');
  await select(3, 66);
  expect(read()).toContain('1100 Hz');
  expect(find('.lesson-listen')).toBeNull();
  await click(find('summary'));
  fits();
});
test('Local files work independently. An invalid replacement leaves the current result readable', async () => {
  await open();
  await click(find('summary'));
  await send('scl', undefined);
  expect(find('[role=alert]')).toBeNull();
  await send('scl', fileOf(new Uint8Array([0xe9, 10, 49, 10, 51])));
  await expect.poll(() => find('h3').textContent).toBe('é');
  await select(3, 61);
  expect(read()).toContain('660 Hz');
  await send('kbm', fileOf('0\n58\n72\n60\n61\n440\n0', 'degrees.kbm'));
  await expect.poll(() => read()).toContain('440 Hz');
  await select(3, 62);
  expect(read()).toContain('1320 Hz');
  await send('scl', fileOf('! extra\nBad\n1\n4/0\n'));
  await expect
    .poll(() => find('[role=alert]')?.textContent)
    .toContain('Line 4');
  expect(read()).toContain('1320 Hz');
  await send('kbm', fileOf('2\n0\n127\n60\n61\n440\n0\n0\nx', 'gap.kbm'));
  await expect
    .poll(() => find('[role=alert]')?.textContent)
    .toContain('reference key');
  expect(read()).toContain('1320 Hz');
  await send('scl', fileOf('x'.repeat(65537)));
  expect(find('[role=alert]').textContent).toContain('64 KiB');
  await send('scl', fileOf('\n1\n120000.'));
  await expect.poll(() => find('h3').textContent).toBe('Untitled scale');
  expect(find('[role=alert]')).toBeNull();
  expect(read()).toContain('Outside display range');
  expect(find('tr[aria-current]').textContent).toContain('—');
  fits();
});
test('Reset wins over a late local read or failure and a fresh file can still be selected', async () => {
  await open();
  await click(find('summary'));
  await send('scl', {
    size: 5,
    arrayBuffer: async () => {
      throw new Error('device');
    },
  });
  expect(find('[role=alert]').textContent).toContain('Could not read');
  for (const fail of [false, true]) {
    let resolve, reject;
    const pending = new Promise((ok, no) => {
      resolve = ok;
      reject = no;
    });
    await send('scl', { size: 20, arrayBuffer: () => pending });
    expect(find('input').disabled).toBe(true);
    expect(read()).toContain('Reading');
    await click(scaleButton(7));
    await act(async () => {
      if (fail) reject(new Error('late'));
      else resolve(new TextEncoder().encode('Late\n1\n3'));
      await pending.catch(() => {});
    });
    expect(find('h3').textContent).toContain('19');
    expect(find('input').disabled).toBe(false);
    expect(find('[role=alert]')).toBeNull();
  }
});
