/**
 * Identitas dan alamat internal Protokol PB.
 * Skema pb:// adalah alamat logis, bukan protokol jaringan tersendiri.
 */
const SAFE_PART = /^[a-z][a-z0-9._-]{1,79}$/i;

export function buatIdentitasPB(prefix = "req") {
  if (typeof prefix !== "string" || !SAFE_PART.test(prefix)) throw new TypeError("Awalan identitas PB tidak valid.");
  const uuid = globalThis.crypto?.randomUUID?.();
  const entropy = uuid || (Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 14));
  return prefix + "_" + entropy;
}

export function validasiIdentitasPB(value) {
  return typeof value === "string" && /^[a-z][a-z0-9_-]{1,100}$/i.test(value);
}

export function uraikanAlamatPB(address) {
  if (typeof address !== "string" || address.length > 512) throw new TypeError("Alamat PB harus berupa string maksimal 512 karakter.");
  const match = /^pb:\/\/([a-z][a-z0-9._-]{1,79})\/([a-z][a-z0-9._-]{1,79})(?:\?([a-zA-Z0-9._~=&%-]{1,256}))?$/i.exec(address);
  if (!match) throw new Error("Format alamat PB tidak valid. Gunakan pb://layanan/aksi.");
  return Object.freeze({ service: match[1], action: match[2], query: match[3] || "" });
}
