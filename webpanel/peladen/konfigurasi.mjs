/* Konfigurasi peladen WebPanel PlanetBintang .L */
import path from "node:path";
import { fileURLToPath } from "node:url";
const akar = path.dirname(fileURLToPath(import.meta.url));
export const konfigurasi = Object.freeze({
  port: Number(process.env.PANEL_PORT || 8787),
  host: process.env.PANEL_HOST || "127.0.0.1",
  token: process.env.PANEL_TOKEN || "",
  asalDiizinkan: (process.env.PANEL_ASAL || "").split(",").map(x => x.trim()).filter(Boolean),
  direktoriData: process.env.PANEL_DATA || path.join(akar, "data"),
  batasBadan: 1024 * 1024
});
