/* In-memory registry for the PB client shell; production registry belongs on the server. */
export class PBRegistry {
  #modules = new Map();
  register(module) {
    if (!module || !/^[a-z][a-z0-9.-]{1,60}$/i.test(module.id || "")) throw new TypeError("ID modul tidak valid.");
    if (this.#modules.has(module.id)) throw new Error("Modul sudah terdaftar: " + module.id);
    const record = Object.freeze({ id: module.id, version: module.version || "1.0.0", status: "registered", capabilities: [...(module.capabilities || [])] });
    this.#modules.set(record.id, record);
    return record;
  }
  get(id) { return this.#modules.get(id) || null; }
  list() { return [...this.#modules.values()]; }
}
