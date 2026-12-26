// Kaptanın sesi: hazır kayıtlar (ses/<anahtar>.mp3) kaptanın durduğu yerden gelir, konuşurken deniz ve oyun biraz kısılır.
import { baglam, duzeyVer } from './ses.js';
import { ayar } from './ayar.js';
import { metin } from './kaptansoz.js';

const HIZ = 0.93, kasa = new Map(); // kaydın temposu biraz ağır: yaşlı, acelesiz
let yer = null, kaz = null, calan = null, sira = [], no = 0, konusuyor = false, dinleyici = null;

function hat() {
  const c = baglam(); if (yer) return c;
  yer = c.createPanner(); yer.panningModel = 'equalpower'; yer.distanceModel = 'inverse'; yer.refDistance = 4; yer.rolloffFactor = 0.5;
  const alt = c.createBiquadFilter(); alt.type = 'highpass'; alt.frequency.value = 90; kaz = c.createGain(); alt.connect(yer).connect(kaz).connect(c.destination);
  yer.giris = alt; return c;
}
async function getir(id) {
  if (kasa.has(id)) return kasa.get(id);
  const s = fetch(`./ses/${id}.mp3`).then((r) => { if (!r.ok) throw new Error('ses yok: ' + id); return r.arrayBuffer(); }).then((b) => baglam().decodeAudioData(b));
  kasa.set(id, s); s.catch(() => kasa.delete(id)); if (kasa.size > 14) kasa.delete(kasa.keys().next().value); return s;
}
function bitir() { konusuyor = false; duzeyVer({ kaptan: false }); }
async function sonraki(k) {
  if (k !== no) return; const id = sira.shift(); if (!id) return bitir();
  let t; try { t = await getir(id); } catch (e) { console.warn(e.message); return sonraki(k); }
  if (k !== no) return; if (sira[0]) getir(sira[0]).catch(() => {});
  const c = hat(), s = c.createBufferSource(); s.buffer = t; s.playbackRate.value = HIZ; s.connect(yer.giris); calan = s;
  s.onended = () => { if (k === no) setTimeout(() => sonraki(k), 260); }; s.start(); duzeyVer({ kaptan: true });
}
export const kaptanSes = {
  get konusuyor() { return konusuyor; },
  // l: söz anahtarı ya da listesi; kes: süren sözü kesip bunu söyler
  soyle(l, kes = false) {
    l = [].concat(l).filter(metin); if (!l.length || (konusuyor && !kes)) return false;
    if (kes) this.sus(); sira = l; konusuyor = true;
    if (baglam().state !== 'running' || ayar.sesKaptan === 0 || ayar.sesAcik === 0) { const k = no; setTimeout(() => { if (k === no) konusuyor = false; }, 700 + metin(l[0]).length * 55); return true; } // ses kapalıysa yalnız yazı
    sonraki(no); return true;
  },
  sus() { no++; sira = []; try { calan?.stop(); } catch {} calan = null; if (konusuyor) bitir(); },
  guncelle(kaptan, ben, yaw) {
    if (!konusuyor || !yer) return;
    const c = baglam(), t = c.currentTime; dinleyici ??= c.listener;
    kaz.gain.setTargetAtTime((ayar.sesAcik === 0 ? 0 : 1) * (ayar.sesGenel ?? 1) * (ayar.sesKaptan ?? 1) * 1.5, t, 0.05);
    yer.positionX.setTargetAtTime(kaptan.x, t, 0.05); yer.positionY.value = 1.75; yer.positionZ.setTargetAtTime(kaptan.z, t, 0.05);
    dinleyici.setPosition(ben.x, 1.7, ben.z); dinleyici.setOrientation(-Math.sin(yaw), 0, -Math.cos(yaw), 0, 1, 0);
  },
};
