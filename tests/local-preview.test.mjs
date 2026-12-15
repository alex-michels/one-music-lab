import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { runPreview, startPreview } from '../scripts/local-preview.mjs';

const entry = fileURLToPath(
  new URL('../scripts/local-preview.mjs', import.meta.url),
);
const script = '/_next/static/chunks/index-Abcd_123.js';
const dynamic = '/_next/static/chunks/lazy-yk94I-xQ.js';
const style = '/_next/static/css/index.E23K7mtl.css';
const page = (lang) =>
  `<html lang="${lang}"><link href="${style}"><script src="${script}"></script></html>`;
let project, root, server;
beforeEach(async () => {
  project = await mkdtemp(join(tmpdir(), 'oml-preview-'));
  root = join(project, 'dist/client');
});
afterEach(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  server = undefined;
  await rm(project, { recursive: true, force: true });
});

async function build() {
  await mkdir(join(root, '_next/static/chunks'), { recursive: true });
  await mkdir(join(root, '_next/static/css'));
  await writeFile(join(root, 'favicon.svg'), '<svg/>');
  await writeFile(
    join(root, 'met-96-32-8.jpg'),
    Buffer.from([255, 216, 255, 217]),
  );
  for (const file of ['index', 'en', 'ru', 'de'])
    await writeFile(join(root, file + '.html'), page(file));
  await writeFile(join(root, script), 'import("./lazy-yk94I-xQ.js")');
  await writeFile(join(root, dynamic), "import './index-Abcd_123.js'");
  await writeFile(join(root, style), 'p{color:green}');
}

async function open() {
  const preview = await startPreview({ project, port: 0 });
  server = preview.server;
  return preview.origin;
}

test('The learning command prints a working Russian route and binds only to IPv4 loopback', async () => {
  await build();
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  server = await runPreview(entry, { project, port: 0 });
  const { address, port } = server.address();
  expect(address).toBe('127.0.0.1');
  const origin = `http://${address}:${port}`;
  expect(log).toHaveBeenCalledWith(
    expect.stringContaining(`${origin}/ru#/ru/read`),
  );
  for (const path of ['/', '/en', '/ru', '/de']) {
    const response = await fetch(origin + path + '?local=1');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/html; charset=utf-8',
    );
    expect(await response.text()).toBe(page(path.slice(1) || 'index'));
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('content-security-policy')).toContain(
      "connect-src 'self'",
    );
    expect(response.headers.get('set-cookie')).toBeNull();
  }
  // The preview serves its in-memory snapshot even after a later build.
  await writeFile(join(root, style), 'replacement');
  for (const [path, type, content] of [
    ['/favicon.svg', 'image/svg+xml', '<svg/>'],
    [script, 'text/javascript', 'import("./lazy-yk94I-xQ.js")'],
    [dynamic, 'text/javascript', "import './index-Abcd_123.js'"],
    [style, 'text/css', 'p{color:green}'],
  ]) {
    const response = await fetch(origin + path);
    expect(response.headers.get('content-type')).toBe(type);
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(await response.text()).toBe(content);
  }
  const head = await fetch(origin + style, { method: 'HEAD' });
  expect(head.status).toBe(200);
  expect(head.headers.get('content-length')).toBe('14');
  expect(await head.text()).toBe('');
  await expect(startPreview({ project, port })).rejects.toMatchObject({
    code: 'EADDRINUSE',
  });
});

test('Only the named facsimile is served, byte for byte, and a missing image prevents a broken course', async () => {
  await build();
  await writeFile(join(root, 'other.jpg'), 'private');
  const origin = await open();
  await rm(join(root, 'met-96-32-8.jpg'));
  const response = await fetch(origin + '/met-96-32-8.jpg');
  expect(response.headers.get('content-type')).toBe('image/jpeg');
  expect(new Uint8Array(await response.arrayBuffer())).toEqual(
    Uint8Array.from([255, 216, 255, 217]),
  );
  expect((await fetch(origin + '/other.jpg')).status).toBe(404);
  await expect(open()).rejects.toThrow('npm run build:static');
});

test('Only linked assets are reachable and unknown paths never receive the app', async () => {
  await build();
  for (const extra of [
    '.env',
    'source.ts',
    'index.html.map',
    '_next/static/chunks/unlinked-12345678.js',
    '_next/static/chunks/.hidden-12345678.js',
    '_next/static/chunks/index-Abcd_123.js.map',
  ]) {
    await writeFile(join(root, extra), 'private');
  }
  const origin = await open();
  for (const path of [
    '/.env',
    '/source.ts',
    '/index.html.map',
    '/en/subpage',
    '/fr',
    '/_next/static/chunks/unlinked-12345678.js',
    '/_next/static/chunks/.hidden-12345678.js',
    script + '.map',
    '/%2e%2e%2f.git/config',
    '/server/index.js',
    '//ru',
  ]) {
    const response = await fetch(origin + path);
    expect(response.status, path).toBe(404);
    expect(await response.text()).toBe('');
  }
  const post = await fetch(origin + '/ru', { method: 'POST', body: 'ignored' });
  expect(post.status).toBe(405);
  expect(post.headers.get('allow')).toBe('GET, HEAD');
  const status = await new Promise((resolve, reject) => {
    const req = request(
      origin,
      { headers: { Host: 'unrelated.invalid' } },
      (response) => {
        response.resume();
        resolve(response.statusCode);
      },
    );
    req.on('error', reject);
    req.end();
  });
  expect(status).toBe(421);
});

test('Missing, partial, empty and unexpected builds fail before listening', async () => {
  vi.spyOn(process, 'cwd').mockReturnValueOnce(project);
  await expect(runPreview(entry)).rejects.toThrow('npm run build:static');
  await build();
  for (const invalid of ['', '<html/>', `<script src="${script}"></script>`]) {
    await writeFile(join(root, 'ru.html'), invalid);
    await expect(open()).rejects.toThrow('npm run build:static');
  }
  await writeFile(join(root, 'ru.html'), page('ru'));
  await rm(join(root, dynamic));
  await expect(open()).rejects.toThrow('npm run build:static');
  await mkdir(join(root, dynamic));
  await expect(open()).rejects.toThrow('npm run build:static');
});

test('A file cannot substitute for the build directory', async () => {
  await writeFile(join(project, 'dist'), 'wrong target');
  await expect(open()).rejects.toThrow('npm run build:static');
});

test('A junction cannot redirect the build root', async (context) => {
  const linked = join(project, 'linked');
  await mkdir(linked);
  await build();
  try {
    await symlink(join(project, 'dist'), join(linked, 'dist'), 'junction');
  } catch (error) {
    if (process.platform !== 'win32' || error.code !== 'EPERM') throw error;
    return context.skip('Windows denied creation of the junction fixture');
  }
  await expect(startPreview({ project: linked, port: 0 })).rejects.toThrow(
    'npm run build:static',
  );
});

test('A nonnumeric port cannot turn the listener into a socket path', async () => {
  for (const port of ['4173', -1, 1.5, 65536])
    await expect(startPreview({ project, port })).rejects.toThrow(RangeError);
});
