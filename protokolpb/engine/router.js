/**
 * Router alamat logis pb:// ke jenis pesan yang dikenali Dispatcher.
 * Rute harus didaftarkan eksplisit; tidak ada evaluasi kode dinamis.
 */
import { uraikanAlamatPB } from "../core/identity.js";
import { buatIdentitasPB } from "../core/identity.js";

export class PBRouter {
  #executor;
  #routes = new Map();
  #source;

  constructor(executor, { source = "pb-router" } = {}) {
    if (!executor || typeof executor.execute !== "function") throw new TypeError("Executor PB tidak valid.");
    this.#executor = executor;
    this.#source = source;
  }

  register(address, { type, version = "1.0.0", requiredCapabilities = [] } = {}) {
    const parsed = uraikanAlamatPB(address);
    if (typeof type !== "string" || !/^[a-z][a-z0-9._-]{1,100}$/i.test(type)) throw new TypeError("Jenis pesan tidak valid.");
    if (!/^\d+\.\d+\.\d+$/.test(version)) throw new TypeError("Versi pesan tidak valid.");
    if (!Array.isArray(requiredCapabilities) || requiredCapabilities.some(x => typeof x !== "string")) {
      throw new TypeError("Capability rute tidak valid.");
    }
    const key = parsed.service + "/" + parsed.action;
    if (this.#routes.has(key)) throw new Error("Alamat PB sudah terdaftar: " + address);
    this.#routes.set(key, Object.freeze({ ...parsed, type, version, requiredCapabilities: Object.freeze([...requiredCapabilities]) }));
    return () => this.#routes.delete(key);
  }

  list() {
    return [...this.#routes.entries()].map(([address, route]) => ({
      address: "pb://" + address, type: route.type, version: route.version,
      requiredCapabilities: [...route.requiredCapabilities]
    }));
  }

  async dispatch(address, payload = {}, principal = null) {
    let parsed;
    try { parsed = uraikanAlamatPB(address); }
    catch (error) { return this.#error(null, "PB_ROUTE_INVALID", error.message); }
    const route = this.#routes.get(parsed.service + "/" + parsed.action);
    if (!route) return this.#error(null, "PB_ROUTE_NOT_FOUND", "Alamat PB belum didaftarkan.");
    const granted = new Set(principal?.capabilities || []);
    const missing = route.requiredCapabilities.filter(capability => !granted.has(capability));
    if (missing.length) return this.#error(null, "PB_ROUTE_FORBIDDEN", "Capability tidak mencukupi.");
    const envelope = {
      id: buatIdentitasPB("req"),
      type: route.type,
      version: route.version,
      timestamp: new Date().toISOString(),
      source: this.#source,
      payload: { action: parsed.action, query: parsed.query, data: payload }
    };
    return this.#executor.execute(envelope, principal);
  }

  #error(requestId, code, message) {
    return { ok: false, requestId, error: { code, message } };
  }
}
