// Hareketle oynama. ayar.jiro: 'kol' kolun kendi jiroskopu · 'tel' kol yok, elde tutulan telefon kamış olur ·
// 'takili' telefon kola tutucuyla bağlı, jiroskopu olmayan kola hareketini ödünç verir · 'yok' hareket kapalı.
// Kol bağlıyken telefonun hareketi yalnız 'takili' seçilmişse kullanılır.
import { kol } from './dualsense.js';
import { ayar, sakla, ivmeEgim, ivmeYatis } from './ayar.js';

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const android = /Android/.test(navigator.userAgent), RAD = Math.PI / 180;
if (!['kol', 'tel', 'takili', 'yok'].includes(ayar.jiro)) { ayar.jiro = 'kol'; delete ayar.telJiro; delete ayar.telAci; sakla(); } // eski aç/kapat ayarı kolun yerine telefonu kullanıyordu
let dinler = false, sonAn = 0, izin = '', hata = [0, 0], onceG = null, son = null, durgun = 0;
let surum = { chrome: 0, android: 0 };
navigator.userAgentData?.getHighEntropyValues?.(['platformVersion', 'fullVersionList']).then((h) => {
  surum = { chrome: parseInt((h.fullVersionList ?? []).find((b) => /Chromium/.test(b.brand))?.version ?? 0, 10), android: android ? parseInt(h.platformVersion, 10) || 0 : 0 };
}).catch(() => {});

const kirp = (x, a, b) => Math.max(a, Math.min(b, x)), sar = (d) => ((d + 540) % 360) - 180;
// Telefonun ekseni → ekranın sağı, yukarısı, dışı. Yan tutuş hangi yöne olursa olsun doğru çıkar
function ekrana([x, y, z]) { const a = (screen.orientation?.angle ?? window.orientation ?? 0) * RAD, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, z]; }
// ekran ekseni → kolun ekseni; telefon kola eğik takılı olduğu için aradaki açı kadar çevrilir
function kola([r, u, d], aci) { const c = Math.cos(aci * RAD), s = Math.sin(aci * RAD), y = d, z = -u; return [r, y * c - z * s, z * c + y * s]; }

// elde tutulan telefon: dik = ekranın yatıklığı (0 masada, 90 dik), yan = direksiyon gibi sağa yatış
const E = { dik: null, yan: 0, sap: [0, 0, 0], donus: 0, dikey: 0, arti: 0, eksi: 0, hiz: 0, jirosuz: false, orta: false };
let olcum = null; // kalibrasyon sürerken toplananlar
function eldeOku(W, eg, dt) {
  const n = Math.hypot(...eg) || 1, sakin = n > 0.85 && n < 1.15;
  const dikI = Math.atan2(eg[1], eg[2]) / RAD, yanI = Math.asin(kirp(-eg[0] / n, -1, 1)) / RAD;
  if (E.dik == null) { E.dik = dikI; E.yan = yanI; }
  const f = W.map((w, i) => w - E.sap[i]);
  if (Math.hypot(...f) < 3) f.forEach((v, i) => { E.sap[i] += v * Math.min(1, dt * 0.5); }); // dururken kayma ölçülür
  const k = sakin ? 1 - Math.exp(-dt * (E.jirosuz ? 12 : 2.5)) : 0, onceDik = E.dik;
  E.dik += f[0] * dt; E.dik += sar(dikI - E.dik) * k;
  E.yan += (yanI - E.yan) * (sakin ? 1 - Math.exp(-dt * 10) : 0);
  const hiz = E.jirosuz ? (E.dik - onceDik) / dt : f[0], don = (f[0] * eg[0] + f[1] * eg[1] + f[2] * eg[2]) / n; // düşey eksen çevresinde: nasıl tutulursa tutulsun sağa sola dönüş
  if (Math.abs(don) > 2) E.donus += (don - Math.sign(don) * 2) * dt * RAD;
  if (Math.abs(hiz) > 2) E.dikey += (hiz - Math.sign(hiz) * 2) * dt * RAD;
  E.arti = Math.max(E.arti, hiz); E.eksi = Math.min(E.eksi, hiz); E.hiz = hiz;
}

function olay(e) {
  const g = e.accelerationIncludingGravity, w = e.rotationRate; if (g?.x == null) return;
  E.jirosuz = w?.alpha == null; if (E.jirosuz && ayar.jiro !== 'tel') return;
  const an = performance.now(), yon = ios ? -1 : 1, G = [g.x * yon / 9.81, g.y * yon / 9.81, g.z * yon / 9.81], dt = onceG ? kirp((an - onceG.an) / 1000, 0.001, 0.05) : 0.016;
  // tarayıcılar alpha, beta, gamma sırasında anlaşamıyor: yerçekiminin dönüşüne hangisi uyuyorsa o alınır
  const A = E.jirosuz ? [[0, 0, 0], [0, 0, 0]] : [[w.alpha, w.beta, w.gamma], [w.beta, w.gamma, w.alpha]];
  if (onceG && an - onceG.an < 100 && an > onceG.an) {
    const n = Math.hypot(...G), d = (an - onceG.an) / 1000;
    if (n > 0.85 && n < 1.15) A.forEach(([p, q, r], i) => {
      const [a, b, c] = onceG.G, P = [(b * r - c * q) * RAD, (c * p - a * r) * RAD, (a * q - b * p) * RAD]; // dg/dt = g × ω
      hata[i] = hata[i] * 0.995 + G.reduce((t, v, k) => t + ((v - onceG.G[k]) / d - P[k]) ** 2, 0);
    });
  }
  onceG = { an, G };
  const W = hata[0] < hata[1] * 0.8 ? A[0] : A[1], eg = ekrana(G), We = ekrana(W);
  if (olcum) olcum.push([...We, ...eg]);
  eldeOku(We, eg, dt);
  if (Math.hypot(...W) > 12) durgun = an;
  // duruş: ilk durgun anda telefonun düz hali bulunur; her atıştan sonra yeniden
  const el = ayar.jiro === 'tel';
  if ((el ? ayar.telDuz == null || E.orta : ayar.telAci == null) && an - durgun > 600) ortala(eg);
  const aci = ayar.telAci ?? 0, d = kola(We, aci), i = kola(eg, aci);
  son = { gx: d[0], gy: d[1], gz: d[2], ax: i[0], ay: i[1], az: i[2], eg }; sonAn = an;
  if (telKol.acik) { kol._tepe.arti = Math.max(kol._tepe.arti, son.gx); kol._tepe.eksi = Math.min(kol._tepe.eksi, son.gx); }
}
function ortala(eg = son?.eg) {
  if (!eg) return false; E.orta = false; E.donus = E.dikey = E.arti = E.eksi = 0;
  if (ayar.jiro === 'tel') { ayar.telDuz = Math.round(E.dik); ayar.telYan = Math.round(E.yan); }
  else ayar.telAci = Math.round(Math.atan2(eg[1], eg[2]) / RAD - (ayar.sifirEgim ?? 0));
  sakla(); return true;
}
const dinle = (v) => { if (v === dinler) return; dinler = v; onceG = null; E.dik = null; (v ? addEventListener : removeEventListener)('devicemotion', olay); if (!v) son = null; };
const izinli = async () => {
  if (typeof window.DeviceMotionEvent?.requestPermission !== 'function') return true;
  try { izin = await DeviceMotionEvent.requestPermission(); } catch { izin = 'dokun'; }
  return izin === 'granted';
};
const taze = () => !!son && performance.now() - sonAn < 1000, bekle = (ms) => new Promise((t) => setTimeout(t, ms));

export const telKol = {
  ios, android,
  get var() { return 'DeviceMotionEvent' in window && navigator.maxTouchPoints > 0; },
  get secim() { return ayar.jiro; },
  // telefon kola takılı, hareketi kola veriliyor
  get acik() { return ayar.jiro === 'takili' && !!kol.duz && taze() && ayar.telAci != null; },
  // kol yok, telefonun kendisi kamış
  get elde() { return ayar.jiro === 'tel' && !kol.bagli && taze() && ayar.telDuz != null; },
  get egim() { return son; },
  // son okumadan beri: donus ve dikey radyan, egim ve yatis derece, yukari ve asagi derece/sn
  oku() {
    const k = ayar.telTasma ?? 1, s = { donus: E.donus, dikey: E.dikey, egim: sar(E.dik - ayar.telDuz), yatis: E.yan - (ayar.telYan ?? 0), yukari: Math.max(0, E.arti) * k, asagi: Math.max(0, -E.eksi) * k };
    E.donus = E.dikey = 0; E.arti = E.eksi = E.hiz; return s;
  },
  // oyun masasında (dart gibi) telefonla nişan: görüş ayarından bağımsız, kendi düğmesiyle açılır
  get nisan() { return (!!ayar.telNisan || ayar.jiro === 'tel') && !kol.bagli && taze() && !E.jirosuz; },
  nisanAc(v) { if (ayar.jiro === 'tel' || ayar.jiro === 'takili') return; dinle(!!v && !!ayar.telNisan); E.donus = E.dikey = E.arti = E.eksi = 0; },
  async nisanSec() {
    if (telKol.nisan) { ayar.telNisan = 0; if (ayar.jiro !== 'tel') dinle(false); sakla(); return ayar.jiro === 'tel' ? 'acik' : 'kapali'; }
    if (!(await izinli())) return 'yok'; ayar.telNisan = 1; sakla(); dinle(true); await bekle(400); return telKol.nisan ? 'acik' : 'yok';
  },
  nisanOku() { const s = { donus: E.donus, dikey: E.dikey, savur: Math.max(E.arti, -E.eksi) }; E.donus = E.dikey = 0; E.arti = E.eksi = E.hiz; return s; },
  atildi() { E.orta = true; durgun = performance.now(); },
  ortala: () => ortala(),
  // iki saniye kıpırdatmadan tutulur: duruş ve jiroskop kayması ölçülür. Sonuç: 'tamam', 'kipir', 'yok'
  async kalibre() {
    const kolMu = kol.bagli && !kol.yalin && !telKol.acik, orn = [];
    if (!kolMu) { if (!dinler) return 'yok'; olcum = []; await bekle(1500); const o = olcum; olcum = null; orn.push(...o); }
    else for (let i = 0, z = 0; i < 90; i++) { const v = kol.veri; if (v && v.zaman !== z) { z = v.zaman; orn.push([v.gx, v.gy, v.gz, v.ax, v.ay, v.az]); } await bekle(16); }
    if (orn.length < 10) return 'yok';
    const ort = [0, 1, 2, 3, 4, 5].map((i) => orn.reduce((t, o) => t + o[i], 0) / orn.length);
    if (orn.some((o) => Math.hypot(o[0] - ort[0], o[1] - ort[1], o[2] - ort[2]) > 15)) return 'kipir';
    if (kolMu) { const v = { ax: ort[3], ay: ort[4], az: ort[5] }; ayar.sifirEgim = Math.round(ivmeEgim(v)); ayar.sifirYatis = Math.round(ivmeYatis(v)); sakla(); return 'tamam'; }
    E.sap = ort.slice(0, 3).map((x) => (Math.abs(x) < 8 ? x : 0)); E.dik = Math.atan2(ort[4], ort[5]) / RAD; E.yan = Math.asin(kirp(-ort[3] / (Math.hypot(...ort.slice(3)) || 1), -1, 1)) / RAD;
    return ortala([ort[3], ort[4], ort[5]]) ? 'tamam' : 'yok';
  },
  // ayarlar penceresindeki canlı gösterge
  canli() {
    const v = kol.bagli ? kol.veri : null;
    if (v && !kol.yalin) return { egim: (ivmeEgim(v) - ayar.sifirEgim) * ayar.yonEgim, yatis: (ivmeYatis(v) - ayar.sifirYatis) * ayar.yonYatis, hiz: v.gx * ayar.gxIsaret * ayar.yonEgim };
    return telKol.elde ? { egim: sar(E.dik - ayar.telDuz), yatis: E.yan - (ayar.telYan ?? 0), hiz: E.hiz * (ayar.telTasma ?? 1) } : null;
  },
  async sec(v) {
    const tel = v === 'tel' || v === 'takili';
    if (tel && !(await izinli())) return false;
    ayar.jiro = v; if (tel) { delete ayar.telDuz; delete ayar.telAci; durgun = performance.now(); } sakla(); dinle(tel); return true;
  },
  durum() {
    if (kol.aygit?.opened) return `DualSense · ${kol.bluetooth ? 'Bluetooth' : 'kablo'} · ${ayar.jiro === 'yok' ? 'jiroskop kapalı' : 'jiroskop açık'}`;
    if (kol.duz) return kol.duz.ad + (telKol.acik ? ' · jiroskop telefondan' : kol.duz.marka === 'ps' ? ' · jiroskop okunamıyor' : ' · jiroskopsuz');
    return ayar.jiro === 'tel' ? (telKol.elde ? 'Kol yok · telefon kamış oldu' : taze() ? 'Telefon ölçülüyor, kıpırdatma' : 'Telefondan hareket gelmiyor') : 'Kol bağlı değil';
  },
  // kola doğrudan bağlanılamıyorsa nedeni
  engel() {
    if (navigator.hid) return '';
    if (ios) return 'iPhone ve iPad tarayıcıları kolun jiroskopunu oyunlara vermiyor. Kamış sağ çubukla oynar.';
    if (android) return `Kolun jiroskopu için Chrome 158 ve Android 17 gerekiyor.${surum.chrome ? ` Sende Chrome ${surum.chrome}${surum.android ? `, Android ${surum.android}` : ''} var.` : ''} O zamana kadar kamış sağ çubukla oynar.`;
    return 'Bu tarayıcı kolun jiroskopunu okuyamıyor. Chrome ya da Edge kullan.';
  },
};

kol.jiroKapali = () => ayar.jiro === 'yok';
kol.hareket = (v) => { if (!telKol.acik) return false; v.gx = son.gx; v.gy = son.gy; v.gz = son.gz; v.ax = son.ax; v.ay = son.ay; v.az = son.az; return true; };
// telefon titreşimi: şiddet, titreşimin dolu süresiyle verilir
let telTit = 0;
kol.telTitret = (sol, sag, oynatici) => {
  const yer = ayar.titYer ?? 'oto'; if (!navigator.vibrate) return true;
  if (yer === 'kol' || (yer === 'oto' && oynatici)) { if (telTit) { navigator.vibrate(0); telTit = 0; } return true; }
  return yer !== 'telefon';
};
// telefonun motoru yalnız açılıp kapanır: kuvvet, dokunuşun uzunluğuyla anlatılır. Kol yoksa ya da kol titremiyorsa telefon titrer
const telde = () => { if (!navigator.vibrate || !(navigator.maxTouchPoints > 0)) return false; const yer = ayar.titYer ?? 'oto'; return yer === 'kol' ? false : yer !== 'oto' ? true : !kol.bagli || (!!kol.duz && !navigator.getGamepads?.()[kol.duz.no]?.vibrationActuator?.playEffect); };
let vurSon = 0, vurG = 0;
kol.telVur = (kalip, kat = 1) => {
  const l = kalip.map(([a, b, sure, gec = 0]) => [gec * 1000, sure * 1000, Math.min(1, Math.max(a, b * 0.7) * kat)]).filter((x) => x[2] >= 0.1).sort((a, b) => a[0] - b[0]); if (!l.length || !telde()) return;
  const an = performance.now(), g = Math.max(...l.map((x) => x[2])); if (an < vurSon && g < vurG * 0.8) return; // güçlü vuruşu zayıf olan kesmez
  const k = []; let t = 0;
  for (const [gec, sure, s] of l) { const ac = Math.round(Math.max(12 + 34 * s, Math.min(400, sure * (0.35 + 0.65 * s)))), ara = Math.round(gec - t); if (ara >= 12) { if (!k.length) k.push(0); k.push(ara, ac); t += ara + ac; } else if (k.length) { k[k.length - 1] += ac; t += ac; } else { k.push(ac); t = ac; } }
  vurSon = an + t; vurG = g; telTit = an + t; navigator.vibrate(k);
};
// çekerken misinanın yükü: aralıklı kısa dokunuş, yük arttıkça uzar ve sıklaşır
kol.telSurek = (g) => { const an = performance.now(); if (g < 0.14 || an < vurSon + 60 || an - telTit < 460 - 260 * Math.min(1, g) || !telde()) return; telTit = an; navigator.vibrate(Math.round(10 + 34 * Math.min(1, g))); };
// telefon döndürülünce tutuş yeniden bulunur: yatayda da dikte de düz hâl o anki tutuştur
const dondu = () => { E.dik = null; E.sap = [0, 0, 0]; onceG = null; E.donus = E.dikey = E.arti = E.eksi = 0; E.orta = true; durgun = performance.now(); };
(screen.orientation?.addEventListener ? screen.orientation : window).addEventListener(screen.orientation?.addEventListener ? 'change' : 'orientationchange', dondu);
if ((ayar.jiro === 'tel' || ayar.jiro === 'takili') && telKol.var) {
  dinle(true); E.orta = true; durgun = performance.now(); // her açılışta tutuş yeniden bulunur
  // iPhone her açılışta dokunuşla izin ister
  if (typeof DeviceMotionEvent.requestPermission === 'function') addEventListener('click', izinli, { once: true });
}
