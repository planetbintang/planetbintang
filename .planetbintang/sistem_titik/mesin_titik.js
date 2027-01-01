/* Mesin sistem titik PlanetBintang. Modul mandiri, aman, dan kompatibel dengan Protokol PB lama. */
(function (global) {
  'use strict';

  if (global.PBTitik && global.PBTitik.versi) return;

  const KONFIGURASI = Object.freeze({
    nama: 'SISTEM TITIK PLANETBINTANG',
    versi: '1.0.0',
    bahasa: 'id-ID',
    repositori: 'planetbintang/planetbintang.github.io',
    cabang: 'io',
    akarPages: 'https://planetbintang.github.io/',
    akarCom: 'https://planetbintang.com/',
    skema: 'pb://',
    ruangAkar: '.planetbintang/',
    ruangTitikDua: ':/',
    batasAlamat: 2048,
    batasSegmen: 128
  });

  const ALIAS = Object.freeze({
    'planetbintang': KONFIGURASI.akarPages,
    'planetbintang.github.io': KONFIGURASI.akarPages,
    'planetbintang.com': KONFIGURASI.akarCom,
    'com.planetbintang': KONFIGURASI.akarCom
  });

  function wajibTeks(nilai, nama) {
    if (typeof nilai !== 'string' || !nilai.trim()) {
      throw new TypeError(nama + ' harus berupa teks yang tidak kosong.');
    }
    return nilai.trim();
  }

  function normalisasiBiner(nilai) {
    const teks = String(nilai);
    if (!/^[01]+$/.test(teks)) {
      throw new TypeError('Bilangan biner hanya boleh berisi angka 0 dan 1.');
    }
    return teks.replace(/^0+(?=[01])/, '') || '0';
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
      const x = nilaiBiner(a);
      const y = nilaiBiner(b);
      if (x < y) throw new RangeError('Hasil pengurangan tidak boleh negatif.');
      return (x - y).toString(2);
    },
    kali: function (a, b) {
      return (nilaiBiner(a) * nilaiBiner(b)).toString(2);
    },
    bagi: function (a, b) {
      const x = nilaiBiner(a);
      const y = nilaiBiner(b);
      if (y === 0n) throw new RangeError('Pembagian dengan nol tidak diizinkan.');
      return Object.freeze({
        hasil: (x / y).toString(2),
        sisa: (x % y).toString(2)
      });
    },
    keDesimal: function (nilai) {
      return nilaiBiner(nilai).toString(10);
    },
    dariDesimal: function (nilai) {
      const teks = String(nilai);
      if (!/^(0|[1-9][0-9]*)$/.test(teks)) {
        throw new TypeError('Bilangan desimal tidak sah.');
      }
      return BigInt(teks).toString(2);
    },
    operasi: function (jenis, a, b) {
      if (!Object.prototype.hasOwnProperty.call(this, jenis) ||
          ['normalisasi', 'keDesimal', 'dariDesimal', 'operasi'].includes(jenis)) {
        throw new TypeError('Operasi biner tidak dikenal.');
      }
      return this[jenis](a, b);
    }
  });

  function uraikanSegmen(jalur) {
    const hasil = [];
    String(jalur || '').replace(/\\/g, '/').split('/').forEach(function (bagian) {
      if (!bagian || bagian === '.' || bagian === ':' || bagian.toLowerCase() === '.com') return;
      let nilai;
      try {
        nilai = decodeURIComponent(bagian);
      } catch (kesalahan) {
        throw new TypeError('Pengodean alamat tidak sah.');
      }
      if (nilai === '..' || nilai.includes('/') || nilai.includes('\\') ||
          /[\u0000-\u001f\u007f]/.test(nilai)) {
        throw new Error('Jalur keluar dari akar sistem ditolak.');
      }
      if (nilai.length > KONFIGURASI.batasSegmen) {
        throw new RangeError('Nama bagian alamat terlalu panjang.');
      }
      hasil.push(nilai);
    });
    return hasil;
  }

  function hasilAlamat(domain, bagian, kueri, fragmen, asal) {
    const akar = ALIAS[domain];
    if (!akar) throw new Error('Identitas domain tidak terdaftar: ' + domain);
    const jalur = bagian.map(encodeURIComponent).join('/');
    return Object.freeze({
      sah: true,
      skema: 'pb',
      domain: domain,
      akar: bagian.length === 0,
      jalur: bagian.join('/'),
      alamatAsal: asal,
      alamatTujuan: akar + jalur + kueri + fragmen,
      tujuan: akar
    });
  }

  function uraikanAlamat(masukan) {
    const asal = wajibTeks(masukan, 'Alamat');
    if (asal.length > KONFIGURASI.batasAlamat) {
      throw new RangeError('Alamat melebihi batas 2.048 karakter.');
    }

    const polos = asal.toLowerCase();
    const akarPages = [
      '.', ':', 'pb://', 'pb:', 'planetbintang',
      'planetbintang/', 'planetbintang/planetbintang.github.io',
      'planetbintang.github.io'
    ];
    const akarCom = ['planetbintang.com', 'com.planetbintang'];
    if (akarPages.includes(polos)) return hasilAlamat('planetbintang.github.io', [], '', '', asal);
    if (akarCom.includes(polos)) return hasilAlamat('planetbintang.com', [], '', '', asal);

    let domain = '';
    let jalur = '';
    let kueri = '';
    let fragmen = '';
    let nilai = asal.replace(/^web\+pb:\/\//i, 'pb://');

    if (/^https?:\/\//i.test(nilai)) {
      let alamat;
      try { alamat = new URL(nilai); }
      catch (kesalahan) { throw new TypeError('Alamat web tidak sah.'); }
      if (alamat.protocol !== 'https:') throw new Error('Alamat resmi wajib memakai HTTPS.');
      if (alamat.username || alamat.password || alamat.port) {
        throw new Error('Kredensial dan port khusus tidak diizinkan.');
      }
      domain = alamat.hostname.toLowerCase();
      jalur = alamat.pathname;
      kueri = alamat.search;
      fragmen = alamat.hash;
    } else {
      const isi = nilai.replace(/^pb:\/\//i, '').replace(/^pb:/i, '');
      const cocok = isi.match(/^([^/?#]+)(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/);
      if (!cocok) throw new TypeError('Format alamat PB tidak dikenal.');
      domain = cocok[1].toLowerCase();
      jalur = cocok[2] || '';
      kueri = cocok[3] ? '?' + cocok[3] : '';
      fragmen = cocok[4] ? '#' + cocok[4] : '';

      if (domain === 'planetbintang' && /^planetbintang\.github\.io(?:\/|$)/i.test(jalur)) {
        jalur = jalur.replace(/^planetbintang\.github\.io/i, '');
        domain = 'planetbintang.github.io';
      } else if (domain === 'planetbintang' && /^planetbintang\.com(?:\/|$)/i.test(jalur)) {
        jalur = jalur.replace(/^planetbintang\.com/i, '');
        domain = 'planetbintang.com';
      } else if (domain === 'planetbintang') {
        domain = 'planetbintang.github.io';
      }
    }

    const bagian = uraikanSegmen(jalur);
    if (bagian.length && bagian[0].toLowerCase() === 'planetbintang.github.io' &&
        domain === 'planetbintang.github.io') bagian.shift();
    return hasilAlamat(domain, bagian, kueri, fragmen, asal);
  }

  function periksa() {
    const uji = [
      biner.tambah('1', '1') === '10',
      biner.kurang('10', '1') === '1',
      biner.kali('10', '11') === '110',
      biner.bagi('110', '10').hasil === '11',
      uraikanAlamat('pb://planetbintang').alamatTujuan === KONFIGURASI.akarPages,
      uraikanAlamat('pb://planetbintang.com').alamatTujuan === KONFIGURASI.akarCom
    ];
    return Object.freeze({
      nama: KONFIGURASI.nama,
      versi: KONFIGURASI.versi,
      status: uji.every(Boolean) ? 'LULUS' : 'GAGAL',
      jumlahPengujian: uji.length,
      pengujianLulus: uji.filter(Boolean).length,
      pengujianGagal: uji.filter(function (nilai) { return !nilai; }).length,
      waktu: new Date().toISOString()
    });
  }

  function bukaAlamat(masukan) {
    const hasil = uraikanAlamat(masukan);
    return hasil.alamatTujuan;
  }

  const API = Object.freeze({
    versi: KONFIGURASI.versi,
    konfigurasi: KONFIGURASI,
    alias: ALIAS,
    biner: biner,
    uraikanAlamat: uraikanAlamat,
    bukaAlamat: bukaAlamat,
    periksa: periksa
  });

  Object.defineProperty(global, 'PBTitik', {
    value: API,
    configurable: false,
    enumerable: true,
    writable: false
  });

  if (global.document) {
    global.document.dispatchEvent(new CustomEvent('pb:titik:siap', { detail: periksa() }));
  }
})(window);
