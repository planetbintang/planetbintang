/* PlanetBintang PB global router — GitHub Pages browser routing.
 * PB menu namespace PUTIHBIRU resolves through the published menu registry.
 * Native OS protocol registration still requires an installed app/extension.
 */
(async function () {
  "use strict";
  const script = document.currentScript;
  const base = script ? new URL("./", script.src) : new URL("./", location.href);
  const state = { ready: false, error: null, registry: null, menus: null };
  const ready = (async () => {
    const response = await fetch(new URL("routing/registry.json", base), { cache: "no-store" });
    if (!response.ok) throw new Error("PB registry tidak tersedia: HTTP " + response.status);
    state.registry = await response.json();
    const menuResponse = await fetch(new URL("pb-menu-registry.json", base), { cache: "no-store" });
    if (menuResponse.ok) state.menus = await menuResponse.json();
    if (!window.PlanetBintangRouter) throw new Error("PB Routing Core belum dimuat.");
    state.ready = true;
    document.documentElement.dataset.pbRouting = "active";
    document.dispatchEvent(new CustomEvent("pb:routing-ready", {
      detail: { routes: Object.keys(state.registry.pbRoutes || {}).length, menus: (state.menus?.menus || []).length }
    }));
    return state.registry;
  })().catch(error => {
    state.error = error;
    document.documentElement.dataset.pbRouting = "error";
    console.error("[PB Routing]", error);
    throw error;
  });
  window.PBRouteStatus = state;
  window.pbResolve = async uri => {
    await ready;
    const parsed = new URL(String(uri));
    if (parsed.protocol.toLowerCase() === "pb:" && parsed.hostname.toUpperCase() === "PUTIHBIRU") {
      const fullUri = "pb://PUTIHBIRU/" + parsed.pathname.replace(/^\/+/, "").replace(/\/$/, "");
      const item = (state.menus?.menus || []).find(entry => entry.uri.toLowerCase() === fullUri.toLowerCase());
      if (!item) return { matched: false, reason: "Menu PUTIHBIRU tidak terdaftar: " + fullUri };
      return { matched: true, kind: "pb-menu", namespace: "PUTIHBIRU", item,
        target: new URL("pb-menu-index.html?menu=" + encodeURIComponent(item.category + "/" + item.file.slice(1)), base).href,
        external: false };
    }
    return window.PlanetBintangRouter.resolve(String(uri), state.registry);
  };
  window.pbOpen = async uri => {
    const result = await window.pbResolve(uri);
    if (!result.matched) throw new Error(result.reason || "Rute PB tidak ditemukan.");
    if (result.external && !window.confirm("Buka tujuan eksternal terdaftar?\n" + result.target)) return result;
    location.assign(result.target);
    return result;
  };
  document.addEventListener("click", async event => {
    const anchor = event.target.closest && event.target.closest('a[href^="pb://"],a[href^="PB://"]');
    if (!anchor) return;
    event.preventDefault();
    try { await window.pbOpen(anchor.getAttribute("href")); }
    catch (error) { console.error("[PB Routing]", error); window.alert("PB Routing: " + error.message); }
  });
  const params = new URLSearchParams(location.search);
  const incoming = params.get("uri");
  if (incoming && /^(?:web\+pb|pb):/i.test(incoming)) {
    const normalized = incoming.replace(/^web\+pb:/i, "pb:");
    try { await window.pbOpen(normalized); } catch (error) { console.warn("[PB Handler]", error); }
  }
})();
