#!/usr/bin/env node
/**
 * Verifikasi batch REIC secara baca-saja.
 * Hasil dikirim ke stdout; tidak membuat file laporan atau folder.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf("--" + name);
  return index >= 0 ? args[index + 1] : fallback;
};
const root = path.resolve(option("dir", "osmediavm/recordin/generated"));
const expected = Number(option("expected", "1500000));
const start = Number(option("start", "0"));
const end = start + expected;
if (!Number.isSafeInteger(expected) || expected < 1 ||
    !Number.isSafeInteger(start) || start < 0 || end > 1500000) {
  throw new Error("Parameter --start dan --expected harus berupa rentang bilangan bulat valid.");
}
const ids = new Set();
let files = 0, invalid = 0, duplicateIds = 0, malformedSchemas = 0, filenameMismatches = 0;
const errors = [];
function fail(file, reason) {
  invalid++;
  if (errors.length < 100) errors.push({
    file: path.relative(root, file).split(path.sep).join("/"), reason
  });
}
async function walk(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) {
    if (error.code === "ENOENT") { fail(directory, "direktori target belum tersedia"); return; }
    fail(directory, "direktori tidak dapat dibaca: " + error.message); return;
  }
  for (const item of entries) {
    const full = path.join(directory, item.name);
    if (item.isDirectory()) { await walk(full); continue; }
    if (!item.isFile() || !item.name.endsWith(".reic")) continue;
    files++;
    let body;
    try { body = await readFile(full, "utf8"); }
    catch (error) { fail(full, "gagal membaca file: " + error.message); continue; }
    const idMatch = body.match(/^id: REIC-([0-9]{7})$/m);
    const openTag = '<script type="application/json" data-reic-schema>';
    const schemaStart = body.indexOf(openTag);
    const schemaEnd = schemaStart >= 0 ? body.indexOf("</script>", schemaStart + openTag.length) : -1;
    if (!idMatch || !body.startsWith("--- REIC COMPONENT ---") ||
        !body.includes("--- END REIC HEADER ---") ||
        !body.includes('<section class="reic-module"') ||
        !body.includes("runtime: planetbintang-reic") || schemaEnd < 0) {
      fail(full, "header atau struktur komponen REIC tidak lengkap");
      continue;
    }
    const id = Number(idMatch[1]);
    if (id < start || id >= end) { fail(full, "ID berada di luar rentang"); continue; }
    if (ids.has(id)) { duplicateIds++; fail(full, "ID duplikat: REIC-" + idMatch[1]); continue; }
    ids.add(id);
    if (!item.name.startsWith(idMatch[1] + "-")) {
      filenameMismatches++;
      fail(full, "nama file tidak sesuai ID di dalam file");
    }
    try {
      const schema = JSON.parse(body.slice(schemaStart + openTag.length, schemaEnd));
      if (schema.id !== "REIC-" + idMatch[1] || typeof schema.title !== "string" ||
          typeof schema.category !== "string" || typeof schema.operation !== "string" ||
          schema.version !== "1.0.0" || !Array.isArray(schema.inputs) ||
          !Array.isArray(schema.outputs)) {
        malformedSchemas++;
        fail(full, "kontrak skema JSON tidak lengkap");
      }
    } catch {
      malformedSchemas++;
      fail(full, "skema JSON tidak valid");
    }
  }
}
await walk(root);
const missing = Math.max(0, expected - ids.size);
const report = {
  mode: "read-only", directory: root, expected,
  physicalReicFiles: files, uniqueIds: ids.size, missingIds: missing,
  duplicateIds, malformedSchemas, filenameMismatches, invalidFiles: invalid,
  expectedRange: { first: start, last: end - 1 }, sampleErrors: errors,
  passed: files === expected && ids.size === expected && missing === 0 &&
    duplicateIds === 0 && malformedSchemas === 0 && filenameMismatches === 0 && invalid === 0,
  policy: "Tidak membuat, menimpa, memindahkan, menghapus, atau mengganti nama file."
};
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;
