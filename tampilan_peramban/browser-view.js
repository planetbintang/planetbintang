(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const state={z:10,active:"chat",tasks:[],files:[],folder:"all",shift:false,stream:null,history:[],confirm:true};
const desktop=$("#bv-desktop"),status=$("#status-message");
const say=(m)=>{status.textContent=m;log(m)};
function log(message){const box=$("#activity-log");if(!box)return;const p=document.createElement("p");p.textContent=new Date().toLocaleTimeString()+" · "+message;box.prepend(p)}
function openWindow(name){const panel=$('[data-panel="'+name+'"]');if(!panel)return;$$(".bv-window").forEach(w=>w.classList.remove("active"));panel.classList.add("open","active");panel.style.zIndex=++state.z;state.active=name;$$(".bv-launch").forEach(b=>b.classList.toggle("active",b.dataset.window===name));say("Jendela "+name+" dibuka")}
function addTask(title){const task={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title,status:"Selesai",time:new Date().toLocaleTimeString()};state.tasks.unshift(task);renderTasks();log("Tugas selesai: "+title);return task}
function renderTasks(){const list=$("#task-list");list.innerHTML=state.tasks.map(t=>'<div class="bv-task-row"><span class="bv-task-state">'+escapeHtml(t.status)+'</span><b>'+escapeHtml(t.title)+'</b><br><small>'+escapeHtml(t.time)+'</small></div>').join("")||'<p class="bv-muted">Belum ada aktivitas pekerjaan.</p>'}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function download(name,content,type="text/plain"){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
// Window manager: focus, minimize, maximize, close, and drag by title bar.
$$(".bv-launch").forEach(b=>b.addEventListener("click",()=>openWindow(b.dataset.window)));
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>openWindow(b.dataset.open)));
desktop.addEventListener("pointerdown",e=>{const w=e.target.closest(".bv-window");if(w){w.style.zIndex=++state.z;$(".bv-window").forEach(x=>x.classList.toggle("active",x===w))}});
$$(".bv-window").forEach(w=>{const head=$(".bv-window-head",w);$("[data-close]",w).addEventListener("click",()=>{w.classList.remove("open","active");say("Jendela ditutup")});$("[data-minimize]",w).addEventListener("click",()=>{w.classList.remove("open","active");say("Jendela diminimalkan")});$("[data-maximize]",w).addEventListener("click",()=>{w.classList.toggle("maximized");w.style.zIndex=++state.z});head.addEventListener("pointerdown",e=>{if(innerWidth<=600||w.classList.contains("maximized")||e.target.closest("button"))return;const rect=w.getBoundingClientRect(),base=desktop.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;head.setPointerCapture(e.pointerId);const move=ev=>{const x=Math.max(0,Math.min(base.width-w.offsetWidth,rect.left-base.left+ev.clientX-sx));const y=Math.max(0,Math.min(base.height-w.offsetHeight,rect.top-base.top+ev.clientY-sy));w.style.left=x+"px";w.style.top=y+"px"};const stop=()=>{head.removeEventListener("pointermove",move);head.removeEventListener("pointerup",stop)};head.addEventListener("pointermove",move);head.addEventListener("pointerup",stop,{once:true})})});
// Chat composer and history. This local UI does not pretend to be connected to a remote AI.
function addMessage(role,text){const p=document.createElement("div");p.className="bv-message "+role;const b=document.createElement("b");b.textContent=role==="user"?"Anda":"BrowserView";const body=document.createElement("p");body.textContent=text;p.append(b,body);$("#chat-messages").append(p);p.scrollIntoView({block:"nearest"})}
$("#chat-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#chat-input"),text=input.value.trim();if(!text)return;addMessage("user",text);input.value="";addTask("Instruksi diterima: "+text.slice(0,72));addMessage("assistant","Instruksi dicatat di ruang kerja lokal. Pilih Browser, Terminal, Code Editor, File Manager, Database, atau API Console untuk menjalankan tindakan terkait. Koneksi model AI eksternal belum dikonfigurasi.");state.history.unshift(text);$("#chat-history").innerHTML=state.history.slice(0,12).map(x=>'<div class="bv-history-item">'+escapeHtml(x.slice(0,42))+'</div>').join("")});
$("#new-chat").addEventListener("click",()=>{$("#chat-messages").innerHTML="";addMessage("assistant","Percakapan baru siap. Apa yang ingin Anda kerjakan?")});
$("#chat-attachment").addEventListener("change",e=>{$("#attachment-label").textContent=[...e.target.files].map(f=>f.name).join(", ")||"Siap menerima instruksi";});
// BrowserView WebView: broad URL support with honest iframe-policy fallback.
const browserHistory=[];
let browserPosition=-1;
const webview=$("#browser-webview");
const viewport=$("#browser-viewport");
const browserNote=$(".bv-browser-note span");
function resolveUrl(v){
  const protocol=window.PBWebViewProtocol;
  if(!protocol){say("PB WebView Protocol belum dimuat.");return ""}
  const result=protocol.resolve(v);
  if(!result.ok){setBrowserNote(result.error||"Alamat tidak valid.");return ""}
  if(result.action==="open-app"){setBrowserNote("PB Protocol · membuka aplikasi "+result.label);return ""}
  if(result.internal)setBrowserNote("PB Protocol · "+result.label+" · "+(result.url||""));
  return result.url;
}
function openPBAppFromAddress(value){
  const protocol=window.PBWebViewProtocol;
  if(!protocol||!/^pb:\/\/app\//i.test(String(value||"").trim()))return false;
  const result=protocol.resolve(value);
  if(!result.ok){setBrowserNote(result.error);say(result.error);return true}
  if(result.action!=="open-app")return false;
  openWindow(result.app);
  setBrowserNote("PB Protocol · aplikasi "+result.label+" aktif");
  say("PB Protocol membuka "+result.label);
  return true;
}
function setBrowserNote(message){if(browserNote)browserNote.textContent=message}
function openCurrentExternal(){
  const url=resolveUrl($("#browser-address").value);
  if(!url)return say("Alamat URL tidak valid.");
  const tab=window.open(url,"_blank","noopener,noreferrer");
  if(!tab)setBrowserNote("Popup diblokir. Izinkan popup atau salin URL untuk membukanya.");
  else setBrowserNote("Halaman dibuka pada tab browser perangkat. Penyematan iframe mengikuti kebijakan situs tujuan.");
}
function showWebPage(url,remember=true){
  if(!url)return;
  if(remember){browserHistory.splice(browserPosition+1);browserHistory.push(url);browserPosition=browserHistory.length-1}
  $("#browser-address").value=url;
  webview.classList.add("is-loading");
  viewport.classList.add("has-page");
  webview.src=url;
  setBrowserNote("Memuat "+new URL(url).hostname+". Jika situs menolak iframe, gunakan Buka tab baru untuk akses penuh.");
  say("Memuat halaman: "+url);
  log("WebView membuka "+url);
  $("#browser-back").disabled=browserPosition<=0;
  $("#browser-forward").disabled=browserPosition>=browserHistory.length-1;
}
$("#browser-form").addEventListener("submit",e=>{
  e.preventDefault();
  const address=$("#browser-address").value;
  if(openPBAppFromAddress(address))return;
  const url=resolveUrl(address);
  if(url)showWebPage(url);else say("Alamat URL tidak valid. Hanya HTTP, HTTPS, dan perintah PB yang didukung.");
});
$("#browser-open-modal").addEventListener("click",()=>{
  const url=resolveUrl($("#browser-address").value);
  if(!url)return say("Alamat URL tidak valid.");
  try{
    const host=window.parent;
    if(host!==window&&host.PBApplicationWindows?.openExternal){
      host.PBApplicationWindows.openExternal(url,"PB Site Viewer · "+new URL(url).hostname);
      return;
    }
  }catch{}
  openCurrentExternal();
});
$("#browser-open").addEventListener("click",openCurrentExternal);
$("[data-url]").forEach(button=>button.addEventListener("click",()=>{
  if(openPBAppFromAddress(button.dataset.url))return;
  const url=resolveUrl(button.dataset.url);
  if(url)showWebPage(url);
}));
webview.addEventListener("load",()=>{
  webview.classList.remove("is-loading");
  // Cross-origin frame policies do not expose a reliable blocked-frame signal to parent pages.
  setBrowserNote("Frame selesai dimuat atau menerima respons. Jika konten kosong/diblokir, buka tab baru untuk situs ini.");
});
webview.addEventListener("error",()=>{
  webview.classList.remove("is-loading");
  setBrowserNote("Halaman tidak dapat dimuat di WebView. Coba Buka tab baru.");
});
$("#browser-reload").addEventListener("click",()=>{
  const url=resolveUrl($("#browser-address").value);
  if(!url)return say("Tidak ada alamat untuk dimuat ulang.");
  showWebPage(url,false);
});
$("#browser-back").addEventListener("click",()=>{
  if(browserPosition>0){browserPosition--;showWebPage(browserHistory[browserPosition],false)}
  else say("Belum ada halaman sebelumnya.");
});
$("#browser-forward").addEventListener("click",()=>{
  if(browserPosition<browserHistory.length-1){browserPosition++;showWebPage(browserHistory[browserPosition],false)}
  else say("Belum ada halaman berikutnya.");
});
// Safe in-page shell: only supported commands run; no arbitrary OS execution.
const terminalCommands={help:()=> "Perintah: help, date, time, clear, pwd, ls, apps, open <nama>, echo <teks>, version",date:()=>new Date().toLocaleDateString(),time:()=>new Date().toLocaleTimeString(),pwd:()=>"/BrowserView",ls:()=>"workspace/  browser/  terminal/  editor/  files/  database/  api/  tasks/  computer/  settings/",apps:()=>"chat browser terminal editor files database api tasks computer settings",version:()=>"BrowserView Web Runtime 1.0"};
$("#terminal-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#terminal-command"),raw=input.value.trim();if(!raw)return;const out=$("#terminal-output"),line=document.createElement("p");line.textContent="pb@browser-view:~$ "+raw;out.append(line);const [cmd,...args]=raw.split(" ");let result="Perintah tidak dikenal. Ketik help.";if(terminalCommands[cmd])result=terminalCommands[cmd]();else if(cmd==="clear"){out.innerHTML="";input.value="";return}else if(cmd==="echo")result=args.join(" ");else if(cmd==="open"&&args[0]&&$('[data-panel="'+args[0]+'"]')){openWindow(args[0]);result="Membuka "+args[0]}const p=document.createElement("p");p.textContent=result;out.append(p);out.scrollTop=out.scrollHeight;input.value=""});
// Editor: local save and isolated JavaScript evaluation with no network or host access.
$("#editor-save").addEventListener("click",()=>{const name=$("#editor-filename").value.trim()||"untitled.txt";const content=$("#editor-content").value;saveLocalFile(name,content);say("File editor disimpan: "+name);addTask("Simpan "+name)});
$("#editor-run").addEventListener("click",()=>{try{const output=[];const fn=new Function("console",'"use strict";\n'+$("#editor-content").value);fn({log:(...a)=>output.push(a.map(String).join(" ")),error:(...a)=>output.push("ERROR "+a.join(" "))});$("#editor-output").textContent=output.join("\n")||"Selesai tanpa output.";addTask("Jalankan kode editor")}catch(err){$("#editor-output").textContent=err.name+": "+err.message}});
// Browser-local file manager with import/export.
function loadFiles(){try{state.files=JSON.parse(localStorage.getItem("bv-files")||"[]")}catch{state.files=[]}renderFiles()}
function persistFiles(){localStorage.setItem("bv-files",JSON.stringify(state.files))}
function saveLocalFile(name,content){const old=state.files.find(f=>f.name===name);if(old)old.content=content;else state.files.push({id:Date.now()+Math.random(),name,content,updated:new Date().toISOString()});persistFiles();renderFiles()}
function renderFiles(){const items=state.files.filter(f=>state.folder==="all"||(state.folder==="code"?/\.(js|mjs|css|html|json|ts|py)$/i.test(f.name):/\.(txt|md|csv|pdf)$/i.test(f.name)));$("#file-count").textContent=items.length+" file";$("#file-list").innerHTML=items.map(f=>'<div class="bv-file-row"><span>▤ '+escapeHtml(f.name)+'</span><span><button data-edit-file="'+f.id+'">Edit</button> <button data-export-file="'+f.id+'">Ekspor</button> <button data-delete-file="'+f.id+'">Hapus</button></span></div>').join("")||'<p class="bv-muted">Belum ada file tersimpan. Buat atau impor file.</p>'}
$$(".bv-folder").forEach(b=>b.addEventListener("click",()=>{state.folder=b.dataset.folder;$$(".bv-folder").forEach(x=>x.classList.toggle("active",x===b));renderFiles()}));
$("#file-new").addEventListener("click",()=>{const name=prompt("Nama file baru:");if(name)saveLocalFile(name,"")});
$("#file-import").addEventListener("click",()=>$("#file-import-input").click());
$("#file-import-input").addEventListener("change",async e=>{for(const f of e.target.files)saveLocalFile(f.name,await f.text());e.target.value="";say("File berhasil diimpor ke penyimpanan lokal")});
$("#file-list").addEventListener("click",e=>{const edit=e.target.closest("[data-edit-file]"),exp=e.target.closest("[data-export-file]"),del=e.target.closest("[data-delete-file]");if(edit){const f=state.files.find(x=>String(x.id)===edit.dataset.editFile);if(f){$("#editor-filename").value=f.name;$("#editor-content").value=f.content;openWindow("editor")}}if(exp){const f=state.files.find(x=>String(x.id)===exp.dataset.exportFile);if(f)download(f.name,f.content)}if(del){if(state.confirm&&!confirm("Hapus file ini?"))return;state.files=state.files.filter(x=>String(x.id)!==del.dataset.deleteFile);persistFiles();renderFiles()}});
$("#file-export").addEventListener("click",()=>{const selected=state.files;if(!selected.length)return say("Tidak ada file untuk diekspor");download("browserview-files.json",JSON.stringify(selected,null,2),"application/json")});
// IndexedDB database: records store, add/list/export.
let db;function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open("BrowserViewDB",1);req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains("records"))d.createObjectStore("records",{keyPath:"id",autoIncrement:true})};req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
async function renderDB(){try{await openDB();const rows=await new Promise((res,rej)=>{const r=db.transaction("records").objectStore("records").getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});$("#db-table").innerHTML=rows.length?'<table><thead><tr><th>ID</th><th>Nama</th><th>Nilai</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+x.id+'</td><td>'+escapeHtml(x.name)+'</td><td>'+escapeHtml(x.value)+'</td></tr>').join("")+'</tbody></table>':'<p class="bv-muted">Database kosong. Tambahkan record untuk memulai.</p>'}catch(e){$("#db-table").textContent="Database tidak tersedia: "+e.message}}
$("#db-refresh").addEventListener("click",renderDB);
$("#db-add").addEventListener("click",async()=>{const name=prompt("Nama record:");if(!name)return;const value=prompt("Nilai record:","");await openDB();db.transaction("records","readwrite").objectStore("records").add({name,value:value||"",created:new Date().toISOString()});renderDB();addTask("Tambah database record")});
$("#db-export").addEventListener("click",async()=>{await openDB();const rows=await new Promise(res=>{const r=db.transaction("records").objectStore("records").getAll();r.onsuccess=()=>res(r.result)});download("browserview-database.json",JSON.stringify(rows,null,2),"application/json")});
// API console: browser CORS and server authentication rules still apply.
$("#api-form").addEventListener("submit",async e=>{e.preventDefault();const url=$("#api-url").value,method=$("#api-method").value,body=$("#api-body").value;$("#api-status").textContent="Mengirim...";$("#api-response").textContent="";try{const options={method,headers:{"Accept":"application/json"}};if(!["GET","HEAD"].includes(method)){options.headers["Content-Type"]="application/json";if(body.trim())options.body=body}const response=await fetch(url,options),text=await response.text();$("#api-status").textContent=response.status+" "+response.statusText+" · "+response.headers.get("content-type");try{$("#api-response").textContent=JSON.stringify(JSON.parse(text),null,2)}catch{$("#api-response").textContent=text}addTask(method+" "+url)}catch(err){$("#api-status").textContent="Request gagal";$("#api-response").textContent=err.message+" (Periksa URL, CORS, dan koneksi jaringan.)"}});
// Computer view: screen capture only after explicit user permission.
$("#screen-start").addEventListener("click",async()=>{try{state.stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});$("#screen-video").srcObject=state.stream;$("#screen-status").textContent="Layar sedang dibagikan";$("#screen-start").disabled=true;$("#screen-stop").disabled=false;state.stream.getVideoTracks()[0].addEventListener("ended",stopScreen)}catch(e){$("#screen-status").textContent="Izin tidak diberikan: "+e.message}});
function stopScreen(){if(state.stream)state.stream.getTracks().forEach(t=>t.stop());state.stream=null;$("#screen-video").srcObject=null;$("#screen-status").textContent="Berbagi layar dihentikan";$("#screen-start").disabled=false;$("#screen-stop").disabled=true}
$("#screen-stop").addEventListener("click",stopScreen);
// Keyboard engine: physical keys are supported by focused controls; virtual keys insert into the active text input.
const keyboard=$("#virtual-keyboard"),keyGrid=$("#keyboard-keys"),rows=[["Esc","1","2","3","4","5","6","7","8","9","0","-","=","Backspace"],["Tab","q","w","e","r","t","y","u","i","o","p","[","]"],["Caps","a","s","d","f","g","h","j","k","l","Enter"],["Shift","z","x","c","v","b","n","m",",",".","/"],["Ctrl","Alt","Space","←","↑","↓","→"]];
function buildKeyboard(){keyGrid.innerHTML="";rows.flat().forEach(k=>{const b=document.createElement("button");b.type="button";b.className="bv-key"+(["Backspace","Tab","Enter","Shift","Caps","Ctrl","Alt"].includes(k)?" wide":"")+(k==="Space"?" space":"");b.textContent=k;b.addEventListener("click",()=>pressKey(k));keyGrid.append(b)})}
function pressKey(k){const el=document.activeElement;if(k==="Shift"){state.shift=!state.shift;$("#keyboard-shift").classList.toggle("primary",state.shift);return}if(k==="Space")k=" ";if(k==="Backspace"){if(el&&"value"in el){const a=el.selectionStart,b=el.selectionEnd;el.setRangeText(a===b?el.value.slice(Math.max(0,a-1),a):"",Math.max(0,a-1),b,"end");el.dispatchEvent(new Event("input",{bubbles:true}))}return}if(k==="Enter"){if(el&&el.form)el.form.requestSubmit();else if(el&&"value"in el){const a=el.selectionStart;el.setRangeText("\n",a,a,"end")}return}if(k==="Tab")k="\t";if(k==="Caps"){state.shift=!state.shift;return}if(["Ctrl","Alt","Esc","←","↑","↓","→"].includes(k))return;if(state.shift)k=k.toUpperCase();if(el&&("value"in el)&&!["checkbox","file","button","submit"].includes(el.type)){const a=el.selectionStart??el.value.length,b=el.selectionEnd??a;el.setRangeText(k,a,b,"end");el.dispatchEvent(new Event("input",{bubbles:true}))}state.shift=false;$("#keyboard-shift").classList.remove("primary")}
buildKeyboard();function toggleKeyboard(force){keyboard.hidden=force===undefined?!keyboard.hidden:!force;$("#setting-keyboard").checked=!keyboard.hidden}
$("#keyboard-toggle").addEventListener("click",()=>toggleKeyboard());$("#keyboard-hide").addEventListener("click",()=>toggleKeyboard(false));$("#keyboard-shift").addEventListener("click",()=>pressKey("Shift"));
$("#setting-keyboard").addEventListener("change",e=>toggleKeyboard(e.target.checked));
$("#theme-toggle").addEventListener("click",()=>{document.body.classList.toggle("bv-theme-dark");$("#setting-dark").checked=document.body.classList.contains("bv-theme-dark");localStorage.setItem("bv-dark",String($("#setting-dark").checked))});
$("#setting-dark").addEventListener("change",e=>{document.body.classList.toggle("bv-theme-dark",e.target.checked);localStorage.setItem("bv-dark",String(e.target.checked))});
$("#setting-confirm").addEventListener("change",e=>state.confirm=e.target.checked);
$("#storage-clear").addEventListener("click",()=>{if(confirm("Hapus file lokal BrowserView? Data database tidak ikut dihapus.")){localStorage.removeItem("bv-files");loadFiles();say("File lokal dihapus")}});
$("#task-clear").addEventListener("click",()=>{state.tasks=state.tasks.filter(t=>t.status!=="Selesai");renderTasks()});
$("#bv-clock").textContent=new Date().toLocaleString();setInterval(()=>$("#bv-clock").textContent=new Date().toLocaleTimeString(),1000);
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();toggleKeyboard()}if(e.key==="Escape"&&state.stream)stopScreen()});
try{if(localStorage.getItem("bv-dark")==="true"){document.body.classList.add("bv-theme-dark");$("#setting-dark").checked=true}}catch{}
loadFiles();renderTasks();renderDB();openWindow("chat");say("BrowserView siap. Pilih salah satu dari 10 jendela.");
// Tampilkan seluruh BrowserView di dalam modal utama PB dengan kontrol jendela.
const app=$("#bv-app");
if(app&&!document.querySelector("#bv-modal-shell")){
  const shell=document.createElement("section");shell.id="bv-modal-shell";shell.className="bv-modal-shell";shell.setAttribute("role","dialog");shell.setAttribute("aria-modal","true");shell.setAttribute("aria-label","BrowserView PlanetBintang");
  const bar=document.createElement("header");bar.className="bv-modal-titlebar";
  const caption=document.createElement("strong");caption.textContent="PB · BrowserView";
  const controls=document.createElement("div");controls.className="bv-modal-controls";
  const makeControl=(label,title,action)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.title=title;b.setAttribute("aria-label",title);b.addEventListener("click",action);controls.append(b);return b};
  makeControl("−","Minimalkan BrowserView",()=>{shell.classList.add("is-minimized");reopen.hidden=false});
  makeControl("□","Maksimalkan atau pulihkan BrowserView",()=>shell.classList.toggle("is-maximized"));
  makeControl("×","Tutup BrowserView",()=>{shell.hidden=true;reopen.hidden=false});
  bar.append(caption,controls);const body=document.createElement("div");body.className="bv-modal-content";
  app.parentNode.insertBefore(shell,app);shell.append(bar,body);body.append(app);
  const reopen=document.createElement("button");reopen.type="button";reopen.id="bv-modal-reopen";reopen.className="bv-modal-reopen";reopen.textContent="Buka BrowserView";reopen.hidden=true;reopen.addEventListener("click",()=>{shell.hidden=false;shell.classList.remove("is-minimized");reopen.hidden=true});document.body.append(reopen);
}
})();