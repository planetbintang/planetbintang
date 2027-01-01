(function(){
'use strict';
document.addEventListener('DOMContentLoaded',function(){
 const api=window.PBLokalisasi;if(!api)return;
 const byId=id=>document.getElementById(id),status=byId('status');
 function refresh(){if(window.PBLokalisasiDeteksi)window.PBLokalisasiDeteksi.run();if(window.PBLokalisasiFormat)window.PBLokalisasiFormat.render();}
 byId('refresh').addEventListener('click',refresh);
 byId('save').addEventListener('click',function(){
  try{api.save({country:byId('country').value,language:byId('language').value,dateStyle:byId('dateStyle').value});status.textContent='Preferensi berhasil disimpan pada perangkat ini.';refresh();}
  catch(error){status.textContent=error.message;}
 });
 byId('reset').addEventListener('click',function(){api.clear();byId('dateStyle').value='medium';status.textContent='Preferensi khusus dihapus. Pengaturan perangkat digunakan kembali.';refresh();});
 const saved=api.read();if(saved&&saved.dateStyle)byId('dateStyle').value=saved.dateStyle;
 refresh();
 ['country','language','dateStyle'].forEach(id=>byId(id).addEventListener('change',()=>{if(window.PBLokalisasiFormat)window.PBLokalisasiFormat.render()}));
});
})();