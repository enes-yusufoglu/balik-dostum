// Mavi kapaklı buzluklar: boyları, sığası ve şekli. Küçüğü herkeste vardır, büyükleri balık halinden alınır; teknede en çok üçü üst üste durur.
import * as THREE from 'three';

// d: dış ölçü [en, boy, yükseklik] metre; kg: buzuyla birlikte sığan balık
export const KUTU = [
  { d: [0.42, 0.31, 0.3], kg: 10 },
  { id: 'buzluk1', d: [0.5, 0.36, 0.33], kg: 20 },
  { id: 'buzluk2', d: [0.58, 0.4, 0.37], kg: 35 },
  { id: 'buzluk3', d: [0.64, 0.42, 0.44], kg: 55 },
];
export const EN_COK_KUTU = 3, ESKI = [2]; // eski sürümdeki arkadaşın tek kutusu 35 kiloluktur
export const kutuOku = (l) => { const s = Array.isArray(l) ? [...new Set(l.filter((n) => KUTU[n]))].sort((a, b) => b - a).slice(0, EN_COK_KUTU) : []; return s.length ? s : ESKI; };
export const kutuKg = (l) => l.reduce((t, n) => t + KUTU[n].kg, 0);
const KAPAK = 0.03;
// üstteki (açılan) kutunun tabanı ve içi; l büyükten küçüğe sıralı
export function ustKutu(l) {
  const u = KUTU[l.at(-1)], [w, d, h] = u.d, boyu = w - 0.08, en = d - 0.07;
  return { kg: u.kg, w, d, h, y: l.slice(0, -1).reduce((t, n) => t + KUTU[n].d[2] + KAPAK, 0), boyu, en, alan: boyu * en, tav: h - 0.07 };
}

const mat = (renk, ek) => new THREE.MeshLambertMaterial({ color: renk, ...ek });
const mavi = mat(0x2468b0), beyaz = mat(0xf1f4f4), buzluMavi = mat(0x1b518c);
const kap = (g, w, h, d, m, x, y, z) => { const n = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); n.position.set(x, y, z); n.castShadow = true; g.add(n); return n; };
const kapakYap = (g, w, d, y, z) => { kap(g, w + 0.012, KAPAK, d + 0.012, beyaz, 0, y + KAPAK / 2, z); kap(g, w - 0.09, 0.008, d - 0.09, beyaz, 0, y + KAPAK + 0.003, z); };
// gövde: mavi dış, beyaz iç, yanlarda tutamak, önde mandal, altta su tapası
export function kutuGovde(l) {
  const g = new THREE.Group(); let y = 0;
  l.forEach((no, i) => {
    const [w, d, h] = KUTU[no].d, ust = i === l.length - 1;
    if (!ust) { kap(g, w, h, d, mavi, 0, y + h / 2, 0); kapakYap(g, w, d, y + h, 0); }
    else {
      kap(g, w, 0.03, d, mavi, 0, y + 0.015, 0); kap(g, w - 0.05, 0.006, d - 0.05, beyaz, 0, y + 0.033, 0);
      for (const s of [-1, 1]) {
        kap(g, w, h - 0.03, 0.022, mavi, 0, y + h / 2 + 0.015, s * (d / 2 - 0.011)); kap(g, 0.022, h - 0.03, d - 0.044, mavi, s * (w / 2 - 0.011), y + h / 2 + 0.015, 0);
        kap(g, w - 0.044, h - 0.032, 0.013, beyaz, 0, y + h / 2 + 0.016, s * (d / 2 - 0.0285)); kap(g, 0.013, h - 0.032, d - 0.07, beyaz, s * (w / 2 - 0.0285), y + h / 2 + 0.016, 0);
      }
    }
    for (const s of [-1, 1]) { kap(g, 0.02, 0.026, d * 0.42, beyaz, s * (w / 2 + 0.01), y + h * 0.78, 0); kap(g, 0.004, 0.05, d * 0.5, buzluMavi, s * (w / 2 + 0.001), y + h * 0.72, 0); }
    kap(g, 0.05, 0.05, 0.012, beyaz, 0, y + h - 0.02, d / 2 + 0.006); kap(g, 0.024, 0.024, 0.012, beyaz, -w / 2 + 0.05, y + 0.035, d / 2 + 0.006);
    y += h + KAPAK;
  });
  return g;
}
// menteşesi arkada: grup arka üst kenarda durur, x ekseninde açılır
export function kutuKapak(l) { const { w, d, h, y } = ustKutu(l), g = new THREE.Group(), i = new THREE.Group(); g.add(i); g.position.set(0, y + h, -d / 2); kapakYap(i, w, d, 0, d / 2); return g; }
