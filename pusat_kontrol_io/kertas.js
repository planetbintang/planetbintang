/* SISTEM KERTAS TERPADU · KERNEL DIREKTORI KERTAS
   Metadata luar dan isi dalam disimpan terpisah secara logis.
   Penyimpanan bawaan bersifat lokal pada peramban; publikasi menghasilkan berkas ekspor. */
"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const kunci = "planetbintang_sistem_kertas_v1";
  const ekstensiSah = [".aeea", ".ae", ".ea", ".ieje", ".nz"];
  const keadaan = { kertas: [], indeks: 0, terpilih: "", alur: "INPUT = INPUT", antrean: [] };
  const teks = (nilai, batas=12000) => String(nilai ?? "").slice(0,batas);
  const ukuran = isi => new TextEncoder().encode(String(isi ?? "")).length;
  const aman = nilai => String(nilai).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pesan = nilai => { $("pesanKertas").textContent = nilai; $("statusKertas").textContent = "KERTAS AKTIF"; };
  const catat = (aksi, data={}) => {
    const rekaman = { waktu:new Date().toISOString(), aksi, ...data };
    try { const lama=JSON.parse(localStorage.getItem(kunci+"_riwayat")||"[]"); lama.unshift(rekaman); localStorage.setItem(kunci+"_riwayat",JSON.stringify(lama.slice(0,300))); } catch {}
    window.dispatchEvent(new CustomEvent("planetbintang:kertas",{detail:rekaman}));
  };
  function simpan() {
    try { localStorage.setItem(kunci,JSON.stringify({versi:1,indeks:keadaan.indeks,kertas:keadaan.kertas})); return true; }
    catch { pesan("Penyimpanan lokal penuh atau tidak tersedia. Ekspor data terlebih dahulu."); return false; }
  }
  function muat() {
    try {
      const data=JSON.parse(localStorage.getItem(kunci)||"null");
      if(data && data.versi===1 && Array.isArray(data.kertas)) {
        keadaan.kertas=data.kertas.filter(x=>x && typeof x==="object" && ekstensiSah.includes(x.ekstensi));
        keadaan.indeks=Math.max(Number(data.indeks)||0,...keadaan.kertas.map(x=>Number(x.nomor)||0));
      }
    } catch { pesan("Data tersimpan tidak dapat dibaca; data baru tidak menimpa sumber."); }
  }
  function buatIndeks(induk, aturan, nomor) {
    if(!induk) return "1";
    if(aturan==="1.1") return induk+".1";
    if(aturan==="1.2") return induk+".2";
    const saudara=keadaan.kertas.filter(x=>x.induk===induk).length+1;
    return induk+"."+saudara;
  }
  function renderPilihan() {
    const pilih=$("pilihKertas"), induk=$("indukKertas"), lamaPilih=pilih.value, lamaInduk=induk.value;
    pilih.replaceChildren(new Option("Pilih kertas",""));
    induk.replaceChildren(new Option("Kertas utama",""));
    keadaan.kertas.forEach(x=>{
      const label=x.indeks+" · "+x.luar.nama;
      pilih.add(new Option(label,x.id));
      induk.add(new Option(label,x.id));
    });
    if(keadaan.kertas.some(x=>x.id===lamaPilih)) pilih.value=lamaPilih;
    if(keadaan.kertas.some(x=>x.id===lamaInduk)) induk.value=lamaInduk;
  }
  function terpilih(){ return keadaan.kertas.find(x=>x.id===($("pilihKertas").value||keadaan.terpilih)); }
  function renderSisi() {
    const x=terpilih();
    if(!x){$("pratinjauLuar").textContent="Belum dipilih";$("pratinjauDalam").textContent="Belum dipilih";return;}
    $("pratinjauLuar").textContent=x.luar.nama+" · "+x.ekstensi+" · "+ukuran(JSON.stringify(x.luar))+" B";
    $("pratinjauDalam").textContent=x.dalam.isi+" · "+x.ekstensi+" · "+x.dalam.jenis+" · "+x.dalam.jumlah;
  }
  function renderTabel() {
    const badan=$("daftarKertas");badan.replaceChildren();
    if(!keadaan.kertas.length){const r=badan.insertRow(),c=r.insertCell();c.colSpan=9;c.textContent="Belum ada kertas.";return;}
    keadaan.kertas.forEach(x=>{
      const r=badan.insertRow();
      [x.indeks,x.induk||"—",x.luar.nama,x.ekstensi,x.dalam.jenis,x.dalam.jumlah,ukuran(x.luar.nama)+ukuran(x.dalam.isi)+" B",x.publik?"PUBLIK · EKSPOR":"LOKAL"].forEach(v=>{const c=r.insertCell();c.textContent=String(v);});
      const c=r.insertCell(),b=document.createElement("button");b.type="button";b.className="aksi";b.textContent="PILIH";b.addEventListener("click",()=>{keadaan.terpilih=x.id;$("pilihKertas").value=x.id;renderSisi();pesan("Kertas "+x.indeks+" dipilih.");});c.append(b);
    });
  }
  function render(){renderPilihan();renderTabel();renderSisi();}
  function buatKertas(data) {
    const nama=teks(data.nama,120).trim(), ekst=String(data.ekstensi);
    if(!nama) throw Error("Nama kertas wajib diisi.");
    if(!ekstensiSah.includes(ekst)) throw Error("Ekstensi kertas tidak diizinkan.");
    const jumlah=Number(data.jumlah);
    if(!Number.isSafeInteger(jumlah)||jumlah<0) throw Error("Jumlah harus bilangan bulat tidak negatif.");
    const induk=String(data.induk||"");
    if(induk&&!keadaan.kertas.some(x=>x.id===induk)) throw Error("Induk kertas tidak ditemukan.");
    const indukData=keadaan.kertas.find(x=>x.id===induk);
    const aturan=$("aturanKertas").value;
    const nomor=++keadaan.indeks;
    const indeks=buatIndeks(indukData?.indeks||"",aturan,nomor);
    const x={id:"kertas_"+nomor,nomor,indeks,induk:indukData?.id||"",ekstensi:ekst,
      luar:{nama,ekstensi:ekst,ukuran:0},
      dalam:{isi:teks(data.isi),ekstensi:ekst,jenis:teks(data.jenis,30),jumlah},
      posisi:$("posisiKertas").value,arah:"dua",publik:false,terbit:null,
      urutan:nomor,tautan:[],dibuat:new Date().toISOString()};
    x.luar.ukuran=ukuran(JSON.stringify(x.luar))+ukuran(x.dalam.isi);
    if(indukData) indukData.tautan.push(x.id);
    keadaan.kertas.push(x);keadaan.terpilih=x.id;
    simpan();render();catat("buat_kertas",{indeks,ekstensi:ekst});
    pesan("Kertas "+indeks+" dibuat. Sisi luar dan dalam terdaftar terpisah.");
    return x;
  }
  function pindah() {
    const x=terpilih();if(!x){pesan("Pilih kertas sebelum memindahkan.");return;}
    const arah=$("arahKertas").value,posisi=$("posisiKertas").value;
    x.arah=arah;x.posisi=posisi;
    const urutan={depan:0,belakang:999999,atas:-1,bawah:1,bawah_tambah:2,atas_kurang:-2,bawah_kurang:3};
    x.urutan=urutan[posisi]??0;
    const pesanArah=arah==="dua"?"LUAR ↔ DALAM":arah==="dalam"?"DALAM SAJA":"LUAR SAJA";
    catat("perpindahan",{indeks:x.indeks,arah:pesanArah,posisi});
    simpan();renderSisi();pesan("Perpindahan "+pesanArah+" diterapkan pada posisi "+posisi+".");
  }
  function alirkan(sisi) {
    const x=terpilih();if(!x){pesan("Pilih kertas untuk alur input.");return;}
    if(sisi==="luar"){
      $("namaObjek").value="kertas/"+x.indeks+"/"+x.luar.nama;
      $("nilaiObjek").value=x.dalam.isi;
      $("jenisObjek").value=["teks","simbol","angka"].includes(x.dalam.jenis)?x.dalam.jenis:"berkas";
      $("ukuranObjek").value=ukuran(x.dalam.isi);
      keadaan.alur="KERTAS → INPUT IO";
      catat("kertas_ke_input_io",{indeks:x.indeks});
      pesan("Isi kertas disalin ke bidang masukan pusat IO. Tekan MASUKKAN DATA untuk meneruskannya ke kernel.");
    } else {
      x.dalam.isi=teks($("nilaiObjek").value);
      x.dalam.jenis=$("jenisObjek").value==="berkas"?"objek":$("jenisObjek").value;
      x.luar.ukuran=ukuran(JSON.stringify(x.luar))+ukuran(x.dalam.isi);
      x.diubah=new Date().toISOString();
      keadaan.alur="INPUT IO → DALAM KERTAS";
      simpan();render();catat("input_io_ke_kertas",{indeks:x.indeks,ukuran:ukuran(x.dalam.isi)});
      pesan("Masukan pusat IO disimpan ke sisi dalam kertas "+x.indeks+".");
    }
    $("statusAlurKertas").textContent=keadaan.alur;
  }
  function balikAlur() {
    const x=terpilih();if(!x){pesan("Pilih kertas untuk mengirim data ke kernel.");return;}
    if(!window.PusatKontrolIO || typeof window.PusatKontrolIO.masukkan!=="function"){pesan("Kernel pusat IO belum tersedia.");return;}
    const jenis=x.dalam.jenis==="simbol"?"simbol":x.dalam.jenis==="angka"?"angka":x.dalam.jenis==="teks"?"teks":"berkas";
    try {
      const hasil=window.PusatKontrolIO.masukkan({jenis,nama:"kertas/"+x.indeks+"/"+x.luar.nama,nilai:x.dalam.isi,ukuran:ukuran(x.dalam.isi)});
      keadaan.alur="INPUT = OUTPUT · OUTPUT = INPUT";
      $("statusAlurKertas").textContent=keadaan.alur;
      $("keluaran").textContent="Kertas "+x.indeks+" diteruskan ke kernel IO. Indeks keluaran: "+hasil.indeks+".";
      catat("kertas_diteruskan_ke_kernel",{indeks:x.indeks,indeksIO:hasil.indeks});
      pesan("Isi kertas diteruskan ke direktori pusat IO.");
    } catch(e) { pesan("Pengiriman ke kernel IO gagal: "+e.message); }
  }
  function simbol() {
    const x=terpilih();if(!x){pesan("Pilih kertas terlebih dahulu.");return;}
    const tambahan=" √ ⬅️ ☑️ ➡️ + − = ⬜ ↔️";
    x.dalam.isi+=tambahan;x.dalam.jenis="campuran";x.luar.ukuran=ukuran(x.luar.nama)+ukuran(x.dalam.isi);
    simpan();renderSisi();catat("input_simbol",{indeks:x.indeks});pesan("Simbol baru ditambahkan ke sisi dalam.");
  }
  function ekspor(data, nama) {
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/octet-stream"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download=nama;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function terbitkan() {
    const x=terpilih();if(!x){pesan("Pilih kertas yang akan diterbitkan.");return;}
    x.publik=true;x.terbit=new Date().toISOString();simpan();renderTabel();
    ekspor({jenis:"planetbintang_kertas_publik",versi:1,dipublikasikan:x.terbit,kertas:x},"kertas_"+x.indeks.replaceAll(".","_")+".aeea");
    catat("terbitkan_publik",{indeks:x.indeks});
    pesan("Status publik disiapkan dan berkas publik diunduh. Agar dapat diakses umum, unggah berkas ekspor ke hosting publik.");
  }
  function eksporSemua(){ekspor({jenis:"planetbintang_sistem_kertas",versi:1,diekspor:new Date().toISOString(),kertas:keadaan.kertas},"seluruh_kertas.aeea");catat("ekspor_semua",{jumlah:keadaan.kertas.length});pesan("Seluruh kertas diekspor.");}
  $("formKertas").addEventListener("submit",e=>{e.preventDefault();try{buatKertas({nama:$("namaKertas").value,ekstensi:$("ekstensiKertas").value,isi:$("isiKertas").value,jenis:$("jenisIsiKertas").value,jumlah:$("jumlahIsiKertas").value,induk:$("indukKertas").value});e.target.reset();$("jumlahIsiKertas").value="1";}catch(err){pesan("Masukan ditolak: "+err.message);}});
  $("pilihKertas").addEventListener("change",()=>{keadaan.terpilih=$("pilihKertas").value;renderSisi();});
  $("pindahKertas").addEventListener("click",pindah);
  $("inputSimbolKertas").addEventListener("click",simbol);
  $("balikInputKertas").addEventListener("click",balikAlur);
  $("inputKertasKiri").addEventListener("click",()=>alirkan("luar"));
  $("inputKertasKanan").addEventListener("click",()=>alirkan("dalam"));
  $("terbitKertas").addEventListener("click",terbitkan);
  $("eksporKertas").addEventListener("click",eksporSemua);
  muat();render();
  window.SistemKertas=Object.freeze({
    daftar:()=>keadaan.kertas.map(x=>structuredClone(x)),
    buat:buatKertas,
    pindahkan:pindah,
    alirkan,
    ekspor:eksporSemua,
    aturTampilan:(id,konfigurasi)=>{const x=keadaan.kertas.find(v=>v.id===id);if(!x)throw Error("Kertas tidak ditemukan.");x.tampilan=JSON.parse(JSON.stringify(konfigurasi));x.diubah=new Date().toISOString();simpan();catat("ubah_tampilan",{indeks:x.indeks});return x;},
    status:()=>({jumlah:keadaan.kertas.length,indeks:keadaan.indeks,antrean:keadaan.antrean.length})
  });
  catat("kernel_kertas_aktif",{jumlah:keadaan.kertas.length});
})();