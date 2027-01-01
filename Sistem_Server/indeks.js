// Gerbang ekspor layanan sisi server PlanetBintang.
import daftarPlugin from "../√_PLUGIN_PLANETBINTANG/daftar_plugin.json" assert { type: "json" };
import { daftarPluginPeladen } from "../√_PLUGIN_PLANETBINTANG/registri_peladen.js";
import { buatPenghubungPlugin } from "./Pengelola_Permintaan/pemasang_plugin.js";
import { buatPenanganPermintaanUtama } from "./Penghubung_Server/pasang_rute_plugin.js";

export { buatPenanganPlugin } from "./Pengelola_Permintaan/penghubung_plugin.js";
export { buatPenghubungPlugin } from "./Pengelola_Permintaan/pemasang_plugin.js";
export { buatPenanganPermintaanUtama } from "./Penghubung_Server/pasang_rute_plugin.js";

export function buatGerbangPluginPlanetBintang({ keamanan, basisData, penyedia = {} } = {}) {
  return buatPenghubungPlugin({
    daftarPlugin,
    pengaturanPlugin: daftarPluginPeladen,
    keamanan,
    basisData,
    penyedia
  });
}

export function buatPenanganServerPlanetBintang({
  keamanan,
  basisData,
  penyedia = {},
  penanganLain
} = {}) {
  if (typeof penanganLain !== "function") {
    throw new TypeError("Penangan server lama wajib disediakan agar rute yang sudah ada tetap berjalan.");
  }
  const penghubungPlugin = buatGerbangPluginPlanetBintang({
    keamanan,
    basisData,
    penyedia
  });
  return buatPenanganPermintaanUtama({ penghubungPlugin, penanganLain });
}
