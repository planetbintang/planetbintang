#!/usr/bin/env node
/**
 * Audit unit BATCH yang sudah ada. Hanya membaca Git index dan isi working tree.
 * Tidak membuat laporan, folder, manifest, atau mengubah kode sumber.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";

const run = (args) => execFileSync("git", args, {
  encoding: "utf8", maxBuffer: 128 * 1024 * 1024
});
const files = run(["ls-files", "-z"]).split("\0").filter(Boolean);
const ignored = new Set(["node_modules", ".git", "vendor", "dist", "build", "coverage"]);
const batchDirs = new Map();

for (const file of files) {
  const parts = file.split("/");
  for (let i = 1; i < parts.length; i++) {
    const dirParts = parts.slice(0, i);
    if (dirParts.some(part => ignored.has(part))) continue;
    const dir = dirParts.join("/");
    if (!dirParts.some(part => /batch/i.test(part))) continue;
    if (!batchDirs.has(dir)) batchDirs.set(dir, []);
    batchDirs.get(dir).push(file);
  }
}

const coreMap = [
  [/^(pb-core|pbbackend|backend|server|infrastructure)(\/|$)/, "PB CORE / BACKEND"],
  [/^(reic|reic-binary-core|desktop|vmdesktopreic)(\/|$)/, "REIC RUNTIME"],
  [/^(rile|rilemanajer|rileon|shell)(\/|$)/, "RILE / RILEMANAJER"],
  [/^(automation|batch|generat|deployment|scripts)(\/|$)/, "AUTOMATION CONTROL PLANE"],
  [/^(protokolpb|protocol|routing|integrasi|integrations)(\/|$)/, "PB PROTOCOL"],
  [/^(pbdata|data|system_ext)(\/|$)/, "PB DATA / STORAGE"],
  [/^(galeri|galeri-server|media|assets)(\/|$)/, "GALERI / ASSET ENGINE"],
  [/^(livecode|development|pembangunan|tools)(\/|$)/, "LIVE CODE / DEVELOPMENT"],
  [/^(vendordomain|hosting|datacentercloud)(\/|$)/, "INFRASTRUCTURE SERVICES"],
  [/^(lokalisasi|leksikon|documentation|docs|wiki)(\/|$)/, "LOCALIZATION / DOCUMENTATION"],
  [/^(chatgpt|aicair|aireber|rag|ai-runtime)(\/|$)/, "AI / INTEGRATION"]
];
function ownerOf(folder) {
  return coreMap.find(([pattern]) => pattern.test(folder))?.[1] ?? "BELUM TERPETAKAN";
}
const units = [...batchDirs].map(([folder, members]) => {
  const direct = members.filter(file => path.posix.dirname(file) === folder);
  const names = direct.map(file => path.posix.basename(file));
  const hasEntry = names.some(name => /^(index|main|run|execute|worker|orchestrator|pemeriksa)\.(mjs|cjs|js|py|sh)$/i.test(name));
  const hasDocs = names.some(name => /^readme\.(md|txt)$/i.test(name));
  const hasConfig = names.some(name => /^(package\.json|batch\.config\.json|config\.(json|ya?ml))$/i.test(name));
  const hasTests = members.some(file => /(^|\/)(tests?|__tests__|spec)\//i.test(file) || /\.(test|spec)\.(mjs|cjs|js|py)$/i.test(file));
  const owner = ownerOf(folder);
  const missing = [];
  if (!hasEntry) missing.push("titik_masuk");
  if (!hasDocs) missing.push("dokumentasi");
  if (!hasConfig) missing.push("konfigurasi");
  if (!hasTests) missing.push("pengujian");
  if (owner === "BELUM TERPETAKAN") missing.push("pemilik_sistem_inti");
  return {
    folder, coreSystem: owner, trackedFileCount: members.length,
    hasEntry, hasDocs, hasConfig, hasTests, missing,
    status: missing.length ? "perlu_perbaikan" : "siap_ditinjau"
  };
}).sort((a, b) => a.folder.localeCompare(b.folder));

const report = {
  schemaVersion: 2,
  repository: "planetbintang/.L",
  branch: process.env.GITHUB_REF_NAME || "working-tree",
  trackedFileCount: files.length,
  batchUnitCount: units.length,
  readyForReview: units.filter(unit => unit.status === "siap_ditinjau").length,
  needsRepair: units.filter(unit => unit.status === "perlu_perbaikan").length,
  policy: "read-only; tidak membuat, menimpa, memindahkan, menghapus, atau mengganti nama berkas",
  units
};
console.log(JSON.stringify(report, null, 2));
