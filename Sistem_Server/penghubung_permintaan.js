import { buatGerbangPluginPlanetBintang } from "./indeks.js";

const AWAL_RUTE_PLUGIN = "/api/planetbintang/plugin";

export function buatPenanganPermintaanPlanetBintang({
  penanganLama,
  keamanan,
  basisData,
  penyedia = {}
} = {}) {
  if (typeof penanganLama !== "function") {
    throw new TypeError("Penangan permintaan lama wajib diberikan agar seluruh rute yang ada tetap berjalan.");
  }

  const tanganiPlugin = buatGerbangPluginPlanetBintang({ keamanan, basisData, penyedia });

  return async function tanganiPermintaan(request, konteks) {
    const alamat = new URL(request.url);
    if (alamat.pathname === AWAL_RUTE_PLUGIN || alamat.pathname.startsWith(AWAL_RUTE_PLUGIN + "/")) {
      return tanganiPlugin(request, konteks);
    }
    return penanganLama(request, konteks);
  };
}

export default buatPenanganPermintaanPlanetBintang;
