(()=>{"use strict";
const daftar=window.PB_PETA_MENU||[],q=new URLSearchParams(location.search),menu=q.get("menu")||"Beranda",fitur=q.get("fitur")||"Ringkasan aktivitas";
const $=s=>document.querySelector(s),aman=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const grup=daftar.find(x=>x[1].toLocaleLowerCase("id")===menu.toLocaleLowerCase("id"))||daftar[0],slug=grup[0],nama=grup[1],fiturAktif=grup[3].includes(fitur)?fitur:grup[3][0];
const idFitur=fiturAktif.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
const berkasPengendali="./pengendali_menu/"+slug+".js",alamatGitHub="https://github.com/planetbintang/planetbintang.com";
$("#namaMenuKepala").textContent=nama;$("#jejakMenu").textContent=nama;$("#jejakFitur").textContent=fiturAktif;$("#judulFitur").textContent=fiturAktif;$("#kelompokLabel").textContent=nama.toLocaleUpperCase("id")+" · RUANG KERJA";$("#uraianFitur").textContent=grup[2];
$("#judulPanel").textContent=fiturAktif;$("#uraianPanel").textContent="Ruang kerja khusus "+fiturAktif.toLocaleLowerCase("id")+". Informasi berkas pengendali, alamat sistem, sumber data, dan tindakan ditentukan oleh definisi menu.";
const nav=$("#daftarMenu");daftar.forEach(m=>{const a=document.createElement("a");a.href="./sistem.html?menu="+encodeURIComponent(m[1])+"&fitur="+encodeURIComponent(m[3][0]);a.textContent=m[1]+" · "+m[3].length;a.className=m[0]===slug?"aktif":"";nav.append(a);});
const subnav=$("#submenuSistem");grup[3].forEach(n=>{const a=document.createElement("a");a.href="./sistem.html?menu="+encodeURIComponent(nama)+"&fitur="+encodeURIComponent(n);a.textContent=n;a.className=n===fiturAktif?"aktif":"";subnav.append(a);});
$("#cariMenu").addEventListener("input",e=>{const t=e.target.value.toLocaleLowerCase("id");nav.querySelectorAll("a").forEach(a=>a.hidden=!a.textContent.toLocaleLowerCase("id").includes(t));subnav.querySelectorAll("a").forEach(a=>a.hidden=!a.textContent.toLocaleLowerCase("id").includes(t));});
let dataTerakhir=null;
let tabAktif="ringkasan";
function judulData(){return $("#judulData");}
function nilaiTeks(v){if(v===null||v===undefined)return "";if(typeof v==="string"||typeof v==="number"||typeof v==="boolean")return String(v);return "";}
function urlItem(x){return x.html_url||x.url||x.repository?.html_url||x.owner?.html_url||"";}
function tampilkanRincianObjek(x){
 const area=$("#rincianTerpilih"),judul=$("#judulRincianTerpilih"),uraian=$("#uraianRincianTerpilih"),atribut=$("#atributRincianTerpilih"),isi=$("#isiBerkasTerpilih");
 area.hidden=false;judul.textContent=judulItem(x);uraian.textContent=uraianItem(x);atribut.replaceChildren();isi.hidden=true;isi.textContent="";
 const pasangan=[["Jenis",x.type|| (x.pull_request?"Permintaan tarik":x.number?"Masalah":"Objek")],["Nomor",x.number],["Status",x.state],["Cabang sumber",x.head?.ref],["Cabang tujuan",x.base?.ref],["Penulis",x.user?.login||x.owner?.login],["Dibuat",x.created_at],["Diperbarui",x.updated_at],["Ukuran",Number.isFinite(x.size)?x.size+" byte":""],["Bahasa",x.language],["Lisensi",x.license?.name],["Bintang",x.stargazers_count],["Fork",x.forks_count],["Alamat berkas",x.path],["SHA",x.sha],["Label",Array.isArray(x.labels)?x.labels.map(v=>v.name).join(", "):""]];
 pasangan.filter(v=>v[1]!==undefined&&v[1]!==null&&v[1]!=="").forEach(([k,v])=>atribut.append(elemen("dt",k),elemen("dd",String(v))));
 const badan=x.body||x.commit?.message||x.message;
 if(badan){atribut.append(elemen("dt","Uraian lengkap"),elemen("dd",String(badan).slice(0,12000)));}
 const tautan=x.html_url||x.repository?.html_url;
 if(tautan){const d=elemen("div",undefined,"detail_tindakan"),a=elemen("a","Buka objek di GitHub");a.href=tautan;a.target="_blank";a.rel="noopener noreferrer";d.append(a);area.append(d);}
 const diskusi=elemen("section",undefined,"diskusi_objek");diskusi.id="diskusiObjek";diskusi.hidden=true;area.append(diskusi);
 const pulsasi=elemen("div",undefined,"detail_tindakan");
 if(x.comments_url){const b=elemen("button","Muat komentar","tombol_rincian");b.type="button";b.addEventListener("click",()=>muatDiskusiObjek(x.comments_url,"Komentar"));pulsasi.append(b);}
 if(x.review_comments_url){const b=elemen("button","Muat tinjauan kode","tombol_rincian sekunder");b.type="button";b.addEventListener("click",()=>muatDiskusiObjek(x.review_comments_url,"Tinjauan kode"));pulsasi.append(b);}
 if(pulsasi.childNodes.length)area.append(pulsasi);
 area.scrollIntoView({behavior:"smooth",block:"nearest"});
}

async function muatDiskusiObjek(url,label){
 if(!/^https:\/\/api\.github\.com\//.test(url||""))return;
 const area=$("#diskusiObjek");area.hidden=false;area.replaceChildren(elemen("strong","Memuat "+label+"…"));
 try{const r=await fetch(url,{headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}}),b=await r.json();if(!r.ok)throw Error("HTTP "+r.status+" · "+(b.message||"Data diskusi tidak tersedia"));area.replaceChildren(elemen("strong",label+" · "+(Array.isArray(b)?b.length:0)));
 if(!Array.isArray(b)||!b.length){area.append(elemen("p","Belum ada "+label.toLocaleLowerCase("id")+" yang dapat ditampilkan."));return;}
 b.slice(0,100).forEach(v=>{const item=elemen("article",undefined,"komentar_objek"),kepala=elemen("strong",(v.user?.login||"Pengguna GitHub")+" · "+(v.created_at?new Date(v.created_at).toLocaleString("id-ID"):"")),isi=elemen("p",v.body||v.state||"Tidak ada isi teks.");item.append(kepala,isi);if(v.html_url){const a=elemen("a","Buka diskusi");a.href=v.html_url;a.target="_blank";a.rel="noopener noreferrer";item.append(a);}area.append(item);});
 }catch(e){area.replaceChildren(elemen("p",label+" gagal dimuat: "+e.message));}
}
async function bukaRincianObjek(x){
 const sumber=x.url;
 if(sumber&&/^https:\/\/api\.github\.com\//.test(sumber)){
  $("#hasil").textContent="Mengambil rincian objek dari GitHub…";
  try{const r=await fetch(sumber,{headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});const b=await r.json();if(!r.ok)throw Error("HTTP "+r.status+" · "+(b.message||"Rincian tidak tersedia"));tampilkanRincianObjek(b);$("#hasil").textContent="Rincian objek berhasil dimuat.";}
  catch(e){tampilkanRincianObjek(x);$("#hasil").textContent="Rincian dasar ditampilkan; rincian lengkap gagal dimuat: "+e.message;}
 }else tampilkanRincianObjek(x);
}
async function pratinjauBerkas(x){
 const sumber=x.download_url;
 if(!sumber||!/^https:\/\/raw\.githubusercontent\.com\//.test(sumber)){$("#hasil").textContent="Sumber isi berkas tidak tersedia atau bukan sumber GitHub tepercaya.";return;}
 const area=$("#rincianTerpilih"),isi=$("#isiBerkasTerpilih");area.hidden=false;$("#judulRincianTerpilih").textContent="Isi berkas · "+(x.path||x.name);$("#uraianRincianTerpilih").textContent="Pratinjau baca saja dari cabang io. Tidak ada perubahan pada berkas sumber.";$("#atributRincianTerpilih").replaceChildren();isi.hidden=false;isi.textContent="Memuat isi berkas…";
 try{const r=await fetch(sumber);if(!r.ok)throw Error("HTTP "+r.status);const t=await r.text();isi.textContent=t.slice(0,120000);if(t.length>120000)isi.textContent+="\n\n[Pratinjau dibatasi hingga 120.000 karakter.]";$("#hasil").textContent="Pratinjau berkas berhasil dimuat.";}
 catch(e){isi.textContent="Isi berkas tidak dapat dibaca: "+e.message;$("#hasil").textContent=isi.textContent;}
 area.scrollIntoView({behavior:"smooth",block:"nearest"});
}

function judulItem(x){return x.name||x.full_name||x.title||x.login||x.path||x.commit?.message?.split("\n")[0]||x.sha||x.id||"Item GitHub";}
function uraianItem(x){return x.description||x.message||x.commit?.author?.name&&("Commit oleh "+x.commit.author.name)||x.state||x.status||x.type||x.language||x.updated_at||x.created_at||"Data tersedia pada sumber GitHub."; }
function rincikanAtribut(obj,dl,awalan="",kedalaman=0){if(!obj||typeof obj!=="object"||kedalaman>2)return;Object.entries(obj).slice(0,45).forEach(([k,v])=>{const nama=awalan?awalan+"."+k:k;if(v===null||v===undefined)return;if(Array.isArray(v)){dl.append(elemen("dt",nama),elemen("dd",v.map(x=>typeof x==="object"?(x?.name||x?.login||x?.ref||"objek"):String(x)).join(", ").slice(0,500)));}else if(typeof v==="object"){if(k==="owner"||k==="user"||k==="head"||k==="base"||k==="commit"||kedalaman<1)rincikanAtribut(v,dl,nama,kedalaman+1);}else dl.append(elemen("dt",nama),elemen("dd",String(v).slice(0,500)));});}
function renderData(value){
 dataTerakhir=value;const box=$("#daftarData"),sum=$("#ringkasanData");box.replaceChildren();sum.replaceChildren();isiDirektoriAktif=slug==="kode"&&menuPenjelajah.includes(fiturAktif)&&modeData==="data";const areaPenjelajah=$("#penjelajahBerkas");if(areaPenjelajah){areaPenjelajah.hidden=!isiDirektoriAktif;if(isiDirektoriAktif)gambarJejakDirektori();}
 const rows=Array.isArray(value)?value:(value&&Array.isArray(value.items)?value.items:value&&Array.isArray(value.workflow_runs)?value.workflow_runs:value&&Array.isArray(value.artifacts)?value.artifacts:value&&Array.isArray(value.teams)?value.teams:null);
 const total=rows?rows.length:1;
 if(isiDirektoriAktif&&rows){const jumlahFolder=rows.filter(x=>x.type==="dir").length,jumlahBerkas=rows.filter(x=>x.type==="file").length;$("#statusPenjelajah").textContent="Cabang io · "+(jalurDirektori.length?"/"+jalurDirektori.join("/"):"/")+" · "+jumlahFolder+" folder · "+jumlahBerkas+" berkas";}
 sum.append(elemen("span","Jenis: "+(rows?"Daftar":"Objek")),elemen("span","Hasil: "+total),elemen("span","Menu: "+fiturAktif),elemen("span","Sumber: GitHub API"));
 if(!rows){const card=elemen("article",undefined,"item_data"),left=elemen("div");card.append(left);left.append(elemen("strong",judulItem(value||{})),elemen("p",uraianItem(value||{})));const rincian=elemen("details",undefined,"rincian_data"),ringkas=elemen("summary","Lihat atribut terperinci"),daftarAtribut=elemen("dl");rincikanAtribut(value||{},daftarAtribut);rincian.append(ringkas,daftarAtribut);left.append(rincian);const link=urlItem(value||{});if(link){const a=elemen("a","Buka sumber");a.href=link;a.target="_blank";a.rel="noopener noreferrer";card.append(a);}box.append(card);return;}
 if(!rows.length){box.append(elemen("div","GitHub mengembalikan daftar kosong untuk sumber ini.","data_kosong"));return;}
 rows.forEach((x,i)=>{const card=elemen("article",undefined,"item_data"),left=elemen("div");left.append(elemen("strong",(i+1)+". "+judulItem(x)),elemen("p",uraianItem(x)));const meta=[x.state&&"Status: "+x.state,x.language&&"Bahasa: "+x.language,x.default_branch&&"Cabang: "+x.default_branch,x.updated_at&&"Diperbarui: "+new Date(x.updated_at).toLocaleString("id-ID"),(x.created_at||x.commit?.author?.date)&&"Tanggal: "+new Date(x.created_at||x.commit.author.date).toLocaleString("id-ID")].filter(Boolean).join(" · ");if(meta)left.append(elemen("p",meta));const attrs=elemen("details",undefined,"rincian_data"),summary=elemen("summary","Atribut dan metadata"),dl=elemen("dl");rincikanAtribut(x||{},dl);attrs.append(summary,dl);left.append(attrs);card.append(left);const link=urlItem(x);if(link){const a=elemen("a","Buka sumber");a.href=link;a.target="_blank";a.rel="noopener noreferrer";card.append(a);}if(x.type==="dir"&&isiDirektoriAktif){const masuk=elemen("button","Buka folder","tombol_rincian");masuk.type="button";masuk.addEventListener("click",()=>bukaDirektori([...jalurDirektori,x.name]));card.append(masuk);}const detail=elemen("button","Rincian objek","tombol_rincian");detail.type="button";detail.addEventListener("click",()=>bukaRincianObjek(x));card.append(detail);if(x.type==="file"&&x.download_url){const lihat=elemen("button","Pratinjau isi","tombol_rincian sekunder");lihat.type="button";lihat.addEventListener("click",()=>pratinjauBerkas(x));card.append(lihat);}box.append(card);});
 filterData();
}
function filterData(){const q=$("#saringData").value.toLocaleLowerCase("id");let tampil=0;$("#daftarData").querySelectorAll(".item_data").forEach(x=>{x.hidden=!x.textContent.toLocaleLowerCase("id").includes(q);if(!x.hidden)tampil++;});$("#ringkasanData").dataset.tampil=String(tampil);}
function tampilTab(tab){
 tabAktif=tab;$("#tabSistem").querySelectorAll("button").forEach(x=>x.classList.toggle("aktif",x.dataset.tab===tab));
 const titles={ringkasan:fiturAktif,data:"Data "+fiturAktif,aktivitas:"Aktivitas "+fiturAktif,pengaturan:"Pengaturan "+fiturAktif,dokumentasi:"Dokumentasi "+fiturAktif};
 $("#judulPanel").textContent=titles[tab]||fiturAktif;
 const texts={ringkasan:definisi?.fitur?.find(x=>x.nama===fiturAktif)?.tujuan||"",data:"Data yang diambil dari sumber GitHub sesuai pemetaan submenu.",aktivitas:"Riwayat aktivitas terkait submenu. Hasil ditampilkan setelah sumber data diperiksa.",pengaturan:"Identitas pengaturan, berkas pengendali, dan batas izin akses.",dokumentasi:"Dokumentasi fungsi, alamat internal, endpoint, serta tata cara penggunaan submenu."};
 $("#uraianPanel").textContent=texts[tab]||"";
 if(tab==="data")ambilData("data");if(tab==="aktivitas")ambilData("aktivitas");
 if(tab==="pengaturan")$("#detailMenu").scrollIntoView({behavior:"smooth",block:"nearest"});
 if(tab==="dokumentasi")$("#rincian").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function elemen(tag,teks,kelas){const e=document.createElement(tag);if(teks!==undefined)e.textContent=teks;if(kelas)e.className=kelas;return e;}
function buka(url){window.open(url,"_blank","noopener,noreferrer");}
function tampilkan(def){if(!def){$("#detailMenu").textContent="Definisi menu belum tersedia.";return;}
$("#uraianPanel").textContent=def.tujuan;const panel=$("#detailMenu");panel.replaceChildren();
const baris=(label,value,wide)=>{const box=elemen("div",undefined,wide?"detail_lebar":"");box.append(elemen("small",label),elemen("strong",value));panel.append(box);};
baris("NAMA BERKAS PENGENDALI", "√PB/re_/pengendali_menu/"+slug+".js");
baris("KUNCI FUNGSI",def.id);
baris("ALAMAT SISTEM",def.alamat,true);
const endpoint=elemen("div",undefined,"detail_lebar");endpoint.append(elemen("small","SUMBER DATA / API"),elemen("code","GET https://api.github.com"+def.endpoint));panel.append(endpoint);
const tujuan=elemen("div",undefined,"detail_lebar");tujuan.append(elemen("small","FUNGSI DAN BATAS AKSES"),elemen("div",def.apiNote+" "+def.tujuan,"detail_tujuan"));panel.append(tujuan);const operasi=elemen("div",undefined,"detail_lebar");operasi.append(elemen("small","OPERASI SUBMENU"),elemen("div",def.operasi||"Baca data dan buka halaman pengelolaan resmi.","detail_tujuan"));panel.append(operasi);
baris("METODE AKSES",def.metode||"GET");baris("JENIS SUMBER",def.urlKind||"api");baris("CABANG SASARAN","io");baris("STATUS OTORISASI","Baca data publik; perubahan memerlukan autentikasi dan izin pemilik.",true);baris("KETERANGAN OPERASI",def.operasi||"Baca data dan buka halaman pengelolaan resmi.",true);const actions=elemen("div",undefined,"detail_tindakan detail_lebar");
const baca=elemen("button","Baca data GitHub");baca.addEventListener("click",ambilData);actions.append(baca);
const bukaRepo=elemen("button","Buka halaman GitHub","sekunder");bukaRepo.addEventListener("click",()=>buka(alamatGitHub+"/tree/io/√PB/re_/pengendali_menu"));actions.append(bukaRepo);
const bukaKode=elemen("button","Buka kode pengendali","sekunder");bukaKode.addEventListener("click",()=>buka(alamatGitHub+"/blob/io/√PB/re_/pengendali_menu/"+slug+".js"));actions.append(bukaKode);
const salin=elemen("button","Salin alamat PB","sekunder");salin.addEventListener("click",()=>navigator.clipboard?.writeText(def.alamat).then(()=>$("#hasil").textContent="Alamat "+def.alamat+" disalin.").catch(()=>$("#hasil").textContent="Peramban tidak mengizinkan penyalinan."));actions.append(salin);panel.append(actions);
$("#judulData").textContent="Data · "+fiturAktif;$("#dataLangsung").textContent="Tekan “Baca data GitHub” untuk mengambil data sesuai fungsi submenu.";
}
let definisi=null;
function muatPengendali(){return new Promise((resolve,reject)=>{if(window.PB_DEFINISI_MENU?.[slug])return resolve(window.PB_DEFINISI_MENU[slug]);const script=document.createElement("script");script.src=berkasPengendali;script.onload=()=>window.PB_DEFINISI_MENU?.[slug]?resolve(window.PB_DEFINISI_MENU[slug]):reject(Error("Definisi menu tidak ditemukan."));script.onerror=()=>reject(Error("Berkas pengendali tidak dapat dimuat: "+berkasPengendali));document.head.append(script);});}
function isiRincian(){const d=definisi?.fitur?.find(x=>x.nama===fiturAktif);if(!d)return;$("#rincian").innerHTML="<dt>Kelompok menu</dt><dd>"+aman(nama)+"</dd><dt>Submenu aktif</dt><dd>"+aman(fiturAktif)+"</dd><dt>Berkas pengendali</dt><dd>"+aman("pengendali_menu/"+slug+".js")+"</dd><dt>ID fungsi</dt><dd>"+aman(d.id)+"</dd><dt>Alamat sistem</dt><dd>"+aman(d.alamat)+"</dd><dt>Cabang</dt><dd>io</dd>";tampilkan(d);}
const key="pb_ruang_"+slug+"_"+idFitur;try{$("#catatan").value=localStorage.getItem(key)||""}catch{}
function simpan(){try{localStorage.setItem(key,$("#catatan").value);$("#hasil").textContent="Catatan "+fiturAktif+" disimpan pada perangkat ini."}catch(e){$("#hasil").textContent="Penyimpanan lokal tidak tersedia."}}
function salinAlamat(){const a="pb://"+slug+"/"+idFitur;navigator.clipboard?.writeText(a).then(()=>$("#hasil").textContent="Alamat "+a+" disalin.").catch(()=>$("#hasil").textContent="Penyalinan tidak diizinkan.");}
let nomorPermintaan=0,halamanData=1,adaHalamanBerikut=false,modeData="data";
let jalurDirektori=[],isiDirektoriAktif=false;
const menuPenjelajah=["Daftar berkas","Daftar folder","Riwayat direktori"];
function amanSegmenJalur(nilai){return String(nilai||"").split("/").filter(Boolean).every(x=>x!=="."&&x!==".."&&!/[\\\\]/.test(x));}
function gambarJejakDirektori(){
 const wadah=$("#jejakBerkas"),status=$("#statusPenjelajah"),naik=$("#naikDirektori");
 if(!wadah)return;wadah.replaceChildren();const akar=elemen("button","Akar repositori","jejak_folder");akar.type="button";akar.addEventListener("click",()=>bukaDirektori([]));wadah.append(akar);
 let gabung=[];jalurDirektori.forEach((segmen,i)=>{gabung.push(segmen);wadah.append(elemen("span","/"));const tujuan=[...gabung],t=elemen("button",segmen,"jejak_folder");t.type="button";t.addEventListener("click",()=>bukaDirektori(tujuan));wadah.append(t);});
 $("#jalurBerkas").textContent=jalurDirektori.length?"/"+jalurDirektori.join("/"):"Akar repositori";
 status.textContent="Cabang io · "+(jalurDirektori.length?jalurDirektori.join("/"):"/");
 naik.disabled=jalurDirektori.length===0;
}
function bukaDirektori(segmen){
 if(!amanSegmenJalur(segmen.join("/"))){$("#hasil").textContent="Jalur direktori tidak sah.";return;}
 jalurDirektori=[...segmen];gambarJejakDirektori();ambilData("data",1);
}

function perbaruiNavigasiHalaman(){const status=$("#statusHalaman");if(status)status.textContent="Halaman "+halamanData;const sebelumnya=$("#halamanSebelumnya"),berikutnya=$("#halamanBerikutnya");if(sebelumnya)sebelumnya.disabled=halamanData<=1;if(berikutnya)berikutnya.disabled=!adaHalamanBerikut;}
async function ambilData(mode="data",halaman=1){
 if(!definisi)return;const d=definisi.fitur.find(x=>x.nama===fiturAktif);if(!d)return;
 modeData=mode;halamanData=Math.max(1,halaman);const nomor=++nomorPermintaan,penjelajah=slug==="kode"&&menuPenjelajah.includes(fiturAktif),dasarPenjelajah="/repos/planetbintang/planetbintang.com/contents"+(jalurDirektori.length?"/"+jalurDirektori.map(encodeURIComponent).join("/"):"")+"?ref=io",endpoint=mode==="aktivitas"?"/repos/planetbintang/planetbintang.com/commits?sha=io&per_page=30":penjelajah?dasarPenjelajah:d.endpoint,urlObj=new URL("https://api.github.com"+endpoint);urlObj.searchParams.set("page",String(halamanData));urlObj.searchParams.set("per_page",mode==="aktivitas"?"30":(urlObj.searchParams.get("per_page")||"50"));const url=urlObj.toString();perbaruiNavigasiHalaman();
 $("#dataLangsung").textContent="Mengambil "+(mode==="aktivitas"?"aktivitas repositori":"data submenu")+"…";$("#daftarData").textContent="Menghubungi GitHub API…";$("#hasil").textContent="Permintaan sedang diproses.";
 try{const r=await fetch(url,{headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});const body=await r.json();if(nomor!==nomorPermintaan)return;if(!r.ok)throw Error("HTTP "+r.status+" · "+(body.message||"GitHub API mengembalikan kesalahan"));const tautan=r.headers.get("link")||"";adaHalamanBerikut=/rel="next"/.test(tautan);perbaruiNavigasiHalaman();$("#dataLangsung").textContent=JSON.stringify(body,null,2);renderData(body);const batas=r.headers.get("x-ratelimit-remaining"),reset=r.headers.get("x-ratelimit-reset"),info=["HTTP "+r.status,"Sisa kuota API: "+(batas===null?"tidak diketahui":batas)];if(reset&&batas==="0")info.push("Reset: "+new Date(Number(reset)*1000).toLocaleString("id-ID"));$("#hasil").textContent=(mode==="aktivitas"?"Aktivitas repositori berhasil dibaca. ":"Data submenu berhasil dibaca. ")+info.join(" · ");$("#judulData").textContent=mode==="aktivitas"?"Aktivitas repositori":"Data · "+fiturAktif;$("#ringkasanData").append(elemen("span","Diperiksa: "+new Date().toLocaleString("id-ID")));}
 catch(e){if(nomor!==nomorPermintaan)return;adaHalamanBerikut=false;perbaruiNavigasiHalaman();$("#dataLangsung").textContent=e.message;$("#daftarData").textContent="Data tidak tersedia: "+e.message;$("#hasil").textContent="Periksa izin akses, ketersediaan endpoint, koneksi, dan batas permintaan GitHub API.";}
}
$("#muatUlang").addEventListener("click",()=>ambilData(tabAktif==="aktivitas"?"aktivitas":"data",halamanData));$("#naikDirektori").addEventListener("click",()=>{if(jalurDirektori.length)bukaDirektori(jalurDirektori.slice(0,-1));});$("#ambilData").addEventListener("click",()=>ambilData("data",1));$("#halamanSebelumnya").addEventListener("click",()=>{if(halamanData>1)ambilData(modeData,halamanData-1)});$("#halamanBerikutnya").addEventListener("click",()=>{if(adaHalamanBerikut)ambilData(modeData,halamanData+1)});$("#salinAlamat").addEventListener("click",salinAlamat);$("#simpanCatatan").addEventListener("click",simpan);$("#hapusCatatan").addEventListener("click",()=>{try{localStorage.removeItem(key);$("#catatan").value="";$("#hasil").textContent="Catatan lokal dihapus."}catch(e){$("#hasil").textContent="Catatan tidak dapat dihapus."}});$("#unduhCatatan").addEventListener("click",()=>{const u=URL.createObjectURL(new Blob([$("#catatan").value],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=slug+"_"+idFitur+".txt";a.click();URL.revokeObjectURL(u);});
$("#tabSistem").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)tampilTab(b.dataset.tab);});$("#saringData").addEventListener("input",filterData);$("#tutupRincianTerpilih").addEventListener("click",()=>{$("#rincianTerpilih").hidden=true;});$("#bukaSumber").addEventListener("click",()=>{const d=definisi?.fitur?.find(x=>x.nama===fiturAktif);if(d)buka("https://api.github.com"+d.endpoint);});
const metrik=$("#metrik");[[String(daftar.length),"Kelompok menu"],[String(daftar.reduce((n,m)=>n+m[3].length,0)),"Submenu terpetakan"],["io","Cabang kerja"]].forEach(([v,l])=>{const e=elemen("div",undefined,"angka");e.append(elemen("strong",v),elemen("small",l));metrik.append(e);});
muatPengendali().then(d=>{definisi=d;isiRincian();$("#hasil").textContent="Pengendali "+slug+".js berhasil dimuat. Definisi "+d.fitur.length+" submenu tersedia.";}).catch(e=>{$("#detailMenu").textContent=e.message;$("#hasil").textContent=e.message;});

/* Ruang aktivitas lokal, kendali tab, dan catatan audit perangkat */
const panelAktivitas=elemen("article",undefined,"panel lebar panel_riwayat");
panelAktivitas.id="panelRiwayat";
const kepalaAktivitas=elemen("div",undefined,"panel_kepala");
const judulAktivitas=elemen("div");judulAktivitas.append(elemen("small","CATATAN PERANGKAT"),elemen("h2","Riwayat tindakan ruang kerja"));
const aksiAktivitas=elemen("div",undefined,"tindakan");
const eksporAktivitas=elemen("button","Unduh riwayat","biru kecil");eksporAktivitas.type="button";
const bersihkanAktivitas=elemen("button","Bersihkan riwayat","putih kecil");bersihkanAktivitas.type="button";
aksiAktivitas.append(eksporAktivitas,bersihkanAktivitas);kepalaAktivitas.append(judulAktivitas,aksiAktivitas);
const keteranganAktivitas=elemen("p","Riwayat ini disimpan pada penyimpanan lokal peramban perangkat ini. Riwayat tidak dikirim ke server.");
const saringAktivitas=elemen("input");saringAktivitas.type="search";saringAktivitas.placeholder="Cari tindakan, waktu, atau submenu";saringAktivitas.setAttribute("aria-label","Cari riwayat tindakan");
const daftarAktivitas=elemen("div",undefined,"daftar_riwayat");daftarAktivitas.setAttribute("aria-live","polite");
panelAktivitas.append(kepalaAktivitas,keteranganAktivitas,saringAktivitas,daftarAktivitas);
$("#isiSistem").append(panelAktivitas);
const kunciRiwayat="pb_riwayat_ruang_"+slug;
function bacaRiwayat(){try{const nilai=JSON.parse(localStorage.getItem(kunciRiwayat)||"[]");return Array.isArray(nilai)?nilai:[]}catch{return[]}}
function simpanRiwayat(baris){try{const semua=bacaRiwayat();semua.unshift({waktu:new Date().toISOString(),menu:nama,fitur:fiturAktif,tindakan:String(baris).slice(0,180)});localStorage.setItem(kunciRiwayat,JSON.stringify(semua.slice(0,250)));gambarRiwayat();}catch{$("#hasil").textContent="Penyimpanan riwayat lokal tidak tersedia pada perangkat ini.";}}
function gambarRiwayat(){
 const q=saringAktivitas.value.trim().toLocaleLowerCase("id"),semua=bacaRiwayat().filter(x=>(x.menu+" "+x.fitur+" "+x.tindakan+" "+x.waktu).toLocaleLowerCase("id").includes(q));
 daftarAktivitas.replaceChildren();
 if(!semua.length){daftarAktivitas.append(elemen("p","Belum ada catatan tindakan yang sesuai.","data_kosong"));return;}
 semua.slice(0,100).forEach(x=>{const baris=elemen("article",undefined,"baris_riwayat"),waktu=elemen("time",new Date(x.waktu).toLocaleString("id-ID")),rincian=elemen("div");rincian.append(elemen("strong",x.tindakan),elemen("small",x.menu+" · "+x.fitur));baris.append(waktu,rincian);daftarAktivitas.append(baris);});
}
document.addEventListener("click",e=>{
 const tombol=e.target.closest("button");
 if(!tombol||panelAktivitas.contains(tombol)||tombol.id==="muatUlang")return;
 const label=tombol.textContent.trim();
 if(label)simpanRiwayat(label);
});
saringAktivitas.addEventListener("input",gambarRiwayat);
eksporAktivitas.addEventListener("click",()=>{
 const isi=JSON.stringify(bacaRiwayat(),null,2),url=URL.createObjectURL(new Blob([isi],{type:"application/json;charset=utf-8"})),a=elemen("a");a.href=url;a.download="riwayat_"+slug+".json";a.click();URL.revokeObjectURL(url);$("#hasil").textContent="Riwayat lokal berhasil disiapkan untuk diunduh.";
});
bersihkanAktivitas.addEventListener("click",()=>{
 if(!window.confirm("Hapus seluruh riwayat lokal untuk kelompok menu "+nama+" pada perangkat ini?"))return;
 try{localStorage.removeItem(kunciRiwayat);gambarRiwayat();$("#hasil").textContent="Riwayat lokal kelompok menu ini telah dibersihkan.";}catch{$("#hasil").textContent="Riwayat lokal tidak dapat dibersihkan.";}
});
gambarRiwayat();
const tampilTabLama=tampilTab;
tampilTab=function(tab){
 tampilTabLama(tab);
 const panel=$("#isiSistem"),kartu=Array.from(panel.querySelectorAll(":scope > .panel"));
 const tampil={
  ringkasan:[0,1],
  data:[3],
  aktivitas:[3,4],
  pengaturan:[2,1],
  dokumentasi:[0,1]
 }[tab]||[0,1];
 kartu.forEach((x,i)=>x.hidden=!tampil.includes(i));
 if(tab==="aktivitas")gambarRiwayat();
 if(tab==="pengaturan")$("#catatan").focus({preventScroll:true});
 if(tab==="dokumentasi")$("#detailMenu").scrollIntoView({behavior:"smooth",block:"nearest"});
};
tampilTab("ringkasan");

document.title=fiturAktif+" · "+nama+" · PlanetBintang";
})();