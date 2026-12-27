/* Sentinel Spotter service worker — makes the app work offline after the first visit.
 * App files: network first, so updates arrive as soon as you're online.
 * Pinned libraries, pose models and fonts: cache first, they never change. */
var APP = 'spotter-app-v5.2';
var LIB = 'gymos-lib-v1'; // unchanged on purpose: keeps already-downloaded pose models
var SHELL = ['./', 'index.html', 'engine.js', 'routines.js', 'plates.svg', 'training.css', 'icons/maskable-512.png', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
var LIB_HOSTS = ['cdn.jsdelivr.net', 'storage.googleapis.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(APP).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.startsWith('spotter-app-') && k !== APP; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (LIB_HOSTS.indexOf(url.hostname) !== -1) {
    e.respondWith(caches.open(LIB).then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  if (url.href.startsWith(self.registration.scope) && !url.pathname.includes('/legacy/')) {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(APP).then(function (c) { return c.put(req.mode === 'navigate' ? url.origin + url.pathname : req, copy); }).catch(function () {}); }
      return res;
    }).catch(function () {
      return caches.open(APP).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? c.match('index.html') : Response.error())));
    }));
  }
});
