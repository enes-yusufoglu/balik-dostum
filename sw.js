// Önce ağ: yeni sürüm hemen gelir; ağ yoksa son indirilen açılır.
const DEPO = 'ege-v8f';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !(u.origin === location.origin || u.host === 'cdn.jsdelivr.net' || u.host === 'unpkg.com' || u.host === 'esm.sh')) return;
  e.respondWith((async () => {
    const depo = await caches.open(DEPO);
    try {
      const y = await fetch(e.request, u.origin === location.origin ? { cache: 'no-cache' } : undefined); // yeni sürümde eski dosyayla karışmasın
      if (y.ok) depo.put(e.request, y.clone());
      return y;
    } catch (hata) {
      const eski = await depo.match(e.request, { ignoreSearch: u.origin === location.origin });
      if (eski) return eski;
      throw hata;
    }
  })());
});
