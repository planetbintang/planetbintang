(()=>{"use strict";
const pusat={simbol:"√",garis:[".","_","+","x"],posisi:["kiri_atas","tengah_atas","kanan_atas","kiri_tengah","pusat","kanan_tengah","kiri_bawah","tengah_bawah","kanan_bawah"]};
const tujuan=document.querySelectorAll("[data-tujuan]");
tujuan.forEach(tombol=>tombol.addEventListener("click",()=>{
const bagian=document.getElementById(tombol.dataset.tujuan);
if(bagian){bagian.scrollIntoView({behavior:"smooth",block:"start"});}
}));
document.querySelectorAll(".contoh").forEach(tombol=>{
tombol.addEventListener("click",()=>{
document.querySelectorAll(".contoh").forEach(item=>item.classList.remove("terpilih"));
tombol.classList.add("terpilih");
tombol.setAttribute("aria-pressed","true");
});
});
document.querySelectorAll(".aksi").forEach(tombol=>{
tombol.addEventListener("click",()=>{
const lama=tombol.dataset.status==="aktif";
tombol.dataset.status=lama?"":"aktif";
tombol.classList.toggle("terpilih",!lama);
});
});
document.querySelectorAll(".posisi_grid span").forEach((titik,index)=>{
titik.dataset.posisi=pusat.posisi[index];
titik.title="Titik posisi "+pusat.posisi[index];
});
document.querySelectorAll(".berkas").forEach(kartu=>{
kartu.tabIndex=0;
kartu.setAttribute("role","button");
kartu.addEventListener("click",()=>{
document.querySelectorAll(".berkas").forEach(item=>item.classList.remove("dipilih"));
kartu.classList.add("dipilih");
});
});
document.documentElement.dataset.pusat=pusat.simbol;
window.PB_BENTUK_FILEMANAJER=Object.freeze(pusat);
})();