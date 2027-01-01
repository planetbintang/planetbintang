/* PUSAT DAFTAR URL GITHUB PAGES √ */
(function(){

"use strict";

const tombol=document.getElementById("pbIntiMenuTombol");

const panel=document.getElementById("pbIntiMenuPanel");

const wadah=document.getElementById("pbIntiDaftarPages");

if(!tombol||!panel||!wadah)return;

tombol.addEventListener("click",function(){

 const buka=tombol.getAttribute("aria-expanded")!=="true";

 tombol.setAttribute("aria-expanded",String(buka));

 panel.hidden=!buka;

}
);

document.addEventListener("click",function(e){

 if(!e.target.closest("#pbIntiNavigasiBaru")){

  panel.hidden=true;

  tombol.setAttribute("aria-expanded","false");

 }

}
);

document.addEventListener("keydown",function(e){

 if(e.key==="Escape"){

  panel.hidden=true;

  tombol.setAttribute("aria-expanded","false");

  tombol.focus();

 }

}
);

function tampilkan(repositori){

 wadah.replaceChildren();

 const judul=document.createElement("b");

 judul.className="pb_inti_pages_judul";

 judul.textContent="SELURUH ALAMAT PROYEK GITHUB PAGES";

 wadah.appendChild(judul);

 const daftar=Array.isArray(repositori)?repositori:[];

 daftar.forEach(function(item){

  if(!item||typeof item.url!=="string"||!/^https:\/\/planetbintang\.github\.io\//i.test(item.url))return;

  const tautan=document.createElement("a");

  tautan.href=item.url;

  tautan.target="_blank";

  tautan.rel="noopener noreferrer";

  tautan.textContent=item.url;

  tautan.title=item.url;

  wadah.appendChild(tautan);

 }
);

 const catatan=document.createElement("p");

 catatan.className="pb_inti_pages_catatan";

 catatan.textContent="Alamat diambil dari inventaris PB_PUSATSUMBER.json. Keaktifan publikasi setiap proyek perlu dicocokkan dengan status GitHub Pages repositori.";

 wadah.appendChild(catatan);

}

fetch("PB_PUSATSUMBER.json",{
cache:"no-store"}
)
 .then(function(res){
if(!res.ok)throw new Error("Inventaris tidak dapat dimuat");
return res.json();
}
)
 .then(function(data){
tampilkan(data.repositori);
}
)
 .catch(function(){

  wadah.textContent="Daftar alamat belum dapat dimuat. Buka PB PENCARIAN untuk memeriksa inventaris.";

 }
);

}
)();

