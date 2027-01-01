/** Mesin PlanetBintang: IndexedDB, cadangan lokal, REST, dan GraphQL. */
const baku={basisData:"planetbintang",versi:1,tabel:"rekaman",batasWaktu:15000,tajuk:{"Content-Type":"application/json","Accept":"application/json"}};
const sahkan=id=>{if(typeof id!=="string"||!/^[a-zA-Z0-9_:.]{1,180}$/.test(id))throw TypeError("Pengenal tidak sah.");return id;};
const salin=data=>{if(data===undefined)throw TypeError("Data wajib diisi.");return JSON.parse(JSON.stringify(data));};
const idBaru=()=>crypto.randomUUID?.()||"pb_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2);
export class PenyimpananPlanetBintang{
 constructor(opsi={}){this.p={...baku,...opsi};this.db=null;this.kunci=this.p.basisData+":"+this.p.tabel;}
 async buka(){if(!indexedDB||this.db)return this;this.db=await new Promise((ok,no)=>{const r=indexedDB.open(this.p.basisData,this.p.versi);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(this.p.tabel))r.result.createObjectStore(this.p.tabel,{keyPath:"id"});};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});return this;}
 cadangan(){try{return JSON.parse(localStorage.getItem(this.kunci)||"[]");}catch{return [];}}
 simpanCadangan(a){localStorage.setItem(this.kunci,JSON.stringify(a));}
 async buat(data){const x={...salin(data),id:data?.id?sahkan(data.id):idBaru(),dibuat_pada:new Date().toISOString(),diperbarui_pada:new Date().toISOString()};await this.buka();if(!this.db){const a=this.cadangan();if(a.some(v=>v.id===x.id))throw Error("ID sudah digunakan.");a.push(x);this.simpanCadangan(a);return x;}return new Promise((ok,no)=>{const t=this.db.transaction(this.p.tabel,"readwrite");t.objectStore(this.p.tabel).add(x);t.oncomplete=()=>ok(x);t.onerror=()=>no(t.error);});}
 async daftar(){await this.buka();if(!this.db)return this.cadangan();return new Promise((ok,no)=>{const r=this.db.transaction(this.p.tabel).objectStore(this.p.tabel).getAll();r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>no(r.error);});}
 async ambil(id){id=sahkan(id);await this.buka();if(!this.db)return this.cadangan().find(x=>x.id===id)||null;return new Promise((ok,no)=>{const r=this.db.transaction(this.p.tabel).objectStore(this.p.tabel).get(id);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error);});}
 async ubah(id,data){id=sahkan(id);const lama=await this.ambil(id);if(!lama)throw Error("Data tidak ditemukan.");const x={...lama,...salin(data),id,dibuat_pada:lama.dibuat_pada,diperbarui_pada:new Date().toISOString()};await this.buka();if(!this.db){this.simpanCadangan(this.cadangan().map(v=>v.id===id?x:v));return x;}return new Promise((ok,no)=>{const t=this.db.transaction(this.p.tabel,"readwrite");t.objectStore(this.p.tabel).put(x);t.oncomplete=()=>ok(x);t.onerror=()=>no(t.error);});}
 async hapus(id){id=sahkan(id);if(!await this.ambil(id))return false;await this.buka();if(!this.db){this.simpanCadangan(this.cadangan().filter(v=>v.id!==id));return true;}return new Promise((ok,no)=>{const t=this.db.transaction(this.p.tabel,"readwrite");t.objectStore(this.p.tabel).delete(id);t.oncomplete=()=>ok(true);t.onerror=()=>no(t.error);});}
 tutup(){this.db?.close();this.db=null;}
}
export class KlienApiPlanetBintang{
 constructor(opsi={}){this.p={...baku,...opsi};}
 async minta(url,metode="GET",data,opsi={}){if(!url)throw Error("Alamat layanan belum diatur.");const c=new AbortController(),timer=setTimeout(()=>c.abort(),opsi.batasWaktu||this.p.batasWaktu);try{const r=await fetch(url,{method:metode,headers:{...this.p.tajuk,...opsi.tajuk},body:data===undefined?undefined:JSON.stringify(data),signal:c.signal,credentials:opsi.kredensial||"same-origin"});const teks=await r.text();let hasil=null;try{hasil=teks?JSON.parse(teks):null;}catch{hasil=teks;}if(!r.ok){const e=Error(hasil?.pesan||hasil?.message||"Permintaan gagal: "+r.status);e.status=r.status;e.data=hasil;throw e;}return hasil;}finally{clearTimeout(timer);}}
 daftar(url){return this.minta(url,"GET");} ambil(url,id){return this.minta(url.replace(/\/$/,"")+"/"+encodeURIComponent(sahkan(id)),"GET");}
 buat(url,data){return this.minta(url,"POST",salin(data));} ubah(url,id,data){return this.minta(url.replace(/\/$/,"")+"/"+encodeURIComponent(sahkan(id)),"PUT",salin(data));}
 perbarui(url,id,data){return this.minta(url.replace(/\/$/,"")+"/"+encodeURIComponent(sahkan(id)),"PATCH",salin(data));}
 hapus(url,id){return this.minta(url.replace(/\/$/,"")+"/"+encodeURIComponent(sahkan(id)),"DELETE");}
 graphql(url,query,variables={},operationName){return this.minta(url,"POST",{query,variables,operationName});}
}
export const penyimpananPlanetBintang=new PenyimpananPlanetBintang();
export const apiPlanetBintang=new KlienApiPlanetBintang();
