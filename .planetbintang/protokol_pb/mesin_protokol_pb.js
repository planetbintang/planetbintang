/* Mesin inti Protokol PB PlanetBintang. Kompatibel dengan API lama. */
(function(global) {
'use strict';
if (global.PB && global.PB.versi) return;
const konfigurasi=Object.freeze({identitas:'PLANETBINTANG',protokol:'PB',versi:'1.2.0',bahasa:'id-ID',repositori:'planetbintang/planetbintang.github.io',cabang:'io',alamatPages:'https://planetbintang.github.io/',alamatCom:'https://planetbintang.com/'});
const lapisan=Object.freeze([
['CORE','SIAP','Identitas dan kendali inti'],['CONNECT','SIAP','Komunikasi antarlayanan'],['AEEA','SIAP','Pengikatan antarmuka'],['DATA','KONTRAK SIAP','Validasi data'],['SECURITY','ATURAN SIAP','Keamanan dan izin minimum'],['API','KERANGKA SIAP','Kontrak layanan'],['RUNTIME','SIAP','Pemantauan peramban'],['AI','BELUM TERHUBUNG','Integrasi AI melalui backend aman'],['SYNC','PEMERIKSAAN SIAP','Pemeriksaan konfigurasi'],['PUBLISH','TARGET IO','Penerbitan GitHub Pages']
].map(x=>Object.freeze({nama:x[0],status:x[1],tujuan:x[2]})));
const layanan=new Map(),pendengar=new Map();
const alias=Object.freeze({'planetbintang':konfigurasi.alamatPages,'planetbintang.github.io':konfigurasi.alamatPages,'planetbintang.com':konfigurasi.alamatCom,'com.planetbintang':konfigurasi.alamatCom});
function teks(v,n){if(typeof v!=='string'||!v.trim())throw new TypeError(n+' harus berupa teks.');return v.trim();}
function segmenJalur(path){const hasil=[];for(const raw of String(path||'').replace(/\\/g,'/').split('/')){if(!raw||raw==='.'||raw===':'||raw.toLowerCase()==='.com')continue;let s;try{s=decodeURIComponent(raw);}catch(_){throw new TypeError('Pengodean jalur PB tidak sah.');}if(s==='..'||s.includes('/')||s.includes('\\')||/[\u0000-\u001f]/.test(s))throw new Error('Alamat PB tidak mengizinkan lintasan keluar dari akar.');hasil.push(s);}return hasil;}
function uraiAlamat(input){
 const asal=teks(input,'Alamat PB');if(asal.length>2048)throw new RangeError('Alamat PB melebihi 2.048 karakter.');
 const polos=asal.toLowerCase();
 if(['. ',': ',' .', ' :'].includes(polos))throw new TypeError('Penanda akar tidak sah.');
 if(['.',':','pb://','pb:','planetbintang','planetbintang/','planetbintang/planetbintang.github.io','planetbintang.github.io'].includes(polos))return Object.freeze({sah:true,skema:'pb',akar:true,domain:'planetbintang.github.io',tujuan:konfigurasi.alamatPages,jalur:'',alamatTujuan:konfigurasi.alamatPages});
 if(['planetbintang.com','com.planetbintang'].includes(polos))return Object.freeze({sah:true,skema:'pb',akar:true,domain:'planetbintang.com',tujuan:konfigurasi.alamatCom,jalur:'',alamatTujuan:konfigurasi.alamatCom});
 let nama='',path='',search='',hash='';
 let nilai=asal.replace(/^web\+pb:\/\//i,'pb://');
 if(/^https?:\/\//i.test(nilai)){
  let u;try{u=new URL(nilai);}catch(_){throw new TypeError('Alamat web tidak sah.');}
  if(u.protocol!=='https:')throw new Error('Alamat resmi PB wajib menggunakan HTTPS.');
  if(u.username||u.password||u.port)throw new Error('Kredensial dan port khusus ditolak.');
  nama=u.hostname.toLowerCase();path=u.pathname;search=u.search;hash=u.hash;
 }else{
  const isi=nilai.replace(/^pb:\/\//i,'').replace(/^pb:/i,'');
  const m=isi.match(/^([^/?#]+)(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/);
  if(!m)throw new TypeError('Format alamat PB tidak dikenal.');
  nama=m[1].toLowerCase();path=m[2]||'';search=m[3]?'?'+m[3]:'';hash=m[4]?'#'+m[4]:'';
  if(nama.includes('@')||nama.includes(':'))throw new Error('Kredensial dan port khusus ditolak.');
  if(nama==='planetbintang'&&path.toLowerCase().startsWith('planetbintang.github.io'))path=path.slice('planetbintang.github.io'.length);
  if(nama==='planetbintang'&&path.toLowerCase().startsWith('planetbintang.com')){nama='planetbintang.com';path=path.slice('planetbintang.com'.length);}
  if(!alias[nama]&&/^planetbintang\//i.test(asal)){nama='planetbintang';path=asal.replace(/^planetbintang\//i,'');}
 }
 if(!alias[nama])throw new Error('Identitas PB tidak terdaftar: '+nama);
 const bagian=segmenJalur(path);
 if(bagian.length&&['planetbintang','planetbintang.com'].includes(nama)&&bagian[0].toLowerCase()==='planetbintang.github.io')bagian.shift();
 const tujuan=alias[nama],jalur=bagian.join('/'),alamatTujuan=tujuan+bagian.map(encodeURIComponent).join('/')+search+hash;
 return Object.freeze({sah:true,skema:'pb',akar:bagian.length===0,domain:nama,tujuan,jalur,alamatAsal:asal,alamatTujuan,kueri:search,fragmen:hash});
}
function normalBiner(v){const s=String(v);if(!/^[01]+$/.test(s))throw new TypeError('Bilangan biner hanya boleh berisi 0 dan 1.');return s.replace(/^0+(?=[01])/,'')||'0';}
const nilaiBiner=v=>BigInt('0b'+normalBiner(v));
const biner=Object.freeze({
 normalisasi:normalBiner,
 tambah:(a,b)=>(nilaiBiner(a)+nilaiBiner(b)).toString(2),
 kurang:(a,b)=>{const x=nilaiBiner(a),y=nilaiBiner(b);if(x<y)throw new RangeError('Hasil pengurangan tidak boleh negatif.');return(x-y).toString(2);},
 kali:(a,b)=>(nilaiBiner(a)*nilaiBiner(b)).toString(2),
 bagi:(a,b)=>{const x=nilaiBiner(a),y=nilaiBiner(b);if(y===0n)throw new RangeError('Pembagian dengan nol.');return Object.freeze({hasil:(x/y).toString(2),sisa:(x%y).toString(2)});},
 keDesimal:v=>nilaiBiner(v).toString(10),
 dariDesimal:v=>{if(!/^(0|[1-9]\d*)$/.test(String(v)))throw new TypeError('Bilangan desimal tidak sah.');return BigInt(String(v)).toString(2);}
});
function daftarkanLayanan(data){if(!data||typeof data!=='object')throw new TypeError('Data layanan tidak sah.');const nama=teks(data.nama,'Nama layanan').toUpperCase(),versi=teks(data.versi||'1.0.0','Versi'),status=teks(data.status||'BELUM TERHUBUNG','Status');const item=Object.freeze({nama,versi,status,catatan:typeof data.catatan==='string'?data.catatan:''});layanan.set(nama,item);kirim('layanan:terdaftar',{nama,versi,status});return item;}
function perbaruiStatus(namaMasuk,statusMasuk){const nama=teks(namaMasuk,'Nama').toUpperCase(),status=teks(statusMasuk,'Status'),lama=layanan.get(nama);if(!lama)throw new Error('Layanan '+nama+' belum terdaftar.');const baru=Object.freeze({...lama,status});layanan.set(nama,baru);kirim('layanan:status',{nama,status});return baru;}
function kirim(namaMasuk,data){const nama=teks(namaMasuk,'Peristiwa'),set=pendengar.get(nama);if(!set)return 0;const peristiwa=Object.freeze({nama,waktu:new Date().toISOString(),data:data==null?null:data});set.forEach(fn=>{try{fn(peristiwa);}catch(e){if(global.console)global.console.error('[PB] Pendengar gagal:',e);}});return set.size;}
function dengarkan(namaMasuk,fn){const nama=teks(namaMasuk,'Peristiwa');if(typeof fn!=='function')throw new TypeError('Pendengar harus berupa fungsi.');if(!pendengar.has(nama))pendengar.set(nama,new Set());pendengar.get(nama).add(fn);return()=>{const set=pendengar.get(nama);if(set){set.delete(fn);if(!set.size)pendengar.delete(nama);}};}
function daftarLayanan(){return Array.from(layanan.values(),x=>({...x}));}
function periksa(){return Object.freeze({protokol:'PB',versi:konfigurasi.versi,status:'SIAP',lapisan:lapisan.length,layananTerdaftar:layanan.size,waktuPemeriksaan:new Date().toISOString()});}
const pb=Object.freeze({versi:konfigurasi.versi,konfigurasi,lapisan,biner,uraiAlamat,daftarLayanan,daftarkanLayanan,perbaruiStatus,kirim,dengarkan,periksa});
Object.defineProperty(global,'PB',{value:pb,configurable:false,enumerable:true,writable:false});
function mulai(){const el=global.document&&global.document.getElementById('statusSistem');if(el){if(!el.textContent.includes('PROTOKOL PB'))el.textContent+=' · PROTOKOL PB '+konfigurasi.versi+' SIAP';el.dataset.protokol='PB';}kirim('protokol:siap',periksa());}
if(global.document){if(global.document.readyState==='loading')global.document.addEventListener('DOMContentLoaded',mulai,{once:true});else mulai();}
})(window);
