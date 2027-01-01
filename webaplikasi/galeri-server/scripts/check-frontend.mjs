import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';

const pages = [
  ['public catalogue', '../../galeri/index.html'],
  ['public gallery and account app', '../../galeri/cariilustrasiindonesia.html'],
  ['admin dashboard', '../../galeri/admin.html'],
];
const htmlByName = new Map();
for (const [name, relative] of pages) {
  const html = await readFile(new URL(relative, import.meta.url), 'utf8');
  htmlByName.set(name, html);
  const blocks = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(match => match[1]).filter(code => code.trim());
  if (!blocks.length) throw new Error('No inline scripts found in ' + relative);
  blocks.forEach((code, index) => new Script(code, { filename: relative + ' inline script ' + (index + 1) }));
  console.log(relative + ': JavaScript syntax OK (' + blocks.length + ' blocks)');
}
const publicHtml = htmlByName.get('public gallery and account app');
const adminHtml = htmlByName.get('admin dashboard');
for (const required of ['id="accountPanel"', 'id="galeriAuthForm"', 'id="galeriRemoteFiles"', 'id="postForm"', '/api/v1/health', '/api/v1/me', '/api/v1/files', '/api/v1/public/media?limit=100']) {
  if (!publicHtml.includes(required)) throw new Error('Public GALERI account/feed contract missing: ' + required);
}
for (const required of ['/api/v1/admin/session', '/api/v1/admin/media', '/api/v1/admin/activity', 'altText:fd.get(\'altText\')', 'data.stats||{}', 'query.set(\'cursor\',activityCursor)']) {
  if (!adminHtml.includes(required)) throw new Error('GALERI admin API contract missing: ' + required);
}
const apiConfig = await readFile(new URL('../../galeri/api-config.js', import.meta.url), 'utf8');
new Script(apiConfig, { filename: 'galeri/api-config.js' });
const serviceWorker = await readFile(new URL('../../galeri/service-worker.js', import.meta.url), 'utf8');
new Script(serviceWorker, { filename: 'galeri/service-worker.js' });
if (!serviceWorker.includes("url.pathname.includes('/api/')") || !serviceWorker.includes("url.pathname.endsWith('/admin.html')")) {
  throw new Error('Service worker must exclude API and admin requests from caching');
}
const manifest = JSON.parse(await readFile(new URL('../../galeri/manifest.webmanifest', import.meta.url), 'utf8'));
if (manifest.scope !== './' || manifest.display !== 'standalone') throw new Error('GALERI manifest scope/display contract is invalid');
console.log('GALERI public, account, admin, API config, and PWA contracts OK');
