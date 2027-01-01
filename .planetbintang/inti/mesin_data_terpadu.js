/* Mesin data terpadu PlanetBintang: skema, validasi, transaksi, indeks, dan audit. */
'use strict';
(function (akar) {
  const NAMA = 'MESIN_DATA_TERPADU';
  const VERSI = '1.0.0';
  const tabel = new Map();
  const skema = new Map();
  const indeks = new Map();
  const pendengar = new Map();
  const jejak = [];
  let nomorTransaksi = 0;
  const galat = (kode, pesan, rincian) => Object.assign(new Error(pesan), { kode, rincian: rincian || null });
  const teks = nilai => typeof nilai === 'string' ? nilai.trim() : '';
  const objek = nilai => nilai !== null && typeof nilai === 'object' && !Array.isArray(nilai);
  const salin = nilai => JSON.parse(JSON.stringify(nilai));
  const waktu = () => new Date().toISOString();
  const idBaru = () => akar.crypto && akar.crypto.randomUUID ? akar.crypto.randomUUID() : 'pb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const namaSah = /^[a-z][a-z0-9_]{1,63}$/;
  const aturanBaku = Object.freeze({ wajib: [], unik: [], enum: {}, maksimumTeks: 8192, maksimumArray: 10000 });
  function catat(aksi, data) { jejak.push({ id: idBaru(), waktu: waktu(), aksi, data: salin(data) }); if (jejak.length > 10000) jejak.shift(); }
  function pancarkan(topik, muatan) { for (const fn of pendengar.get(topik) || []) { try { fn(salin(muatan)); } catch (e) { catat('PENDENGAR_GAGAL', { topik, pesan: e.message }); } } }
  function dengarkan(topik, fn) { if (!teks(topik) || typeof fn !== 'function') throw galat('MASUKAN', 'Pendengar tidak sah.'); const daftar = pendengar.get(topik) || new Set(); daftar.add(fn); pendengar.set(topik, daftar); return () => daftar.delete(fn); }
  function daftarSkema(nama, definisi) {
    if (!namaSah.test(nama) || !objek(definisi) || !Array.isArray(definisi.bidang)) throw galat('SKEMA', 'Definisi skema tidak sah.', { nama });
    if (skema.has(nama)) throw galat('KONFLIK', 'Skema sudah terdaftar.', { nama });
    const bidang = new Set();
    for (const item of definisi.bidang) { if (!objek(item) || !namaSah.test(item.nama) || bidang.has(item.nama)) throw galat('SKEMA', 'Bidang skema tidak sah.', { nama, item }); bidang.add(item.nama); }
    const normal = { nama, bidang: definisi.bidang.map(x => ({ ...x })), kunci: definisi.kunci || ['id'], wajib: [...(definisi.wajib || ['id'])], unik: [...(definisi.unik || [])], status: 'AKTIF', versi: VERSI };
    skema.set(nama, normal); tabel.set(nama, new Map()); indeks.set(nama, new Map()); catat('SKEMA_DIDAFTARKAN', { nama, jumlahBidang: bidang.size }); return salin(normal);
  }
  function validasiBidang(def, data, parsial = false) {
    if (!objek(data)) throw galat('DATA', 'Rekaman harus berupa objek.');
    const daftar = new Map(def.bidang.map(x => [x.nama, x]));
    for (const kunci of Object.keys(data)) if (!daftar.has(kunci)) throw galat('BIDANG_TIDAK_DIKENAL', 'Bidang tidak terdaftar.', { tabel: def.nama, bidang: kunci });
    for (const bidang of def.bidang) {
      const nilai = data[bidang.nama];
      if (nilai === undefined || nilai === null || nilai === '') { if (!parsial && def.wajib.includes(bidang.nama)) throw galat('WAJIB', 'Bidang wajib belum diisi.', { bidang: bidang.nama }); continue; }
      if (bidang.jenis === 'teks' && typeof nilai !== 'string') throw galat('JENIS', 'Bidang harus berupa teks.', { bidang: bidang.nama });
      if (bidang.jenis === 'angka' && (typeof nilai !== 'number' || !Number.isFinite(nilai))) throw galat('JENIS', 'Bidang harus berupa angka.', { bidang: bidang.nama });
      if (bidang.jenis === 'boolean' && typeof nilai !== 'boolean') throw galat('JENIS', 'Bidang harus berupa boolean.', { bidang: bidang.nama });
      if (bidang.jenis === 'tanggal' && Number.isNaN(Date.parse(nilai))) throw galat('JENIS', 'Tanggal tidak sah.', { bidang: bidang.nama });
      if (bidang.maksimum && typeof nilai === 'string' && nilai.length > bidang.maksimum) throw galat('BATAS', 'Teks melampaui panjang maksimum.', { bidang: bidang.nama });
      if (bidang.pilihan && !bidang.pilihan.includes(nilai)) throw galat('PILIHAN', 'Nilai tidak termasuk pilihan yang diizinkan.', { bidang: bidang.nama });
    }
    return true;
  }
  function kunciUnik(def, data) { return def.unik.map(nama => String(data[nama] ?? '')).join('\u001f'); }
  function periksaUnik(nama, def, data, kecuali) {
    if (!def.unik.length) return;
    const nilai = kunciUnik(def, data);
    for (const [id, rekaman] of tabel.get(nama)) if (id !== kecuali && kunciUnik(def, rekaman) === nilai) throw galat('UNIK', 'Nilai unik sudah digunakan.', { nama, bidang: def.unik });
  }
  function perbaruiIndeks(nama, lama, baru) {
    const kumpulan = indeks.get(nama);
    for (const [bidang, peta] of kumpulan) {
      if (lama && lama[bidang] !== undefined) { const daftar = peta.get(String(lama[bidang])) || new Set(); daftar.delete(lama.id); if (daftar.size) peta.set(String(lama[bidang]), daftar); else peta.delete(String(lama[bidang])); }
      if (baru && baru[bidang] !== undefined) { const daftar = peta.get(String(baru[bidang])) || new Set(); daftar.add(baru.id); peta.set(String(baru[bidang]), daftar); }
    }
  }
  function buatIndeks(nama, bidang) {
    const def = skema.get(nama); if (!def || !def.bidang.some(x => x.nama === bidang)) throw galat('INDEKS', 'Tabel atau bidang indeks tidak ditemukan.', { nama, bidang });
    const kumpulan = indeks.get(nama); if (kumpulan.has(bidang)) return false;
    const peta = new Map(); for (const rekaman of tabel.get(nama).values()) { const nilai = rekaman[bidang]; if (nilai === undefined) continue; const daftar = peta.get(String(nilai)) || new Set(); daftar.add(rekaman.id); peta.set(String(nilai), daftar); }
    kumpulan.set(bidang, peta); catat('INDEKS_DIBUAT', { nama, bidang, jumlah: peta.size }); return true;
  }
  function buat(nama, data, konteks = {}) {
    const def = skema.get(nama); if (!def) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama });
    const rekaman = { ...salin(data), id: teks(data.id) || idBaru(), dibuat: waktu(), diperbarui: waktu() };
    validasiBidang(def, rekaman, true); for (const wajib of def.wajib) if (rekaman[wajib] === undefined || rekaman[wajib] === '') throw galat('WAJIB', 'Bidang wajib belum diisi.', { wajib });
    if (tabel.get(nama).has(rekaman.id)) throw galat('KONFLIK', 'Pengenal rekaman sudah ada.', { id: rekaman.id });
    periksaUnik(nama, def, rekaman); tabel.get(nama).set(rekaman.id, rekaman); perbaruiIndeks(nama, null, rekaman);
    catat('REKAMAN_DIBUAT', { nama, id: rekaman.id, aktor: konteks.aktor || 'sistem' }); pancarkan(nama + '.dibuat', rekaman); return salin(rekaman);
  }
  function baca(nama, id) { const data = tabel.get(nama); if (!data) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama }); const hasil = data.get(String(id)); return hasil ? salin(hasil) : null; }
  function ubah(nama, id, perubahan, konteks = {}) {
    const def = skema.get(nama); const data = tabel.get(nama); if (!def || !data) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama });
    const lama = data.get(String(id)); if (!lama) throw galat('TIDAK_ADA', 'Rekaman tidak ditemukan.', { id });
    if (!objek(perubahan) || perubahan.id && perubahan.id !== id) throw galat('DATA', 'Perubahan tidak sah.');
    const baru = { ...lama, ...salin(perubahan), id: lama.id, diperbarui: waktu() }; validasiBidang(def, baru, true); periksaUnik(nama, def, baru, lama.id);
    data.set(lama.id, baru); perbaruiIndeks(nama, lama, baru); catat('REKAMAN_DIUBAH', { nama, id: lama.id, aktor: konteks.aktor || 'sistem' }); pancarkan(nama + '.diubah', baru); return salin(baru);
  }
  function hapus(nama, id, konteks = {}) {
    const data = tabel.get(nama); if (!data) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama }); const lama = data.get(String(id)); if (!lama) return false;
    data.delete(String(id)); perbaruiIndeks(nama, lama, null); catat('REKAMAN_DIHAPUS', { nama, id: String(id), aktor: konteks.aktor || 'sistem' }); pancarkan(nama + '.dihapus', lama); return true;
  }
  function cari(nama, syarat = {}, pilihan = {}) {
    const def = skema.get(nama); const data = tabel.get(nama); if (!def || !data) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama });
    if (!objek(syarat) || !objek(pilihan)) throw galat('KUERI', 'Syarat pencarian tidak sah.');
    const batas = Number.isInteger(pilihan.batas) ? Math.min(Math.max(pilihan.batas, 1), 1000) : 100;
    const entri = [...data.values()].filter(item => Object.entries(syarat).every(([k, v]) => { const nilai = item[k]; return Array.isArray(v) ? v.includes(nilai) : objek(v) && v.$mengandung ? String(nilai || '').toLowerCase().includes(String(v.$mengandung).toLowerCase()) : nilai === v; }));
    const urut = teks(pilihan.urut); if (urut) entri.sort((a,b) => String(a[urut] ?? '').localeCompare(String(b[urut] ?? '')) * (pilihan.arah === 'turun' ? -1 : 1));
    return { jumlah: entri.length, data: entri.slice(0, batas).map(salin), batas };
  }
  async function transaksi(fungsi, konteks = {}) {
    if (typeof fungsi !== 'function') throw galat('TRANSAKSI', 'Fungsi transaksi tidak sah.');
    const id = ++nomorTransaksi; const cadangan = new Map([...tabel].map(([nama, data]) => [nama, new Map([...data].map(([k,v]) => [k, salin(v)]))]));
    try { const hasil = await fungsi(API); catat('TRANSAKSI_COMMIT', { id, aktor: konteks.aktor || 'sistem' }); pancarkan('transaksi.commit', { id }); return hasil; }
    catch (e) { tabel.clear(); for (const [nama, data] of cadangan) tabel.set(nama, data); for (const nama of skema.keys()) { indeks.set(nama, new Map()); for (const bidang of skema.get(nama).bidang.filter(x => x.indeks)) buatIndeks(nama, bidang.nama); } catat('TRANSAKSI_ROLLBACK', { id, pesan: e.message }); throw e; }
  }
  function hitung(nama, syarat = {}) { return cari(nama, syarat, { batas: 1000 }).jumlah; }
  function statistik() { return [...skema.keys()].map(nama => ({ nama, jumlah: tabel.get(nama).size, bidang: skema.get(nama).bidang.length, indeks: indeks.get(nama).size })); }
  function bacaAudit(pilihan = {}) { const batas = Math.min(Math.max(Number(pilihan.batas) || 100, 1), 1000); return jejak.slice(-batas).map(salin); }
  function ekspor(nama) { if (!tabel.has(nama)) throw galat('TABEL', 'Tabel tidak ditemukan.', { nama }); return { nama, versi: VERSI, diekspor: waktu(), data: [...tabel.get(nama).values()].map(salin) }; }
  function impor(muatan, pilihan = {}) {
    if (!objek(muatan) || !Array.isArray(muatan.data) || !tabel.has(muatan.nama)) throw galat('IMPOR', 'Muatan impor tidak sah.');
    const hasil = { dibuat: 0, dilewati: 0, gagal: [] };
    for (const data of muatan.data) { try { if (pilihan.ganti && data.id && tabel.get(muatan.nama).has(data.id)) { ubah(muatan.nama, data.id, data); hasil.dibuat++; } else if (data.id && tabel.get(muatan.nama).has(data.id)) hasil.dilewati++; else { buat(muatan.nama, data); hasil.dibuat++; } } catch (e) { hasil.gagal.push({ id: data.id || null, pesan: e.message }); } }
    catat('DATA_DIIMPOR', { nama: muatan.nama, hasil }); return hasil;
  }
  function periksaKonsistensi() {
    const hasil = []; for (const [nama, data] of tabel) { const def = skema.get(nama); for (const rekaman of data.values()) { try { validasiBidang(def, rekaman, true); } catch (e) { hasil.push({ nama, id: rekaman.id, pesan: e.message }); } } }
    return { sehat: hasil.length === 0, masalah: hasil, tabel: tabel.size, rekaman: [...tabel.values()].reduce((jumlah, data) => jumlah + data.size, 0) };
  }
  function definisiBidang(nama) { const def = skema.get(nama); return def ? salin(def) : null; }
  function hapusSemua(nama, konfirmasi) { if (konfirmasi !== 'HAPUS:' + nama) throw galat('KONFIRMASI', 'Konfirmasi penghapusan tidak cocok.'); const jumlah = tabel.get(nama)?.size || 0; tabel.get(nama)?.clear(); indeks.set(nama, new Map()); catat('TABEL_DIKOSONGKAN', { nama, jumlah }); return jumlah; }
  const API = Object.freeze({ nama: NAMA, versi: VERSI, daftarSkema, buat, baca, ubah, hapus, cari, transaksi, hitung, statistik, bacaAudit, ekspor, impor, buatIndeks, periksaKonsistensi, definisiBidang, dengarkan, hapusSemua });
  const jenis = (nama, daftar) => daftar.split(',').map((bidang, i) => ({ nama: bidang, jenis: ['id','nama','surel','judul','isi','jalur','lokasi','alamat','status','versi','jenis','format','skema','makna','kelas','ragam','aturan','nilai','hash','kunci','tujuan','sumber','penerbit','pengarang','kategori','visibilitas','peran','aksi','hasil','ringkasan','metode','transport','sistem','region','mata_uang','lisensi','ruang_lingkup','referensi','induk','asal','tujuan','pemilik','penerima','pengirim','aktor','subjek','peristiwa','payload','mesin','aturan','tipografi','warna'].includes(bidang) ? 'teks' : ['dibuat','diperbarui','kedaluwarsa','berikutnya','terakhir_aktif','berlaku_sampai','waktu','dibuka'].includes(bidang) ? 'tanggal' : ['ukuran','jumlah','prioritas','percobaan','ttl','lebar','tinggi','durasi','dimensi','urutan','nilai_angka'].includes(bidang) ? 'angka' : 'teks', maksimum: 8192, indeks: i === 0 || bidang === 'status' }));
  const definisi = [
    {
      nama: 'akun',
      uraian: 'Akun pengguna',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'surel', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'surel'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman akun pengguna.'
    },
    {
      nama: 'peran',
      uraian: 'Peran akses',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'izin', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman peran akses.'
    },
    {
      nama: 'sesi',
      uraian: 'Sesi autentikasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'akun', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kedaluwarsa', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'alamat', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman sesi autentikasi.'
    },
    {
      nama: 'perangkat',
      uraian: 'Perangkat terdaftar',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'terakhir_aktif', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman perangkat terdaftar.'
    },
    {
      nama: 'ruang',
      uraian: 'Ruang kerja',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'visibilitas', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman ruang kerja.'
    },
    {
      nama: 'proyek',
      uraian: 'Proyek kerja',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'ruang', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman proyek kerja.'
    },
    {
      nama: 'repositori',
      uraian: 'Repositori kode',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'cabang', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'alamat', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'visibilitas', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman repositori kode.'
    },
    {
      nama: 'berkas',
      uraian: 'Berkas digital',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ukuran', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'hash', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'lokasi'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman berkas digital.'
    },
    {
      nama: 'direktori',
      uraian: 'Direktori berkas',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'induk', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jalur', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'jalur'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman direktori berkas.'
    },
    {
      nama: 'objek',
      uraian: 'Objek penyimpanan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'kunci', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ukuran', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'hash', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'kunci'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman objek penyimpanan.'
    },
    {
      nama: 'cadangan',
      uraian: 'Cadangan data',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'sumber', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'ukuran', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman cadangan data.'
    },
    {
      nama: 'basisdata',
      uraian: 'Basis data',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'mesin', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman basis data.'
    },
    {
      nama: 'tabel',
      uraian: 'Tabel data',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'basisdata', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'skema', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'basisdata', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman tabel data.'
    },
    {
      nama: 'rekaman',
      uraian: 'Rekaman tabel',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'tabel', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kunci', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'nilai', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'diperbarui', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'tabel', 'kunci'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman rekaman tabel.'
    },
    {
      nama: 'indeks',
      uraian: 'Indeks pencarian',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'sumber', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman indeks pencarian.'
    },
    {
      nama: 'transaksi',
      uraian: 'Transaksi data',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'ruang lingkup', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'operasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman transaksi data.'
    },
    {
      nama: 'antrean',
      uraian: 'Antrean tugas',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'prioritas', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dibuat', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman antrean tugas.'
    },
    {
      nama: 'pekerjaan',
      uraian: 'Pekerjaan latar',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'payload', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'percobaan', jenis: 'angka', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman pekerjaan latar.'
    },
    {
      nama: 'peristiwa',
      uraian: 'Peristiwa sistem',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'sumber', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'data', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman peristiwa sistem.'
    },
    {
      nama: 'notifikasi',
      uraian: 'Notifikasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'penerima', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'judul', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'isi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'dibaca', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman notifikasi.'
    },
    {
      nama: 'pesan',
      uraian: 'Pesan internal',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pengirim', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'penerima', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'isi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman pesan internal.'
    },
    {
      nama: 'jadwal',
      uraian: 'Jadwal tugas',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'aturan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'berikutnya', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman jadwal tugas.'
    },
    {
      nama: 'layanan',
      uraian: 'Layanan terdaftar',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'kesehatan', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman layanan terdaftar.'
    },
    {
      nama: 'konfigurasi',
      uraian: 'Konfigurasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'kunci', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'nilai', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lingkungan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'diubah', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'kunci'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman konfigurasi.'
    },
    {
      nama: 'rahasia',
      uraian: 'Rahasia layanan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'referensi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'rotasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman rahasia layanan.'
    },
    {
      nama: 'simpul',
      uraian: 'Simpul jaringan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'alamat', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'peran', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman simpul jaringan.'
    },
    {
      nama: 'rute',
      uraian: 'Rute komunikasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'asal', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'tujuan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'metode', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'asal', 'tujuan'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman rute komunikasi.'
    },
    {
      nama: 'domain',
      uraian: 'Domain',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'penyedia', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kedaluwarsa', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman domain.'
    },
    {
      nama: 'dns',
      uraian: 'Rekaman DNS',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'domain', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'nilai', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ttl', jenis: 'angka', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'domain', 'jenis'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman rekaman dns.'
    },
    {
      nama: 'sertifikat',
      uraian: 'Sertifikat digital',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'penerbit', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'berlaku_sampai', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman sertifikat digital.'
    },
    {
      nama: 'api',
      uraian: 'Kunci API',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ruang_lingkup', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kedaluwarsa', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman kunci api.'
    },
    {
      nama: 'webhook',
      uraian: 'Webhook',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'tujuan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'peristiwa', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'rahasia', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'tujuan'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman webhook.'
    },
    {
      nama: 'halaman',
      uraian: 'Halaman publik',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'jalur', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'judul', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'isi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'jalur'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman halaman publik.'
    },
    {
      nama: 'menu',
      uraian: 'Menu navigasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'induk', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'tujuan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'urutan', jenis: 'angka', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman menu navigasi.'
    },
    {
      nama: 'tema',
      uraian: 'Tema tampilan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'warna', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'tipografi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman tema tampilan.'
    },
    {
      nama: 'media',
      uraian: 'Media digital',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lisensi', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'lokasi'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman media digital.'
    },
    {
      nama: 'gambar',
      uraian: 'Aset gambar',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'format', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lebar', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'tinggi', jenis: 'angka', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman aset gambar.'
    },
    {
      nama: 'audio',
      uraian: 'Aset audio',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'format', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'durasi', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman aset audio.'
    },
    {
      nama: 'video',
      uraian: 'Aset video',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'format', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'durasi', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman aset video.'
    },
    {
      nama: 'model',
      uraian: 'Model kecerdasan buatan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'penyedia', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman model kecerdasan buatan.'
    },
    {
      nama: 'pengetahuan',
      uraian: 'Dokumen pengetahuan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'sumber', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'indeks', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman dokumen pengetahuan.'
    },
    {
      nama: 'vektor',
      uraian: 'Vektor semantik',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dokumen', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ruang', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'dimensi', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'nilai', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'dokumen'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman vektor semantik.'
    },
    {
      nama: 'analitik',
      uraian: 'Catatan analitik',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'peristiwa', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'subjek', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
        { nama: 'metrik', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman catatan analitik.'
    },
    {
      nama: 'metrik',
      uraian: 'Metrik operasional',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nilai', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'satuan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman metrik operasional.'
    },
    {
      nama: 'audit',
      uraian: 'Catatan audit',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'aktor', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'aksi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'objek', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman catatan audit.'
    },
    {
      nama: 'insiden',
      uraian: 'Insiden keamanan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'tingkat', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ringkasan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'dibuka', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman insiden keamanan.'
    },
    {
      nama: 'kebijakan',
      uraian: 'Kebijakan sistem',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'aturan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman kebijakan sistem.'
    },
    {
      nama: 'tagihan',
      uraian: 'Tagihan layanan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pelanggan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jumlah', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'mata_uang', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman tagihan layanan.'
    },
    {
      nama: 'hosting',
      uraian: 'Paket hosting',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'sumber_daya', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'region', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman paket hosting.'
    },
    {
      nama: 'server',
      uraian: 'Server aplikasi',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'sistem', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'alamat', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman server aplikasi.'
    },
    {
      nama: 'sertifikasi',
      uraian: 'Sertifikasi sistem',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'penerbit', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'berlaku', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman sertifikasi sistem.'
    },
    {
      nama: 'ekstensi',
      uraian: 'Ekstensi internal',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'jenis', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman ekstensi internal.'
    },
    {
      nama: 'bahasa',
      uraian: 'Kamus bahasa',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'kata', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'makna', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kelas', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'ragam', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'kata'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman kamus bahasa.'
    },
    {
      nama: 'alamat',
      uraian: 'Alamat protokol PB',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'skema', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'induk', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jalur', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'skema', 'induk', 'jalur'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman alamat protokol pb.'
    },
    {
      nama: 'protokol',
      uraian: 'Definisi protokol',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'transport', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman definisi protokol.'
    },
    {
      nama: 'desktop',
      uraian: 'Sesi desktop',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'tampilan', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'aplikasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman sesi desktop.'
    },
    {
      nama: 'aplikasi',
      uraian: 'Aplikasi terpasang',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'versi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'status', jenis: 'teks', maksimum: 8192, indeks: true },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman aplikasi terpasang.'
    },
    {
      nama: 'terminal',
      uraian: 'Riwayat terminal',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pengguna', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'perintah', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'hasil', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'waktu', jenis: 'tanggal', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman riwayat terminal.'
    },
    {
      nama: 'galeri',
      uraian: 'Koleksi galeri',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pemilik', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'jumlah', jenis: 'angka', maksimum: 8192, indeks: false },
        { nama: 'visibilitas', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman koleksi galeri.'
    },
    {
      nama: 'perpustakaan',
      uraian: 'Koleksi perpustakaan',
      bidang: [
        { nama: 'id', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'nama', jenis: 'teks', maksimum: 8192, indeks: true },
        { nama: 'pengarang', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'kategori', jenis: 'teks', maksimum: 8192, indeks: false },
        { nama: 'lokasi', jenis: 'teks', maksimum: 8192, indeks: false },
      ],
      kunci: ['id'],
      wajib: ['id'],
      unik: ['id', 'nama'],
      status: 'AKTIF',
      versi: VERSI,
      uraianOperasional: 'Validasi, penyimpanan, indeks, audit, pencarian, transaksi, ekspor, dan pemulihan rekaman koleksi perpustakaan.'
    },
  ];
  for (const item of definisi) daftarSkema(item.nama, item);
  const hasilUji = () => { const hasil = []; const cek = (nama, fn) => { try { fn(); hasil.push({ nama, lulus: true }); } catch (e) { hasil.push({ nama, lulus: false, pesan: e.message }); } };
    cek('skema_terdaftar', () => { if (skema.size !== definisi.length) throw Error('jumlah skema berbeda'); });
    cek('identitas_skema', () => { if (!skema.has('akun') || !skema.has('alamat')) throw Error('skema inti hilang'); });
    cek('indeks_tersedia', () => { buatIndeks('akun','nama'); if (!indeks.get('akun').has('nama')) throw Error('indeks gagal dibuat'); });
    cek('konsistensi', () => { if (!periksaKonsistensi().sehat) throw Error('data tidak konsisten'); });
    return { lulus: hasil.every(x => x.lulus), hasil, statistik: statistik().length };
  };
  akar.PB = akar.PB || {}; akar.PB.data = API; akar.PB.data.ujiMandiri = hasilUji;
  if (typeof module !== 'undefined' && module.exports) module.exports = akar.PB.data;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Kontrak operasional akun: Akun pengguna. */
const KONTRAK_AKUN = Object.freeze({
  nama: 'akun',
  uraian: 'Akun pengguna',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'surel', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional peran: Peran akses. */
const KONTRAK_PERAN = Object.freeze({
  nama: 'peran',
  uraian: 'Peran akses',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'izin', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional sesi: Sesi autentikasi. */
const KONTRAK_SESI = Object.freeze({
  nama: 'sesi',
  uraian: 'Sesi autentikasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'akun', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kedaluwarsa', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'alamat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional perangkat: Perangkat terdaftar. */
const KONTRAK_PERANGKAT = Object.freeze({
  nama: 'perangkat',
  uraian: 'Perangkat terdaftar',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'terakhir_aktif', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional ruang: Ruang kerja. */
const KONTRAK_RUANG = Object.freeze({
  nama: 'ruang',
  uraian: 'Ruang kerja',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'visibilitas', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional proyek: Proyek kerja. */
const KONTRAK_PROYEK = Object.freeze({
  nama: 'proyek',
  uraian: 'Proyek kerja',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ruang', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional repositori: Repositori kode. */
const KONTRAK_REPOSITORI = Object.freeze({
  nama: 'repositori',
  uraian: 'Repositori kode',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'cabang', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'alamat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'visibilitas', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional berkas: Berkas digital. */
const KONTRAK_BERKAS = Object.freeze({
  nama: 'berkas',
  uraian: 'Berkas digital',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ukuran', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'hash', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional direktori: Direktori berkas. */
const KONTRAK_DIREKTORI = Object.freeze({
  nama: 'direktori',
  uraian: 'Direktori berkas',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'induk', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jalur', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional objek: Objek penyimpanan. */
const KONTRAK_OBJEK = Object.freeze({
  nama: 'objek',
  uraian: 'Objek penyimpanan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kunci', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ukuran', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'hash', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional cadangan: Cadangan data. */
const KONTRAK_CADANGAN = Object.freeze({
  nama: 'cadangan',
  uraian: 'Cadangan data',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sumber', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ukuran', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional basisdata: Basis data. */
const KONTRAK_BASISDATA = Object.freeze({
  nama: 'basisdata',
  uraian: 'Basis data',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'mesin', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional tabel: Tabel data. */
const KONTRAK_TABEL = Object.freeze({
  nama: 'tabel',
  uraian: 'Tabel data',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'basisdata', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'skema', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional rekaman: Rekaman tabel. */
const KONTRAK_REKAMAN = Object.freeze({
  nama: 'rekaman',
  uraian: 'Rekaman tabel',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tabel', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kunci', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nilai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'diperbarui', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional indeks: Indeks pencarian. */
const KONTRAK_INDEKS = Object.freeze({
  nama: 'indeks',
  uraian: 'Indeks pencarian',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sumber', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional transaksi: Transaksi data. */
const KONTRAK_TRANSAKSI = Object.freeze({
  nama: 'transaksi',
  uraian: 'Transaksi data',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ruang lingkup', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'operasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional antrean: Antrean tugas. */
const KONTRAK_ANTREAN = Object.freeze({
  nama: 'antrean',
  uraian: 'Antrean tugas',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'prioritas', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional pekerjaan: Pekerjaan latar. */
const KONTRAK_PEKERJAAN = Object.freeze({
  nama: 'pekerjaan',
  uraian: 'Pekerjaan latar',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'payload', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'percobaan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional peristiwa: Peristiwa sistem. */
const KONTRAK_PERISTIWA = Object.freeze({
  nama: 'peristiwa',
  uraian: 'Peristiwa sistem',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sumber', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'data', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional notifikasi: Notifikasi. */
const KONTRAK_NOTIFIKASI = Object.freeze({
  nama: 'notifikasi',
  uraian: 'Notifikasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penerima', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'judul', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'isi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibaca', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional pesan: Pesan internal. */
const KONTRAK_PESAN = Object.freeze({
  nama: 'pesan',
  uraian: 'Pesan internal',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pengirim', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penerima', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'isi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional jadwal: Jadwal tugas. */
const KONTRAK_JADWAL = Object.freeze({
  nama: 'jadwal',
  uraian: 'Jadwal tugas',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'aturan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'berikutnya', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional layanan: Layanan terdaftar. */
const KONTRAK_LAYANAN = Object.freeze({
  nama: 'layanan',
  uraian: 'Layanan terdaftar',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kesehatan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional konfigurasi: Konfigurasi. */
const KONTRAK_KONFIGURASI = Object.freeze({
  nama: 'konfigurasi',
  uraian: 'Konfigurasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kunci', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nilai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lingkungan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'diubah', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional rahasia: Rahasia layanan. */
const KONTRAK_RAHASIA = Object.freeze({
  nama: 'rahasia',
  uraian: 'Rahasia layanan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'referensi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'rotasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional simpul: Simpul jaringan. */
const KONTRAK_SIMPUL = Object.freeze({
  nama: 'simpul',
  uraian: 'Simpul jaringan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'alamat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'peran', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional rute: Rute komunikasi. */
const KONTRAK_RUTE = Object.freeze({
  nama: 'rute',
  uraian: 'Rute komunikasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'asal', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tujuan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'metode', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional domain: Domain. */
const KONTRAK_DOMAIN = Object.freeze({
  nama: 'domain',
  uraian: 'Domain',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penyedia', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kedaluwarsa', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional dns: Rekaman DNS. */
const KONTRAK_DNS = Object.freeze({
  nama: 'dns',
  uraian: 'Rekaman DNS',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'domain', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nilai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ttl', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional sertifikat: Sertifikat digital. */
const KONTRAK_SERTIFIKAT = Object.freeze({
  nama: 'sertifikat',
  uraian: 'Sertifikat digital',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penerbit', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'berlaku_sampai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional api: Kunci API. */
const KONTRAK_API = Object.freeze({
  nama: 'api',
  uraian: 'Kunci API',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ruang_lingkup', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kedaluwarsa', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional webhook: Webhook. */
const KONTRAK_WEBHOOK = Object.freeze({
  nama: 'webhook',
  uraian: 'Webhook',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tujuan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'peristiwa', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'rahasia', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional halaman: Halaman publik. */
const KONTRAK_HALAMAN = Object.freeze({
  nama: 'halaman',
  uraian: 'Halaman publik',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jalur', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'judul', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'isi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional menu: Menu navigasi. */
const KONTRAK_MENU = Object.freeze({
  nama: 'menu',
  uraian: 'Menu navigasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'induk', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tujuan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'urutan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional tema: Tema tampilan. */
const KONTRAK_TEMA = Object.freeze({
  nama: 'tema',
  uraian: 'Tema tampilan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'warna', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tipografi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional media: Media digital. */
const KONTRAK_MEDIA = Object.freeze({
  nama: 'media',
  uraian: 'Media digital',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lisensi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional gambar: Aset gambar. */
const KONTRAK_GAMBAR = Object.freeze({
  nama: 'gambar',
  uraian: 'Aset gambar',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'format', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lebar', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tinggi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional audio: Aset audio. */
const KONTRAK_AUDIO = Object.freeze({
  nama: 'audio',
  uraian: 'Aset audio',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'format', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'durasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional video: Aset video. */
const KONTRAK_VIDEO = Object.freeze({
  nama: 'video',
  uraian: 'Aset video',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'format', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'durasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional model: Model kecerdasan buatan. */
const KONTRAK_MODEL = Object.freeze({
  nama: 'model',
  uraian: 'Model kecerdasan buatan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penyedia', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional pengetahuan: Dokumen pengetahuan. */
const KONTRAK_PENGETAHUAN = Object.freeze({
  nama: 'pengetahuan',
  uraian: 'Dokumen pengetahuan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sumber', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'indeks', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional vektor: Vektor semantik. */
const KONTRAK_VEKTOR = Object.freeze({
  nama: 'vektor',
  uraian: 'Vektor semantik',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dokumen', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ruang', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dimensi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nilai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional analitik: Catatan analitik. */
const KONTRAK_ANALITIK = Object.freeze({
  nama: 'analitik',
  uraian: 'Catatan analitik',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'peristiwa', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'subjek', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'metrik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional metrik: Metrik operasional. */
const KONTRAK_METRIK = Object.freeze({
  nama: 'metrik',
  uraian: 'Metrik operasional',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nilai', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'satuan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional audit: Catatan audit. */
const KONTRAK_AUDIT = Object.freeze({
  nama: 'audit',
  uraian: 'Catatan audit',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'aktor', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'aksi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'objek', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional insiden: Insiden keamanan. */
const KONTRAK_INSIDEN = Object.freeze({
  nama: 'insiden',
  uraian: 'Insiden keamanan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tingkat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ringkasan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'dibuka', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional kebijakan: Kebijakan sistem. */
const KONTRAK_KEBIJAKAN = Object.freeze({
  nama: 'kebijakan',
  uraian: 'Kebijakan sistem',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'aturan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional tagihan: Tagihan layanan. */
const KONTRAK_TAGIHAN = Object.freeze({
  nama: 'tagihan',
  uraian: 'Tagihan layanan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pelanggan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jumlah', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'mata_uang', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional hosting: Paket hosting. */
const KONTRAK_HOSTING = Object.freeze({
  nama: 'hosting',
  uraian: 'Paket hosting',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sumber_daya', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'region', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional server: Server aplikasi. */
const KONTRAK_SERVER = Object.freeze({
  nama: 'server',
  uraian: 'Server aplikasi',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'sistem', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'alamat', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional sertifikasi: Sertifikasi sistem. */
const KONTRAK_SERTIFIKASI = Object.freeze({
  nama: 'sertifikasi',
  uraian: 'Sertifikasi sistem',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'penerbit', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'berlaku', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional ekstensi: Ekstensi internal. */
const KONTRAK_EKSTENSI = Object.freeze({
  nama: 'ekstensi',
  uraian: 'Ekstensi internal',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jenis', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional bahasa: Kamus bahasa. */
const KONTRAK_BAHASA = Object.freeze({
  nama: 'bahasa',
  uraian: 'Kamus bahasa',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kata', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'makna', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kelas', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'ragam', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional alamat: Alamat protokol PB. */
const KONTRAK_ALAMAT = Object.freeze({
  nama: 'alamat',
  uraian: 'Alamat protokol PB',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'skema', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'induk', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jalur', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional protokol: Definisi protokol. */
const KONTRAK_PROTOKOL = Object.freeze({
  nama: 'protokol',
  uraian: 'Definisi protokol',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'transport', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional desktop: Sesi desktop. */
const KONTRAK_DESKTOP = Object.freeze({
  nama: 'desktop',
  uraian: 'Sesi desktop',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'tampilan', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'aplikasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional aplikasi: Aplikasi terpasang. */
const KONTRAK_APLIKASI = Object.freeze({
  nama: 'aplikasi',
  uraian: 'Aplikasi terpasang',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'versi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'status', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional terminal: Riwayat terminal. */
const KONTRAK_TERMINAL = Object.freeze({
  nama: 'terminal',
  uraian: 'Riwayat terminal',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pengguna', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'perintah', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'hasil', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'waktu', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional galeri: Koleksi galeri. */
const KONTRAK_GALERI = Object.freeze({
  nama: 'galeri',
  uraian: 'Koleksi galeri',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pemilik', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'jumlah', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'visibilitas', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});

/* Kontrak operasional perpustakaan: Koleksi perpustakaan. */
const KONTRAK_PERPUSTAKAAN = Object.freeze({
  nama: 'perpustakaan',
  uraian: 'Koleksi perpustakaan',
  kunci: 'id',
  bidang: [
    { nama: 'id', wajib: true, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'nama', wajib: false, dapatDiindeks: true, dapatDicari: true, dapatDiekspor: true },
    { nama: 'pengarang', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'kategori', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
    { nama: 'lokasi', wajib: false, dapatDiindeks: false, dapatDicari: true, dapatDiekspor: true },
  ],
  operasi: ['buat','baca','ubah','hapus','cari','hitung','ekspor','impor','audit'],
  kebijakan: { validasiMasukan: true, auditPerubahan: true, transaksi: true, pengindeksan: true, pemulihan: true },
  status: 'AKTIF'
});
