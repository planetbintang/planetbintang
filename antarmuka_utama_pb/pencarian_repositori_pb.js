(function(){ "use strict";
  const pemilik="planetbintang";
  const masukan=document.getElementById("pb_cari_repositori");
  const formulir=document.getElementById("pb_form_pencarian");
  const hasil=document.getElementById("pb_hasil_repositori");
  const status=document.getElementById("pb_status_repositori");
  if(!masukan||!formulir||!hasil||!status)return;
  let repositori=[];
  let siap=false;
  let permintaan=null;
  const aman=(nilai)=>String(nilai||"").replace(/[&<>"']/g,(huruf)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[huruf]));
  const alamatAman=(nilai)=>{
    try{const alamat=new URL(nilai);return alamat.protocol==="https:"?alamat.href:"#";}
    catch(_){return "#";}
  };
  const ambilRepositori=async()=>{
    if(permintaan)return permintaan;
    permintaan=(async()=>{
      const daftar=[];
      for(let halaman=1;halaman<=20;halaman++){
        const alamat="https://api.github.com/users/"+pemilik+"/repos?per_page=100&page="+halaman+"&type=public&sort=full_name";
        const tanggapan=await fetch(alamat,{headers:{Accept:"application/vnd.github+json"}});
        if(!tanggapan.ok)throw new Error(tanggapan.status===403?"Batas permintaan indeks GitHub tercapai. Coba beberapa saat lagi.":"Indeks repositori tidak dapat diakses ("+tanggapan.status+").");
        const bagian=await tanggapan.json();
        if(!Array.isArray(bagian))throw new Error("Format indeks repositori tidak dikenali.");
        daftar.push(...bagian.filter(item=>item&&item.owner&&item.owner.login.toLowerCase()===pemilik));
        if(bagian.length<100)break;
      }
      repositori=daftar.sort((a,b)=>a.name.localeCompare(b.name,"id"));
      siap=true;
      return repositori;
    })();
    try{return await permintaan;}catch(kesalahan){permintaan=null;throw kesalahan;}
  };
  const ambilKueri=()=>{
    let nilai=masukan.value.trim();
    if(/^pb:\/\//i.test(nilai))nilai=nilai.replace(/^pb:\/\//i,"");
    return nilai.trim();
  };
  const tautanRepositori=(item)=>{
    const beranda=typeof item.homepage==="string"?item.homepage.trim():"";
    if(beranda&&/^https:\/\//i.test(beranda))return beranda;
    if(item.has_pages)return "https://"+pemilik+".github.io/"+encodeURIComponent(item.name)+"/";
    return item.html_url;
  };
  const tampilkan=(daftar,kueri)=>{
    if(!daftar.length){
      hasil.innerHTML='<div class="pb_hasil_kosong">Repositori tidak ditemukan. Periksa ejaan nama setelah protokol pb://.</div>';
      return;
    }
    hasil.innerHTML=daftar.map(item=>{
      const tujuan=alamatAman(tautanRepositori(item));
      const nama=aman(item.name);
      const uraian=aman(item.description||"Repositori PlanetBintang");
      const bahasa=aman(item.language||"Sistem PlanetBintang");
      const tujuanRepositori=alamatAman(item.html_url);
      return '<article class="pb_item_repositori"><a class="pb_nama_repositori" href="'+tujuan+'" target="_blank" rel="noopener noreferrer"><span class="pb_ikon_repositori">PB</span><span class="pb_teks_repositori"><strong>'+nama+'</strong><small>'+uraian+'</small></span><span class="pb_panah_repositori" aria-hidden="true">↗</span></a><div class="pb_meta_repositori"><span>'+bahasa+'</span><span>Publik</span><a href="'+tujuanRepositori+'" target="_blank" rel="noopener noreferrer">Lihat repositori</a></div></article>';
    }).join("");
  };
  const jalankanPencarian=()=>{
    if(!siap){status.textContent="Indeks repositori sedang disiapkan.";return;}
    const kueri=ambilKueri();
    const semua=!kueri||/^semuarepositori$/i.test(kueri)||kueri==="*";
    const cocok=semua?repositori:repositori.filter(item=>(item.name+" "+(item.description||"")).toLocaleLowerCase("id").includes(kueri.toLocaleLowerCase("id"))).sort((a,b)=>{
      const aNama=a.name.toLocaleLowerCase("id"),bNama=b.name.toLocaleLowerCase("id"),cari=kueri.toLocaleLowerCase("id");
      return (aNama===cari?-2:aNama.startsWith(cari)?-1:0)-(bNama===cari?-2:bNama.startsWith(cari)?-1:0)||a.name.localeCompare(b.name,"id");
    });
    status.textContent=semua?repositori.length+" repositori publik PlanetBintang tersedia.":cocok.length+" hasil untuk pb://"+kueri+".";
    tampilkan(cocok,kueri);
  };
  formulir.addEventListener("submit",function(peristiwa){peristiwa.preventDefault();jalankanPencarian();});
  masukan.addEventListener("input",function(){
    if(/^pb:\/\//i.test(masukan.value))masukan.value=masukan.value.replace(/^pb:\/\//i,"");
    jalankanPencarian();
  });
  masukan.addEventListener("keydown",function(peristiwa){if(peristiwa.key==="Escape"){masukan.value="semuarepositori";jalankanPencarian();}});
  ambilRepositori().then(()=>jalankanPencarian()).catch(kesalahan=>{
    status.textContent=kesalahan.message;
    hasil.innerHTML='<div class="pb_hasil_kosong">Indeks repositori belum tersedia. Periksa koneksi lalu muat ulang halaman.</div>';
  });
})();