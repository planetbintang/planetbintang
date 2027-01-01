# Protokol PB

Protokol PB adalah lapisan aturan, kontrak, identitas rute, registri kemampuan, dan siklus hidup layanan internal PlanetBintang. Protokol ini bukan implementasi W3C dan tidak mengklaim identitas, sertifikasi, atau kepemilikan W3C.

## Prinsip
- Modular: setiap folder memiliki tanggung jawab terbatas.
- Backward-compatible: tidak mengganti atau menghapus sistem lama.
- Explicit routing: rute memakai skema internal `pb://` dan adapter web biasa.
- Secure by default: rahasia hanya di server; validasi input dan izin wajib.
- Observable: status, versi, dan hasil pengujian dapat diperiksa.

## Pusat sistem PlanetBintang
Konfigurasi induk berada di `configuration/defaults.json`. Identitas pusat adalah PLANETBINTANG, protokol internal adalah PB, dan alamat Root Bus adalah `pb://root/`. Root Bus mengoordinasikan komunikasi internal melalui PB Router, PB Executor, PB Dispatcher, registri layanan, dan RILEWAY.

## PB Root Bus
Implementasi inti: `rootbus/index.js`; dokumentasi integrasi: `rootbus/README.md`. Root Bus menjadi lapisan integrasi internal di atas router PB yang sudah ada. Ia menyediakan pendaftaran komponen, pemeriksaan skema, pemeriksaan kapabilitas, batas ukuran muatan, batas waktu, serta status integrasi. Komponen yang belum dipasang melalui adapter backend tidak dianggap aktif.

## Modul
`core`, `architecture`, `framework`, `engine`, `runtime`, `registry`, `configuration`, `standards`, `documentation`, `versioning`, `rileway`, `rootbus`.

Dashboard: [Protokol PB](./index.html). Spesifikasi: [arsitektur](./architecture/README.md), [standar](./standards/README.md), [API kontrak](./core/contract.md).

## Runtime dan RILEWAY
- Dispatcher: `engine/dispatcher.js` — validasi envelope, routing handler, otorisasi capability, batas payload, timeout, dan respons terstruktur.
- Konteks runtime: `runtime/context.js` — konteks permintaan, capability, pengukuran durasi, dan pencatatan dengan penyamaran nilai rahasia.
- Adapter HTTP kompatibilitas: `runtime/adapter.js` — adapter Fetch API untuk backend, POST JSON, CORS allowlist, autentikasi, dan respons standar.
- RILEWAY: `rileway/index.js` — pintu masuk HTTP resmi Protokol PB, tetap memakai adapter lama agar kompatibel.

Dashboard GitHub Pages tetap antarmuka statis sampai adapter dipasang pada server backend yang dikelola pemilik sistem. Tidak ada Workflow baru yang diperlukan.
