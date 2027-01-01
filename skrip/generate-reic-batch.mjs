#!/usr/bin/env node
/**
 * Pemeriksa rentang REIC yang sudah ada.
 * Tidak membuat direktori, file REIC, indeks, atau laporan baru.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const argv = process.argv.slice(2);
function option(name, fallback) {
  const index = argv.indexOf("--" + name);
  return index >= 0 ? argv[index + 1] : fallback;
}
const start = Number(option("start", "0"));
const count = Number(option("count", "51000"));
const out = path.resolve(option("out", "osmediavm/recordin/generated"));
if (!Number.isSafeInteger(start) || !Number.isSafeInteger(count) ||
    start < 0 || count < 1 || start + count > 1500000) {
  throw new Error("Rentang harus berada dalam indeks 0 sampai 1499999.");
}
let existing = 0, valid = 0, invalid = 0;
const errors = [];
async function inspect(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) { await inspect(full); continue; }
    if (!entry.isFile() || !entry.name.endsWith(".reic")) continue;
    const match = entry.name.match(/^([0-9]{7})-/);
    if (!match) continue;
    const id = Number(match[1]);
    if (id < start || id >= start + count) continue;
    existing++;
    try {
      const source = await readFile(full, "utf8");
      const headerId = source.match(/^id: REIC-([0-9]{7})$/m)?.[1];
      const openTag = '<script type="application/json" data-reic-schema>';
      const from = source.indexOf(openTag);
      const to = from >= 0 ? source.indexOf("</script>", from + openTag.length) : -1;
      if (headerId !== match[1] || from < 0 || to < 0 ||
          !source.includes("--- REIC COMPONENT ---") ||
          !source.includes("--- END REIC HEADER ---")) throw new Error("header/skema tidak lengkap");
      const schema = JSON.parse(source.slice(from + openTag.length, to));
      if (schema.id !== "REIC-" + match[1] || typeof schema.title !== "string" ||
          typeof schema.category !== "string" || typeof schema.operation !== "string" ||
          !Array.isArray(schema.inputs) || !Array.isArray(schema.outputs)) {
        throw new Error("kontrak skema tidak sesuai");
      }
      valid++;
    } catch (error) {
      invalid++;
      if (errors.length < 100) errors.push({ file: path.relative(out, full), reason: error.message });
    }
  }
}
await inspect(out);
console.log(JSON.stringify({
  mode: "inspect-existing-only", directory: out,
  range: { start, end: start + count - 1 }, requested: count,
  existing, valid, invalid, missing: Math.max(0, count - valid - invalid),
  sampleErrors: errors,
  policy: "read-only; tidak membuat folder, file REIC, indeks, atau laporan"
}, null, 2));
if (invalid || valid < count) process.exitCode = 1;
