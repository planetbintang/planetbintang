/**
 * Rantai middleware PB/1.0 untuk kebijakan lintas layanan.
 * Middleware berjalan berurutan; next() hanya boleh dipanggil satu kali.
 */
export class PBRantai {
  #middleware = [];

  gunakan(handler, { nama = "middleware" } = {}) {
    if (typeof handler !== "function") throw new TypeError("Middleware harus berupa fungsi.");
    if (typeof nama !== "string" || !nama.trim() || nama.length > 80) throw new TypeError("Nama middleware tidak valid.");
    const entry = Object.freeze({ nama: nama.trim(), handler });
    this.#middleware.push(entry);
    return () => {
      const index = this.#middleware.indexOf(entry);
      if (index < 0) return false;
      this.#middleware.splice(index, 1);
      return true;
    };
  }

  daftar() { return this.#middleware.map(({ nama }, urutan) => ({ nama, urutan })); }

  async jalankan(context, terminal) {
    if (typeof terminal !== "function") throw new TypeError("Handler terminal wajib berupa fungsi.");
    const stack = [...this.#middleware];
    let index = -1;
    const invoke = async (position, currentContext) => {
      if (position <= index) throw new Error("PB_MIDDLEWARE_NEXT_REPEATED");
      index = position;
      const entry = stack[position];
      if (!entry) return terminal(currentContext);
      let called = false;
      return entry.handler(currentContext, async (nextContext = currentContext) => {
        if (called) throw new Error("PB_MIDDLEWARE_NEXT_REPEATED");
        called = true;
        return invoke(position + 1, nextContext);
      });
    };
    try {
      return { ok: true, data: await invoke(0, context), middleware: stack.map(x => x.nama) };
    } catch (error) {
      return {
        ok: false,
        error: {
          code: error?.message === "PB_MIDDLEWARE_NEXT_REPEATED" ? "PB_MIDDLEWARE_NEXT_REPEATED" : "PB_MIDDLEWARE_ERROR",
          message: "Rantai middleware gagal diproses."
        },
        middleware: stack.map(x => x.nama)
      };
    }
  }
}
