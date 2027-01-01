/**
 * Penemuan layanan dari dokumen registry PB/1.0.
 * Hanya metadata publik; handler, kredensial, dan konfigurasi privat tidak diekspos.
 */
const NAMESPACE = /^[a-z0-9][a-z0-9._-]{0,62}$/i;

export function temukanLayananPB(registry, { namespace, capability, includeDisabled = false } = {}) {
  if (!registry || !Array.isArray(registry.services)) {
    return { ok: false, code: "PB_REGISTRY_INVALID", services: [] };
  }
  const seen = new Set();
  const services = [];
  for (const item of registry.services) {
    if (!item || typeof item !== "object") continue;
    if (typeof item.namespace !== "string" || !NAMESPACE.test(item.namespace)) continue;
    const key = item.namespace.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (item.enabled !== true && !includeDisabled) continue;
    if (namespace && key !== String(namespace).toLowerCase()) continue;
    const capabilities = Array.isArray(item.capabilities)
      ? item.capabilities.filter(value => typeof value === "string")
      : [];
    if (capability && !capabilities.includes(capability)) continue;
    services.push(Object.freeze({
      id: String(item.id || key),
      namespace: item.namespace,
      type: String(item.type || "unknown"),
      enabled: item.enabled === true,
      capabilities: Object.freeze(capabilities)
    }));
  }
  return { ok: true, protocol: registry.protocol || "PB/1.0", count: services.length, services };
}
