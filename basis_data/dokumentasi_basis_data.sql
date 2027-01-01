-- SoutheastApp Database Documentation
-- Dokumentasi Sistem Basis Data

# DOKUMENTASI DATABASE SOUTHEASTAPP

## Ringkasan Sistem

Database SoutheastApp dirancang untuk mendukung platform konektivitas digital di Asia Tenggara dengan fokus pada:
- Manajemen pengguna multi-negara
- Sistem konten multibahasa
- Analitik dan pelacakan event
- Keamanan dan audit trail

## Struktur Tabel

### 1. TABEL INTI (CORE TABLES)

#### users
Tabel utama untuk menyimpan data pengguna sistem.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik pengguna
- email (VARCHAR): Alamat email unik untuk login
- username (VARCHAR): Nama pengguna unik
- password_hash (VARCHAR): Hash kata sandi
- full_name (VARCHAR): Nama lengkap
- avatar_url (VARCHAR): URL foto profil
- phone (VARCHAR): Nomor telepon
- country (VARCHAR): Negara pengguna
- language (VARCHAR): Preferensi bahasa (default: 'id')
- role (VARCHAR): Peran pengguna (admin, user, moderator)
- is_active (BOOLEAN): Status keaktifan akun
- is_verified (BOOLEAN): Status verifikasi email
- last_login_at (TIMESTAMP): Waktu login terakhir
- created_at (TIMESTAMP): Waktu pembuatan akun
- updated_at (TIMESTAMP): Waktu pembaruan terakhir

**Index:**
- idx_users_email: Pencarian berdasarkan email
- idx_users_username: Pencarian berdasarkan username
- idx_users_role: Filter berdasarkan role

#### user_profiles
Informasi profil tambahan untuk pengguna.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik profil
- user_id (UUID, FOREIGN KEY): Referensi ke tabel users
- bio (TEXT): Deskripsi diri
- date_of_birth (DATE): Tanggal lahir
- gender (VARCHAR): Jenis kelamin
- address (TEXT): Alamat lengkap
- city (VARCHAR): Kota
- postal_code (VARCHAR): Kode pos
- social_links (JSONB): Link media sosial
- preferences (JSONB): Preferensi pengguna
- created_at (TIMESTAMP): Waktu pembuatan
- updated_at (TIMESTAMP): Waktu pembaruan

### 2. TABEL KEAMANAN (SECURITY TABLES)

#### sessions
Manajemen sesi pengguna yang aktif.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik sesi
- user_id (UUID, FOREIGN KEY): Referensi ke users
- token (VARCHAR): Token sesi unik
- ip_address (INET): Alamat IP pengguna
- user_agent (TEXT): Informasi browser/device
- expires_at (TIMESTAMP): Waktu kadaluarsa sesi
- created_at (TIMESTAMP): Waktu pembuatan sesi

#### api_keys
Manajemen kunci API untuk integrasi eksternal.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik API key
- user_id (UUID, FOREIGN KEY): Pemilik API key
- name (VARCHAR): Nama deskriptif API key
- key_hash (VARCHAR): Hash kunci API
- permissions (TEXT[]): Daftar permission
- rate_limit (INTEGER): Batas request per jam
- expires_at (TIMESTAMP): Waktu kadaluarsa
- last_used_at (TIMESTAMP): Penggunaan terakhir
- is_active (BOOLEAN): Status keaktifan

### 3. TABEL KONTEN (CONTENT TABLES)

#### content
Penyimpanan artikel dan konten platform.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik konten
- title (VARCHAR): Judul konten
- slug (VARCHAR): URL-friendly identifier
- body (TEXT): Isi konten lengkap
- excerpt (TEXT): Ringkasan konten
- featured_image (VARCHAR): URL gambar utama
- author_id (UUID, FOREIGN KEY): Penulis konten
- category_id (UUID, FOREIGN KEY): Kategori konten
- tags (TEXT[]): Tag/label konten
- status (VARCHAR): Status (draft, published, archived)
- view_count (INTEGER): Jumlah pembacaan
- published_at (TIMESTAMP): Waktu publikasi
- created_at (TIMESTAMP): Waktu pembuatan
- updated_at (TIMESTAMP): Waktu pembaruan

#### categories
Kategorisasi konten.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik kategori
- name (VARCHAR): Nama kategori
- slug (VARCHAR): URL-friendly identifier
- description (TEXT): Deskripsi kategori
- parent_id (UUID, FOREIGN KEY): Kategori induk (untuk nested categories)
- sort_order (INTEGER): Urutan tampilan
- created_at (TIMESTAMP): Waktu pembuatan

#### comments
Sistem komentar untuk konten.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik komentar
- content_id (UUID, FOREIGN KEY): Konten yang dikomentari
- user_id (UUID, FOREIGN KEY): Pemberi komentar
- parent_id (UUID, FOREIGN KEY): Komentar induk (untuk reply)
- body (TEXT): Isi komentar
- is_approved (BOOLEAN): Status persetujuan
- created_at (TIMESTAMP): Waktu pembuatan
- updated_at (TIMESTAMP): Waktu pembaruan

### 4. TABEL NOTIFIKASI (NOTIFICATION TABLES)

#### notifications
Sistem notifikasi internal.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik notifikasi
- user_id (UUID, FOREIGN KEY): Penerima notifikasi
- type (VARCHAR): Tipe notifikasi
- title (VARCHAR): Judul notifikasi
- message (TEXT): Isi pesan
- data (JSONB): Data tambahan
- is_read (BOOLEAN): Status pembacaan
- read_at (TIMESTAMP): Waktu dibaca
- created_at (TIMESTAMP): Waktu pembuatan

### 5. TABEL ANALITIK (ANALYTICS TABLES)

#### analytics_events
Pelacakan event untuk analitik.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik event
- event_type (VARCHAR): Tipe event (page_view, click, etc.)
- user_id (UUID, FOREIGN KEY): Pengguna yang melakukan event
- session_id (VARCHAR): Identifier sesi
- page_url (VARCHAR): URL halaman
- referrer_url (VARCHAR): URL referensi
- metadata (JSONB): Data event tambahan
- ip_address (INET): Alamat IP
- user_agent (TEXT): Informasi browser/device
- created_at (TIMESTAMP): Waktu event

### 6. TABEL AUDIT (AUDIT TABLES)

#### audit_logs
Pencatatan aktivitas sistem untuk keamanan.

**Kolom:**
- id (UUID, PRIMARY KEY): Identifier unik log
- user_id (UUID, FOREIGN KEY): Pelaku aksi
- action (VARCHAR): Jenis aksi
- entity_type (VARCHAR): Tipe entitas yang diubah
- entity_id (UUID): Identifier entitas
- old_values (JSONB): Nilai sebelum perubahan
- new_values (JSONB): Nilai setelah perubahan
- ip_address (INET): Alamat IP pelaku
- user_agent (TEXT): Informasi browser/device
- created_at (TIMESTAMP): Waktu aksi

## Relasi Antar Tabel

```
users (1) -----> (many) user_profiles
users (1) -----> (many) sessions
users (1) -----> (many) content (as author)
users (1) -----> (many) comments
users (1) -----> (many) notifications
users (1) -----> (many) api_keys
users (1) -----> (many) analytics_events
users (1) -----> (many) audit_logs

categories (1) -----> (many) content
categories (1) -----> (many) categories (self-referencing for hierarchy)

content (1) -----> (many) comments

comments (1) -----> (many) comments (self-referencing for replies)
```

## Best Practices

### 1. Keamanan Data
- Semua password disimpan dalam bentuk hash menggunakan bcrypt
- API key disimpan sebagai hash, bukan plain text
- Session token memiliki waktu kadaluarsa
- Audit log mencatat semua perubahan penting

### 2. Performa
- Index pada kolom yang sering di-query (email, username, slug)
- JSONB untuk data fleksibel (preferences, metadata, social_links)
- UUID sebagai primary key untuk distribusi yang lebih baik
- Partitioning disarankan untuk tabel analytics_events jika data sangat besar

### 3. Integritas Data
- Foreign key constraints untuk menjaga konsistensi relasi
- ON DELETE CASCADE untuk pembersihan otomatis
- Triggers untuk auto-update timestamp updated_at
- Check constraints dapat ditambahkan untuk validasi data

### 4. Skalabilitas
- Desain mendukung multi-tenant untuk ekspansi regional
- Language field mendukung internasionalisasi
- Country field untuk segmentasi geografis
- JSONB fields memungkinkan evolusi schema tanpa migrasi

## Query Umum

Lihat file `samplequeries.sql` untuk contoh query yang mencakup:
- Manajemen pengguna
- Query konten dan kategori
- Analitik dan reporting
- Notifikasi
- Audit trail
- Dashboard statistics

## Maintenance

### Backup
```bash
pg_dump -U username southeastapp > backup_$(date +%Y%m%d).sql
```

### Restore
```bash
psql -U username southeastapp < backup_20240101.sql
```

### Vacuum dan Analyze
```sql
VACUUM ANALYZE;
```

## Monitoring

Query untuk monitoring kesehatan database:
- Ukuran tabel dan index
- Query performance dengan pg_stat_statements
- Connection pool usage
- Lock detection

## Kontak dan Dukungan

Untuk pertanyaan mengenai database schema:
- Email: database@southeastapp.com
- Dokumentasi: https://docs.southeastapp.com/database
