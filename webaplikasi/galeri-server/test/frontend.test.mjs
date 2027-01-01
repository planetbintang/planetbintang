import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const publicHtml = await readFile(new URL('../../galeri/cariilustrasiindonesia.html', import.meta.url), 'utf8');
const catalogueHtml = await readFile(new URL('../../galeri/index.html', import.meta.url), 'utf8');
const adminHtml = await readFile(new URL('../../galeri/admin.html', import.meta.url), 'utf8');
const serviceWorker = await readFile(new URL('../../galeri/service-worker.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../../galeri/manifest.webmanifest', import.meta.url), 'utf8'));

test('GALERI public app contains account modes and remote storage controls', () => {
  for (const id of ['accountPanel', 'galeriAuthForm', 'authModeLogin', 'authModeRegister', 'galeriAuthSubmit', 'galeriLogout', 'galeriRemoteFiles', 'refreshGaleriFiles']) {
    assert.ok(publicHtml.includes('id="' + id + '"'), 'missing public account control: ' + id);
  }
  assert.ok(!publicHtml.includes('id="galeriApiBase"'), 'API address must not be requested from public users');
});

test('GALERI public app calls authenticated APIs and uploads bytes only after login', () => {
  for (const route of ['/api/v1/health', '/api/v1/me', '/api/v1/files', "'/api/v1/'+mode"]) {
    assert.ok(publicHtml.includes(route), 'missing API integration: ' + route);
  }
  assert.match(publicHtml, /if\(authMode==='login'\)submitGaleriAuth\('login'\)/);
  assert.match(publicHtml, /else submitGaleriAuth\('register'\)/);
  assert.match(publicHtml, /credentials:\s*'include'/);
  assert.match(publicHtml, /method:'PUT',[\s\S]{0,160}body:file/);
  assert.match(publicHtml, /async function loadRemoteFiles\(\)/);
});

test('GALERI admin sidebar has an accessible responsive toggle', () => {
  assert.match(adminHtml, /id="sidebarToggle"[^>]*aria-expanded="true"/);
  assert.match(adminHtml, /\.sidebar-collapsed\s*\{/);
  assert.match(adminHtml, /@media\s*\(max-width:\s*850px\)[\s\S]*?\.shell\.sidebar-collapsed/);
  assert.match(adminHtml, /\$\('#sidebarToggle'\)\.addEventListener\('click'/);
  assert.match(adminHtml, /setAttribute\('aria-expanded',String\(!collapsed\)\)/);
  assert.match(adminHtml, /collapsed\?'Buka sidebar':'Ciutkan sidebar'/);
});

test('GALERI admin separates login and member registration without role self-assignment', () => {
  for (const id of ['showLogin', 'showRegister', 'loginForm', 'registerForm', 'sidebarToggle']) {
    assert.ok(adminHtml.includes('id="' + id + '"'), 'missing admin control: ' + id);
  }
  for (const action of ['Upload Gambar', 'Antrean Review', 'Sudah Publish', 'Berkas Dihapus']) {
    assert.ok(adminHtml.includes(action), 'missing admin action: ' + action);
  }
  assert.match(adminHtml, /Akun member tidak dapat mengakses dashboard/);
  assert.doesNotMatch(adminHtml, /name="role"/);
});

test('GALERI public cards and admin uploads support accessible image descriptions', () => {
  assert.match(publicHtml, /media\.alt=String\(item\.alt_text\|\|item\.title\)/);
  assert.match(adminHtml, /name="altText" maxlength="300"/);
  assert.match(adminHtml, /altText:fd\.get\('altText'\)/);
});

test('GALERI admin dashboard displays aggregate API counts rather than loaded-page counts', () => {
  assert.match(adminHtml, /const stats=data\.stats\|\|\{\}/);
  assert.match(adminHtml, /stats\.total/);
  assert.match(adminHtml, /stats\.published/);
  assert.match(adminHtml, /stats\.draft_review/);
});

test('GALERI admin loads audit incrementally with the opaque server cursor', () => {
  assert.match(adminHtml, /async function loadActivity\(\{append=false\}=\{\}\)/);
  assert.match(adminHtml, /query\.set\('cursor',activityCursor\)/);
  assert.match(adminHtml, /id="loadMoreActivity"/);
  assert.match(adminHtml, /Muat aktivitas berikutnya/);
  assert.match(adminHtml, /activityRows\.concat\(data\.items\|\|\[\]\)/);
  assert.match(adminHtml, /activityCursor=data\.nextCursor\|\|null/);
});

test('GALERI admin confirms soft-delete and offers restore as draft', () => {
  assert.match(adminHtml, /Pindahkan berkas ini ke Berkas Dihapus/);
  assert.match(adminHtml, /add\('Pulihkan sebagai Draf','restore'\)/);
  assert.match(adminHtml, /dataset\.action==='delete'&&!confirm\(/);
  assert.match(adminHtml, /button\.dataset\.action=actionName/);
  assert.match(adminHtml, /await action\(b\.dataset\.id,b\.dataset\.action\)/);
});

test('GALERI public media viewer has dialog semantics and keyboard focus containment', () => {
  assert.match(publicHtml, /id="mediaViewer" role="dialog" aria-modal="true"/);
  assert.match(publicHtml, /viewer\.querySelectorAll\('button:not\(\[disabled\]\)/);
  assert.match(publicHtml, /e\.shiftKey&&document\.activeElement===first/);
  assert.match(publicHtml, /e\.key==='Escape'/);
});

test('GALERI public media defers video fetches and asynchronously decodes lazy images', () => {
  assert.match(publicHtml, /media\.preload='none'/);
  assert.match(publicHtml, /media\.decoding='async'/);
  assert.match(publicHtml, /media\.loading='lazy'/);
  assert.match(publicHtml, /copy\.preload='metadata'/);
});

test('GALERI PWA caches public shell only and bypasses API, admin, and endpoint configuration', () => {
  assert.match(publicHtml, /rel="manifest" href="\.\/manifest\.webmanifest"/);
  assert.match(publicHtml, /serviceWorker\.register\('\.\/service-worker\.js'/);
  assert.match(serviceWorker, /url\.pathname\.includes\('\/api\/'\)/);
  assert.match(serviceWorker, /url\.pathname\.endsWith\('\/admin\.html'\)/);
  assert.match(serviceWorker, /request\.mode === 'navigate'/);
  assert.match(serviceWorker, /api-config\.js/);
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.ok(catalogueHtml.includes('id="menus"'));
});

test('GALERI navigation uses implemented features and does not advertise missing pages', () => {
  assert.match(publicHtml, /id="galeri-capabilities"/);
  assert.match(publicHtml, /Konten hanya ditampilkan setelah diterbitkan melalui API GALERI/);
  assert.doesNotMatch(publicHtml, /dashboard_index\.html|galeri-systems-101-106\.(?:css|js)|sistem-0(?:25|26|27|28|29|30|66|67|68|69|70|71)\/index\.html/);
});

test('GALERI search and category filters include both photo and video collections', () => {
  assert.match(publicHtml, /function getCards\(\)\{return \$\('#feed \.tile,#videoFeed \.tile'\)\}/);
  assert.match(publicHtml, /cards\.filter\(c=>c\.parentElement===videoFeed\)/);
  assert.match(publicHtml, /cards\.filter\(c=>c\.parentElement===feed\)/);
  assert.match(publicHtml, /function filterItems\(\)/);
});

test('GALERI distinguishes configured, unavailable, empty, and failed public feed states', () => {
  assert.match(publicHtml, /id="publishedFeedStatus" class="hint" role="status" aria-live="polite"/);
  assert.match(publicHtml, /API publik belum dikonfigurasi[\s\S]*?Belum ada konten publik yang tersedia/);
  assert.ok(publicHtml.includes("Feed publik aktif · '+published.length+' konten diterbitkan dari server."));
  assert.match(publicHtml, /belum ada konten pengguna yang diterbitkan/);
  assert.match(publicHtml, /Feed publik gagal dimuat/);
  assert.match(publicHtml, /card\.dataset\.serverMedia='1'/);
});
