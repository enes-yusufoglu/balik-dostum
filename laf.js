// Karşılaşan tekneler: gerçek düdük, sonra kaptanlar birbirine laf atar. Öbür kaptanın sesi teknesinin olduğu yerden gelir; bizimki bağırıp cevap verir, sonra kendi kendine söylenir.
import { baglam, uzakHat } from './ses.js';
import { ayar } from './ayar.js';
import { metin, LAF, kayitsiz } from './kaptansoz.js';

// [ilk söz, cevap, kendi kendine]. lo: öbür kaptan, lb: bizimki bağırır, ls: söylenir. Aynı tekneden hep aynı adam konuşur.
const ADAM = {
  selim: [['lo1', 'lb1', 'ls1'], ['lo10', 'lb10', 'ls10'], ['lo5', 'lb5', 'ls5'], ['lo11', 'lb11', 'ls11']], ters: [['lo2', 'lb2', 'ls2'], ['lo12', 'lb12', 'ls12'], ['lb3', 'lo3', 'ls3'], ['lo13', 'lb13', 'ls13']],
  rahat: [['lb4', 'lo4', 'ls4'], ['lb14', 'lo14', 'ls14'], ['lb6', 'lo6', 'ls6'], ['lo15', 'lb15', 'ls15']], yelken: [['lb7', 'lo7', 'ls7'], ['lo16', 'lb16', 'ls16'], ['lo9', 'lb9', 'ls9'], ['lo17', 'lb17', 'ls17']], buyuk: [['lb8', 'ls8'], ['lb18', 'ls18'], ['lb19', 'ls19']],
};
const say = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const kimdir = (b) => (b.boy > 40 ? 'buyuk' : b.tip === 'yelken' || b.tip === 'gulet' ? 'yelken' : ['selim', 'ters', 'rahat'][say(b.ad) % 3]);
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

// kaptan(id): bizimki söyler mi; kaptanSes: sürüyor mu; yer(b): [uzaklık, yan]; uygun(): laf atılacak an mı
export function lafKur({ yaz, kaptan, konusuyor, yer, uygun }) {
  const kasa = new Map(); let mesgul = false;
  const getir = (id) => { if (!kasa.has(id)) { const s = fetch(`./ses/k/${id}.mp3`).then((r) => { if (!r.ok) throw new Error('ses yok: ' + id); return r.arrayBuffer(); }).then((a) => baglam().decodeAudioData(a)); s.catch(() => kasa.delete(id)); kasa.set(id, s); if (kasa.size > 6) kasa.delete(kasa.keys().next().value); } return kasa.get(id); };
  async function obur(id, b) {
    const c = baglam(), sesli = c?.state === 'running' && ayar.sesAcik !== 0 && ayar.sesKaptan !== 0 && !kayitsiz.has(id); let t = null; if (sesli) try { t = await getir(id); } catch (h) { console.warn(h.message); }
    const [m, pan] = yer(b); if (m > 95 || !uygun()) return false; yaz(b.ad, LAF[id]); if (!t) { await bekle(900 + LAF[id].length * 55); return true; }
    const s = c.createBufferSource(), a = c.createBiquadFilter(), d = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(), y = c.createDelay(0.5), yg = c.createGain(); s.buffer = t; s.playbackRate.value = 0.98 + (say(b.ad) % 5) * 0.01;
    a.type = 'highpass'; a.frequency.value = 260; d.type = 'lowpass'; d.frequency.value = Math.max(1700, 6200 / (1 + m / 45)); g.gain.value = 1.5 * (ayar.sesKaptan ?? 1) / (1 + (m / 42) ** 1.4); p.pan.value = pan * 0.8; y.delayTime.value = 0.17; yg.gain.value = 0.16; // suyun üstünden sekerek gelir
    s.connect(a).connect(d).connect(g).connect(p); g.connect(y).connect(yg).connect(p); p.connect(uzakHat()); s.start(); await bekle(t.duration * 1000 / s.playbackRate.value); setTimeout(() => p.disconnect(), 700); return true;
  }
  const bizim = async (id) => { if (!uygun() || !metin(id) || !kaptan(id)) return false; await bekle(400); for (let i = 0; i < 60 && konusuyor(); i++) await bekle(130); return true; };
  return {
    get mesgul() { return mesgul; },
    async at(b, zorla) {
      if (mesgul) return false; mesgul = true;
      try { const k = kimdir(b), l = ADAM[k], n = zorla ?? say(b.ad) + Math.floor(Date.now() / 900000); // saatten: herkes aynı atışmayı duyar
        for (const [i, id] of l[n % l.length].entries()) { if (i) await bekle(id[1] === 's' ? 1300 : 450); if (!(await (id[1] === 'o' ? obur(id, b) : bizim(id)))) return false; } return true; } finally { mesgul = false; }
    },
  };
}
