// Panel administrasi DEWASAPANEL
// Menghubungkan pemeriksaan kesehatan, runtime, dan mesin data melalui kendali akses.

import { timingSafeEqual, createHash } from "node:crypto";

export class PanelAdministrasi {
  constructor({runtime,mesinData,token,pencatat=console}={}) {
    if(!runtime) throw new TypeError("Runtime wajib dihubungkan.");
    if(!mesinData) throw new TypeError("Mesin data wajib dihubungkan.");
    if(typeof token!=="string"||token.length<24) throw new TypeError("Token administrasi minimal 24 karakter.");
    this.runtime=runtime; this.mesinData=mesinData; this.token=token; this.pencatat=pencatat; this.riwayat=[];
  }

  pasang(situs) {
    situs.gunakan(async(konteks,lanjut)=>{
      if(konteks.url.pathname.startsWith("/administrasi/")) {
        if(!this.#sah(konteks.permintaan.headers.authorization)) {
          konteks.status=401; konteks.hasil={kesalahan:"Akses administrasi ditolak."}; return;
        }
        konteks.administrator=true;
      }
      await lanjut();
    });

    situs.get("/administrasi/kesehatan",async k=>{k.hasil=this.kesehatan();});
    situs.get("/administrasi/runtime",async k=>{k.hasil=this.runtime.ringkasan();});
    situs.get("/administrasi/data",async k=>{k.hasil=this.mesinData.ringkasan();});
    situs.get("/administrasi/riwayat",async k=>{k.hasil=this.riwayat.slice(-100);});
    situs.post("/administrasi/data/:tabel",async k=>{
      if(!k.badan||typeof k.badan!=="object"||Array.isArray(k.badan)) {k.status=400;k.hasil={kesalahan:"Badan permintaan harus berupa objek."};return;}
      try {const hasil=this.mesinData.tambah(k.parameter.tabel,k.badan);this.#catat("data.tambah",{tabel:k.parameter.tabel});k.status=201;k.hasil={berhasil:true,data:hasil};}
      catch(e){k.status=400;k.hasil={kesalahan:e.message};}
    });
    return situs;
  }

  kesehatan() {
    return {nama:"DEWASAPANEL",status:"aktif",waktu:new Date().toISOString(),runtime:this.runtime.ringkasan().berjalan?"aktif":"berhenti",jumlahTabel:this.mesinData.ringkasan().length};
  }

  #sah(header) {
    const nilai=String(header||"");
    if(!nilai.startsWith("Bearer ")) return false;
    const a=Buffer.from(createHash("sha256").update(nilai.slice(7)).digest("hex"));
    const b=Buffer.from(createHash("sha256").update(this.token).digest("hex"));
    return a.length===b.length&&timingSafeEqual(a,b);
  }

  #catat(peristiwa,rincian) {
    this.riwayat.push({peristiwa,rincian,waktu:new Date().toISOString()});
    if(this.riwayat.length>1000) this.riwayat.shift();
    this.pencatat.info?.("Catatan administrasi:",peristiwa);
  }
}

export function buatPanel(pilihan) { return new PanelAdministrasi(pilihan); }
