// Madeni çerçeveli gemi kadranları: pusula, rüzgâr ve akıntı, barometre. Bir kez çizilir, sonra yalnız ibreler döner.
const F = 'Bahnschrift, "DIN Alternate", "Roboto Condensed", system-ui';
let sayac = 0;
const P = (a, r) => [50 + Math.sin(a * Math.PI / 180) * r, 50 - Math.cos(a * Math.PI / 180) * r].map((v) => v.toFixed(2));
const cz = (a, r1, r2, w, c = '#f2f2ec') => { const [x, y] = P(a, r1), [p, q] = P(a, r2); return `<path d="M${x} ${y}L${p} ${q}" stroke="${c}" stroke-width="${w}"/>`; };
const yz = (a, r, t, s, c = '#f2f2ec') => { const [x, y] = P(a, r); return `<text x="${x}" y="${+y + s * 0.36}" text-anchor="middle" font-size="${s}" font-family='${F}' fill="${c}">${t}</text>`; };
const grup = (ad, ic) => `<g data-i="${ad}" class="kdi">${ic}</g>`;
const ibre = (ad, r, w, c) => grup(ad, `<path d="M50.800 ${51 - r}L${50.8 + w} 53L50.800 61L${50.8 - w} 53z" fill="#0008"/><path d="M50 ${50 - r}L${50 + w} 52L50 60L${50 - w} 52z" fill="${c}"/>`);
const ok = (ad, c) => grup(ad, `<path d="M50 14L44.500 24H48V36H52V24H55.500z" fill="${c}" stroke="#0009" stroke-width=".8"/>`);
export const baroAci = (h) => (h - 1010) * 4.5;
const YUZ = {
  baro() {
    let s = ''; for (let h = 980; h <= 1040; h += 2) s += cz(baroAci(h), 40, h % 10 ? 37 : 34, h % 10 ? 0.7 : 1.4);
    for (let h = 980; h <= 1040; h += 10) s += yz(baroAci(h), 28, h, 7);
    return s + yz(-52, 17.5, 'yağmur', 6, '#a9bcc6') + yz(52, 17.5, 'açık', 6, '#a9bcc6') + yz(180, 20, 'hPa', 6.5, '#c9d3d6') + ibre('eski', 32, 1.1, '#c9a24a') + ibre('simdi', 36, 2.4, '#f4f4ee');
  },
  pusula() {
    let s = ''; for (let a = 0; a < 360; a += 10) s += cz(a, 40, a % 30 ? 37 : 34, a % 30 ? 0.7 : 1.4);
    s += ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'].map((t, i) => { const [x, y] = P(i * 45, 27); return `<text transform="translate(${x} ${y}) rotate(${i * 45})" y="3" text-anchor="middle" font-size="${i % 2 ? 6.5 : 10}" font-weight="600" font-family='${F}' fill="${i ? '#f2f2ec' : '#ff6a55'}">${t}</text>`; }).join('');
    return grup('gul', s) + '<path d="M50 8.500l3.500 6h-7z" fill="#ff6a55"/><path d="M50 38C54 43 54 52 53 59H47C46 52 46 43 50 38z" fill="none" stroke="#e8c25a" stroke-width="1.300"/>';
  },
  ruzgar(sayi) { // tekneye göre: yukarısı baş taraf. Beyaz rüzgârın, mavi akıntının ittiği yön
    let s = ''; for (let a = 0; a < 360; a += 10) s += cz(a, 40, a % 30 ? 37 : 34, a % 30 ? 0.7 : 1.4, a > 0 && a < 180 ? '#8fe3a0' : a > 180 ? '#ff9a8c' : '#fff');
    if (sayi) for (const a of [30, 60, 90, 120, 150]) s += yz(a, 28, a, 6.5) + yz(-a, 28, a, 6.5);
    return s + '<path d="M50 33C56 42 56 56 54.500 66H45.500C44 56 44 42 50 33z" fill="#23292d" stroke="#8d999f"/>' + ok('ruzgar', '#fff') + `<g transform="translate(50 50) scale(.78) translate(-50 -50)">${ok('akinti', '#4cc3ff')}</g>`;
  },
};
const stil = document.createElement('style');
stil.textContent = '.kdi{transform-origin:50px 50px;transition:transform .45s ease-out} .kd{flex:none;display:block}';
document.head.append(stil);
// { kok, cevir({ibre: derece}) }
export function kadranKur(tur, boy, sayi) {
  const n = 'kd' + sayac++, kap = document.createElement('div');
  kap.innerHTML = `<svg class="kd" width="${boy}" height="${boy}" viewBox="0 0 100 100"><defs><linearGradient id="${n}" x2="1" y2="1"><stop stop-color="#f3f4f2"/><stop offset=".35" stop-color="#7d8386"/><stop offset=".6" stop-color="#3a3f42"/><stop offset="1" stop-color="#c4c9ca"/></linearGradient><radialGradient id="${n}y" cy=".35"><stop stop-color="#262b2f"/><stop offset="1" stop-color="#0b0d0f"/></radialGradient></defs><circle cx="50" cy="50" r="49" fill="url(#${n})"/><circle cx="50" cy="50" r="43.500" fill="#050607"/><circle cx="50" cy="50" r="42.500" fill="url(#${n}y)"/>${YUZ[tur](sayi)}${tur === 'baro' ? '<circle cx="50" cy="50" r="3.400" fill="#b9bec0" stroke="#33383b"/>' : ''}<path d="M17 30A40 40 0 0 1 72 15A56 56 0 0 0 17 30z" fill="#fff" opacity=".1"/></svg>`;
  const kok = kap.firstChild, I = {}, son = {};
  for (const g of kok.querySelectorAll('.kdi')) I[g.dataset.i] = g;
  return { kok, cevir(a) { for (const k in a) { let y = Math.round(a[k]); if (son[k] != null) y = son[k] + ((((y - son[k]) % 360) + 540) % 360) - 180; if (y !== son[k]) { son[k] = y; I[k].style.transform = `rotate(${y}deg)`; } } } };
}
