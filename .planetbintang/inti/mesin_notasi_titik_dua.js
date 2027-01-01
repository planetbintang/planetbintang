/* Mesin Notasi Titik dan Titik Dua PlanetBintang
 * Integrasi identitas, alias, resolusi alamat, dan aritmatika biner.
 * Bahasa: Indonesia. Kompatibel dengan peramban dan Node.js.
 * Tidak mengubah atau menghapus mesin lama.
 */
(function (akar) {
  'use strict';

  const NAMA = 'MESIN_NOTASI_TITIK_DUA';
  const VERSI = '1.0.0';
  const BATAS_ALAMAT = 2048;
  const BATAS_SEGMEN = 128;
  const KONFIGURASI = Object.freeze({
    pemilik: 'planetbintang',
    repositori: 'planetbintang/planetbintang.github.io',
    cabang: 'io',
    halaman: 'https://planetbintang.github.io/',
    domain: 'https://planetbintang.com/',
    github: 'https://github.com/planetbintang',
    repositoriWeb: 'https://github.com/planetbintang/planetbintang.github.io',
    skema: 'pb://',
    bahasa: 'id-ID',
    alfabetKapital: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    alfabetKecil: 'abcdefghijklmnopqrstuvwxyz',
    angka: '0123456789'
  });

  const KODE = Object.freeze({
    MASUKAN: 'PB_NOTASI_MASUKAN_TIDAK_SAH',
    HOST: 'PB_NOTASI_HOST_TIDAK_TERDAFTAR',
    JALUR: 'PB_NOTASI_JALUR_DITOLAK',
    BINER: 'PB_NOTASI_BINER_TIDAK_SAH',
    BATAS: 'PB_NOTASI_BATAS_TERLAMPAUI'
  });

  const ALIAS = new Map([
    ['.', 'halaman'],
    [':', 'pemisah'],
    ['planetbintang', 'halaman'],
    ['planetbintang/', 'halaman'],
    ['planetbintang/planetbintang.github.io', 'halaman'],
    ['planetbintang.github.io', 'halaman'],
    ['pb:', 'halaman'],
    ['pb://', 'halaman'],
    ['pb://planetbintang', 'halaman'],
    ['pb://planetbintang/', 'halaman'],
    ['pb://planetbintang/planetbintang.github.io', 'halaman'],
    ['pb://planetbintang.github.io', 'halaman'],
    ['https://planetbintang.github.io', 'halaman'],
    ['https://planetbintang.github.io/', 'halaman'],
    ['planetbintang.com', 'domain'],
    ['com.planetbintang', 'domain'],
    ['pb://planetbintang.com', 'domain'],
    ['pb://com.planetbintang', 'domain'],
    ['https://planetbintang.com', 'domain'],
    ['https://planetbintang.com/', 'domain'],
    ['https://planetbintang.com/.com', 'domain'],
    ['https://planetbintang.com/planetbintang.github.io', 'domain'],
    ['https://github.com/planetbintang', 'pemilik'],
    ['https://github.com/planetbintang/planetbintang.github.io', 'repositori']
  ]);

  function kesalahan(kode, pesan) {
    const hasil = new Error(pesan);
    hasil.kode = kode;
    return hasil;
  }

  function teks(nilai, nama) {
    if (typeof nilai !== 'string' || !nilai.trim()) {
      throw kesalahan(KODE.MASUKAN, (nama || 'Nilai') + ' wajib berupa teks.');
    }
    return nilai.trim().normalize('NFKC');
  }

  function akarTujuan(nama) {
    if (nama === 'halaman') return KONFIGURASI.halaman;
    if (nama === 'domain') return KONFIGURASI.domain;
    if (nama === 'pemilik') return KONFIGURASI.github;
    if (nama === 'repositori') return KONFIGURASI.repositoriWeb;
    throw kesalahan(KODE.HOST, 'Identitas tujuan tidak terdaftar.');
  }

  function kunciAlias(nilai) {
    return teks(nilai, 'Identitas').replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase() || '.';
  }

  function normalisasiSegmen(jalur) {
    const daftar = String(jalur || '').replace(/\\/g, '/').split('/');
    const hasil = [];
    for (const mentah of daftar) {
      if (!mentah || mentah === '.' || mentah === ':') continue;
      let bagian;
      try {
        bagian = decodeURIComponent(mentah);
      } catch (_) {
        throw kesalahan(KODE.JALUR, 'Pengodean segmen alamat tidak sah.');
      }
      if (bagian === '..' || bagian.includes('/') || bagian.includes('\\') ||
          /[\u0000-\u001f\u007f]/.test(bagian)) {
        throw kesalahan(KODE.JALUR, 'Jalur yang keluar dari akar sistem ditolak.');
      }
      if (bagian.length > BATAS_SEGMEN) {
        throw kesalahan(KODE.BATAS, 'Nama segmen melebihi batas panjang.');
      }
      hasil.push(bagian);
    }
    return hasil;
  }

  function hasilResolusi(nama, jalur, asal, skema, kueri, fragmen) {
    const bagian = normalisasiSegmen(jalur);
    const dasar = akarTujuan(nama);
    const jalurAman = bagian.map(encodeURIComponent).join('/');
    const alamat = dasar + jalurAman + (kueri || '') + (fragmen || '');
    return Object.freeze({
      sah: true,
      nama: NAMA,
      versi: VERSI,
      asal: asal,
      skema: skema || 'pb',
      ruang: nama,
      akar: bagian.length === 0,
      segmen: Object.freeze(bagian.slice()),
      jalur: bagian.join('/'),
      tujuan: dasar,
      alamat: alamat,
      repositori: KONFIGURASI.repositori,
      cabang: KONFIGURASI.cabang
    });
  }

  function identifikasiURL(nilai) {
    let url;
    try {
      url = new URL(nilai);
    } catch (_) {
      throw kesalahan(KODE.MASUKAN, 'Alamat web tidak dapat dibaca.');
    }
    if (url.protocol !== 'https:') {
      throw kesalahan(KODE.MASUKAN, 'Alamat resmi wajib menggunakan HTTPS.');
    }
    if (url.username || url.password || url.port) {
      throw kesalahan(KODE.MASUKAN, 'Kredensial dan port khusus tidak diizinkan.');
    }
    const host = url.hostname.toLowerCase();
    if (host === 'planetbintang.github.io') {
      return hasilResolusi('halaman', url.pathname, nilai, 'https', url.search, url.hash);
    }
    if (host === 'planetbintang.com') {
      return hasilResolusi('domain', url.pathname, nilai, 'https', url.search, url.hash);
    }
    if (host === 'github.com' && url.pathname === '/planetbintang') {
      return hasilResolusi('pemilik', '', nilai, 'https', url.search, url.hash);
    }
    if (host === 'github.com' && url.pathname === '/planetbintang/planetbintang.github.io') {
      return hasilResolusi('repositori', '', nilai, 'https', url.search, url.hash);
    }
    throw kesalahan(KODE.HOST, 'Host tidak termasuk daftar identitas PlanetBintang.');
  }

  function uraikan(masukan) {
    const asal = teks(masukan, 'Alamat');
    if (asal.length > BATAS_ALAMAT) {
      throw kesalahan(KODE.BATAS, 'Alamat melebihi 2.048 karakter.');
    }
    const kunci = kunciAlias(asal);
    if (ALIAS.has(kunci)) {
      const ruang = ALIAS.get(kunci);
      if (ruang === 'pemisah') {
        return Object.freeze({
          sah: true, nama: NAMA, versi: VERSI, asal: asal,
          jenis: 'PEMISAH', simbol: ':', tujuan: null,
          keterangan: 'Titik dua memisahkan ruang nama, jalur, dan parameter.'
        });
      }
      return hasilResolusi(ruang, '', asal, 'pb', '', '');
    }
    if (/^https:\/\//i.test(asal)) return identifikasiURL(asal);
    if (/^http:\/\//i.test(asal)) {
      throw kesalahan(KODE.MASUKAN, 'Alamat HTTP tidak diizinkan; gunakan HTTPS.');
    }
    if (!/^pb:\/\//i.test(asal) && !/^pb:/i.test(asal)) {
      throw kesalahan(KODE.MASUKAN, 'Alamat harus berupa alias resmi atau skema pb://.');
    }
    const isi = asal.replace(/^pb:\/\//i, '').replace(/^pb:/i, '');
    const cocok = isi.match(/^([^/?#:]+)(?::([^/?#]+))?(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/);
    if (!cocok) throw kesalahan(KODE.MASUKAN, 'Susunan alamat PB tidak sah.');
    let host = cocok[1].toLowerCase();
    let jalur = [cocok[2], cocok[3]].filter(Boolean).join('/');
    const kueri = cocok[4] ? '?' + cocok[4] : '';
    const fragmen = cocok[5] ? '#' + cocok[5] : '';
    if (host === 'planetbintang') {
      if (/^planetbintang\.github\.io(?:\/|$)/i.test(jalur)) {
        jalur = jalur.replace(/^planetbintang\.github\.io\/?/i, '');
        host = 'planetbintang.github.io';
      } else if (/^planetbintang\.com(?:\/|$)/i.test(jalur)) {
        jalur = jalur.replace(/^planetbintang\.com\/?/i, '');
        host = 'planetbintang.com';
      } else {
        host = 'planetbintang.github.io';
      }
    }
    if (host === 'com.planetbintang') host = 'planetbintang.com';
    if (host === 'planetbintang.github.io') {
      return hasilResolusi('halaman', jalur, asal, 'pb', kueri, fragmen);
    }
    if (host === 'planetbintang.com') {
      return hasilResolusi('domain', jalur, asal, 'pb', kueri, fragmen);
    }
    throw kesalahan(KODE.HOST, 'Nama host PB tidak terdaftar: ' + host);
  }

  function normalisasiBiner(nilai) {
    const biner = teks(String(nilai), 'Bilangan biner');
    if (!/^[01]+$/.test(biner)) throw kesalahan(KODE.BINER, 'Biner hanya boleh berisi 0 dan 1.');
    return biner.replace(/^0+(?=[01])/, '') || '0';
  }

  function nilaiBiner(nilai) {
    return BigInt('0b' + normalisasiBiner(nilai));
  }

  const biner = Object.freeze({
    normalisasi: normalisasiBiner,
    tambah: function (a, b) {
      return (nilaiBiner(a) + nilaiBiner(b)).toString(2);
    },
    kurang: function (a, b) {
      const x = nilaiBiner(a), y = nilaiBiner(b);
      if (x < y) throw new RangeError('Hasil pengurangan biner tidak boleh negatif.');
      return (x - y).toString(2);
    },
    kali: function (a, b) {
      return (nilaiBiner(a) * nilaiBiner(b)).toString(2);
    },
    bagi: function (a, b) {
      const x = nilaiBiner(a), y = nilaiBiner(b);
      if (y === 0n) throw new RangeError('Pembagian biner dengan nol ditolak.');
      return Object.freeze({ hasil: (x / y).toString(2), sisa: (x % y).toString(2) });
    },
    keDesimal: function (nilai) {
      return nilaiBiner(nilai).toString(10);
    },
    dariDesimal: function (nilai) {
      const angka = teks(String(nilai), 'Bilangan desimal');
      if (!/^(0|[1-9][0-9]*)$/.test(angka)) throw new TypeError('Bilangan desimal tidak sah.');
      return BigInt(angka).toString(2);
    },
    bandingkan: function (a, b) {
      const x = nilaiBiner(a), y = nilaiBiner(b);
      return x < y ? -1 : x > y ? 1 : 0;
    }
  });

  function uraikanNotasi(nilai) {
    const masukan = teks(nilai, 'Notasi');
    const posisi = masukan.indexOf(':');
    if (posisi < 0) return Object.freeze({ ruang: '.', isi: masukan, pemisah: false });
    if (masukan.indexOf(':', posisi + 1) >= 0) {
      throw kesalahan(KODE.MASUKAN, 'Notasi hanya menerima satu pemisah utama.');
    }
    return Object.freeze({
      ruang: masukan.slice(0, posisi) || '.',
      isi: masukan.slice(posisi + 1),
      pemisah: true
    });
  }

  function periksa() {
    const daftar = [
      ['.', KONFIGURASI.halaman],
      ['planetbintang', KONFIGURASI.halaman],
      ['planetbintang.github.io', KONFIGURASI.halaman],
      ['pb://planetbintang', KONFIGURASI.halaman],
      ['pb://planetbintang.github.io', KONFIGURASI.halaman],
      ['planetbintang.com', KONFIGURASI.domain],
      ['com.planetbintang', KONFIGURASI.domain],
      ['pb://planetbintang.com', KONFIGURASI.domain],
      ['pb://com.planetbintang', KONFIGURASI.domain]
    ];
    const hasil = daftar.map(function (uji) {
      const aktual = uraikan(uji[0]);
      return Object.freeze({ masukan: uji[0], lulus: aktual.alamat === uji[1] });
    });
    const binerLulus = biner.tambah('1', '1') === '10' &&
      biner.kurang('10', '1') === '1' &&
      biner.kali('10', '11') === '110' &&
      biner.bagi('110', '10').hasil === '11' &&
      biner.keDesimal('1111') === '15' &&
      biner.dariDesimal('15') === '1111';
    let lintasanDitolak = false;
    try { uraikan('pb://planetbintang/../../rahasia'); }
    catch (_) { lintasanDitolak = true; }
    const jumlah = hasil.filter(function (uji) { return uji.lulus; }).length;
    return Object.freeze({
      nama: NAMA, versi: VERSI,
      status: jumlah === daftar.length && binerLulus && lintasanDitolak ? 'LULUS' : 'GAGAL',
      aliasDiuji: jumlah, jumlahAlias: daftar.length,
      aritmatikaBiner: binerLulus,
      perlindunganLintasan: lintasanDitolak,
      rincian: Object.freeze(hasil)
    });
  }

  const API = Object.freeze({
    nama: NAMA,
    versi: VERSI,
    konfigurasi: KONFIGURASI,
    alias: ALIAS,
    uraikan: uraikan,
    uraikanNotasi: uraikanNotasi,
    normalisasiSegmen: normalisasiSegmen,
    biner: biner,
    periksa: periksa
  });

  akar.PBNotasi = API;
  if (akar.PB && typeof akar.PB === 'object') {
    akar.PB.notasi = API;
    akar.PB.uraikanNotasi = uraikan;
    if (typeof akar.PB.daftarkanLayanan === 'function') {
      try { akar.PB.daftarkanLayanan({ nama: 'MESIN_NOTASI_TITIK_DUA', versi: VERSI, status: periksa().status, catatan: 'Resolusi identitas titik, titik dua, protokol PB, dan aritmatika biner.' }); } catch (_) {}
    }
    if (typeof akar.PB.kirim === 'function') {
      try { akar.PB.kirim('pb:notasi:siap', { versi: VERSI, status: periksa().status }); } catch (_) {}
    }
  }
  if (akar.document) akar.document.dispatchEvent(new CustomEvent('pb:notasi:siap', { detail: { versi: VERSI, status: periksa().status } }));
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
