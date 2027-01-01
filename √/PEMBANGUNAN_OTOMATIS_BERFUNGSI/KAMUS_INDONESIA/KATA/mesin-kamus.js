import {KAMUS_INDONESIA,KAMUS_META} from "./kamus-data.js";
export function lookupKamusIndonesia(word){
 const key=String(word??"").normalize("NFKC").toLocaleLowerCase("id-ID").trim();
 const entry=KAMUS_INDONESIA[key];
 return entry?{word:key,...entry,source:"KAMUS_INDONESIA/KATA"}:null;
}
export function searchKamusIndonesia(query,limit=10){
 const q=String(query??"").toLocaleLowerCase("id-ID").trim();
 if(!q)return [];
 return Object.entries(KAMUS_INDONESIA).filter(([word,e])=>word.includes(q)||e.arti.toLocaleLowerCase("id-ID").includes(q)).slice(0,Math.max(1,limit)).map(([word,e])=>({word,...e,source:"KAMUS_INDONESIA/KATA"}));
}
export function getKamusStatus(){return {...KAMUS_META,aktif:true};}
