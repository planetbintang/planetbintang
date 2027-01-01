/**
 * RILEWAY — pintu masuk HTTP resmi Protokol PB.
 *
 * Lapisan kompatibilitas ini menggunakan adapter Fetch API yang sudah ada.
 * Implementasi lama tetap diekspor agar pemanggil terdahulu tidak rusak.
 */
import { buatPenanganHTTP } from "../runtime/adapter.js";

export function buatPenanganRileway(dispatcher, options = {}) {
  return buatPenanganHTTP(dispatcher, options);
}

// Alias kompatibilitas dengan nama adapter sebelumnya.
export { buatPenanganHTTP };
