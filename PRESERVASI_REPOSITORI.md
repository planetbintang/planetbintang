# Kebijakan Preservasi Repositori PlanetBintang

Tanggal pemeriksaan: 28 Desember 2026

## Tujuan
Menjaga seluruh folder, subfolder, berkas, kode, konfigurasi, aset, dan riwayat perubahan yang telah dibangun pada seluruh repositori milik `planetbintang`.

## Cakupan
Kebijakan berlaku untuk seluruh repositori yang terdaftar pada akun pemilik PlanetBintang. Setiap repositori tetap mempertahankan fungsi, struktur, cabang utama, dan konfigurasi penerbitannya masing-masing. Tidak dilakukan penyalinan paksa seluruh isi satu repositori ke repositori lain.

## Aturan perubahan
1. Dilarang menghapus folder atau berkas yang sudah ada sebagai bagian dari pembaruan rutin.
2. Dilarang menimpa isi berkas tanpa membaca versi saat ini dan memastikan perubahan yang diperlukan.
3. Perubahan dilakukan secara terarah dengan mempertahankan fitur dan kode lama.
4. Sebelum perubahan massal, catat cabang, SHA komit, SHA pohon Git, jalur berkas, dan status setiap repositori.
5. Gunakan riwayat komit Git sebagai titik pemulihan; jangan melakukan force push atau mengganti riwayat tanpa persetujuan khusus.
6. Jika proses terhenti, lanjutkan dari repositori dan berkas terakhir yang telah diverifikasi. Jangan mengulang dengan menghapus hasil sebelumnya.
7. Folder dan berkas baru harus memiliki isi yang bermakna dan mengikuti penamaan bahasa Indonesia, menggunakan garis bawah bila diperlukan.
8. Jangan membuat atau menjalankan alur GitHub Actions untuk pekerjaan pembangunan dan penerbitan PlanetBintang.
9. Jangan menyatakan sinkronisasi, pencadangan, atau pemulihan berhasil sebelum SHA dan isi hasilnya diverifikasi.
10. Perubahan pada satu repositori tidak boleh mengubah repositori lain kecuali perubahan lintas repositori memang diperlukan dan telah ditentukan.

## Prosedur pemulihan
1. Identifikasi repositori, cabang, dan komit terakhir yang diketahui baik.
2. Bandingkan pohon Git sebelum dan sesudah perubahan.
3. Pulihkan berkas yang hilang dari komit atau cabang sumber yang terverifikasi.
4. Periksa kembali jumlah folder, jumlah berkas, dan SHA pohon Git.
5. Simpan catatan perubahan dan hasil verifikasi.

## Batas verifikasi saat ini
Daftar repositori yang dapat diakses telah diperoleh dari akun GitHub. Pemeriksaan rekursif seluruh pohon berkas dan pencatatan SHA untuk setiap repositori belum selesai. Dokumen ini menetapkan aturan preservasi; dokumen ini bukan bukti bahwa seluruh repositori telah dicadangkan atau disinkronkan.
