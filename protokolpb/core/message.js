import { validateEnvelope } from "./validator.js";

const NAMA_KEMAMPUAN = /^[a-z][a-z0-9._-]{1,100}$/i;

/**
 * Membentuk envelope PB/1.0 yang tervalidasi.
 * ID dibuat dengan crypto.randomUUID agar tidak memakai identitas lemah.
 */
export function buatPesanPB({
  id,
  type,
  version = "1.0.0",
  timestamp = new Date().toISOString(),
  source,
  payload = {}
} = {}) {
  const messageId = id || globalThis.crypto?.randomUUID?.();
  if (!messageId) throw new Error("Secure random UUID tidak tersedia; berikan id yang aman.");
  if (typeof type !== "string" || !NAMA_KEMAMPUAN.test(type)) {
    throw new TypeError("type pesan PB tidak valid.");
  }
  if (typeof source !== "string" || !source.trim() || source.length > 120) {
    throw new TypeError("source pesan PB wajib berupa string 1–120 karakter.");
  }

  let safePayload;
  try {
    safePayload = JSON.parse(JSON.stringify(payload));
  } catch {
    throw new TypeError("payload harus dapat diserialisasi sebagai JSON.");
  }

  const envelope = {
    id: String(messageId),
    type,
    version,
    timestamp,
    source: source.trim(),
    payload: safePayload
  };
  const result = validateEnvelope(envelope);
  if (!result.valid) throw new TypeError(result.errors.join(" "));
  return Object.freeze(envelope);
}
