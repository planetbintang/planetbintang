(function(){
'use strict';
function render(){
 const target=document.getElementById('preview');if(!target)return;
 const saved=window.PBLokalisasi&&window.PBLokalisasi.read()||{};
 const detected=window.PBLokalisasi&&window.PBLokalisasi.detect()||{};
 const language=saved.language||detected.language||'id',country=saved.country||detected.country||'ID';
 const locale=language+'-'+country,dateStyle=saved.dateStyle||'medium',now=new Date(),number=1234567.89;
 let date,numberText,currency;
 try{date=new Intl.DateTimeFormat(locale,{dateStyle,timeZone:detected.timezone||'UTC'}).format(now)}catch(_){date=new Intl.DateTimeFormat('id-ID',{dateStyle}).format(now)}
 try{numberText=new Intl.NumberFormat(locale).format(number)}catch(_){numberText=String(number)}
 try{currency=new Intl.NumberFormat(locale,{style:'currency',currency:({ID:'IDR',US:'USD',GB:'GBP',MY:'MYR',SG:'SGD',JP:'JPY',AU:'AUD',IN:'INR',DE:'EUR',FR:'EUR'})[country]||'IDR'}).format(12345)}catch(_){currency='—'}
 const rows=[['Tanggal saat ini',date],['Angka contoh',numberText],['Mata uang contoh',currency],['Jam lokal',new Intl.DateTimeFormat(locale,{timeStyle:'medium',timeZone:detected.timezone||'UTC'}).format(now)]];
 target.replaceChildren(...rows.map(([k,v])=>{const box=document.createElement('div');box.className='preview-item';const small=document.createElement('small');small.textContent=k;const strong=document.createElement('strong');strong.textContent=v;box.append(small,strong);return box;}));
}
window.PBLokalisasiFormat={render};document.addEventListener('DOMContentLoaded',render);
})();