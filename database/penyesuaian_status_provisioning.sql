-- Jalankan satu kali setelah database/skema_lengkap.sql.
ALTER TABLE akun_hosting
 ADD COLUMN status_provisioning ENUM('belum_diproses','menunggu','berjalan','selesai','gagal','memerlukan_adaptor')
 NOT NULL DEFAULT 'belum_diproses' AFTER status;
