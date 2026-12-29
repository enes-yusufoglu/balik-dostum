// Konuşan insanın sesi ağzından çıkar: dibindeyken olduğu gibi, uzaklaştıkça kısık ve boğuk; sırtı dönükse ya da arada kamara duvarı varsa daha da örtük.
import { baglam } from './ses.js';

const YAKIN = 2.2, acikAgizlar = new Set(), kulak = { x: 0, y: 1.7, z: 0, yaw: 0, kam: false };
let oda = null; // kamaranın içi hafifçe yankılanır
const yanki = (c) => {
  if (oda) return oda;
  const n = Math.floor(c.sampleRate * 0.22), b = c.createBuffer(2, n, c.sampleRate); let s = 11;
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; y += ((s / 1073741823.5 - 1) - y) * 0.5; d[i] = i < c.sampleRate * 0.004 ? 0 : y * Math.exp(-i / (c.sampleRate * 0.045)); } }
  oda = c.createConvolver(); oda.buffer = b; oda.connect(c.destination); return oda;
};
// uzaklık, konuşanın bize dönüklüğü (1 yüz yüze, 0 sırtı dönük) ve duvar -> kazanç ile üst frekans
export function duyulan(m, donuk = 1, duvar = false) {
  const u = Math.max(0, m - YAKIN), y = Math.min(1, m / 1.2), d = 1 - (1 - donuk) * y;
  return { kazanc: Math.max(0.05, (1 / (1 + u / 3.4) ** 1.15) * (0.66 + 0.34 * d)) * (duvar ? 0.5 : 1), ust: Math.max(900, (15000 / (1 + u / 9)) * (0.4 + 0.6 * d) * (duvar ? 0.14 : 1)) };
}
// nerede(): { x, z, yaw, y?, kam? } konuşanın o anki yeri; kat: ses düzeyi
export function agiz(nerede, { kat = 1, hedef, yansi = 0 } = {}) {
  const c = baglam(), sz = c.createBiquadFilter(), g = c.createGain(), p = c.createPanner(), an = c.createAnalyser(), ic = c.createGain(), veri = new Float32Array(256);
  sz.type = 'lowpass'; sz.frequency.value = 15000; sz.Q.value = 0.2; an.fftSize = 256; p.panningModel = 'HRTF'; p.distanceModel = 'linear'; p.rolloffFactor = 0; g.gain.value = 0; ic.gain.value = 0;
  sz.connect(g).connect(p).connect(hedef ?? c.destination); sz.connect(an); g.connect(ic).connect(yanki(c));
  // güverteden, kamara duvarından dönen ses: kulak arkaya dönünce asıl ses boğulur ama yansıması gelmeye devam eder
  const donus = [];
  if (yansi) { const bir = c.createChannelMerger(2); [0.0083, 0.0127].forEach((s, i) => { const de = c.createDelay(0.05), v = c.createGain(); de.delayTime.value = s; v.gain.value = yansi; g.connect(de).connect(v).connect(bir, 0, i); donus.push(de, v); }); bir.connect(hedef ?? c.destination); donus.push(bir); }
  let ilk = true;
  const a = {
    giris: sz, get kat() { return kat; }, set kat(v) { kat = v; },
    // konuşurken ağzın açıklığı, 0..1
    acik() { an.getFloatTimeDomainData(veri); let t = 0; for (const x of veri) t += x * x; a.rms = Math.sqrt(t / veri.length); return Math.min(1, a.rms * 5.5); },
    kare() {
      const n = nerede(); if (!n) return; const t = c.currentTime, yaw = n.yaw ?? 0, x = n.x - Math.sin(yaw) * 0.12, z = n.z - Math.cos(yaw) * 0.12, y = n.y ?? 1.62;
      const dx = kulak.x - x, dz = kulak.z - z, m = Math.hypot(dx, dz), donuk = n.yaw === undefined || m < 0.01 ? 1 : 0.5 + 0.5 * (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / m, d = duyulan(m, donuk, (+n.kam || 0) !== (+kulak.kam || 0));
      const q = m < 0.5 ? 0.5 / Math.max(m, 0.05) : 1, s = ilk ? 0.001 : 0.06, ver = (par, v) => par.setTargetAtTime(v, t, s); ilk = false; // kulağa yapışınca yön savrulmasın
      ver(p.positionX, kulak.x - dx * q); ver(p.positionY, y); ver(p.positionZ, kulak.z - dz * q); ver(g.gain, d.kazanc * kat); ver(sz.frequency, d.ust); ver(ic.gain, n.kam && kulak.kam ? 0.05 : 0);
    },
    sil() { acikAgizlar.delete(a); for (const n of [sz, g, p, an, ic, ...donus]) n.disconnect(); },
  };
  acikAgizlar.add(a); a.kare(); return a;
}
// teyp ve televizyon: küçük hoparlör sesi eşyanın kendisinden gelir. yer: { x, y, z }; alt ve ust: hoparlörün çalabildiği aralık
export function hoparlor(eleman, yer, { alt = 140, ust = 8000, govde = 700, guc = 3 } = {}) {
  const c = baglam(), k = eleman.connect ? eleman : c.createMediaElementSource(eleman), h = c.createBiquadFilter(), o = c.createBiquadFilter(), t = c.createBiquadFilter(), a = agiz(() => yer, { kat: 0, yansi: 0.55 });
  h.type = 'highpass'; h.frequency.value = alt; o.type = 'peaking'; o.frequency.value = govde; o.Q.value = 0.8; o.gain.value = guc; t.type = 'lowpass'; t.frequency.value = ust;
  k.connect(h).connect(o).connect(t).connect(a.giris); a.kaynak = k; return a;
}
// her karede: dinleyenin başı; açık bütün ağızlar buna göre yerleşir
export function kulakVer({ x, y = 1.7, z, yaw, pitch = 0, kam = false }) {
  Object.assign(kulak, { x, y, z, yaw, kam }); if (!acikAgizlar.size) return;
  const l = baglam().listener, k = Math.cos(pitch), s = Math.sin(pitch);
  l.setPosition(x, y, z); l.setOrientation(-Math.sin(yaw) * k, s, -Math.cos(yaw) * k, Math.sin(yaw) * s, k, Math.cos(yaw) * s);
  for (const a of acikAgizlar) a.kare();
}
