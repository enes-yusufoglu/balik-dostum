// Kaptanın ve yardımcısının sesi: hazır kayıtlar (ses/o ve ses/y) konuşanın durduğu yerden gelir, konuşurken deniz ve oyun biraz kısılır.
import { baglam, duzeyVer, insanKonusuyor, sozVar } from './ses.js';
import { ayar } from './ayar.js';
import { metin as kaptanMetin, kayitsiz as kaptanKayitsiz } from './kaptansoz.js';
import { agiz } from './uzam.js';

function sesKur(klasor, metin, kim) {
const HIZ = 1, kasa = new Map(), sessiz = klasor === 'y' ? kayitsiz : kaptanKayitsiz;
let ag = null, giris = null, nerede = () => null, calan = null, sira = [], no = 0, konusuyor = false, sozKis = 1, yazi = false; /* yazi: sesi çıkmayan söz, ağzı yine oynar */

function hat() {
  const c = baglam(); if (ag) return c;
  giris = c.createBiquadFilter(); giris.type = 'highpass'; giris.frequency.value = 90; ag = agiz(() => nerede()); giris.connect(ag.giris); return c;
}
async function getir(id) {
  if (kasa.has(id)) return kasa.get(id);
  const s = fetch(`./ses/${klasor}/${id}.mp3`).then((r) => { if (!r.ok) throw new Error('ses yok: ' + id); return r.arrayBuffer(); }).then((b) => baglam().decodeAudioData(b));
  kasa.set(id, s); s.catch(() => kasa.delete(id)); if (kasa.size > 14) kasa.delete(kasa.keys().next().value); return s;
}
// sık söylenen sözler açılıştan sonra boş anda sırayla iner; söz geldiğinde internet beklenmez (dosya önbelleğe girer)
async function indir(l) { for (const id of l) if (!sessiz.has(id) && metin(id)) { try { await (await fetch(`./ses/${klasor}/${id}.mp3`, { priority: 'low' })).arrayBuffer(); } catch { return; } await new Promise((r) => setTimeout(r, 400)); } }
function bitir() { konusuyor = false; duzeyVer({ [kim]: false }); }
async function sonraki(k) {
  if (k !== no) return; const id = sira.shift(); if (!id) return bitir(); if (sessiz.has(id)) return sonraki(k);
  let t; try { t = await getir(id); } catch (e) { console.warn(e.message); return sonraki(k); }
  for (let i = 0; i < 12 && k === no && sozVar(); i++) await new Promise((r) => setTimeout(r, 250)); // biri konuşuyorsa en çok üç saniye sözünün bitmesini bekler
  if (k !== no) return; if (sira[0]) getir(sira[0]).catch(() => {});
  const c = hat(), s = c.createBufferSource(); s.buffer = t; s.playbackRate.value = HIZ * (0.975 + Math.random() * 0.05); // aynı kayıt her seferinde biraz başka çıkar
  s.connect(giris); calan = s;
  s.onended = () => { if (k === no) setTimeout(() => sonraki(k), 260); }; s.start(); duzeyVer({ [kim]: true });
}
return {
  indir,
  get konusuyor() { return konusuyor; },
  // l: söz anahtarı ya da listesi; kes: süren sözü kesip bunu söyler
  soyle(l, kes = false) {
    l = [].concat(l).filter(metin); if (!l.length || (konusuyor && !kes) || (!kes && insanKonusuyor())) return false; // havadan sudan laf için araya girmez
    if (kes) this.sus(); sira = l; konusuyor = true; yazi = false;
    if (baglam().state !== 'running' || ayar.sesKaptan === 0 || ayar.sesAcik === 0 || sessiz.has(l[0])) { yazi = true; const k = no; setTimeout(() => { if (k === no) konusuyor = false; }, 700 + metin(l[0]).length * 55); return true; } // ses kapalıysa yalnız yazı
    sonraki(no); return true;
  },
  sus() { no++; sira = []; try { calan?.stop(); } catch {} calan = null; if (konusuyor) bitir(); },
  acik: () => { if (!konusuyor) return 0; if (yazi) { const s = performance.now() / 1000; return Math.max(0, 0.3 + 0.3 * Math.sin(s * 17) + 0.2 * Math.sin(s * 7.3)); } return ag ? ag.acik() : 0; },
  // yer: kaptanın o anki yeri ve yönü
  guncelle(yer) {
    nerede = yer; sozKis += ((insanKonusuyor() ? 0.45 : 1) - sozKis) * 0.08; if (ag) ag.kat = sozKis * ((ayar.sesAcik === 0 ? 0 : 1) * (ayar.sesGenel ?? 1) * (ayar.sesKaptan ?? 1) * 1.6);
  },
};
}
export const kaptanSes = sesKur('o', kaptanMetin, 'kaptan');
