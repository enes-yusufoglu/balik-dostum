// Dosya deposu: değişmeyen dosya cihazdan hemen gelir, yalnız değişen iner; internet yokken ya da zayıfken oyun yine açılır.
// dosyalar.json (yayin.sh üretir) her dosyanın git özetini taşır: { no, d: { yol: özet } }. Liste yoksa (yerel deneme) önce ağ denenir.
const DEPO = 'balik-1', KOK = self.registration.scope, LISTE = KOK + '_liste', SONRAKI = KOK + '_sonraki', ONCEKI = KOK + '_onceki';
const CDN = /^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|esm\.sh)\/.*@\d+\.\d+\.\d+/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
// oyun daveti bildirimine dokununca açık pencere öne gelir, yoksa oyun açılır
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil((async () => { const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }), p = l.find((c) => c.url.startsWith(KOK)); if (p) try { return await p.focus(); } catch { /* yeni pencere */ } return self.clients.openWindow(KOK); })()); });

const anahtar = (yol, oz) => KOK + '_d/' + oz + '/' + yol;
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const sinirli = (soz, ms) => Promise.race([soz, bekle(ms).then(() => { throw new Error('ağ yavaş'); })]);
const oku = async (depo, ad) => { const y = await depo.match(ad); return y ? y.json() : null; };
const sakla = (depo, ad, v) => depo.put(ad, new Response(JSON.stringify(v), { headers: { 'Content-Type': 'application/json' } }));

let liste = null;
async function listeOku(depo) { return liste ??= await oku(depo, LISTE); }
async function listeGetir() {
  const y = await fetch(KOK + 'dosyalar.json?' + Date.now(), { cache: 'no-store' });
  if (!y.ok) throw new Error("liste " + y.status);
  const v = await y.json(); return v?.d && Number(v.no) ? v : null;
}
async function gec(depo, yeni) {
  const eski = await listeOku(depo);
  if (!yeni || (eski && yeni.no <= eski.no)) return;
  if (eski) await sakla(depo, ONCEKI, eski); // yeni sürümün dosyası inemezse eskisi verilir
  liste = yeni; await sakla(depo, LISTE, yeni);
}

async function ozet(b) { // git'in dosya özeti
  const bas = new TextEncoder().encode('blob ' + b.byteLength + '\0'), t = new Uint8Array(bas.length + b.byteLength);
  t.set(bas); t.set(new Uint8Array(b), bas.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', t))].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 12);
}
const inen = new Map(); // aynı dosya aynı anda bir kez iner
function indir(depo, yol, oz) {
  const k = anahtar(yol, oz);
  if (!inen.has(k)) inen.set(k, (async () => {
    let y, b;
    for (let i = 0; i < 3; i++) { // yayının ilk saniyelerinde sunucu eski dosyayı verebilir: özeti tutana dek yeniden sorulur
      if (i) await bekle(500 * i);
      y = await fetch(KOK + yol + '?h=' + oz + (i ? '&d=' + i : ''), { cache: i ? 'reload' : 'default' });
      if (!y.ok) throw new Error(yol + ' ' + y.status);
      b = await y.arrayBuffer();
      if (await ozet(b) === oz) { await depo.put(k, new Response(b, { headers: { 'Content-Type': y.headers.get('Content-Type') || 'application/octet-stream' } })); return b; }
    }
    return b;
  })().finally(() => inen.delete(k)));
  return inen.get(k);
}
const TUR = { js: 'text/javascript', json: 'application/json', html: 'text/html; charset=utf-8', webp: 'image/webp', png: 'image/png', glb: 'model/gltf-binary', mp3: 'audio/mpeg', webmanifest: 'application/manifest+json' };

async function dosya(yol) {
  const depo = await caches.open(DEPO), l = await listeOku(depo), oz = l?.d[yol];
  if (!oz) return null;
  const var1 = await depo.match(anahtar(yol, oz));
  if (var1) return var1;
  try { return new Response(await indir(depo, yol, oz), { headers: { 'Content-Type': TUR[yol.split('.').pop()] || 'application/octet-stream' } }); }
  catch (h) {
    const o = await oku(depo, ONCEKI), eski = o?.d[yol] && await depo.match(anahtar(yol, o.d[yol])) || await caches.match(KOK + yol, { ignoreSearch: true });
    if (eski) return eski;
    throw h;
  }
}

async function sayfa(istek) {
  const depo = await caches.open(DEPO), hazir = await oku(depo, SONRAKI);
  if (hazir) { await gec(depo, hazir); await depo.delete(SONRAKI); } // oyun açıkken inen sürüm: beklemeden açılır
  else {
    const var1 = await listeOku(depo);
    try { await gec(depo, await sinirli(listeGetir(), var1 ? 1200 : 6000)); } catch { // ağ yok ya da yavaş: eldekiyle açılır; yeni sürüm yarım indiyse tamamı duran eskisine dönülür
      const o = await oku(depo, ONCEKI), var2 = new Set((await depo.keys()).map((k) => k.url)), tam = (l) => !!l && Object.entries(l.d).every((x) => !/\.(js|html)$/.test(x[0]) || var2.has(anahtar(...x)));
      if (var1 && !tam(liste) && tam(o)) { liste = o; await sakla(depo, LISTE, o); }
    }
  }
  return await dosya('index.html') || agdan(istek);
}

// listede olmayanlar: önce ağ; elde kopyası varsa ağ en çok 4 sn beklenir
async function agdan(istek) {
  const depo = await caches.open(DEPO), yerli = istek.url.startsWith(self.location.origin), eski = await caches.match(istek, { ignoreSearch: yerli });
  try {
    const f = fetch(istek, yerli ? { cache: 'no-cache' } : undefined), y = await (eski ? sinirli(f, 4000) : f);
    if (y.ok) depo.put(istek, y.clone());
    return y;
  } catch (h) { if (eski) return eski; throw h; }
}
async function sabit(istek) { // sürümü adresinde yazan kitaplık değişmez
  const var1 = await caches.match(istek, { ignoreSearch: true });
  if (var1) return var1;
  const y = await fetch(istek); if (y.ok) (await caches.open(DEPO)).put(istek, y.clone());
  return y;
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), yerli = u.href.startsWith(KOK);
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  if (CDN.test(u.href)) return e.respondWith(sabit(e.request));
  if (!yerli) return;
  const yol = decodeURIComponent(u.pathname.slice(new URL(KOK).pathname.length));
  if (yol === 'surum.json' || yol === 'dosyalar.json') return; // sürüm haberi hep ağdan
  if (e.request.mode === 'navigate' && (yol === '' || yol === 'index.html')) return e.respondWith(sayfa(e.request));
  e.respondWith(dosya(yol).then((y) => y || agdan(e.request)));
});

// sayfa açıldıktan sonra: eksikler arkada tamamlanır, eskiler silinir (internetsiz de açılsın). Yeni sürüm haberinde değişen dosyalar önceden iner.
async function doldur(yeni) {
  const depo = await caches.open(DEPO), l = yeni ? await listeGetir() : await listeOku(depo) ?? await listeGetir();
  if (!l || (yeni && l.no <= ((await listeOku(depo))?.no ?? 0))) return;
  if (!yeni) await gec(depo, l);
  const is = Object.entries(l.d).filter(([y]) => !y.startsWith('ses/')); let tam = true;
  await Promise.all([0, 1, 2].map(async () => { for (let x; (x = is.shift());) if (!await depo.match(anahtar(...x))) try { await indir(depo, ...x); } catch { tam = false; } }));
  if (!tam) return;
  if (yeni) return sakla(depo, SONRAKI, l);
  const gerek = new Set(Object.entries(l.d).map((x) => anahtar(...x)));
  for (const k of await depo.keys()) if (k.url.startsWith(KOK + '_d/') && !gerek.has(k.url)) await depo.delete(k);
  if (await caches.has('ege-v8f')) { // eski depodaki kitaplıklar yenisine taşınır
    const eski = await caches.open('ege-v8f');
    for (const k of await eski.keys()) if (CDN.test(k.url) && !await depo.match(k)) await depo.put(k, await eski.match(k));
    await caches.delete('ege-v8f');
  }
}
self.addEventListener('message', (e) => { if (e.data === 'doldur' || e.data === 'yeni') e.waitUntil(doldur(e.data === 'yeni').catch(() => {}).then(() => e.ports[0]?.postMessage(1))); });
