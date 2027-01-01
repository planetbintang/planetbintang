(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const base = $("apiBase"), token = $("apiToken"), output = $("terminalOutput"), state = $("connectionState");
  const KEY = "pb.shell.session.v1";
  const allowed = new Set(["help","status","pwd","ls","git-status","git-branch","git-log","node-version","disk","memory"]);
  function print(value, type="") { const row=document.createElement("div"); row.className="line "+type; row.textContent=String(value); output.append(row); output.scrollTop=output.scrollHeight; }
  function config() { return {base:base.value.trim().replace(/\/$/,""),token:token.value}; }
  function valid() { const c=config(); try { const u=new URL(c.base); return ["https:","http:"].includes(u.protocol) && Boolean(c.token); } catch { return false; } }
  async function request(path,body) {
    if(!valid()) throw new Error("Isi alamat API VPS dan token akses terlebih dahulu.");
    const c=config(), response=await fetch(c.base+path,{method:body?"POST":"GET",headers:{"Accept":"application/json","Content-Type":"application/json","Authorization":"Bearer "+c.token},body:body?JSON.stringify(body):undefined,cache:"no-store"});
    const data=await response.json().catch(()=>({error:"Respons server bukan JSON"}));
    if(!response.ok) throw new Error(data.error||("HTTP "+response.status));
    return data;
  }
  async function run(command) {
    const cmd=String(command||"").trim();
    if(!allowed.has(cmd)){print("Perintah tidak diizinkan. Ketik help untuk daftar perintah.","error");return;}
    print("$ "+cmd);
    try { const result=await request("/api/command",{command:cmd}); print(result.output||"Selesai.",result.ok?"ok":"error"); }
    catch(error){print(error.message,"error");}
  }
  $("connectBtn").addEventListener("click",async()=>{try{const d=await request("/health");state.textContent="TERHUBUNG · "+(d.service||"VPS SHELL");state.classList.add("live");print("Koneksi berhasil: "+(d.hostname||"VPS"),"ok");}catch(e){state.textContent="GAGAL TERHUBUNG";state.classList.remove("live");print(e.message,"error");}});
  $("saveConfig").addEventListener("click",()=>{if(!valid()){print("Alamat API dan token wajib diisi.","error");return;}sessionStorage.setItem(KEY,JSON.stringify(config()));print("Konfigurasi disimpan untuk sesi browser ini.","ok");});
  $("clearConfig").addEventListener("click",()=>{sessionStorage.removeItem(KEY);base.value="";token.value="";state.textContent="BELUM TERHUBUNG";state.classList.remove("live");print("Sesi shell diputus dan konfigurasi dihapus.","muted");});
  $("refreshStatus").addEventListener("click",()=>run("status"));
  $("quickCommands").addEventListener("click",e=>{const b=e.target.closest("[data-command]");if(b)run(b.dataset.command);});
  $("commandForm").addEventListener("submit",e=>{e.preventDefault();const value=$("commandInput").value;$("commandInput").value="";run(value);});
  try{const saved=JSON.parse(sessionStorage.getItem(KEY)||"null");if(saved){base.value=saved.base||"";token.value=saved.token||"";}}catch{}
  print("Daftar perintah: "+[...allowed].join(", "),"muted");
  print("API default tidak disediakan oleh GitHub Pages. Pasang shell/server.mjs pada VPS dan konfigurasi reverse proxy HTTPS.","muted");
})();