// El işaretleri: selam, tamam, gel, olmaz, eyvallah, iri. Hazır söz söyleyince kendiliğinden, kolda R1 + yön tuşuyla doğrudan yapılır.
export const ISARET_AD = { selam: 'El salladın', tamam: 'Başparmağını kaldırdın', gel: 'Gel işareti yaptın', olmaz: 'Olmaz dedin', kalp: 'Elini göğsüne koydun', iri: 'Kocaman diye gösterdin' };
export const SOZ_EL = { selam: 'selam', tamam: 'tamam', eline: 'tamam', masallah: 'tamam', guzel: 'tamam', sagol: 'kalp', gecmis: 'kalp', kolay: 'selam', olmaz: 'olmaz', yok: 'olmaz', hadi: 'gel', burada: 'gel', iri: 'iri', of: 'iri', bekle: 'olmaz' };
export const ISARET_SURE = 2.6;
const TUT = { selam: 'acik', tamam: 'basparmak', gel: 'acik', olmaz: 'acik', kalp: 'acik', iri: 'acik' };
export const isaretTut = (ad) => TUT[ad];
// s: işaretin kaçıncı saniyesi. Sonuç 0..1: kolun işarete ne kadar geçtiği
export const isaretPay = (s) => { const a = Math.max(0, Math.min(1, s / 0.35, (ISARET_SURE - s) / 0.5)); return a * a * (3 - 2 * a); };
// y: sol 1, sağ -1. p: elin yeri (kişinin uzayı, -z önü), r: başparmağın baktığı yön, f: parmakların yönü
export function isaretEl(ad, y, s, p, r, f) {
  if (ad === 'selam') { const v = Math.sin(s * 9.5); p.set(-y * (0.4 + v * 0.05), 1.62, -0.2); r.set(y, 0, 0.1); f.set(-y * v * 0.42, 1, -0.05); }
  else if (ad === 'tamam') { p.set(-y * 0.24, 1.24 + Math.sin(Math.min(1, s * 2) * Math.PI) * 0.03, -0.42); r.set(0, 1, 0.1); f.set(y * 0.35, 0, -1); }
  else if (ad === 'gel') { const v = 0.5 + 0.5 * Math.sin(s * 8); p.set(-y * 0.28, 1.36 + v * 0.05, -0.44 + v * 0.13); r.set(-y, 0.1, 0); f.set(0, 1, -0.75 + v * 1.15); }
  else if (ad === 'olmaz') { const v = Math.sin(s * 7.5); p.set(-y * (0.2 + v * 0.09), 1.3, -0.4); r.set(y, 0, 0); f.set(-y * v * 0.2, 1, -0.12); }
  else if (ad === 'kalp') { p.set(-y * 0.02, 1.27, -0.2); r.set(0, 1, 0); f.set(y, 0.15, -0.05); }
  else { const v = Math.sin(s * 5) * 0.015; p.set(-y * (0.27 + v), 1.22, -0.42); r.set(0, 1, 0); f.set(0, 0.05, -1); }
}
