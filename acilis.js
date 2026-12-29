// Açılış: giriş ekranı hemen gelir, oyun onun arkasında hazırlanır. Oyuna geçerken hazır değilse yüklenme çubuğu tamamlanır;
// saat, hava, mera, tekne ve arkadaşlar perde arkasında yerine oturur, perde kalkınca hiçbir şey değişmez.
// Her beklemenin sınırı var: internet yoksa ya da yavaşsa oyun yine açılır.
import { kapi } from './kapi.js';
const dur = (ms) => new Promise((r) => setTimeout(r, ms));
const enCok = (soz, ms) => Promise.race([Promise.resolve(soz).catch(() => {}), dur(ms)]);
async function kadar(sart, ms) { const son = performance.now() + ms; while (!sart() && performance.now() < son) await dur(50); return !!sart(); }

export function acilisKur({ modeller, derle, son = async () => {}, giriste, oda, olcum, olcuyor, kareler, saatBak, sakin, bitti }) {
  let acik = true, yuklu = false, isindi = false, hazirlik = null;
  const yaz = (p, m) => { performance.mark('acilis ' + p); window.oyunYuzde?.(p, m); };
  // yeni kurulan parçalar ilk karelerde takılır: art arda üç kare ya hızlı ya da birbirine yakın sürede geçince açılır
  async function oturt(ms) {
    if (document.hidden) return;
    const son = performance.now() + ms; let n = kareler(), t = performance.now(), iyi = 0, once = 1e9;
    while (iyi < 3 && performance.now() < son) { await dur(16); const k = kareler(), s = performance.now(); if (k === n) continue; const sure = (s - t) / (k - n); iyi = sure < 90 || Math.abs(sure - once) < 0.25 * once ? iyi + 1 : 0; once = sure; n = k; t = s; }
  }
  // teknede başkası varsa teknenin yeri ve gidişatı ondan gelir
  // listede görünüp hiç haber göndermeyen üye (sekmesi çökmüş) açılışı tutmasın
  const haberBekle = () => { const t = performance.now(); return kadar(() => !oda.acik || oda.yonetir || oda.tekneAlindi || (!oda.haberVar && performance.now() - t > 1200), 3500); };
  function kapat(sessiz) { if (!acik) return; acik = false; sakin(false); bitti(); if (!sessiz) window.oyunAcildi?.(); }
  async function hazirla(donuyor) {
    const odaBas = performance.now();
    try {
      yaz(0.5, 'Tekne ve liman hazırlanıyor…');
      await enCok(modeller(), 25000);
      await enCok(derle(), 3000); yuklu = true;
      yaz(0.7, 'Teknedekiler ve saat alınıyor…');
      // oda bağlantısı modellerle aynı anda kurulur; internet yoksa beklenmez
      if (oda.girisTamam && navigator.onLine !== false) { await kadar(() => oda.hazir, Math.max(1200, 5000 - (performance.now() - odaBas))); saatBak(); if (donuyor) { await kadar(() => oda.acik, 2500); await haberBekle(); } }
      yaz(0.8, 'Görüntü cihazına göre ayarlanıyor…');
      await enCok(olcum(), 8000); await kadar(() => !olcuyor(), 6000); await enCok(modeller(), 8000);
      await enCok(derle(), 4000); // ölçüm seviyeyi değiştirdiyse malzemeler yenidir
      yaz(0.88, 'Balıklar ve ışıklar hazırlanıyor…');
      await enCok(son(14000), 16000); // beklemek burada olsun, oynarken takılmasın
      yaz(0.95, 'Son hazırlıklar…');
      await oturt(1000);
    } catch (h) { console.error(h); } finally { yuklu = isindi = true; }
  }
  async function basla(donuyor) {
    sakin(true); hazirlik = hazirla(donuyor);
    if (giriste()) {
      kapat(!!kapi.istek); sakin(true); // düğmeye oyun inmeden basıldıysa çubuk ekranda kalır
      // giriş ekranı kapanırken (tekneye bin ya da tek başına oyna) oyun hazır değilse çubuk görünür
      const g = document.getElementById('oda'), goz = new MutationObserver(() => { if (!g.hidden) return; goz.disconnect(); biniyor(); }); goz.observe(g, { attributes: true, attributeFilter: ['hidden'] });
      await hazirlik; if (!acik) sakin(false);
      return;
    }
    await hazirlik; yaz(1); await dur(120); kapat();
  }
  // tekneye binince oda ayarları (mera, teknenin yeri) değişebilir: kısa perde
  async function biniyor(sessiz) {
    if (acik || sessiz) return; // internet sonradan geldiyse oyun kesilmez
    acik = true; sakin(true); window.oyunKapat?.('Hazırlanıyor…'); yaz(isindi ? 0.6 : 0.3);
    try { await dur(60); await enCok(hazirlik, 30000); sakin(true); saatBak(); await haberBekle(); yaz(0.75); await enCok(son(7000), 8000); yaz(0.92); await oturt(900); yaz(1); await dur(120); } finally { kapat(); }
  }
  // bosta: modeller inene dek ve resimli giriş ekranı açıkken arkada boşuna çizim yapılmaz
  return { basla, biniyor, get acik() { return acik; }, get bosta() { return !yuklu || (isindi && !acik && giriste()); } };
}
