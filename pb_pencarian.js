/* PB PENCARIAN √ · TAB, INDEKS, DAN WEBVIEW */
(()=>{"use strict";
const ambil=id=>document.getElementById(id);
const form=ambil("pbSearchForm");
if(!form)return;
const input=ambil("pbSearchQuery"),hasil=ambil("pbWebViewResults"),ringkasan=ambil("pbResultSummary");
const status=ambil("pbIndexStatus"),batas=ambil("pbResultLimit"),sebelumnya=ambil("pbPagePrev"),berikutnya=ambil("pbPageNext");
const infoHalaman=ambil("pbPageInfo"),lompat=ambil("pbPageJump"),bingkai=ambil("pbWebViewFrame");
const alamat=null,statusWeb=ambil("pbWebViewStatus"),panel=ambil("pbWebViewPanel"),paginasi=ambil("pbPagination");
const shell=document.querySelector(".pb_search_shell"),tabBar=ambil("pbOpenTabs"),bingkaiBungkus=ambil("pbWebViewFrameWrap"),menuHasil=ambil("pbSearchCategories"),areaPencarianAtas=ambil("pbSearchTopArea"),bagianBeranda=ambil("beranda");
let sumber=[],sumberEksternal=[],tersaring=[],jenis="semua",halaman=1,ukuran=20,alamatAktif="",riwayat=[],histori=[],nomorTab=1,nomorPermintaanWiki=0;
const tabData=[{id:1,title:"PB PENCARIAN √",query:""}];
const listView=ambil("pbListView"),detailView=ambil("pbDetailView");
const barisNavigasi=document.querySelector(".pb_navigation_row");
const areaWebViewDetail=detailView.querySelector(".pb_detail_web");
const panelPenting=ambil("pbPanelPenting");
const ruangKerja=document.querySelector(".pb_search_workspace");
const areaUtama=document.querySelector(".pb_search_main");
if(panel&&listView&&panelPenting)panel.insertBefore(panelPenting,listView);
const namaJenis={semua:"Semua",ai:"AI",gambar:"Gambar",video:"Video",film:"Film",berita:"Berita",produk:"Produk",belanja:"Belanja",map:"Map",bisnis:"Bisnis",pendidikan:"Pendidikan",travel:"Travel",repositori:"Repositori"};
function teks(nilai){return String(nilai??"").toLocaleLowerCase("id-ID")}
function cocok(item){
 const nama=teks(item.nama),uraian=teks(item.deskripsi),kategori=teks(item.kategori),asal=teks(item.sumber),url=teks(item.url),gabung=[nama,uraian,kategori,asal,item.repositori||"",url].join(" ");
 if(jenis==="semua"||jenis==="ai")return true;
 if(jenis==="repositori")return Boolean(item.repositori)||asal==="repositori"||kategori.includes("repositori");
 const aturan={
  gambar:()=>asal==="commons"||/\.(png|jpe?g|gif|webp|svg|bmp)(?:$|[?#])/.test(url)||/\.(png|jpe?g|gif|webp|svg|bmp)(?:$|[?#])/.test(nama)||/gambar|foto|image|photo|ilustrasi|galeri/.test(gabung),
  video:()=>/\.(mp4|webm|mov|m4v)(?:$|[?#])/.test(url)||/\.(mp4|webm|mov|m4v)(?:$|[?#])/.test(nama)||/video|film pendek|siaran|streaming/.test(gabung),
  film:()=>/film|bioskop|sinema|sutradara|aktor|aktris|serial televisi/.test(gabung),
  berita:()=>/berita|news|jurnal|pers|liputan|headline|terkini/.test(gabung),
  produk:()=>/produk|product|barang|perangkat|gawai|software|perangkat lunak/.test(gabung),
  belanja:()=>/belanja|toko|shop|marketplace|harga|jual|pembelian/.test(gabung),
  map:()=>/peta|map|lokasi|geografi|koordinat|maps|wilayah/.test(gabung),
  bisnis:()=>/bisnis|usaha|perusahaan|industri|ekonomi|startup/.test(gabung),
  pendidikan:()=>/pendidikan|belajar|edukasi|sekolah|universitas|kursus|akademik/.test(gabung),
  travel:()=>/travel|wisata|hotel|pariwisata|perjalanan|destinasi|tiket/.test(gabung)
 };
 return aturan[jenis]?aturan[jenis]():false;
}
function sinyalPenting(item){
 const asal=teks(item.sumber||item.kategori),url=String(item.url||"");
 let host="";try{host=new URL(url).hostname.replace(/^www\./,"")}catch{}
 const domainPopuler=/^(wikipedia\.org|wikidata\.org|wikimedia\.org|github\.com|google\.com|microsoft\.com|apple\.com|mozilla\.org|who\.int|un\.org|nasa\.gov|gov\.id|kemdikbud\.go\.id)$/i.test(host);
 const terindeksPB=Boolean(item.repositori)||asal==="repositori"||asal==="alamat";
 const sumberTerstruktur=["wikipedia","wikidata","commons"].includes(asal);
 return {layak:domainPopuler||terindeksPB||sumberTerstruktur,host,sinyal:terindeksPB?"Terdaftar pada indeks PB":asal==="wikidata"?"Data entitas Wikidata":asal==="wikipedia"?"Artikel Wikipedia":asal==="commons"?"Koleksi Wikimedia Commons":"Domain dikenal dalam daftar rujukan"};
}
function jenisEntitas(item){
 const d=teks(item.deskripsi);
 if(/perusahaan|company|corporation|organisasi bisnis|konglomerat/.test(d))return "PERUSAHAAN";
 if(/politikus|penulis|ilmuwan|aktor|aktris|penyanyi|tokoh|manusia|orang|person|athlete|artist|presiden|pendiri/.test(d))return "INDIVIDU";
 return "SITUS / SUMBER";
}
function perbaruiPenting(){
 const panelPenting=ambil("pbPanelPenting"),wadah=ambil("pbPentingDinamika");
 if(!panelPenting||!wadah)return;
 const tampil=jenis==="semua"&&Boolean(input.value.trim());
 panelPenting.hidden=!tampil;
 if(!tampil)return;
 const daftar=tersaring.map(item=>({item,sinyal:sinyalPenting(item)})).filter(x=>x.sinyal.layak).slice(0,4);
 wadah.replaceChildren();
 const query=document.createElement("p");query.className="pb_penting_query";
 query.textContent="QUERY: "+input.value.trim();
 wadah.append(query);
 if(!daftar.length){
  const kosong=document.createElement("p");kosong.textContent="Belum ada sumber dengan sinyal indeks atau identitas yang cukup untuk ditampilkan sebagai informasi penting. Hasil biasa tetap tersedia pada daftar.";
  wadah.append(kosong);return;
 }
 daftar.forEach(({item,sinyal})=>{
  const kartu=document.createElement("article");kartu.className="pb_penting_item";
  const kepala=document.createElement("div");kepala.className="pb_penting_identitas";
  const logo=document.createElement("img");logo.className="pb_penting_logo";logo.alt="Logo atau ikon "+(item.nama||sinyal.host||"situs");logo.loading="lazy";
  if(sinyal.host)logo.src="https://www.google.com/s2/favicons?domain="+encodeURIComponent(sinyal.host)+"&sz=128";
  logo.onerror=()=>{logo.hidden=true};
  const identitas=document.createElement("div");
  const nama=document.createElement("b");nama.textContent=item.nama||sinyal.host||"Sumber tanpa nama";
  const tipe=document.createElement("span");tipe.className="pb_penting_tipe";tipe.textContent=jenisEntitas(item);
  identitas.append(nama,tipe);kepala.append(logo,identitas);
  const inti=document.createElement("p");inti.className="pb_penting_inti";
  inti.textContent=item.deskripsi||"Sumber ini terdaftar pada indeks dan memiliki alamat HTTPS. Ringkasan isi utama belum tersedia dari metadata sumber.";
  const dasar=document.createElement("small");dasar.textContent=sinyal.sinyal+(sinyal.host?" · "+sinyal.host:"");
  const tautan=document.createElement("a");tautan.href=item.url;tautan.target="_blank";tautan.rel="noopener";tautan.textContent="BUKA SUMBER ↗";
  kartu.append(kepala,inti,dasar,tautan);wadah.append(kartu);
 });
}
function totalHalaman(){return Math.max(1,Math.ceil(tersaring.length/ukuran))}
function buatHasil(item,nomor){
 const modeGambar=jenis==="gambar",modeMedia=jenis==="video"||jenis==="film";
 const kartu=document.createElement("article");
 kartu.className=modeGambar?"pb_hasil_gambar":modeMedia?"pb_hasil_media":"pb_pb_result";
 kartu.tabIndex=0;kartu.setAttribute("role","button");kartu.setAttribute("aria-label","Buka detail "+(item.nama||"hasil pencarian"));
 const angka=document.createElement("span");angka.className="pb_result_number";angka.textContent=nomor+".";
 const isi=document.createElement("div");
 const protokol=document.createElement("div");protokol.className="pb_result_protocol";
 const ikonPBP=document.createElement("span");ikonPBP.className="pbp_protokol_ikon";ikonPBP.textContent="PBP √";
 const labelHTTPS=document.createElement("span");labelHTTPS.className="pbp_https_label";labelHTTPS.textContent="HTTPS";
 const domain=document.createElement("span");domain.className="pb_result_domain";try{domain.textContent=new URL(item.url).hostname}catch{domain.textContent="Alamat tidak tersedia"}
 protokol.append(ikonPBP,labelHTTPS,domain);
 const judul=document.createElement("div");judul.className="pb_result_title";judul.textContent=item.nama||"Tanpa judul";
 const uraian=document.createElement("p");uraian.className="pb_result_description";uraian.textContent=item.deskripsi||"Repositori terdaftar pada indeks pusat sumber |√| PlanetBintang.";
 const meta=document.createElement("div");meta.className="pb_result_meta";meta.textContent=item.labelSumber?"Sumber: "+item.labelSumber+" · Wikimedia API":item.cabang?"Cabang: "+item.cabang+" · Indeks sistem PB":"Indeks sistem PB";
 if(modeGambar){
  const foto=document.createElement("img");foto.className="pb_kartu_foto";foto.loading="lazy";foto.alt=item.nama||"Gambar hasil pencarian";
  foto.src=item.gambar||item.url;foto.onerror=()=>{foto.hidden=true};
  const keterangan=document.createElement("div");keterangan.className="pb_keterangan_gambar";keterangan.textContent=item.nama||"Gambar";
  kartu.append(foto,keterangan);
 }else if(modeMedia){
  const blok=document.createElement("div");blok.className="pb_blok_media";
  const ikon=document.createElement("span");ikon.textContent=jenis==="film"?"FILM":"VIDEO";blok.append(ikon);
  if(item.gambar){const foto=document.createElement("img");foto.src=item.gambar;foto.alt="";foto.loading="lazy";blok.prepend(foto);}
  kartu.append(blok,isi);
  isi.append(judul,uraian,meta);
 }else{isi.append(judul,protokol,uraian,meta);kartu.append(angka,isi);}
 isi.style.cursor="pointer";isi.setAttribute("aria-label","Buka "+(item.nama||"hasil pencarian")+" di WebView");
 kartu.addEventListener("click",event=>{if(!event.target.closest("button"))bukaDetail(item)});
 kartu.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();bukaDetail(item)}});
 return kartu;
}
function gambarHasil(pesanKosong="Pencarian selesai. Hasil dari berbagai domain publik ditampilkan di bawah."){
 const q=input.value.trim();hasil.replaceChildren();
 if(!q){hasil.hidden=true;paginasi.hidden=true;ringkasan.textContent="Daftar hasil pencarian akan muncul setelah kata kunci diisi.";return}
 hasil.classList.toggle("pb_hasil_semua",jenis==="semua");
 hasil.hidden=false;paginasi.hidden=false;
 const total=tersaring.length,awal=(halaman-1)*ukuran,bagian=tersaring.slice(awal,awal+ukuran);
 if(!total){
  const vazio=document.createElement("div");vazio.className="pb_search_result";
  const b=document.createElement("b");b.textContent=pesanKosong;
  const p=document.createElement("p");p.textContent="Periksa ejaan kata kunci atau pilih kategori Semua, lalu tekan CARI √ untuk mencoba kembali.";
  vazio.append(b,p);hasil.append(vazio);
 }else bagian.forEach((item,i)=>hasil.append(buatHasil(item,awal+i+1)));
 ringkasan.textContent=total+" hasil sesuai kata kunci · "+(total?awal+1:0)+"–"+Math.min(awal+bagian.length,total)+" · "+(namaJenis[jenis]||"Semua");
 infoHalaman.textContent="Halaman "+halaman+" dari "+(total?totalHalaman():0)+" · "+total+" hasil";
 lompat.max=String(totalHalaman());lompat.value=String(halaman);
 sebelumnya.disabled=halaman<=1;berikutnya.disabled=halaman>=totalHalaman()||!total;
 perbaruiPenting();
}
async function cari(){
 const kata=input.value.trim(),kataCari=kata,q=teks(kataCari),permintaan=++nomorPermintaanWiki;
 simpanTabAktif();
 if(kata){areaPencarianAtas.append(form);areaPencarianAtas.hidden=false;bagianBeranda.hidden=true;menuHasil.hidden=false;panel.hidden=false;listView.hidden=false;detailView.hidden=true;bingkaiBungkus.hidden=true;bingkai.removeAttribute("src");alamatAktif="";riwayat=[];}
 else{bagianBeranda.insertBefore(form,ambil("pbSearchHint"));areaPencarianAtas.hidden=true;bagianBeranda.hidden=false;panel.hidden=true;menuHasil.hidden=true;bingkaiBungkus.hidden=true;listView.hidden=false;detailView.hidden=true;}

 const alamatLangsung=(()=>{try{const u=new URL(kataCari);return u.protocol==="https:"?{nama:u.hostname,url:u.href,deskripsi:"Alamat HTTPS yang dimasukkan langsung. Keamanan sertifikat diverifikasi oleh peramban saat koneksi.",kategori:"https",sumber:"alamat",labelSumber:"Alamat HTTPS langsung"}:null}catch{return null}})();
 const lokal=(window.PB_MESIN_PENCARIAN?window.PB_MESIN_PENCARIAN.cari(sumber,kataCari,jenis):sumber.filter(item=>teks([item.nama,item.deskripsi,item.kategori,item.repositori].join(" ")).includes(q))).filter(item=>typeof item.url==="string"&&item.url.startsWith("https://")&&cocok(item));
 if(alamatLangsung&&cocok(alamatLangsung))lokal.unshift(alamatLangsung);
 tersaring=lokal.slice();
 halaman=1;gambarHasil(kata.length>=2?"Sedang mencari lintas domain publik HTTPS, Wikipedia, Wikimedia, dan indeks PB...":"Tidak ada hasil untuk ditampilkan.");
 const aktif=tabData.find(x=>x.id===nomorTab);if(aktif){aktif.query=kata;aktif.title=q?"Cari: "+kata:"PB PENCARIAN √";gambarTab();}
 if(!kata){perbaruiPenting();return;}
 if(kata.length<2){ringkasan.textContent="Masukkan minimal dua karakter untuk mencari lintas domain publik.";return;}
 if(alamatLangsung){tersaring=lokal;halaman=1;gambarHasil();statusWeb.textContent="Alamat HTTPS langsung terdeteksi · PBP √ · "+alamatLangsung.url;return;}
 statusWeb.textContent="Mencari halaman publik lintas domain dan ekstensi melalui indeks web umum, serta sumber Wikimedia dan PB...";
 const endpoint=(dasar,parameter)=>{
  const api=new URL(dasar);
  Object.entries({...parameter,format:"json",origin:"*"}).forEach(([k,v])=>api.searchParams.set(k,String(v)));
  return fetch(api.href,{headers:{Accept:"application/json"}}).then(res=>{if(!res.ok)throw new Error("Layanan Wikimedia tidak merespons");return res.json()});
 };
 const tugas=[
  fetch("https://api.tavily.com/search",{
   method:"POST",
   headers:{"Content-Type":"application/json","X-Tavily-Access-Mode":"keyless"},
   body:JSON.stringify({query:kataCari,search_depth:"basic",topic:"general",max_results:20,include_answer:false,include_raw_content:false})
  }).then(res=>{if(!res.ok)throw new Error("Pencarian web umum tidak tersedia ("+res.status+")");return res.json()}),
  endpoint("https://id.wikipedia.org/w/api.php",{action:"query",list:"search",srsearch:kataCari,srlimit:20}),
  endpoint("https://commons.wikimedia.org/w/api.php",{action:"query",list:"search",srsearch:kataCari,srlimit:20,srnamespace:6}),
  endpoint("https://www.wikidata.org/w/api.php",{action:"wbsearchentities",search:kataCari,language:"id",uselang:"id",limit:20}),
  window.PB_MESIN_PENCARIAN?window.PB_MESIN_PENCARIAN.repositori(kataCari):Promise.resolve([])
 ];
 const hasilLayanan=await Promise.allSettled(tugas);
 if(permintaan!==nomorPermintaanWiki)return;
 const [jawabanWeb,jawabanWiki,jawabanCommons,jawabanData,jawabanRepositori]=hasilLayanan;
 const petakanHalaman=(jawaban,asal,domain,label)=>{
  if(jawaban.status!=="fulfilled")return [];
  return (jawaban.value?.query?.search||[]).map(item=>({
   nama:item.title,
   url:asal==="commons"?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(item.title):"https://"+domain+"/wiki/"+encodeURIComponent(item.title.replace(/ /g,"_")),
   gambar:asal==="commons"?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(item.title):"",
   deskripsi:String(item.snippet||"").replace(/<[^>]*>/g," ").replace(/&quot;/g,'"').replace(/&#039;/g,"'").replace(/&amp;/g,"&"),
   kategori:asal,sumber:asal,labelSumber:label
  }));
 };
 const webUmum=jawabanWeb.status==="fulfilled"?(jawabanWeb.value?.results||[]).map(item=>({
  nama:item.title||item.url,url:item.url,
  deskripsi:item.content||"Halaman ditemukan melalui indeks pencarian web umum.",
  kategori:"web",sumber:"tavily",labelSumber:"Pencarian Web Umum"
 })): [];
 const wiki=petakanHalaman(jawabanWiki,"wikipedia","id.wikipedia.org","Wikipedia Indonesia");
 const commons=petakanHalaman(jawabanCommons,"commons","commons.wikimedia.org","Wikimedia Commons");
 const wikidata=jawabanData.status==="fulfilled"?(jawabanData.value?.search||[]).map(item=>({
  nama:item.label||item.id,
  url:item.concepturi||("https://www.wikidata.org/wiki/"+encodeURIComponent(item.id)),
  deskripsi:item.description||("Data terstruktur Wikidata · "+item.id),
  kategori:"wikidata",sumber:"wikidata",labelSumber:"Wikidata"
 })): [];
 const repoPB=jawabanRepositori.status==="fulfilled"?jawabanRepositori.value:[];
 const gabungan=[...repoPB,...webUmum,...wiki,...commons,...wikidata,...lokal];
 const tersedia=hasilLayanan.some(x=>x.status==="fulfilled");
 const unik=new Map();
 gabungan.forEach(item=>{
  if(typeof item.url!=="string"||!item.url.startsWith("https://"))return;
  try{
   const alamatHasil=new URL(item.url);
   if(alamatHasil.protocol!=="https:")return;
   alamatHasil.hash="";
   const kunci=alamatHasil.href.replace(/\/$/,"");
   if(!unik.has(kunci))unik.set(kunci,item);
  }catch{}
 });
 tersaring=[...unik.values()].filter(cocok);
 halaman=1;
 gambarHasil(tersaring.length?"Tidak ditemukan dalam hasil pencarian.":"Belum ditemukan hasil HTTPS dari indeks web umum, Wikimedia, maupun indeks PB. Coba kata kunci lain.");
 statusWeb.textContent="Mesin PB √ · Repositori "+repoPB.length+" · Web umum "+webUmum.length+" · Wikipedia "+wiki.length+" · Commons "+commons.length+" · Wikidata "+wikidata.length+" · Indeks lokal "+lokal.length;
 if(jawabanWeb.status!=="fulfilled")statusWeb.textContent+=" · Indeks web umum sedang tidak tersedia; sumber lainnya tetap ditampilkan.";
 if(!tersedia&&lokal.length===0)statusWeb.textContent+=" Periksa koneksi internet lalu coba kembali.";

}
function bukaWeb(url,nama){
 try{const u=new URL(url);if(u.protocol!=="https:")throw new Error("Hanya alamat HTTPS yang diizinkan oleh sistem PBP √");
 alamatAktif=u.href;if(alamat)alamat.value=u.href;riwayat.push(u.href);bingkaiBungkus.hidden=false;bingkai.src=u.href;statusWeb.textContent="Memuat halaman: "+(nama||u.hostname);
 }catch(e){statusWeb.textContent="Alamat halaman tidak sah."}
}
function bukaDetail(item){if(typeof item.url!=="string"||!item.url.startsWith("https://")){statusWeb.textContent="PBP √ menolak alamat selain HTTPS.";return;}areaPencarianAtas.append(form);areaPencarianAtas.hidden=false;bagianBeranda.hidden=true;input.value=item.url;const tabAktif=tabData.find(x=>x.id===nomorTab);if(tabAktif){tabAktif.query=item.url;tabAktif.title=(new URL(item.url).hostname.replace("www.",""));gambarTab();}catatHistori(item);listView.hidden=true;detailView.hidden=false;ringkasan.textContent="Daftar hasil tetap ditampilkan · sumber aktif: "+(item.nama||"Tanpa judul");ambil("pbDetailTitle").textContent=item.nama||"Tanpa judul";ambil("pbDetailMeta").textContent=item.labelSumber?"Sumber: "+item.labelSumber+" · HTTPS":"Sumber: Indeks PlanetBintang · HTTPS"+(item.repositori?" · Repositori: "+item.repositori:"")+(item.cabang?" · Cabang: "+item.cabang:"");bukaWeb(item.url,item.nama);}
ambil("pbKembaliKeHasil").addEventListener("click",()=>{bingkai.removeAttribute("src");alamatAktif="";if(alamat)alamat.value="";riwayat=[];bingkaiBungkus.hidden=true;detailView.hidden=true;listView.hidden=false;statusWeb.textContent="WebView disembunyikan. Daftar hasil pencarian ditampilkan kembali.";});
function catatHistori(item){const url=item.url;if(!url)return;histori=histori.filter(x=>x.url!==url);histori.unshift({url,nama:new URL(url).hostname.replace("www.",""),judul:item.nama||url,waktu:new Date().toLocaleString("id-ID")});histori=histori.slice(0,100);}
function gambarHistori(){const p=ambil("pbHistoriPanel");if(!p)return;p.replaceChildren();if(!histori.length){const e=document.createElement("p");e.textContent="Belum ada situs yang dibuka.";p.append(e);return;}histori.forEach(item=>{const b=document.createElement("button");b.type="button";b.className="pb_histori_item";const n=document.createElement("b");n.textContent=item.nama;const u=document.createElement("span");u.textContent=item.url;const w=document.createElement("small");w.textContent=item.waktu;b.append(n,u,w);b.addEventListener("click",()=>{input.value=item.url;areaPencarianAtas.append(form);areaPencarianAtas.hidden=false;bagianBeranda.hidden=true;const t=tabData.find(x=>x.id===nomorTab);if(t){t.query=item.url;t.title=item.nama;gambarTab();}listView.hidden=true;detailView.hidden=false;ambil("pbDetailTitle").textContent=item.nama;bukaWeb(item.url,item.nama);p.closest(".pb_menu_turun").open=false;});p.append(b);});}
function simpanTabAktif(){
 const data=tabData.find(x=>x.id===nomorTab);
 if(!data)return;
 data.query=input.value.trim();
 data.kind=jenis;
 if(data.query){
  try{data.title=new URL(data.query).hostname.replace(/^www\\./,"")}catch{data.title=data.query.length>24?data.query.slice(0,24)+"…":data.query}
 }else data.title=data.id===1?"PB PENCARIAN √":"Tab baru √";
 data.url=alamatAktif||"";
}
function pulihkanTab(data){
 if(!data)return;
 nomorTab=data.id;
 jenis=data.kind||"semua";
 input.value=data.query||"";
 alamatAktif="";
 riwayat=[];
 bingkai.removeAttribute("src");
 bingkaiBungkus.hidden=true;
 detailView.hidden=true;
 listView.hidden=false;
 panel.hidden=Boolean(!input.value.trim());
 menuHasil.hidden=!input.value.trim();
 document.querySelectorAll("#pbSearchCategories button").forEach(t=>{
  const aktif=t.dataset.kind===jenis;
  t.classList.toggle("aktif",aktif);
  t.setAttribute("aria-pressed",String(aktif));
 });
 gambarTab();
 cari();
}
function gambarTab(){
 tabBar.replaceChildren();
 tabData.forEach(data=>{
  const tombol=document.createElement("button");
  tombol.type="button";
  tombol.className=data.id===nomorTab?"aktif":"";
  tombol.setAttribute("aria-current",data.id===nomorTab?"page":"false");
  tombol.setAttribute("aria-label","Buka tab "+(data.title||"tanpa judul"));
  const judul=document.createElement("span");
  judul.className="pb_tab_judul";
  judul.textContent=data.title||"Tab baru √";
  const tutup=document.createElement("span");
  tutup.className="pb_tab_tutup";
  tutup.textContent="×";
  tutup.title="Tutup tab";
  tutup.setAttribute("role","button");
  tutup.setAttribute("aria-label","Tutup tab "+(data.title||""));
  tombol.append(judul,tutup);
  tombol.addEventListener("click",event=>{
   if(event.target===tutup){
    event.stopPropagation();
    if(tabData.length===1){
     data.query="";data.kind="semua";data.title="PB PENCARIAN √";data.url="";
     pulihkanTab(data);
     return;
    }
    const indeks=tabData.findIndex(x=>x.id===data.id);
    const aktifDitutup=data.id===nomorTab;
    tabData.splice(indeks,1);
    if(aktifDitutup){
     const pengganti=tabData[Math.max(0,indeks-1)]||tabData[0];
     pulihkanTab(pengganti);
    }else gambarTab();
    return;
   }
   if(data.id!==nomorTab){simpanTabAktif();pulihkanTab(data);}
  });
  tabBar.append(tombol);
 });
}
function tabBaru(){
 simpanTabAktif();
 const idBaru=tabData.reduce((terbesar,data)=>Math.max(terbesar,Number(data.id)||0),0)+1;
 const dataBaru={id:idBaru,title:"Tab baru √",query:"",kind:"semua",url:""};
 tabData.push(dataBaru);
 pulihkanTab(dataBaru);
 input.focus({preventScroll:true});
}
function gabungSumberEksternal(daftar){
 const masukan=Array.isArray(daftar)?daftar:[];
 const amanBaru=masukan.map(item=>{
  if(!item||typeof item!=="object")return null;
  const url=String(item.url||item.tautan||"").trim();
  if(!/^https:\/\//i.test(url))return null;
  return {nama:String(item.nama||item.name||item.judul||url).slice(0,240),url,deskripsi:String(item.deskripsi||item.description||item.keterangan||"Data eksternal PB").slice(0,1200),kategori:String(item.kategori||item.category||"eksternal").slice(0,80),repositori:String(item.repositori||""),sumber:"eksternal",labelSumber:String(item.labelSumber||item.sumber_nama||"Data eksternal PB").slice(0,100)};
 }).filter(Boolean);
 const gabung=new Map();
 [...sumber,...amanBaru].forEach(item=>gabung.set(item.url,item));
 sumberEksternal=[...new Map([...sumberEksternal,...amanBaru].map(item=>[item.url,item])).values()];
 sumber=[...gabung.values()].filter(item=>item.sumber!=="eksternal").concat(sumberEksternal);
 status.textContent="Indeks √ · "+sumber.length+" judul · sumber eksternal "+amanBaru.length;
 if(input.value.trim())cari();
 return amanBaru.length;
}
window.PB_PENCARIAN_TAMBAH_SUMBER=gabungSumberEksternal;
document.addEventListener("pb:externaldata",event=>gabungSumberEksternal(event.detail?.items||[]));
function muatIndeks(data){
 const daftar=Array.isArray(data.repositori)?data.repositori:[];
 sumber=[...daftar.map(item=>({nama:item.nama,url:item.url,cabang:item.cabang,deskripsi:item.deskripsi||item.keterangan||"",kategori:item.kategori||"repositori",repositori:item.repositori||""})).filter(item=>item.nama&&item.url),...sumberEksternal];
 status.textContent="Indeks √ · "+sumber.length+" judul terdaftar";cari();
}

/* PAPAN KETIK LENGKAP PTL √ */
const tombolPTL=ambil("pbTombolPTL"),panelPTL=ambil("pbKeyboardPanel"),wadahTombolPTL=ambil("pbKeyboardKeys");
let modePTL="huruf",hurufBesarPTL=false;
const susunanPTL={
 huruf:["qwertyuiop","asdfghjkl","zxcvbnm"],
 angka:["1234567890","-/:;()@",".,?!'"],
 simbol:["~¬|•√π÷×¶∆","£¢€¥^°={}","©®™✓[]<>"],
 emoji:["😀 😃 😄 😁 😆 😊 🙂 🙏","❤️ 💙 💚 💛 ⭐ ✨ 🔥 🌍","🇮🇩 🌺 🌴 ☀️ 🌙 🎉 📚"]
};
let posisiKursorPTL=input.value.length;
function simpanPosisiPTL(){posisiKursorPTL=input.selectionStart??input.value.length;}
function fokusKolomPTL(){
 input.focus({preventScroll:true});
 const posisi=Math.min(posisiKursorPTL,input.value.length);
 input.setSelectionRange(posisi,posisi);
}
function sisipPTL(teksMasuk){
 const awal=input.selectionStart??posisiKursorPTL??input.value.length;
 const akhir=input.selectionEnd??awal;
 input.setRangeText(teksMasuk,awal,akhir,"end");
 posisiKursorPTL=awal+teksMasuk.length;
 input.dispatchEvent(new Event("input",{bubbles:true}));
 fokusKolomPTL();
}
function gambarPapanPTL(){
 wadahTombolPTL.replaceChildren();
 (susunanPTL[modePTL]||[]).forEach(baris=>{
  const wadah=document.createElement("div");wadah.className="pb_keyboard_row";
  (modePTL==="emoji"?baris.split(" "):Array.from(baris)).forEach(kata=>{
   const tombol=document.createElement("button");tombol.type="button";tombol.className="pb_keyboard_key";tombol.textContent=modePTL==="huruf"&&hurufBesarPTL?kata.toUpperCase():kata;
   tombol.setAttribute("aria-label","Masukkan "+kata);
   tombol.addEventListener("pointerdown",event=>event.preventDefault());
   tombol.addEventListener("click",()=>sisipPTL(modePTL==="huruf"&&hurufBesarPTL?kata.toUpperCase():kata));
   wadah.append(tombol);
  });
  wadahTombolPTL.append(wadah);
 });
 document.querySelectorAll("[data-ptl-mode]").forEach(t=>{
  const aktif=t.dataset.ptlMode===modePTL;t.classList.toggle("aktif",aktif);t.setAttribute("aria-pressed",String(aktif));
 });
}
function bukaPapanPTL(buka){
 panelPTL.hidden=!buka;tombolPTL.setAttribute("aria-expanded",String(buka));
 input.readOnly=false;
 panelPTL.setAttribute("aria-hidden",String(!buka));
 if(buka){gambarPapanPTL();}
}
tombolPTL.addEventListener("click",()=>bukaPapanPTL(panelPTL.hidden));
ambil("pbKeyboardClose").addEventListener("click",()=>bukaPapanPTL(false));
document.querySelectorAll("[data-ptl-mode]").forEach(t=>t.addEventListener("click",()=>{modePTL=t.dataset.ptlMode;gambarPapanPTL()}));
document.querySelectorAll("[data-ptl-action]").forEach(t=>t.addEventListener("click",()=>{
 const a=t.dataset.ptlAction;
 if(a==="shift"){hurufBesarPTL=!hurufBesarPTL;gambarPapanPTL();}
 if(a==="space")sisipPTL(" ");
 if(a==="clear"){input.value="";posisiKursorPTL=0;input.dispatchEvent(new Event("input",{bubbles:true}));fokusKolomPTL();}
 if(a==="backspace"){
  const awal=input.selectionStart??input.value.length,akhir=input.selectionEnd??awal;
  if(awal===akhir&&awal>0)input.setRangeText("",Math.max(0,awal-1),akhir,"end");
  else input.setRangeText("",awal,akhir,"end");
  posisiKursorPTL=input.selectionStart??Math.max(0,awal-1);
  input.dispatchEvent(new Event("input",{bubbles:true}));fokusKolomPTL();
 }
 if(a==="enter"){bukaPapanPTL(false);form.requestSubmit(ambil("pbTombolCari"));}
}));
/* Pengetikan fisik, papan ketik perangkat, dan tempel teks tetap didukung. */
["input","click","keyup","select"].forEach(jenisEvent=>input.addEventListener(jenisEvent,simpanPosisiPTL));

form.addEventListener("submit",event=>{event.preventDefault();simpanTabAktif();cari()});
input.addEventListener("input",()=>{if(input.value.trim()){areaPencarianAtas.append(form);areaPencarianAtas.hidden=false;bagianBeranda.hidden=true;}else{bagianBeranda.insertBefore(form,ambil("pbSearchHint"));areaPencarianAtas.hidden=true;bagianBeranda.hidden=false;menuHasil.hidden=true;panel.hidden=true;listView.hidden=false;detailView.hidden=true;bingkaiBungkus.hidden=true;}});
document.querySelectorAll("[data-kind]").forEach(tombol=>tombol.addEventListener("click",()=>{
 jenis=tombol.dataset.kind;
 document.querySelectorAll("#pbSearchCategories button").forEach(x=>{const aktif=x===tombol;x.classList.toggle("aktif",aktif);x.setAttribute("aria-pressed",String(aktif))});
 cari();
}));
batas.addEventListener("change",()=>{ukuran=Number(batas.value)||20;halaman=1;gambarHasil()});
sebelumnya.addEventListener("click",()=>{halaman=Math.max(1,halaman-1);gambarHasil()});
berikutnya.addEventListener("click",()=>{halaman=Math.min(totalHalaman(),halaman+1);gambarHasil()});
ambil("pbPageGo").addEventListener("click",()=>{halaman=Math.min(totalHalaman(),Math.max(1,Number(lompat.value)||1));gambarHasil()});

ambil("pbWebViewKembali").addEventListener("click",()=>{if(riwayat.length>1){riwayat.pop();alamatAktif=riwayat[riwayat.length-1];if(alamat)alamat.value=alamatAktif;bingkai.src=alamatAktif;statusWeb.textContent="Kembali ke halaman sebelumnya."}else statusWeb.textContent="Belum ada riwayat halaman."});
ambil("pbWebViewMuat").addEventListener("click",()=>{if(alamatAktif)bingkai.src=alamatAktif});

bingkai.addEventListener("load",()=>{if(alamatAktif)statusWeb.textContent="WebView memuat halaman. Situs dapat membatasi bingkai."});
ambil("pbTabBaru").addEventListener("click",tabBaru);ambil("pbTabBaruMenu").addEventListener("click",()=>{tabBaru();const menu=ambil("pbTabBaruMenu").closest("details");if(menu)menu.open=false;});
ambil("pbHistoriTombol").addEventListener("click",()=>{const p=ambil("pbHistoriPanel");p.hidden=!p.hidden;if(!p.hidden)gambarHistori();});
ambil("pbSegarkan").addEventListener("click",()=>location.reload());
ambil("pbUnduh").addEventListener("click",()=>{
 const isi="PB PENCARIAN √\n"+document.title+"\n"+location.href+"\n";
 const blob=new Blob([isi],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="PB_PENCARIAN_RINGKASAN.txt";a.click();URL.revokeObjectURL(url);
});
ambil("pbTampilanPonsel").addEventListener("click",()=>{shell.classList.remove("pb_mode_desktop");shell.classList.add("pb_mode_mobile");});
ambil("pbTampilanDesktop").addEventListener("click",()=>{shell.classList.remove("pb_mode_mobile");shell.classList.add("pb_mode_desktop");menuHasil.hidden=!input.value.trim()});
ambil("pbLocationButton").addEventListener("click",()=>{
 const area=ambil("pbLocationInfo");if(!navigator.geolocation){area.textContent="Perangkat tidak menyediakan layanan lokasi.";return}
 area.textContent="Menunggu izin lokasi perangkat...";
 navigator.geolocation.getCurrentPosition(pos=>{area.textContent="Lokasi terdeteksi: "+pos.coords.latitude.toFixed(4)+", "+pos.coords.longitude.toFixed(4)},()=>{area.textContent="Izin lokasi tidak diberikan atau lokasi tidak tersedia."},{timeout:8000});
});
fetch("PB_PUSATSUMBER.json").then(res=>{if(!res.ok)throw new Error("Indeks tidak tersedia");return res.json()}).then(muatIndeks).catch(()=>{status.textContent="Indeks √ · gagal dimuat";ringkasan.textContent="Tidak dapat membaca PB_PUSATSUMBER.json."});
gambarTab();gambarHasil();menuHasil.hidden=true;detailView.hidden=true;listView.hidden=false;
const kueriAwal=new URLSearchParams(location.search).get("q");if(kueriAwal){input.value=kueriAwal;cari();}
document.addEventListener("keydown",event=>{if(event.key==="/"&&document.activeElement!==input){event.preventDefault();input.focus()}});
})();