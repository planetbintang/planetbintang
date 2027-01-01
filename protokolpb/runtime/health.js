import { validatePBConfig } from "../configuration/validate.js";

/**
 * Pemeriksaan liveness/readiness untuk backend PB.
 * Tidak mengembalikan principal, payload, variabel lingkungan, atau rahasia.
 */
export function buatPemeriksaanPB({ dispatcher, executor, registry, config } = {}) {
  const periksa = () => {
    const configCheck = validatePBConfig(config);
    const executorStatus = executor?.status || null;
    const services = typeof registry?.daftarSemua === "function" ? registry.daftarSemua() : [];
    const handlers = typeof dispatcher?.list === "function" ? dispatcher.list() : [];
    const activeServices = services.filter(item => item.state === "active").length;
    const live = Boolean(dispatcher && executor && registry);
    const checks = [
      { name: "configuration", ok: configCheck.valid },
      { name: "executor", ok: Boolean(executorStatus && !executorStatus.closed) },
      { name: "dispatcher", ok: handlers.length > 0 },
      { name: "service-registry", ok: activeServices > 0 }
    ];
    return Object.freeze({
      protocol: "PB/1.0",
      live,
      ready: live && checks.every(item => item.ok),
      checkedAt: new Date().toISOString(),
      checks,
      runtime: executorStatus ? {
        active: executorStatus.active,
        queued: executorStatus.queued,
        concurrency: executorStatus.concurrency,
        completed: executorStatus.completed,
        rejected: executorStatus.rejected
      } : null,
      services: { registered: services.length, active: activeServices, handlers: handlers.length }
    });
  };
  return Object.freeze({
    liveness: () => Object.freeze({ protocol: "PB/1.0", live: Boolean(dispatcher && executor && registry) }),
    readiness: periksa
  });
}
