/**
 * PEBA Component Factory — komponen modular untuk katalog √OS.
 * Setiap file komponen menurunkan metadata dari URL modulnya sendiri.
 */
const humanize = value => value.split("_").map(part => part.charAt(0).toUpperCase()+part.slice(1)).join(" ");
export function defineComponent(moduleUrl) {
  const url = new URL(moduleUrl);
  const parts = decodeURIComponent(url.pathname).split("/");
  const categoryIndex = parts.lastIndexOf("KOMPONEN") - 1;
  const category = parts[categoryIndex] || "KOMPONEN";
  const file = parts.at(-1).replace(/\.js$/,"");
  const metadata = Object.freeze({ id:file, name:humanize(file), category, categoryName:humanize(category.replace(/^√AEEA_/,"")), moduleUrl });
  function create(options = {}) {
    if (typeof document === "undefined") throw new Error("Komponen PEBA membutuhkan DOM browser.");
    const { tag="section", className="", children=[], text, onClick, onChange, value, label, variant="default", ...attrs } = options || {};
    const root = document.createElement(tag);
    root.className = ["peba-component", "peba-component--"+metadata.category.toLowerCase().replace(/[^a-z0-9]+/g,"-"), "peba-component--"+variant, className].filter(Boolean).join(" ");
    root.dataset.component = metadata.id;
    root.dataset.category = metadata.category;
    root.setAttribute("data-peba-component", metadata.id);
    if (label) root.setAttribute("aria-label", String(label));
    if (text !== undefined) root.textContent = String(text);
    if (value !== undefined && "value" in root) root.value = value;
    for (const [key,val] of Object.entries(attrs)) {
      if (key.startsWith("on") || val == null || val === false) continue;
      if (key === "style" && typeof val === "object") Object.assign(root.style,val);
      else if (key in root && !key.startsWith("aria-") && !key.startsWith("data-")) root[key]=val;
      else root.setAttribute(key,val === true ? "" : String(val));
    }
    const append = child => {
      if (child == null || child === false) return;
      if (Array.isArray(child)) return child.forEach(append);
      root.append(child instanceof Node ? child : document.createTextNode(String(child)));
    };
    append(children);
    if (typeof onClick === "function") root.addEventListener("click",onClick);
    if (typeof onChange === "function") root.addEventListener("change",onChange);
    root.componentMetadata = metadata;
    return root;
  }
  return Object.freeze({ metadata, create });
}
export default defineComponent;
