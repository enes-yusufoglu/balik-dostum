// Telefondaki kamış kolu: parmağın değdiği yer ortadır. Yukarı çekince kamış kalkar, aşağı çekince iner,
// yana kayınca yatar. Üst uca basılı tutmak ağır ağır kaldırır, alt uca basılı tutmak indirir.
// Yalnız hızlı yukarı çekiş tasmalar; ağır kaldırış ve dokunup bırakma tasmalamaz. Oyun bu durumu her karede okur (oyun.js girdiOku).
const EN_UST = 55, EN_ALT = 40, EN_YAN = 55; // derece
export const kamisKol = { basili: false, d: 0, yan: 0, hiz: 0, cek: 0 };
export const sarKol = { hizli: false, dur: false }; // telefondaki HIZLI SAR düğmesi

// g: oyunun o karedeki girdisi
// esik: tasma sayılan en düşük kaldırma hızı
export function kamisKolOku(g, esik = 140) {
  if (kamisKol.basili) {
    g.egim = kamisKol.d * (kamisKol.d > 0 ? EN_UST : EN_ALT);
    if (kamisKol.yan) { g.kamisYan = kamisKol.yan * EN_YAN; g.yatis = kamisKol.yan * 35; }
  }
  if (kamisKol.hiz) { g.yukari = Math.max(g.yukari, Math.min(kamisKol.hiz, esik * 0.9)); kamisKol.hiz = 0; } // ağır kaldırış yemi oynatır, tasmalamaz
  if (kamisKol.cek) { g.yukari = Math.max(g.yukari, esik * 1.05, kamisKol.cek); kamisKol.cek = 0; }
}

// d: düğme, topuz: içindeki hareketli parça, bekliyor(): balık vurmuş mu
export function kamisKolKur(d, topuz) {
  let bx = 0, by = 0, yol = 40, izler = [], oynadi = false, cekti = false, uc = 0, ucT = 0;
  const ciz = () => { topuz.style.transform = `translate(${kamisKol.yan * 9}px,${-kamisKol.d * yol}px)`; d.dataset.yon = kamisKol.d > 0.25 ? 'ust' : kamisKol.d < -0.25 ? 'alt' : ''; };
  const birak = () => {
    if (!kamisKol.basili) return;
    kamisKol.basili = false; kamisKol.d = kamisKol.yan = 0; d.classList.remove('basili'); ciz();
    uc = 0;
  };
  const uctaTut = (t) => { // uca basılı tutulurken kamış elle kaldırılır gibi yavaş yürür
    if (!uc || !kamisKol.basili) return;
    const dt = Math.min(0.05, Math.max(0, (t - ucT) / 1000)); ucT = t;
    const e = kamisKol.d; kamisKol.d = Math.max(-1, Math.min(1, e + uc * dt * 1.7)); by += (kamisKol.d - e) * yol; ciz(); requestAnimationFrame(uctaTut);
  };
  const oku = (e) => {
    let y = (by - e.clientY) / yol; const x = (e.clientX - bx) / (yol * 1.3);
    if (Math.abs(y) > 1) { by += (Math.abs(y) - 1) * Math.sign(y) * yol; y = Math.sign(y); } // sona dayanan parmak geri dönünce kamış hemen döner
    if (!oynadi && Math.abs(y - (uc ? kamisKol.d : 0)) < 0.12 && Math.abs(x) < 0.3) return;
    if (!oynadi) { oynadi = true; if (uc) { uc = 0; izler = [[e.timeStamp - 9, kamisKol.d, e.clientY + 5 * Math.sign(y - kamisKol.d)]]; } }
    kamisKol.d = Math.abs(y) < 0.08 ? 0 : y;
    kamisKol.yan = Math.abs(x) < 0.3 ? 0 : Math.sign(x) * Math.min(1, (Math.abs(x) - 0.3) / 0.7);
    const t = e.timeStamp; while (izler.length > 1 && t - izler[0][0] > 120) izler.shift();
    izler.push([t, y, e.clientY]); const [ti, yi] = izler[0], s = (t - ti) / 1000;
    if (s > 0.008 && y - yi > 0.2) kamisKol.hiz = Math.max(kamisKol.hiz, Math.min(700, (y - yi) * EN_UST / s)); // ufak titreme sayılmaz
    const px = izler[0][2] - e.clientY; if (px < -2) cekti = false;
    if (!cekti && s > 0.008 && px > 15 && px / s > 330) { cekti = true; kamisKol.cek = Math.min(700, 90 + px / s * 0.42); } // hızlı çekiş: bir çekiş bir tasma
    ciz();
  };
  d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); yol = Math.max(26, (d.clientHeight - topuz.offsetHeight) / 2 - 5); bx = e.clientX; by = e.clientY; izler = [[e.timeStamp, 0, e.clientY]]; oynadi = cekti = false; kamisKol.basili = true; d.classList.add('basili');
    const r = d.getBoundingClientRect(), k = (r.top + r.height / 2 - e.clientY) / (r.height / 2); uc = k > 0.45 ? 1 : k < -0.45 ? -1 : 0; ucT = performance.now(); if (uc) requestAnimationFrame(uctaTut); };
  d.onpointermove = (e) => { if (kamisKol.basili && d.hasPointerCapture(e.pointerId)) for (const h of e.getCoalescedEvents?.() ?? []) oku(h); if (kamisKol.basili) oku(e); };
  d.onpointerup = d.onpointercancel = d.onlostpointercapture = birak;
}
