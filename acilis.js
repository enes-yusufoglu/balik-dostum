// Açılış perdesi: yüklenme çubuğu dolarken saat, hava, mera, tekne ve arkadaşlar arkada yerine oturur; perde kalkınca hiçbir şey değişmez.
// Her beklemenin sınırı var: internet yoksa ya da yavaşsa oyun yine açılır.
const dur = (ms) => new Promise((r) => setTimeout(r, ms));
const enCok = (soz, ms) => Promise.race([Promise.resolve(soz).catch(() => {}), dur(ms)]);
async function kadar(sart, ms) { const son = performance.now() + ms; while (!sart() && performance.now() < son) await dur(50); return !!sart(); }

export function acilisKur({ modeller, oda, girecek, olcum, olcuyor, kareler, isikHazir, saatBak, sakin, bitti }) {
  let acik = true;
  const yaz = (p, m) => window.oyunYuzde?.(p, m);
  // yeni kurulan parçalar ilk karelerde takılır: kareler düzelene dek beklenir
  async function oturt(ms) {
    if (document.hidden) return;
    await kadar(isikHazir, 4200); // lambalar perde arkasında yansın
    const son = performance.now() + ms; let n = kareler(), t = performance.now(), iyi = 0;
    while (iyi < 8 && performance.now() < son) { await dur(16); const k = kareler(), s = performance.now(); if (k === n) continue; iyi = s - t < 90 * (k - n) ? iyi + 1 : 0; n = k; t = s; }
  }
  // teknede başkası varsa teknenin yeri ve gidişatı ondan gelir
  const haberBekle = () => kadar(() => !oda.acik || oda.yonetir || oda.tekneAlindi, 3500);
  function kapat() { if (!acik) return; acik = false; sakin(false); bitti(); window.oyunAcildi?.(); }
  async function basla(donuyor) {
    sakin(true);
    try {
      yaz(0.5, 'Tekne ve liman hazırlanıyor…');
      await enCok(modeller(), 25000);
      yaz(0.7, 'Teknedekiler ve saat alınıyor…');
      if (oda.girisTamam) { await kadar(() => oda.hazir, 5000); saatBak(); if (donuyor) { await kadar(() => oda.acik, 2500); await haberBekle(); } }
      yaz(0.8, 'Görüntü cihazına göre ayarlanıyor…');
      await enCok(olcum(), 15000); await kadar(() => !olcuyor(), 10000); await enCok(modeller(), 8000);
      yaz(0.92, 'Son hazırlıklar…');
      await oturt(4000);
      yaz(1); await dur(220);
    } catch (h) { console.error(h); } finally { kapat(); }
  }
  // tekneye binince oda ayarları (mera, teknenin yeri) değişebilir: kısa perde
  async function biniyor(sessiz) {
    if (acik || sessiz) return; // internet sonradan geldiyse oyun kesilmez
    acik = true; sakin(true); window.oyunKapat?.('Tekneye biniliyor…'); yaz(0.3);
    try { await dur(120); yaz(0.6); await haberBekle(); yaz(0.9); await oturt(3000); yaz(1); await dur(180); } finally { kapat(); }
  }
  return { basla, biniyor, get acik() { return acik; } };
}
