const API_BERITA=window.INTI_AIUONE_API||'peladen_php/api.php';
const ambil=id=>document.getElementById(id);
let beritaAktif=null, tokenCsrf=null, penggunaAktif=null, sudahSuka=false;
ambil('tahun').textContent=new Date().getFullYear();
async function apiBerita(tindakan,{metode='GET',data=null,token=null,parameter={}}={}){
 const url=new URL(API_BERITA,location.href);url.searchParams.set('tindakan',tindakan);
 Object.entries(parameter).forEach(([k,v])=>url.searchParams.set(k,String(v)));
 const kepala={Accept:'application/json'};if(data)kepala['Content-Type']='application/json';if(token)kepala['X-CSRF-Token']=token;
 const res=await fetch(url,{method:metode,headers:kepala,credentials:'include',body:data?JSON.stringify(data):undefined});
 const hasil=await res.json();if(!res.ok||hasil.berhasil===false)throw new Error(hasil.pesan||'Permintaan gagal.');return hasil;
}
function tampilkanKomentar(daftar){
 const wadah=ambil('daftar-komentar');wadah.replaceChildren();
 if(!daftar.length){wadah.textContent='Belum ada komentar.';return;}
 daftar.forEach(k=>{
  const item=document.createElement('article');item.className='komentar-item';
  const nama=document.createElement('b');nama.textContent=k.nama_lengkap;
  const isi=document.createElement('p');isi.textContent=k.isi;
  const waktu=document.createElement('time');waktu.textContent=new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short'}).format(new Date(k.dibuat_pada.replace(' ','T')));
  item.append(nama,waktu,isi);wadah.append(item);
 });
}
function perbaruiAngka(b){
 ambil('jumlah-baca').textContent='◉ '+Number(b.jumlah_baca||0).toLocaleString('id-ID')+' dibaca';
 ambil('jumlah-suka').textContent=Number(b.jumlah_suka||0).toLocaleString('id-ID');
 ambil('jumlah-bagikan').textContent=Number(b.jumlah_bagikan||0).toLocaleString('id-ID');
 ambil('jumlah-komentar').textContent='◌ '+Number(b.jumlah_komentar||0).toLocaleString('id-ID')+' komentar';
 ambil('tombol-suka').classList.toggle('sudah-suka',sudahSuka);
}
(async()=>{
 const alamat=new URLSearchParams(location.search).get('alamat_ringkas');
 if(!alamat){ambil('pesan-berita').textContent='Alamat berita tidak tersedia.';return;}
 try{
  const sesi=await apiBerita('sesi');tokenCsrf=sesi.token_csrf;penggunaAktif=sesi.pengguna;
  const hasil=await apiBerita('detail_berita',{parameter:{alamat_ringkas:alamat}});
  const b=hasil.data;beritaAktif=b;sudahSuka=hasil.sudah_suka;
  document.title=b.judul+' — INTI.AIUONE';
  ambil('kategori-berita').textContent=b.kategori;ambil('judul-berita').textContent=b.judul;
  ambil('meta-berita').textContent=[b.penulis,b.diterbitkan_pada].filter(Boolean).join(' • ');
  ambil('ringkasan-berita').textContent=b.ringkasan;ambil('isi-berita').textContent=b.isi;
  if(b.gambar){ambil('gambar-berita').src=b.gambar;ambil('gambar-berita').hidden=false;}
  perbaruiAngka(b);tampilkanKomentar(hasil.komentar||[]);
 }catch(e){ambil('judul-berita').textContent='Berita belum tersedia';ambil('pesan-berita').textContent=e.message+' Pastikan peladen PHP dan migrasi basis data telah dipasang.';}
})();
ambil('tombol-suka').addEventListener('click',async()=>{
 if(!penggunaAktif){ambil('pesan-komentar').textContent='Masuk melalui halaman utama untuk menyukai berita.';return;}
 try{
  const hasil=await apiBerita('suka_berita',{metode:'POST',data:{berita_id:beritaAktif.id},token:tokenCsrf});
  sudahSuka=hasil.sudah_suka;beritaAktif.jumlah_suka=hasil.jumlah_suka;perbaruiAngka(beritaAktif);
 }catch(e){ambil('pesan-komentar').textContent=e.message;}
});
ambil('tombol-bagikan').addEventListener('click',async()=>{
 try{
  const tautan=location.href;
  if(navigator.share)await navigator.share({title:beritaAktif.judul,url:tautan});
  else if(navigator.clipboard){await navigator.clipboard.writeText(tautan);ambil('pesan-komentar').textContent='Tautan berita disalin.';}
  else {ambil('pesan-komentar').textContent=tautan;return;}
  const hasil=await apiBerita('bagikan_berita',{metode:'POST',data:{berita_id:beritaAktif.id}});
  beritaAktif.jumlah_bagikan=hasil.jumlah_bagikan;perbaruiAngka(beritaAktif);
 }catch(e){if(e.name!=='AbortError')ambil('pesan-komentar').textContent=e.message;}
});
ambil('form-komentar').addEventListener('submit',async e=>{
 e.preventDefault();
 if(!penggunaAktif){ambil('pesan-komentar').textContent='Masuk melalui halaman utama untuk menulis komentar.';return;}
 const isi=ambil('isi-komentar').value.trim();if(!isi)return;
 try{
  await apiBerita('komentar_berita',{metode:'POST',data:{berita_id:beritaAktif.id,isi},token:tokenCsrf});
  ambil('isi-komentar').value='';ambil('pesan-komentar').textContent='Komentar tersimpan.';
  const hasil=await apiBerita('detail_berita',{parameter:{alamat_ringkas:beritaAktif.alamat_ringkas}});
  beritaAktif=hasil.data;sudahSuka=hasil.sudah_suka;perbaruiAngka(beritaAktif);tampilkanKomentar(hasil.komentar||[]);
 }catch(e){ambil('pesan-komentar').textContent=e.message;}
});
