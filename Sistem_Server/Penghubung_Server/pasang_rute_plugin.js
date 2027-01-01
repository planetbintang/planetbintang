/**
 * Memasang gerbang plugin di depan pengendali HTTP utama tanpa mengganti rute lama.
 * Penghubung dapat berupa fungsi penangan atau objek yang memiliki metode tangani.
 */
export function buatPenanganPermintaanUtama({ penghubungPlugin, penanganLain }) {
  const tanganiPlugin = typeof penghubungPlugin === "function"
    ? penghubungPlugin
    : penghubungPlugin?.tangani;

  if (typeof tanganiPlugin !== "function") {
    throw new TypeError("Penghubung plugin wajib berupa fungsi penangan atau memiliki metode tangani.");
  }
  if (typeof penanganLain !== "function") {
    throw new TypeError("Penangan permintaan utama wajib tersedia.");
  }

  return async function tanganiPermintaanUtama(request, konteks) {
    const alamat = new URL(request.url);
    const dasar = "/api/planetbintang/plugin";
    const jalurPlugin = alamat.pathname === dasar || alamat.pathname.startsWith(dasar + "/");

    if (jalurPlugin) {
      const jawabanPlugin = await tanganiPlugin.call(penghubungPlugin, request, konteks);
      if (jawabanPlugin instanceof Response) return jawabanPlugin;
      return new Response(JSON.stringify({
        kode: "GERBANG_PLUGIN_TIDAK_MEMBERI_JAWABAN",
        pesan: "Gerbang plugin tidak menghasilkan tanggapan."
      }), {
        status: 502,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    return penanganLain(request, konteks);
  };
}

export default buatPenanganPermintaanUtama;
