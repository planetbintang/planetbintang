(() => {
  "use strict";
  const basisRepositori = new URL("/", document.currentScript.src);
  const pelangganAktivitas = new Set();
  let nomorAktivitas = 0;
  const komponenTerdaftar = new Map();
  const aturanKomponen = new Map();
  const tagDiizinkan = new Set(["div","section","article","aside","nav","header","footer","button","form","label","input","textarea","select","option","table","thead","tbody","tr","th","td","span","p","h2","h3","ul","ol","li","progress"]);
  const petaTagInternal = Object.freeze({wadah:"div",bagian:"section",bilahan:"aside",navigasi:"nav",tombol:"button",formulir:"form",masukan:"input",rentang:"span",tabel:"table",daftar:"ul",pilihan:"select",kepala:"header",kaki:"footer",label:"label",artikel:"article",uraian:"p",judul:"h2"});
  const atributDiizinkan = new Set(["title","role","aria-label","aria-live","aria-current","type","name","value","placeholder","required","disabled","checked","min","max","step","colspan","rowspan","href","target","rel"]);
  const buatElemen = (nama="div", kelas="", isi) => {
    const amanTag=tagDiizinkan.has(String(nama).toLowerCase())?String(nama).toLowerCase():"div";
    const elemen=document.createElement(amanTag);
    if(kelas) elemen.className=String(kelas);
    if(isi!==undefined&&isi!==null) elemen.textContent=String(isi);
    return elemen;
  };
  function aturAtribut(elemen, atribut={}) {
    Object.entries(atribut||{}).forEach(([nama,nilai])=>{
      if(!atributDiizinkan.has(nama)||nilai===undefined||nilai===null) return;
      if(nama==="href" && /^\s*javascript:/i.test(String(nilai))) return;
      if(["required","disabled","checked"].includes(nama)){elemen[nama]=Boolean(nilai);return;}
      elemen.setAttribute(nama,String(nilai));
    });
    return elemen;
  }
  function buatTombol(teks,tindakan,pilihan={}) {
    const tombol=buatElemen("button","pb-komponen-tombol "+(pilihan.kelas||""),teks);
    tombol.type="button"; tombol.disabled=Boolean(pilihan.nonaktif);
    if(typeof tindakan==="function") tombol.addEventListener("click",tindakan);
    return tombol;
  }
  function buatKartu(judul,uraian,isi) {
    const kartu=buatElemen("section","pb-komponen-kartu");
    const kepala=buatElemen("div","pb-komponen-kartu__kepala");
    kepala.append(buatElemen("h2","",judul));
    if(uraian) kepala.append(buatElemen("p","",uraian));
    kartu.append(kepala);
    if(isi instanceof Node) kartu.append(isi);
    else if(isi!==undefined) kartu.append(buatElemen("div","pb-komponen-kartu__isi",isi));
    return kartu;
  }
  function buatModal(judul,isi,pilihan={}) {
    const lapis=buatElemen("div","pb-komponen-lapis"); lapis.hidden=true;
    lapis.setAttribute("role","presentation");
    const dialog=buatElemen("section","pb-komponen-modal");
    dialog.setAttribute("role","dialog"); dialog.setAttribute("aria-modal","true"); dialog.setAttribute("aria-label",judul);
    const kepala=buatElemen("header","pb-komponen-modal__kepala");
    kepala.append(buatElemen("h2","",judul),buatTombol("Tutup",()=>tutupModal(lapis),{kelas:"pb-komponen-tutup"}));
    const badan=buatElemen("div","pb-komponen-modal__isi");
    if(isi instanceof Node) badan.append(isi); else badan.textContent=isi==null?"":String(isi);
    dialog.append(kepala,badan); lapis.append(dialog);
    lapis.addEventListener("click",e=>{if(e.target===lapis)tutupModal(lapis);});
    if(pilihan.tutupDenganEscape!==false) lapis.addEventListener("keydown",e=>{if(e.key==="Escape")tutupModal(lapis);});
    document.body.append(lapis); return lapis;
  }
  function bukaModal(modal){if(!modal)return;modal.hidden=false;document.body.classList.add("pb-komponen-terkunci");const fokus=modal.querySelector("button,input,textarea,select");if(fokus)fokus.focus();catatAktivitas({jenis:"antarmuka",pesan:"Modal dibuka."});}
  function tutupModal(modal){if(!modal)return;modal.hidden=true;document.body.classList.remove("pb-komponen-terkunci");catatAktivitas({jenis:"antarmuka",pesan:"Modal ditutup."});}
  function buatPanelGeser(judul,isi){const panel=buatElemen("aside","pb-komponen-geser");panel.hidden=true;panel.setAttribute("aria-label",judul);const kepala=buatElemen("header","pb-komponen-geser__kepala");kepala.append(buatElemen("h2","",judul),buatTombol("Tutup",()=>tutupPanelGeser(panel)));const badan=buatElemen("div","pb-komponen-geser__isi");if(isi instanceof Node)badan.append(isi);else badan.textContent=isi==null?"":String(isi);panel.append(kepala,badan);return panel;}
  function bukaPanelGeser(panel,sasaran){if(!panel)return;if(sasaran&&!panel.isConnected)sasaran.append(panel);panel.hidden=false;panel.classList.add("terbuka");catatAktivitas({jenis:"antarmuka",pesan:"Panel geser dibuka."});}
  function tutupPanelGeser(panel){if(!panel)return;panel.classList.remove("terbuka");panel.hidden=true;catatAktivitas({jenis:"antarmuka",pesan:"Panel geser ditutup."});}
  function buatFormulir(daftar=[],saatKirim){
    const formulir=buatElemen("form","pb-komponen-formulir");
    daftar.forEach(r=>{const label=buatElemen("label","pb-komponen-label",r.label||r.nama);const masukan=buatElemen(r.jenis==="uraian"?"textarea":"input","pb-komponen-masukan");masukan.name=r.nama||"";masukan.required=Boolean(r.wajib);if(r.jenis!=="uraian")masukan.type=["text","email","password","number","date","time","search","tel","url"].includes(r.jenis)?r.jenis:"text";label.append(masukan);formulir.append(label);});
    formulir.addEventListener("submit",e=>{e.preventDefault();if(!formulir.reportValidity())return;if(typeof saatKirim==="function")saatKirim(Object.fromEntries(new FormData(formulir).entries()));});
    formulir.append(buatTombol("Kirim",()=>formulir.requestSubmit(),{kelas:"utama"}));return formulir;
  }
  function buatPencarian(petunjuk,saatCari){const wadah=buatElemen("form","pb-komponen-pencarian");const masukan=buatElemen("input","pb-komponen-masukan");masukan.type="search";masukan.placeholder=petunjuk||"Cari...";masukan.setAttribute("aria-label",masukan.placeholder);const tombol=buatElemen("button","pb-komponen-tombol utama","Cari");tombol.type="submit";wadah.append(masukan,tombol);wadah.addEventListener("submit",e=>{e.preventDefault();if(typeof saatCari==="function")saatCari(masukan.value.trim());});return wadah;}
  function buatNavigasi(daftar=[],saatPilih){const nav=buatElemen("nav","pb-komponen-navigasi");nav.setAttribute("aria-label","Navigasi komponen");daftar.forEach(item=>{const tombol=buatTombol(item.teks,()=>{nav.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current","false"));tombol.setAttribute("aria-current","page");if(typeof saatPilih==="function")saatPilih(item.nilai);});nav.append(tombol);});return nav;}
  function buatTabel(kolom=[],baris=[]){const tabel=buatElemen("table","pb-komponen-tabel");const kepala=buatElemen("thead");const tr=buatElemen("tr");kolom.forEach(k=>tr.append(buatElemen("th","",k.label||k)));kepala.append(tr);const badan=buatElemen("tbody");baris.forEach(data=>{const r=buatElemen("tr");kolom.forEach((k,i)=>r.append(buatElemen("td","",data[k.nama||i]??"")));badan.append(r);});tabel.append(kepala,badan);return tabel;}
  function jalankanPerilakuKomponen(fungsi, tombol, pilihan = {}) {
    const nama = String(fungsi || "").toLowerCase();
    const tujuan = typeof pilihan.tujuan === "string" ? document.querySelector(pilihan.tujuan) : pilihan.tujuan;
    const formulir = tujuan?.matches?.("form") ? tujuan : tujuan?.closest?.("form") || tombol.closest("form");
    const kirim = (hasil = null) => {
      tombol.dispatchEvent(new CustomEvent("pb:aksi-komponen", { bubbles: true, detail: { fungsi: nama, hasil, tujuan } }));
      catatAktivitas({ jenis: "komponen", pesan: "Fungsi " + nama + " dijalankan." });
      return hasil === null ? true : hasil;
    };
    if (nama === "pilih") {
      const aktif = tombol.getAttribute("aria-pressed") !== "true";
      tombol.setAttribute("aria-pressed", String(aktif));
      return kirim(aktif);
    }
    if (nama === "buka" || nama === "tutup") {
      if (!tujuan) return kirim(false);
      tujuan.hidden = nama === "tutup";
      return kirim(!tujuan.hidden);
    }
    if (nama === "perluas" || nama === "ciutkan") {
      if (!tujuan) return kirim(false);
      const terbuka = nama === "perluas";
      if ("open" in tujuan) tujuan.open = terbuka;
      tujuan.setAttribute("aria-expanded", String(terbuka));
      tujuan.hidden = !terbuka && Boolean(pilihan.sembunyikanSaatCiut);
      return kirim(terbuka);
    }
    if (nama === "tambah") {
      if (!tujuan) return kirim(false);
      const bagian = buatElemen("div", pilihan.kelasTambahan || "pb-komponen-baru", pilihan.teksBaru || "Bagian baru");
      tujuan.append(bagian);
      return kirim(bagian);
    }
    if (nama === "hapus") {
      if (!tujuan) return kirim(false);
      if (pilihan.perluKonfirmasi && !window.confirm(pilihan.pesanKonfirmasi || "Hapus bagian yang dipilih?")) return kirim(false);
      tujuan.remove();
      return kirim(true);
    }
    if (nama === "ubah") {
      if (!tujuan) return kirim(false);
      if (pilihan.nilaiBaru !== undefined) {
        if ("value" in tujuan) tujuan.value = String(pilihan.nilaiBaru);
        else tujuan.textContent = String(pilihan.nilaiBaru);
      }
      return kirim(tujuan);
    }
    if (nama === "simpan" || nama === "pulihkan") {
      if (!formulir) return kirim(false);
      const kunci = pilihan.kunciSimpan || "pb_komponen_" + (tombol.dataset.pbkiFungsi || "data");
      try {
        if (nama === "simpan") {
          const data = Object.fromEntries(new FormData(formulir).entries());
          localStorage.setItem(kunci, JSON.stringify(data));
          return kirim(data);
        }
        const data = JSON.parse(localStorage.getItem(kunci) || "{}");
        Object.entries(data).forEach(([namaMasukan, nilai]) => {
          const masukan = formulir.elements.namedItem(namaMasukan);
          if (masukan) masukan.value = String(nilai);
        });
        return kirim(data);
      } catch (_) { return kirim(false); }
    }
    if (nama === "batal" || nama === "batalkan") {
      if (formulir) formulir.reset();
      return kirim(Boolean(formulir));
    }
    if (nama === "kirim") {
      if (!formulir) return kirim(false);
      formulir.requestSubmit();
      return kirim(true);
    }
    if (nama === "validasi") return kirim(formulir ? formulir.reportValidity() : Boolean(tujuan));
    if (nama === "cari") {
      const masukan = tujuan?.matches?.("input,textarea") ? tujuan : document.querySelector("input[type=search]");
      if (masukan) { masukan.focus(); masukan.dispatchEvent(new Event("input", { bubbles: true })); }
      return kirim(Boolean(masukan));
    }
    if (nama === "urutkan" || nama === "saring") {
      if (!tujuan) return kirim(false);
      const anak = Array.from(tujuan.children);
      if (nama === "urutkan") anak.sort((a, b) => a.textContent.localeCompare(b.textContent, "id")).forEach(x => tujuan.append(x));
      else {
        const kata = String(pilihan.kataSaring || "").toLocaleLowerCase("id");
        anak.forEach(x => { x.hidden = Boolean(kata) && !x.textContent.toLocaleLowerCase("id").includes(kata); });
      }
      return kirim(anak.length);
    }
    if (nama === "pindah") {
      const induk = typeof pilihan.indukBaru === "string" ? document.querySelector(pilihan.indukBaru) : pilihan.indukBaru;
      if (!tujuan || !induk) return kirim(false);
      induk.append(tujuan);
      return kirim(true);
    }
    if (nama === "salin") {
      const isi = pilihan.teksSalin ?? (tujuan?.value ?? tujuan?.textContent ?? tombol.textContent);
      return navigator.clipboard?.writeText(String(isi)).then(() => kirim(true), () => kirim(false)) || kirim(false);
    }
    if (nama === "tempel") {
      if (!tujuan || !navigator.clipboard?.readText) return kirim(false);
      return navigator.clipboard.readText().then(teks => {
        if ("value" in tujuan) tujuan.value = teks;
        else tujuan.textContent = teks;
        return kirim(teks);
      }).catch(() => kirim(false));
    }
    if (nama === "bagikan") {
      const data = { title: pilihan.judulBagikan || document.title, text: pilihan.teksBagikan || tombol.textContent, url: location.href };
      if (navigator.share) return navigator.share(data).then(() => kirim(true), () => kirim(false));
      return navigator.clipboard?.writeText(data.url).then(() => kirim(true), () => kirim(false)) || kirim(false);
    }
    if (nama === "unduh" || nama === "ekspor") {
      const isi = pilihan.isiBerkas ?? (tujuan?.value ?? tujuan?.textContent ?? "");
      const alamatBerkas = URL.createObjectURL(new Blob([String(isi)], { type: pilihan.jenisBerkas || "text/plain;charset=utf-8" }));
      const tautan = buatElemen("a");
      tautan.href = alamatBerkas;
      tautan.download = pilihan.namaBerkas || "hasil_planetbintang.txt";
      tautan.click();
      window.setTimeout(() => URL.revokeObjectURL(alamatBerkas), 1000);
      return kirim(true);
    }
    if (nama === "unggah" || nama === "impor") {
      const masukan = tujuan?.matches?.("input[type=file]") ? tujuan : document.querySelector("input[type=file]");
      if (masukan) masukan.click();
      return kirim(Boolean(masukan));
    }
    if (nama === "cetak") { window.print(); return kirim(true); }
    if (nama === "muat" || nama === "segarkan" || nama === "pratinjau" || nama === "konfirmasi") {
      if (nama === "konfirmasi" && !window.confirm(pilihan.pesanKonfirmasi || "Lanjutkan tindakan ini?")) return kirim(false);
      if (nama === "pratinjau" && tujuan) tujuan.hidden = !tujuan.hidden;
      return kirim(true);
    }
    return kirim(false);
  }

  function buatJenisKomponen(id,pilihan={}){
    const data=komponenTerdaftar.get(String(id).toLowerCase());
    if(!data) throw new Error("Komponen tidak terdaftar: "+id);
    const jenis=data.jenis, tag=data.tag, kelas=(pilihan.kelas?data.kelas+" "+pilihan.kelas:data.kelas);
    let hasil;
    if(jenis==="tombol") hasil=buatTombol(pilihan.teks||data.nama,()=>{jalankanPerilakuKomponen(data.fungsi,hasil,pilihan);if(typeof pilihan.saatKlik==="function")pilihan.saatKlik();},{kelas,nonaktif:pilihan.nonaktif});
    else if(jenis==="kartu") hasil=buatKartu(pilihan.judul||data.nama,pilihan.uraian||"",pilihan.isi);
    else if(jenis==="modal") hasil=buatModal(pilihan.judul||data.nama,pilihan.isi||"",pilihan);
    else if(jenis==="panel"||jenis==="slide") hasil=buatPanelGeser(pilihan.judul||data.nama,pilihan.isi||"");
    else if(jenis==="formulir") hasil=buatFormulir(pilihan.kolom||[],pilihan.saatKirim);
    else if(jenis==="masukan"){hasil=buatElemen(pilihan.jenis==="uraian"?"textarea":tag,kelas);hasil.type=pilihan.jenis||"text";hasil.placeholder=pilihan.petunjuk||"";hasil.name=pilihan.nama||"";hasil.required=Boolean(pilihan.wajib);}
    else if(jenis==="navigasi"||jenis==="menu") hasil=buatNavigasi(pilihan.daftar||[],pilihan.saatPilih);
    else if(jenis==="tabel") hasil=buatTabel(pilihan.kolom||[],pilihan.baris||[]);
    else if(jenis==="daftar"){hasil=buatElemen("ul",kelas);(pilihan.daftar||[]).forEach(x=>hasil.append(buatElemen("li","",x)));}
    else if(jenis==="pemilih"){hasil=buatElemen("select",kelas);(pilihan.daftar||[]).forEach(x=>{const o=buatElemen("option","",x.teks||x);o.value=x.nilai||x;hasil.append(o);});}
    else if(jenis==="lencana"||jenis==="ikon") hasil=buatElemen("span",kelas,pilihan.teks||data.nama);
    else {hasil=buatElemen(tag,kelas,pilihan.isi??pilihan.teks??data.nama);if(pilihan.judul)hasil.setAttribute("aria-label",pilihan.judul);}
    if(pilihan.atribut) aturAtribut(hasil,pilihan.atribut);
    const aturan=aturanKomponen.get(data.id);
    hasil.dataset.pbkiJenis=data.jenis;
    hasil.dataset.pbkiGaya=data.gaya||"";
    hasil.dataset.pbkiFungsi=data.fungsi||"";
    if(aturan){
      hasil.dataset.pbkiAturan=JSON.stringify(aturan);
      terapkanAturan(hasil,aturan,data);
    }
    if(pilihan.sasaran instanceof Element && !hasil.isConnected) pilihan.sasaran.append(hasil);
    return hasil;
  }
  function daftarkanDefinisi(baris){
    const bagian=baris.split("|");if(bagian[0]!=="komponen"||bagian.length<6)return false;
    const [,id,nama,jenis,tag,kelas,gaya="",fungsi=""]=bagian;
    const alihTag={wadah:"div",bagian:"section",bilahan:"aside",tombol:"button",navigasi:"nav",formulir:"form",masukan:"input",tabel:"table",daftar:"ul",teks:"span",rentang:"span",pilihan:"select",lencana:"span",ikon:"span",pemberitahuan:"div",pengelola:"aside",umum:"div",kepala:"header",kaki:"footer",artikel:"article",uraian:"p",judul:"h2"};
    const namaTag=alihTag[tag]||tag;
    if(!id||id.split("/").some(x=>!/^[a-z0-9_]+$/.test(x))||!tagDiizinkan.has(namaTag))return false;
    komponenTerdaftar.set(id,Object.freeze({id,nama,jenis,tag:namaTag,kelas,gaya,fungsi}));return true;
  }
  function daftarkanAturan(id,teks){
    const hasil=Object.create(null);
    String(teks||"").split(String.fromCharCode(10)).forEach(baris=>{
      const [perintah,bidang,nilai,keadaan]=baris.split("|");
      if(perintah!=="aturan"||!bidang||!nilai||!keadaan)return;
      if(!hasil[bidang])hasil[bidang]=[];
      hasil[bidang].push(Object.freeze({nilai,keadaan}));
    });
    if(Object.keys(hasil).length!==15)return false;
    aturanKomponen.set(String(id).toLowerCase(),Object.freeze(hasil));return true;
  }

  function terapkanAturan(hasil,aturan,data){
    if(!hasil||!aturan)return;
    const sumber=String(data.gaya||"")+"/"+String(data.fungsi||"");
    let angka=0;
    for(let i=0;i<sumber.length;i++)angka=(angka*31+sumber.charCodeAt(i))>>>0;
    const ambil=(bidang)=>{
      const daftar=aturan[bidang]||[];
      return daftar.length?daftar[angka%daftar.length]:null;
    };
    const warna={putih:"#ffffff",biru:"#2368c8",hitam:"#14243b",kelabu:"#718198",hijau:"#16845b",merah:"#c04444",ungu:"#7254a5",jingga:"#b96b24",netral:"#52657d",kontras:"#14243b",bening:"transparent",terang:"#ffffff",teduh:"#edf2f8",lembut:"#eef5ff",tegas:"#eaf1fb"};
    const latar=ambil("latar"), tinta=ambil("warna"), garis=ambil("garis"), jarak=ambil("jarak");
    const lengkung=ambil("lengkung"), bayang=ambil("bayang"), ukuran=ambil("ukuran");
    const susunan=ambil("susunan"), arah=ambil("arah"), gerak=ambil("gerak"), teks=ambil("teks"), tampilan=ambil("tampilan");
    if(latar&&warna[latar.nilai])hasil.style.backgroundColor=warna[latar.nilai];
    if(tinta&&warna[tinta.nilai])hasil.style.color=warna[tinta.nilai];
    if(garis){
      const tebal={tanpa:"0",tipis:"1px",sedang:"2px",tebal:"3px",tegas:"2px",lembut:"1px"};
      hasil.style.borderWidth=tebal[garis.nilai]||"1px";
      hasil.style.borderStyle=garis.nilai==="tanpa"?"none":"solid";
      hasil.style.borderColor=warna[tinta&&tinta.nilai]||"#dce5f0";
    }
    if(jarak){
      const nilai={rapat:"4px",dekat:"6px",sedang:"10px",renggang:"14px",luas:"18px",tetap:"10px",lentur:"12px",seimbang:"12px",padat:"5px",lega:"20px"};
      hasil.style.padding=nilai[jarak.nilai]||"10px";
    }
    if(lengkung){
      const nilai={nol:"0",kecil:"4px",sedang:"8px",besar:"12px",penuh:"16px",bulat:"999px",tegak:"2px",lembut:"10px",tegas:"3px",seragam:"8px"};
      hasil.style.borderRadius=nilai[lengkung.nilai]||"8px";
    }
    if(bayang){
      const nilai={tanpa:"none",tipis:"0 2px 6px rgba(20,36,59,.06)",lembut:"0 5px 16px rgba(20,36,59,.08)",sedang:"0 8px 22px rgba(20,36,59,.12)",tebal:"0 12px 28px rgba(20,36,59,.16)",luar:"0 4px 16px rgba(20,36,59,.10)",dalam:"inset 0 1px 4px rgba(20,36,59,.08)",atas:"0 -3px 10px rgba(20,36,59,.08)",bawah:"0 4px 10px rgba(20,36,59,.08)",menyeluruh:"0 8px 24px rgba(20,36,59,.10)"};
      hasil.style.boxShadow=nilai[bayang.nilai]||"none";
    }
    if(ukuran){
      const nilai={mini:"11px",kecil:"12px",sedang:"14px",besar:"16px",lebar:"100%",tinggi:"auto",penuh:"100%",tetap:"14px",lentur:"1em",otomatis:"auto"};
      if(nilai[ukuran.nilai]&&ukuran.nilai!=="lebar"&&ukuran.nilai!=="penuh"&&ukuran.nilai!=="tinggi")hasil.style.fontSize=nilai[ukuran.nilai];
    }
    if(susunan){
      if(susunan.nilai==="baris"||susunan.nilai==="sebar")hasil.style.display="flex";
      if(susunan.nilai==="kolom"||susunan.nilai==="tumpuk"){hasil.style.display="flex";hasil.style.flexDirection="column";}
      if(susunan.nilai==="kisi")hasil.style.display="grid";
      if(susunan.nilai==="tengah")hasil.style.alignItems="center";
    }
    if(arah){
      const nilai={kiri:"flex-start",kanan:"flex-end",atas:"flex-start",bawah:"flex-end",tengah:"center",mendatar:"space-between",tegak:"stretch",maju:"flex-start",mundur:"flex-end",seimbang:"space-around"};
      if(nilai[arah.nilai])hasil.style.justifyContent=nilai[arah.nilai];
    }
    if(gerak){
      const nilai={tanpa:"none",halus:"all .2s ease",cepat:"all .12s ease",lambat:"all .4s ease",muncul:"opacity .2s ease",hilang:"opacity .2s ease",geser:"transform .2s ease",putar:"transform .3s ease",bentang:"width .25s ease",ciut:"width .25s ease"};
      hasil.style.transition=nilai[gerak.nilai]||"none";
    }
    if(teks){
      if(teks.nilai==="tebal")hasil.style.fontWeight="700";
      if(teks.nilai==="tipis")hasil.style.fontWeight="400";
      if(teks.nilai==="tengah")hasil.style.textAlign="center";
      if(teks.nilai==="kiri")hasil.style.textAlign="left";
      if(teks.nilai==="kanan")hasil.style.textAlign="right";
    }
    if(tampilan){
      hasil.dataset.pbkiTampilan=tampilan.nilai;
      const pilihanTampilan={
        ringkas:()=>{hasil.style.maxWidth="36rem";hasil.style.width="auto";},
        luas:()=>{hasil.style.width="100%";hasil.style.maxWidth="none";},
        rata:()=>{hasil.style.alignSelf="stretch";},
        bertingkat:()=>{hasil.style.boxShadow="0 8px 22px rgba(20,36,59,.12)";},
        sederhana:()=>{hasil.style.boxShadow="none";hasil.style.borderRadius="4px";},
        menonjol:()=>{hasil.style.fontWeight="700";hasil.style.borderWidth="2px";},
        tenang:()=>{hasil.style.transition="none";},
        tegas:()=>{hasil.style.borderStyle="solid";hasil.style.borderWidth="2px";},
        seimbang:()=>{hasil.style.marginInline="auto";},
        adaptif:()=>{hasil.style.width="100%";hasil.style.maxWidth="100%";}
      };
      if(pilihanTampilan[tampilan.nilai])pilihanTampilan[tampilan.nilai]();
    }
    const keadaan=ambil("keadaan"), akses=ambil("akses"), penanda=ambil("penanda");
    if(keadaan)hasil.dataset.pbkiKeadaan=keadaan.nilai;
    if(akses)hasil.dataset.pbkiAkses=akses.nilai;
    if(penanda)hasil.dataset.pbkiPenanda=penanda.nilai;
    hasil.dataset.pbkiAturanAktif="ya";
  }
  async function muatAturanTampilan(){
    try{
      const r=await fetch(new URL("Ekstensi_Internal/Tampilan/tampilan.ea",basisRepositori),{cache:"no-cache"});
      if(!r.ok)throw new Error("Aturan tampilan tidak dapat dibaca.");
      (await r.text()).split(/\r?\n/).forEach(baris=>{
        const bagian=baris.split("|");
        if(bagian[0]==="variabel"&&/^--pb-[a-z0-9-]+$/.test(bagian[1]||""))document.documentElement.style.setProperty(bagian[1],bagian.slice(2).join("|"));
      });
      document.dispatchEvent(new CustomEvent("pb:tampilan-siap"));
    }catch(e){console.warn("Aturan tampilan internal belum dimuat:",e);}
  }
  async function muatDefinisi(){
    try{
      const r=await fetch(new URL("Ekstensi_Internal/Komponen/komponen.ae",basisRepositori),{cache:"no-cache"});
      if(!r.ok)throw new Error("Definisi komponen tidak dapat dibaca.");
      (await r.text()).split(/\r?\n/).forEach(daftarkanDefinisi);
      const sumberAturan=await fetch(new URL("Komponen_Situs/Pustaka_Komponen_Luas/Bilahan/Adaptif/Bagikan/komponen.aeea",basisRepositori),{cache:"no-cache"});
      if(!sumberAturan.ok)throw new Error("Aturan komponen tidak dapat dibaca.");
      const isiAturan=await sumberAturan.text();
      let jumlahAturan=0;
      komponenTerdaftar.forEach(data=>{if(daftarkanAturan(data.id,isiAturan))jumlahAturan++;});
      document.dispatchEvent(new CustomEvent("pb:komponen-terdaftar",{detail:{jumlah:komponenTerdaftar.size,jumlahAturan}}));
    }catch(e){console.warn("Daftar komponen internal belum dimuat:",e);}
  }
  function tampilkanNotifikasi(pesan,jenis="info",durasi=3200){let wadah=document.getElementById("pbNotifikasi");if(!wadah){wadah=buatElemen("div","pb-komponen-notifikasi");wadah.id="pbNotifikasi";wadah.setAttribute("aria-live","polite");wadah.setAttribute("aria-atomic","true");document.body.append(wadah);}const item=buatElemen("div","pb-komponen-notifikasi__item "+jenis,pesan);wadah.append(item);window.setTimeout(()=>item.remove(),Math.max(1000,durasi));}
  function catatAktivitas(aktivitas){const catata=Object.freeze({id:++nomorAktivitas,jenis:aktivitas?.jenis?String(aktivitas.jenis):"umum",pesan:aktivitas?.pesan?String(aktivitas.pesan):"",waktu:new Date().toISOString()});pelangganAktivitas.forEach(fn=>{try{fn(catata);}catch(e){console.error("Pelanggan aktivitas gagal:",e);}});return catata;}
  function langgananAktivitas(fn){if(typeof fn!=="function")return()=>{};pelangganAktivitas.add(fn);return()=>pelangganAktivitas.delete(fn);}
  window.PBKomponen=Object.freeze({buatElemen,buatTombol,buatKartu,buatModal,bukaModal,tutupModal,buatPanelGeser,bukaPanelGeser,tutupPanelGeser,buatFormulir,buatPencarian,buatNavigasi,buatTabel,buatJenisKomponen,jalankanPerilakuKomponen,daftarkanDefinisi,daftarkanAturan,daftarKomponen:()=>Array.from(komponenTerdaftar.values()),ambilKomponen:id=>komponenTerdaftar.get(String(id).toLowerCase())||null,tampilkanNotifikasi,catatAktivitas,langgananAktivitas});
  muatAturanTampilan();
  muatDefinisi();
})();