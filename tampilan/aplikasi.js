/* Antarmuka Inti AIUone: API PHP, pencarian, akun, berita, dan langganan. */
const el = id => document.getElementById(id);
const API = window.INTI_AIUONE_API || 'peladen_php/api.php';
let tokenCsrf = null;
let jenisAkun = 'masuk';

el('tahun').textContent = new Date().getFullYear();
el('tanggal-hari').textContent = new Intl.DateTimeFormat('id-ID', {dateStyle:'full'}).format(new Date()).toUpperCase();

async function panggilApi(tindakan, pilihan = {}) {
  const {metode='GET', data=null, token=null, parameter={}} = pilihan;
  const url = new URL(API, window.location.href);
  url.searchParams.set('tindakan', tindakan);
  Object.entries(parameter).forEach(([kunci,nilai]) => url.searchParams.set(kunci, String(nilai)));
  const kepala = {'Accept':'application/json'};
  if (data) kepala['Content-Type'] = 'application/json';
  if (token) kepala['X-CSRF-Token'] = token;
  const jawaban = await fetch(url, {
    method:metode, headers:kepala, credentials:'include',
    body:data ? JSON.stringify(data) : undefined
  });
  const hasil = await jawaban.json().catch(() => ({berhasil:false,pesan:'Jawaban peladen tidak dapat dibaca.'}));
  if (!jawaban.ok || hasil.berhasil === false) throw new Error(hasil.pesan || 'Permintaan gagal.');
  return hasil;
}

const navigasi = document.querySelector('.navigasi');
el('menu-seluler').addEventListener('click', () => navigasi.classList.toggle('buka'));
navigasi.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navigasi.classList.remove('buka')));

function buatKartu(berita) {
  const artikel = document.createElement('article');
  artikel.className = 'kartu-berita';
  artikel.dataset.kategori = berita.kategori || '';
  artikel.dataset.id = berita.id;
  artikel.dataset.judul = berita.judul || '';
  const gambar = document.createElement('div');
  gambar.className = 'gambar-berita gambar-dua';
  const label = document.createElement('span');
  label.textContent = berita.kategori || 'BERITA';
  const kata = document.createElement('b');
  kata.textContent = 'INTI.AIUONE';
  gambar.append(label, kata);
  if (berita.gambar) {
    const img = document.createElement('img');
    img.src = berita.gambar; img.alt = berita.judul || 'Gambar berita'; img.loading = 'lazy';
    img.onerror = () => img.remove();
    gambar.prepend(img);
  }
  const isi = document.createElement('div'); isi.className = 'isi-berita';
  const meta = document.createElement('div'); meta.className = 'meta';
  meta.textContent = [berita.penulis, berita.diterbitkan_pada].filter(Boolean).join(' • ');
  const judul = document.createElement('h3'); judul.textContent = berita.judul;
  const ringkasan = document.createElement('p'); ringkasan.textContent = berita.ringkasan || '';
  const tautan = document.createElement('a'); tautan.className = 'tautan-panah';
  tautan.href = 'berita.html?alamat_ringkas=' + encodeURIComponent(berita.alamat_ringkas);
  tautan.textContent = 'Baca selengkapnya ↗';
  const statistik = document.createElement('div'); statistik.className='statistik-kartu';
  statistik.textContent = '◉ ' + Number(berita.jumlah_baca||0).toLocaleString('id-ID') + ' baca  ·  ♥ ' + Number(berita.jumlah_suka||0).toLocaleString('id-ID') + ' suka  ·  ◌ ' + Number(berita.jumlah_komentar||0).toLocaleString('id-ID') + ' komentar  ·  ↗ ' + Number(berita.jumlah_bagikan||0).toLocaleString('id-ID') + ' bagikan';
  const aksi=document.createElement('div');aksi.className='aksi-kartu';
  const suka=document.createElement('button');suka.type='button';suka.textContent=Number(berita.sudah_suka)?'♥ Disukai':'♥ Suka';suka.classList.toggle('sudah-suka',!!Number(berita.sudah_suka));
  suka.addEventListener('click',async()=>{
   if(!tokenCsrf){aturAkun('masuk');lapis.hidden=false;el('pesan-akun').textContent='Masuk untuk menyukai berita.';return;}
   try{
    const hasil=await panggilApi('suka_berita',{metode:'POST',data:{berita_id:berita.id},token:tokenCsrf});
    berita.jumlah_suka=hasil.jumlah_suka;
    statistik.textContent='◉ '+Number(berita.jumlah_baca||0).toLocaleString('id-ID')+' baca  ·  ♥ '+Number(berita.jumlah_suka||0).toLocaleString('id-ID')+' suka  ·  ◌ '+Number(berita.jumlah_komentar||0).toLocaleString('id-ID')+' komentar  ·  ↗ '+Number(berita.jumlah_bagikan||0).toLocaleString('id-ID')+' bagikan';
    suka.textContent=hasil.sudah_suka?'♥ Disukai':'♥ Suka';
    suka.classList.toggle('sudah-suka',hasil.sudah_suka);
   }catch(e){suka.textContent=e.message;}
  });
  const komentar=document.createElement('a');komentar.href=tautan.href+'#form-komentar';komentar.textContent='◌ Komentar';
  const bagikan=document.createElement('button');bagikan.type='button';bagikan.textContent='↗ Bagikan';
  bagikan.addEventListener('click',async()=>{
   try{
    const alamat=new URL(tautan.href,location.href).href;
    if(navigator.share)await navigator.share({title:berita.judul,url:alamat});
    else if(navigator.clipboard)await navigator.clipboard.writeText(alamat);
    else {window.prompt('Salin tautan berita ini',alamat);return;}
    const hasil=await panggilApi('bagikan_berita',{metode:'POST',data:{berita_id:berita.id}});
    berita.jumlah_bagikan=hasil.jumlah_bagikan;
    statistik.textContent='◉ '+Number(berita.jumlah_baca||0).toLocaleString('id-ID')+' baca  ·  ♥ '+Number(berita.jumlah_suka||0).toLocaleString('id-ID')+' suka  ·  ◌ '+Number(berita.jumlah_komentar||0).toLocaleString('id-ID')+' komentar  ·  ↗ '+Number(berita.jumlah_bagikan||0).toLocaleString('id-ID')+' bagikan';
   }catch(e){if(e.name!=='AbortError')bagikan.textContent=e.message;}
  });
  aksi.append(suka,komentar,bagikan);
  isi.append(meta, judul, ringkasan, statistik, aksi, tautan); artikel.append(gambar, isi);
  return artikel;
}

async function muatBerita() {
  try {
    const hasil = await panggilApi('berita');
    const status = el('status-berita');
    const daftar = el('daftar-berita');
    daftar.replaceChildren(...hasil.data.map(buatKartu));
    status.hidden = hasil.data.length > 0;
    if (!hasil.data.length) status.textContent = 'Belum ada berita yang diterbitkan oleh redaksi.';
  } catch (galat) {
    console.info('Berita peladen belum tersedia; konten pengantar tetap ditampilkan.', galat.message);
  }
}
muatBerita();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')muatBerita();});

el('form-cari').addEventListener('submit', e => {
  e.preventDefault();
  const kata = el('kata-cari').value.trim().toLocaleLowerCase('id');
  let jumlah = 0;
  document.querySelectorAll('.kartu-berita').forEach(kartu => {
    const cocok = !kata || kartu.textContent.toLocaleLowerCase('id').includes(kata) || (kartu.dataset.kategori || '').toLocaleLowerCase('id').includes(kata);
    kartu.hidden = !cocok; if (cocok) jumlah++;
  });
  el('hasil-kosong').hidden = jumlah !== 0;
  el('berita').scrollIntoView({behavior:'smooth'});
  muatSindikasi({cari:kata});
});

const lapis = el('lapis');
function aturAkun(jenis) {
  jenisAkun = jenis;
  const daftar = jenis === 'registrasi';
  el('judul-dialog').textContent = daftar ? 'Registrasi' : 'Masuk';
  el('keterangan-dialog').textContent = daftar ? 'Buat akun pembaca Inti AIUone.' : 'Akses akun pembaca Inti AIUone.';
  el('kolom-nama').hidden = !daftar;
  el('kirim-akun').textContent = daftar ? 'Buat akun' : 'Masuk';
  el('alih-akun').textContent = daftar ? 'Sudah memiliki akun? Masuk' : 'Belum memiliki akun? Registrasi';
  el('pesan-akun').textContent = daftar ? 'Gunakan kata sandi minimal 10 karakter.' : 'Masukkan alamat surel dan kata sandi.';
}
document.querySelectorAll('[data-buka]').forEach(t => t.addEventListener('click', () => {
  aturAkun(t.dataset.buka); lapis.hidden = false;
}));
el('tutup-dialog').addEventListener('click', () => lapis.hidden = true);
el('alih-akun').addEventListener('click', () => aturAkun(jenisAkun === 'masuk' ? 'registrasi' : 'masuk'));
lapis.addEventListener('click', e => { if (e.target === lapis) lapis.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lapis.hidden = true; });

el('form-akun').addEventListener('submit', async e => {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  const data = {
    alamat_surel: form.get('alamat_surel') || e.currentTarget.querySelector('input[type=email]').value,
    kata_sandi: e.currentTarget.querySelector('input[type=password]').value
  };
  if (jenisAkun === 'registrasi') data.nama_lengkap = e.currentTarget.querySelector('input[autocomplete=name]').value;
  const tombol = el('kirim-akun'); tombol.disabled = true;
  try {
    const hasil = await panggilApi(jenisAkun, {metode:'POST', data});
    if (jenisAkun === 'masuk') {
      tokenCsrf = hasil.token_csrf;
      el('pesan-akun').textContent = 'Berhasil masuk sebagai ' + hasil.pengguna.nama_lengkap + '.';
      document.querySelectorAll('[data-buka]').forEach(t => t.hidden = true);
      el('buka-dashboard').hidden = false; el('keluar-akun').hidden = false;
      await siapkanDashboard();
      setTimeout(() => { lapis.hidden = true; el('dashboard').scrollIntoView({behavior:'smooth'}); }, 500);
    } else {
      tokenCsrf = hasil.token_csrf;
      el('pesan-akun').textContent = 'Registrasi berhasil. Dashboard akun sedang dibuka.';
      document.querySelectorAll('[data-buka]').forEach(t => t.hidden = true);
      el('buka-dashboard').hidden = false; el('keluar-akun').hidden = false;
      await siapkanDashboard();
      setTimeout(() => { lapis.hidden = true; el('dashboard').scrollIntoView({behavior:'smooth'}); }, 500);
    }
  } catch (galat) {
    el('pesan-akun').textContent = galat.message;
  } finally { tombol.disabled = false; }
});

el('form-langganan').addEventListener('submit', async e => {
  e.preventDefault();
  const surel = e.currentTarget.querySelector('input[type=email]').value;
  const pesan = el('pesan-langganan');
  try {
    const hasil = await panggilApi('langganan', {metode:'POST', data:{alamat_surel:surel}});
    pesan.textContent = hasil.pesan; e.currentTarget.reset();
  } catch (galat) { pesan.textContent = galat.message + ' Pastikan layanan peladen sudah dipasang.'; }
});


/* Pita berita langsung dengan pengarsipan dan pembaruan berkala. */
let dataSindikasi = [];
let sumberAktif = 'semua';
let halamanSindikasi = 1;
let adaLagiSindikasi = false;
let sedangMemuatSindikasi = false;
let kataCariSindikasi = '';
const jedaPembaruanSindikasi = 5 * 60 * 1000;

function buatKartuSindikasi(item) {
  const kartu = document.createElement('article');
  kartu.className = 'kartu-sindikasi';
  const atas = document.createElement('div');
  atas.className = 'meta-sindikasi';
  const sumber = document.createElement('span');
  sumber.textContent = item.sumber;
  const tanggal = document.createElement('time');
  if (item.tanggal) {
    const waktu = new Date(item.tanggal);
    if (!Number.isNaN(waktu.getTime())) {
      tanggal.dateTime = waktu.toISOString();
      tanggal.textContent = new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short'}).format(waktu);
    }
  }
  atas.append(sumber,tanggal);
  const judul = document.createElement('h3');
  judul.textContent = item.judul;
  const ringkasan = document.createElement('p');
  ringkasan.textContent = item.ringkasan || 'Buka situs penerbit untuk membaca informasi selengkapnya.';
  const tautan = document.createElement('a');
  tautan.href = item.tautan;
  tautan.target = '_blank';
  tautan.rel = 'noopener noreferrer';
  tautan.textContent = 'Baca di ' + item.sumber + ' ↗';
  kartu.append(atas,judul,ringkasan,tautan);
  return kartu;
}
function gambarSindikasi() {
  const daftar = el('daftar-sindikasi');
  const tampilan = sumberAktif === 'semua' ? dataSindikasi : dataSindikasi.filter(item => item.sumber === sumberAktif);
  if (!tampilan.length) {
    const kosong = document.createElement('p');
    kosong.className = 'hasil-kosong';
    kosong.textContent = 'Belum ada berita dari sumber ini atau umpan sedang tidak tersedia.';
    daftar.replaceChildren(kosong);
  } else {
    daftar.replaceChildren(...tampilan.map(buatKartuSindikasi));
  }
  el('jumlah-arsip').textContent = dataSindikasi.length.toLocaleString('id-ID') + ' berita dimuat pada halaman ini';
}
async function muatSindikasi({muatLagi=false, senyap=false, cari=null}={}) {
  if (sedangMemuatSindikasi) return;
  if (cari !== null) kataCariSindikasi = cari;
  if (document.visibilityState === 'hidden' && !muatLagi) return;
  sedangMemuatSindikasi = true;
  const status = el('waktu-sindikasi');
  const tombolLagi = el('muat-lagi-sindikasi');
  if (!senyap) status.innerHTML = '<i class="titik-live"></i> LIVE · Memperbarui berita…';
  if (muatLagi) tombolLagi.disabled = true;
  try {
    const halamanDiminta = muatLagi ? halamanSindikasi + 1 : 1;
    const parameter = {halaman:halamanDiminta,batas:30};
    if (kataCariSindikasi) parameter.cari = kataCariSindikasi;
    const hasil = await panggilApi('sindikasi', {parameter});
    if (muatLagi) dataSindikasi.push(...(hasil.data || []));
    else { dataSindikasi = hasil.data || []; halamanSindikasi = 1; }
    halamanSindikasi = halamanDiminta;
    adaLagiSindikasi = Boolean(hasil.ada_lagi);
    gambarSindikasi();
    tombolLagi.hidden = !adaLagiSindikasi;
    const waktu = new Date(hasil.diperbarui_pada || Date.now());
    status.innerHTML = '<i class="titik-live"></i> LIVE · Diperbarui ' + new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit'}).format(waktu) + ' · pemeriksaan tiap 5 menit';
    const jumlahGagal = (hasil.sumber_gagal || []).length;
    el('status-sindikasi').textContent = jumlahGagal
      ? 'Sebagian umpan belum merespons: ' + hasil.sumber_gagal.join(', ') + '. Sumber lain tetap ditampilkan.'
      : 'Berita diperbarui berkala dari RSS penerbit. Judul dan ringkasan ditampilkan dengan tautan ke artikel asli.';
    if (typeof hasil.jumlah_arsip === 'number') {
      el('jumlah-arsip').textContent = (kataCariSindikasi ? hasil.jumlah_arsip.toLocaleString('id-ID') + ' hasil untuk “' + kataCariSindikasi + '”' : hasil.jumlah_arsip.toLocaleString('id-ID') + ' berita tersimpan dalam arsip') + ' · ' + dataSindikasi.length.toLocaleString('id-ID') + ' dimuat';
    }
  } catch (galat) {
    status.innerHTML = '<i class="titik-live titik-gagal"></i> SUMBER TERPUTUS';
    if (!dataSindikasi.length) {
      el('daftar-sindikasi').replaceChildren(Object.assign(document.createElement('p'),{className:'hasil-kosong',textContent:galat.message + ' Pastikan layanan PHP, basis data arsip, dan ekstensi RSS aktif.'}));
    }
    el('status-sindikasi').textContent = 'Koneksi belum tersedia. Sistem akan mencoba lagi pada pembaruan berikutnya.';
  } finally {
    sedangMemuatSindikasi = false;
    tombolLagi.disabled = false;
  }
}
el('pilihan-sumber').querySelectorAll('button').forEach(tombol => {
  tombol.addEventListener('click', () => {
    sumberAktif = tombol.dataset.sumber;
    el('pilihan-sumber').querySelectorAll('button').forEach(item => item.classList.toggle('pilihan-aktif',item === tombol));
    gambarSindikasi();
  });
});
el('muat-lagi-sindikasi').addEventListener('click', () => muatSindikasi({muatLagi:true}));
muatSindikasi();
window.setInterval(() => {
  if (document.visibilityState === 'visible') muatSindikasi({senyap:true});
}, jedaPembaruanSindikasi);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') muatSindikasi({senyap:true});
});


/* Dashboard penulis, penyimpanan draf otomatis, dan sesi akun. */
const dashboard=el('dashboard');
let jedaSimpan=null, antreanSimpan=Promise.resolve(), kategoriSiap=false;
function buatAlamatRingkas(teks){
 return (teks||'').toLocaleLowerCase('id').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,220);
}
function dataEditor(ajukan=false){
 return {id:el('id-artikel').value||null,judul:el('judul-artikel').value.trim(),alamat_ringkas:el('alamat-artikel').value.trim()||buatAlamatRingkas(el('judul-artikel').value),kategori_id:el('kategori-artikel').value,ringkasan:el('ringkasan-artikel').value.trim(),isi:el('isi-artikel').value.trim(),ajukan};
}
function simpanEditor(ajukan=false){
 const tugas=antreanSimpan.then(async()=>{
  const data=dataEditor(ajukan);
  if(!data.judul||!data.alamat_ringkas||!data.kategori_id||!data.ringkasan||!data.isi)return;
  el('status-simpan').textContent='Menyimpan ke penyimpanan permanen…';
  try{
   const hasil=await panggilApi('simpan_berita',{metode:'POST',data,token:tokenCsrf});
   el('id-artikel').value=hasil.id;
   el('alamat-artikel').value=data.alamat_ringkas;
   el('pesan-editor').textContent=hasil.pesan;
   el('status-simpan').textContent='Tersimpan di basis data · '+new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit'}).format(new Date());
   if(ajukan){el('form-tulis-berita').reset();el('id-artikel').value='';el('alamat-artikel').dataset.diubah='';}
   try{await muatDaftarTulisan();}catch(galatDaftar){console.warn('Draf tersimpan, daftar belum diperbarui.',galatDaftar);}
  }catch(e){el('status-simpan').textContent='Penyimpanan gagal';el('pesan-editor').textContent=e.message;throw e;}
 });
 antreanSimpan=tugas.catch(()=>{});
 return tugas;
}
async function muatDaftarTulisan(){
 const hasil=await panggilApi('dashboard');
 const daftar=el('daftar-tulisan'); daftar.replaceChildren();
 const totalBaca=(hasil.data||[]).reduce((n,a)=>n+Number(a.jumlah_baca||0),0);
 const totalSuka=(hasil.data||[]).reduce((n,a)=>n+Number(a.jumlah_suka||0),0);
  const totalKomentar=(hasil.data||[]).reduce((n,a)=>n+Number(a.jumlah_komentar||0),0);
  const totalBagikan=(hasil.data||[]).reduce((n,a)=>n+Number(a.jumlah_bagikan||0),0);
 el('ringkasan-dasbor').textContent=(hasil.data||[]).length+' tulisan · '+totalBaca.toLocaleString('id-ID')+' pembacaan · '+totalSuka.toLocaleString('id-ID')+' suka · '+totalKomentar.toLocaleString('id-ID')+' komentar · '+totalBagikan.toLocaleString('id-ID')+' bagikan';
 if(!hasil.data.length){daftar.textContent='Belum ada tulisan. Mulai tulis berita di formulir.';return;}
 hasil.data.forEach(a=>{
  const item=document.createElement('article');item.className='item-tulisan';
  const jud=document.createElement('b');jud.textContent=a.judul;
  const meta=document.createElement('p');meta.textContent=a.status_terbit.toUpperCase()+' · '+Number(a.jumlah_baca||0).toLocaleString('id-ID')+' baca · '+Number(a.jumlah_suka||0).toLocaleString('id-ID')+' suka · '+Number(a.jumlah_komentar||0).toLocaleString('id-ID')+' komentar · '+Number(a.jumlah_bagikan||0).toLocaleString('id-ID')+' bagikan';
  const edit=document.createElement('button');edit.type='button';edit.className='tombol tombol-terang';edit.textContent='Lanjutkan tulisan';
  edit.hidden=a.status_terbit==='terbit';
  edit.addEventListener('click',()=>{
   el('id-artikel').value=a.id;el('judul-artikel').value=a.judul;el('alamat-artikel').value=a.alamat_ringkas;
   el('alamat-artikel').dataset.diubah='1';el('kategori-artikel').value=a.kategori_id;
   el('ringkasan-artikel').value=a.ringkasan;el('isi-artikel').value=a.isi;
   dashboard.scrollIntoView({behavior:'smooth'});
  });
  item.append(jud,meta,edit);daftar.append(item);
 });
}
async function siapkanDashboard(){
 dashboard.hidden=false;
 if(!kategoriSiap){
  const hasil=await panggilApi('kategori');
  hasil.data.forEach(k=>{
   const o=document.createElement('option');o.value=k.id;o.textContent=k.nama;el('kategori-artikel').append(o);
  });
  kategoriSiap=true;
 }
 await muatDaftarTulisan();
}
el('buka-dashboard').addEventListener('click',()=>{dashboard.hidden=false;dashboard.scrollIntoView({behavior:'smooth'});});
el('keluar-akun').addEventListener('click',async()=>{
 try{await panggilApi('keluar',{metode:'POST',data:{},token:tokenCsrf});}catch(e){}
 tokenCsrf=null;el('dashboard').hidden=true;el('buka-dashboard').hidden=true;el('keluar-akun').hidden=true;
 document.querySelectorAll('[data-buka]').forEach(t=>t.hidden=false);
});
el('judul-artikel').addEventListener('input',()=>{
 if(!el('alamat-artikel').dataset.diubah)el('alamat-artikel').value=buatAlamatRingkas(el('judul-artikel').value);
});
el('alamat-artikel').addEventListener('input',()=>{el('alamat-artikel').dataset.diubah='1';});
['judul-artikel','alamat-artikel','kategori-artikel','ringkasan-artikel','isi-artikel'].forEach(id=>{
 el(id).addEventListener('input',()=>{
  clearTimeout(jedaSimpan);
  jedaSimpan=setTimeout(()=>simpanEditor(false),1800);
 });
});
el('simpan-draf').addEventListener('click',()=>simpanEditor(false));
el('form-tulis-berita').addEventListener('submit',async e=>{e.preventDefault();await simpanEditor(true);});
(async()=>{
 try{
  const sesi=await panggilApi('sesi');
  if(sesi.pengguna){
   tokenCsrf=sesi.token_csrf;
   document.querySelectorAll('[data-buka]').forEach(t=>t.hidden=true);
   el('buka-dashboard').hidden=false;el('keluar-akun').hidden=false;
   await siapkanDashboard();
  }
 }catch(e){console.info('Sesi belum aktif.',e.message);}
})();
