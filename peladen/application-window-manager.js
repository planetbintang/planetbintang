(() => {
  'use strict';
  const root = document.getElementById('pbApplicationWindow');
  if (!root || root.dataset.ready === '1') return;
  root.dataset.ready = '1';
  const shell = root.querySelector('.pb-window-shell');
  const title = root.querySelector('[data-pb-window-title]');
  const frame = root.querySelector('.pb-window-content iframe');
  const content = root.querySelector('.pb-window-content');
  const dock = document.getElementById('pbApplicationDock');
  if (!shell || !title || !frame || !content) return;
  let lastFocus = null, activeUrl = '', loadToken = 0;
  let loading = content.querySelector('.pb-window-loading');
  if (!loading) {
    loading = document.createElement('div');
    loading.className = 'pb-window-loading';
    loading.setAttribute('role', 'status');
    loading.textContent = 'MEMUAT APLIKASI PLANETBINTANG…';
    content.append(loading);
  }
  const cleanTitle = node => (node?.innerText || node?.getAttribute('aria-label') || node?.title || 'Aplikasi PlanetBintang').replace(/\s+/g, ' ').trim().slice(0, 100);
  const safeHttpUrl = href => {
    try {
      const url = new URL(href, location.href);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
      return url.href;
    } catch { return null; }
  };
  function openWindow(href, label) {
    const url = safeHttpUrl(href);
    if (!url) return false;
    if (activeUrl === url && root.classList.contains('is-open')) {
      root.querySelector('[data-pb-window-close]')?.focus();
      return true;
    }
    lastFocus = document.activeElement;
    activeUrl = url;
    loadToken += 1;
    title.textContent = label || 'Aplikasi PlanetBintang';
    content.classList.remove('is-loaded');
    loading.hidden = false;
    loading.textContent = 'MEMUAT ' + title.textContent.toUpperCase() + '…';
    frame.title = title.textContent;
    root.classList.remove('is-minimized', 'is-maximized');
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pb-window-lock');
    if (dock) dock.classList.remove('is-visible');
    frame.src = url;
    root.querySelector('[data-pb-window-close]')?.focus();
    return true;
  }
  function closeWindow() {
    loadToken += 1;
    root.classList.remove('is-open', 'is-maximized', 'is-minimized');
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pb-window-lock');
    if (dock) dock.classList.remove('is-visible');
    frame.src = 'about:blank';
    activeUrl = '';
    content.classList.remove('is-loaded');
    loading.hidden = true;
    if (lastFocus?.focus) lastFocus.focus();
  }
  function minimizeWindow() {
    if (!root.classList.contains('is-open')) return;
    root.classList.remove('is-open');
    root.classList.add('is-minimized');
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pb-window-lock');
    if (dock) dock.classList.add('is-visible');
  }
  function restoreWindow() {
    if (!activeUrl) return;
    root.classList.remove('is-minimized');
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pb-window-lock');
    if (dock) dock.classList.remove('is-visible');
  }
  root.querySelector('[data-pb-window-minimize]')?.addEventListener('click', minimizeWindow);
  root.querySelector('[data-pb-window-maximize]')?.addEventListener('click', () => {
    root.classList.toggle('is-maximized');
    const max = root.classList.contains('is-maximized');
    const button = root.querySelector('[data-pb-window-maximize]');
    button?.setAttribute('aria-label', max ? 'Kembalikan ukuran' : 'Maksimalkan');
    if (button) button.textContent = max ? '❐' : '□';
  });
  root.querySelector('[data-pb-window-close]')?.addEventListener('click', closeWindow);
  root.querySelector('[data-pb-window-external]')?.addEventListener('click', () => {
    if (activeUrl) window.open(activeUrl, '_blank', 'noopener,noreferrer');
  });
  dock?.querySelector('button')?.addEventListener('click', restoreWindow);
  frame.addEventListener('load', () => {
    if (frame.src === 'about:blank') return;
    content.classList.add('is-loaded');
    loading.hidden = true;
  });
  frame.addEventListener('error', () => {
    content.classList.remove('is-loaded');
    loading.hidden = false;
    loading.textContent = 'KONTEN TIDAK DAPAT DIMUAT. Gunakan tombol ↗ untuk membuka halaman langsung.';
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-pb-external')) return;
    if (link.closest('#pbApplicationWindow')) return;
    if (!link.matches('.pb-app-card, .common-site-menu-card, .pb-core-card, .pb-business-menu-panel a, [data-pb-modal-link]')) return;
    const url = safeHttpUrl(link.href);
    if (!url) return;
    event.preventDefault();
    openWindow(url, cleanTitle(link.querySelector('b,strong,h3') || link));
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-pb-open]');
    if (!trigger) return;
    const routes = {
      browser: ['./BrowserView/', 'BrowserView · Penjelajah Web'],
      files: ['./file-manager-modal.html', 'RILEMANAJER · File Manager'],
      rilemanajer: ['./file-manager-modal.html', 'RILEMANAJER · File Manager'],
      settings: ['./aplikasi/004-pengaturan-sistem/', 'Pengaturan Sistem'],
      shell: ['./aplikasi/005-terminal-sistem/', 'Terminal Sistem'],
      terminal: ['./aplikasi/005-terminal-sistem/', 'Terminal Sistem'],
      apps: ['./aplikasi/', 'Aplikasi PlanetBintang'],
      protocol: ['./protocol/', 'PB Protocol Manager']
    };
    const route = routes[trigger.dataset.pbOpen];
    if (!route) return;
    event.preventDefault();
    openWindow(new URL(route[0], location.href).href, route[1]);
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-pb-url]');
    if (!trigger) return;
    const url = safeHttpUrl(trigger.dataset.pbUrl || trigger.getAttribute('href') || '');
    if (!url) return;
    event.preventDefault();
    openWindow(url, cleanTitle(trigger));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.classList.contains('is-open')) closeWindow();
  });
  function setLayout(layout) {
    const allowed = ['float', 'grid', 'radial', 'layer', 'canvas'];
    if (!allowed.includes(layout)) return false;
    root.dataset.layout = layout;
    root.classList.remove(...allowed.map(name => 'layout-' + name));
    root.classList.add('layout-' + layout);
    return true;
  }
  const api = Object.freeze({
    open: openWindow, setLayout,
    openExternal: (url, label) => openWindow(url, label || 'PB Site Viewer'),
    openBrowser: () => openWindow(new URL('./BrowserView/', location.href).href, 'BrowserView · Penjelajah Web'),
    openFiles: () => openWindow(new URL('./file-manager-modal.html', location.href).href, 'RILEMANAJER · File Manager'),
    openProtocol: () => openWindow(new URL('./protocol/', location.href).href, 'PB Protocol Manager'),
    openPages: (path = '') => openWindow(new URL('./' + String(path).split('/').filter(Boolean).join('/'), location.href).href, 'PlanetBintang Pages'),
    close: closeWindow, minimize: minimizeWindow, restore: restoreWindow
  });
  window.PBApplicationWindows = api;
  window.PBCore = Object.freeze({
    name: 'PlanetBintang Core', version: '1.1', windows: api,
    routes: Object.freeze({
      desktop: new URL('./', location.href).href,
      browser: new URL('./BrowserView/', location.href).href,
      files: new URL('./file-manager-modal.html', location.href).href,
      protocol: new URL('./protocol/', location.href).href,
      nid: new URL('./NID/', location.href).href,
      dewasa: new URL('./DEWASA/NID/', location.href).href,
      irvz: new URL('./irvz/', location.href).href,
      aeea: new URL('./aeea/', location.href).href,
      pages: 'https://planetbintang.github.io/.L/',
      repository: 'https://github.com/planetbintang/.L'
    })
  });
  document.dispatchEvent(new CustomEvent('pb:core-ready', { detail: { core: window.PBCore } }));
})();