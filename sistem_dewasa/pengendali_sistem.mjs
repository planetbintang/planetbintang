// Pengendali terpadu empat kerangka DEWASA
// Titik masuk untuk menjalankan situs, runtime, panel, dan penyimpanan data.

import { buatRuntime } from "./dewasanya/inti/mesin_runtime.mjs";
import { buatMesinKueri } from "./dewasadql/inti/mesin_kueri.mjs";
import { buatSitus } from "./dewasweb/inti/mesin_situs.mjs";
import { buatPanel } from "./dewasapanel/inti/panel_administrasi.mjs";

export async function jalankanSistem({
  alamat="127.0.0.1",
  port=3000,
  tokenAdministrasi=process.env.DEWASA_TOKEN
}={}) {
  if(!tokenAdministrasi) throw new Error("DEWASA_TOKEN wajib ditetapkan sebelum sistem dijalankan.");
  const runtime=buatRuntime();
  const data=buatMesinKueri();
  data.buatTabel("akun",["id","nama","peran","aktif"],{kunci:"id"});
  data.buatTabel("situs",["id","judul","alamat","aktif"],{kunci:"id"});
  data.buatTabel("catatan",["id","jenis","isi","waktu"],{kunci:"id"});

  const situs=buatSitus({nama:"DEWASAWEB"});
  const panel=buatPanel({runtime,mesinData:data,token:tokenAdministrasi});
  panel.pasang(situs);
  situs.get("/",async k=>{
    k.hasil={nama:"DEWASA",status:"aktif",kerangka:["DEWASAWEB","DEWASANYA","DEWASAPANEL","DEWASADQL"],waktu:new Date().toISOString()};
  });
  situs.get("/kesehatan",async k=>{k.hasil=panel.kesehatan();});

  runtime.daftarkan("mesin_data",async()=>data);
  runtime.daftarkan("panel_administrasi",async()=>panel,{bergantung:["mesin_data"]});
  runtime.daftarkan("layanan_situs",async()=>{
    const alamatAktif=await situs.dengarkan({alamat,port});
    return {situs,alamat:alamatAktif,tutup:()=>situs.tutup()};
  },{bergantung:["panel_administrasi"]});

  await runtime.mulai();
  const layanan=runtime.layanan("layanan_situs");
  return {
    alamat:layanan.alamat,
    runtime,
    data,
    panel,
    situs,
    async tutup(){await runtime.hentikan();}
  };
}

if(import.meta.url===new URL(process.argv[1]||"", "file:").href) {
  try {
    const sistem=await jalankanSistem();
    console.log("Sistem DEWASA aktif pada",sistem.alamat);
    const berhenti=async()=>{await sistem.tutup();process.exit(0);};
    process.once("SIGINT",berhenti);
    process.once("SIGTERM",berhenti);
  } catch(kesalahan) {
    console.error("Sistem DEWASA gagal dijalankan:",kesalahan.message);
    process.exitCode=1;
  }
}
