#!/usr/bin/env node
/**
 * PlanetBintang .L catalog/module inventory.
 * Read-only: never edits, deletes, or executes discovered application files.
 * Trigger commit: activate the newly installed repository-wide workflow.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".next", "dist", "build", "coverage", ".cache"]);
const catalogHints = /(^|[-_.])(catalog|katalog|module|modul|system|sistem|galeri|galeri|menu|enterprise-menus|feature|fitur)([-_.]|$)/i;
const counts = new Map();
const directories = [];
const files = [];
const errors = [];

function walk(dir, rel = "") {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
  catch (error) { errors.push({ path: rel || ".", error: error.message }); return; }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const abs = path.join(dir, entry.name);
    const key = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      if (catalogHints.test(entry.name) || catalogHints.test(key)) directories.push(key);
      walk(abs, key);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase() || "[tanpa-ekstensi]";
      counts.set(ext, (counts.get(ext) || 0) + 1);
      files.push({ path: key, extension: ext, size: fs.statSync(abs).size });
    }
  }
}
walk(root);
const modules = files.filter(f => catalogHints.test(f.path));
const workflows = files.filter(f => f.path.startsWith(".github/workflows/") && /\.ya?ml$/i.test(f.path));
const inventory = {
  generatedAt: new Date().toISOString(),
  repository: process.env.GITHUB_REPOSITORY || "planetbintang/.L",
  branch: process.env.GITHUB_REF_NAME || "io",
  commit: process.env.GITHUB_SHA || "local",
  totals: {
    files: files.length,
    catalogModuleFiles: modules.length,
    catalogDirectories: directories.length,
    workflowFiles: workflows.length,
    unreadableDirectories: errors.length
  },
  extensionCounts: Object.fromEntries([...counts.entries()].sort((a,b) => a[0].localeCompare(b[0]))),
  catalogDirectories: directories,
  catalogModuleFiles: modules,
  workflowFiles: workflows.map(f => f.path),
  scanErrors: errors
};
fs.mkdirSync("artifacts/catalog-inventory", { recursive: true });
fs.writeFileSync("artifacts/catalog-inventory/inventory.json", JSON.stringify(inventory, null, 2) + "\n");
const lines = [
  "# PlanetBintang .L — Catalog & Module Inventory", "",
  `- Branch: ${inventory.branch}`,
  `- Commit: ${inventory.commit}`,
  `- Generated: ${inventory.generatedAt}`, "",
  "## Ringkasan",
  `- Seluruh file terlacak/terbaca: **${files.length}**`,
  `- File katalog/modul/sistem: **${modules.length}**`,
  `- Folder katalog/modul/sistem: **${directories.length}**`,
  `- File workflow: **${workflows.length}**`,
  `- Folder gagal dibaca: **${errors.length}**`, "",
  "## Distribusi ekstensi", "",
  "| Ekstensi | Jumlah |", "|---|---:|",
  ...[...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([ext,n])=>`|${ext}|${n}|`),
  "", "## Folder katalog/modul/sistem", "",
  ...directories.map(p=>`- \`${p}/\``),
  "", "## File workflow yang ditemukan", "",
  ...workflows.map(f=>`- \`${f.path}\``),
  "", "Inventaris ini bersifat read-only. File aplikasi, konfigurasi, dan data tidak dieksekusi atau diubah."
];
fs.writeFileSync("artifacts/catalog-inventory/README.md", lines.join("\n") + "\n");
console.log(JSON.stringify(inventory.totals, null, 2));
if (errors.length) {
  console.error("Some directories could not be read; see inventory.json.");
  process.exitCode = 1;
}
