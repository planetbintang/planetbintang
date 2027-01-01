(function(global){
'use strict';
const KEY='pb.lokalisasi.preferensi.v1';
const COUNTRY_BY_ZONE={'Asia/Jakarta':'ID','Asia/Pontianak':'ID','Asia/Makassar':'ID','Asia/Jayapura':'ID','Asia/Kuala_Lumpur':'MY','Asia/Singapore':'SG','Asia/Tokyo':'JP','Europe/London':'GB','Europe/Berlin':'DE','Europe/Paris':'FR','America/New_York':'US','America/Chicago':'US','America/Denver':'US','America/Los_Angeles':'US','Australia/Sydney':'AU','Asia/Kolkata':'IN'};
function detect(){
 const languages=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language||'en'];
 const locale=languages[0]||'en';
 let zone='UTC';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch(_){}
 const region=(locale.match(/[-_]([A-Za-z]{2}|[0-9]{3})$/)||[])[1]||'';
 const country=COUNTRY_BY_ZONE[zone]||(/^[A-Z]{2}$/.test(region)?region:'');
 return {languages,locale,language:locale.split(/[-_]/)[0].toLowerCase(),country,timezone:zone,offsetMinutes:new Date().getTimezoneOffset(),detectedAt:new Date().toISOString(),source:COUNTRY_BY_ZONE[zone]?'zona-waktu':region?'locale-peramban':'tidak-pasti'};
}
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){return null}}
function save(value){const clean={country:value.country||'',language:value.language||'id',dateStyle:value.dateStyle||'medium',updatedAt:new Date().toISOString()};try{localStorage.setItem(KEY,JSON.stringify(clean));return clean}catch(error){throw new Error('Penyimpanan lokal tidak tersedia: '+error.message)}}
function clear(){try{localStorage.removeItem(KEY)}catch(_){}}
global.PBLokalisasi={detect,read,save,clear,key:KEY};
})(window);