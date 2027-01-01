#!/usr/bin/env node
/**
 * Pemeriksa dan validasi direktori batch PlanetBintang .L.
 * Aman: membaca sumber, tidak mengeksekusi aplikasi, tidak membuat file/folder.
 * Semua hasil dikirim ke stdout agar struktur repositori tetap utuh.
 * Pakai: node batch/pemeriksa.mjs [akar-repo]
 */
import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(process.argv[2] || process.cwd());
const ignored = new Set([".git", "node_modules", ".next", "dist", "build", "coverage", "vendor", "cache"]);
const batchPattern = /(^|[._-])batch($|[._-])/i;
const knownExtensions = new Set([
  ".html",".htm",".css",".js",".mjs",".cjs",".ts",".tsx",".jsx",".json",
  ".yaml",".yml",".md",".txt",".sh",".bat",".cmd",".ps1",".py",".php",
  ".sql",".xml",".svg",".reic",".reicss",".reicjs",".reicdb",".reicg"
]);
const maxFindings = 100000;
const maxTextBytes = 5 * 1024 * 1024;
const maxSyntaxBytes = 5 * 1024 * 1024;
const findings = [];
const extensionCounts = Object.create(null);
const batchDirectories = [];
const basenameIndex = new Map();
let filesVisited = 0;
let filesInspected = 0;
let unreadableDirectories = 0;
let unreadableFiles = 0;
let oversizedFilesSkipped = 0;
let syntaxChecks = 0;
let syntaxFailures = 0;
let batchFileCount = 0;

function add(item) {
  if (findings.length < maxFindings) findings.push(item);
}
function relative(file) {
  return path.relative(root, file).split(path.sep).join("/");
}
function checkSyntax(file, ext, content) {
  if (ext === ".json") {
    syntaxChecks++;
    try { JSON.parse(content); return null; }
    catch (error) { syntaxFailures++; return String(error.message).slice(0, 1200); }
  }
  if ([".js", ".mjs", ".cjs"].includes(ext)) {
    const result = spawnSync(process.execPath, ["--check", file], {
      encoding: "utf8", timeout: 10000, maxBuffer: 1024 * 1024
    });
    syntaxChecks++;
    if (result.error || result.status !== 0) {
      syntaxFailures++;
      return String(result.error?.message || result.stderr || result.stdout || "Pemeriksaan sintaks gagal").trim().slice(0, 1200);
    }
  }
  return null;
}

async function walk(directory, inheritedBatch = false) {
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch (error) {
    unreadableDirectories++;
    add({ kind: "directory_error", path: relative(directory), message: error.message });
    return;
  }

  entries.sort((a, b) => a.name.localeCompare(b.name, "en"));
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    const relPath = relative(fullPath);

    if (entry.isDirectory()) {
      const isBatchDirectory = batchPattern.test(entry.name);
      const inBatch = inheritedBatch || isBatchDirectory;
      if (isBatchDirectory) batchDirectories.push(relPath);
      await walk(fullPath, inBatch);
      continue;
    }
    if (!entry.isFile()) continue;

    filesVisited++;
    const isBatchNamedFile = batchPattern.test(entry.name);
    if (!inheritedBatch && !isBatchNamedFile) continue;
    batchFileCount++;

    const ext = path.extname(entry.name).toLowerCase() || "[tanpa-ekstensi]";
    extensionCounts[ext] = (extensionCounts[ext] || 0) + 1;
    const issues = [];
    let stat;
    try { stat = await fs.stat(fullPath); }
    catch (error) {
      unreadableFiles++;
      add({ kind: "file_error", path: relPath, message: error.message });
      continue;
    }

    if (stat.size === 0) issues.push("file_kosong");
    if (!knownExtensions.has(ext)) issues.push("ekstensi_perlu_ditinjau");
    if (/[\\:*?"<>|\u0000-\u001f]/.test(entry.name) || /[. ]$/.test(entry.name)) {
      issues.push("nama_tidak_portabel");
    }

    let content = null;
    if (stat.size > maxSyntaxBytes) {
      oversizedFilesSkipped++;
      if ([".js", ".mjs", ".cjs", ".json"].includes(ext)) {
        add({ kind: "review", path: relPath, reason: "berkas_terlalu_besar_untuk_validasi_sintaks", bytes: stat.size });
      }
    } else if (stat.size > 0 && stat.size <= maxTextBytes) {
      try {
        content = await fs.readFile(fullPath, "utf8");
        filesInspected++;
        if (content.includes("\u0000")) {
          issues.push("konten_biner_dengan_ekstensi_teks");
          content = null;
        } else if (/(TODO|TBD|COMING SOON|UNDER CONSTRUCTION|PLACEHOLDER|ISI NANTI|BELUM DIISI)/i.test(content)) {
          issues.push("penanda_placeholder");
        }
      } catch (error) {
        unreadableFiles++;
        issues.push("gagal_membaca:" + error.message);
      }
    } else if (stat.size > maxTextBytes) {
      oversizedFilesSkipped++;
    }

    if (content !== null) {
      const syntaxError = checkSyntax(fullPath, ext, content);
      if (syntaxError) issues.push("sintaks_tidak_valid:" + syntaxError);
    }

    if (issues.length) add({ kind: "file", path: relPath, extension: ext, bytes: stat.size, issues });

    const key = entry.name.toLocaleLowerCase("en");
    if (basenameIndex.has(key)) basenameIndex.get(key).push(relPath);
    else if (basenameIndex.size < 50000) basenameIndex.set(key, [relPath]);
  }
}

try {
  const rootStat = await fs.stat(root);
  if (!rootStat.isDirectory()) throw new Error("Lokasi pemindaian bukan direktori.");
} catch (error) {
  console.error("Akar repositori tidak dapat dibaca:", error.message);
  process.exitCode = 2;
} 

if (process.exitCode !== 2) {
  await walk(root, batchPattern.test(path.basename(root)));
  let duplicateBasenameGroups = 0;
  for (const [name, paths] of basenameIndex) {
    if (paths.length > 1) {
      duplicateBasenameGroups++;
      add({ kind: "nama_dasar_duplikat", name, count: paths.length, paths: paths.slice(0, 50) });
    }
  }

  const report = {
    schema: "planetbintang.batch-audit.v3",
    generatedAt: new Date().toISOString(),
    repositoryRoot: root,
    scope: "pemindaian direktori batch pada working tree; kode tidak dieksekusi",
    filesVisitedInRepository: filesVisited,
    batchDirectories: batchDirectories.length,
    batchDirectoryPaths: batchDirectories,
    batchFiles: batchFileCount,
    filesInspected,
    filesFlagged: findings.filter(item => item.kind === "file").length,
    duplicateBasenameGroups,
    unreadableDirectories,
    unreadableFiles,
    oversizedFilesSkipped,
    syntaxChecks,
    syntaxFailures,
    findingsTruncated: findings.length >= maxFindings,
    extensionCounts,
    findings,
    safety: "read_only; tidak membuat, menghapus, memindahkan, atau mengganti nama file/folder"
  };

  console.log(JSON.stringify(report, null, 2));
  if (syntaxFailures || unreadableFiles || unreadableDirectories || report.filesFlagged) process.exitCode = 1;
}
