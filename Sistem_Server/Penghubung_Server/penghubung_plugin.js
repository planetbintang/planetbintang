import { buatLayananPlugin } from "../../√_PLUGIN_PLANETBINTANG/registri_peladen.js";

const AWAL_RUTE_PLUGIN = "/api/planetbintang/plugin";

export function buatPenghubungPlugin(dependensi) {
  const layanan = buatLayananPlugin(dependensi);
  return Object.freeze({
    async tangani(request) {
      const alamat = new URL(request.url);
      if (alamat.pathname !== AWAL_RUTE_PLUGIN && !alamat.pathname.startsWith(AWAL_RUTE_PLUGIN + "/")) return null;
      return layanan.tangani(request);
    },
    periksa: () => layanan.periksa(),
    daftarPlugin: layanan.daftar
  });
}

export default buatPenghubungPlugin;
