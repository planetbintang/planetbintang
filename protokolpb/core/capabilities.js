/**
 * Kebijakan capability PB/1.0.
 * Deny-by-default: principal harus terautentikasi dan setiap capability
 * harus tercantum eksplisit pada permissions atau capabilities miliknya.
 */
const NAMA_KEMAMPUAN = /^[a-z][a-z0-9._-]{1,100}$/i;

export function otorisasiKemampuanPB({ principal, capabilities = [] } = {}) {
  if (!principal || typeof principal !== "object") return false;
  const identity = principal.id ?? principal.sub;
  if (typeof identity !== "string" && typeof identity !== "number") return false;
  if (String(identity).trim() === "") return false;
  if (!Array.isArray(capabilities) || capabilities.some((item) =>
    typeof item !== "string" || !NAMA_KEMAMPUAN.test(item)
  )) return false;

  const granted = new Set([
    ...(Array.isArray(principal.permissions) ? principal.permissions : []),
    ...(Array.isArray(principal.capabilities) ? principal.capabilities : [])
  ].filter((item) => typeof item === "string" && NAMA_KEMAMPUAN.test(item)));

  return capabilities.every((item) => granted.has(item));
}

/** Membuat fungsi authorize yang kompatibel dengan PBDispatcher. */
export function buatOtorisasiPB() {
  return async ({ principal, capabilities }) =>
    otorisasiKemampuanPB({ principal, capabilities });
}
