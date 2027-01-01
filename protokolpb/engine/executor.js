/**
 * Pelaksana tugas PB dengan batas konkurensi dan antrean.
 * Tidak menjalankan kode tidak tepercaya; handler harus didaftarkan server.
 */
export class PBExecutor {
  #dispatcher;
  #limit;
  #maxQueue;
  #active = 0;
  #queue = [];
  #closed = false;
  #completed = 0;
  #rejected = 0;

  constructor(dispatcher, { concurrency = 4, maxQueue = 100 } = {}) {
    if (!dispatcher || typeof dispatcher.dispatch !== "function") throw new TypeError("Dispatcher PB tidak valid.");
    if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 128) throw new RangeError("concurrency harus 1–128.");
    if (!Number.isInteger(maxQueue) || maxQueue < 0 || maxQueue > 10000) throw new RangeError("maxQueue harus 0–10000.");
    this.#dispatcher = dispatcher;
    this.#limit = concurrency;
    this.#maxQueue = maxQueue;
  }

  get status() {
    return Object.freeze({
      closed: this.#closed, active: this.#active, queued: this.#queue.length,
      concurrency: this.#limit, completed: this.#completed, rejected: this.#rejected
    });
  }

  execute(envelope, principal = null) {
    if (this.#closed) return Promise.resolve(this.#failure(envelope, "PB_EXECUTOR_CLOSED", "Executor sudah dihentikan."));
    if (this.#active >= this.#limit && this.#queue.length >= this.#maxQueue) {
      this.#rejected++;
      return Promise.resolve(this.#failure(envelope, "PB_QUEUE_FULL", "Antrean eksekusi sedang penuh."));
    }
    return new Promise(resolve => {
      this.#queue.push({ envelope, principal, resolve });
      this.#drain();
    });
  }

  async #drain() {
    while (!this.#closed && this.#active < this.#limit && this.#queue.length) {
      const task = this.#queue.shift();
      this.#active++;
      Promise.resolve()
        .then(() => this.#dispatcher.dispatch(task.envelope, task.principal))
        .then(result => { this.#completed++; task.resolve(result); })
        .catch(() => task.resolve(this.#failure(task.envelope, "PB_EXECUTION_FAILED", "Eksekusi PB gagal.")))
        .finally(() => { this.#active--; this.#drain(); });
    }
  }

  stop({ rejectQueued = true } = {}) {
    this.#closed = true;
    if (rejectQueued) {
      for (const task of this.#queue.splice(0)) {
        task.resolve(this.#failure(task.envelope, "PB_EXECUTOR_STOPPED", "Tugas dibatalkan karena executor dihentikan."));
      }
    }
    return this.status;
  }

  start() {
    if (!this.#closed) return this.status;
    this.#closed = false;
    this.#drain();
    return this.status;
  }

  #failure(envelope, code, message) {
    return { ok: false, requestId: envelope?.id ?? null, error: { code, message } };
  }
}
