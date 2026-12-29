// Meralar arası deniz yolu: her yöre krokideki yerinde durur, uzak olan geç varılır.
// Her yöre ayrı bir denizdir; geçiş açıkta, pus çökmüşken olur, tekne hiç ışınlanmaz.
import { MERALAR } from './turler.js';
import { iskelePozu } from './iskele.js';

// krokideki yerler (0-100; x doğu, y güney). Ölçekli değildir.
export const YORE = { foca: [25, 13], tasburun: [42, 57], didim: [32, 74], kazikli: [59, 72], bodrum: [46, 89], kusadasi: [43, 45], karaburun: [20, 25] };
export const KIYI = [[43, 0], [38, 5], [33, 11], [35, 17], [44, 15], [52, 21], [64, 24], [61, 29], [48, 30], [38, 27], [36, 20], [29, 22], [22, 30], [21, 38], [29, 41], [42, 40], [49, 45], [50, 51], [41, 54], [47, 57], [51, 61], [46, 66], [44, 71], [50, 71], [56, 67], [64, 69], [67, 74], [62, 79], [55, 80], [50, 83], [53, 88], [62, 87], [76, 89], [90, 87], [100, 86], [100, 0]];
export const ADA = [[11, 28, 6, 11], [30, 54, 8, 4], [22, 82, 3, 4], [38, 95, 9, 3]];
export const KENT = [['İzmir', 70, 25], ['Tire', 72, 38], ['Selçuk', 60, 46], ['Milas', 78, 72]];

export const kisaAd = (id) => MERALAR[id].ad.split(' ·')[0];
const fark = (a, b) => [YORE[b][0] - YORE[a][0], YORE[b][1] - YORE[a][1]];
// geçişin yapıldığı uzaklık (m, mera ortasından): yöreler uzaklaştıkça büyür
export const menzil = (a, b) => Math.round(Math.min(860, 400 + Math.hypot(...fark(a, b)) * 7.5));
const pusla = (a, b) => { const [x, y] = fark(a, b); return Math.atan2(x, -y); };
const isin = (a, m) => [Math.sin(a) * m, -Math.cos(a) * m];
// a yöresinden b'ye giden, önünde ada ve iskele olmayan en yakın yön
export function acikYon(a, b, engel, R) {
  const asil = pusla(a, b), p = iskelePozu(a), ip = Math.atan2(p.x, -p.z);
  let en = asil, enPay = -1e9;
  for (let i = 0; i <= 45; i++) for (const s of i ? [1, -1] : [1]) {
    const y = asil + s * i * 0.07; if (Math.abs(Math.atan2(Math.sin(y - ip), Math.cos(y - ip))) < 0.45) continue;
    const [ux, uz] = isin(y, 1); let pay = 1e9;
    for (const [x, z, r] of engel) { const u = Math.max(50, Math.min(R, x * ux + z * uz)), yakin = u > R - 130 ? 100 : 18; pay = Math.min(pay, Math.hypot(x - ux * u, z - uz * u) - r - yakin); }
    if (pay > 0) return y; if (pay > enPay) { enPay = pay; en = y; }
  }
  return en;
}
export const nokta = isin;
const yum = (p) => p * p * (3 - 2 * p);
// 0 açık, 1 göz gözü görmez
export const pusOrani = (r, R) => yum(Math.max(0, Math.min(1, (r - (R - 165)) / 125)));
export const sureYaz = (sn) => (sn < 55 ? `${Math.max(5, Math.round(sn / 5) * 5)} sn` : `${(Math.round(sn / 30) / 2).toLocaleString('tr')} dk`);
export const yolSuresi = (a, b, hiz = 11) => menzil(a, b) * 2 / hiz + 20;
