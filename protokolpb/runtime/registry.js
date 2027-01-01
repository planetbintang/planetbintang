/**
 * Registri layanan Protokol PB/1.0.
 * Registrasi eksplisit, versi, status, dan capability; tanpa Workflow.
 */
const ID = /^[a-z][a-z0-9._-]{1,80}$/;
const VERSION = /^\d+\.\d+\.\d+$/;
const STATES = new Set(["draft", "active", "disabled", "deprecated"]);

export class RegistriPB {
  #services = new Map();
  #events = [];

  daftar({ id, version = "1.0.0", handler, capabilities = [], description = "", state = "draft" } = {}) {
    if (typeof id !== "string" || !ID.test(id)) throw new TypeError("ID layanan PB tidak valid.");
    if (typeof version !== "string" || !VERSION.test(version)) throw new TypeError("Versi layanan harus MAJOR.MINOR.PATCH.");
    if (typeof handler !== "function") throw new TypeError("Handler layanan wajib berupa fungsi.");
    if (!Array.isArray(capabilities) || capabilities.some(x => typeof x !== "string" || !ID.test(x))) {
      throw new TypeError("Daftar capability tidak valid.");
    }
    if (!STATES.has(state)) throw new TypeError("Status layanan tidak dikenal.");
    const key = id + "@" + version;
    if (this.#services.has(key)) throw new Error("Layanan sudah terdaftar: " + key);
    const record = Object.freeze({
      id, version, handler, capabilities: Object.freeze([...new Set(capabilities)]),
      description: String(description).slice(0, 500), state, registeredAt: new Date().toISOString()
    });
    this.#services.set(key, record);
    this.#catat("service.registered", { id, version, state });
    return this.#publik(record);
  }

  aktifkan(id, version) { return this.#ubah(id, version, "active"); }
  nonaktifkan(id, version) { return this.#ubah(id, version, "disabled"); }
  #ubah(id, version, state) {
    const key = id + "@" + version;
    const current = this.#services.get(key);
    if (!current) throw new Error("Layanan tidak ditemukan: " + key);
    const next = Object.freeze({ ...current, state, updatedAt: new Date().toISOString() });
    this.#services.set(key, next);
    this.#catat("service.state_changed", { id, version, state });
    return this.#publik(next);
  }

  ambil(id, version) {
    const item = this.#services.get(id + "@" + version);
    return item ? this.#publik(item) : null;
  }

  handler(id, version) {
    const item = this.#services.get(id + "@" + version);
    if (!item || item.state !== "active") return null;
    return item.handler;
  }

  daftarSemua() {
    return [...this.#services.values()].map(item => this.#publik(item));
  }

  riwayat() { return this.#events.map(event => ({ ...event, data: { ...event.data } })); }

  #publik(item) {
    const { handler, ...safe } = item;
    return { ...safe, capabilities: [...safe.capabilities] };
  }
  #catat(event, data) {
    this.#events.push(Object.freeze({ event, data: Object.freeze({ ...data }), at: new Date().toISOString() }));
    if (this.#events.length > 1000) this.#events.shift();
  }
}
