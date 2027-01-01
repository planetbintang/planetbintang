/**
 * REIC Batch Runtime
 * Memuat komponen batch REIC dari manifest secara eksplisit.
 * Tidak mengeksekusi path di luar direktori modules dan tidak mengubah berkas sumber.
 */
const DEFAULT_BATCHES = Object.freeze([
  "batch-0001", "batch-0002", "batch-0003", "batch-0004",
  "batch-0005", "batch-0006", "batch-0007", "batch-0008",
  "batch-0009", "batch-0010-01", "batch-0010-02", "batch-0011"
]);
// batch-0012 has the exact same Git tree as batch-0010-01 and is intentionally
// excluded from the active registry to prevent duplicate module registration.
export const DUPLICATE_BATCHES = Object.freeze(["batch-0012"]);
const FORMATS = Object.freeze(["index.reic", "index.reicss", "index.reicjs"]);

function safeRelativePath(value) {
  if (typeof value !== "string" || value.startsWith("/") || value.includes("\\") ||
      value.split("/").some(part => !part || part === "." || part === "..")) {
    throw new TypeError("Jalur komponen batch tidak aman.");
  }
  if (!value.startsWith("modules/") ||
      !FORMATS.includes(value.split("/").at(-1))) {
    throw new TypeError("Jalur komponen harus menunjuk berkas REIC yang dikenal.");
  }
  return value;
}

function legacyRecords(manifest) {
  if (!Array.isArray(manifest.modules)) return [];
  return manifest.modules.map(item => {
    const id = String(item.id ?? "").trim();
    const slug = String(item.name ?? "").toLowerCase()
      .normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!id || !slug) throw new Error("Manifest lama berisi identitas modul kosong.");
    const folder = `modules/${id}-${slug}`;
    return { id, title: String(item.name), files: FORMATS.map(name => `${folder}/${name}`) };
  });
}

export function createReicBatchRuntime(options = {}) {
  const baseUrl = (options.baseUrl ?? new URL("./", import.meta.url).href).replace(/\\/$/, "");
  const fetcher = options.fetch ?? globalThis.fetch?.bind(globalThis);
  const documentRef = options.document ?? globalThis.document;
  const URLRef = options.URL ?? globalThis.URL;
  const BlobRef = options.Blob ?? globalThis.Blob;
  if (typeof fetcher !== "function") throw new Error("Fetch API tidak tersedia.");
  if (!documentRef?.createElement || !URLRef?.createObjectURL || !BlobRef) {
    throw new Error("Lingkungan DOM dan Blob URL diperlukan untuk menjalankan batch REIC.");
  }

  const cache = new Map();
  async function readText(path) {
    const response = await fetcher(`${baseUrl}/${path}`);
    if (!response.ok) throw new Error(`Gagal membaca ${path}: HTTP ${response.status}`);
    return response.text();
  }
  async function readManifest(batchName) {
    if (!DEFAULT_BATCHES.includes(batchName)) throw new Error("Nama batch tidak terdaftar.");
    const cacheKey = `${batchName}:manifest`;
    if (cache.has(cacheKey)) return cache.get(cacheKey);
    const raw = await readText(`${batchName}/${batchName.startsWith("batch-0001") || /^batch-000[2-6]$/.test(batchName) ? "manifest.json" : "batch-manifest.json"}`);
    const manifest = JSON.parse(raw);
    const records = Array.isArray(manifest.records) ? manifest.records : legacyRecords(manifest);
    const normalized = records.map(record => {
      if (!record || !Array.isArray(record.files) || record.files.length !== 3) {
        throw new Error(`Manifest ${batchName} memiliki rekaman modul yang tidak lengkap.`);
      }
      const files = record.files.map(safeRelativePath);
      for (const required of FORMATS) {
        if (!files.some(file => file.endsWith("/" + required))) {
          throw new Error(`Modul ${record.id} tidak memiliki ${required}.`);
        }
      }
      return { id: String(record.id), title: String(record.title ?? record.name ?? record.id), files };
    });
    const result = { batch: batchName, manifest, records: normalized };
    cache.set(cacheKey, result);
    return result;
  }

  async function loadModule(batchName, moduleId, mountTarget) {
    if (!mountTarget?.appendChild) throw new TypeError("Target pemasangan modul tidak valid.");
    const { records } = await readManifest(batchName);
    const record = records.find(item => item.id === String(moduleId));
    if (!record) throw new Error(`Modul ${moduleId} tidak ditemukan pada ${batchName}.`);
    const contents = await Promise.all(record.files.map(readText));
    const byExt = Object.fromEntries(record.files.map((file, index) => [file.split("/").at(-1), contents[index]]));
    const wrapper = documentRef.createElement("div");
    wrapper.dataset.reicBatch = batchName;
    wrapper.dataset.reicModule = record.id;
    const parsed = new DOMParser().parseFromString(byExt["index.reic"], "text/html");
    const section = parsed.querySelector(".reic-module, reic-module, [data-reic-module]");
    if (!section) throw new Error(`Markup modul ${record.id} tidak memiliki elemen akar REIC.`);
    wrapper.appendChild(documentRef.importNode(section, true));
    const style = documentRef.createElement("style");
    style.dataset.reicBatchStyle = record.id;
    style.textContent = byExt["index.reicss"];
    mountTarget.appendChild(style);
    mountTarget.appendChild(wrapper);
    const moduleUrl = URLRef.createObjectURL(new BlobRef([byExt["index.reicjs"]], { type: "text/javascript" }));
    let dispose = null;
    try {
      const implementation = await import(moduleUrl);
      if (typeof implementation.mount === "function") {
        const result = implementation.mount(wrapper);
        if (typeof result === "function") dispose = result;
      }
    } catch (error) {
      wrapper.remove();
      style.remove();
      throw new Error(`Runtime modul ${record.id} gagal dijalankan: ${error.message}`, { cause: error });
    } finally {
      URLRef.revokeObjectURL(moduleUrl);
    }
    return {
      id: record.id,
      title: record.title,
      element: wrapper,
      dispose() {
        try { dispose?.(); } finally { wrapper.remove(); style.remove(); }
      }
    };
  }

  return Object.freeze({
    listBatches: () => [...DEFAULT_BATCHES],
    inspectBatch: readManifest,
    loadModule
  });
}

export { DEFAULT_BATCHES };
