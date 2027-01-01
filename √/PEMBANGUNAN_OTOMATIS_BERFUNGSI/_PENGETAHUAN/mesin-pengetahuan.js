import {BASIS_PENGETAHUAN} from "./basis-pengetahuan.js";
const STOP=new Set(["yang","dan","atau","di","ke","dari","pada","untuk","dengan","ini","itu","adalah","sebagai","dalam","agar","supaya"]);
export function searchKnowledge(query,tokens=[],limit=5){
 const text=String(query??"").normalize("NFKC").toLocaleLowerCase("id-ID");
 const words=[...new Set([...(text.match(/[\p{L}\p{M}]+/gu)||[]),...tokens.map(t=>String(t.word??"").toLocaleLowerCase("id-ID"))])].filter(w=>w.length>2&&!STOP.has(w));
 const ranked=BASIS_PENGETAHUAN.map(item=>{
  const hay=(item.judul+" "+item.isi+" "+item.topik.join(" ")).toLocaleLowerCase("id-ID");
  const matches=words.filter(w=>hay.includes(w));
  const phrase=text.length>4&&hay.includes(text)?3:0;
  return {...item,score:matches.length+phrase,matched:matches.slice(0,8)};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.judul.localeCompare(b.judul,"id"));
 return ranked.slice(0,Math.max(1,limit)).map(({id,judul,isi,sumber,status,score,matched})=>({id,title:judul,content:isi,source:sumber,status,score,matched}));
}
export function getKnowledgeStatus(){return {active:true,records:BASIS_PENGETAHUAN.length,mode:"local-keyword-ranking",folder:"_PENGETAHUAN"};}
