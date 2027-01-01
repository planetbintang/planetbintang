# Role Management

**Path:** `./rolemanagement.html`

## Tujuan
Mengelola role dan permission dasar.

## Fitur
- Tambah role, pilih level permission, tampilkan tabel, dan hapus role.
- Data role disimpan di localStorage browser.
- Navigasi relatif `./` ke modul pengaturan lainnya.

## Batasan keamanan
Role lokal hanya prototipe antarmuka dan tidak memberikan kontrol akses server. Implementasi produksi wajib memvalidasi setiap izin di backend, menerapkan least privilege, autentikasi, audit log, dan proteksi terhadap eskalasi hak akses.
