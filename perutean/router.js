/* PlanetBintang Routing Core — PB namespace resolver for GitHub Pages.
 * pb:// is an application-level namespace. Native OS handlers and raw network
 * sockets require a separately installed application or trusted backend.
 */
(function (root) {
  "use strict";
  const WEB = new Set(["http:", "https:"]);
  const SEPARATE = new Set(["file:", "ftp:", "ftps:", "sftp:", "smb:", "ssh:", "ws:", "wss:", "mailto:", "tel:", "data:", "blob:"]);

  function validPort(value) {
    const port = Number(value);
    return Number.isInteger(port) && port >= 1 && port <= 65535;
  }
  function webTarget(value) {
    const url = new URL(value);
    if (!WEB.has(url.protocol)) throw new Error("Target jaringan wajib HTTP/HTTPS.");
    if (url.username || url.password) throw new Error("Kredensial URL ditolak.");
    const port = url.port || (url.protocol === "https:" ? "443" : "80");
    if (!validPort(port)) throw new Error("Port tidak valid.");
    return url;
  }
  function resolvePB(input, registry) {
    const url = new URL(input);
    if (url.protocol.toLowerCase() !== "pb:") throw new Error("Skema harus pb://.");
    if (url.username || url.password || url.port) throw new Error("Userinfo dan port pb:// tidak diizinkan.");
    const key = (url.hostname || "").toLowerCase();
    const routes = registry.pbRoutes || {};
    const registeredKey = Object.keys(routes).find(name => name.toLowerCase() === key);
    const entry = registeredKey ? routes[registeredKey] : undefined;
    if (!entry || entry.enabled !== true) return { matched: false, kind: "pb-control", reason: "Namespace pb:// tidak terdaftar atau nonaktif." };

    if (entry.type === "internal") {
      const path = root.location.pathname;
      const marker = path.match(/^(.*?\/\.L)(?:\/|$)/);
      const appBase = new URL((marker ? marker[1] : "") + "/", root.location.origin);
      const configured = String(entry.pathPrefix || "./");
      const relative = configured;
      const namespaceBase = new URL(relative || "./", appBase);
      const suffix = url.pathname.replace(/^\/+/, "");
      const target = new URL(suffix, namespaceBase);
      if (target.origin !== appBase.origin || !target.pathname.startsWith(appBase.pathname)) {
        throw new Error("Rute internal keluar dari ruang aplikasi PlanetBintang.");
      }
      target.search = url.search;
      target.hash = url.hash;
      return { matched: true, kind: "pb-control", namespace: key, target: target.href, external: false };
    }
    if (entry.type === "web") {
      const target = webTarget(entry.baseUrl);
      const prefix = String(entry.pathPrefix || target.pathname).replace(/\/+$/, "");
      const suffix = url.pathname.replace(/^\/+/, "");
      target.pathname = (prefix + (suffix ? "/" + suffix : "")).replace(/\/{2,}/g, "/");
      target.search = url.search;
      target.hash = url.hash;
      return { matched: true, kind: "pb-control", namespace: key, target: target.href, external: true };
    }
    throw new Error("Tipe namespace tidak didukung.");
  }
  function resolveWeb(input, registry) {
    const url = webTarget(input);
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    const port = Number(url.port || (url.protocol === "https:" ? 443 : 80));
    for (const route of registry.routes || []) {
      if (!route || route.enabled !== true || !validPort(route.port)) continue;
      if (String(route.protocol).toLowerCase() !== url.protocol.slice(0, -1) || Number(route.port) !== port) continue;
      let hostMatch, pathMatch;
      try {
        hostMatch = new RegExp(route.hostPattern, "i").test(host);
        pathMatch = new RegExp(route.pathPattern || "^/", "i").test(url.pathname);
      } catch (_) { continue; }
      if (!hostMatch || !pathMatch) continue;
      const target = webTarget(route.target);
      target.pathname = url.pathname;
      target.search = url.search;
      target.hash = url.hash;
      return { matched: true, kind: "web-route", id: route.id, name: route.name, target: target.href, external: target.origin !== root.location.origin };
    }
    return { matched: false, kind: "web-route", reason: "Tidak ada rute allowlist yang cocok." };
  }
  function resolve(input, registry) {
    if (typeof input !== "string" || !input.trim() || input.length > 2048) throw new Error("URI kosong atau terlalu panjang.");
    if (/^pb:\/\//i.test(input.trim())) return resolvePB(input.trim(), registry);
    let url;
    try { url = new URL(input.trim()); } catch (_) { throw new Error("URI absolut tidak valid."); }
    if (SEPARATE.has(url.protocol)) return { matched: false, kind: "separate-scheme", scheme: url.protocol, reason: "Skema dipertahankan terpisah; memerlukan aplikasi atau gateway berizin." };
    if (WEB.has(url.protocol)) return resolveWeb(input.trim(), registry);
    return { matched: false, kind: "unsupported-scheme", scheme: url.protocol, reason: "Skema tidak diizinkan." };
  }

  root.PBProtocol = Object.freeze({ name: "PB Protocol", brand: "Putih Biru PlanetBintang", scheme: "pb://", primaryColor: "#0981D1", background: "#FFFFFF" });
  root.PlanetBintangRouter = Object.freeze({ resolve, resolvePB, resolveWeb, validPort, identity: root.PBProtocol });
})(typeof window !== "undefined" ? window : globalThis);
