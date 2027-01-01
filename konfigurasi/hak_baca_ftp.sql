-- Ganti kata sandi dan nama basis data sesuai lingkungan produksi.
CREATE USER IF NOT EXISTS 'pb_ftp_baca'@'127.0.0.1' IDENTIFIED BY 'GANTI_KATA_SANDI_ACAK_PANJANG';
GRANT SELECT ON pb_panel.akun_ftp TO 'pb_ftp_baca'@'127.0.0.1';
GRANT SELECT ON pb_panel.akses_ftp TO 'pb_ftp_baca'@'127.0.0.1';
FLUSH PRIVILEGES;
