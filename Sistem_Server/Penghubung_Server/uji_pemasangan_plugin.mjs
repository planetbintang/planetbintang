import assert from "node:assert/strict";
import { buatPenanganPermintaanUtama } from "./pasang_rute_plugin.js";

let jumlahRutePlugin = 0;
let jumlahRuteLama = 0;
const penghubungPlugin = async (request) => {
  jumlahRutePlugin += 1;
  return new Response(JSON.stringify({ jalur: new URL(request.url).pathname }), { status: 200 });
};
const penanganLama = async () => {
  jumlahRuteLama += 1;
  return new Response("Penangan lama tetap berjalan.", { status: 200 });
};
const tangani = buatPenanganPermintaanUtama({ penghubungPlugin, penanganLain: penanganLama });

const jawabanPlugin = await tangani(new Request("https://planetbintang.com/api/planetbintang/plugin/status"));
assert.equal(jawabanPlugin.status, 200);
assert.equal((await jawabanPlugin.json()).jalur, "/api/planetbintang/plugin/status");
assert.equal(jumlahRutePlugin, 1);
assert.equal(jumlahRuteLama, 0);

const jawabanLama = await tangani(new Request("https://planetbintang.com/"));
assert.equal(await jawabanLama.text(), "Penangan lama tetap berjalan.");
assert.equal(jumlahRuteLama, 1);

assert.throws(
  () => buatPenanganPermintaanUtama({ penghubungPlugin: null, penanganLain: penanganLama }),
  /Penghubung plugin/
);
assert.throws(
  () => buatPenanganPermintaanUtama({ penghubungPlugin, penanganLain: null }),
  /Penangan permintaan utama/
);
console.log("Lulus: rute plugin terpasang dan penangan lama tetap dipertahankan.");
