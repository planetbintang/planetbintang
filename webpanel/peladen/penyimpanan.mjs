/* Penyimpanan data WebPanel dengan penulisan atomik dan validasi nama koleksi. */
import fs from "node:fs/promises";
import path from "node:path";
const koleksiDiizinkan = new Set(["situs","domain","dns","sertifikat","aplikasi","layanan","jadwal","basisdata","berkas","ftp","email","keamanan","cadangan","catatan","pengguna","tagihan"]);
export class Penyimpanan {
  constructor(direktori) { this.direktori = direktori; }
  periksa(nama) {
    if (!koleksiDiizinkan.has(nama)) throw Object.assign(new Error("Koleksi tidak diizinkan."), {status:400});
    return path.join(this.direktori, nama + ".db");
  }
  async siapkan() { await fs.mkdir(this.direktori, {recursive:true}); }
  async baca(nama) {
    const berkas=this.periksa(nama);
    try { const isi=await fs.readFile(berkas,"utf8"); const nilai=JSON.parse(isi); return Array.isArray(nilai)?nilai:[]; }
    catch(e) { if(e.code==="ENOENT") return []; throw new Error("Berkas data rusak: "+nama); }
  }
  async tulis(nama, nilai) {
    if(!Array.isArray(nilai)) throw Object.assign(new Error("Data harus berupa daftar."),{status:400});
    const tujuan=this.periksa(nama), sementara=tujuan+".sementara";
    await fs.writeFile(sementara, JSON.stringify(nilai,null,2)+"\n",{encoding:"utf8",mode:0o600});
    await fs.rename(sementara,tujuan);
    return nilai;
  }
}
