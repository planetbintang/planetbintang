import { PBDispatcher } from "../engine/dispatcher.js";

/**
 * Adapter HTTP Fetch-compatible untuk backend yang dikelola pemilik.
 * Batas ukuran diperiksa sebelum parsing; autentikasi selalu server-side.
 */
export function buatPenanganHTTP(dispatcher, {
  authenticate = async () => null,
  allowedOrigins = [],
  maxRequestBytes = 1048576
} = {}) {
  if (!(dispatcher instanceof PBDispatcher)) throw new TypeError("Dispatcher PB wajib diberikan.");
  if (!Number.isInteger(maxRequestBytes) || maxRequestBytes < 1) throw new TypeError("maxRequestBytes tidak valid.");
  const origins = new Set(allowedOrigins);

  return async function penangan(request) {
    const origin = request.headers.get("origin") || "";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Vary": "Origin"
    };
    if (origin && origins.has(origin)) headers["Access-Control-Allow-Origin"] = origin;

    const jawab = (body, status) => new Response(body === null ? null : JSON.stringify(body), { status, headers });
    if (origin && !origins.has(origin)) {
      return jawab({ ok: false, error: { code: "PB_ORIGIN_DENIED", message: "Asal permintaan tidak diizinkan." } }, 403);
    }
    if (request.method === "OPTIONS") {
      headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
      headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
      headers["Access-Control-Max-Age"] = "600";
      return jawab(null, 204);
    }
    if (request.method !== "POST") {
      headers.Allow = "POST, OPTIONS";
      return jawab({ ok: false, error: { code: "PB_METHOD_NOT_ALLOWED", message: "Gunakan POST." } }, 405);
    }

    const type = request.headers.get("content-type") || "";
    if (!type.toLowerCase().includes("application/json")) {
      return jawab({ ok: false, error: { code: "PB_CONTENT_TYPE", message: "Content-Type harus application/json." } }, 415);
    }
    const declaredLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(declaredLength) && declaredLength > maxRequestBytes) {
      return jawab({ ok: false, error: { code: "PB_REQUEST_TOO_LARGE", message: "Ukuran permintaan melewati batas." } }, 413);
    }

    let raw;
    try { raw = await request.text(); }
    catch {
      return jawab({ ok: false, error: { code: "PB_BODY_READ_FAILED", message: "Isi permintaan tidak dapat dibaca." } }, 400);
    }
    if (new TextEncoder().encode(raw).byteLength > maxRequestBytes) {
      return jawab({ ok: false, error: { code: "PB_REQUEST_TOO_LARGE", message: "Ukuran permintaan melewati batas." } }, 413);
    }

    let envelope;
    try { envelope = JSON.parse(raw); }
    catch { return jawab({ ok: false, error: { code: "PB_BAD_JSON", message: "JSON tidak valid." } }, 400); }

    let principal;
    try { principal = await authenticate(request); }
    catch {
      return jawab({ ok: false, error: { code: "PB_AUTHENTICATION_FAILED", message: "Autentikasi gagal diproses." } }, 401);
    }

    const result = await dispatcher.dispatch(envelope, principal);
    const status = result.ok ? 200
      : result.error?.code === "PB_FORBIDDEN" ? 403
      : result.error?.code === "PB_TIMEOUT" ? 504
      : result.error?.code === "PB_HANDLER_NOT_FOUND" ? 404 : 400;
    return jawab(result, status);
  };
}
