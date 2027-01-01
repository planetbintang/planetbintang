/* PEKERJA LAYANAN ROOT BUS AEEA — injeksi lintas halaman dalam lingkup .L. */
"use strict";
const VERSI = "planetbintang-root-bus-v2-pusat";
self.addEventListener("install", function (peristiwa) {
  peristiwa.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", function (peristiwa) {
  peristiwa.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function (peristiwa) {
  const permintaan = peristiwa.request;
  if (permintaan.method !== "GET" || permintaan.mode !== "navigate") return;
  const tujuan = new URL(permintaan.url);
  const lingkup = new URL(self.registration.scope);
  if (tujuan.origin !== lingkup.origin || !tujuan.pathname.startsWith(lingkup.pathname)) return;
  peristiwa.respondWith((async function () {
    const jawaban = await fetch(permintaan);
    const tipe = jawaban.headers.get("content-type") || "";
    if (!jawaban.ok || !tipe.includes("text/html")) return jawaban;
    const teks = await jawaban.text();
    if (teks.includes('data-pb-root-bus-loader="aktif"')) {
      return new Response(teks, { status: jawaban.status, statusText: jawaban.statusText, headers: jawaban.headers });
    }
    const pemuat = new URL("root_bus_aeea/pemuat_root.js", lingkup).href;
    const tag = '<script defer src="' + pemuat + '" data-pb-root-bus-loader="aktif"></script>';
    const hasil = /<\/head>/i.test(teks) ? teks.replace(/<\/head>/i, tag + "</head>") : tag + teks;
    const kepala = new Headers(jawaban.headers);
    ["content-length", "content-encoding", "etag", "content-md5"].forEach(function (nama) { kepala.delete(nama); });
    return new Response(hasil, { status: jawaban.status, statusText: jawaban.statusText, headers: kepala });
  })());
});
