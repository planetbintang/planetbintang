const API_REDAKSI=window.INTI_AIUONE_API||'peladen_php/api.php';
const ambilRedaksi=id=>document.getElementById(id);
let tokenRedaksi='';
async function mintaRedaksi(tindakan,opsi={}){
 const url=new URL(API_REDAKSI,location.href);url.searchParams.set('tindakan',tindakan);
 const kepala={'Accept':'application/json'};if(opsi.data)kepala['Content-Type']='application/json';if(opsi.token)kepala['X-CSRF-Token']=opsi.token;
 const jawaban=await fetch(url,{method:opsi.metode||'GET',headers:kepala,credentials:'include',body:opsi.data?JSON.stringify(opsi.data):undefined});
 const hasil=await jawaban.json();if(!jawaban.ok||!hasil.berhasil)throw new Error(hasil.pesan||'Permintaan gagal.');return hasil;
}
(async()=>{
 try{
  const sesi=await mintaRedaksi('sesi');tokenRedaksi=sesi.token_csrf||'';
  if(!sesi.pengguna){ambilRedaksi('status-redaksi').textContent='Masuk melalui halaman utama. Akun redaktur atau administrator diperlukan.';return;}
  if(!['redaktur','administrator'].includes(sesi.pengguna.peran)){ambilRedaksi('status-redaksi').textContent='Akun ini tidak memiliki hak akses redaksi.';return;}
  ambilRedaksi('status-redaksi').textContent='Masuk sebagai '+sesi.pengguna.nama_lengkap+'.';
  const daftar=await mintaRedaksi('kategori');const pilih=ambilRedaksi('pilihan-kategori');
  pilih.replaceChildren(new Option('Pilih kategori',''),...daftar.data.map(k=>new Option(k.nama,k.id)));
  ambilRedaksi('form-berita').hidden=false;
 }catch(e){ambilRedaksi('status-redaksi').textContent=e.message+' Pastikan API PHP aktif.';}
})();
ambilRedaksi('form-berita').addEventListener('submit',async e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());data.kategori_id=Number(data.kategori_id);
 const tombol=e.currentTarget.querySelector('button');tombol.disabled=true;
 try{const hasil=await mintaRedaksi('terbitkan_berita',{metode:'POST',data,token:tokenRedaksi});ambilRedaksi('pesan-redaksi').textContent='Berita tersimpan. Nomor data: '+hasil.id;e.currentTarget.reset();}
 catch(err){ambilRedaksi('pesan-redaksi').textContent=err.message;}
 finally{tombol.disabled=false;}
});