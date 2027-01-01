/* PB/1.0 envelope validator: browser-safe, no external dependencies. */
export function validateEnvelope(message) {
  const errors = [];
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return { valid: false, errors: ["Envelope harus berupa object."] };
  }
  for (const key of ["id", "type", "version", "timestamp", "source", "payload"]) {
    if (!(key in message)) errors.push("Field wajib tidak ada: " + key);
  }
  if (message.id !== undefined && (typeof message.id !== "string" || !message.id.trim())) errors.push("id harus string non-kosong.");
  if (message.type !== undefined && (typeof message.type !== "string" || !/^[a-z][a-z0-9._-]{1,100}$/i.test(message.type))) errors.push("type tidak valid.");
  if (message.version !== undefined && (typeof message.version !== "string" || !/^\d+\.\d+\.\d+$/.test(message.version))) errors.push("version harus SemVer sederhana.");
  if (message.timestamp !== undefined && !Number.isFinite(Date.parse(message.timestamp))) errors.push("timestamp harus tanggal ISO yang valid.");
  if (message.source !== undefined && (typeof message.source !== "string" || message.source.length > 120)) errors.push("source tidak valid.");
  return { valid: errors.length === 0, errors };
}
