import {processWords} from "../ISI_KOMPONEN/SISTEM_KATA/mesin-kata.js";
import {processSymbolicOS} from "../ISI_KOMPONEN/SIMBOLIKOS/kernel-simbolik.js";
import {LOGISI_LOGIKA} from "../ISI_KOMPONEN/LOGISI_LOGIKA/mesin-logisi.js";
import {searchKnowledge,getKnowledgeStatus} from "../PEMBANGUNAN_OTOMATIS_BERFUNGSI/_PENGETAHUAN/mesin-pengetahuan.js";
import {planCoreAction} from "../ISI_KOMPONEN/mesin-otomatis.js";
import {listComponents} from "../../peba/catalog.js";

const $=id=>document.getElementById(id);
const form=$("prompt-form"),promptBox=$("prompt"),conversation=$("conversation"),send=$("send");
const history=[];
const knowledgeStatus=getKnowledgeStatus();
$("knowledge-state").textContent=knowledgeStatus.records+" catatan";
$("peba-state").textContent="Terhubung";
const esc=s=>String(s??"");
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=esc(text);return node;}
function addUser(text){const turn=el("article","turn user"),bubble=el("div","bubble",text);turn.append(bubble);conversation.append(turn);}
function addAssistant(prompt,result,symbolic,logic,knowledge,steps){
 const turn=el("article","turn assistant"),bubble=el("div","bubble"),heading=el("div","answer-title","√ · JAWABAN AI TER");bubble.append(heading);
 const intent=(result.logic.intent||[]).filter(x=>x!=="belum terdeteksi");
 const objects=result.logic.objects||[],conditions=result.logic.conditions||[];
 const primary=el("div","answer-section");primary.append(el("b","","Jawaban inti"));
 let summary="";
 if(knowledge.length){summary=knowledge.slice(0,3).map(x=>x.content).join(" ");}else{
  summary="Instruksi berhasil diproses oleh sistem √. ";
  summary+="Aksi yang terdeteksi: "+(intent.join(", ")||"belum teridentifikasi")+". ";
  summary+="Objek atau konsep: "+(objects.slice(0,8).join(", ")||"belum teridentifikasi")+". ";
  if(conditions.length)summary+="Syarat atau urutan: "+conditions.join(", ")+". ";
  summary+="Belum ditemukan referensi pengetahuan lokal yang cukup untuk menyusun jawaban faktual lebih jauh.";
 }
 primary.append(el("p","",summary));bubble.append(primary);
 const structure=el("div","answer-section");structure.append(el("b","","Hasil analisis √"));
 const ul=el("ul");[
  "Operasi: "+logic.operation,
  "Aksi: "+(intent.join(", ")||"belum terdeteksi"),
  "Objek: "+(objects.slice(0,10).join(", ")||"belum terdeteksi"),
  "Syarat/negasi: "+(conditions.join(", ")||"tidak terdeteksi"),
  "Profil: "+symbolic.layout.mode+" · "+symbolic.layout.density+" · "+symbolic.layout.accent
 ].forEach(x=>ul.append(el("li","",x)));structure.append(ul);bubble.append(structure);
 const catalogNames=listComponents(symbolic.component.category);const selectedComponent=catalogNames.includes(symbolic.component.base+"_dasar")?symbolic.component.base+"_dasar":catalogNames.find(name=>name.endsWith("_dasar"))||"belum tersedia";
 const componentSection=el("div","answer-section");componentSection.append(el("b","","Komponen PEBA yang dipetakan"),el("p","",symbolic.component.category+" / "+selectedComponent));bubble.append(componentSection);
 const axes=el("div","answer-section");axes.append(el("b","","Tiga lensa simbolik"));
 const axisText=symbolic.axes.map(a=>a.label+" "+a.score+"/100 — "+a.status).join(" · ");
 axes.append(el("p","",axisText+" (skor heuristik, bukan pengukuran kecerdasan manusia)."));bubble.append(axes);
 const process=el("div","answer-section");process.append(el("b","","Tahapan yang dijalankan"));
 const stepsList=el("ul");steps.slice(0,12).forEach(s=>stepsList.append(el("li","",s.step+" — "+s.detail)));process.append(stepsList);bubble.append(process);
 if(knowledge.length){const refs=el("div","answer-section");refs.append(el("b","","Referensi _PENGETAHUAN"));
  const sourceList=el("div","sources");knowledge.forEach(item=>{const card=el("div","source");card.append(el("b","",item.title),el("p","",item.content),el("small","", "Sumber: "+item.source+" · "+item.status+" · kecocokan "+item.score));sourceList.append(card);});refs.append(sourceList);bubble.append(refs);
 }else{const note=el("div","answer-section");note.append(el("b","","Batas jawaban"),el("p","","Tidak ada sumber lokal yang cocok. AI TER tidak menyajikan dugaan sebagai fakta. Tambahkan materi tepercaya ke folder _PENGETAHUAN untuk memperluas cakupan jawaban."));bubble.append(note);}
 const actions=el("div","answer-actions"),copy=el("button","","Salin jawaban"),again=el("button","","Gunakan prompt lagi");
 copy.type=again.type="button";copy.addEventListener("click",()=>{const text=[summary,"Analisis: "+axisText,"Sumber: "+knowledge.map(k=>k.title+" ("+k.source+")").join("; ")].join("\n\n");navigator.clipboard?.writeText(text).then(()=>copy.textContent="Tersalin").catch(()=>copy.textContent="Salin tidak tersedia");});
 again.addEventListener("click",()=>{promptBox.value=prompt;promptBox.focus();});actions.append(copy,again);bubble.append(actions);
 turn.append(bubble,el("div","meta","√ selesai · "+result.stats.total+" token · "+knowledge.length+" referensi"));conversation.append(turn);
}
function updateAxes(symbolic){const keys=["ik","ek","sk"];symbolic.axes.forEach((axis,i)=>{$(keys[i]+"-score").textContent=axis.score+"/100";$(keys[i]+"-bar").style.width=axis.score+"%";});}
function renderFailure(message){const turn=el("article","turn assistant"),bubble=el("div","bubble");bubble.append(el("div","answer-title","√ · Pemrosesan tidak selesai"),el("p","",message));turn.append(bubble);conversation.append(turn);}
function processPrompt(text){
 const steps=[],log=s=>steps.push(s);
 const wordResult=processWords(text,log);
 const knowledge=searchKnowledge(text,wordResult.tokens,5);
 const logic=LOGISI_LOGIKA.resolve({text,logic:wordResult.logic});
 const symbolic=processSymbolicOS(text,wordResult,log,logic);
 const plan=planCoreAction(text);
 return {wordResult,knowledge,logic,symbolic,plan,steps};
}
form.addEventListener("submit",event=>{
 event.preventDefault();const text=promptBox.value.trim();if(!text)return;
 send.disabled=true;$("kernel-state").textContent="√ sedang memproses prompt";$("run-status").textContent="√ memproses...";addUser(text);
 try{
  const out=processPrompt(text),{wordResult,knowledge,logic,symbolic,plan,steps}=out;
  $("kata-state").textContent=wordResult.stats.known+" kata dikenal";
  $("logic-state").textContent=logic.operation;
  $("symbol-state").textContent="3 lensa aktif";
  $("knowledge-state").textContent=knowledge.length+" cocok";
  updateAxes(symbolic);
  addAssistant(text,wordResult,symbolic,logic,knowledge,steps);
  $("kernel-state").textContent="√ pemrosesan selesai";
  $("run-status").textContent="√ selesai · "+(plan.action==="analyze"?"analisis jawaban":"instruksi terpetakan");
  $("token-status").textContent=wordResult.stats.total+" token · "+knowledge.length+" referensi";
  history.push({prompt:text,at:new Date().toISOString(),tokens:wordResult.stats.total,refs:knowledge.length});
  try{localStorage.setItem("sqrt-ai-ter-history",JSON.stringify(history.slice(-30)));}catch{}
  promptBox.value="";
 }catch(error){$("kernel-state").textContent="Terjadi galat";$("run-status").textContent="√ galat";renderFailure("Pemrosesan mengalami kendala: "+error.message);}
 finally{send.disabled=false;conversation.scrollTop=conversation.scrollHeight;}
});
promptBox.addEventListener("keydown",event=>{if(event.key==="Enter"&&(event.ctrlKey||event.metaKey)){event.preventDefault();form.requestSubmit();}});
$("reset-prompt").addEventListener("click",()=>{promptBox.value="";promptBox.focus();});
$("clear-chat").addEventListener("click",()=>{conversation.replaceChildren();const welcome=el("div","welcome-message");welcome.append(el("span","welcome-icon","√"));const body=el("div");body.append(el("b","","Percakapan baru"),el("p","","AI TER siap menerima prompt berikutnya. Riwayat lokal tersimpan terpisah dari percakapan ini."));welcome.append(body);conversation.append(welcome);$("run-status").textContent="√ menunggu prompt";$("token-status").textContent="0 token diproses";});
document.querySelectorAll("[data-prompt]").forEach(button=>button.addEventListener("click",()=>{promptBox.value=button.dataset.prompt;promptBox.focus();}));
