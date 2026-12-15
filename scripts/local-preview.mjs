import { once } from 'node:events';
import { lstat, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const host = '127.0.0.1';
const languages = ['en', 'ru', 'de'];
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'none'",
].join('; ');

// Keep only the four documents, their icon, the named facsimile and hashed bundles
// reachable from them. Never resolve a request path against the filesystem.
async function snapshot(project) {
  const files = new Map();
  const root = join(project, 'dist/client');
  // Check each parent before descending. lstat rejects junctions as well as
  // symbolic links when we require a directory or a regular file.
  for (const dir of [
    'dist',
    'dist/client',
    'dist/client/_next',
    'dist/client/_next/static',
    'dist/client/_next/static/chunks',
    'dist/client/_next/static/css',
  ]) {
    if (!(await lstat(join(project, dir))).isDirectory())
      throw new Error(`Expected a regular directory at ${dir}`);
  }
  async function include(url, file, type) {
    const path = join(root, file);
    if (!(await lstat(path)).isFile())
      throw new Error(`Expected a regular file at ${file}`);
    const body = await readFile(path);
    if (!body.length) throw new Error(`Empty static file ${file}`);
    files.set(url, { type, body });
    return body.toString('utf8');
  }
  await include('/favicon.svg', 'favicon.svg', 'image/svg+xml');
  await include('/met-96-32-8.jpg', 'met-96-32-8.jpg', 'image/jpeg');
  const assets = new Set();
  for (const lang of ['', ...languages]) {
    const html = await include(
      `/${lang}`,
      `${lang || 'index'}.html`,
      'text/html; charset=utf-8',
    );
    const urls = [
      ...html.matchAll(
        /(?:src|href)="(\/_next\/static\/(?:chunks\/[\w-]+-[\w-]{8}\.js|css\/[\w-]+\.[\w-]{8}\.css))"/g,
      ),
    ];
    if (
      !urls.some(([, url]) => url.endsWith('.js')) ||
      !urls.some(([, url]) => url.endsWith('.css'))
    )
      throw new Error('Missing generated script or stylesheet');
    for (const [, url] of urls) assets.add(url);
  }
  // Set iteration visits newly discovered imports exactly once, including
  // the lazy chunks absent from the initial document.
  for (const url of assets) {
    const script = url.endsWith('.js');
    const source = await include(
      url,
      url.slice(1),
      script ? 'text/javascript' : 'text/css',
    );
    if (script) {
      for (const [, chunk] of source.matchAll(
        /["']\.\/([\w-]+-[\w-]{8}\.js)["']/g,
      ))
        assets.add(`/_next/static/chunks/${chunk}`);
    }
  }
  return files;
}

export async function startPreview({
  project = process.cwd(),
  port = 4173,
} = {}) {
  if (!Number.isInteger(port) || port < 0 || port > 65535)
    throw new RangeError('Expected a TCP port from 0 to 65535');
  const files = await snapshot(project).catch((cause) => {
    throw new Error(
      'Static build missing or invalid. Run npm run build:static first.',
      { cause },
    );
  });
  const server = createServer((request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Content-Security-Policy', policy);
    if (request.headers.host !== `${host}:${server.address().port}`)
      return response.writeHead(421).end();
    if (request.method !== 'GET' && request.method !== 'HEAD')
      return response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    const file = files.get(request.url.split('?')[0]);
    if (!file) return response.writeHead(404).end();
    response
      .writeHead(200, {
        'Content-Type': file.type,
        'Content-Length': file.body.length,
      })
      .end(file.body);
  });
  server.listen(port, host);
  await once(server, 'listening');
  const origin = `http://${host}:${server.address().port}`;
  return { server, origin };
}

// Importing the server for browser tests must not start a second listener.
export async function runPreview(entry, options) {
  if (entry !== fileURLToPath(import.meta.url)) return;
  const { server, origin } = await startPreview(options);
  console.log(`One Music Lab  ${origin}/ru#/ru/read\nCtrl+C to stop.`);
  return server;
}

await runPreview(process.argv[1]);
