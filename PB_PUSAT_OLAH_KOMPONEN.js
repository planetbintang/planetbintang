/* √ PUSAT OLAH KOMPONEN · PERAKITAN LOKAL */
(()=>{
 "use strict";
 const ambil=id=>document.getElementById(id);
 const panel=ambil("pbPusatOlah");
 if(!panel)return;
 const jenis=ambil("pbOlahJenis");
 const nama=ambil("pbOlahNama");
 const html=ambil("pbOlahHtml");
 const css=ambil("pbOlahCss");
 const kode=ambil("pbOlahJs");
 const media=ambil("pbOlahMedia");
 const bingkai=ambil("pbOlahBingkai");
 const daftar=ambil("pbOlahDaftarMedia");
 const status=ambil("pbOlahStatus");
 const pesan=ambil("pbOlahPesan");
 let pilihan=[];
 let alamat=[];
 const batasMedia=8*1024*1024;
 const amanNama=value=>(value||"proyek_pb").normalize("NFKD").replace(/[^a-zA-Z0-9_]/g,"_").replace(/_+/g,"_").replace(/^_|_$/g,"").slice(0,64)||"proyek_pb";
 const escapeAtribut=value=>String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
 const escapeTeks=value=>String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 function lapor(teks,siap=false){pesan.textContent=teks;status.textContent=siap?"SELESAI √":"PROSES √"}
 function formatUkuran(bytes){return bytes<1024?bytes+" B":(bytes/1024/1024).toFixed(2)+" MB"}
 function lepasAlamat(){alamat.forEach(url=>URL.revokeObjectURL(url));alamat=[]}
 function gambarDaftar(){
  daftar.replaceChildren();
  if(!pilihan.length){daftar.textContent="Belum ada media tambahan.";return}
  pilihan.forEach((file,index)=>{
   const baris=document.createElement("div");baris.className="pb_media_item";
   const namaFile=document.createElement("span");namaFile.textContent=(file.type||"berkas")+" · "+file.name;
   const ukuran=document.createElement("span");ukuran.textContent=formatUkuran(file.size);
   baris.append(namaFile,ukuran);daftar.append(baris);
  });
 }
 media.addEventListener("change",()=>{
  pilihan=Array.from(media.files||[]);
  gambarDaftar();
  lapor(pilihan.length+" komponen media dipilih.");
 });
 function halamanHasil(tertanam){
  const judul=escapeTeks(nama.value.trim()||"Proyek PB √");
  const isi=jenis.value==="svg"?html.value:html.value||"<main><h1>"+judul+"</h1><p>Komponen baru siap dikembangkan.</p></main>";
  const gaya=css.value;
  const perilaku=kode.value;
  const galeri=tertanam.map(item=>{
   const src=escapeAtribut(item.url);
   const label=escapeTeks(item.name);
   if(item.type.startsWith("image/")||item.type==="image/svg+xml")return "<figure><img src=""+src+"" alt=""+label+""><figcaption>"+label+"</figcaption></figure>";
   if(item.type.startsWith("video/"))return "<figure><video controls playsinline src=""+src+""></video><figcaption>"+label+"</figcaption></figure>";
   if(item.type.startsWith("audio/"))return "<figure><audio controls src=""+src+""></audio><figcaption>"+label+"</figcaption></figure>";
   return "<p>"+label+" · "+formatUkuran(item.size)+"</p>";
  }).join("");
  const badan=jenis.value==="media"?"<main><h1>"+judul+"</h1><section class="galeri">"+galeri+"</section></main>":isi+ (galeri?"<section class="galeri">"+galeri+"</section>":"");
  if(jenis.value==="svg")return isi;
  return "<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><title>"+judul+"</title><style>*,*::before,*::after{box-sizing:border-box}body{margin:0;padding:clamp(16px,4vw,48px);font:16px/1.6 system-ui,sans-serif;color:#173d64;background:#fff}main{max-width:1100px;margin:auto}img,video{display:block;max-width:100%;height:auto;border-radius:10px}audio{max-width:100%}.galeri{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px;margin-top:22px}figure{margin:0;padding:10px;border:1px solid #d4e3f1;border-radius:12px;background:#f8fbff}figcaption{font-size:13px;color:#55718d;overflow-wrap:anywhere}"+gaya+"</style></head><body>"+badan+"<script>"+perilaku.replace(/<\/script/gi,"<\\/script")+"</script></body></html>";
 }
 async function siapkanMedia(){
  const total=pilihan.reduce((jumlah,file)=>jumlah+file.size,0);
  if(total>batasMedia)throw new Error("Ukuran media melebihi batas 8 MB. Kurangi ukuran atau jumlah media.");
  const hasil=[];
  for(const file of pilihan){
   const data=await new Promise((resolve,reject)=>{
    const pembaca=new FileReader();pembaca.onload=()=>resolve(pembaca.result);pembaca.onerror=()=>reject(pembaca.error);pembaca.readAsDataURL(file);
   });
   hasil.push({name:file.name,type:file.type||"application/octet-stream",size:file.size,url:data});
  }
  return hasil;
 }
 async function bangun(unduh){
  try{
   lapor("Memeriksa komponen dan media...");
   if(jenis.value==="svg"&&!/<svg[\s>]/i.test(html.value))throw new Error("Keluaran SVG memerlukan elemen <svg> yang sah.");
   if(!html.value.trim()&&jenis.value!=="media"&&jenis.value!=="svg")throw new Error("Isi struktur HTML terlebih dahulu.");
   const tertanam=await siapkanMedia();
   const hasil=halamanHasil(tertanam);
   if(jenis.value!=="svg"&&!hasil.startsWith("<!doctype html>"))throw new Error("Dokumen keluaran tidak terbentuk.");
   if(unduh){
    const tipe=jenis.value==="svg"?"image/svg+xml":"text/html";
    const ekstensi=jenis.value==="svg"?"svg":"html";
    const blob=new Blob([hasil],{type:tipe+";charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const tautan=document.createElement("a");tautan.href=url;tautan.download=amanNama(nama.value)+"."+ekstensi;tautan.click();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    lapor("Berkas "+ekstensi.toUpperCase()+" berhasil disiapkan untuk diunduh.",true);
   }else{
    bingkai.srcdoc=jenis.value==="svg"?"<!doctype html><html><body style='margin:0;padding:20px'>"+hasil+"</body></html>":hasil;
    lapor("Pratinjau diperbarui. Periksa hasil di area pratinjau.",true);
   }
  }catch(error){status.textContent="PERLU PERBAIKAN";pesan.textContent=error.message}
 }
 ambil("pbOlahPratinjau").addEventListener("click",()=>bangun(false));
 ambil("pbOlahSimpan").addEventListener("click",()=>bangun(true));
 ambil("pbOlahBersihkan").addEventListener("click",()=>{
  html.value="";css.value="";kode.value="";media.value="";pilihan=[];lepasAlamat();gambarDaftar();bingkai.srcdoc="";lapor("Ruang perakitan dikosongkan.");
 });
 jenis.addEventListener("change",()=>{
  const svg=jenis.value==="svg";
  html.placeholder=svg?"Masukkan kode SVG lengkap, dimulai dengan <svg>.":"Tulis struktur komponen HTML atau kode SVG di sini.";
  lapor("Jenis keluaran: "+jenis.options[jenis.selectedIndex].text+".");
 });
 const contoh=ambil("pbOlahContoh");
 if(contoh)contoh.addEventListener("click",()=>{
  jenis.value="website";nama.value="pb_website_contoh";
  html.value="<main class=\"kartu\"><span class=\"lambang\">√</span><h1>Ruang Karya PB</h1><p>Website dan aplikasi dirakit dari komponen.</p><button id=\"aksi\">Sentuh untuk mencoba</button><p id=\"hasil\">Sistem siap.</p></main>";
  css.value=".kartu{max-width:620px;margin:8vh auto;padding:clamp(20px,5vw,44px);border:1px solid #c9dced;border-radius:18px;background:#f5f9ff}.lambang{color:#2675c9;font-size:42px}button{padding:12px 18px;border:0;border-radius:9px;background:#2675c9;color:white;cursor:pointer}";
  kode.value="document.getElementById('aksi')?.addEventListener('click',()=>{document.getElementById('hasil').textContent='Komponen aktif √'});";
  lapor("Contoh website dimuat. Tekan Pratinjau √.");
 });
 lapor("Pusat pengolahan lokal siap. Pilih jenis keluaran dan susun komponen.");
})();
