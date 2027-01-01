# Email Communication Interface

Antarmuka email enterprise putih-biru dengan layout tiga panel yang responsif.

## Menu
- **Inbox** — pesan masuk dan indikator belum dibaca.
- **Sent** — pesan yang disimpan sebagai terkirim.
- **Drafts** — menyimpan draf dan melanjutkan penulisan.
- **Spam** — pesan yang ditandai spam.
- **Trash** — pesan yang dihapus.
- **Archives** — pesan yang diarsipkan.
- **Contacts** — tambah/hapus kontak dan mulai menulis email.
- **Starred** — pesan berbintang.

## Fitur
- Pencarian pengirim, alamat, subjek, dan isi pesan.
- Filter semua, belum dibaca, sudah dibaca, berbintang, dan lampiran.
- Membaca, membintangi, mengarsipkan, menandai spam, dan menghapus pesan.
- Compose, Reply, Forward, Save Draft, dan pilihan file lampiran.
- Data pesan dan kontak disimpan pada `localStorage`.
- Navigasi internal memakai jalur relatif `./`; kembali ke pusat menu melalui `./index.html`.

## Batasan
Implementasi ini merupakan frontend statis. Tombol Send menyimpan pesan ke folder Sent lokal dan tidak mengirim email eksternal. Pengiriman/penerimaan email sungguhan memerlukan backend dan integrasi SMTP/IMAP atau API provider. Lampiran ditampilkan sebagai nama file; file tidak diunggah atau disimpan permanen.

## Menjalankan
Buka halaman melalui GitHub Pages atau server statis. Data tersimpan pada browser/perangkat yang sama.
