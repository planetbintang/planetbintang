(()=>{'use strict';
/* Satu pengelola jendela dipakai oleh semua tombol File Manager. Tidak memasang click listener kedua. */
const url=new URL('./file-manager-modal.html',document.baseURI).href;
const open=()=>{
  if(window.PBApplicationWindows?.open)return window.PBApplicationWindows.open(url,'RILEMANAJER · File Manager');
  const win=document.getElementById('pbApplicationWindow');
  const frame=win?.querySelector('.pb-window-content iframe');
  if(!win||!frame)return false;
  frame.src=url;win.classList.add('is-open');win.classList.remove('is-minimized','is-maximized');
  win.setAttribute('aria-hidden','false');document.body.classList.add('pb-window-lock');return true;
};
window.PBOpenFileManager=open;
window.PBFileManagerIntegrated=Object.freeze({open,refresh:()=>{
  const frame=document.querySelector('#pbApplicationWindow .pb-window-content iframe');
  if(frame&&frame.src.includes('file-manager-modal.html'))frame.contentWindow.location.reload();
}});
})();