function binerValid(nilai) {
  if (typeof nilai !== "string" || !/^[01]+$/u.test(nilai)) throw new TypeError("Data biner hanya boleh berisi nol dan satu.");
  return BigInt("0b" + nilai);
}
export function teksKeBiner(teks) {
  if (typeof teks !== "string") throw new TypeError("Masukan harus berupa teks.");
  return Array.from(new TextEncoder().encode(teks), byte => byte.toString(2).padStart(8, "0")).join(" ");
}
export function binerKeTeks(biner) {
  if (typeof biner !== "string" || !/^[01]+(?:\s+[01]+)*$/u.test(biner.trim())) throw new TypeError("Format biner teks tidak sah.");
  const byte = biner.trim().split(/\s+/u).map(kelompok => {
    if (kelompok.length !== 8) throw new RangeError("Setiap byte harus berisi delapan bit.");
    return Number.parseInt(kelompok, 2);
  });
  return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(byte));
}
export function jumlahBiner(a, b) { return (binerValid(a) + binerValid(b)).toString(2); }
export function kurangBiner(a, b) {
  const hasil = binerValid(a) - binerValid(b);
  if (hasil < 0n) throw new RangeError("Hasil pengurangan tidak boleh negatif.");
  return hasil.toString(2);
}
export function kaliBiner(a, b) { return (binerValid(a) * binerValid(b)).toString(2); }
export function bagiBiner(a, b) {
  const pembagi = binerValid(b);
  if (pembagi === 0n) throw new RangeError("Pembagian dengan nol tidak diizinkan.");
  const nilai = binerValid(a);
  return Object.freeze({ hasil: (nilai / pembagi).toString(2), sisa: (nilai % pembagi).toString(2) });
}
export function operasiBit(a, b, operasi) {
  const kiri = binerValid(a), kanan = binerValid(b);
  const fungsi = { DAN: () => kiri & kanan, ATAU: () => kiri | kanan, XOR: () => kiri ^ kanan }[operasi];
  if (!fungsi) throw new TypeError("Operasi bit tidak dikenal.");
  return fungsi().toString(2);
}
export function bukanBiner(a, lebar = a.length) {
  const nilai = binerValid(a);
  if (!Number.isInteger(lebar) || lebar < a.length || lebar > 4096) throw new RangeError("Lebar bit tidak sah.");
  const topeng = (1n << BigInt(lebar)) - 1n;
  return (nilai ^ topeng).toString(2).padStart(lebar, "0");
}
export function hitungAritmetika(a, b) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) throw new RangeError("Masukan harus berupa bilangan bulat aman.");
  const kiri = BigInt(a), kanan = BigInt(b);
  if (kanan === 0n) throw new RangeError("Pembagi tidak boleh nol.");
  return Object.freeze({ tambah: (kiri + kanan).toString(), kurang: (kiri - kanan).toString(),
    kali: (kiri * kanan).toString(), bagi: (kiri / kanan).toString(), sisa: (kiri % kanan).toString(),
    binerKiri: kiri.toString(2), binerKanan: kanan.toString(2) });
}
export async function sidikData(data) {
  if (!(data instanceof Uint8Array)) throw new TypeError("Data harus berupa Uint8Array.");
  if (!globalThis.crypto?.subtle) throw new Error("API SHA-256 tidak tersedia.");
  const hasil = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hasil), byte => byte.toString(16).padStart(2, "0")).join("");
}
