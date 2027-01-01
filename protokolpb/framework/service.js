/**
 * Pengikat layanan Protokol PB ke registri dan dispatcher.
 * Satu definisi layanan menghasilkan satu handler terdaftar yang konsisten.
 */
export function pasangLayananPB({ registry, dispatcher, id, version = "1.0.0",
  type = id, handler, capabilities = [], description = "", authorize } = {}) {
  if (!registry || typeof registry.daftar !== "function" ||
      typeof registry.aktifkan !== "function") throw new TypeError("Registri PB tidak tersedia.");
  if (!dispatcher || typeof dispatcher.register !== "function") throw new TypeError("Dispatcher PB tidak tersedia.");
  if (typeof handler !== "function") throw new TypeError("Handler layanan wajib berupa fungsi.");

  const record = registry.daftar({ id, version, handler, capabilities, description, state: "draft" });
  let unregister;
  try {
    unregister = dispatcher.register(type, async (payload, context) => {
      const current = registry.ambil(id, version);
      if (!current || current.state !== "active") throw new Error("Layanan belum aktif.");
      return handler(payload, context);
    }, { capabilities });
    registry.aktifkan(id, version);
  } catch (error) {
    if (typeof unregister === "function") unregister();
    throw error;
  }

  let detached = false;
  return Object.freeze({
    service: record,
    detach() {
      if (detached) return false;
      detached = true;
      registry.nonaktifkan(id, version);
      if (typeof unregister === "function") unregister();
      return true;
    }
  });
}
