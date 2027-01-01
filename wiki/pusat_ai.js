(()=>{'use strict';
const ambil=id=>document.getElementById(id);
const contoh=`@halaman "Arsitektur PlanetBintang"
#bagian "Sistem Inti"
::isi Sistem inti mengelola layanan, penyimpanan, antarmuka, dan proses kerja PlanetBintang.
#bagian "Komponen Utama"
@tabel
| Komponen | Fungsi | Status |
| REIC | Mesin runtime | Aktif |
| AIREBER | Penyimpanan dan pengelolaan AI | Terhubung |
| AICAIR | Layanan kecerdasan buatan | Terhubung |
#bagian "Dokumentasi Lanjutan"
->tautan "Beranda Wiki" "./"
@ponsel responsif
@desktop responsif
@riwayat`;
const aman=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function nilaiBaris(s){return s.trim().replace(/^["']|["']$/g,'')}
function susun(teks){const baris=teks.split(/\r?\n/),hasil=[];let judul='Dokumen WIKIA',tabel=[],modeTabel=false;
const tutupTabel=()=>{if(tabel.length){const kepala=tabel.shift();hasil.push('<table><thead><tr>'+kepala.map(x=>'<th>'+aman(x)+'</th>').join('')+'</tr></thead><tbody>'+tabel.map(r=>'<tr>'+r.map(x=>'<td>'+aman(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>');tabel=[]}modeTabel=false};
for(const mentah of baris){const s=mentah.trim();if(!s)continue;
let m;if((m=s.match(/^@halaman\s+(.+)$/))){tutupTabel();judul=nilaiBaris(m[1]);hasil.unshift('<h1>'+aman(judul)+'</h1>');continue}
if((m=s.match(/^#bagian\s+(.+)$/))){tutupTabel();hasil.push('<h2>'+aman(nilaiBaris(m[1]))+'</h2>');continue}
if(s==='@tabel'){tutupTabel();modeTabel=true;continue}
if(modeTabel&&/^\|.*\|$/.test(s)){const sel=s.slice(1,-1).split('|').map(x=>x.trim());if(!sel.every(x=>/^:?-{3,}:?$/.test(x)))tabel.push(sel);continue}
if(modeTabel)tutupTabel();
if((m=s.match(/^::isi\s+(.+)$/))){hasil.push('<p>'+aman(m[1])+'</p>');continue}
if((m=s.match(/^->tautan\s+"([^"]+)"\s+"([^"]+)"$/))){const url=m[2];if(/^(https?:|\.\.?\/|#)/.test(url))hasil.push('<p><a href="'+aman(url)+'">'+aman(m[1])+'</a></p>');else hasil.push('<p>'+aman(m[1])+'</p>');continue}
if((m=s.match(/^@gambar\s+"([^"]+)"(?:\s+"([^"]*)")?$/))){const url=m[1];if(/^https:\/\//.test(url)||/^\.\.?\//.test(url))hasil.push('<figure><img loading="lazy" src="'+aman(url)+'" alt="'+aman(m[2]||judul)+'"><figcaption>'+aman(m[2]||judul)+'</figcaption></figure>');continue}
if(s.startsWith('@ponsel')){hasil.push('<p class="catatan">Tata letak seluler: responsif.</p>');continue}
if(s.startsWith('@desktop')){hasil.push('<p class="catatan">Tata letak desktop: responsif.</p>');continue}
if(s==='@riwayat'){hasil.push('<p class="catatan">Bagian riwayat revisi akan diisi oleh layanan penyimpanan.</p>');continue}
if(s.startsWith('@ai')){hasil.push('<blockquote>Instruksi AI: '+aman(s.slice(3).trim())+'</blockquote>');continue}
hasil.push('<p>'+aman(s)+'</p>');
}tutupTabel();return hasil.join('')||'<p>Mulai menulis menggunakan sintaks WIKIA.</p>'}
function perbarui(){const s=ambil('sumber').value;ambil('pratinjau').innerHTML=susun(s);ambil('jumlahBaris').textContent=s.split(/\r?\n/).length+' baris';ambil('statusPratinjau').textContent='Diperbarui'}
function unduh(nama,isi,jenis){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([isi],{type:jenis}));a.href=u;a.download=nama;a.click();URL.revokeObjectURL(u)}
ambil('sumber').value=localStorage.getItem('planetbintang_wikia_draf')||contoh;perbarui();
ambil('sumber').addEventListener('input',perbarui);
ambil('muatContoh').onclick=()=>{ambil('sumber').value=contoh;perbarui()};
ambil('simpan').onclick=()=>{localStorage.setItem('planetbintang_wikia_draf',ambil('sumber').value);ambil('statusPratinjau').textContent='Tersimpan di perangkat'};
ambil('unduh').onclick=()=>unduh('dokumen_wikia.txt',ambil('sumber').value,'text/plain;charset=utf-8');
ambil('salin').onclick=async()=>{try{await navigator.clipboard.writeText(ambil('sumber').value);ambil('statusPratinjau').textContent='Sintaks disalin'}catch{ambil('statusPratinjau').textContent='Izin papan klip tidak tersedia'}};
ambil('cetak').onclick=()=>window.print();
function promptAi(){const p=ambil('permintaan').value.trim();if(!p){ambil('statusAi').textContent='Tuliskan kebutuhan dokumen terlebih dahulu.';return}const instruksi='Bertindak sebagai penulis dokumentasi PlanetBintang. Buat dokumen berbahasa Indonesia menggunakan sintaks WIKIA mandiri. Gunakan @halaman, #bagian, ::isi, @tabel, ->tautan, @ponsel responsif, dan @desktop responsif jika sesuai. Jangan mengarang fakta; tandai data yang perlu diverifikasi.\n\nKEBUTUHAN DOKUMEN:\n'+p;ambil('keluaranAi').textContent=instruksi;ambil('statusAi').textContent='Instruksi siap disalin dan dikirim ke AIREBER, AICAIR, ChatGPT, atau Codex.'}
ambil('buatPrompt').onclick=promptAi;
ambil('panggilAi').onclick=async()=>{const p=ambil('permintaan').value.trim();if(!p){ambil('statusAi').textContent='Tuliskan kebutuhan dokumen terlebih dahulu.';return}ambil('statusAi').textContent='Memeriksa layanan AI…';try{const r=await fetch('/api/ai/generate',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:p,format:'wikia'})});const d=await r.json();if(!r.ok)throw Error(d.error||'Layanan AI menolak permintaan');ambil('keluaranAi').textContent=d.document||d.output||JSON.stringify(d,null,2);ambil('sumber').value=ambil('keluaranAi').textContent;perbarui();ambil('statusAi').textContent='Dokumen diterima dari layanan AI.'}catch(e){ambil('statusAi').textContent='Layanan AI belum terhubung: '+e.message+'. Gunakan Susun instruksi AI untuk menyiapkan permintaan.'}};
})();