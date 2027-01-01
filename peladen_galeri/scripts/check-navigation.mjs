import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../../galeri/', import.meta.url));
const siteRoot = path.resolve(root, '..');
const pages = ['index.html', 'cariilustrasiindonesia.html', 'admin.html'];
const ignored = /^(?:#|https?:|\/\/|mailto:|tel:|javascript:|data:|blob:)/i;
const resourceTags = /<(?:a|area|audio|base|embed|form|iframe|img|link|object|script|source|track|video)\b[^>]*>/gi;
const resourceAttributes = /\b(?:href|src|poster|action)\s*=\s*["']([^"'<>]+)["']/gi;
const missing = [];
const scannedStylesheets = new Set();

function cssReferences(css) {
  const refs = new Set();
  for (const match of css.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) {
    if (match[2].trim()) refs.add(match[2].trim());
  }
  for (const match of css.matchAll(/@import\s+(?:["']([^"']+)["'])/gi)) refs.add(match[1].trim());
  return refs;
}

async function checkReference(page, ref, baseUrl) {
  ref = ref.trim();
  if (!ref || ignored.test(ref)) return;
  let targetUrl;
  try {
    targetUrl = new URL(ref, baseUrl);
  } catch {
    missing.push(page + ' -> invalid URL: ' + ref);
    return;
  }

  let target;
  try {
    target = ref.startsWith('/')
      ? path.join(siteRoot, ref.replace(/^\/+/, ''))
      : fileURLToPath(new URL(targetUrl.href));
    targetUrl.search = '';
    targetUrl.hash = '';
    const info = await stat(target);
    if (info.isDirectory()) {
      target = path.join(target, 'index.html');
      await stat(target);
    }
  } catch {
    missing.push(page + ' -> ' + ref);
    return;
  }

  if (/\.css$/i.test(target) && !scannedStylesheets.has(target)) {
    scannedStylesheets.add(target);
    const css = await readFile(target, 'utf8');
    await scanCss(page, css, pathToFileURL(target));
  }
}

async function scanCss(page, css, baseUrl) {
  for (const ref of cssReferences(css)) await checkReference(page, ref, baseUrl);
}

for (const page of pages) {
  const file = path.join(root, page);
  const html = await readFile(file, 'utf8');
  const base = pathToFileURL(file);

  for (const tag of html.matchAll(resourceTags)) {
    for (const match of tag[0].matchAll(resourceAttributes)) {
      await checkReference(page, match[1], base);
    }
    for (const match of tag[0].matchAll(/\bstyle\s*=\s*["']([^"']*)["']/gi)) {
      await scanCss(page, match[1], base);
    }
  }
  for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
    await scanCss(page, match[1], base);
  }
}

if (missing.length) {
  console.error('GALERI navigation/assets check failed:\n' + missing.join('\n'));
  process.exitCode = 1;
} else {
  console.log('GALERI catalogue, public app, admin navigation, and HTML/CSS assets OK');
}
