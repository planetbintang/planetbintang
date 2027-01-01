/* PlanetBintang .L — penerjemah antarmuka utama ke Bahasa Indonesia. */
(() => {
 'use strict';
 const dictionary = new Map(Object.entries({
  'MAIN MENU — ALL SERVICES':'MENU UTAMA — SELURUH LAYANAN','MAIN MENU':'MENU UTAMA','ALL SERVICES':'SELURUH LAYANAN',
  'SERVICE':'LAYANAN','SERVICES':'LAYANAN','SERVICE LAYOUT':'TATA LETAK LAYANAN','SERVICE MENU':'MENU LAYANAN',
  'DASHBOARD':'DASBOR','OVERVIEW':'RINGKASAN','HOME':'BERANDA','SEARCH':'PENCARIAN','SEARCH...':'CARI...',
  'SEARCH SERVICES':'CARI LAYANAN','SEARCH MENU':'CARI MENU','SETTINGS':'PENGATURAN','SYSTEM SETTINGS':'PENGATURAN SISTEM',
  'PROFILE':'PROFIL','ACCOUNT':'AKUN','NOTIFICATIONS':'NOTIFIKASI','HELP':'BANTUAN','SUPPORT':'DUKUNGAN',
  'LIBRARY':'PERPUSTAKAAN','GALLERY':'GALERI','FILES':'BERKAS','FILE MANAGER':'PENGELOLA BERKAS',
  'BROWSER':'PERAMBAN','WEB BROWSER':'PERAMBAN WEB','APPLICATIONS':'APLIKASI','APPS':'APLIKASI',
  'NETWORK':'JARINGAN','SECURITY':'KEAMANAN','STORAGE':'PENYIMPANAN','DATABASE':'BASIS DATA',
  'ANALYTICS':'ANALITIK','REPORTS':'LAPORAN','ACTIVITY':'AKTIVITAS','RECENT ACTIVITY':'AKTIVITAS TERKINI',
  'STATUS':'STATUS','SYSTEM STATUS':'STATUS SISTEM','SYSTEM':'SISTEM','PLATFORM':'PLATFORM',
  'OPEN':'BUKA','CLOSE':'TUTUP','CANCEL':'BATAL','SAVE':'SIMPAN','DELETE':'HAPUS','EDIT':'UBAH',
  'UPDATE':'PERBARUI','CREATE':'BUAT','ADD':'TAMBAH','REMOVE':'HAPUS','VIEW':'LIHAT','DETAILS':'DETAIL',
  'LEARN MORE':'PELAJARI LEBIH LANJUT','GET STARTED':'MULAI','BACK':'KEMBALI','NEXT':'BERIKUTNYA',
  'PREVIOUS':'SEBELUMNYA','SUBMIT':'KIRIM','RESET':'ATUR ULANG','REFRESH':'SEGARKAN',
  'LOADING...':'MEMUAT...','PLEASE WAIT':'MOHON TUNGGU','NO DATA':'TIDAK ADA DATA',
  'NO RESULTS':'TIDAK ADA HASIL','NO ITEMS FOUND':'ITEM TIDAK DITEMUKAN','WELCOME':'SELAMAT DATANG',
  'QUICK ACCESS':'AKSES CEPAT','QUICK LINKS':'TAUTAN CEPAT','FEATURES':'FITUR','TOOLS':'ALAT',
  'RESOURCES':'SUMBER DAYA','MANAGEMENT':'PENGELOLAAN','CONTROL CENTER':'PUSAT KENDALI',
  'WORKSPACE':'RUANG KERJA','REPOSITORIES':'REPOSITORI','REPOSITORY':'REPOSITORI',
  'PUBLIC':'PUBLIK','PRIVATE':'PRIVAT','ACTIVE':'AKTIF','INACTIVE':'TIDAK AKTIF',
  'ENGLISH':'INGGRIS','INDONESIAN':'INDONESIA','LANGUAGE':'BAHASA','CHOOSE LANGUAGE':'PILIH BAHASA',
  'OPEN SERVICE':'BUKA LAYANAN','SERVICE DIRECTORY':'DIREKTORI LAYANAN',
  'ALL MAIN MENUS':'SELURUH MENU UTAMA','MAIN NAVIGATION':'NAVIGASI UTAMA',
  'FILE':'BERKAS','FOLDER':'FOLDER','UPLOAD':'UNGGAH','DOWNLOAD':'UNDUH',
  'COPY':'SALIN','PASTE':'TEMPEL','MOVE':'PINDAHKAN','SHARE':'BAGIKAN',
  'MINIMIZE':'MINIMALKAN','MAXIMIZE':'MAKSIMALKAN','RESTORE':'PULIHKAN',
  'WINDOW':'JENDELA','APPLICATION WINDOW':'JENDELA APLIKASI'
 }));
 const phrases=[...dictionary.keys()].sort((a,b)=>b.length-a.length);
 const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const pattern=new RegExp('(^|[^A-Za-z])('+phrases.map(escapeRegExp).join('|')+')(?=$|[^A-Za-z])','gi');
 function translate(value){
  if(!value||!/[A-Za-z]/.test(value))return value;
  return value.replace(pattern,(whole,prefix,term)=>prefix+(dictionary.get(term.toUpperCase())||term));
 }
 function translateText(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{const p=node.parentElement;if(!p||/^(SCRIPT|STYLE|CODE|PRE|TEXTAREA|INPUT|OPTION)$/i.test(p.tagName)||p.closest('[data-no-translate]'))return;const next=translate(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;});
  root.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el=>{
   for(const attr of ['aria-label','title','placeholder','alt'])if(el.hasAttribute(attr)){const old=el.getAttribute(attr),next=translate(old);if(next!==old)el.setAttribute(attr,next);}
  });
 }
 function start(){
  document.documentElement.lang='id';
  translateText(document.body);
  const observer=new MutationObserver(records=>records.forEach(record=>{
   if(record.type==='characterData'){const n=record.target,p=n.parentElement;if(p&&!/^(SCRIPT|STYLE|CODE|PRE|TEXTAREA|INPUT|OPTION)$/i.test(p.tagName)){const next=translate(n.nodeValue);if(next!==n.nodeValue)n.nodeValue=next;}}
   record.addedNodes?.forEach(node=>{if(node.nodeType===Node.TEXT_NODE){const p=node.parentElement;if(p&&!/^(SCRIPT|STYLE|CODE|PRE|TEXTAREA|INPUT|OPTION)$/i.test(p.tagName)){const next=translate(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;}}else if(node.nodeType===Node.ELEMENT_NODE)translateText(node);});
  }));
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  window.PBBahasaIndonesia={translate,refresh:()=>translateText(document.body),language:'id'};
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();