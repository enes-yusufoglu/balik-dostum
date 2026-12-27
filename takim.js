// Takım–balık uyumu ve kaçma olasılıkları. Saf hesap: çizim ve oyun durumu yok, node ile ölçülür.
// Takımın gücü en zayıf halkası kadardır: kamış, makine, ip/misina, köstek.
const kis = (v, a, b) => (v < a ? a : v > b ? b : v);

export function takimGucu(kamis, makine, misina, kostek, igne) {
  const h = [
    ['kamis', 'kamış', 5.9 * kamis.guc ** 2], // LRF ~2 kg · Sparrow ~10 kg · ağır tekne ~21 kg
    ['makine', 'makine', 7 * makine.drag ** 1.8], // 2500 ~4 kg · 4000 ~7 kg · 10000 ~27 kg
    ['misina', misina.tip === 'ip' ? 'ip' : 'misina', misina.kg * (misina.tip === 'ip' ? 1 : 1.1)], // misina esner, darbeyi yutar
    ['kostek', 'köstek', kostek.kg],
    ...(igne ? [['igne', 'iğne', igne.kg]] : []),
  ].sort((a, b) => a[2] - b[2])[0];
  return { halka: h[0], ad: h[1], kg: h[2] };
}
// 1: takımın rahat taşıdığı sınır. Güçlü tür kilosundan ağır çeker.
export const yukOrani = (kilo, turGuc, guc) => kilo * (0.6 + 0.35 * turGuc) / guc.kg;
export const uyum = (y) => (y <= 0.6 ? 'rahat' : y <= 1 ? 'yeter' : y <= 1.6 ? 'zor' : 'cok zor');
// dövüşte saniyede kopma olasılığı: takım yetiyorsa sıfır; kalamayı açıp yormak düşürür, yüklenmek büyütür
export function kopmaHizi(y, gerilim, dinc, kolay) {
  if (y <= 0.9) return 0;
  return 0.045 * (y - 0.9) ** 1.6 * (0.3 + 2.5 * Math.max(0, gerilim - 0.45)) * (0.4 + 0.6 * dinc) * (kolay ? 0.5 : 1);
}
// zayıf takım balığı geç yorar ve ağır getirir
export const yavaslik = (y) => 1 / (1 + 0.5 * Math.max(0, y - 0.7));
// iri balığa sağlam takım: rahat yüklenilir, balık daha çabuk yorulur (3 kg altında fark yok)
export const yorma = (y, kilo) => yavaslik(y) * (1 + 1.6 * Math.min(1, Math.max(0, 1.15 - y) / 0.6) * Math.min(1, Math.max(0, kilo - 3) / 4));
export const iriKilo = (kilo) => (kilo < 5 ? kilo : 5 + (kilo - 5) * 0.5);

// kamışla kaldırma: bütün ağırlık ipe, köstek düğümüne ve iğneye biner
export function kaldirma(kilo, { ip, kamisGuc, tutma, dinc, kolay }) {
  const yuk = Math.max(kilo / ip, kilo / (5.9 * kamisGuc ** 2));
  const kopar = kis((yuk - 0.22) * 1.7, 0, 0.92);
  const at = kis((kilo - 0.45) * 0.36, 0, 0.8) * (1.2 - tutma) + (kilo > 0.45 ? dinc * 0.25 : dinc * 0.06) + 0.04 * (1 - tutma);
  return { kopar, at: kis(at * (kolay ? 0.7 : 1), 0, 0.9) };
}
// kepçe: diri, iri ya da dudaktan tutulmuş balık ağzın kenarından döner
export function kepceKacis(kilo, { dinc, tutma, kolay }) {
  const p = 0.01 + Math.max(0, dinc - 0.08) * 0.3 + kis((kilo - 4) * 0.018, 0, 0.16) + 0.06 * (1 - tutma);
  return kis(p * (kolay ? 0.4 : 1), 0, 0.35);
}
// kepçeye girdi, teknenin üstüne gelirken sıçrar: ender
export const kepcedenSicrama = (kilo, dinc, kolay) => kis((0.004 + dinc * 0.07 + kis((kilo - 6) * 0.004, 0, 0.03)) * (kolay ? 0.4 : 1), 0, 0.08);
