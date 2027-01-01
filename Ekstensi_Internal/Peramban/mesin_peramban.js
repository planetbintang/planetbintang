(() => {
  "use strict";
  const alamat = new Map([
    ["home",{judul:"Beranda PlanetBintang",uraian:"Pusat akses layanan dan sistem internal PlanetBintang."}],
    ["beranda",{judul:"Beranda PlanetBintang",uraian:"Pusat akses layanan dan sistem internal PlanetBintang."}],
    ["direktori",{judul:"Direktori Aplikasi",uraian:"Daftar aplikasi yang tersedia di dalam ruang PlanetBintang."}],
    ["aplikasi",{judul:"Direktori Aplikasi",uraian:"Daftar aplikasi yang tersedia di dalam ruang PlanetBintang."}],
    ["pbki",{judul:"PBKI",uraian:"Lingkungan pembangunan dengan bahasa kode PBKI."}],
    ["dokumentasi",{judul:"Dokumentasi",uraian:"Dokumentasi arsitektur, tata kelola, dan penggunaan sistem."}],
    ["pengaturan",{judul:"Pengaturan",uraian:"Pengaturan ruang kerja pada perangkat ini."}],
    ["pengelola",{judul:"RILE Manager",uraian:"Pemantauan keadaan komponen dan lapisan sistem."}],
    ["pencarian",{judul:"PB Pencarian",uraian:"Pencarian alamat dan aplikasi internal."}]
  ]);
  const riwayat = [];
  let posisi = -1;
  let alamatAktif = "pb://beranda";
  let isiPeramban = null;
  let masukanAlamat = null;

  function buat(nama,kelas,teks) {
    const node=document.createElement(nama);
    if(kelas)node.className=kelas;
    if(teks!==undefined)node.textContent=teks;
    return node;
  }

  function uraikan(teks) {
    const nilai=String(teks||"").trim();
    if(!/^pb:\/\//i.test(nilai))return {baik:false,pesan:"Alamat internal harus memakai awalan pb://."};
    const nama=nilai.slice(5).split(/[?#]/)[0].replace(/^\/+|\/+$/g,"").toLocaleLowerCase("id");
    const data=alamat.get(nama);
    if(!data)return {baik:false,pesan:"Alamat tidak terdaftar di PlanetBintang: pb://"+nama};
    return {baik:true,alamat:"pb://"+nama,nama:nama==="home"?"beranda":nama==="aplikasi"?"direktori":nama,data};
  }

  function buka(teks,pilihan={}) {
    const hasil=uraikan(teks);
    if(!hasil.baik)return hasil;
    alamatAktif=hasil.alamat;
    if(pilihan.catat!==false){riwayat.splice(posisi+1);riwayat.push(alamatAktif);posisi=riwayat.length-1;}
    if(masukanAlamat)masukanAlamat.value=alamatAktif;
    gambarHalaman(hasil.nama,hasil.data);
    document.dispatchEvent(new CustomEvent("pb:alamat-dibuka",{detail:{alamat:alamatAktif,nama:hasil.nama}}));
    return {baik:true,alamat:alamatAktif,nama:hasil.nama};
  }

  function buatTautan(nama,teks) {
    const tombol=buat("button","pb-peramban-tautan",teks);
    tombol.type="button";
    tombol.addEventListener("click",()=>buka("pb://"+nama));
    return tombol;
  }

  function gambarHalaman(nama,data) {
    if(!isiPeramban)return;
    isiPeramban.replaceChildren();
    const kepala=buat("div","pb-peramban-halaman__kepala");
    kepala.append(buat("p","pb-peramban-lokasi",alamatAktif),buat("h2","",data.judul),buat("p","",data.uraian));
    isiPeramban.append(kepala);
    if(nama==="pbki"){
      const bingkai=buat("iframe","pb-peramban-pbki");
      bingkai.src="Aplikasi/PBKI/index.html";
      bingkai.title="Lingkungan pembangunan PBKI";
      isiPeramban.append(bingkai);
      return;
    }
    const daftar=buat("div","pb-peramban-daftar");
    const tujuan=[
      ["beranda","BERANDA","Pusat sistem"],
      ["direktori","DIREKTORI","Aplikasi internal"],
      ["pbki","PBKI","Pembangunan kode"],
      ["pencarian","PENCARIAN","Temukan sistem"],
      ["dokumentasi","DOKUMENTASI","Panduan sistem"],
      ["pengelola","RILE MANAGER","Pemantauan inti"],
      ["pengaturan","PENGATURAN","Preferensi ruang kerja"]
    ];
    if(nama==="pengelola"){
      const status=window.PBPemanggil?window.PBPemanggil.status():{siap:false,jumlahKomponen:0,jumlahFungsi:0};
      daftar.append(buat("p","pb-peramban-status","Pemanggil siap: "+(status.siap?"Ya":"Belum")+". Komponen terdaftar: "+status.jumlahKomponen+". Fungsi tersedia: "+status.jumlahFungsi+"."));
    }
    if(nama==="pencarian"){
      const formulir=buat("form","pb-peramban-cari");
      const masukan=buat("input","");masukan.type="search";masukan.placeholder="pb://nama_sistem";masukan.setAttribute("aria-label","Alamat sistem internal");
      const tombol=buat("button","pb-peramban-tombol","Buka");tombol.type="submit";
      formulir.append(masukan,tombol);
      formulir.addEventListener("submit",peristiwa=>{peristiwa.preventDefault();const hasil=buka(masukan.value);if(!hasil.baik)window.PBKomponen?.tampilkanNotifikasi(hasil.pesan,"gagal");});
      daftar.append(formulir);
    }
    if(nama==="pengaturan"){
      daftar.append(buat("p","pb-peramban-status","Pengaturan ruang kerja disimpan pada perangkat ini. Layanan peladen dan basis data belum dihubungkan."));
    }
    if(nama==="dokumentasi"){
      daftar.append(buat("p","pb-peramban-status","Dokumentasi lokal memuat keterangan sistem utama, PBKI, pustaka komponen, protokol alamat, dan batas integrasi."));
    }
    if(nama==="direktori"||nama==="beranda"||nama==="pengelola"){
      tujuan.forEach(item=>daftar.append(buatTautan(item[0],item[1]+" · "+item[2])));
    }
    isiPeramban.append(daftar);
  }

  function tampilkan(teks="pb://beranda") {
    const lapis=document.getElementById("lapisModal");
    const judul=document.getElementById("judulModal");
    const isi=document.getElementById("isiModal");
    if(!lapis||!judul||!isi)return {baik:false,pesan:"Ruang tampilan peramban tidak tersedia."};
    judul.textContent="PB PERAMBAN · RUANG ALAMAT INTERNAL";
    isi.replaceChildren();
    const bingkai=buat("section","pb-peramban");
    const alat=buat("div","pb-peramban-alat");
    const tombolKembali=buat("button","pb-peramban-tombol","Kembali");
    const tombolMaju=buat("button","pb-peramban-tombol","Maju");
    const tombolAwal=buat("button","pb-peramban-tombol","Beranda");
    const formulir=buat("form","pb-peramban-alamat");
    masukanAlamat=buat("input","");masukanAlamat.type="text";masukanAlamat.value=alamatAktif;masukanAlamat.setAttribute("aria-label","Alamat internal PB");masukanAlamat.spellcheck=false;
    const tombolBuka=buat("button","pb-peramban-tombol utama","Buka");tombolBuka.type="submit";
    formulir.append(masukanAlamat,tombolBuka);
    alat.append(tombolKembali,tombolMaju,tombolAwal,formulir);
    isiPeramban=buat("main","pb-peramban-isi");
    bingkai.append(alat,isiPeramban);isi.append(bingkai);
    tombolKembali.addEventListener("click",kembali);
    tombolMaju.addEventListener("click",maju);
    tombolAwal.addEventListener("click",()=>buka("pb://beranda"));
    formulir.addEventListener("submit",peristiwa=>{peristiwa.preventDefault();const hasil=buka(masukanAlamat.value);if(!hasil.baik)window.PBKomponen?.tampilkanNotifikasi(hasil.pesan,"gagal");});
    lapis.hidden=false;document.body.style.overflow="hidden";
    return buka(teks,{catat:riwayat.length===0});
  }

  function pindah(arah) {
    const berikut=posisi+arah;
    if(berikut<0||berikut>=riwayat.length)return {baik:false,pesan:"Tidak ada alamat pada riwayat."};
    posisi=berikut;
    return buka(riwayat[posisi],{catat:false});
  }
  function kembali(){return pindah(-1);}
  function maju(){return pindah(1);}
  function status(){return Object.freeze({alamatAktif,jumlahRiwayat:riwayat.length,posisi,jumlahAlamat:alamat.size});}

  window.PBPeramban=Object.freeze({uraikan,buka,tampilkan,kembali,maju,status});
  document.dispatchEvent(new CustomEvent("pb:peramban-siap",{detail:status()}));
})();