import { buatPenanganPlugin } from "./penghubung_plugin.js";

function wajib(fungsi, nama) {
  if (typeof fungsi !== "function") throw new TypeError("Layanan wajib belum tersedia: " + nama);
  return fungsi;
}

function basisDataSiap(data) {
  const status = String(data?.status || "").toLowerCase();
  return data?.tersambung === true || ["siap", "terhubung", "connected"].includes(status);
}

export function buatPenghubungPlugin({
  daftarPlugin,
  pengaturanPlugin = [],
  keamanan,
  basisData,
  penyedia = {}
} = {}) {
  if (!daftarPlugin || !Array.isArray(daftarPlugin.plugin)) {
    throw new TypeError("Registri 50 plugin belum dimuat.");
  }
  if (!keamanan || !basisData) {
    throw new TypeError("Lapisan keamanan dan basis data wajib dihubungkan.");
  }

  const autentikasi = wajib(keamanan.autentikasi, "keamanan.autentikasi");
  const otorisasi = wajib(keamanan.otorisasi, "keamanan.otorisasi");
  const verifikasiCsrf = wajib(keamanan.verifikasiCsrf, "keamanan.verifikasiCsrf");
  const ambilPengaturanBasisData = wajib(basisData.ambilPengaturanPlugin, "basisData.ambilPengaturanPlugin");
  const catatAudit = wajib(basisData.catatAuditPlugin, "basisData.catatAuditPlugin");
  const periksaBasisData = wajib(basisData.periksaKesehatan, "basisData.periksaKesehatan");
  const pengaturanLokal = new Map(pengaturanPlugin.map((item) => [item.id, item]));

  const ambilPengaturan = async (id) => {
    const tersimpan = await ambilPengaturanBasisData(id);
    return tersimpan || pengaturanLokal.get(id) || null;
  };

  const cariPenyedia = (id, nama) => {
    const langsung = penyedia[id + ":" + nama];
    const kelompok = penyedia[id];
    return typeof langsung === "function"
      ? langsung
      : kelompok && typeof kelompok[nama] === "function" ? kelompok[nama] : null;
  };

  const jalankan = async (plugin, operasi, masukan, konteks) => {
    const fungsi = cariPenyedia(plugin.id, operasi);
    if (!fungsi) {
      const galat = new Error("Penghubung penyedia belum dipasang untuk operasi ini.");
      galat.status = 503;
      galat.kode = "PENYEDIA_BELUM_TERHUBUNG";
      galat.pesan = galat.message;
      throw galat;
    }
    return fungsi({ masukan, konteks, plugin, operasi });
  };

  const periksaKesehatan = async (plugin) => {
    const dataBasis = await periksaBasisData();
    const target = plugin
      ? [await ambilPengaturan(plugin.id)]
      : await Promise.all(daftarPlugin.plugin.map((item) => ambilPengaturan(item.id)));
    const konfigurasi = target.filter(Boolean);
    const operasi = konfigurasi.flatMap((item) =>
      (item.operasi || []).map((definisi) => ({
        id: item.id,
        nama: definisi.nama,
        terhubung: Boolean(cariPenyedia(item.id, definisi.nama))
      }))
    );
    const tersedia = operasi.filter((item) => item.terhubung).length;
    const siap = basisDataSiap(dataBasis) && operasi.length > 0 && tersedia === operasi.length;
    return {
      status: siap ? "siap" : "sebagian",
      tersambung: siap,
      basis_data: basisDataSiap(dataBasis) ? "tersambung" : "belum_tersambung",
      jumlah_plugin: plugin ? konfigurasi.length : daftarPlugin.plugin.length,
      jumlah_operasi: operasi.length,
      penangan_tersedia: tersedia,
      operasi_belum_terhubung: operasi.length - tersedia
    };
  };

  return buatPenanganPlugin({
    daftarPlugin,
    autentikasi,
    otorisasi,
    ambilPengaturan,
    jalankan,
    catatAudit,
    verifikasiCsrf,
    periksaKesehatan
  });
}

export default buatPenghubungPlugin;
