/* Offline is public-only. Never cache API, HTML navigation responses or account data. */
const ROOT = new URL(self.registration.scope).pathname;
const local = path => ROOT + path;
const CACHE = 'rosacruz-public-v3-' + ROOT;
const PUBLIC_FILES = ['offline.html', 'offline.css', 'icons/rc-logo-192.png'].map(local);
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PUBLIC_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => (key === 'rosacruz-public-v1' && ROOT === '/') || key === 'rosacruz-public-v2-' + ROOT).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname === '/api' || url.pathname.startsWith('/api/')) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(local('offline.html'))));
  } else if (PUBLIC_FILES.includes(url.pathname)) {
    event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
  }
});
self.addEventListener('push', event => {
  let payload;
  try { payload = event.data?.json(); } catch { /* Even a malformed push must show a visible notification. */ }
  const id = typeof payload?.eventId === 'string' && /^[a-f0-9-]{36}$/.test(payload.eventId) ? payload.eventId : 'reminder';
  event.waitUntil(self.registration.showNotification('Lembrete', {
    body: 'Abra o aplicativo para conferir um evento.',
    icon: local('icons/rc-logo-192.png'), badge: local('icons/rc-logo-192.png'), tag: `reminder-${id}`,
    data: { url: ROOT, eventId: id === 'reminder' ? null : id },
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  // Fixed same-origin destination. A push payload can never supply an external navigation URL.
  const destinationUrl = new URL(ROOT, self.location.origin);
  const id = event.notification.data?.eventId;
  if (typeof id === 'string' && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)) destinationUrl.searchParams.set('reminder', id);
  const destination = destinationUrl.href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.navigate(destination); await client.focus(); return;
      }
    }
    await self.clients.openWindow(destination);
  })());
});
