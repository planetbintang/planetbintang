/**
 * PB Root Bus — bus inti integrasi internal PlanetBintang.
 * Semua koneksi layanan diberikan secara eksplisit oleh backend pemilik.
 * Tidak membuka akses filesystem, jaringan, atau rahasia dari browser.
 */
const DEFAULTS=Object.freeze({maxPayloadBytes:1048576,requestTimeoutMs:15000,requireCapability:true});
const namaAman=value=>typeof value==="string"&&/^[a-z][a-z0-9._-]{1,63}$/i.test(value);
const ukuran=value=>new TextEncoder().encode(JSON.stringify(value??{})).byteLength;
const hasilGagal=(code,message,requestId=null)=>({ok:false,requestId,error:{code,message}});
export class PBRootBus{
 #router;#config;#components=new Map();#started=false;#sequence=0;
 constructor({router,config={}}={}){
  if(!router||typeof router.dispatch!=="function")throw new TypeError("PB Root Bus memerlukan PBRouter yang valid.");
  this.#router=router;this.#config={...DEFAULTS,...config};
  if(!Number.isInteger(this.#config.maxPayloadBytes)||this.#config.maxPayloadBytes<1024)throw new TypeError("Batas muatan Root Bus tidak valid.");
  if(!Number.isInteger(this.#config.requestTimeoutMs)||this.#config.requestTimeoutMs<100)throw new TypeError("Batas waktu Root Bus tidak valid.");
 }
 daftarkanKomponen({id,jenis,alamat,kapabilitas=[],status="aktif"}={}){
  if(!namaAman(id)||!namaAman(jenis))throw new TypeError("Identitas komponen PB tidak valid.");
  if(typeof alamat!=="string"||!alamat.startsWith("pb://"))throw new TypeError("Alamat komponen harus menggunakan pb://.");
  if(!Array.isArray(kapabilitas)||kapabilitas.some(x=>!namaAman(x)))throw new TypeError("Daftar kapabilitas tidak valid.");
  if(this.#components.has(id))throw new Error("Komponen sudah terdaftar: "+id);
  const item=Object.freeze({id,jenis,alamat,kapabilitas:Object.freeze([...kapabilitas]),status,terdaftarPada:new Date().toISOString()});
  this.#components.set(id,item);
  return ()=>this.#components.delete(id);
 }
 mulai(){this.#started=true;return this.status();}
 hentikan(){this.#started=false;return this.status();}
 daftar(){return [...this.#components.values()].map(x=>({...x,kapabilitas:[...x.kapabilitas]}));}
 status(){return {sistem:"PB Root Bus",pusat:"PLANETBINTANG",protokol:"PB/1.0",mode:"internal-integration",aktif:this.#started,jumlahKomponen:this.#components.size,komponen:this.daftar()};}
 async kirim(alamat,payload={},principal=null){
  const requestId="pbroot_"+Date.now().toString(36)+"_"+(++this.#sequence).toString(36);
  if(!this.#started)return hasilGagal("PB_ROOT_BUS_STOPPED","PB Root Bus belum dijalankan.",requestId);
  if(typeof alamat!=="string"||!alamat.startsWith("pb://"))return hasilGagal("PB_SCHEME_REQUIRED","Komunikasi internal wajib menggunakan pb://.",requestId);
  try{if(ukuran(payload)>this.#config.maxPayloadBytes)return hasilGagal("PB_PAYLOAD_TOO_LARGE","Muatan melebihi batas konfigurasi.",requestId);}catch{return hasilGagal("PB_PAYLOAD_INVALID","Muatan tidak dapat diserialisasi.",requestId);}
  if(this.#config.requireCapability&&(!principal||!Array.isArray(principal.capabilities)))return hasilGagal("PB_PRINCIPAL_REQUIRED","Identitas dan kapabilitas pemanggil wajib tersedia.",requestId);
  let timer;
  try{
   const batas=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("PB_TIMEOUT")),this.#config.requestTimeoutMs)});
   const operasi=this.#router.dispatch(alamat,{...payload,pbRootRequestId:requestId},{...principal});
   return await Promise.race([operasi,batas]);
  }catch(error){return hasilGagal(error.message==="PB_TIMEOUT"?"PB_TIMEOUT":"PB_DISPATCH_FAILED",error.message==="PB_TIMEOUT"?"Waktu pemrosesan PB habis.":"Pengiriman melalui PB Router gagal.",requestId);}
  finally{clearTimeout(timer);}
 }
}
export function buatPBRootBus(options){return new PBRootBus(options);}
