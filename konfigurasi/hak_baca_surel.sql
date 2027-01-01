-- Jalankan sebagai administrator basis data; ganti sandi dan nama basis data sebelum eksekusi.
CREATE USER IF NOT EXISTS 'pb_mail_baca'@'127.0.0.1' IDENTIFIED BY 'GANTI_KATA_SANDI_BACA_SUREL';
GRANT SELECT ON pb_panel.domain TO 'pb_mail_baca'@'127.0.0.1';
GRANT SELECT ON pb_panel.akun_surel TO 'pb_mail_baca'@'127.0.0.1';
GRANT SELECT ON pb_panel.akses_surel TO 'pb_mail_baca'@'127.0.0.1';
