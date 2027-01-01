/* PlanetBintang Protocol Router — browser-safe resolver.
 * pb:// is an application-level namespace. A website cannot register an arbitrary
 * OS/browser scheme or bypass browser sandbox permissions.
 */
(function (root) {
  "use strict";
  const BASE = "/.L/";
  const registry = {
    home: BASE,
    dashboard: BASE,
    github: "https://github.com/planetbintang",
    repository: "https://github.com/planetbintang/.L/tree/io",
    pages: "https://planetbintang.github.io/.L/",
    aireber: BASE + "aireber/",
    vmdesktopreic: BASE + "vmdesktopreic/",
    webaplikasi: BASE + "webaplikasi/"
  };
  const supported = ["pb:", "https:", "http:", "ftp:", "ftps:", "sftp:", "file:", "smb:", "ssh:", "mailto:", "tel:", "data:", "blob:"];
  function parse(input) {
    const value = String(input || "").trim();
    if (!value) throw new Error("Masukkan alamat atau URI.");
    let url;
    try { url = new URL(value.includes("://") || /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : "pb://" + value); }
    catch (_) { throw new Error("Format URI tidak valid."); }
    const scheme = url.protocol.toLowerCase();
    if (!supported.includes(scheme)) throw new Error("Skema belum terdaftar: " + scheme);
    return url;
  }
  function resolve(input) {
    const url = parse(input);
    if (url.protocol === "pb:") {
      const key = (url.hostname || url.pathname.split("/").filter(Boolean)[0] || "home").toLowerCase();
      const tail = url.hostname ? url.pathname.replace(/^\//, "") : url.pathname.split("/").filter(Boolean).slice(1).join("/");
      const target = registry[key];
      if (!target) return {scheme:"pb:", key, status:"unregistered", message:"Rute pb:// belum terdaftar."};
      const destination = new URL(tail ? tail + url.search + url.hash : url.search + url.hash, new URL(target, location.origin));
      return {scheme:"pb:", key, status:"resolved", url:destination.href, external:destination.origin !== location.origin};
    }
    if (url.protocol === "https:" || url.protocol === "http:") return {scheme:url.protocol, status:"resolved", url:url.href, external:true};
    return {scheme:url.protocol, status:"restricted", url:url.href, message:"URI dikenali, tetapi membutuhkan aplikasi native, izin OS, atau gateway khusus. Browser web tidak diberi akses langsung."};
  }
  function open(input) {
    const result = resolve(input);
    if (result.status !== "resolved") return result;
    if (result.scheme === "pb:" && !result.external) location.assign(result.url);
    else if (result.scheme === "http:" || result.scheme === "https:") root.open(result.url, "_blank", "noopener,noreferrer");
    else return Object.assign(result, {status:"restricted"});
    return result;
  }
  root.PBProtocol = Object.freeze({version:"1.0.0", scheme:"pb", registry:Object.freeze(registry), supported:Object.freeze(supported), parse, resolve, open});
})(window);
