# PB-51: Integrasi File Manager dan Browser

**Versi:** 1.0.0 · **Status dokumen:** Ditetapkan · **Status runtime:** Perlu verifikasi  
**Cakupan:** Preview, upload/download, file capability, origin separation.

## 1. Tujuan
Preview, upload/download, file capability, origin separation. Spesifikasi ini menjadi kontrak operasional yang dapat diterapkan pada kode yang sudah ada melalui adapter. Dokumen tidak mengklaim implementasi produksi telah aktif sebelum tersedia bukti runtime.

## 2. Ketentuan normatif
- WAJIB memvalidasi identitas, izin, versi kontrak, dan payload sebelum tindakan.
- WAJIB membawa `message_id` dan mempertahankan `correlation_id`.
- WAJIB menerapkan timeout, batas ukuran, error handling, dan health check.
- DILARANG menyimpan secret di source code atau log.
- SEBAIKNYA gunakan adapter dan dependency injection.
- WAJIB mempertahankan fitur lama atau menyediakan migrasi teruji.

## 3. Kontrak pesan
```json
{
  "protocol": "PB",
  "version": "1.0",
  "message_id": "pb_integrasi-file-browser_001",
  "correlation_id": "pb_trace_001",
  "type": "request",
  "source": "pb.client",
  "target": "pb.integrasi-file-browser",
  "action": "integrasi-file-browser.execute",
  "timestamp": "2026-12-16T00:00:00.000Z",
  "payload": {"resource_id":"example","dry_run":true},
  "security": {"principal":"service-account","scopes":["integrasi-file-browser:read"]}
}
```
Respons sukses berisi `type=response`, `status=success`, `data`, dan correlation ID. Respons gagal berisi `status=error`, kode stabil, pesan aman, dan `retryable`.

## 4. Alur
1. Terima request pada gateway/adapter; buat correlation ID jika belum ada.
2. Validasi skema, versi, ukuran payload, timestamp, dan identitas.
3. Otorisasi scope terhadap resource; default adalah menolak.
4. Jalankan layanan inti melalui interface; operasi tulis wajib idempotent.
5. Catat aktor, tindakan, target, hasil, dan waktu pada audit trail.
6. Kembalikan hasil atau error terstruktur.
7. Perbarui metrik latency, error, timeout, retry, dan dependensi.

## 5. Interface referensi
```js
export async function handlePBRequest(message, context) {
  validateEnvelope(message);
  await context.auth.require(message.security?.scopes ?? []);
  const data = await context.adapter.execute(message.payload, {
    correlationId: message.correlation_id,
    signal: context.signal
  });
  await context.audit.append({
    action: message.action,
    outcome: "success",
    correlationId: message.correlation_id
  });
  return {
    protocol: "PB", version: "1.0", type: "response",
    status: "success", correlation_id: message.correlation_id, data
  };
}
```
Ini pola interface, bukan klaim adapter sudah tersedia. Hubungkan autentikasi, adapter aktual, audit, dan error boundary sebelum produksi.

## 6. Konfigurasi contoh
```yaml
pb:
  protocol_version: "1.0"
  service: "integrasi-file-browser"
  timeout_ms: 10000
  max_payload_bytes: 1048576
  retries:
    max_attempts: 3
    backoff: exponential
  security:
    deny_by_default: true
  audit:
    enabled: true
    redact_secrets: true
```
Validasi saat startup. Secret disuntikkan melalui secret manager/environment, bukan committed ke Git.

## 7. Keamanan
Terapkan least privilege, validasi server-side, TLS, rate limit, batas request, redaksi log, pemisahan identitas pengguna dan service account, serta rotasi/pencabutan kunci. CORS bukan autentikasi. Operasi sensitif memerlukan approval sesuai kebijakan.

## 8. Kegagalan dan pemulihan
Retry hanya error sementara dengan exponential backoff dan jitter. Hentikan retry untuk error permanen. Gunakan idempotency key untuk mencegah duplikasi. Bila dependensi tidak tersedia, tandai `degraded`; jangan menyajikan data palsu. Siapkan rollback.

## 9. Uji penerimaan
- [ ] Payload valid diterima dan correlation ID dipertahankan.
- [ ] Payload salah ditolak dengan kode error stabil.
- [ ] Permintaan tanpa scope ditolak di server.
- [ ] Timeout/dependensi gagal ditangani secara terstruktur.
- [ ] Retry tidak menggandakan operasi tulis.
- [ ] Audit tersimpan tanpa secret.
- [ ] Regression test fitur lama lulus.
- [ ] Health check menunjukkan kondisi runtime aktual.

## 10. Monitoring dan bukti
Pantau request count, error rate, latency p50/p95/p99, timeout, retry, dan status dependensi. Status **Diimplementasikan** memerlukan path kode dan commit SHA; **Terverifikasi** memerlukan hasil tes; **Aktif** memerlukan endpoint/health check dan waktu pemeriksaan.

## 11. Prosedur penerapan
1. Audit kode dan dependensi yang ada.
2. Tambahkan adapter PB tanpa menghapus jalur lama.
3. Tambahkan validasi skema, audit, dan tes kontrak.
4. Jalankan tes lokal/staging dan pemeriksaan keamanan.
5. Rilis bertahap dengan rollback siap.
6. Perbarui registri kapabilitas berdasarkan bukti.

## 12. Kriteria selesai
Kontrak tervalidasi, kontrol akses bekerja, error dan audit teruji, fitur lama tetap berfungsi, dan bukti runtime dapat diperiksa. Keberadaan dokumen ini sendiri hanya berstatus **Ditetapkan**.

## 13. Referensi
- [Indeks PB PROTOKOL](README.md)
- [Envelope Pesan](03-pesan-envelope.md)
- [Autentikasi](05-autentikasi.md)
- [Audit Trail](27-audit.md)
- [Pengujian](39-pengujian.md)
- [Registri Kapabilitas](55-registri-kapabilitas.md)
