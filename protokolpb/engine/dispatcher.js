import { validateEnvelope } from "../core/validator.js";

/** Dispatcher PB/1: pemetaan pesan ke handler dengan izin dan batas waktu. */
export class PBDispatcher {
  #handlers = new Map();
  #timeout;
  #maxPayloadBytes;
  #authorize;
  #seen = new Map();

  constructor({ timeoutMs = 15000, maxPayloadBytes = 1048576, authorize = async () => true } = {}) {
    if (!Number.isInteger(timeoutMs) || timeoutMs < 1) throw new TypeError("timeoutMs tidak valid.");
    if (!Number.isInteger(maxPayloadBytes) || maxPayloadBytes < 1) throw new TypeError("maxPayloadBytes tidak valid.");
    this.#timeout = timeoutMs;
    this.#maxPayloadBytes = maxPayloadBytes;
    this.#authorize = authorize;
  }

  register(type, handler, { capabilities = [], replace = false } = {}) {
    if (typeof type !== "string" || !/^[a-z][a-z0-9._-]{1,100}$/i.test(type)) throw new TypeError("Jenis pesan tidak valid.");
    if (typeof handler !== "function") throw new TypeError("Handler harus berupa fungsi.");
    if (this.#handlers.has(type) && !replace) throw new Error("Handler sudah terdaftar: " + type);
    this.#handlers.set(type, Object.freeze({ handler, capabilities: Object.freeze([...capabilities]) }));
    return () => this.#handlers.delete(type);
  }

  list() { return [...this.#handlers.keys()]; }

  async dispatch(message, principal = null) {
    const check = validateEnvelope(message);
    if (!check.valid) return { ok: false, requestId: message?.id ?? null, error: { code: "PB_INVALID_ENVELOPE", message: "Pesan tidak memenuhi kontrak PB.", details: check.errors } };
    if (message.version.split(".")[0] !== "1") return this.#error(message.id, "PB_VERSION_UNSUPPORTED", "Versi protokol tidak didukung.");
    let size;
    try { size = new TextEncoder().encode(JSON.stringify(message.payload)).byteLength; }
    catch { return this.#error(message.id, "PB_PAYLOAD_UNSERIALIZABLE", "Payload tidak dapat diserialisasi."); }
    if (size > this.#maxPayloadBytes) return this.#error(message.id, "PB_PAYLOAD_TOO_LARGE", "Ukuran payload melewati batas.");
    const route = this.#handlers.get(message.type);
    if (!route) return this.#error(message.id, "PB_HANDLER_NOT_FOUND", "Handler tidak ditemukan.");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error("Waktu eksekusi habis.")), this.#timeout);
    try {
      const allowed = await this.#authorize({ principal, message, capabilities: route.capabilities });
      if (!allowed) return this.#error(message.id, "PB_FORBIDDEN", "Izin tidak mencukupi.");
      const cacheKey = String(principal?.id ?? principal?.sub ?? "anonymous") + ":" + message.id;
      if (this.#seen.has(cacheKey)) return this.#seen.get(cacheKey);
      const context = Object.freeze({
        requestId: message.id,
        source: message.source,
        principal,
        capabilities: route.capabilities,
        signal: controller.signal,
        now: () => new Date().toISOString()
      });
      const data = await Promise.race([
        Promise.resolve().then(() => route.handler(message.payload, context)),
        new Promise((_, reject) => controller.signal.addEventListener("abort", () => reject(controller.signal.reason || new Error("Dibatalkan.")), { once: true }))
      ]);
      const response = { ok: true, requestId: message.id, data: data ?? null };
      this.#remember(cacheKey, response);
      return response;
    } catch (error) {
      const timedOut = controller.signal.aborted;
      return this.#error(message.id, timedOut ? "PB_TIMEOUT" : "PB_HANDLER_ERROR", timedOut ? "Handler melewati batas waktu." : "Handler gagal diproses.");
    } finally { clearTimeout(timer); }
  }

  #error(requestId, code, message) { return { ok: false, requestId, error: { code, message } }; }
  #remember(id, response) {
    this.#seen.set(id, response);
    if (this.#seen.size > 500) this.#seen.delete(this.#seen.keys().next().value);
  }
}
