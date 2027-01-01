-- Skema PostgreSQL untuk runtime √PB AI.
-- Terapkan hanya setelah tinjauan, pencadangan, dan kebijakan akses.
create table if not exists pb_pengguna (
  id uuid primary key,
  nama_tampilan text,
  dibuat_pada timestamptz not null default now()
);
create table if not exists pb_plugin (
  id text primary key, nama text not null, penyedia text not null,
  versi text, kategori text not null, status text not null default 'tersedia',
  metadata jsonb not null default '{}'::jsonb, diperiksa_pada timestamptz
);
create table if not exists pb_konektor (
  id uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references pb_pengguna(id) on delete cascade,
  plugin_id text not null references pb_plugin(id),
  status text not null default 'memerlukan_izin',
  cakupan_izin jsonb not null default '[]'::jsonb,
  referensi_rahasia text, diperiksa_pada timestamptz,
  dibuat_pada timestamptz not null default now(),
  unique (pengguna_id, plugin_id)
);
create table if not exists pb_fungsi (
  id text primary key, plugin_id text not null references pb_plugin(id) on delete cascade,
  nama text not null, deskripsi text not null,
  skema_masukan jsonb not null default '{}'::jsonb,
  skema_keluaran jsonb not null default '{}'::jsonb,
  izin jsonb not null default '[]'::jsonb, risiko text not null default 'rendah',
  aktif boolean not null default false
);
create table if not exists pb_percakapan (
  id uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references pb_pengguna(id) on delete cascade,
  judul text, dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create table if not exists pb_pesan (
  id uuid primary key default gen_random_uuid(),
  percakapan_id uuid not null references pb_percakapan(id) on delete cascade,
  peran text not null check (peran in ('pengguna','asisten','sistem','alat')),
  isi text not null, metadata jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now()
);
create table if not exists pb_tugas (
  id uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references pb_pengguna(id) on delete cascade,
  percakapan_id uuid references pb_percakapan(id) on delete set null,
  instruksi text not null, status text not null default 'direncanakan',
  rencana jsonb not null default '[]'::jsonb, hasil jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now(), selesai_pada timestamptz
);
create table if not exists pb_persetujuan (
  id uuid primary key default gen_random_uuid(),
  tugas_id uuid not null references pb_tugas(id) on delete cascade,
  pengguna_id uuid not null references pb_pengguna(id) on delete cascade,
  tindakan text not null, ringkasan_dampak text not null,
  status text not null default 'menunggu_izin', diputuskan_pada timestamptz,
  dibuat_pada timestamptz not null default now()
);
create table if not exists pb_operasi (
  id uuid primary key default gen_random_uuid(),
  tugas_id uuid references pb_tugas(id) on delete set null,
  konektor_id uuid references pb_konektor(id) on delete set null,
  fungsi_id text references pb_fungsi(id) on delete set null,
  tindakan text not null, status text not null, durasi_ms integer,
  ringkasan_hasil jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now()
);
create table if not exists pb_berkas (
  id uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references pb_pengguna(id) on delete cascade,
  nama text not null, jenis text, lokasi text not null, ukuran bigint,
  hash_sha256 text, metadata jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now()
);
create table if not exists pb_audit (
  id uuid primary key default gen_random_uuid(),
  pengguna_id uuid references pb_pengguna(id) on delete set null,
  aktor text not null, peristiwa text not null, objek text, status text not null,
  metadata jsonb not null default '{}'::jsonb,
  dibuat_pada timestamptz not null default now()
);
create index if not exists pb_pesan_percakapan_waktu_idx on pb_pesan(percakapan_id, dibuat_pada);
create index if not exists pb_tugas_pengguna_waktu_idx on pb_tugas(pengguna_id, dibuat_pada desc);
create index if not exists pb_operasi_tugas_waktu_idx on pb_operasi(tugas_id, dibuat_pada);
create index if not exists pb_audit_pengguna_waktu_idx on pb_audit(pengguna_id, dibuat_pada desc);
-- Aktifkan RLS dan kebijakan akses khusus penyedia autentikasi sebelum basis data dipakai.
-- Simpan hanya nama referensi rahasia server, bukan token atau kunci.
