/* Runtime kontainer aplikasi Protokol PB lintas repositori PlanetBintang. */
(function (global) {
  'use strict';
  const PEMILIK = 'planetbintang';
  const REPOSITORI_UTAMA = 'planetbintang.github.io';
  const CABANG_UTAMA = 'io';
  const API = 'https://api.github.com/repos/';
  const RAW = 'https://raw.githubusercontent.com/';
  const el = id => document.getElementById(id);
  const aman = nilai => String(nilai || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let nomor = 0;
  let tujuanAktif = null;

  function uraikan(alamat) {
    const m = String(alamat || '').trim().match(/^pb:\/\/([^/?#]+)(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/i);
    if (!m) throw new Error('Alamat aplikasi wajib menggunakan pb://.');
    const nama = decodeURIComponent(m[1]).toLowerCase();
    let repositori, jalur;
    if (['planetbintang.github.io','planetbintang.io','planetbintang'].includes(nama)) {
      repositori = REPOSITORI_UTAMA;
      jalur = m[2] || '';
    } else if (nama === 'com.planetbintang') {
      repositori = REPOSITORI_UTAMA;
      jalur = m[2] || '';
    } else {
      repositori = nama;
      jalur = m[2] || '';
    }
    const bagian = jalur.split('/').filter(Boolean).map(decodeURIComponent);
    if (bagian.some(x => x === '.' || x === '..' || /[\\u0000-\\u001f\\\\]/.test(x))) throw new Error('Jalur aplikasi tidak sah.');
    if (!/^[a-z0-9._-]{1,100}$/i.test(repositori)) throw new Error('Nama repositori tidak sah.');
    return {repositori, jalur:bagian.join('/'), kueri:m[3] ? '?' + m[3] : '', fragmen:m[4] ? '#' + m[4] : '', alamat:String(alamat)};
  }

  async function json(url) {
    const r = await fetch(url, {headers:{Accept:'application/vnd.github+json'}});
    if (!r.ok) throw new Error('GitHub API ' + r.status + ' saat membaca ' + url);
    return r.json();
  }

  async function ambilSumber(tujuan) {
    const metadata = tujuan.repositori === REPOSITORI_UTAMA
      ? {default_branch:CABANG_UTAMA, html_url:'https://github.com/'+PEMILIK+'/'+REPOSITORI_UTAMA}
      : await json(API+PEMILIK+'/'+encodeURIComponent(tujuan.repositori));
    const cabang = metadata.default_branch || 'main';
    const kandidat = [];
    if (tujuan.jalur) {
      kandidat.push(tujuan.jalur);
      if (!/\\.[a-z0-9]+$/i.test(tujuan.jalur)) kandidat.push(tujuan.jalur.replace(/\\/$/,'')+'/index.html');
    }
    kandidat.push('index.html','index.htm','index.aeea');
    let isi = '', jalur = '';
    for (const p of [...new Set(kandidat)]) {
      const r = await fetch(RAW+PEMILIK+'/'+encodeURIComponent(tujuan.repositori)+'/'+encodeURIComponent(cabang)+'/'+p.split('/').map(encodeURIComponent).join('/'));
      if (r.ok) { isi = await r.text(); jalur = p; break; }
    }
    if (!isi) {
      const pohon = await json(API+PEMILIK+'/'+encodeURIComponent(tujuan.repositori)+'/git/trees/'+encodeURIComponent(cabang)+'?recursive=1');
      const daftar = (pohon.tree || []).filter(x => x.type==='blob' && /(^|\\/)index\\.(html|htm|aeea)$/i.test(x.path));
      const dasar = tujuan.jalur.replace(/\\/$/,'');
      const pilihan = daftar.find(x => x.path===dasar+'/index.html') || daftar.find(x => x.path==='index.html') || daftar[0];
      if (!pilihan) throw new Error('Repositori tidak memiliki berkas index HTML atau AEEA yang dapat dirender.');
      jalur = pilihan.path;
      const r = await fetch(RAW+PEMILIK+'/'+encodeURIComponent(tujuan.repositori)+'/'+encodeURIComponent(cabang)+'/'+jalur.split('/').map(encodeURIComponent).join('/'));
      if (!r.ok) throw new Error('Berkas aplikasi tidak dapat diambil.');
      isi = await r.text();
    }
    return {isi,jalur,cabang,metadata};
  }

  function siapkanDokumen(html, tujuan, sumber) {
    const halaman = 'https://'+PEMILIK+'.github.io/'+encodeURIComponent(tujuan.repositori)+'/';
    const dasar = halaman + sumber.jalur.split('/').slice(0,-1).map(encodeURIComponent).join('/') + (sumber.jalur.includes('/')?'/':'');
    let dokumen = html;
    if (!/<html[\\s>]/i.test(dokumen)) dokumen = '<!doctype html><html lang="id"><head><meta charset="utf-8"></head><body>'+dokumen+'</body></html>';
    if (/<head[\\s>]/i.test(dokumen)) {
      dokumen = dokumen.replace(/<head([^>]*)>/i, '<head$1><base href="'+aman(dasar)+'">');
    } else {
      dokumen = dokumen.replace(/<html([^>]*)>/i, '<html$1><head><meta charset="utf-8"><base href="'+aman(dasar)+'"></head>');
    }
    return dokumen;
  }

  function tampilkan(alamat, nama) {
    tujuanAktif = uraikan(alamat);
    const modal = el('kontainerAplikasiPB');
    modal.classList.add('aktif');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    el('judulKontainerPB').textContent = nama || tujuanAktif.repositori.toUpperCase();
    el('alamatKontainerPB').textContent = tujuanAktif.alamat;
    el('statusKontainerPB').textContent = 'Menghubungkan repositori dan memuat kode aplikasi…';
    el('bingkaiKontainerPB').srcdoc = '<!doctype html><meta charset="utf-8"><p style="font:14px Arial;padding:20px;color:#174b78">Memuat aplikasi melalui Protokol PB…</p>';
    const id = ++nomor;
    ambilSumber(tujuanAktif).then(sumber => {
      if (id !== nomor) return;
      el('alamatKontainerPB').textContent = 'pb://'+tujuanAktif.repositori+'/'+sumber.jalur+' · '+sumber.cabang;
      el('statusKontainerPB').textContent = 'Kode sumber diterima · '+sumber.jalur+' · mode kontainer terisolasi';
      el('bingkaiKontainerPB').srcdoc = siapkanDokumen(sumber.isi, tujuanAktif, sumber);
    }).catch(gagal => {
      if (id !== nomor) return;
      el('statusKontainerPB').textContent = 'Gagal memuat aplikasi: '+gagal.message;
      el('bingkaiKontainerPB').srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font:14px Arial;padding:24px;color:#174b78;background:#f5faff}</style><h2>Aplikasi tidak dapat dimuat</h2><p>'+aman(gagal.message)+'</p><p>Periksa nama repositori, cabang, izin akses, dan berkas index.</p>';
    });
  }

  function tutup() {
    nomor++;
    const modal = el('kontainerAplikasiPB');
    if (!modal) return;
    modal.classList.remove('aktif');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    el('bingkaiKontainerPB').srcdoc = '';
    el('statusKontainerPB').textContent = 'Kontainer siap.';
    tujuanAktif = null;
  }

  document.addEventListener('click', event => {
    const tutupBtn = event.target.closest('[data-tutup-kontainer-pb]');
    if (tutupBtn) { tutup(); return; }
    const kartu = event.target.closest('a.kartuSistem, a.aplikasiDesktop');
    if (!kartu) return;
    const href = kartu.getAttribute('href') || '';
    if (!href || href === './' || href === '#') return;
    event.preventDefault();
    const path = href.replace(/^\\.\\//,'').replace(/^\\//,'');
    const alamat = 'pb://planetbintang.github.io/'+path;
    const nama = kartu.querySelector('.namaSistem')?.textContent || kartu.textContent.trim().replace(/\\s+/g,' ');
    tampilkan(alamat, nama);
  });

  document.addEventListener('keydown', event => { if (event.key === 'Escape' && el('kontainerAplikasiPB')?.classList.contains('aktif')) tutup(); });
  global.PB_APLIKASI = Object.freeze({uraikan, buka:tampilkan, tutup, status:()=>tujuanAktif});
  if (global.PB && typeof global.PB.daftarkanLayanan === 'function') {
    global.PB.daftarkanLayanan({nama:'RUNTIME APLIKASI',versi:'1.0.0',status:'SIAP',catatan:'Perender aplikasi lintas repositori di dalam kontainer PB.'});
  }
})(window);