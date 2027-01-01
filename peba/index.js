/**
 * PEBA — Platform Element & Behavior API
 * Runtime komponen UI reusable untuk √OS.
 * Browser-native ES module; gunakan import { ... } from 'peba'
 * melalui import map pada halaman HTML.
 */
const registry = new Map();
const stores = new Map();

export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (key === "class" || key === "className") node.className = value;
    else if (key === "text") node.textContent = value ?? "";
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === "style" && typeof value === "object") Object.assign(node.style, value);
    else if (key in node && !key.startsWith("aria-") && !key.startsWith("data-")) node[key] = value;
    else if (value !== false && value != null) node.setAttribute(key, value === true ? "" : String(value));
  }
  append(node, children);
  return node;
}

export function append(parent, children) {
  const list = Array.isArray(children) ? children : [children];
  for (const child of list.flat(Infinity)) {
    if (child == null || child === false) continue;
    parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return parent;
}

export function mount(target, content, { replace = true } = {}) {
  const root = typeof target === "string" ? document.querySelector(target) : target;
  if (!root) throw new Error("PEBA: target mount tidak ditemukan.");
  if (replace) root.replaceChildren();
  append(root, content);
  return root;
}

export function button(label, { variant = "primary", disabled = false, onClick, type = "button", ...attrs } = {}) {
  return el("button", { type, class: `peba-button peba-button--${variant}`, disabled, onClick, ...attrs }, label);
}

export function card(title, content, { className = "" } = {}) {
  return el("section", { class: `peba-card ${className}`.trim() }, [
    title ? el("h3", { class: "peba-card__title" }, title) : null,
    el("div", { class: "peba-card__body" }, content)
  ]);
}

export function field(label, { value = "", placeholder = "", type = "text", name, required = false, onInput } = {}) {
  const input = el("input", { class: "peba-input", type, value, placeholder, name, required, onInput });
  return el("label", { class: "peba-field" }, [el("span", {}, label), input]);
}

export function badge(text, tone = "info") {
  return el("span", { class: `peba-badge peba-badge--${tone}` }, text);
}

export function modal({ title = "Dialog", content = "", actions = [], closeOnBackdrop = true } = {}) {
  const dialog = el("dialog", { class: "peba-modal", "aria-label": title });
  const close = () => dialog.close();
  const panel = el("div", { class: "peba-modal__panel" }, [
    el("header", { class: "peba-modal__header" }, [
      el("h2", {}, title),
      button("Tutup", { variant: "ghost", onClick: close, "aria-label": "Tutup dialog" })
    ]),
    el("div", { class: "peba-modal__content" }, content),
    el("footer", { class: "peba-modal__actions" }, [...actions, button("Selesai", { variant: "secondary", onClick: close })])
  ]);
  dialog.append(panel);
  if (closeOnBackdrop) dialog.addEventListener("click", event => { if (event.target === dialog) close(); });
  document.body.append(dialog);
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  dialog.showModal();
  return { element: dialog, close };
}

let toastHost;
export function toast(message, { tone = "success", duration = 3200 } = {}) {
  if (!toastHost) {
    toastHost = el("div", { class: "peba-toast-host", "aria-live": "polite", "aria-atomic": "true" });
    document.body.append(toastHost);
  }
  const item = el("div", { class: `peba-toast peba-toast--${tone}` }, message);
  toastHost.append(item);
  window.setTimeout(() => item.remove(), duration);
  return item;
}

export function dropdown(label, items = []) {
  const details = el("details", { class: "peba-dropdown" });
  details.append(el("summary", {}, label));
  const menu = el("div", { class: "peba-dropdown__menu", role: "menu" });
  for (const item of items) menu.append(button(item.label, { variant: "ghost", role: "menuitem", onClick: () => { details.open = false; item.onSelect?.(); } }));
  details.append(menu);
  return details;
}

export function tabs(items = [], active = 0) {
  const root = el("div", { class: "peba-tabs" });
  const tabbar = el("div", { class: "peba-tabs__bar", role: "tablist" });
  const panel = el("div", { class: "peba-tabs__panel", role: "tabpanel" });
  const activate = index => {
    [...tabbar.children].forEach((tab, i) => { tab.setAttribute("aria-selected", String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
    panel.replaceChildren();
    append(panel, items[index]?.content ?? "");
  };
  items.forEach((item, index) => tabbar.append(button(item.label, { variant: "tab", role: "tab", onClick: () => activate(index) })));
  root.append(tabbar, panel);
  activate(Math.max(0, Math.min(active, items.length - 1)));
  return root;
}

export function table(columns = [], rows = []) {
  const head = el("tr", {}, columns.map(col => el("th", { scope: "col" }, col)));
  const body = rows.map(row => el("tr", {}, row.map(cell => el("td", {}, cell))));
  return el("div", { class: "peba-table-wrap" }, el("table", { class: "peba-table" }, [
    el("thead", {}, head), el("tbody", {}, body)
  ]));
}

export function list(items = []) {
  return el("ul", { class: "peba-list" }, items.map(item => el("li", {}, item)));
}

export function store(key, initialValue) {
  if (!stores.has(key)) {
    let value = initialValue;
    const listeners = new Set();
    stores.set(key, {
      get: () => value,
      set(next) { value = typeof next === "function" ? next(value) : next; listeners.forEach(fn => fn(value)); return value; },
      subscribe(fn) { listeners.add(fn); fn(value); return () => listeners.delete(fn); }
    });
  }
  return stores.get(key);
}

export function validate(value, rules = {}) {
  const errors = [];
  if (rules.required && (value == null || String(value).trim() === "")) errors.push("Wajib diisi.");
  if (rules.minLength && String(value).length < rules.minLength) errors.push(`Minimal ${rules.minLength} karakter.`);
  if (rules.maxLength && String(value).length > rules.maxLength) errors.push(`Maksimal ${rules.maxLength} karakter.`);
  if (rules.pattern && !new RegExp(rules.pattern).test(String(value))) errors.push("Format tidak sesuai.");
  if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) errors.push("Alamat email tidak valid.");
  return { valid: errors.length === 0, errors };
}

export async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { Accept: "application/json", ...(options.headers || {}) } });
  const type = response.headers.get("content-type") || "";
  const data = type.includes("json") ? await response.json() : await response.text();
  if (!response.ok) throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status, data });
  return data;
}

export function process(input, handler) {
  if (typeof handler !== "function") throw new TypeError("PEBA process membutuhkan handler.");
  return handler(input);
}

export function register(name, component) {
  if (!name || typeof component !== "function") throw new TypeError("Nama dan fungsi komponen wajib diisi.");
  registry.set(name, component);
  return component;
}
export function use(name, ...args) {
  const component = registry.get(name);
  if (!component) throw new Error(`Komponen PEBA "${name}" belum didaftarkan.`);
  return component(...args);
}
export function components() { return [...registry.keys()]; }

export const PEBA_VERSION = "1.0.0";
export default { el, append, mount, button, card, field, badge, modal, toast, dropdown, tabs, table, list, store, validate, request, process, register, use, components, PEBA_VERSION };
