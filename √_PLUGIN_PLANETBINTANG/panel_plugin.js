const jawaban = await fetch("./daftar_plugin.json", { cache: "no-store" });
if (!jawaban.ok) throw new Error("Registri plugin tidak dapat dibaca.");
const registri = await jawaban.json();
const el = (id) => document.getElementById(id);
const wadah = el("daftarPlugin");
const daftarPlugin = Array.isArray(registri.plugin) ? registri.plugin : [];
const statusPlugin = new Map();

function tampilkan(cari = "") {
  const kata = cari.trim().toLocaleLowerCase("id");
  const hasil = daftarPlugin.filter((p) => [p.nama, p.judul, p.kelompok, ...(p.operasi || [])].join(" ").toLocaleLowerCase("id").includes(kata));
  el("jumlahPlugin").textContent = String(daftarPlugin.length);
  el("jumlahKelompok").textContent = String(new Set(daftarPlugin.map((p) => p.kelompok)).size);
  el("jumlahTampil").textContent = hasil.length + " dari " + daftarPlugin.length;
  wadah.replaceChildren();
  for (const p of hasil) {
    const kartu = document.createElement("article"); kartu.className = "kartu";
    const kepala = document.createElement("header"), judul = document.createElement("h3"), tag = document.createElement("span");
    judul.textContent = p.judul || p.nama; tag.className = "tag"; tag.textContent = p.kelompok || "umum"; kepala.append(judul, tag);
    const uraian = document.createElement("p"); uraian.textContent = "Operasi tersedia: " + (p.operasi || []).join(", ");
    const jalur = document.createElement("small"); jalur.textContent = p.jalur || "Jalur plugin belum dicantumkan";
    const status = document.createElement("p"); status.className = "hasil";
    const info = statusPlugin.get(p.id);
    status.textContent = info ? (info.tersambung ? "Seluruh operasi terhubung" : "Belum lengkap · " + info.terhubung + "/" + info.total + " operasi") : "Belum diperiksa";
    status.dataset.keadaan = info?.tersambung ? "baik" : "peringatan";
    kartu.append(kepala, uraian, jalur, status); wadah.append(kartu);
  }
  if (!hasil.length) { const kosong = document.createElement("p"); kosong.textContent = "Plugin tidak ditemukan."; wadah.append(kosong); }
}

async function ujiPeladen() {
  el("statusLayanan").textContent = "Menghubungkan…"; el("statusBackend").textContent = "Memeriksa";
  try {
    const r = await fetch("/api/planetbintang/plugin/status", { headers: { Accept: "application/json" }, credentials: "same-origin", cache: "no-store" });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.pesan || "Gerbang backend belum siap.");
    const total = Number(data.jumlah_operasi || 0), terhubung = Number(data.operasi_terhubung ?? data.penangan_tersedia ?? 0);
    el("statusLayanan").textContent = data.pesan || "Gerbang peladen merespons";
    el("statusBackend").textContent = terhubung + " dari " + total + " operasi";
  } catch (e) {
    el("statusLayanan").textContent = e.message || "Backend belum terhubung";
    el("statusBackend").textContent = "Belum aktif";
  }
}

async function periksaSemuaPlugin() {
  const tombol = el("ujiSemuaPlugin");
  if (tombol) { tombol.disabled = true; tombol.textContent = "Memeriksa…"; }
  try {
    for (let i = 0; i < daftarPlugin.length; i += 5) {
      const hasil = await Promise.all(daftarPlugin.slice(i, i + 5).map(async (p) => {
        try {
          const r = await fetch("/api/planetbintang/plugin/" + encodeURIComponent(p.id) + "/status", { method: "GET", credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
          const data = await r.json().catch(() => ({}));
          const total = Number(data.jumlah_operasi || (p.operasi || []).length);
          const terhubung = Number(data.operasi_terhubung ?? data.penangan_tersedia ?? 0);
          return [p.id, { tersambung: r.ok && data.tersambung === true, terhubung, total }];
        } catch { return [p.id, { tersambung: false, terhubung: 0, total: (p.operasi || []).length }]; }
      }));
      for (const [id, info] of hasil) statusPlugin.set(id, info);
      tampilkan(el("cariPlugin").value);
    }
    const siap = [...statusPlugin.values()].filter((x) => x.tersambung).length;
    el("statusLayanan").textContent = siap + " dari " + daftarPlugin.length + " plugin siap";
  } finally {
    if (tombol) { tombol.disabled = false; tombol.textContent = "Periksa seluruh plugin"; }
  }
}

function validasiDomain(v) {
  const s = v.trim().toLowerCase(); if (!s || s.length > 253) return false;
  const bagian = s.split(".");
  return bagian.length >= 2 && bagian.every((x) => x.length > 0 && x.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x)) && /^[a-z]{2,63}$/.test(bagian.at(-1));
}
function validasiIpv4(v) { const a = v.trim().split("."); return a.length === 4 && a.every((x) => /^(0|[1-9][0-9]{0,2})$/.test(x) && Number(x) <= 255); }

el("cariPlugin").addEventListener("input", (e) => tampilkan(e.target.value));
el("ujiLayanan").addEventListener("click", ujiPeladen);
el("ujiSemuaPlugin")?.addEventListener("click", periksaSemuaPlugin);
el("ujiDomain").addEventListener("click", () => {
  const ok = validasiDomain(el("domainUji").value);
  el("hasilDomain").textContent = ok ? "Format domain valid. Kepemilikan dan DNS belum diperiksa." : "Format domain tidak valid.";
  el("hasilDomain").className = "hasil " + (ok ? "baik" : "buruk");
});
el("ujiIp").addEventListener("click", () => {
  const ok = validasiIpv4(el("ipUji").value);
  el("hasilIp").textContent = ok ? "Format IPv4 valid. Alamat belum diuji pada jaringan." : "Format IPv4 tidak valid.";
  el("hasilIp").className = "hasil " + (ok ? "baik" : "buruk");
});
tampilkan();
ujiPeladen();
