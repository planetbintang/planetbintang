const buat=(tag,kelas,teks)=>{const n=document.createElement(tag);if(kelas)n.className=kelas;if(teks!==undefined)n.textContent=teks;return n;};
const jeda=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function tampilkanPusatPlugin(wadah){
 wadah.replaceChildren();
 const kepala=buat("div","rile-plugin-kepala");
 kepala.append(buat("h3","","Pusat Kendali 50 Plugin"),buat("p","catatan-integrasi","Status koneksi dibaca dari gerbang API dan hanya dianggap siap jika seluruh operasi plugin telah memiliki penghubung peladen."));
 const alat=buat("div","rile-aksi");
 const cari=buat("input","masukan-direktori");cari.type="search";cari.placeholder="Cari nama plugin atau kelompok";cari.setAttribute("aria-label","Cari plugin");
 const segarkan=buat("button","tombol-kepala","Periksa seluruh plugin");segarkan.type="button";
 const ringkasan=buat("div","rile-ringkasan");
 const daftar=buat("div","daftar-status rile-status");
 const catatan=buat("p","catatan-integrasi","Status awal: belum diperiksa.");
 alat.append(cari,segarkan);wadah.append(kepala,alat,ringkasan,daftar,catatan);
 let data=[],hasilTerakhir=[];
 const muat=async()=>{
  segarkan.disabled=true;segarkan.textContent="Memeriksa...";
  try{
   const jawaban=await fetch(new URL("./daftar_plugin.json",import.meta.url),{cache:"no-store"});
   if(!jawaban.ok)throw new Error("Daftar plugin tidak dapat dimuat.");
   const isi=await jawaban.json();data=isi.plugin||[];
   const hasil=[];
   for(let i=0;i<data.length;i+=5){
    const kelompok=await Promise.all(data.slice(i,i+5).map(async p=>{
     try{
      const r=await fetch("/api/planetbintang/plugin/"+encodeURIComponent(p.id)+"/status",{method:"GET",credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});
      const j=await r.json().catch(()=>({}));
      const siap=r.ok&&j.status==="siap"&&j.tersambung!==false;
      return {p,siap,pesan:r.ok?(j.pesan||j.status||"Backend merespons"):(j.pesan||"HTTP "+r.status)};
     }catch(e){return {p,siap:false,pesan:e.message||"Tidak dapat dijangkau"};}
    }));
    hasil.push(...kelompok);render(hasil);
    await jeda(80);
   }
   catatan.textContent="Pemeriksaan selesai. Plugin siap: "+hasil.filter(x=>x.siap).length+" dari "+data.length+".";
  }catch(e){catatan.textContent="Pemeriksaan gagal: "+e.message;}
  finally{segarkan.disabled=false;segarkan.textContent="Periksa ulang seluruh plugin";}
 };
 function render(hasil){
  hasilTerakhir=hasil;daftar.replaceChildren();
  const q=cari.value.trim().toLocaleLowerCase("id");
  hasil.filter(x=>(x.p.judul+" "+x.p.kelompok+" "+x.p.nama).toLocaleLowerCase("id").includes(q)).forEach(x=>{
   const baris=buat("div","status-baris");baris.dataset.keadaan=x.siap?"baik":"peringatan";
   baris.append(buat("strong","",x.p.judul),buat("span","",x.siap?"Siap · "+x.p.kelompok:"Belum siap · "+x.p.kelompok+" · "+x.pesan));daftar.append(baris);
  });
  const aktif=hasil.filter(x=>x.siap).length;ringkasan.replaceChildren();
  [["JUMLAH PLUGIN",String(data.length)],["SIAP",String(aktif)],["BELUM SIAP",String(hasil.length-aktif)]].forEach(([a,b])=>{const k=buat("div","rile-kartu");k.append(buat("small","",a),buat("strong","",b));ringkasan.append(k);});
 }
 segarkan.addEventListener("click",muat);cari.addEventListener("input",()=>render(hasilTerakhir));
 await muat();
}
