// Tüm sesler kodla üretilir: su, rüzgâr, kuş, sıçrama, makara, kalama.
// Üç kanal: deniz (su, rüzgâr), oyun (makara, balık, martı, motor), konuşma. Hepsi tek çıkışta birleşir.
import { dudukCal, sirenKur } from './korna.js';
let ses, ana, su, marti, motorK, deniz, ruzgarK, konusma, makaraK, disK, uzakK, cikis, son, gurultuTampon;
const duzey = { acik: true, genel: 1, oyun: 1, su: 1, marti: 1, motor: 1, deniz: 1, ruzgar: 1, konusma: 1, makara: 1, uzak: 1, kisma: 0.7, biri: false, ben: 0, kaptan: false, oyuncu: false };
// biri konuşurken müzik ile televizyon en çok, deniz ve oyun sesi ardından çekilir; susunca yavaşça döner
// söz: arkadaş 1, kaptan ile oyuncu repliği 0,9, kendi sesim 0,5-0,8; ayardaki "Konuşunca oyunu kıs" ile çarpılır
const soz = () => duzey.kisma * Math.max(duzey.biri ? 1 : 0, duzey.kaptan || duzey.oyuncu ? 0.9 : 0, duzey.ben);
let disari = [], altta = false;
// oyun ekranda değilken (başka uygulama, başka sekme, küçültülmüş pencere) hiçbir ses çıkmaz; telefonda ses motoru da uyur
let disarida = typeof document !== 'undefined' && document.hidden;
const telefonMu = () => matchMedia('(pointer:coarse)').matches || document.body?.classList.contains('dokun');
export const ekranDisi = () => disarida;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
  disarida = document.hidden; if (!ses) return;
  karistir(); if (disarida && telefonMu()) ses.suspend(); else ses.resume();
});
function karistir() {
  if (!ses) return;
  son.gain.setTargetAtTime(disarida ? 0 : 1, ses.currentTime, disarida ? 0.01 : 0.08);
  const t = ses.currentTime, kis = soz(), s = kis ? 0.06 : 0.6; // 0,7: deniz %30'a, oyun %44'e iner
  cikis.gain.setTargetAtTime(duzey.acik ? duzey.genel : 0, t, 0.03);
  deniz.gain.setTargetAtTime(duzey.deniz * (1 - kis), t, s); ruzgarK.gain.setTargetAtTime(duzey.ruzgar * (1 - kis), t, s);
  for (const [k, d] of [[ana, duzey.oyun], [su, duzey.su], [marti, duzey.marti], [motorK, duzey.motor]]) k.gain.setTargetAtTime(d * (1 - kis * 0.8), t, s);
  makaraK.gain.setTargetAtTime(duzey.makara * (1 - kis * 0.85), t, s); uzakK.gain.setTargetAtTime(duzey.uzak * (1 - kis), t, s);
  konusma.gain.setTargetAtTime(duzey.konusma * 1.5, t, 0.05);
}
export const duzeyVer = (d) => { Object.assign(duzey, d); karistir(); };
export const yayinKis = () => (duzey.acik && !disarida ? duzey.genel * Math.max(0.05, 1 - soz() * 1.25) : 0); // teyp ve televizyon: konuşma varken kısılır
export const cizirti = (g) => patla({ frekans: 1800 + Math.random() * 2600, sure: 0.3, guc: g * 0.3, q: 0.8 }); // kanal ararken
export const insanKonusuyor = () => duzey.biri || duzey.ben > 0; // mikrofondan gerçek ses
export const sozVar = () => duzey.biri || duzey.ben > 0 || duzey.oyuncu;
export const biriKonusuyor = (v) => { if (v !== duzey.biri) { duzey.biri = v; karistir(); } };
export const benKonusuyorum = (v) => { if (v !== duzey.ben) { duzey.ben = v; karistir(); } };
export const konusmaKanali = () => { sesAc(); return konusma; };

export const baglam = () => { sesAc(); return ses; }, sesUcu = () => { sesAc(); return son; }, // bütün sesler buradan çıkar
  uzakHat = () => uzakK;
export function sesAc() {
  if (ses) return void ((disarida && telefonMu()) || ses.resume());
  ses = new AudioContext();
  son = ses.createGain(); son.connect(ses.destination); cikis = ses.createGain(); cikis.connect(son);
  const oyunSik = ses.createDynamicsCompressor(), konusSik = ses.createDynamicsCompressor();
  ana = ses.createGain(); deniz = ses.createGain(); konusma = ses.createGain();
  su = ses.createGain(); marti = ses.createGain(); motorK = ses.createGain(); ruzgarK = ses.createGain();
  ana.connect(oyunSik).connect(cikis); const disDeniz = ses.createBiquadFilter(), disSu = ses.createBiquadFilter(); disari = [disDeniz, disSu]; for (const f of disari) { f.type = 'lowpass'; f.frequency.value = altta ? 520 : 20000; f.Q.value = 0.2; } // alt kata inince deniz, martı ve rüzgâr gövdenin ardından gelir
  motorK.connect(oyunSik); for (const k of [su, marti]) k.connect(disSu); disSu.connect(oyunSik);
  // kendi makinem ile başkalarınınki ayrı kanalda; tek tek diş sesleri boğuk süzgeçten geçer
  makaraK = ses.createGain(); uzakK = ses.createGain();
  const bogan = ses.createBiquadFilter(); bogan.type = 'lowpass'; bogan.frequency.value = 1900; bogan.Q.value = 0.3;
  disK = bogan; bogan.connect(makaraK); makaraK.connect(ana); uzakK.connect(ana);
  deniz.connect(disDeniz); ruzgarK.connect(disDeniz); disDeniz.connect(cikis);
  // kısık konuşanla bağıran arasındaki farkı azaltır
  konusSik.threshold.value = -26; konusSik.ratio.value = 4; konusSik.attack.value = 0.004; konusSik.release.value = 0.2;
  konusma.connect(konusSik).connect(cikis);
  karistir();
  gurultuTampon = ses.createBuffer(1, ses.sampleRate * 3, ses.sampleRate);
  const d = gurultuTampon.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  surekli('lowpass', 380, 0.027, 0.12, 0.016); // deniz
  ruzgarSes = surekli('bandpass', 320, 0.018, 0.07, 0.012, ruzgarK); // rüzgâr
  lapirti();
  setTimeout(() => (donguler ??= donguYap()), 1500); // ilk sarışta takılma olmasın
}

const r = (a, b) => a + Math.random() * (b - a);

function surekli(tip, frekans, guc, lfoHizi, lfoGuc, kanal = deniz) {
  const k = ses.createBufferSource(), f = ses.createBiquadFilter(), g = ses.createGain();
  k.buffer = gurultuTampon; k.loop = true;
  f.type = tip; f.frequency.value = frekans;
  g.gain.value = guc;
  const lfo = ses.createOscillator(), lg = ses.createGain();
  lfo.frequency.value = lfoHizi; lg.gain.value = lfoGuc;
  lfo.connect(lg).connect(g.gain);
  k.connect(f).connect(g).connect(kanal);
  k.start(); lfo.start();
  return g;
}
// gök gürültüsü: önce çatırtı, sonra yuvarlanan kalın uğultu; uzaktaki geç ve boğuk gelir
export function gokGurle(guc, pan = 0, gecik = 1) {
  if (!ses) return; const t0 = ses.currentTime + gecik, sur = 3.4 + (1 - guc) * 2, p = ses.createStereoPanner(); p.pan.value = pan * 0.6; p.connect(ruzgarK);
  const kat = (tip, f0, f1, g0, bas, son) => { const k = ses.createBufferSource(), s = ses.createBiquadFilter(), g = ses.createGain(); k.buffer = gurultuTampon; k.loop = true; s.type = tip; s.frequency.setValueAtTime(f0, t0 + bas); s.frequency.exponentialRampToValueAtTime(f1, t0 + son); g.gain.setValueAtTime(0.0001, t0 + bas); g.gain.exponentialRampToValueAtTime(g0, t0 + bas + 0.07); g.gain.exponentialRampToValueAtTime(0.0001, t0 + son); k.connect(s); s.connect(g); g.connect(p); k.start(t0 + bas, Math.random() * 2); k.stop(t0 + son + 0.05); k.onended = () => g.disconnect(); };
  if (guc > 0.7) kat('bandpass', 1800, 300, guc * 0.16, 0, 0.5);
  for (const [a, b, c] of [[0, 1.5, 0.5], [0.45, 2.3, 0.4], [1.1, sur, 0.3]]) kat('lowpass', 190, 55, guc * c, a, b);
  setTimeout(() => p.disconnect(), (gecik + sur + 1) * 1000);
}
let ruzgarSes = null, yagmurSes = null;
export const altKatta = (v) => { if (v === altta) return; altta = v; if (ses) for (const f of disari) f.frequency.setTargetAtTime(v ? 520 : 20000, ses.currentTime, v ? 0.12 : 0.3); };
export const tenteCevir = () => patla({ frekans: 2100, son: 1300, sure: 0.05, guc: 0.03, q: 5 }); // makaranın mandalı
let tipAn = 0;
export function yagmur(g, ic, bez) { // ic: kamaranın içinde boğuk; bez: tentenin altında tıpırtı
  if (ses && g > 0.05 && !altta && ses.currentTime > tipAn) { tipAn = ses.currentTime + (0.03 + Math.random() * 0.16) / (0.3 + g); const f = bez ? 260 + Math.random() * 240 : 1100 + Math.random() * 1500; patla({ frekans: f, son: f * 0.6, sure: bez ? 0.05 : 0.025, guc: (bez ? 0.05 : ic ? 0.006 : 0.016) * (0.4 + Math.random()), q: bez ? 2.2 : 4, pan: Math.random() * 1.6 - 0.8, kanal: ruzgarK }); }
  if (!ses || (!yagmurSes && g < 0.02)) return;
  if (!yagmurSes) { yagmurSes = surekli('highpass', 1900, 0, 0.31, 0, ruzgarK); yagmurSes.ince = surekli('bandpass', 620, 0, 0.2, 0, ruzgarK); }
  yagmurSes.gain.setTargetAtTime(g * (ic ? 0.006 : 0.02), ses.currentTime, 0.6); yagmurSes.ince.gain.setTargetAtTime(g * (ic ? 0.05 : 0.022), ses.currentTime, 0.6);
}
export const ruzgarSiddeti = (g) => ruzgarSes?.gain.setTargetAtTime(0.006 + g * 0.07, ses.currentTime, 0.5);

// filtrelenmiş gürültü parçası
function patla({ frekans, son = frekans, sure, guc, tip = 'bandpass', q = 1, pan = 0, gecikme = 0, atak = 0.005, kanal = ana }) {
  if (ses?.state !== 'running' || !(guc > 0.0002)) return; // uykudayken birikip hep birden çalmasın
  const t = ses.currentTime + gecikme;
  const k = ses.createBufferSource(), f = ses.createBiquadFilter(), g = ses.createGain(), p = ses.createStereoPanner();
  k.buffer = gurultuTampon;
  f.type = tip; f.Q.value = q;
  f.frequency.setValueAtTime(frekans, t);
  f.frequency.exponentialRampToValueAtTime(son, t + sure);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(guc, t + atak);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  p.pan.value = pan;
  k.connect(f).connect(g).connect(p).connect(kanal);
  k.start(t, Math.random() * 2, sure + 0.05);
}
function nota(frekans, son, sure, guc, tip = 'sine', gecikme = 0, pan = 0, kanal = ana) {
  if (ses?.state !== 'running' || !(guc > 0.0002)) return;
  const t = ses.currentTime + gecikme;
  const o = ses.createOscillator(), g = ses.createGain(), p = ses.createStereoPanner();
  o.type = tip;
  o.frequency.setValueAtTime(frekans, t);
  o.frequency.exponentialRampToValueAtTime(son, t + sure);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(guc, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  p.pan.value = pan;
  o.connect(g).connect(p).connect(kanal);
  o.start(t); o.stop(t + sure + 0.05);
}

function lapirti() { // tekneye vuran su
  patla({ frekans: r(300, 900), son: r(150, 300), sure: r(0.25, 0.6), guc: r(0.006, 0.025), q: 2, pan: r(-0.7, 0.7), atak: 0.1, kanal: deniz });
  setTimeout(lapirti, r(900, 2800));
}
// martı ötüşü: gırtlaktan gelen pürüzlü ses, gaga açılıp kapandıkça tını değişir. Uzaktaki kısık ve boğuk gelir.
// notalar: [başlangıç sn, süre, ilk, tepe, son frekans, güç]
const OTUS = {
  tek: () => [[0, r(0.35, 0.55), 620, r(980, 1120), 690, 1]],
  uzun: () => { const l = [[0, 0.7, 560, 900, 640, 0.7], [0.85, 0.8, 600, 1080, 680, 1]]; let t = 1.8; for (let i = 0, n = Math.ceil(r(3, 7)); i < n; i++) { const s = 0.3 - i * 0.012; l.push([t, s, 760, 1120 - i * 22, 700, 0.95 - i * 0.08]); t += s + 0.07; } return l; },
  gak: () => Array.from({ length: Math.ceil(r(2, 4)) }, (_, i) => [i * 0.21, 0.13, 430, 520, 400, 0.7]),
  miyav: () => [[0, r(0.9, 1.3), 700, 860, 520, 0.6]],
};
// kedi ve köpek: kısa, uzaklıkla kısılan sesler
export function havla(m = 3, pan = 0) { const g = 0.12 / (1 + (m / 6) ** 1.3), n = Math.random() < 0.5 ? 2 : 3; for (let i = 0; i < n; i++) { const s = i * r(0.24, 0.34); nota(r(330, 380), 150, 0.13, g, 'sawtooth', s, pan); patla({ frekans: 900, son: 420, sure: 0.12, guc: g * 2.2, q: 1.4, pan, gecikme: s }); } }
export function miyavla(m = 2, pan = 0) { const g = 0.035 / (1 + (m / 5) ** 1.3), k = r(0.9, 1.12); nota(520 * k, 830 * k, 0.2, g, 'sawtooth', 0, pan); nota(830 * k, 470 * k, 0.42, g, 'sawtooth', 0.17, pan); nota(1660 * k, 960 * k, 0.4, g * 0.6, 'sine', 0.17, pan); }
export function martiOt(uzaklik, pan, telas) {
  if (ses?.state !== 'running') return;
  const z = Math.random(), tur = telas ? (z < 0.6 ? 'tek' : 'gak') : z < 0.42 ? 'tek' : z < 0.6 ? 'uzun' : z < 0.8 ? 'gak' : 'miyav';
  const boy = r(0.88, 1.14), t0 = ses.currentTime + 0.02, l = OTUS[tur](), son = Math.max(...l.map((n) => n[0] + n[1]));
  const cik = ses.createGain(), sis = ses.createBiquadFilter(), yan = ses.createStereoPanner(), cagri = ses.createGain();
  cik.gain.value = 0.075 / (1 + (uzaklik / 14) ** 1.3); sis.type = 'lowpass'; sis.frequency.value = 900 + 5200 / (1 + uzaklik / 30); yan.pan.value = pan;
  for (const [f, q, g] of [[1150, 3, 1], [2300, 4, 0.75], [3600, 5, 0.3]]) { const b = ses.createBiquadFilter(), k = ses.createGain(); b.type = 'bandpass'; b.frequency.value = f * boy; b.Q.value = q; k.gain.value = g; cagri.connect(b).connect(k).connect(sis); }
  sis.connect(yan).connect(cik).connect(marti);
  const o = ses.createOscillator(), puruz = ses.createOscillator(), pg = ses.createGain(), zarf = ses.createGain(), titre = ses.createGain();
  o.type = 'sawtooth'; puruz.frequency.value = r(38, 62); pg.gain.value = 0.3; titre.gain.value = 0.7; puruz.connect(pg).connect(titre.gain); // pürüz: ses telinin çatlaması
  zarf.gain.setValueAtTime(0, t0); o.frequency.setValueAtTime(l[0][2] * boy, t0);
  for (const [b, s, f0, f1, f2, g] of l) {
    const t = t0 + b;
    o.frequency.setValueAtTime(f0 * boy, t); o.frequency.exponentialRampToValueAtTime(f1 * boy, t + s * 0.3); o.frequency.exponentialRampToValueAtTime(f2 * boy, t + s);
    zarf.gain.setValueAtTime(0, t); zarf.gain.linearRampToValueAtTime(g, t + Math.min(0.05, s * 0.25)); zarf.gain.setValueAtTime(g * 0.9, t + s * 0.55); zarf.gain.linearRampToValueAtTime(0, t + s);
  }
  o.connect(titre).connect(zarf).connect(cagri);
  o.start(t0); puruz.start(t0); o.stop(t0 + son + 0.1); puruz.stop(t0 + son + 0.1);
  o.onended = () => cik.disconnect();
  return tur;
}

export function sicrama(guc, pan = 0) {
  patla({ frekans: 2600, son: 500, sure: 0.35 + guc * 0.5, guc: 0.12 + guc * 0.3, q: 0.6, pan, kanal: su });
  patla({ frekans: 500, son: 90, sure: 0.25 + guc * 0.3, guc: guc * 0.45, tip: 'lowpass', pan, kanal: su });
  for (let i = 0; i < 14 * guc; i++) nota(r(500, 1500), r(900, 2400), 0.05, 0.025, 'sine', r(0.1, 0.7), pan, su); // damlalar
}
// uyuyanın horultusu: boğazdan gelen pürüzlü nefes, ardından yumuşak üfleyiş. m: uzaklık
export function horul(m = 1, pan = 0) {
  const g = Math.max(0, 1 - m / 7) ** 1.6; if (g < 0.03) return;
  for (let i = 0; i < 9; i++) patla({ frekans: r(210, 270), son: r(150, 180), sure: 0.1, guc: g * 0.075 * Math.sin((i + 1) / 10 * Math.PI), q: 2.2, tip: 'bandpass', atak: 0.012, pan, gecikme: i * 0.085 });
  patla({ frekans: 900, son: 420, sure: 0.8, guc: g * 0.018, q: 0.6, atak: 0.2, pan, gecikme: 1.7 });
}
// kurşun ya da kamış ucu suya girer: hafifse tek "bıp", hızlıysa çarpma ve kapanan hava boşluğunun yükselen "gulp"u. v: m/sn, gram: ağırlık, m: uzaklık
export function suGir(v, gram = 100, pan = 0, m = 0) {
  const k = Math.cbrt(Math.max(3, gram) / 100), g = Math.min(1, v * k / 13) / (1 + m * 0.03), f = r(300, 370) / k;
  nota(f, f * r(1.6, 2), 0.06 + 0.05 * k, 0.03 + g * 0.2, 'sine', 0.012 + g * 0.05, pan, su);
  if (g > 0.06) patla({ frekans: 1500 / k, son: 380, sure: 0.09 + g * 0.22, guc: g * 0.26, q: 0.5, atak: 0.003, pan, kanal: su });
  if (g > 0.22) { patla({ frekans: 420, son: 90, sure: 0.12 + g * 0.2, guc: g * 0.34, tip: 'lowpass', atak: 0.004, pan, kanal: su }); nota(f * 0.7, f * 1.25, 0.09, g * 0.09, 'sine', 0.1 + g * 0.05, pan, su); }
  for (let i = 0; i < 5 * g; i++) nota(r(700, 1300), r(1200, 2000), 0.04, 0.012, 'sine', r(0.16, 0.5), pan, su);
}
// suya batık kamış ucu gezerken suyun yarılması
export const suYar = (g, pan = 0) => patla({ frekans: 380 + g * 500, son: 260, sure: 0.3, guc: 0.012 + g * 0.06, tip: 'lowpass', q: 0.8, atak: 0.09, pan, kanal: su });
export const suDamla = (n, pan = 0) => { for (let i = 0; i < n; i++) nota(r(700, 1200), r(1100, 1900), 0.04, 0.014, 'sine', r(0.05, 0.2) + i * r(0.09, 0.2), pan, su); };
// çarpılan yüzey konuşur: güverte tok, masa tiz ve kuru, kamara boğuk, direk çınlar, bez pat eder. g: 0–1 vuruş, kamis: vuran karbon çubuk mu
export function darbe(mal, g, pan = 0, kamis = false) {
  const f = r(0.94, 1.07), s = 0.25 + 0.75 * g;
  if (mal === 'metal') { for (const [k, a, t] of [[1180, 0.06, 0.32], [2760, 0.03, 0.2], [4230, 0.014, 0.12]]) nota(k * f, k * f * 0.995, t * s, a * g, 'sine', 0, pan); patla({ frekans: 3600, son: 2200, sure: 0.015, guc: 0.12 * g, q: 2, atak: 0.001, pan }); }
  else if (mal === 'bez') patla({ frekans: 520 * f, son: 190, sure: 0.13, guc: 0.28 * g, tip: 'lowpass', atak: 0.008, pan });
  else {
    const [a, b, t, c] = mal === 'masa' ? [330, 235, 0.07, 1700] : mal === 'panel' ? [135, 72, 0.13, 520] : mal === 'kenar' ? [235, 150, 0.08, 1150] : [165, 88, 0.12, 820];
    nota(a * f, b * f, t * (0.7 + 0.5 * g), 0.34 * g, 'triangle', 0, pan);
    patla({ frekans: c * f, son: c * 0.4, sure: 0.03 + g * 0.03, guc: 0.3 * g, q: 1.1, atak: 0.001, pan });
    if (!kamis && mal !== 'panel') patla({ frekans: 2600 * f, son: 1500, sure: 0.012, guc: 0.13 * g, q: 1.6, atak: 0.001, pan }); // kurşunun sert tıkı
  }
  if (kamis) { patla({ frekans: 1900 * f, son: 950, sure: 0.022, guc: 0.03 + 0.12 * g, q: 3.5, atak: 0.001, pan }); nota(540 * f, 390, 0.045, 0.015 + 0.04 * g, 'sine', 0, pan); }
}
export const savurma = (guc, tiz = 1) => { // tiz: ince kısa çubuk tiz, kalın uzun çubuk pes vızlar
  patla({ frekans: 500 * tiz, son: 2600 * tiz, sure: 0.35 / Math.sqrt(tiz), guc: 0.2 + guc * 0.3, q: 3, atak: 0.12 });
  patla({ frekans: 5000, son: 3000, sure: 0.6 + guc * 0.8, guc: 0.06, q: 5, gecikme: 0.1 }); // misina akışı
};
// tek diş: menüde ve dipte sürtünen takımda
export const tik = (k = 1) => {
  patla({ frekans: r(1150, 1400), sure: 0.03, guc: 0.055 * k, q: 3, atak: 0.004, kanal: disK });
  nota(r(300, 330), 210, 0.025, 0.01 * k, 'sine', 0, 0, disK);
};
// ---------- makine: her oyuncunun makinesi teknede yeri olan bir ses kaynağıdır ----------
// İki kesintisiz katman: sarma (dişli ve rulmanın ince hışırtısı) ve kalama (balık diskleri kaydırınca cırlayan mandal).
// Döngüler bir kez hesaplanır; hız yalnız çalma hızını ve düzeyi değiştirir.
let donguler = null;
function donguYap() {
  const H = ses.sampleRate, n = H * 2;
  // dairesel süzgeç: iki tur atılır, döngünün eki duyulmaz
  const suz = (d, f, q) => { const c = new Float32Array(n), w = 2 * Math.PI * f / H, a = Math.sin(w) / (2 * q), k = 1 / (1 + a); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < n * 2; i++) { const x = d[i % n], y = k * (a * (x - x2) + 2 * Math.cos(w) * y1 - (1 - a) * y2); x2 = x1; x1 = x; y2 = y1; y1 = y; c[i % n] = y; } return c; };
  const esitle = (d) => { let t = 0; for (const x of d) t += x * x; const k = 1 / Math.sqrt(t / n); const b = ses.createBuffer(1, n, H), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = d[i] * k; return b; };
  const g = new Float32Array(n).map(() => Math.random() * 2 - 1), a1 = suz(g, 1150, 0.8), a2 = suz(g, 2700, 1.1), sar = new Float32Array(n), TAU = Math.PI * 2;
  for (let i = 0; i < n; i++) { const t = i / H; sar[i] = (a1[i] + a2[i] * 0.28) * (1 + 0.28 * Math.sin(TAU * 31 * t) + 0.12 * Math.sin(TAU * 62 * t + 1)) + 0.012 * Math.sin(TAU * 410 * t); }
  // mandal: saniyede 74 kısa diş; aralık ve sertlik biraz oynar, makara turuyla hafif dalgalanır
  const vur = new Float32Array(n), D = 148;
  for (let j = 0; j < D; j++) { const b = Math.floor((j + r(-0.07, 0.07) + 1) / D * n), s = r(0.75, 1.15) * (1 + 0.18 * Math.sin(TAU * j / 37)); for (let i = 0; i < H * 0.007; i++) vur[(b + i) % n] += (Math.random() * 2 - 1) * s * Math.exp(-i / (H * 0.0016)); }
  const k1 = suz(vur, 2500, 1.6), k2 = suz(vur, 4300, 2.2), k3 = suz(vur, 1150, 1.2), kal = new Float32Array(n);
  for (let i = 0; i < n; i++) kal[i] = k1[i] + k2[i] * 0.3 + k3[i] * 0.6;
  let kt = 0; for (const x of kal) kt += x * x; kt = Math.sqrt(kt / n);
  for (let i = 0; i < n; i++) kal[i] = Math.tanh(kal[i] / kt * 0.75) + a1[i] * 0.35; // dişlerin sivriliği törpülenir: takırtı değil, cırıltı
  return { sar: esitle(sar), kal: esitle(kal) };
}
// ver({ sar, kos: m/s, guc: 0..1, m: metre, pan, arka: 0..1, perde: arada kamara duvarı }) her karede çağrılır; çağrılmazsa ses kendiliğinden susar
export function makineSesi(uzakta) {
  let d = null, sus = 0, tur = 0, tOnce = 0;
  const kur = () => {
    donguler ??= donguYap();
    const kat = (b) => { const k = ses.createBufferSource(), g = ses.createGain(); k.buffer = b; k.loop = true; g.gain.value = 0; k.connect(g); k.start(0, Math.random() * 2); return { k, g }; };
    const s = kat(donguler.sar), l = kat(donguler.kal), f = ses.createBiquadFilter(), p = ses.createStereoPanner();
    f.type = 'lowpass'; f.frequency.value = 6000; s.g.connect(f); l.g.connect(f); f.connect(p).connect(uzakta ? uzakK : makaraK);
    d = { s, l, f, p };
  };
  const sil = () => { if (!d) return; d.s.k.stop(); d.l.k.stop(); d.p.disconnect(); d = null; };
  const duzeyle = (a, v, t, hiz) => { a.cancelScheduledValues(t); a.setTargetAtTime(v, t, hiz); a.setTargetAtTime(0, t + 0.3, 0.08); };
  return {
    sil,
    ver({ sar = 0, kos = 0, guc = 0, m = 0.6, pan = 0, arka = 0, perde = false, dis = 1, ton = 1 }) {
      if (ses?.state !== 'running') return;
      const t = ses.currentTime;
      if (sar <= 0 && kos <= 0) { if (d && t - sus > 1.5) sil(); if (!d) return; } else { sus = t; if (!d) kur(); }
      // kol her turda bir kez aşağı itilir: ses o itişte kabarır, dönüşte söner
      tur = sar > 0 ? (tur + Math.min(0.1, Math.max(0, t - tOnce)) * Math.min(2.6, 0.9 + sar * 0.75)) % 1 : 0; tOnce = t;
      const itis = Math.sin(Math.PI * Math.min(1, tur / 0.62)) ** 1.4;
      const sg = sar > 0 ? 0.0052 * (0.1 + 0.9 * itis) * Math.min(1.25, 0.55 + sar * 0.4) / (1 + (m / 1.6) ** 1.6) : 0;
      const kg = kos > 0 ? (uzakta ? 0.011 : 0.014) * Math.min(1, 0.45 + kos * 0.4) * (0.6 + 0.4 * Math.min(1, guc)) / (1 + (m / 3.5) ** 1.5) : 0;
      duzeyle(d.s.g.gain, sg, t, sg ? 0.035 : 0.11); duzeyle(d.l.g.gain, kg, t, kg ? 0.03 : 0.07);
      if (sar > 0) d.s.k.playbackRate.setTargetAtTime(Math.min(1.35, 0.75 + sar * 0.25) * (0.94 + 0.1 * itis) * ton, t, 0.05);
      d.l.k.playbackRate.setTargetAtTime((kos > 0 ? Math.min(1.6, 0.62 + kos * 0.36) : 0.5) * dis, t, kos > 0 ? 0.06 : 0.12); // durunca devir düşerek susar
      d.f.frequency.setTargetAtTime(perde ? 900 : 7500 / (1 + m / 7) * (1 - 0.35 * arka), t, 0.08); d.p.pan.setTargetAtTime(Math.max(-0.85, Math.min(0.85, pan)), t, 0.06);
    },
  };
}
// başkasının oltası: savurma, suya düşen takım, çırpınan balık, güverteye inen balık. Uzaklığa göre kısılır.
export function uzakOlay(tur, m, pan) {
  const k = 1 / (1 + (m / 7) ** 1.4), o = { pan: Math.max(-0.85, Math.min(0.85, pan)), kanal: uzakK };
  if (tur === 'savur') { patla({ frekans: 480, son: 2300, sure: 0.32, guc: 0.13 * k, q: 3, atak: 0.12, ...o }); patla({ frekans: 4600, son: 3000, sure: 0.8, guc: 0.02 * k, q: 4, gecikme: 0.12, ...o }); }
  else if (tur === 'su') { patla({ frekans: 2200, son: 500, sure: 0.4, guc: 0.16 * k, q: 0.6, ...o }); patla({ frekans: 480, son: 90, sure: 0.3, guc: 0.12 * k, tip: 'lowpass', ...o }); }
  else if (tur === 'balik') { patla({ frekans: r(900, 1300), son: 260, sure: 0.4, guc: 0.13 * k, q: 0.5, atak: 0.03, ...o }); patla({ frekans: 420, son: 110, sure: 0.3, guc: 0.12 * k, tip: 'lowpass', atak: 0.02, ...o }); }
  else if (tur === 'guverte') { let t = 0; for (let i = 0; i < 4; i++) { saplak(0.5 * k * r(0.5, 1), 0.3, o.pan, uzakK, t); t += r(0.13, 0.26); } }
  else if (tur === 'adim') patla({ frekans: r(170, 230), son: 90, sure: 0.09, guc: 0.3 / (1 + (m / 2.5) ** 1.6), tip: 'lowpass', atak: 0.012, ...o });
}
// ayarlarda deneme sesi
const sirala = (n, ara, f) => { for (let i = 0; i < n; i++) setTimeout(f, i * ara); };
const denemeSesi = (uzakta, m, pan) => { sesAc(); const s = makineSesi(uzakta); sirala(20, 60, () => s.ver({ sar: 1, m, pan })); setTimeout(() => sirala(24, 60, () => s.ver({ kos: 0.8 + Math.random(), guc: 0.8, m, pan })), 1500); setTimeout(s.sil, 3700); };
export const makara = () => denemeSesi(false, 0.6, 0.1);
export const uzakDeneme = () => denemeSesi(true, 2.5, 0.5);
// balığın kafa vuruşu: kamıştan ele gelen tok "güm"
export const kafa = (g) => nota(92 + g * 14, 44, 0.1 + g * 0.06, 0.05 + g * 0.2, 'sine'); // kamıştan ele gelen boğuk vuruş; su sesi değildir
// su yüzünde çırpınan balık: kuyruğun suyu itişi. Küçükte incecik bir şıpırtı, iride derin ve ağır bir çalkantı; tokat sesi yok
export function cirpinti(guc, pan = 0, iri = 0.3) {
  const k = 1 - 0.55 * Math.min(1, iri);
  patla({ frekans: 760 * k * r(0.85, 1.15), son: 230 * k, sure: 0.16 + iri * 0.3, guc: 0.015 + guc * 0.13, tip: 'lowpass', q: 0.6, atak: 0.035 + iri * 0.03, pan, kanal: su });
  if (iri > 0.35) patla({ frekans: 260 * k, son: 90, sure: 0.25 + iri * 0.25, guc: guc * 0.2, tip: 'lowpass', atak: 0.05, pan, kanal: su });
  for (let i = 0; i < 1 + guc * 4; i++) nota(r(600, 1000), r(900, 1500), r(0.03, 0.05), 0.007 * (0.4 + guc), 'sine', r(0.12, 0.5), pan, su);
}
// ıslak balık gövdesi güverteye vurur: kuyruk şaplağı ve altında tahtanın tok karşılığı; g: vuruşun gücü (balığın irisi daha tok)
export function saplak(g = 0.5, iri = 0.3, pan = 0, kanal = ana, gecikme = 0) {
  const f = r(0.88, 1.14), k = 1 - 0.45 * Math.min(1, iri);
  patla({ frekans: 1500 * k * f, son: 480 * k, sure: 0.045 + iri * 0.02, guc: 0.1 + g * 0.24, q: 0.55, atak: 0.001, pan, kanal, gecikme });
  patla({ frekans: 330 * k * f, son: 95, sure: 0.07 + iri * 0.07, guc: 0.08 + g * (0.18 + iri * 0.3), tip: 'lowpass', atak: 0.002, pan, kanal, gecikme });
  patla({ frekans: 3000 * f, son: 1500, sure: 0.05, guc: 0.012 + g * 0.03, q: 0.8, atak: 0.01, pan, kanal, gecikme: gecikme + 0.02 });
}
// tel kapağı: açılırken tek "klik", kapanırken daha tok çift "klak"
export const tel = (acik) => {
  patla({ frekans: acik ? 2400 : 1500, sure: 0.035, guc: 0.45, q: 6, atak: 0.001 });
  nota(acik ? 1250 : 700, acik ? 900 : 420, 0.04, 0.12, 'square');
  if (!acik) patla({ frekans: 900, sure: 0.04, guc: 0.3, q: 5, atak: 0.001, gecikme: 0.05 });
};
// plastik sandalye: güvertede sürtünme, oturunca gıcırtı
export const sandalye = (g) => {
  patla({ frekans: r(520, 760), son: r(260, 380), sure: 0.09 + g * 0.12, guc: 0.1 + g * 0.22, q: 3, atak: 0.012 });
  if (g > 0.3) nota(r(240, 300), r(150, 180), 0.09, 0.05 * g, 'triangle');
};
// ırgat: zincir baklası dişliden atlarken çıkan tok metal; sarılırken biraz daha ağır
export const irgat = (g, cek) => { patla({ frekans: r(1500, 2300), son: r(700, 1000), sure: 0.05, guc: 0.13 * g, q: 5, atak: 0.002 }); nota(r(150, 185) * (cek ? 0.85 : 1), 95, 0.07, 0.07 * g, 'triangle'); };
// serbest inişte makaradan akan misinanın hışırtısı
export const akis = () => patla({ frekans: r(5200, 6500), sure: 0.09, guc: 0.025, q: 3, atak: 0.03 });
// kurşun dibe: su altından gelen "tık"; kayada sert, eriştede boğuk
export const dip = (tur, k = 1) => {
  nota(tur === 'kaya' ? 430 : tur === 'ot' ? 160 : 240, 110, 0.07, (tur === 'ot' ? 0.07 : 0.1) * k, 'sine');
  patla({ frekans: tur === 'kaya' ? 2200 : tur === 'ot' ? 350 : 900, sure: 0.03, guc: (tur === 'kaya' ? 0.14 : 0.09) * k, q: 3, atak: 0.004 });
};
export const guverte = () => { nota(150, 55, 0.16, 0.4, 'triangle'); patla({ frekans: 700, son: 200, sure: 0.12, guc: 0.3, q: 2 }); };
// kalama düğmesi: tek diş, sertleştikçe tizleşir
export const disli = (k) => patla({ frekans: 1400 + k * 2600, sure: 0.02, guc: 0.3, q: 12, atak: 0.001 });
export function catirti(g = 1, metal = false) { for (let i = 0; i < 2 + Math.floor(g * 3); i++) { const s = i * r(0.03, 0.07); patla({ frekans: metal ? r(2200, 3400) : r(900, 1700), son: metal ? 1500 : 300, sure: r(0.02, 0.05), guc: 0.32 * g, q: metal ? 9 : 2.5, atak: 0.001, gecikme: s }); } nota(metal ? 420 : 170, metal ? 300 : 80, 0.12, 0.12 * g, 'triangle'); } // kamış lifi ya da dişli atar
export function tutuk() { for (let i = 0; i < 4; i++) patla({ frekans: r(1200, 1900), sure: 0.03, guc: 0.28, q: 10, atak: 0.001, gecikme: i * 0.06 }); nota(r(150, 190), r(90, 120), 0.3, 0.06, 'sawtooth'); } // kuru dişli
// eski makinenin kolu her turda incecik öter
export const kolGicir = () => { const f = r(880, 1020); nota(f, f * 1.18, 0.09, 0.006, 'triangle'); };
export const gicirti = () => nota(r(90, 140), r(160, 220), 0.25, 0.035, 'sawtooth');
export const kopma = () => { nota(900, 90, 0.25, 0.25, 'sawtooth'); patla({ frekans: 3000, son: 300, sure: 0.3, guc: 0.3 }); };
export const uyari = () => { nota(120, 60, 0.18, 0.3); patla({ frekans: 900, son: 300, sure: 0.2, guc: 0.2 }); };
export const basari = () => [523, 659, 784, 1047].forEach((f, i) => nota(f, f, 0.5, 0.07, 'triangle', i * 0.13));

// tasmalama: kamış ıslığı + gerilen misinanın "tınn" sesi
export const tasma = (guc) => {
  patla({ frekans: 400, son: 3200, sure: 0.18, guc: 0.25 + guc * 0.2, q: 3, atak: 0.05 });
  nota(520, 210, 0.45, 0.14 * guc, 'triangle', 0.1);
  nota(1040, 700, 0.3, 0.05 * guc, 'sine', 0.1);
};
export const vinlama = (g) => nota(180 + g * 420, 170 + g * 430, 0.14, 0.012 + g * 0.02, 'triangle'); // gergin misina
// satış: çekmece ve bozuk para
export const para = () => { patla({ frekans: 900, son: 300, sure: 0.09, guc: 0.12 }); [1568, 2093, 2637].forEach((f, i) => nota(f, f * 0.995, 0.28, 0.05, 'triangle', 0.09 + i * 0.07)); };
export const cizz = (g) => patla({ frekans: 3600 + Math.random() * 3800, sure: 0.07 + Math.random() * 0.12, guc: 0.002 + g * 0.03, q: 0.9, atak: 0.012 }); // mangalda yağ cızırtısı
export const atesCit = (g) => { patla({ frekans: r(1400, 3800), son: r(500, 900), sure: r(0.008, 0.03), guc: 0.09 * g, q: 1.6, atak: 0.001 }); if (g >= 1) patla({ frekans: 700, son: 1900, sure: 0.35, guc: 0.08, q: 0.8, atak: 0.12 }); }; // odun çıtırtısı; g 1: çıra tutuşur
export const ufleSes = (g) => patla({ frekans: 420, son: 900, sure: 0.2, guc: 0.07 * g, tip: 'lowpass', atak: 0.07 });
export const midem = () => { nota(95, 60, 0.35, 0.09, 'sine'); nota(70, 120, 0.3, 0.07, 'sine', 0.3); };
export const secim = () => nota(880, 660, 0.05, 0.03, 'square');
export const deklansor = () => { nota(2600, 1500, 0.03, 0.04, 'square'); setTimeout(() => nota(1500, 900, 0.04, 0.035, 'square'), 70); };

// omuz omza çarpma: kumaş hışırtısı ve boğuk gövde
export const omuz = (g) => { nota(120 - g * 30, 62, 0.09 + g * 0.05, 0.05 + g * 0.16, 'sine'); patla({ frekans: 900, son: 320, sure: 0.09 + g * 0.06, guc: 0.05 + g * 0.16, tip: 'lowpass' }); if (g > 0.5) patla({ frekans: 170, son: 90, sure: 0.12, guc: 0.12 + g * 0.2, tip: 'lowpass', gecikme: 0.12 }); };

// teknenin bir şeye çarpması: tok gövde sesi ve su
export const carpma = (guc) => {
  nota(90, 45, 0.5, 0.2 + guc * 0.25, 'triangle');
  patla({ frekans: 300, son: 90, sure: 0.35, guc: 0.3 + guc * 0.4, tip: 'lowpass' });
};

// kontak: marş dinamosu, sonra ilk patlamalar
export function mars(guc = 1) {
  patla({ frekans: 2600, son: 1800, sure: 0.03, guc: 0.12 * guc, q: 4 });
  for (let i = 0; i < 7; i++) { const g = 0.12 + i * 0.13; patla({ frekans: 420 + i * 25, son: 260, sure: 0.1, guc: 0.16 * guc, q: 2.2, gecikme: g }); nota(150 + i * 7, 118, 0.11, 0.05 * guc, 'sawtooth', g); }
  for (let i = 0; i < 5; i++) patla({ frekans: 170, son: 70, sure: 0.12, guc: (0.5 - i * 0.07) * guc, tip: 'lowpass', gecikme: 1.05 + i * 0.13 });
}
export function motorSus() { patla({ frekans: 160, son: 60, sure: 0.3, guc: 0.3, tip: 'lowpass' }); }

// tekne motoru: 0 kapalı, büyüdükçe devir yükselir
let motorSes = null;
export function motor(guc) {
  if (!ses || (!motorSes && !guc)) return;
  if (!motorSes) {
    const kaynak = ses.createOscillator(), suzgec = ses.createBiquadFilter(), kazanc = ses.createGain();
    kaynak.type = 'sawtooth'; suzgec.type = 'lowpass'; suzgec.frequency.value = 260; kazanc.gain.value = 0;
    const alt = ses.createOscillator(), altK = ses.createGain(); alt.type = 'triangle'; altK.gain.value = 0.9; alt.connect(altK).connect(suzgec); alt.start(); // dizelin tok altı
    kaynak.connect(suzgec).connect(kazanc).connect(motorK);
    kaynak.start();
    motorSes = { kaynak, kazanc, alt, suzgec };
  }
  motorSes.kaynak.frequency.setTargetAtTime(38 + guc * 45, ses.currentTime, 0.2); motorSes.alt.frequency.setTargetAtTime(19 + guc * 22.5, ses.currentTime, 0.2); motorSes.suzgec.frequency.setTargetAtTime(200 + guc * 190, ses.currentTime, 0.25);
  motorSes.kazanc.gain.setTargetAtTime(guc ? 0.04 + guc * 0.07 : 0, ses.currentTime, 0.12);
}

// geçen teknenin kornası ve pancar motorunun pat patı
export function korna(m, pan = 0, tip = 'taka') { sesAc(); return ses?.state === 'running' ? dudukCal(ses, uzakK, tip, Math.max(0, m), pan) : 0; }
let sirenS = null; export function siren(m, yan = 0) { if (m == null) { sirenS?.dur(); sirenS = null; return; } sesAc(); if (ses?.state !== 'running') return; (sirenS ??= sirenKur(ses, uzakK)).ayar(m, yan); } // m yoksa susar
export function pancar(m, pan = 0, tok = 1) { m = Math.max(0, m); const k = 0.55 / (1 + (m / 16) ** 1.5); patla({ frekans: 190 / tok, son: 85, sure: 0.075, guc: k, q: 1.4, atak: 0.004, pan, kanal: uzakK }); patla({ frekans: 900, son: 400, sure: 0.035, guc: k * 0.16, q: 1, pan, kanal: uzakK }); }
