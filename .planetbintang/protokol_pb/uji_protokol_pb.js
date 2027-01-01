/* Pengujian otomatis mesin Protokol PB menggunakan Node.js bawaan. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const sumber=fs.readFileSync(path.join(__dirname,'mesin_protokol_pb.js'),'utf8');
const lingkungan={console,URL,Map,Set,Date,Object,TypeError,RangeError,Error,BigInt,window:{console}};
vm.runInNewContext(sumber,lingkungan,{filename:'mesin_protokol_pb.js'});
const pb=lingkungan.window.PB;
assert.ok(pb,'Objek PB harus tersedia.');
assert.equal(pb.versi,'1.2.0');
assert.equal(pb.lapisan.length,10);

const akar=[
 '.',':','pb://','pb:','planetbintang','planetbintang/',
 'planetbintang/planetbintang.github.io','planetbintang.github.io',
 'planetbintang.com','com.planetbintang',
 'pb://planetbintang','pb://planetbintang.github.io',
 'pb://planetbintang/planetbintang.github.io',
 'pb://planetbintang.com','pb://com.planetbintang',
 'https://planetbintang.github.io/',
 'https://planetbintang.com/.com',
 'https://planetbintang.com/planetbintang.github.io'
];
for(const alamat of akar){const hasil=pb.uraiAlamat(alamat);assert.equal(hasil.sah,true,alamat);assert.equal(hasil.akar,true,alamat);assert.equal(hasil.jalur,'',alamat);}

const jalur=[
 ['pb://planetbintang/galeri','galeri','https://planetbintang.github.io/'],
 ['pb://planetbintang.github.io/perpustakaan','perpustakaan','https://planetbintang.github.io/'],
 ['pb://planetbintang/planetbintang.github.io/ai','ai','https://planetbintang.github.io/'],
 ['planetbintang/planetbintang.github.io/aireber','aireber','https://planetbintang.github.io/'],
 ['pb://planetbintang.com/layanan/data','layanan/data','https://planetbintang.com/'],
 ['https://planetbintang.github.io/galeri/index.html','galeri/index.html','https://planetbintang.github.io/'],
 ['https://planetbintang.com/.com/pusat','pusat','https://planetbintang.com/']
];
for(const [alamat,harapan,tujuan] of jalur){const hasil=pb.uraiAlamat(alamat);assert.equal(hasil.jalur,harapan,alamat);assert.equal(hasil.tujuan,tujuan,alamat);}

assert.throws(()=>pb.uraiAlamat('https://contoh.invalid/'),/tidak terdaftar/);
assert.throws(()=>pb.uraiAlamat('http://planetbintang.com/'),/HTTPS/);
assert.throws(()=>pb.uraiAlamat('https://user@planetbintang.com/'),/Kredensial/);
assert.throws(()=>pb.uraiAlamat('https://planetbintang.com:8443/'),/Kredensial/);
assert.throws(()=>pb.uraiAlamat('pb://planetbintang/../../rahasia'),/lintasan keluar/);
assert.throws(()=>pb.uraiAlamat('pb://planetbintang/%2e%2e/rahasia'),/lintasan keluar/);
assert.throws(()=>pb.uraiAlamat('pb://planetbintang/%2F%2Fevil'),/lintasan keluar/);
assert.throws(()=>pb.uraiAlamat('pb://planetbintang/'+'a'.repeat(2050)),/2.048/);

assert.equal(pb.biner.tambah('1010','11'),'1101');
assert.equal(pb.biner.normalisasi('0'),'0');
assert.equal(pb.biner.tambah('0','0'),'0');
assert.equal(pb.biner.kali('0','101'),'0');
assert.equal(pb.biner.kurang('1101','11'),'1010');
assert.equal(pb.biner.kali('101','11'),'1111');
assert.deepEqual({...pb.biner.bagi('1111','11')},{hasil:'101',sisa:'0'});
assert.equal(pb.biner.keDesimal('11111111'),'255');
assert.equal(pb.biner.dariDesimal('256'),'100000000');
assert.throws(()=>pb.biner.tambah('102','1'),/biner/);
assert.throws(()=>pb.biner.kurang('1','10'),/negatif/);
assert.throws(()=>pb.biner.bagi('10','0'),/nol/);

let jumlah=0;
const berhenti=pb.dengarkan('uji:siap',()=>{jumlah+=1;});
assert.equal(pb.kirim('uji:siap',{nilai:1}),1);
assert.equal(jumlah,1);
berhenti();
assert.equal(pb.kirim('uji:siap',{nilai:2}),0);
assert.equal(jumlah,1);
const layanan=pb.daftarkanLayanan({nama:'MESIN_UJI',versi:'1.0.0'});
assert.equal(layanan.nama,'MESIN_UJI');
assert.equal(pb.perbaruiStatus('MESIN_UJI','AKTIF').status,'AKTIF');
assert.equal(pb.daftarLayanan().length,1);
assert.equal(pb.periksa().status,'SIAP');
process.stdout.write('LULUS: pengujian alamat, keamanan, layanan, peristiwa, dan aritmetika biner PB.\n');
