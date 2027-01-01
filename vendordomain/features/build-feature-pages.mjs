#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const featureRoot = path.dirname(fileURLToPath(import.meta.url));
const vendorRoot = path.resolve(featureRoot, '..');
const repoRoot = path.resolve(vendorRoot, '..');
const checkOnly = process.argv.includes('--check');
const registryFile = path.join(featureRoot, 'index.json');
const registry = JSON.parse(fs.readFileSync(registryFile, 'utf8'));
const browserFeatures = registry.features.filter(feature => Number(feature.id) >= 1 && Number(feature.id) <= 500);
const problems = [];
let updated = 0;
let generated = 0;

function relativeStylesheet(destination) {
  return path.relative(path.dirname(destination), path.join(vendorRoot, 'feature-workspace.css')).split(path.sep).join('/');
}

function withWorkspaceClass(html, label) {
  if (!/<body\b[^>]*>/i.test(html)) throw new Error(`${label}: tag <body> tidak ditemukan`);
  return html.replace(/<body\b([^>]*)>/i, (_whole, attributes) => {
    if (/\bclass\s*=\s*(["'])(.*?)\1/i.test(attributes)) {
      const next = attributes.replace(/\bclass\s*=\s*(["'])(.*?)\1/i, (_attr, quote, classes) => {
        const tokens = new Set(classes.split(/\s+/).filter(Boolean));
        tokens.add('vd-feature-page');
        return `class=${quote}${[...tokens].join(' ')}${quote}`;
      });
      return `<body${next}>`;
    }
    return `<body${attributes} class="vd-feature-page">`;
  });
}

function withThemeLink(html, destination, label) {
  const href = relativeStylesheet(destination);
  const tag = `<link rel="stylesheet" href="${href}" data-vd-feature-theme>`;
  const marker = /<link\b[^>]*data-vd-feature-theme[^>]*>/i;
  if (marker.test(html)) return html.replace(marker, tag);
  if (html.includes(`href="${href}"`) || html.includes(`href='${href}'`)) return html;
  if (!/<\/head\s*>/i.test(html)) throw new Error(`${label}: penutup <head> tidak ditemukan`);
  return html.replace(/<\/head\s*>/i, `${tag}</head>`);
}

function themedHtml(html, destination, label) {
  return withWorkspaceClass(withThemeLink(html, destination, label), label);
}

function writeOrCheck(destination, content, label) {
  const current = fs.existsSync(destination) ? fs.readFileSync(destination, 'utf8') : null;
  const normalized = content.endsWith('\n') ? content : `${content}\n`;
  if (current === normalized) return;
  if (checkOnly) {
    problems.push(`${label}: keluaran tidak ada atau belum diperbarui (${path.relative(repoRoot, destination)})`);
    return;
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, normalized, 'utf8');
  updated += 1;
}

function routeDestination(feature) {
  const rawPath = String(feature.detailPath || '').split('?')[0];
  if (!rawPath) return null;
  let destination = path.resolve(featureRoot, rawPath);
  const withinVendor = path.relative(vendorRoot, destination);
  if (withinVendor.startsWith('..') || path.isAbsolute(withinVendor)) {
    throw new Error(`Fitur ${feature.id}: detailPath keluar dari folder VendorDomain (${rawPath})`);
  }
  if (rawPath.endsWith('/') || (fs.existsSync(destination) && fs.statSync(destination).isDirectory())) {
    destination = path.join(destination, 'index.html');
  }
  return destination;
}

function canonicalFeatureSource(feature) {
  return path.join(featureRoot, 'pages', `feature-${String(feature.id).padStart(3, '0')}`, 'index.reic');
}

// Repair only genuinely missing routes. Prefer the matching legacy REIC source;
// when none exists, route to the canonical shared-runtime page rather than
// exposing a broken link. Existing HTML outputs are never replaced here.
for (const feature of browserFeatures) {
  let destination = routeDestination(feature);
  if (destination && fs.existsSync(destination)) continue;
  if (!destination) {
    feature.detailPath = `pages/feature-${String(feature.id).padStart(3, '0')}/`;
    continue;
  }
  const matchingSource = destination.endsWith('.html')
    ? destination.replace(/\.html$/i, '.reic')
    : path.join(path.dirname(destination), 'index.reic');
  if (!fs.existsSync(matchingSource)) {
    if (!fs.existsSync(canonicalFeatureSource(feature))) {
      problems.push(`Fitur ${feature.id}: route dan sumber kanonis tidak tersedia`);
      continue;
    }
    feature.detailPath = `pages/feature-${String(feature.id).padStart(3, '0')}/`;
  }
}

const nextRegistry = `${JSON.stringify(registry, null, 2)}\n`;
const currentRegistry = fs.readFileSync(registryFile, 'utf8');
if (currentRegistry !== nextRegistry) {
  if (checkOnly) problems.push('Registry: detailPath yang hilang belum diarahkan ke halaman fitur kanonis.');
  else {
    fs.writeFileSync(registryFile, nextRegistry, 'utf8');
    updated += 1;
  }
}

// Every browser feature has a stable, directly addressable HTML workspace.
for (const feature of browserFeatures) {
  const source = canonicalFeatureSource(feature);
  if (!fs.existsSync(source)) {
    problems.push(`Fitur ${feature.id}: sumber REIC tidak ditemukan (${path.relative(repoRoot, source)})`);
    continue;
  }
  const destination = path.join(path.dirname(source), 'index.html');
  const content = themedHtml(fs.readFileSync(source, 'utf8'), destination, `Fitur ${feature.id}`);
  writeOrCheck(destination, content, `Fitur ${feature.id}`);
}

// Materialize the user-facing catalog from its REIC source.
const catalogSource = path.join(featureRoot, 'index.reic');
const catalogOutput = path.join(featureRoot, 'index.html');
if (!fs.existsSync(catalogSource)) problems.push('Katalog: index.reic tidak ditemukan.');
else writeOrCheck(catalogOutput, themedHtml(fs.readFileSync(catalogSource, 'utf8'), catalogOutput, 'Katalog fitur'), 'Katalog fitur');

// Materialize missing registry routes from their matching .reic sources only.
// This retains existing page code and avoids replacing specialized outputs.
for (const feature of browserFeatures) {
  const destination = routeDestination(feature);
  if (!destination) continue;
  if (!fs.existsSync(destination)) {
    const matchingSource = destination.endsWith('.html')
      ? destination.replace(/\.html$/i, '.reic')
      : path.join(path.dirname(destination), 'index.reic');
    if (!fs.existsSync(matchingSource)) {
      problems.push(`Fitur ${feature.id}: keluaran route tidak ditemukan (${path.relative(repoRoot, destination)})`);
      continue;
    }
    const content = themedHtml(fs.readFileSync(matchingSource, 'utf8'), destination, `Route fitur ${feature.id}`);
    writeOrCheck(destination, content, `Route fitur ${feature.id}`);
    if (!checkOnly) generated += 1;
  }
}

function listHtml(directory) {
  if (!fs.existsSync(directory)) return [];
  const result = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...listHtml(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) result.push(full);
  }
  return result;
}

// Apply the workspace theme to legacy page outputs without touching their
// original .reic source files. All old output pages remain in place.
for (const destination of listHtml(path.join(vendorRoot, 'pages'))) {
  const current = fs.readFileSync(destination, 'utf8');
  writeOrCheck(destination, themedHtml(current, destination, 'Halaman VendorDomain'), 'Halaman VendorDomain');
}

// Existing advanced modules are custom and must not be regenerated here; only
// add the shared stylesheet/class. The generator itself is updated separately.
for (const destination of listHtml(path.join(vendorRoot, 'advanced-center'))) {
  const current = fs.readFileSync(destination, 'utf8');
  writeOrCheck(destination, themedHtml(current, destination, 'Advanced Center'), 'Advanced Center');
}

// Resolve every browser route after repairs and report a concise build result.
let resolved = 0;
for (const feature of browserFeatures) {
  const destination = routeDestination(feature);
  if (destination && fs.existsSync(destination)) resolved += 1;
  else problems.push(`Fitur ${feature.id}: detailPath tidak menghasilkan HTML (${feature.detailPath || 'kosong'})`);
}
if (!fs.existsSync(path.join(vendorRoot, 'feature-workspace.css'))) problems.push('Stylesheet bersama tidak ditemukan.');

if (problems.length) {
  console.error(`Build/validasi halaman VendorDomain gagal (${problems.length} masalah):`);
  for (const problem of problems.slice(0, 100)) console.error(` - ${problem}`);
  if (problems.length > 100) console.error(` - ... ${problems.length - 100} masalah lainnya`);
  process.exitCode = 1;
} else {
  console.log(`${checkOnly ? 'Pemeriksaan' : 'Build'} halaman VendorDomain lulus: ${resolved}/500 route browser tersedia; ${checkOnly ? 'keluaran sinkron' : `${updated} file diperbarui, ${generated} route HTML dibuat`}.`);
}
