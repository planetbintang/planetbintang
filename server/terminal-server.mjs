import http from "node:http";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const PORT = Number(process.env.PORT || 8787);
const TOKEN = process.env.TERMINAL_TOKEN;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const SINKRONISASI_AKTIF = Boolean(GITHUB_TOKEN);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";

if (!TOKEN) {
  console.error("TERMINAL_TOKEN wajib diatur sebelum Terminal API dijalankan.");
  process.exit(1);
}
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  console.error("PORT harus berupa bilangan bulat antara 1 dan 65535.");
  process.exit(1);
}

const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
};

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { ...options, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "", stderr = "";
    child.stdout.on("data", chunk => stdout += chunk.toString());
    child.stderr.on("data", chunk => stderr += chunk.toString());
    child.on("error", reject);
    child.on("close", code => code === 0 ? resolve(stdout) : reject(new Error(stderr || `${command} exited ${code}`)));
  });
}

const server = http.createServer(async (req, res) => {
  if (ALLOWED_ORIGIN && req.headers.origin !== ALLOWED_ORIGIN) return send(res, 403, { error: "Origin ditolak." });
  if (ALLOWED_ORIGIN) res.setHeader("access-control-allow-origin", ALLOWED_ORIGIN);
  res.setHeader("access-control-allow-headers", "authorization,content-type");
  res.setHeader("access-control-allow-methods", "POST,OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  if (req.method !== "POST" || req.url !== "/api/terminal") return send(res, 404, { error: "Tidak ditemukan." });
  if (req.headers.authorization !== `Bearer ${TOKEN}`) return send(res, 401, { error: "Token terminal tidak valid." });

  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 4096) return send(res, 413, { error: "Permintaan terlalu besar." });
  }
  let input;
  try { input = JSON.parse(raw || "{}"); } catch { return send(res, 400, { error: "JSON tidak valid." }); }

  if (input.action === "help") return send(res, 200, { output: "Perintah tersedia: help, status, sync-l. Shell bebas dinonaktifkan untuk keamanan. sync-l memerlukan GITHUB_TOKEN." });
  if (input.action === "status") return send(res, 200, { output: SINKRONISASI_AKTIF ? "Terminal API aktif. Sinkronisasi GitHub tersedia." : "Terminal API aktif dalam mode baca-saja. GITHUB_TOKEN belum diatur.", sync_enabled: SINKRONISASI_AKTIF });
  if (input.action !== "sync-l") return send(res, 400, { error: "Aksi tidak diizinkan. Gunakan help." });
  if (!SINKRONISASI_AKTIF) return send(res, 503, { error: "Sinkronisasi belum aktif. Atur GITHUB_TOKEN pada lingkungan peladen." });

  const work = await mkdtemp(path.join(tmpdir(), "webaplikasi-sync-"));
  const source = path.join(work, "source");
  const target = path.join(work, "target");
  const authUrl = (repo) => `https://x-access-token:${GITHUB_TOKEN}@github.com/planetbintang/${repo}.git`;
  try {
    await run("git", ["clone", "--depth", "1", "--branch", "io", authUrl(".L"), source]);
    await run("git", ["clone", "--depth", "1", "--branch", "io", authUrl("WEBAPLIKASI"), target]);
    await run("mkdir", ["-p", path.join(target, "webaplikasi")]);
    await run("rsync", ["-a", "--exclude=.git/", source + "/", path.join(target, "webaplikasi") + "/"]);
    await run("git", ["config", "user.name", "PlanetBintang Sync"], { cwd: target });
    await run("git", ["config", "user.email", "planetbintang-sync@users.noreply.github.com"], { cwd: target });
    await run("git", ["add", "webaplikasi/"], { cwd: target });
    const changed = await run("git", ["status", "--porcelain"], { cwd: target });
    if (!changed.trim()) return send(res, 200, { output: "Tidak ada perubahan; folder sudah sinkron." });
    await run("git", ["commit", "-m", "Copy .L repository into ./webaplikasi/"], { cwd: target });
    const commit = (await run("git", ["rev-parse", "HEAD"], { cwd: target })).trim();
    await run("git", ["push", "origin", "HEAD:io"], { cwd: target });
    return send(res, 200, { output: "Penyalinan dan push selesai.", commit });
  } catch (error) {
    return send(res, 500, { error: String(error.message).slice(0, 1800) });
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});

server.listen(PORT, "0.0.0.0", () => console.log(`Terminal API aktif pada port ${PORT}; mode ${SINKRONISASI_AKTIF ? "sinkronisasi" : "baca-saja"}.`));
