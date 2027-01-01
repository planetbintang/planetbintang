/**
 * √ IDENTITAS PUSAT — komponen identitas sistem √OS
 * Identitas dan peran mengikuti deklarasi pemilik sistem.
 */
const IDENTITY=Object.freeze({
  name:"Nurdin Jaelani",
  title:"Pusat Identitas Sistem √",
  roles:["Pencipta","Pemilik","Pendiri","Pengelola Utama"],
  system:"√OS AI TER"
});
const STYLE_ID="sqrt-center-identity-style";
function addStyles(){
 if(document.getElementById(STYLE_ID))return;
 const style=document.createElement("style");style.id=STYLE_ID;
 style.textContent=`
 .sqrt-identity{margin-top:13px;padding:14px 16px;border:1px solid #d5e6ff;border-radius:15px;background:linear-gradient(135deg,#ffffffed,#edf5ffdf);box-shadow:0 8px 22px #245b9910;color:#173b6b}
 .sqrt-identity-head{display:flex;align-items:center;gap:10px}
 .sqrt-identity-mark{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:12px;background:linear-gradient(145deg,#fff,#d7e9ff);color:#1769e0;font-size:23px;font-weight:900;border:1px solid #d5e6ff}
 .sqrt-identity-kicker{font-size:9px;letter-spacing:.14em;font-weight:850;color:#6480a4}
 .sqrt-identity-building{display:block;margin:0 0 5px;color:#1769e0;font-size:10px;font-weight:900;letter-spacing:.09em;line-height:1.45}\n .sqrt-identity-name{display:block;margin-top:3px;font-size:15px;font-weight:850;color:#123f80}
 .sqrt-identity-roles{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px}
 .sqrt-identity-role{padding:5px 8px;border:1px solid #d4e4fa;border-radius:999px;background:#fff;color:#28558e;font-size:10px;font-weight:750}
 .sqrt-identity-system{margin-top:9px;color:#7186a2;font-size:10px}
 .sqrt-identity[data-compact="true"]{margin-top:12px}
 `;
 document.head.append(style);
}
function card(compact=false){
 const section=document.createElement("section");section.className="sqrt-identity";section.setAttribute("aria-label","Identitas pusat Sistem √");
 if(compact)section.dataset.compact="true";
 const head=document.createElement("div");head.className="sqrt-identity-head";
 const mark=document.createElement("span");mark.className="sqrt-identity-mark";mark.textContent="√";
 const details=document.createElement("div");
 const kicker=document.createElement("div");kicker.className="sqrt-identity-kicker";kicker.textContent=IDENTITY.title.toUpperCase();
 const building=document.createElement("div");building.className="sqrt-identity-building";building.textContent="GEDUNG ISTANA SINGASANA NURDIN JAELANI";
 const name=document.createElement("strong");name.className="sqrt-identity-name";name.textContent=IDENTITY.name;
 details.append(kicker,building,name);head.append(mark,details);
 const roles=document.createElement("div");roles.className="sqrt-identity-roles";
 IDENTITY.roles.forEach(role=>{const tag=document.createElement("span");tag.className="sqrt-identity-role";tag.textContent=role;roles.append(tag)});
 const system=document.createElement("div");system.className="sqrt-identity-system";system.textContent="Identitas "+IDENTITY.system;
 section.append(head,roles,system);return section;
}
function mount(options={}){
 addStyles();
 const targets=options.targets||["#sqrt-center-identity"];
 const mounted=[];
 targets.forEach((selector,index)=>{
  const target=typeof selector==="string"?document.querySelector(selector):selector;
  if(!target||target.querySelector(":scope > .sqrt-identity"))return;
  target.append(card(index>0));mounted.push(target);
 });
 return {identity:{...IDENTITY,roles:[...IDENTITY.roles]},mounted:mounted.length};
}
function getIdentity(){return {...IDENTITY,roles:[...IDENTITY.roles]};}
const api={mount,getIdentity,version:"1.0.0"};
if(typeof window!=="undefined")window.SqrtCenterIdentity=api;
export {mount,getIdentity};
export default api;
