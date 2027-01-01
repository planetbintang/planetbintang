'use strict';
const CACHE_NAME = 'planetbintang-galeri-shell-v1';
const PUBLIC_SHELL = [
  './index.html',
  './cariilustrasiindonesia.html',
  './manifest.webmanifest',
  './galeri-icon.svg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PUBLIC_SHELL.map(path => new URL(path, self.registration.scope).href))));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('planetbintang-galeri-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.pathname.includes('/api/') || url.pathname.endsWith('/admin.html') || url.pathname.endsWith('/api-config.js')) return;
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    const shellUrl = new URL('./cariilustrasiindonesia.html', self.registration.scope).href;
    if (!PUBLIC_SHELL.some(path => new URL(path, self.registration.scope).pathname === url.pathname)) return;
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match(shellUrl)) || Response.error()));
    return;
  }
  if (PUBLIC_SHELL.some(path => new URL(path, self.registration.scope).pathname === url.pathname)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
