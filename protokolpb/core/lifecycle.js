/** Pengendali siklus hidup komponen Protokol PB. */
const TRANSITIONS = Object.freeze({
  created: ["configured", "stopped"],
  configured: ["starting", "stopped"],
  starting: ["ready", "failed", "stopping"],
  ready: ["degraded", "stopping", "failed"],
  degraded: ["ready", "stopping", "failed"],
  stopping: ["stopped", "failed"],
  stopped: ["configured"],
  failed: ["configured", "stopped"]
});

export class SiklusHidupPB {
  #state = "created";
  #history = [];
  #listeners = new Set();

  get status() { return this.#state; }
  get riwayat() { return this.#history.map(item => ({ ...item })); }

  pindah(next, detail = {}) {
    if (!Object.hasOwn(TRANSITIONS, this.#state)) throw new Error("Status sumber tidak dikenal.");
    if (!TRANSITIONS[this.#state].includes(next)) {
      throw new Error("Transisi siklus hidup PB tidak diizinkan: " + this.#state + " → " + next);
    }
    const previous = this.#state;
    this.#state = next;
    const event = Object.freeze({
      previous, current: next,
      detail: this.#sanitize(detail),
      at: new Date().toISOString()
    });
    this.#history.push(event);
    if (this.#history.length > 500) this.#history.shift();
    for (const listener of this.#listeners) {
      try { listener({ ...event }); } catch (error) { queueMicrotask(() => { throw error; }); }
    }
    return { ...event };
  }

  dengarkan(listener) {
    if (typeof listener !== "function") throw new TypeError("Listener harus berupa fungsi.");
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #sanitize(value) {
    if (!value || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map(item => this.#sanitize(item));
    return Object.fromEntries(Object.entries(value).map(([key, item]) =>
      [/token|secret|password|authorization|api.?key|cookie/i.test(key) ? key : key,
        /token|secret|password|authorization|api.?key|cookie/i.test(key) ? "[DIRAHASIAKAN]" : this.#sanitize(item)]
    ));
  }
}
