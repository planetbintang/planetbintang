// Kernel simbolik √OS. Tiga lensa pemrosesan: IK:IQ, EK:EQ, SK:SQ.
// Ini model heuristik transparan, bukan klaim kesadaran atau kecerdasan manusia.
const AXES={
 IK:{label:"IK : IQ",name:"Kecerdasan Informasi & Nalar",description:"Mengurai fakta masukan, struktur, hubungan, syarat, dan konsistensi."},
 EK:{label:"EK : EQ",name:"Kecerdasan Emosi & Konteks",description:"Mengenali nada bahasa dan konteks interaksi agar respons antarmuka sesuai."},
 SK:{label:"SK : SQ",name:"Kecerdasan Signifikansi & Tujuan",description:"Mengenali tujuan, nilai, prioritas, dan arah instruksi."}
};
const WORDS={
 emotion:{positif:["terima kasih","senang","bagus","berhasil","suka","tolong","mohon","baik"],negative:["marah","kecewa","sedih","takut","gagal","buruk","bingung","sulit","galat","kesalahan"],urgent:["sekarang","segera","darurat","cepat","langsung","prioritas"]},
 purpose:{learn:["jelaskan","pelajari","pahami","pengetahuan","arti","makna"],build:["buat","bangun","tambah","integrasikan","kembangkan","rancang"],care:["aman","aksesibilitas","privasi","pengguna","bantu","adil"],quality:["benar","valid","akurat","lengkap","fungsi","kualitas"]}
};
const has=(text,terms)=>terms.filter(term=>text.includes(term));
function emit(onStep,step,detail,data={}){onStep?.({step,detail,at:new Date().toISOString(),...data})}
export function processSymbolicOS(prompt,wordResult,onStep,logicResolution={}){
 const text=String(prompt||"").toLocaleLowerCase("id-ID");
 emit(onStep,"√ · Sinkronisasi simbolik","Kernel √ menerima hasil mesin KATA dan menyatukannya dengan katalog komponen.");
 const logic=wordResult.logic||{};
 const actionWords=logic.intent||[];
 const objects=logic.objects||[];
 const known=wordResult.stats?.known||0,total=wordResult.stats?.total||0;
 const unknown=wordResult.stats?.unknown||0;
 const negated=!!logic.negated;
 const conditions=logic.conditions||[];
 const iqScore=Math.min(100,Math.round((total?known/total:0)*45+Math.min(actionWords.length,3)*12+Math.min(objects.length,5)*5+(conditions.length?10:0)));
 const emotional={positive:has(text,WORDS.emotion.positif),negative:has(text,WORDS.emotion.negative),urgent:has(text,WORDS.emotion.urgent)};
 const tone=emotional.negative.length?"Perlu respons suportif":emotional.urgent.length?"Prioritas tinggi":emotional.positive.length?"Nada positif":"Netral / belum cukup sinyal";
 const eqScore=Math.min(100,35+emotional.positive.length*12+emotional.negative.length*10+emotional.urgent.length*15);
 const purpose={learning:has(text,WORDS.purpose.learn),building:has(text,WORDS.purpose.build),care:has(text,WORDS.purpose.care),quality:has(text,WORDS.purpose.quality)};
 const purposeCount=Object.values(purpose).reduce((n,a)=>n+a.length,0);
 const sqScore=Math.min(100,30+purposeCount*12+(objects.length?10:0)+(actionWords.length?10:0));
 const axes=[
  {key:"IK",...AXES.IK,score:iqScore,signals:[...actionWords,...objects].slice(0,8),status:unknown>0?"Ada kata yang perlu diperkaya kamus":"Struktur kata terpetakan"},
  {key:"EK",...AXES.EK,score:eqScore,signals:[...emotional.positive,...emotional.negative,...emotional.urgent],status:tone},
  {key:"SK",...AXES.SK,score:sqScore,signals:Object.values(purpose).flat().slice(0,8),status:purposeCount?"Tujuan instruksi terdeteksi":"Tujuan perlu diperjelas"}
 ];
 const categoryRules=[
  {terms:["tombol","button","aksi"],category:"√AEEA_TOMBOL_DAN_AKSI",base:"button"},
  {terms:["formulir","input","masuk","login","registrasi","daftar","akun"],category:"√AEEA_FORMULIR_DAN_INPUT",base:"text_input"},
  {terms:["menu","navigasi","halaman"],category:"√AEEA_NAVIGASI",base:"menu"},
  {terms:["kartu","panel","dashboard"],category:"√AEEA_KARTU_PANEL_DAN_SURFACE",base:"card"},
  {terms:["tabel","daftar","list"],category:"√AEEA_TABEL_DAN_DAFTAR",base:"data_table"},
  {terms:["grafik","chart","visualisasi"],category:"√AEEA_CHART_DAN_VISUALISASI",base:"chart"},
  {terms:["modal","dialog","popup"],category:"√AEEA_MODAL_POPOVER_TOOLTIP",base:"modal"},
  {terms:["desktop","window","jendela","os"],category:"√AEEA_SHELL_DESKTOP_DAN_WINDOW",base:"window"},
  {terms:["gambar","media","galeri"],category:"√AEEA_MEDIA_DAN_GALERI",base:"gallery"}
 ];
 const matches=categoryRules.filter(rule=>rule.terms.some(term=>text.includes(term)));
 const selected=matches[0]||{category:"√AEEA_POLA_ANTARMUKA",base:"command_center"};
 const intent=actionWords[0]||"analisis";
 const layout={mode:logicResolution.caution||logicResolution.requiresConfirmation||negated?"cautious":emotional.urgent.length?"priority":emotional.negative.length?"supportive":"balanced",density:total>35?"compact":"comfortable",accent:"white-blue",focus:matches.map(m=>m.category)};
 const result={symbol:"√",name:"SIMBOLIKOS",logicResolution,axes,logic:{intent,objects,conditions,negated,connectors:logic.connectors||[]},emotion:{tone,signals:emotional},purpose,layout,component:{category:selected.category,base:selected.base,variant:"dasar"},confidence:{known,total,unknown,ratio:total?Number((known/total).toFixed(2)):0},explanation:"√ menyatukan hasil KATA dengan tiga lensa heuristik IK:IQ, EK:EQ, dan SK:SQ untuk memilih komponen dan profil tampilan. Skor menunjukkan kekuatan sinyal aturan, bukan pengukuran IQ/EQ/SQ manusia."};
 emit(onStep,"IK : IQ · Nalar","Memeriksa struktur token, aksi, objek, syarat, dan konsistensi.",{score:iqScore});
 emit(onStep,"EK : EQ · Konteks","Mengenali nada bahasa dan sinyal prioritas untuk menyesuaikan interaksi.",{tone,score:eqScore});
 emit(onStep,"SK : SQ · Tujuan","Mengurai arah, nilai, dan maksud instruksi.",{score:sqScore});
 emit(onStep,"Katalog → √ · Pemilihan komponen","Mencari modul nyata dalam ISI_KOMPONEN berdasarkan maksud prompt.",{category:selected.category,base:selected.base});
 emit(onStep,"√OS · Profil tampilan","Menyusun profil antarmuka putih-biru sesuai konteks dan tujuan.",{layout});
 return result;
}
export const SYMBOLIC_AXES=AXES;
