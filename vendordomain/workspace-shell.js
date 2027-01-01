(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const frame = $('#vdModuleFrame');
  const frameWrap = $('#vdFrameWrap');
  const welcome = $('#vdWelcome');
  const title = $('#vdWorkTitle');
  const subtitle = $('#vdWorkSubtitle');
  const globalSearch = $('#vdGlobalSearch');
  const frameState = document.createElement('div');
  frameState.className = 'vd-frame-state';
  frameState.id = 'vdFrameState';
  frameState.setAttribute('role', 'status');
  frameState.setAttribute('aria-live', 'polite');
  frameState.hidden = true;
  frameWrap.appendChild(frameState);

  document.body.classList.add('vd-workspace-active');
  let features = [];
  let requestNumber = 0;
  let loadTimer = 0;
  const welcomeMarkup = welcome.innerHTML;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[character]));

  function resetWelcome() {
    const cmsHub = document.getElementById('vd-website-cms');
    if (cmsHub) cmsHub.hidden = true;
    welcome.innerHTML = welcomeMarkup;
    welcome.hidden = false;
    frame.hidden = true;
    frame.removeAttribute('aria-busy');
    frame.removeAttribute('src');
    frameState.hidden = true;
    frameState.textContent = '';
  }

  function showView(kind, label, url) {
    document.querySelectorAll('.vd-menu[open]').forEach((menu) => menu.removeAttribute('open'));
    const requestId = ++requestNumber;
    window.clearTimeout(loadTimer);
    const cmsHub = document.getElementById('vd-website-cms');
    if (cmsHub) cmsHub.hidden = kind !== 'cms';
    if (kind === 'welcome') {
      resetWelcome();
      title.textContent = 'VendorDomain Workspace';
      subtitle.textContent = 'Pilih fitur dari navigasi atau cari nama fitur yang Anda perlukan.';
      return;
    }

    if (kind === 'cms' && cmsHub) {
      welcome.hidden = true;
      frame.hidden = true;
      frame.removeAttribute('src');
      frame.removeAttribute('aria-busy');
      frameState.hidden = true;
      frameState.textContent = '';
      title.textContent = label;
      subtitle.textContent = 'Area kerja Website & CMS · mode browser lokal';
      return;
    }

    welcome.hidden = true;
    frame.hidden = false;
    frame.title = `Area kerja: ${label}`;
    frame.dataset.requestNumber = String(requestId);
    frame.setAttribute('aria-busy', 'true');
    frameState.textContent = `Membuka ${label}…`;
    frameState.hidden = false;
    title.textContent = label;
    subtitle.textContent = `Area kerja · ${label}`;
    frame.src = url;
    loadTimer = window.setTimeout(() => {
      if (requestId !== requestNumber) return;
      frameState.textContent = `Halaman ${label} belum merespons. Periksa koneksi atau buka fitur dari direktori.`;
      frameState.hidden = false;
      frame.removeAttribute('aria-busy');
    }, 15000);
  }

  function showFeature(feature) {
    if (!feature || Number(feature.id) > 500 || !feature.detailPath) return false;
    const target = feature.module === 'Konten dan CMS'
      ? `./cms/index.html?item=${encodeURIComponent(feature.position)}`
      : `./features/${feature.detailPath}`;
    showView('feature', feature.name, target);
    subtitle.textContent = `${feature.code} · ${feature.module} · ${feature.category} · integrasi eksternal belum diverifikasi`;
    return true;
  }

  function resultMarkup(matches, query) {
    const cmsHub = document.getElementById('vd-website-cms');
    if (cmsHub) cmsHub.hidden = true;
    if (matches.length !== 1) {
      requestNumber += 1;
      window.clearTimeout(loadTimer);
      frame.removeAttribute('aria-busy');
    }
    if (!matches.length) {
      title.textContent = 'Pencarian fitur';
      subtitle.textContent = `Tidak ada fitur yang cocok dengan “${query}”.`;
      welcome.innerHTML = '<div class="eyebrow">DIREKTORI FITUR</div><h2>Tidak ditemukan</h2><p>Periksa ejaan atau gunakan kata kunci yang lebih umum. Beranda dapat dibuka kembali dari navigasi.</p>';
      welcome.hidden = false;
      frame.hidden = true;
      frame.removeAttribute('src');
      frameState.hidden = true;
      return;
    }

    if (matches.length === 1) {
      showFeature(matches[0]);
      return;
    }

    const shown = matches.slice(0, 50);
    title.textContent = 'Hasil pencarian fitur';
    subtitle.textContent = `${matches.length} hasil untuk “${query}” · pilih fitur untuk membukanya.`;
    welcome.innerHTML = `<div class="eyebrow">HASIL PENCARIAN</div><h2>${matches.length} fitur cocok</h2><p>Pilih fitur yang tepat; status integrasi tetap ditampilkan di ruang kerja fitur.</p><div class="vd-feature-search-results">${shown.map((feature) => `<button type="button" data-vd-feature-id="${Number(feature.id)}"><strong>${esc(feature.code)} · ${esc(feature.name)}</strong><br><small>${esc(feature.module)} · ${esc(feature.category)}</small></button>`).join('')}</div>${matches.length > shown.length ? `<p class="muted">Menampilkan 50 hasil pertama dari ${matches.length}. Persempit kata kunci untuk hasil lainnya.</p>` : ''}`;
    welcome.hidden = false;
    frame.hidden = true;
    frame.removeAttribute('src');
    frameState.hidden = true;
  }

  function searchFeature(query) {
    const normalized = String(query || '').trim().toLocaleLowerCase('id-ID');
    if (!normalized) return;
    const matches = features.filter((feature) => (
      `${feature.name} ${feature.module} ${feature.category} ${feature.code} ${feature.description} ${feature.function}`
        .toLocaleLowerCase('id-ID').includes(normalized)
    ));
    const rank = (feature) => {
      const name = String(feature.name || '').toLocaleLowerCase('id-ID');
      if (name === normalized) return 0;
      if (name.startsWith(normalized)) return 1;
      if (String(feature.code || '').toLocaleLowerCase('id-ID') === normalized) return 0;
      return 2;
    };
    matches.sort((left, right) => rank(left) - rank(right) || Number(left.id) - Number(right.id));
    resultMarkup(matches, String(query).trim());
  }

  document.addEventListener('click', (event) => {
    const featureButton = event.target.closest('[data-vd-feature-id]');
    if (featureButton) {
      const feature = features.find((item) => Number(item.id) === Number(featureButton.dataset.vdFeatureId));
      if (feature) showFeature(feature);
      return;
    }

    const viewButton = event.target.closest('[data-vd-view]');
    if (viewButton) {
      const kind = viewButton.dataset.vdView;
      if (kind === 'welcome') showView('welcome', 'Beranda', '');
      else if (kind === 'enterprise') showView(kind, 'Workspace operasional', './enterprise/index.html');
      else if (kind === 'api') showView(kind, 'Konfigurasi API', './enterprise/index.html#settingsQuick');
      else if (kind === 'directory') showView(kind, 'Direktori seluruh fitur', './features/index.html');
      else if (kind === 'cms') showView(kind, 'Konten dan CMS', `./cms/index.html?item=${encodeURIComponent(viewButton.dataset.cmsItem || 1)}`);
      else if (kind === 'vendor-reseller') showView(kind, 'Vendor dan reseller', './vendor-reseller/index.html');
      else if (kind === 'url-routing') showView(kind, 'Sistem URL dan routing', './url-routing/index.html');
      return;
    }

    const searchButton = event.target.closest('[data-vd-search]');
    if (searchButton) searchFeature(searchButton.dataset.vdSearch);
  });

  globalSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') searchFeature(globalSearch.value);
    if (event.key === 'Escape') globalSearch.value = '';
  });

  frame.addEventListener('load', () => {
    const currentRequest = Number(frame.dataset.requestNumber || 0);
    if (!currentRequest || currentRequest !== requestNumber) return;
    window.clearTimeout(loadTimer);
    frame.removeAttribute('aria-busy');
    try {
      const documentInFrame = frame.contentDocument;
      const frameTitle = String(documentInFrame?.title || '').trim();
      const firstText = String(documentInFrame?.body?.innerText || '').trim().slice(0, 500);
      const missing = /^(404(?:\b|\s)|page not found|file not found)$/i.test(frameTitle)
        || /^(404(?:\b|\s)|page not found|file not found)/i.test(firstText);
      if (missing) {
        frameState.textContent = 'Halaman fitur ini tidak tersedia pada versi yang diterbitkan. Buka direktori fitur untuk melanjutkan.';
        frameState.hidden = false;
        return;
      }
      frameState.hidden = true;
      frameState.textContent = '';
    } catch (_error) {
      frameState.textContent = 'Tidak dapat memeriksa halaman yang dibuka. Coba lagi atau gunakan direktori fitur.';
      frameState.hidden = false;
    }
  });

  fetch('./features/index.json', { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((registry) => {
      features = (Array.isArray(registry.features) ? registry.features : [])
        .filter((feature) => Number(feature.id) >= 1 && Number(feature.id) <= 500 && feature.detailPath);
      const moduleCount = new Set(features.map((feature) => feature.module)).size;
      const count = document.getElementById('vdModuleCount');
      if (count) count.textContent = `${features.length} fitur browser · ${moduleCount} kelompok kerja`;
      const summary = document.getElementById('vdFeatureSummary');
      if (summary) summary.textContent = `${features.length} fitur browser tersedia; modul engine REIC dikelola terpisah.`;
    })
    .catch(() => {
      const count = document.getElementById('vdModuleCount');
      if (count) count.textContent = 'Direktori fitur belum tersedia';
      console.error('VendorDomain registry gagal dimuat.');
    });
})();
