(function(){
'use strict';
const api=window.PBLokalisasi;if(!api)return;
const labels={ID:'Indonesia',US:'Amerika Serikat',GB:'Britania Raya',MY:'Malaysia',SG:'Singapura',JP:'Jepang',AU:'Australia',IN:'India',DE:'Jerman',FR:'Prancis'};
function run(){
 const d=api.detect(),saved=api.read(),country=(saved&&saved.country)||d.country;
 const root=document.getElementById('facts');if(!root)return;
 const rows=[['Negara',country?(labels[country]||country)+' ('+country+')':'Belum dapat dipastikan'],['Bahasa perangkat',d.languages.join(', ')],['Bahasa utama',d.language],['Zona waktu',d.timezone],['Selisih UTC','UTC'+(d.offsetMinutes<=0?'+':'-')+String(Math.floor(Math.abs(d.offsetMinutes)/60)).padStart(2,'0')+':'+String(Math.abs(d.offsetMinutes)%60).padStart(2,'0')],['Sumber negara',d.source]];
 root.replaceChildren(...rows.map(([name,value])=>{const el=document.createElement('div');el.className='fact';const small=document.createElement('small');small.textContent=name;const strong=document.createElement('strong');strong.textContent=value;el.append(small,strong);return el;}));
 const zone=document.getElementById('timezone');if(zone)zone.value=d.timezone;
 const countryInput=document.getElementById('country');if(countryInput)countryInput.value=(saved&&saved.country)||d.country||'';
 const lang=document.getElementById('language');if(lang)lang.value=(saved&&saved.language)||(['id','en','ms','ja','de','fr','es'].includes(d.language)?d.language:'id');
}
window.PBLokalisasiDeteksi={run};document.addEventListener('DOMContentLoaded',run);
})();