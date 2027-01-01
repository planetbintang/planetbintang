"use strict";

/*
 * PB PELADEN MANDIRI √
 * API pusat dan autentikasi GitHub untuk identitas acctsysstorage.
 * Rahasia hanya dibaca dari lingkungan peladen, bukan dari berkas publik.
 */
const crypto = require("node:crypto");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { Pool } = require("pg");

const wajib = ["PB_DATABASE_URL", "PB_GITHUB_CLIENT_ID", "PB_GITHUB_CLIENT_SECRET", "PB_GITHUB_CALLBACK_URL", "PB_WEB_ORIGIN"];
for (const nama of wajib) {
  if (!process.env[nama]) throw new Error("Konfigurasi wajib belum diatur: " + nama);
}

const app = express();
const pool = new Pool({
  connectionString: process.env.PB_DATABASE_URL,
  ssl: process.env.PB_DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});
const port = Number(process.env.PB_PORT || 8080);
const pemilikGitHubId = "290618517";
const pemilikGitHubLogin = "planetbintang";
const asalWeb = new URL(process.env.PB_WEB_ORIGIN).origin;
const cookieAman = process.env.NODE_ENV === "production";

app.disable("x-powered-by");
app.set("trust proxy", process.env.PB_TRUST_PROXY === "true" ? 1 : false);
app.use(helmet({ contentSecurityPolicy: false }));
app.use((req, res, next) => {
  const asal = req.get("origin");
  if (asal === asalWeb) {
    res.setHeader("Access-Control-Allow-Origin", asalWeb);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    if (asal !== asalWeb) return res.status(403).end();
    return res.status(204).end();
  }
  next();
});
app.use(express.json({ limit: "32kb" }));
app.use(rateLimit({ windowMs: 60000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }));
app.use("/api/auth", (_req, res, next) => { res.setHeader("Cache-Control", "no-store"); next(); });

function acak(ukuran = 32) {
  return crypto.randomBytes(ukuran).toString("base64url");
}
function ringkas(nilai) {
  return crypto.createHash("sha256").update(nilai).digest("hex");
}
function cookie(nama, nilai, umur) {
  const bagian = [nama + "=" + encodeURIComponent(nilai), "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=" + umur];
  if (cookieAman) bagian.push("Secure");
  return bagian.join("; ");
}
function hapusCookie(nama) {
  return cookie(nama, "", 0);
}
function asalSah(req, res, next) {
  const asal = req.get("origin");
  if (asal && asal !== asalWeb) return res.status(403).json({ ok: false, pesan: "Asal permintaan tidak diizinkan." });
  next();
}
function asalWajib(req, res, next) {
  const asal = req.get("origin");
  if (!asal || asal !== asalWeb) return res.status(403).json({ ok: false, pesan: "Asal permintaan wajib sesuai situs pusat." });
  next();
}
function ambilCookie(req, nama) {
  const isi = req.headers.cookie || "";
  for (const bagian of isi.split(";")) {
    const titik = bagian.trim().indexOf("=");
    if (titik > 0 && bagian.trim().slice(0, titik) === nama) {
      try { return decodeURIComponent(bagian.trim().slice(titik + 1)); } catch { return ""; }
    }
  }
  return "";
}
async function sesiPemilik(req, res, next) {
  try {
    const token = ambilCookie(req, "pb_sesi");
    if (!token) return res.status(401).json({ ok: false, pesan: "Sesi pemilik tidak ditemukan." });
    const hasil = await pool.query(
      "SELECT pemilik_id, github_login, berlaku_hingga FROM pb_sesi WHERE token_hash=$1 AND berlaku_hingga>NOW()",
      [ringkas(token)]
    );
    if (!hasil.rowCount) return res.status(401).json({ ok: false, pesan: "Sesi tidak berlaku atau telah berakhir." });
    req.pemilik = hasil.rows[0];
    next();
  } catch (galat) {
    next(galat);
  }
}
async function permintaanGitHub(url, pilihan = {}) {
  const jawaban = await fetch(url, {
    ...pilihan,
    headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(pilihan.headers || {}) },
    signal: AbortSignal.timeout(12000)
  });
  if (!jawaban.ok) throw new Error("Layanan identitas GitHub menolak permintaan.");
  return jawaban.json();
}

app.get("/api/pb/status", async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, sistem: "√", alamat_logis: "pb://", layanan: "pb_peladen_mandiri", basis_data: "tersambung", provisioning: "dinonaktifkan" });
  } catch {
    res.status(503).json({ ok: false, sistem: "√", layanan: "pb_peladen_mandiri", basis_data: "tidak_tersambung", provisioning: "dinonaktifkan" });
  }
});

app.get("/api/pb/siap", sesiPemilik, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    ok: true,
    sistem: "√",
    identitas: "acctsysstorage",
    pemilik: "planetbintang",
    modul: { identitas: "aktif", gerbang_api: "aktif", basis_data: "aktif", komputasi: "belum_dipasang", penyimpanan: "belum_dipasang", hosting: "belum_dipasang" },
    provisioning: { diizinkan: false, status: "menunggu_persetujuan_pemilik" }
  });
});

app.get("/api/auth/github", asalSah, (_req, res) => {
  const state = acak(32);
  res.setHeader("Set-Cookie", cookie("pb_oauth_state", state, 600));
  const tujuan = new URL("https://github.com/login/oauth/authorize");
  tujuan.searchParams.set("client_id", process.env.PB_GITHUB_CLIENT_ID);
  tujuan.searchParams.set("redirect_uri", process.env.PB_GITHUB_CALLBACK_URL);
  tujuan.searchParams.set("scope", "read:user");
  tujuan.searchParams.set("state", state);
  res.redirect(302, tujuan.toString());
});

app.get("/api/auth/github/callback", async (req, res, next) => {
  try {
    if (req.query.error) return res.status(400).send("Proses masuk GitHub dibatalkan atau ditolak.");
    const stateCookie = ambilCookie(req, "pb_oauth_state");
    const stateMasuk = String(req.query.state || "");
    res.append("Set-Cookie", hapusCookie("pb_oauth_state"));
    if (!stateCookie || !stateMasuk || stateCookie.length !== stateMasuk.length ||
        !crypto.timingSafeEqual(Buffer.from(stateCookie), Buffer.from(stateMasuk))) {
      return res.status(400).send("Verifikasi OAuth gagal. Silakan mulai masuk kembali.");
    }
    if (!req.query.code) return res.status(400).send("Kode OAuth tidak tersedia.");
    const dataToken = await permintaanGitHub("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.PB_GITHUB_CLIENT_ID,
        client_secret: process.env.PB_GITHUB_CLIENT_SECRET,
        code: String(req.query.code),
        redirect_uri: process.env.PB_GITHUB_CALLBACK_URL
      })
    });
    if (!dataToken.access_token) return res.status(401).send("Pertukaran kode identitas gagal.");
    const profil = await permintaanGitHub("https://api.github.com/user", {
      headers: { Authorization: "Bearer " + dataToken.access_token }
    });
    if (String(profil.id) !== pemilikGitHubId || profil.login !== pemilikGitHubLogin) {
      return res.status(403).send("Akun GitHub ini tidak terdaftar sebagai pemilik pusat √.");
    }
    const sesi = acak(48);
    const masaBerlaku = Number(process.env.PB_SESSION_HOURS || 12);
    if (!Number.isInteger(masaBerlaku) || masaBerlaku < 1 || masaBerlaku > 24) {
      return res.status(500).send("Masa sesi harus berupa bilangan bulat 1 sampai 24 jam.");
    }
    await pool.query(
      "INSERT INTO pb_sesi (token_hash,pemilik_id,github_login,berlaku_hingga) VALUES ($1,$2,$3,NOW()+($4 || ' hours')::interval)",
      [ringkas(sesi), pemilikGitHubId, pemilikGitHubLogin, String(masaBerlaku)]
    );
    res.append("Set-Cookie", cookie("pb_sesi", sesi, masaBerlaku * 3600));
    res.redirect(302, asalWeb + "/?pb_masuk=berhasil");
  } catch (galat) {
    next(galat);
  }
});

app.get("/api/auth/sesi", sesiPemilik, (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({ ok: true, identitas: "acctsysstorage", ownername: "PBPEMILIK", github_login: req.pemilik.github_login, akses: "pemilik_pusat" });
});

app.post("/api/auth/keluar", asalWajib, async (req, res, next) => {
  try {
    const token = ambilCookie(req, "pb_sesi");
    if (token) await pool.query("DELETE FROM pb_sesi WHERE token_hash=$1", [ringkas(token)]);
    res.setHeader("Set-Cookie", hapusCookie("pb_sesi"));
    res.json({ ok: true, pesan: "Sesi pusat telah ditutup." });
  } catch (galat) {
    next(galat);
  }
});

app.use((galat, _req, res, _next) => {
  console.error("PB_PELADEN_GAGAL", galat.message);
  res.status(500).json({ ok: false, pesan: "Terjadi kesalahan pada peladen pusat." });
});

pool.query("SELECT 1").then(() => {
  app.listen(port, "0.0.0.0", () => console.log("PB PELADEN √ aktif pada port " + port));
}).catch((galat) => {
  console.error("Basis data pusat gagal tersambung:", galat.message);
  process.exit(1);
});

process.on("SIGTERM", async () => {
  await pool.end();
  process.exit(0);
});
