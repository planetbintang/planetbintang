# Session Management Settings

Menu administrasi sesi untuk proyek **planetbintang/airefer**. File UI: `.L/session-management.html`.

## Menu sesuai referensi

Tab yang tersedia:
1. **Active Sessions** — konfigurasi sesi, daftar sesi aktif, pencarian, refresh, terminasi per sesi, dan Kill All Sessions.
2. **Policies** — mode kebijakan, autentikasi ulang, rotasi setelah perubahan hak akses, persistent login, dan persetujuan perangkat.
3. **Tokens** — daftar token demo, pembuatan token contoh, dan revoke token.
4. **Cookies** — nama, path, domain, expiry, HttpOnly, Secure, SameSite, partitioned, dan consent.
5. **Storage** — driver Database/Redis/Memcached/In-memory, tabel, prefix, TTL, enkripsi payload, dan persistensi.
6. **Timeout** — batas absolut, idle timeout, peringatan sebelum kedaluwarsa, sliding expiry, dan countdown.
7. **Concurrency** — batas sesi per pengguna, tindakan saat batas tercapai, satu sesi per perangkat/admin, dan notifikasi.
8. **Devices** — daftar perangkat tepercaya, trust/untrust, tambah, dan hapus.
9. **Locations** — aturan negara, allow/block list, proxy/VPN signal, dan unusual-travel alert.
10. **Logs** — filter event, ekspor JSON, dan hapus log lokal.
11. **Cleanup** — retensi, jadwal, hapus token kedaluwarsa, dan cleanup demo.
12. **Security** — CSRF, rotasi token, invalidasi saat reset password, deteksi hijacking, risk threshold, dan allowed origins.

## Fitur antarmuka

- Responsive untuk desktop dan mobile.
- Navigasi tab tanpa reload.
- Pengaturan dapat diubah dan disimpan di `localStorage`.
- Ekspor dan impor konfigurasi JSON.
- Tabel sesi, token, dan perangkat dirender dari state JavaScript.
- Pencarian sesi, statistik ringkas, notifikasi, dan activity log.
- Tombol destructive memakai konfirmasi.
- Hook integrasi event browser untuk menghubungkan backend aplikasi.

## Integrasi relatif

File berdiri sendiri dan aset CSS/JavaScript berada di dalam HTML. Tidak ada dependensi CDN atau path absolut. Tautan ke menu lain dapat memakai path relatif dari folder yang sama, misalnya:

```html
<a href="./session-management.html">Session Management Settings</a>
```

Dokumentasi ini berada di `.L/session-management.md`.

## Integrasi backend

Secara default, data sesi/token/perangkat adalah **data demo sisi browser**. UI ini tidak dapat memutus sesi server sungguhan hanya dengan menghapus baris dari DOM atau localStorage. Backend tetap harus memvalidasi identitas, otorisasi admin, CSRF, dan melakukan revoke pada session store.

Set base URL sebelum HTML dimuat:

```html
<script>
  window.SESSION_API_BASE = "./api"; // sesuaikan dengan endpoint aplikasi
</script>
<script src="./session-management.js"></script>
```

Implementasi saat ini menempatkan JavaScript inline di `session-management.html`; contoh di atas hanya menunjukkan lokasi konfigurasi bila kode nantinya dipisah. Untuk menghubungkan integrasi, dengarkan custom event:

```js
window.addEventListener("session-management:action", async (event) => {
  const { action, timestamp, config, ...detail } = event.detail;

  // Contoh pemetaan action ke API backend.
  // Pastikan server memeriksa role admin dan token CSRF.
  switch (action) {
    case "revoke-session":
      // await fetch("./api/sessions/revoke", { method: "POST", ... })
      break;
    case "revoke-all":
      // await fetch("./api/sessions/revoke-all", { method: "POST", ... })
      break;
    case "save-policy":
      // await fetch("./api/session-policy", { method: "PUT", ... })
      break;
    default:
      // Tambahkan handler untuk action lainnya sesuai API proyek.
  }
});
```

Jika `window.SESSION_API_BASE` diatur, UI juga mencoba mengirim POST JSON ke `{SESSION_API_BASE}/sessions/{action}`. Endpoint itu harus dibuat dan disesuaikan di server; tidak otomatis tersedia dari file statis.

## Penyimpanan dan keamanan

- Key localStorage: `planetbintang.session-management.v1`.
- Jangan menyimpan session ID aktif, refresh token, access token, atau secret produksi ke localStorage.
- Token yang tampil pada tabel adalah token demo tersamarkan; token produksi harus dibuat dan di-hash di server.
- Cookie `HttpOnly`, `Secure`, `SameSite`, expiry, dan session rotation hanya benar-benar berlaku bila header/cookie dikeluarkan oleh backend.
- Geo restriction, device fingerprinting, proxy detection, CSRF, concurrency enforcement, timeout, dan kill sessions harus ditegakkan di server.
- Endpoint mutasi wajib menggunakan HTTPS, autentikasi admin, otorisasi, validasi input, proteksi CSRF, rate limiting, dan audit log.
- Konfirmasi di UI bukan pengganti pemeriksaan otorisasi server.

## Lokasi file

- `.L/session-management.html` — aplikasi menu (HTML + CSS + JavaScript).
- `.L/session-management.md` — dokumentasi dan petunjuk integrasi.

