const METODE_DIIZINKAN = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
const BATAS_MASUKAN = 65536;
function periksaObjek(masukan) {
  if (masukan === null || typeof masukan !== "object" || Array.isArray(masukan)) throw new TypeError("Masukan harus berupa objek.");
  if (new TextEncoder().encode(JSON.stringify(masukan)).length > BATAS_MASUKAN) throw new RangeError("Ukuran masukan melampaui batas 64 KiB.");
}
function susunAlamat(dasar, operasi, masukan) {
  const alamat = new URL(dasar.replace(/\/$/, "") + "/" + encodeURIComponent(operasi), globalThis.location?.origin || "https://planetbintang.com");
  for (const [kunci, nilai] of Object.entries(masukan)) if (nilai !== undefined && nilai !== null) alamat.searchParams.set(kunci, typeof nilai === "string" ? nilai : JSON.stringify(nilai));
  return alamat.pathname + alamat.search;
}
export function buatKlienPlugin(pengaturan, pilihan = {}) {
  if (!pengaturan || typeof pengaturan.titik_api !== "string" || !Array.isArray(pengaturan.operasi)) throw new TypeError("Pengaturan plugin tidak lengkap.");
  const ambil = pilihan.fetch || globalThis.fetch;
  if (typeof ambil !== "function") throw new Error("Fungsi jaringan tidak tersedia.");
  async function kirim(operasi, masukan = {}, opsi = {}) {
    const definisi = pengaturan.operasi.find((item) => item.nama === operasi);
    if (!definisi) throw new Error("Operasi plugin tidak terdaftar.");
    periksaObjek(masukan);
    const metode = String(opsi.metode || definisi.metode || "POST").toUpperCase();
    if (!METODE_DIIZINKAN.has(metode)) throw new Error("Metode permintaan tidak diizinkan.");
    const pengendali = new AbortController();
    const waktu = setTimeout(() => pengendali.abort(new Error("Permintaan melewati batas waktu.")), Math.max(1000, Math.min(Number(pengaturan.timeout_ms) || 15000, 60000)));
    const batalkan = () => pengendali.abort(opsi.signal?.reason);
    if (opsi.signal) { if (opsi.signal.aborted) batalkan(); else opsi.signal.addEventListener("abort", batalkan, { once: true }); }
    const alamat = metode === "GET" ? susunAlamat(pengaturan.titik_api, operasi, masukan) : pengaturan.titik_api.replace(/\/$/, "") + "/" + encodeURIComponent(operasi);
    const headers = { Accept: "application/json" };
    const tokenCsrf = opsi.tokenCsrf || globalThis.document?.querySelector('meta[name="csrf-token"]')?.content || "";
    if (metode !== "GET" && tokenCsrf) headers["X-CSRF-Token"] = tokenCsrf;
    const permintaan = { method: metode, credentials: "same-origin", headers, signal: pengendali.signal, cache: "no-store" };
    if (metode !== "GET") { headers["Content-Type"] = "application/json"; permintaan.body = JSON.stringify(masukan); }
    try {
      const jawaban = await ambil(alamat, permintaan);
      const isi = await jawaban.json().catch(() => ({}));
      if (!jawaban.ok) { const galat = new Error(isi.pesan || "Layanan plugin gagal memproses permintaan."); galat.status = jawaban.status; galat.kode = isi.kode || "KESALAHAN_LAYANAN"; throw galat; }
      return isi;
    } finally { clearTimeout(waktu); opsi.signal?.removeEventListener("abort", batalkan); }
  }
  async function periksaKesehatan() {
    const alamat = pengaturan.titik_status || "/api/planetbintang/plugin/" + encodeURIComponent(pengaturan.id) + "/status";
    const jawaban = await ambil(alamat, { method: "GET", credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
    const isi = await jawaban.json().catch(() => ({}));
    if (!jawaban.ok) { const galat = new Error(isi.pesan || "Pemeriksaan kesehatan layanan gagal."); galat.status = jawaban.status; throw galat; }
    return isi;
  }
  return Object.freeze({ kirim, periksaKesehatan });
}
