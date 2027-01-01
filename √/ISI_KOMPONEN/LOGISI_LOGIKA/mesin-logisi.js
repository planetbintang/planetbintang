// LOGISI_LOGIKA: aturan eksplisit yang menghubungkan bahasa dengan tindakan UI.
export const LOGISI_LOGIKA={
 version:"1.0.0",
 principles:["masukan harus dapat dilacak ke token","kata yang tidak dikenal tidak boleh dianggap fakta","negasi dan syarat dipertahankan","pemilihan komponen harus berasal dari katalog","tampilan mengikuti konteks, tujuan, dan aksesibilitas"],
 resolve({text="",logic={}}={}){
  const source=String(text).toLocaleLowerCase("id-ID");
  const hasAny=terms=>terms.some(term=>source.includes(term));
  const operation=hasAny(["hapus","hilangkan","delete"])?"remove":hasAny(["ubah","edit","perbaiki","update"])?"modify":hasAny(["tambah","buat","bangun","buatkan"])?"create":hasAny(["cari","tampilkan","lihat"])?"read":"analyze";
  const caution=!!logic.negated||hasAny(["jangan","tidak boleh","tanpa","kecuali"]);
  const asksForVisual=hasAny(["tampilan","antarmuka","ui","desain","komponen","menu","desktop","os"]);
  return {operation,caution,asksForVisual,requiresConfirmation:operation==="remove"||caution,traceable:true};
 }
};
