(() => {
'use strict';
const kelompok = [
['Berkas',[
['Berkas baru','buat_berkas'],['Folder baru','buat_folder'],['Unggah berkas','unggah'],['Unggah folder','unggah_folder'],['Unduh pilihan','unduh'],['Buka','buka'],['Buka di tab baru','tab_baru'],['Pratinjau','pratinjau'],['Cetak daftar','cetak'],['Tutup panel','tutup_panel']]],
['Sunting',[
['Salin','salin'],['Potong','potong'],['Tempel','tempel'],['Gandakan','gandakan'],['Ubah nama','ubah_nama'],['Pindahkan','pindahkan'],['Salin ke lokasi','salin_lokasi'],['Hapus','hapus'],['Pulihkan','pulihkan'],['Pilih semua','pilih_semua']]],
['Tampilan',[
['Tampilan kisi','tampilan_kisi'],['Tampilan daftar','tampilan_daftar'],['Tampilan detail','tampilan_detail'],['Tampilan ringkas','tampilan_ringkas'],['Urutkan nama','urut_nama'],['Urutkan ukuran','urut_ukuran'],['Urutkan tanggal','urut_tanggal'],['Urutkan jenis','urut_jenis'],['Muat ulang tampilan','muat_ulang'],['Layar penuh','layar_penuh']]],
['Navigasi',[
['Lokasi utama','lokasi_utama'],['Folder sebelumnya','sebelumnya'],['Naik satu tingkat','naik'],['Lokasi berikutnya','berikutnya'],['Buka jalur','buka_jalur'],['Lokasi tersimpan','lokasi_tersimpan'],['Folder terbaru','terbaru'],['Lokasi jaringan','jaringan'],['Ruang penyimpanan','ruang'],['Muat ulang lokasi','muat_ulang']]],
['Pembuatan',[
['Folder','buat_folder'],['Berkas teks','buat_berkas'],['Folder bertingkat','folder_bertingkat'],['Arsip ZIP','arsip_zip'],['Arsip ZIP terurai','urai_zip'],['Tautan berkas','tautan'],['Dokumen baru','dokumen'],['Catatan baru','catatan'],['Pintasan baru','pintasan'],['Impor berkas','unggah']]],
['Pengelolaan',[
['Ubah nama','ubah_nama'],['Pindahkan ke','pindahkan'],['Salin ke','salin_lokasi'],['Hapus permanen','hapus_permanen'],['Masukkan ke arsip','arsipkan'],['Ekstrak arsip','urai_zip'],['Beri label','label'],['Tambahkan favorit','favorit'],['Lepas favorit','lepas_favorit'],['Lihat properti','properti']]],
['Penyimpanan',[
['Ringkasan kapasitas','kapasitas'],['Penyimpanan utama','ruang'],['Penyimpanan REIC','reic'],['Penyimpanan SNAP','snap'],['Penyimpanan Galeri','galeri'],['Penyimpanan dokumen','dokumen_ruang'],['Bersihkan sementara','bersihkan'],['Periksa integritas','integritas'],['Sinkronkan','sinkron'],['Riwayat penyimpanan','riwayat']]],
['Keamanan',[
['Izin akses','izin'],['Kunci berkas','kunci'],['Buka kunci','buka_kunci'],['Bagikan berkas','bagikan'],['Hentikan berbagi','hentikan_bagi'],['Lihat aktivitas','aktivitas'],['Audit akses','audit'],['Verifikasi berkas','verifikasi'],['Pulihkan versi','versi'],['Pengaturan keamanan','keamanan']]],
['Pencarian',[
['Cari berkas','cari'],['Pencarian lanjutan','cari_lanjut'],['Cari berdasarkan jenis','cari_jenis'],['Cari berdasarkan ukuran','cari_ukuran'],['Cari berdasarkan tanggal','cari_tanggal'],['Cari isi berkas','cari_isi'],['Filter folder','filter_folder'],['Hapus filter','hapus_filter'],['Simpan pencarian','simpan_cari'],['Riwayat pencarian','riwayat_cari']]],
['Alat',[
['Informasi berkas','properti'],['Hitung ukuran folder','hitung'],['Bandingkan berkas','bandingkan'],['Buat checksum','checksum'],['Periksa duplikat','duplikat'],['Konversi berkas','konversi'],['Kompres berkas','kompres'],['Ekstrak berkas','urai_zip'],['Ekspor daftar','ekspor'],['Impor daftar','impor']]],
['Jendela',[
['Jendela baru','jendela_baru'],['Tutup jendela','tutup_jendela'],['Minimalkan','minimalkan'],['Maksimalkan','maksimalkan'],['Panel samping','panel_samping'],['Panel informasi','panel_info'],['Panel pratinjau','panel_pratinjau'],['Atur ulang panel','atur_panel'],['Preferensi','preferensi'],['Pengaturan','pengaturan']]],
['Bantuan',[
['Panduan penggunaan','panduan'],['Pintasan papan ketik','pintasan'],['Status layanan','status'],['Pemeriksaan sistem','periksa'],['Catatan perubahan','catatan'],['Informasi RILEMANAJER','tentang'],['Dokumentasi API','api'],['Laporkan kendala','kendala'],['Kebijakan penyimpanan','kebijakan'],['Versi aplikasi','versi_aplikasi']]]
];
const style = document.createElement('style');
style.textContent = '';
const bar = document.createElement('nav');
bar.className = 'rile-menu-bar';
bar.setAttribute('aria-label','Menu RILEMANAJER');
bar.innerHTML = kelompok.map(([nama,items],i)=>'<div class="rile-menu-group"><button class="rile-menu-trigger" type="button" aria-expanded="false" aria-haspopup="true" data-menu="'+i+'">'+nama+' <span>▾</span></button><div class="rile-menu-dropdown" role="menu">'+items.map(([label,aksi])=>'<button type="button" role="menuitem" data-action="'+aksi+'">'+label+'</button>').join('')+'</div></div>').join('');
const heading = document.querySelector('.heading');
if (heading) heading.insertAdjacentElement('afterend',bar);
const note = (s)=>{const el=document.getElementById('message');if(el)el.textContent=s;};
function close(){bar.querySelectorAll('.rile-menu-group.open').forEach(g=>{g.classList.remove('open');g.querySelector('.rile-menu-trigger').setAttribute('aria-expanded','false')});}
bar.addEventListener('click',e=>{
 const trigger=e.target.closest('.rile-menu-trigger');
 if(trigger){const group=trigger.closest('.rile-menu-group'),was=group.classList.contains('open');close();if(!was){group.classList.add('open');trigger.setAttribute('aria-expanded','true')}return;}
 const item=e.target.closest('[data-action]');if(!item)return;
 const action=item.dataset.action;close();
 const click=id=>document.getElementById(id)?.click();
 const search=document.getElementById('search');
 const operations={
 'muat_ulang':()=>click('refresh'),'naik':()=>click('upFolder'),'buat_folder':()=>click('newFolder'),'unggah':()=>document.querySelector('.upload')?.click(),'cari':()=>{search?.focus();search?.select()},
 'lokasi_utama':()=>{if(search)search.value='';click('upFolder');note('Gunakan navigasi folder untuk kembali ke lokasi utama.')},
 'pilih_semua':()=>{document.querySelectorAll('#objects input[type=checkbox]').forEach(x=>x.checked=true);note('Semua baris yang memiliki kotak pilihan telah dipilih.')},
 'tampilan_kisi':()=>setView('grid'),'tampilan_daftar':()=>setView('list'),'tampilan_detail':()=>setView('detail'),
 'urut_nama':()=>sortRows(0),'urut_ukuran':()=>sortRows(2),'urut_tanggal':()=>sortRows(3),
 'cetak':()=>window.print(),'layar_penuh':()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),
 'kapasitas':()=>{document.querySelector('.metrics')?.scrollIntoView({behavior:'smooth'});click('refresh')},
 'status':()=>note('Status RILEMANAJER ditampilkan pada bagian atas.'),
 'tentang':()=>note('RILEMANAJER · Pengelola berkas PlanetBintang.'),
 'pengaturan':()=>note('Pengaturan lanjutan memerlukan layanan konfigurasi RILEMANAJER.'),
 'properti':()=>note('Pilih berkas lalu gunakan informasi yang tersedia pada tabel.'),
 'panduan':()=>note('Pilih folder untuk membuka. Gunakan menu Berkas, Sunting, Tampilan, dan Penyimpanan untuk operasi.'),
 'pintasan':()=>note('Pintasan: Ctrl+F mencari, Ctrl+R memuat ulang, Alt+↑ naik satu tingkat.'),
 'ruang':()=>document.getElementById('namespaces')?.scrollIntoView({behavior:'smooth'}),
 'periksa':()=>{click('refresh');note('Pemeriksaan koneksi dan kapasitas dimulai.')}
 };
 if(operations[action]){operations[action]();return;}
 note('Perintah "'+item.textContent.trim()+'" tersedia pada menu. Operasi ini membutuhkan dukungan layanan penyimpanan/API dan tidak dijalankan secara pura-pura.');
});
function setView(mode){const table=document.querySelector('.tablewrap');if(!table)return;table.dataset.tampilan=mode;note('Tampilan '+mode+' dipilih.');}
function sortRows(col){const body=document.getElementById('objects');if(!body)return;const rows=[...body.querySelectorAll('tr')];rows.sort((a,b)=>(a.children[col]?.textContent||'').localeCompare(b.children[col]?.textContent||'','id',{numeric:true}));rows.forEach(r=>body.appendChild(r));note('Daftar diurutkan berdasarkan kolom '+['nama','jenis','ukuran','tanggal'][col]+'.');}
document.addEventListener('click',e=>{if(!bar.contains(e.target))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.altKey&&e.key==='ArrowUp'){e.preventDefault();document.getElementById('upFolder')?.click()}});
const table=document.getElementById('objects');
table?.addEventListener('contextmenu',e=>{if(e.target.closest('tr')){e.preventDefault();const group=bar.querySelector('.rile-menu-group:nth-child(2)');close();group?.classList.add('open');group?.querySelector('.rile-menu-trigger')?.setAttribute('aria-expanded','true')}});
window.RILEMANAJER_MENU={jumlahKelompok:kelompok.length,jumlahPerintah:kelompok.reduce((n,g)=>n+g[1].length,0)};
})();