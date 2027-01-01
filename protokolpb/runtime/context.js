/** Utilitas konteks eksekusi PB; tidak menyimpan rahasia atau data global. */
const SECRET_KEYS = /token|secret|password|authorization|api.?key|cookie/i;

export function buatKonteksPB({ requestId, source = "unknown", principal = null, signal, capabilities = [] } = {}) {
  const startedAt = Date.now();
  const aman = (value) => {
    if (Array.isArray(value)) return value.map(aman);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, SECRET_KEYS.test(key) ? "[DIRAHASIAKAN]" : aman(item)]));
  };
  const catat = (level, event, data = {}) => {
    const record = { protocol: "PB/1.0", requestId: requestId || null, source, level, event, data: aman(data), at: new Date().toISOString() };
    const sink = level === "error" ? console.error : level === "warn" ? console.warn : console.info;
    sink("[PB]", record);
    return record;
  };
  return Object.freeze({
    requestId: requestId || null,
    source,
    principal,
    signal: signal || new AbortController().signal,
    capabilities: Object.freeze([...capabilities]),
    elapsed: () => Date.now() - startedAt,
    log: Object.freeze({
      info: (event, data) => catat("info", event, data),
      warn: (event, data) => catat("warn", event, data),
      error: (event, data) => catat("error", event, data)
    }),
    hasCapability: (name) => capabilities.includes(name)
  });
}
