(() => {
  "use strict";
  const basisRepositori = new URL("/", document.currentScript.src);
  const dasar={
    "komponen":["buatElemen","buatTombol","buatKartu","buatModal","bukaModal","tutupModal","buatPanelGeser","bukaPanelGeser","tutupPanelGeser","buatFormulir","buatPencarian","buatNavigasi","buatTabel","buatJenisKomponen","daftarKomponen","ambilKomponen","tampilkanNotifikasi","catatAktivitas","langgananAktivitas","buat","daftar","ambil"],
    "tampilan":["aturTema","aturKerapatan","aturKontras"],
    "navigasi":["daftarkanJalur","bukaJalur","cariJalur"],
    "penyimpanan":["baca","simpan","hapus"],
    "sistem":["status","daftarEkstensi","panggil"]
  };
  const jalur=new Map(),aturanJalur=new Map(),kontrakInti=new Map(),kunci="pb_preferensi_tampilan";
  function komponen(){if(!window.PBKomponen)throw new Error("Komponen internal belum dimuat.");return window.PBKomponen;}
  const fungsi={
    aturTema(nama){const tema=nama==="gelap"?"gelap":"terang";document.documentElement.dataset.tema=tema;simpan("tema",tema);return tema;},
    aturKerapatan(nama){const nilai=nama==="rapat"?"rapat":"normal";document.documentElement.dataset.kerapatan=nilai;simpan("kerapatan",nilai);return nilai;},
    aturKontras(aktif){document.documentElement.dataset.kontras=aktif?"tinggi":"normal";simpan("kontras",Boolean(aktif));return Boolean(aktif);},
    daftarkanJalur(alamat,tindakan){if(typeof tindakan!=="function")return false;jalur.set(String(alamat).replace(/^pb:\/\//i,"").toLowerCase(),tindakan);return true;},
    bukaJalur(alamat){const k=String(alamat||"").replace(/^pb:\/\//i,"").toLowerCase();const aksi=jalur.get(k);if(!aksi)return false;aksi();return true;},
    cariJalur(kueri){const q=String(kueri||"").toLowerCase();return [...jalur.keys()].filter(x=>x.includes(q));},
    baca(nama){try{return JSON.parse(localStorage.getItem(kunci)||"{}")[nama]??null;}catch(_){return null;}},
    simpan(nama,nilai){try{const data=JSON.parse(localStorage.getItem(kunci)||"{}");data[nama]=nilai;localStorage.setItem(kunci,JSON.stringify(data));return true;}catch(_){return false;}},
    hapus(nama){try{const data=JSON.parse(localStorage.getItem(kunci)||"{}");delete data[nama];localStorage.setItem(kunci,JSON.stringify(data));return true;}catch(_){return false;}},
    status(){return{nama:"Sistem Inti PlanetBintang",peran:"sistem_inti_utama",status:"aktif",inti:"aktif",komponen:Boolean(window.PBKomponen),jumlahKomponen:window.PBKomponen?window.PBKomponen.daftarKomponen().length:0,kontrak:kontrakInti.size,jalurTerdefinisi:aturanJalur.size,penyimpanan:"lokal",mesin:Object.keys(dasar).length,induk:"PBInti",menggantikan:"REIC"};},
    daftarEkstensi(){return Object.keys(dasar).map(nama=>({nama,perintah:dasar[nama]}));},
    buat(id,pilihan){return komponen().buatJenisKomponen(id,pilihan||{});},
    daftar(){return komponen().daftarKomponen();},
    ambil(id){return komponen().ambilKomponen(id);}
  };
  const fungsiAsli=fungsi.panggil;
  fungsi.panggil=(nama,perintah,...argumen)=>{
    if(nama==="komponen"&&komponen().ambilKomponen(perintah))return komponen().buatJenisKomponen(perintah,argumen[0]||{});
    if(!dasar[nama]||!dasar[nama].includes(perintah))throw new Error("Perintah ekstensi tidak terdaftar: "+nama+"."+perintah);
    if(nama==="komponen"){
      if(perintah==="buat")return fungsi.buat(...argumen);
      if(perintah==="daftar")return fungsi.daftar();
      if(perintah==="ambil")return fungsi.ambil(...argumen);
      return komponen()[perintah](...argumen);
    }
    if(!fungsi[perintah])throw new Error("Perintah belum tersedia: "+perintah);
    return fungsi[perintah](...argumen);
  };
  async function muatKontrak(){
    const [rute,inti]=await Promise.all([
      fetch(new URL("Ekstensi_Internal/Navigasi/navigasi.ieje",basisRepositori),{cache:"no-cache"}),
      fetch(new URL("Ekstensi_Internal/Inti/inti.nz",basisRepositori),{cache:"no-cache"})
    ]);
    if(rute.ok)(await rute.text()).split(/\r?\n/).forEach(baris=>{const p=baris.split("|");if(p[0]==="jalur"&&p[1])aturanJalur.set(p[1],p[2]||p[1]);});
    if(inti.ok)(await inti.text()).split(/\r?\n/).forEach(baris=>{const p=baris.split("|");if(p[0]==="inti"&&p[1])kontrakInti.set(p[1],p.slice(2).join("|"));});
    document.dispatchEvent(new CustomEvent("pb:kontrak-siap",{detail:{jalur:aturanJalur.size,kontrak:kontrakInti.size}}));
  }
  const tema=fungsi.baca("tema"),rapat=fungsi.baca("kerapatan");
  if(tema)fungsi.aturTema(tema);if(rapat)fungsi.aturKerapatan(rapat);
  const antarmukaInti=Object.freeze({nama:"Sistem Inti PlanetBintang",peran:"inti_utama",panggil:(nama,perintah,...argumen)=>fungsi.panggil(nama,perintah,...argumen),status:fungsi.status,daftarMesin:fungsi.daftarEkstensi,daftar:fungsi.daftarEkstensi,daftarKomponen:fungsi.daftar,ambilKomponen:fungsi.ambil,daftarkanJalur:fungsi.daftarkanJalur,bukaJalur:fungsi.bukaJalur,cariJalur:fungsi.cariJalur});
  window.PBInti=antarmukaInti;
  window.PBEkstensi=antarmukaInti;
  muatKontrak().catch(e=>console.warn("Kontrak ekstensi belum dimuat:",e));
  document.dispatchEvent(new CustomEvent("pb:inti-siap",{detail:fungsi.status()}));
  document.dispatchEvent(new CustomEvent("pb:ekstensi-siap",{detail:fungsi.status()}));
})();