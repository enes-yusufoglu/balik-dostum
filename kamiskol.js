// Telefondaki kamış kolu: parmağın değdiği yer ortadır. Yukarı çekince kamış kalkar, aşağı çekince iner,
// yana kayınca yatar; hızlı yukarı çekiş gerçek hızıyla tasmalar. Oyun bu durumu her karede okur (oyun.js girdiOku).
const EN_UST = 55, EN_ALT = 40, EN_YAN = 55; // derece
export const kamisKol = { basili: false, d: 0, yan: 0, hiz: 0 };

// g: oyunun o karedeki girdisi
export function kamisKolOku(g) {
  if (kamisKol.basili) {
    g.egim = kamisKol.d * (kamisKol.d > 0 ? EN_UST : EN_ALT);
    if (kamisKol.yan) { g.kamisYan = kamisKol.yan * EN_YAN; g.yatis = kamisKol.yan * 35; }
  }
  if (kamisKol.hiz) { g.yukari = Math.max(g.yukari, kamisKol.hiz); kamisKol.hiz = 0; }
}

// d: düğme, topuz: içindeki hareketli parça, bekliyor(): balık vurmuş mu
export function kamisKolKur(d, topuz) {
  let bx = 0, by = 0, yol = 40, izler = [], t0 = 0, oynadi = false;
  const ciz = () => { topuz.style.transform = `translate(${kamisKol.yan * 9}px,${-kamisKol.d * yol}px)`; d.dataset.yon = kamisKol.d > 0.25 ? 'ust' : kamisKol.d < -0.25 ? 'alt' : ''; };
  const birak = () => {
    if (!kamisKol.basili) return;
    kamisKol.basili = false; kamisKol.d = kamisKol.yan = 0; d.classList.remove('basili'); ciz();
    if (!oynadi && performance.now() - t0 < 220) kamisKol.hiz = 180; // yalnız dokunup çekene hafif bir tasma
  };
  const oku = (e) => {
    let y = (by - e.clientY) / yol; const x = (e.clientX - bx) / (yol * 1.3);
    if (Math.abs(y) > 1) { by += (Math.abs(y) - 1) * Math.sign(y) * yol; y = Math.sign(y); } // sona dayanan parmak geri dönünce kamış hemen döner
    if (Math.abs(y) > 0.12 || Math.abs(x) > 0.3) oynadi = true;
    kamisKol.d = Math.abs(y) < 0.08 ? 0 : y;
    kamisKol.yan = Math.abs(x) < 0.3 ? 0 : Math.sign(x) * Math.min(1, (Math.abs(x) - 0.3) / 0.7);
    const t = e.timeStamp; while (izler.length > 1 && t - izler[0][0] > 70) izler.shift();
    izler.push([t, y]); const [ti, yi] = izler[0], s = (t - ti) / 1000;
    if (s > 0.008 && y - yi > 0.2) kamisKol.hiz = Math.max(kamisKol.hiz, Math.min(700, (y - yi) * EN_UST / s)); // ufak titreme sayılmaz
    ciz();
  };
  d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); yol = Math.max(26, (d.clientHeight - topuz.offsetHeight) / 2 - 5); bx = e.clientX; by = e.clientY; izler = [[e.timeStamp, 0]]; t0 = performance.now(); oynadi = false; kamisKol.basili = true; d.classList.add('basili'); };
  d.onpointermove = (e) => { if (kamisKol.basili && d.hasPointerCapture(e.pointerId)) for (const h of e.getCoalescedEvents?.() ?? []) oku(h); if (kamisKol.basili) oku(e); };
  d.onpointerup = d.onpointercancel = d.onlostpointercapture = birak;
}
