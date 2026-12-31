// Tarayıcının tanımadığı kollar: tuş haritası. Önce tahmin edilir, olmazsa oyuncu tuşları tek tek gösterir (Ayarlar, Kol ve kontrol, Tuşları tanıt).
// Harita kolun adıyla bu cihazda saklanır. Kayıt: {b: tuş} · {e: eksen, r: boş hali, s: basılı hali} · {e, v} yön tuşu ekseni
import { kol } from './dualsense.js';
import { ayar, sakla } from './ayar.js';

const TUS = [['carpi', 'A / ✕', 'alttaki tuş'], ['daire', 'B / ○', 'sağdaki tuş'], ['kare', 'X / ▢', 'soldaki tuş'], ['ucgen', 'Y / △', 'üstteki tuş'],
  ['l1', 'L1', 'sol omuz'], ['r1', 'R1', 'sağ omuz'], ['l2', 'L2', 'sol tetik, sonuna kadar'], ['r2', 'R2', 'sağ tetik, sonuna kadar'],
  ['create', 'Select', 'ortadaki soldaki küçük tuş'], ['options', 'Start', 'ortadaki sağdaki küçük tuş'], ['l3', 'L3', 'sol çubuğa bas'], ['r3', 'R3', 'sağ çubuğa bas'],
  ['yukariTus', '↑', 'yön tuşu yukarı'], ['asagiTus', '↓', 'yön tuşu aşağı'], ['solTus', '←', 'yön tuşu sol'], ['sagTus', '→', 'yön tuşu sağ'],
  ['solX', 'Sol çubuk', 'sağa it, bırak'], ['solY', 'Sol çubuk', 'aşağı it, bırak'], ['sagX', 'Sağ çubuk', 'sağa it, bırak'], ['sagY', 'Sağ çubuk', 'aşağı it, bırak']];
const B = (b) => ({ b }), yon = [-1, 1 / 7, 5 / 7, -3 / 7]; // yön tuşu ekseni: yukarı, aşağı, sol, sağ
const cizelge = (d, eks, tet) => Object.fromEntries([...d.map((b, i) => [TUS[i][0], B(b)]), ...(tet ? [['l2', { e: tet[0], r: -1, s: 1 }], ['r2', { e: tet[1], r: -1, s: 1 }]] : []),
  ...['yukariTus', 'asagiTus', 'solTus', 'sagTus'].map((k, i) => [k, { e: 9, v: yon[i] }]), ...['solX', 'solY', 'sagX', 'sagY'].map((k, i) => [k, { e: eks[i], r: 0, s: 1 }])]);
function tahmin(p) {
  if (/054c|dualshock|dualsense/i.test(p.id)) return cizelge([1, 2, 0, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 1, 2, 5], p.axes.length > 5 ? [3, 4] : null);
  if (p.buttons.length >= 16) return null; // sıralama büyük olasılıkla ortak düzen
  return cizelge([2, 1, 3, 0, 4, 5, 6, 7, 8, 9, 10, 11], [0, 1, 2, p.axes.length > 5 ? 5 : 3]); // eski usul kablolu kollar
}
const onbellek = new Map();
const harita = (p) => { const k = ayar.kolHarita?.[p.id]; if (k) return k; if (p.mapping === 'standard') return null; if (!onbellek.has(p.id)) onbellek.set(p.id, tahmin(p)); return onbellek.get(p.id); };
function oku(p, m) {
  if (!m) return 0;
  if (m.b != null) return p.buttons[m.b]?.value || (p.buttons[m.b]?.pressed ? 1 : 0);
  const x = p.axes[m.e] ?? 0; if (m.v != null) { const d = Math.round((x - m.v) * 3.5); return Math.abs(x) > 0.05 && Math.abs(x) < 1.05 && (d === 0 || Math.abs(d) === 1 || Math.abs(d) === 7) && Math.abs(x - m.v) !== 1 ? 1 : 0; }
  return (x - m.r) / (m.s - m.r || 1);
}
const k01 = (x) => Math.max(0, Math.min(1, x)), k11 = (x) => Math.max(-1, Math.min(1, x));
// tanınan kolda null: ortak düzen okunur
kol.haritaOku = (p) => {
  const h = harita(p); if (!h) return null;
  const v = {}; for (const [k] of TUS) v[k] = /^(sol|sag)[XY]$/.test(k) ? k11(oku(p, h[k])) : /^[lr]2$/.test(k) ? k01(oku(p, h[k])) : oku(p, h[k]) > 0.5;
  return v;
};

let pen = null;
export const kolTanit = {
  get acik() { return !!pen; },
  tanimli: (id) => !!ayar.kolHarita?.[id],
  sil(id) { if (ayar.kolHarita) delete ayar.kolHarita[id]; sakla(); },
  baslat(bitti = () => {}) {
    if (pen || !kol.duz) return false;
    const no = kol.duz.no, id = navigator.getGamepads()[no]?.id, yeni = {}; let i = 0, bos = null, bekler = true, bosAn = 0, son = 0;
    pen = document.createElement('div'); pen.className = 'kolTanit'; kol.tanitiyor = true;
    pen.innerHTML = '<style>.kolTanit{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#080d16f2;color:#eef6fa;font:14px system-ui;text-align:center;padding:16px}.kolTanit b{font-size:30px}.kolTanit div{display:flex;gap:8px;margin-top:8px}.kolTanit button{font:600 14px system-ui;border:0;border-radius:9px;padding:10px 16px;background:#223a5f;color:#eef6fa}.kolTanit small{opacity:.7}</style><small></small><b></b><span></span><div><button>Geri</button><button>Bu tuş yok</button><button>Vazgeç</button></div>';
    const [ust, ad, alt] = ['small', 'b', 'span'].map((s) => pen.querySelector(s)), [geri, yok, cik] = pen.querySelectorAll('button');
    const bitir = (kaydet) => { cancelAnimationFrame(son); pen.remove(); pen = null; if (kaydet) { ayar.kolHarita = { ...ayar.kolHarita, [id]: yeni }; sakla(); } setTimeout(() => { kol.tanitiyor = false; bitti(kaydet); }, 250); };
    const yaz = () => { if (i >= TUS.length) return bitir(true); ust.textContent = `${i + 1} / ${TUS.length} · Kolda şuna bas`; ad.textContent = TUS[i][1]; alt.textContent = TUS[i][2]; bekler = true; bosAn = 0; };
    geri.onclick = () => { i = Math.max(0, i - 1); yaz(); }; yok.onclick = () => { delete yeni[TUS[i][0]]; i++; yaz(); }; cik.onclick = () => bitir(false);
    document.body.append(pen); yaz();
    const dongu = () => {
      if (!pen) return; son = requestAnimationFrame(dongu);
      const p = navigator.getGamepads()[no]; if (!p) { alt.textContent = 'Kol bağlantısı koptu, bir tuşa bas.'; return; }
      const cubuk = i >= 16;
      if (bekler) { // önce her şey bırakılmış olmalı
        const e = [...p.axes], an = performance.now();
        if (p.buttons.some((b) => b.pressed) || (bos && e.some((x, n) => Math.abs(x - bos[n]) > 0.25))) { bosAn = 0; if (!bos) return; if (!p.buttons.some((b) => b.pressed) && (dongu.t ??= an) && an - dongu.t > 3000) { bos = e; dongu.t = 0; } return; }
        dongu.t = 0; bosAn ||= an; if (an - bosAn < 250) return; bos ??= e; bekler = false; return;
      }
      let m = null; const t = p.buttons.findIndex((b) => b.pressed || b.value > 0.6);
      if (!cubuk && t >= 0) m = { b: t };
      else {
        let n = -1, en = 0.55; p.axes.forEach((x, j) => { const d = Math.abs(x - bos[j]); if (d > en) { en = d; n = j; } });
        if (n >= 0) { const x = p.axes[n]; if (Math.abs(bos[n]) > 1.05) m = { e: n, v: x }; else if (cubuk) m = { e: n, r: 0, s: Math.sign(x - bos[n]) }; else if (en > 0.8) m = { e: n, r: bos[n], s: x > bos[n] ? 1 : -1 }; }
      }
      if (!m || Object.values(yeni).some((y) => (m.b != null ? y.b === m.b : y.e === m.e && (m.v != null ? Math.abs((y.v ?? 9) - m.v) < 0.1 : y.s === m.s)))) return; // aynı tuş iki işe verilmez
      yeni[TUS[i][0]] = m; i++; yaz();
    };
    son = requestAnimationFrame(dongu); return true;
  },
};
