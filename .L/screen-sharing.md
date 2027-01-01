# Screen Sharing & Collaboration Center

Modul kolaborasi layar mandiri berbasis HTML, CSS, dan JavaScript.

- UI: [screen-sharing.html](./screen-sharing.html)
- Menu: Sessions, Participants, Controls, Recording, Annotations, Chat, Files, Whiteboard, Settings.

## Fitur per menu

1. **Sessions** — pratinjau ruang presentasi, mulai/berhenti screen sharing, timer, rekam, anotasi, chat, dan akhiri sesi.
2. **Participants** — daftar peserta, undang peserta demo, ubah status mute/video, dan hapus peserta.
3. **Controls** — kontrol mute/video massal, izin berbagi layar, dan lock/unlock sesi.
4. **Recording** — rekam screen capture menggunakan MediaRecorder dan unduh hasil WebM.
5. **Annotations** — kanvas anotasi, pilihan warna/ukuran pena, catatan, clear, dan ekspor PNG.
6. **Chat** — kirim/hapus pesan; riwayat tersimpan di localStorage.
7. **Files** — pilih file lokal dan kelola daftar file demo.
8. **Whiteboard** — kanvas dengan dukungan mouse/touch, warna, ukuran pena, clear, dan ekspor PNG.
9. **Settings** — nama tampilan, preferensi notifikasi, privasi, dan hapus data demo.

## Struktur dan integrasi relatif

```
planetbintang/
└── .L/
    ├── screen-sharing.html
    └── screen-sharing.md
```

- Halaman: `./screen-sharing.html`
- Dokumentasi: `./screen-sharing.md`
- Navigasi menu internal memakai JavaScript; tautan dokumentasi memakai path relatif `./`.

## Menjalankan

Buka halaman melalui GitHub Pages atau server HTTPS lokal. Browser modern diperlukan untuk Screen Capture API dan MediaRecorder. Izinkan screen sharing saat browser meminta izin.

## Batasan integrasi

Screen capture dan recording dapat berjalan pada browser yang mendukung API terkait. Daftar peserta, chat, preferensi, dan whiteboard berjalan lokal di browser. Modul statis ini belum menyediakan backend signaling WebRTC, sinkronisasi multi-user lintas perangkat, upload file server, atau penyimpanan cloud.

## Target GitHub

Repository: `planetbintang/airefer`  
Branch: `io`  
Path: `.L/screen-sharing.html` dan `.L/screen-sharing.md`

URL modul yang ditargetkan setelah GitHub Pages aktif pada branch `io` dengan sumber root:
`https://planetbintang.github.io/airefer/.L/screen-sharing.html`
