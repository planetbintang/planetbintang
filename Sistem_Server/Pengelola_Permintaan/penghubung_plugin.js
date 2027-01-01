const UKURAN_MAKSIMAL = 65536;
const metodeDiizinkan = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
const jawaban = (status, isi) => new Response(JSON.stringify(isi), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  }
});
const galat = (status, kode, pesan) => jawaban(status, { kode, pesan });

export function buatPenanganPlugin(layanan = {}) {
  if (!layanan.daftarPlugin || !Array.isArray(layanan.daftarPlugin.plugin)) {
    throw new TypeError("Daftar plugin server belum dipasang.");
  }
  const wajib = [
    "autentikasi", "otorisasi", "ambilPengaturan", "jalankan",
    "catatAudit", "verifikasiCsrf", "periksaKesehatan"
  ];
  for (const nama of wajib) {
    if (typeof layanan[nama] !== "function") {
      throw new TypeError("Layanan server wajib belum dipasang: " + nama);
    }
  }

  return async function tangani(request) {
    const url = new URL(request.url);
    const dasar = "/api/planetbintang/plugin";
    if (url.pathname !== dasar && !url.pathname.startsWith(dasar + "/")) {
      return galat(404, "RUTE_TIDAK_DITEMUKAN", "Rute plugin tidak ditemukan.");
    }
    if (request.headers.get("origin") && request.headers.get("origin") !== url.origin) {
      return galat(403, "ASAL_DITOLAK", "Asal permintaan tidak diizinkan.");
    }

    if (url.pathname === dasar + "/status") {
      if (request.method !== "GET") {
        return galat(405, "METODE_TIDAK_DIIZINKAN", "Pemeriksaan status hanya menerima GET.");
      }
      let sesi;
      try { sesi = await layanan.autentikasi(request); }
      catch { return galat(401, "AUTENTIKASI_GAGAL", "Sesi pengguna tidak sah."); }
      if (!sesi) return galat(401, "AUTENTIKASI_DIBUTUHKAN", "Masuk diperlukan untuk melihat status plugin.");
      const pusat = layanan.daftarPlugin.plugin.find((item) => item.id === "plugin_50_pusat_kendali_integrasi");
      if (!pusat) return galat(503, "PUSAT_KENDALI_TIDAK_SIAP", "Pengaturan pusat kendali tidak ditemukan.");
      try {
        if (!await layanan.otorisasi(sesi, { plugin: pusat, operasi: "periksa_kesehatan", izin: "baca" })) {
          return galat(403, "IZIN_DITOLAK", "Izin melihat status plugin tidak mencukupi.");
        }
        const hasil = await layanan.periksaKesehatan(null, { pengguna: sesi });
        return jawaban(200, hasil);
      } catch {
        return galat(503, "PEMERIKSAAN_GAGAL", "Pemeriksaan kesehatan sistem gagal.");
      }
    }

    const cocok = url.pathname.match(/^\/api\/planetbintang\/plugin\/([a-z0-9_]+)(?:\/([a-z0-9_]+))?\/?$/);
    if (!cocok) return galat(404, "RUTE_TIDAK_DITEMUKAN", "Rute plugin tidak ditemukan.");
    const id = cocok[1];
    const operasi = cocok[2] || "status";
    const plugin = layanan.daftarPlugin.plugin.find((item) => item.id === id);
    if (!plugin) return galat(404, "PLUGIN_TIDAK_DITEMUKAN", "Plugin tidak terdaftar.");

    let sesi;
    try { sesi = await layanan.autentikasi(request); }
    catch { return galat(401, "AUTENTIKASI_GAGAL", "Sesi pengguna tidak sah."); }
    if (!sesi) return galat(401, "AUTENTIKASI_DIBUTUHKAN", "Masuk diperlukan untuk menggunakan plugin.");

    let pengaturan;
    try { pengaturan = await layanan.ambilPengaturan(id); }
    catch { return galat(503, "PENGATURAN_TIDAK_SIAP", "Pengaturan backend plugin belum tersedia."); }
    if (!pengaturan || pengaturan.id !== id) {
      return galat(503, "PENGATURAN_TIDAK_VALID", "Pengaturan plugin tidak sah.");
    }

    const definisi = operasi === "status"
      ? { nama: "status", metode: "GET", izin: "baca" }
      : pengaturan.operasi.find((item) => item.nama === operasi);
    if (!definisi) return galat(404, "OPERASI_TIDAK_DITEMUKAN", "Operasi tidak terdaftar pada plugin.");
    const metode = String(definisi.metode || "").toUpperCase();
    if (!metodeDiizinkan.has(metode) || request.method !== metode) {
      return galat(405, "METODE_TIDAK_DIIZINKAN", "Metode HTTP tidak sesuai dengan pengaturan operasi.");
    }
    try {
      if (!await layanan.otorisasi(sesi, { plugin, operasi, izin: definisi.izin })) {
        return galat(403, "IZIN_DITOLAK", "Pengguna tidak memiliki izin untuk operasi ini.");
      }
    } catch {
      return galat(403, "OTORISASI_GAGAL", "Pemeriksaan izin gagal.");
    }

    if (metode !== "GET") {
      try {
        if (!await layanan.verifikasiCsrf(request, sesi)) {
          return galat(403, "CSRF_DITOLAK", "Token perlindungan permintaan tidak sah.");
        }
      } catch {
        return galat(403, "CSRF_GAGAL", "Pemeriksaan perlindungan permintaan gagal.");
      }
    }

    if (operasi === "status") {
      try { return jawaban(200, await layanan.periksaKesehatan(plugin, { pengguna: sesi })); }
      catch { return galat(503, "PEMERIKSAAN_GAGAL", "Pemeriksaan kesehatan plugin gagal."); }
    }

    let masukan = {};
    if (metode === "GET") {
      url.searchParams.forEach((nilai, kunci) => { masukan[kunci] = nilai; });
    } else {
      const panjang = Number(request.headers.get("content-length") || 0);
      if (panjang > UKURAN_MAKSIMAL) {
        return galat(413, "MUATAN_TERLALU_BESAR", "Ukuran masukan melampaui batas.");
      }
      let teks;
      try { teks = await request.text(); }
      catch { return galat(400, "MUATAN_TIDAK_TERBACA", "Masukan tidak dapat dibaca."); }
      if (new TextEncoder().encode(teks).length > UKURAN_MAKSIMAL) {
        return galat(413, "MUATAN_TERLALU_BESAR", "Ukuran masukan melampaui batas.");
      }
      try { masukan = teks ? JSON.parse(teks) : {}; }
      catch { return galat(400, "JSON_TIDAK_SAH", "Masukan harus berupa JSON yang sah."); }
      if (!masukan || typeof masukan !== "object" || Array.isArray(masukan)) {
        return galat(400, "BENTUK_MASUKAN_TIDAK_SAH", "Masukan harus berupa objek JSON.");
      }
    }

    const konteks = {
      pengguna: sesi,
      plugin,
      operasi,
      permintaanId: request.headers.get("x-request-id") || Date.now().toString(36)
    };
    try {
      const hasil = await layanan.jalankan(plugin, operasi, masukan, konteks);
      await layanan.catatAudit({
        pengguna: sesi.id || sesi.sub || "pengguna",
        plugin: id,
        operasi,
        hasil: "berhasil",
        permintaanId: konteks.permintaanId
      });
      return jawaban(200, { berhasil: true, data: hasil ?? null });
    } catch (e) {
      try {
        await layanan.catatAudit({
          pengguna: sesi.id || sesi.sub || "pengguna",
          plugin: id,
          operasi,
          hasil: "gagal",
          permintaanId: konteks.permintaanId,
          kode: e.kode || "KEGAGALAN_PLUGIN"
        });
      } catch {}
      return galat(
        Number(e.status) >= 400 && Number(e.status) < 600 ? Number(e.status) : 502,
        e.kode || "KEGAGALAN_PLUGIN",
        e.pesan || "Operasi plugin gagal diproses."
      );
    }
  };
}
