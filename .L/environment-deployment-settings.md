# Environment & Deployment Settings — PlanetBintang

## Lokasi file
- .L/environment-deployment-settings.html
- .L/environment-deployment-settings.md

## Menu sesuai gambar
1. **Environments** — daftar environment, URL, status, edit, tambah environment.
2. **Deployments** — strategi Rolling, Blue-Green, Canary, Recreate; branch; auto-deploy; approval; target.
3. **Branches** — branch sumber, proteksi main, pull request, status checks.
4. **Pipelines** — tahapan Build, Test, Deploy; enable/disable; jalankan simulasi.
5. **Rollbacks** — riwayat versi, status, rollback versi.
6. **Variables** — tambah/hapus environment variable non-rahasia.
7. **Secrets** — nama secret tersensor, environment, tanggal pembaruan; tanpa nilai secret.
8. **Docker** — image, tag, registry URL, port mapping, runtime command, working directory, health check.
9. **Kubernetes** — cluster, namespace, context, replicas, update strategy, autoscaling.
10. **CI/CD** — status pipeline dan simulasi Build, Test, Deploy.
11. **Monitoring** — CPU, memory, latency, uptime, refresh metrik demo, activity log.
12. **Rollout** — strategi progressive rollout, steps, persentase trafik, pause, advance demo.

## Integrasi relatif ./ 
Dari halaman di dalam direktori .L:
~~~html
<a href="./environment-deployment-settings.html">Environment &amp; Deployment Settings</a>
<a href="./file-upload-settings.html">File Upload Settings</a>
~~~
Dari root repository:
~~~html
<a href="./.L/environment-deployment-settings.html">Environment &amp; Deployment Settings</a>
~~~

## Fungsi front-end
- Navigasi 12 menu tanpa reload.
- Form environment, deployment, branch, pipeline, Docker, Kubernetes, monitoring, rollout.
- CRUD dasar environment variables dan metadata secret.
- Secret value tidak ditampilkan atau disimpan.
- Konfirmasi deploy dan rollback.
- Simulasi pipeline, monitoring, rollout, activity log.
- Save menyimpan konfigurasi browser pada localStorage dengan key pb-environment-deployment-settings.
- Layout responsif untuk desktop dan mobile.

## Batas integrasi produksi
Ini adalah antarmuka front-end mandiri. Deploy, Rollback, Pipeline, Rollout, dan Monitoring masih simulasi lokal; belum menjalankan deployment sungguhan. Untuk produksi, hubungkan aksi tersebut ke API backend/CI-CD yang terautentikasi dan memiliki otorisasi server-side.

- Deploy: backend memvalidasi target, branch, artifact, approval, lalu membuat deployment job.
- Rollback: backend memilih artifact/versi tervalidasi dan menjalankan pemulihan.
- Branch dan pipeline: hubungkan Git provider serta runner CI/CD.
- Variables dan Secrets: simpan nilai sensitif hanya di secret manager atau environment backend.
- Docker: build/push image dilakukan oleh runner; gunakan tag immutable.
- Kubernetes: operasi cluster melalui deployment agent dengan RBAC minimum.
- Monitoring: ganti metrik demo dengan data observability provider.
- Rollout: backend mengatur traffic shift, health gate, pause, dan abort.

Jangan menaruh token, password, private key, kubeconfig, atau credential registry di HTML, JavaScript, localStorage, maupun repository.
