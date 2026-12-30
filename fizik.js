// Olta fiziği: kamış + misina + kurşun + köstek + balık tek zincir.
// Hiçbir düğümün yeri elle yazılmaz; yalnız kamışın sapı (0 ve 1. düğüm) ele bağlıdır.
// Yöntem: örtük Euler, her adımda Newton + bant Cholesky. Kütle farkı (gram altı ip, kiloluk balık) sorun olmaz.
// Birimler: metre, kilogram, saniye, newton. y = 0 su yüzü. Çizim kitaplığı kullanılmaz, node ile ölçülebilir.
import { BAS, KIC, EN, KIC_BOMBE, PLAT, MASA, KAMARA, UST, kamaraYari, ustYari, genislik, kupeste as tepe } from './tekne.js';

export const G = 9.81, SU = 1025, HAVA = 1.2;
export const GUVERTE = 0.22, KUPESTE = UST.y, OMURGA = -1.9, KALIN = 0.05; // KUPESTE: bundan yukarıda takımın değeceği yer yok (üst güverte)
export const kupeste = (z) => tepe(z) + 0.05; // kapağın üstü
const KW = genislik(KIC), kicZ = (x) => KIC + KIC_BOMBE * Math.max(0, 1 - (x / KW) ** 2); // bombeli ayna

export const IPLER = {
  orgu: { ad: 'Örgü 0,20 mm', cap: 0.0002, EA: 3000, yogunluk: 975, B: 1e-6, kopma: 130 },
  misina: { ad: 'Misina 0,35 mm', cap: 0.00035, EA: 2500 /* gerçeğinden sert, bilerek: misina gözle görülür uzamaz */, yogunluk: 1140, B: 1.5e-6, kopma: 85 },
};
export const DIPLER = {
  kum: { ad: 'Kum', mu: 0.45, puruz: 0.01, tut: 0 },
  tas: { ad: 'Taşlık', mu: 0.7, puruz: 0.09, tut: 0 },
  ot: { ad: 'Otluk', mu: 0.6, puruz: 0.02, tut: 6 },
};

const KAY_SURE = 0.1;    // sn: kalamanın makarası bu kadar süren yükten sonra dönmeye başlar
const EK_SURE = 0.25;     // sn: balığın yükünün ipten kamışa geçiş yumuşaklığı
const DIK = 45;          // 1/sn: boşta kalan misinada kurşunun uca yetişme çabukluğu
const R = 12;            // kamış parça sayısı; R. düğüm kamış ucu
const BW = 6, W = BW + 1; // bant yarı genişliği: komşu düğümde 5, iki ötede yalnız aynı eksen (eğilme) = 6; ötesi hep sıfır

// ---- tekne: içi boş gövde. Artı = dışarıda. ----
const egimZ = (z) => Math.max(-3, Math.min(3, (genislik(Math.min(KIC, z + 0.05)) - genislik(Math.max(BAS + 1e-4, z - 0.05))) / 0.1));
const kis = (v, a, b) => (v < a ? a : v > b ? b : v);
function kutu(x, y, z) { // güverte altı dolu gövde
  const zk = kis(z, BAS + 1e-4, KIC), dx = (Math.abs(x) - genislik(zk)) / Math.sqrt(1 + egimZ(zk) ** 2);
  const dy = Math.max(OMURGA - y, y - GUVERTE), dz = Math.max(BAS - z, z - kicZ(x));
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dy, dz), 0);
}
function duvar(x, y, z, yon) { // küpeşte: üstü yuvarlak dik levha
  const zk = kis(z, BAS + 1e-4, KIC);
  const dx = (x * yon - genislik(zk) + KALIN) / Math.sqrt(1 + egimZ(zk) ** 2);
  return Math.hypot(dx, y - kis(y, GUVERTE, kupeste(zk) - KALIN), z - zk) - KALIN;
}
function kicDuvar(x, y, z) {
  const w = genislik(KIC) - KALIN;
  return Math.hypot(Math.abs(x) - kis(Math.abs(x), PLAT.kapi, w), y - kis(y, GUVERTE, kupeste(KIC) - KALIN), z - kicZ(x) + KALIN) - KALIN;
}
const PB = (PLAT.bas - 0.1 + PLAT.son) / 2, PD = (PLAT.son - PLAT.bas + 0.1) / 2;
function platform(x, y, z) { // kıçtaki tahta platform
  const dx = Math.abs(x) - 2.4, dy = Math.abs(y - 0.165) - 0.05, dz = Math.abs(z - PB) - PD;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dy, dz), 0);
}
const blok = (dx, dy, dz) => Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dy, dz), 0);
const masa = (x, y, z) => blok(Math.abs(x) - MASA.en / 2, Math.abs(y - MASA_Y + 0.03) - 0.03, Math.abs(z - MASA.z) - MASA.boy / 2); // yalnız tabla: altı boş
const kamara = (x, y, z) => blok(Math.abs(x) - kamaraYari(Math.max(z, KAMARA.on + 0.02)), Math.max(GUVERTE - 0.05 - y, y - UST.ek), Math.max(KAMARA.on - z, z - KAMARA.arka));
const cati = (x, y, z) => blok(Math.abs(x) - ustYari(Math.max(z, UST.on + 0.02)), Math.max(UST.ek - y, y - UST.y), Math.max(UST.on - z, z - UST.son)); // üst güverte
export const MASA_Y = 0.855;
const SEKILLER = [kutu, (x, y, z) => duvar(x, y, z, 1), (x, y, z) => duvar(x, y, z, -1), kicDuvar, platform, masa, kamara, cati];
export const SEK = SEKILLER.length;
export const MALZEME = ['tahta', 'kenar', 'kenar', 'kenar', 'tahta', 'masa', 'panel', 'tahta'];
const TEKNE = SEKILLER.slice(0, 5); export const tekneUzaklik = (x, y, z) => Math.min(...TEKNE.map((f) => f(x, y, z)));

export class Olta {
  constructor(secenek = {}) {
    const s = Object.assign({
      ip: 'orgu', kursun: 0.1, derinlik: 20, akinti: 0.15, sabitAkinti: false, dip: 'kum', ruzgar: 0,
      kamisBoy: 2.1, EIsap: 85, EIuc: 1.1, ipParca: 36, kostek: 0.5, kalama: 3, iterasyon: 12, sondur: 0, igneKg: 0.004, icSonum: 0.03, // sn: kamış malzemesinin iç sönümü
    }, secenek);
    this.s = s;
    this.NL = s.ipParca;
    this.KUR = R + this.NL;      // kurşun düğümü
    this.IGNE = this.KUR + 4;    // iğne düğümü
    this.N0 = this.IGNE + 1;     // balıksız düğüm sayısı
    const M = this.N0 + 5;
    this.M = M;
    this.x = new Float64Array(3 * M); this.xn = new Float64Array(3 * M); this.v = new Float64Array(3 * M);
    this.xh = new Float64Array(3 * M); this.dx = new Float64Array(3 * M); this.xt = new Float64Array(3 * M);
    this.g = new Float64Array(3 * M); this.A = new Float64Array(3 * M * W);
    this.m = new Float64Array(M); this.f = new Float64Array(3 * M);
    this.D = new Float64Array(6 * M); this.u = new Float64Array(3 * M); // sürtünme bloğu (xx yy zz xy xz yz) ve akış hızı
    this.yN = new Float64Array(M); this.segN = new Float64Array(M * SEK);
    this.L0 = new Float64Array(M);
    this.rot = new Float64Array(3 * M); // balığın kas bükümü
    this.balik = null; this.bagli = false;
    this.L = 0.6;                // dışarıdaki ip (uçtan kurşuna)
    this.acik = false;           // makinenin teli açık mı
    this.pim = null;             // { i, x, y, z, K }: düğümü bir noktaya bağlayan sert yay (balığın ağzı, şamandıra)
    this.daya = null;            // { i, p, n }: kamışın yaslandığı yüzey
    this.ucYuk = 0;              // kamış ucuna misina boyunca binen ek çekiş (vuruş), N
    this.yukN = 0;               // balığın uca bindirdiği yük, N: ip o an gerilmese de eksiği uçtan balığa doğru biner, kamış boşa kalkmaz
    this.topla = 0; this.verme = 0; // m/sn: makineye sarılan / elle verilen misina
    this.enUzun = Infinity;      // tel açıkken boşalacak en uzun boy
    this.T0 = 0;                 // kurşun suda: boşalan misinayı bile düz tutan en az gerginlik, N
    this.sinirN = null;          // verilirse kalamanın yerine geçen misina gerginliği
    this.akis = null; this.hava = [0, 0]; // [x, z] yüzey akıntısı ve rüzgâr
    this.duzlem = null;          // { x, z, y, ex, ez }: yakındaki dip düzlemi
    this.hizSinir = 25;
    this.sarma = 0;              // 0..1
    this.T = 0; this.Tuc = 0;
    this.zaman = 0; this.tekneY = 0; this.tekneYn = 0;
    this.temaslar = []; this.koptu = false; this.kacis = 0;
    this.el = Object.assign({ x: 1.95, y: 1.3, z: 3, yaw: -Math.PI / 2, egim: 0.35 }, s.el);
    if (s.L) this.L = s.L;
    const l = s.kamisBoy / R;
    this.lk = l;
    this.B = new Float64Array(M); this.mr = new Float64Array(R + 1);
    let top = 0;
    for (let i = 0; i <= R; i++) {
      const t = i / R, d = 1 + (Math.pow(s.EIuc / s.EIsap, 0.25) - 1) * t; // incelen boru: EI ~ çap^4
      this.B[i] = s.EIsap * d ** 4;
      this.mr[i] = d * d; top += d * d;
    }
    this.B[1] *= 2; // elin tuttuğu yerde bükülen boy yarım parça
    for (let i = 0; i <= R; i++) this.mr[i] = this.mr[i] / top * 0.16 + 0.0006; // 160 g boş kamış + halkalar
    this._sap();
    const y = this.yonVek();
    for (let i = 0; i <= R; i++) for (let k = 0; k < 3; k++) this.x[3 * i + k] = [this.el.x, this.el.y, this.el.z][k] + y[k] * l * i;
    const ux = this.x[3 * R], uy = this.x[3 * R + 1], uz = this.x[3 * R + 2];
    for (let i = 1; i <= this.NL + 4; i++) {
      const j = R + i, yol = i <= this.NL ? this.L * i / this.NL : this.L + s.kostek * (i - this.NL) / 4;
      this.x[3 * j] = ux; this.x[3 * j + 1] = uy - yol; this.x[3 * j + 2] = uz;
    }
    this.xn.set(this.x);
    this._boylar();
  }

  get N() { return this.balik ? this.M : this.N0; }
  yonVek() { if (this.el.yon) return this.el.yon; const e = this.el, c = Math.cos(e.egim); return [-Math.sin(e.yaw) * c, Math.sin(e.egim), -Math.cos(e.yaw) * c]; }
  _sap() {
    const e = this.el, y = this.yonVek();
    this.x[0] = e.x; this.x[1] = e.y + this.tekneY; this.x[2] = e.z;
    for (let k = 0; k < 3; k++) this.x[3 + k] = this.x[k] + y[k] * this.lk;
  }
  _boylar() {
    const { L0, KUR, IGNE, s } = this;
    for (let i = 0; i < R; i++) L0[i] = this.lk;
    for (let i = R; i < KUR; i++) L0[i] = this.L / this.NL;
    for (let i = KUR; i < IGNE; i++) L0[i] = s.kostek / 4;
    if (this.balik) { L0[IGNE] = 0.02; for (let i = IGNE + 1; i < this.M; i++) L0[i] = this.balik.boy / 4; }
  }
  dipY(x, z) {
    const p = DIPLER[this.s.dip].puruz;
    const q = this.duzlem, y0 = q ? q.y + (x - q.x) * q.ex + (z - q.z) * q.ez : -this.s.derinlik;
    return y0 + p * (Math.sin(x * 5.3 + 1) * Math.sin(z * 4.7) + 0.5 * Math.sin(x * 13.1) * Math.sin(z * 11.7 + 2));
  }
  akintiZ(y) { return y > 0 ? 0 : this.s.sabitAkinti ? this.s.akinti : this.s.akinti * (1 - 0.5 * Math.min(1, -y / this.s.derinlik)); }

  balikTak(kg) { // iğnenin olduğu yerde başlar; ışınlanma yok
    const boy = Math.cbrt(kg * 1000 / 0.014) / 100, i0 = this.N0;
    this.balik = { kg, boy, enerji: 1, hal: 'kac', sure: 1.2, yon: [0.6, -0.7, 0.4], guc: 1, faz: 0, lat: [0, 0, 1], suda: 1 };
    this.bagli = true;
    const h = 3 * this.IGNE;
    for (let i = 0; i < 5; i++) {
      const j = 3 * (i0 + i), yol = 0.02 + boy * i / 4;
      this.x[j] = this.x[h] + yol * 0.8; this.x[j + 1] = this.x[h + 1] - 0.02; this.x[j + 2] = this.x[h + 2] + yol * 0.6;
      for (let k = 0; k < 3; k++) { this.v[j + k] = this.v[h + k]; this.xn[j + k] = this.x[j + k]; }
    }
    this._boylar();
  }
  balikCikar() { this.bagli = false; } // iğneden çıkar, gövde olarak kalır
  balikSil() { this.balik = null; this.bagli = false; }

  _balikDavran(h) {
    const b = this.balik, i0 = this.N0, x = this.x;
    let suda = 0; for (let i = 0; i < 5; i++) suda += this._su(x[3 * (i0 + i) + 1], 0.04) / 5;
    b.suda = suda;
    b.sure -= h;
    if (b.sure <= 0) { // sıradaki davranış
      const r = Math.random;
      if (!this.bagli) { b.hal = 'yuz'; b.sure = 2; b.guc = 0.35; b.yon = [1, -1, r() - 0.5]; }
      else if (suda < 0.4) { b.hal = r() < 0.45 * (0.3 + b.enerji) ? 'cirp' : 'dur'; b.sure = b.hal === 'cirp' ? 0.4 + r() * 0.7 : 0.8 + r() * 2.2; b.guc = 1; }
      else if (r() < 0.25 + 0.55 * b.enerji) {
        b.hal = r() < 0.5 ? 'kac' : 'kafa'; b.sure = b.hal === 'kac' ? 0.8 + r() * 2.2 : 0.5 + r();
        b.guc = 0.5 + 0.5 * r(); b.yon = [0.25 + r() * 0.8, -0.35 - r() * 0.9, (r() - 0.5) * 2];
      } else { b.hal = 'dur'; b.sure = 0.7 + r() * (2 - b.enerji); b.guc = 0.15; }
    }
    const yorul = b.hal === 'dur' ? -0.012 : 0.045 * (0.5 + Math.min(1.5, this.T / (b.kg * 12)));
    b.enerji = kis(b.enerji - yorul * h, 0, 1);
    // itki: kısa atakta ağırlığının ~1,7 katı, yorulunca azalır
    const F = b.hal === 'cirp' || suda < 0.1 ? 0 : b.kg * G * 1.7 * b.guc * (0.2 + 0.8 * b.enerji) * suda;
    let [yx, yy, yz] = b.yon;
    if (x[3 * i0] < 3.4 && x[3 * i0] > 0) yx = 1;          // teknenin altına değil, açığa kaçar
    if (x[3 * i0] > -3.4 && x[3 * i0] < 0) yx = -1;
    if (x[3 * i0 + 1] < -this.s.derinlik + 0.6) yy = 0.1;
    const yb = Math.hypot(yx, yy, yz) || 1;
    for (let i = 0; i < 5; i++) {
      const j = 3 * (i0 + i), p = i < 2 ? 0.35 : 0.1;
      this.f[j] += F * p * yx / yb; this.f[j + 1] += F * p * yy / yb; this.f[j + 2] += F * p * yz / yb;
    }
    // kas: gövdeyi yana büken dalga
    const hiz = b.hal === 'kafa' ? 26 : b.hal === 'cirp' ? 34 : b.hal === 'kac' ? 30 : 8;
    const gen = (b.hal === 'dur' ? (suda > 0.4 ? 0.12 : 0) : b.hal === 'kafa' ? 0.75 : b.hal === 'cirp' ? 0.9 : 0.4) * (0.35 + 0.65 * b.enerji);
    b.faz += hiz * h;
    // yan ekseni gövdeyle taşı
    const a = 3 * i0, c = 3 * (i0 + 4);
    let tx = x[a] - x[c], ty = x[a + 1] - x[c + 1], tz = x[a + 2] - x[c + 2]; const tb = Math.hypot(tx, ty, tz) || 1; tx /= tb; ty /= tb; tz /= tb;
    let [lx, ly, lz] = b.lat;
    if (suda > 0.5) { const w = Math.min(1, 6 * h); lx += (tz - lx) * w * (Math.abs(ty) < 0.9 ? 1 : 0); ly -= ly * w; lz += (-tx - lz) * w * (Math.abs(ty) < 0.9 ? 1 : 0); }
    else if (this.yN[i0 + 2] > 0.2) ly += 5 * h; // güvertede yan yatar
    const n = lx * tx + ly * ty + lz * tz; lx -= n * tx; ly -= n * ty; lz -= n * tz;
    const lb = Math.hypot(lx, ly, lz) || 1; b.lat = [lx / lb, ly / lb, lz / lb];
    const l2 = (b.boy / 4) ** 2;
    for (let i = 1; i < 4; i++) {
      const kap = gen * 4 / b.boy * Math.sin(b.faz - i * 1.3), j = 3 * (i0 + i);
      for (let k = 0; k < 3; k++) this.rot[j + k] = kap * l2 * b.lat[k];
    }
  }

  _su(y, r) { return kis(0.5 - y / (2 * r), 0, 1); }

  // kütle, ağırlık-kaldırma ve su/hava direnci
  _kuvvet(h) {
    const { x, v, m, f, D, u, s, N, KUR, IGNE } = this, ip = s.ipVeri ?? IPLER[s.ip], xh = this.xh;
    f.fill(0); this.rot.fill(0);
    if (this.balik) this._balikDavran(h);
    const lp = this.L / this.NL, alan = Math.PI * ip.cap ** 2 / 4, inis = (this.inis || 1) ** 2; // oyunda zaman kısa: serbest inişte suyun direnci azalır
    const agir = s.kursun * G * 0.91, gev = this.T0 ? kis((0.75 * agir - this.T) / (0.4 * agir), 0, 1) : 0; // boşluk: kurşun hızla iner, yukarı savrulmaz
    for (let i = 0; i < N; i++) {
      const j = 3 * i, y = x[j + 1];
      let kut, hac, cn, ct, w, boy;
      if (i < R || i === R) { kut = this.mr[i]; hac = 0; cn = 0.5 * 1.1 * 0.004 * this.lk; ct = 0; w = 0; boy = 0; }
      if (i > R && i < KUR) { kut = ip.yogunluk * alan * lp + 2e-6; hac = alan * lp; w = this._su(y, Math.max(0.02, lp / 2)); cn = 0.5 * 1.15 * ip.cap * lp / inis; ct = 0.5 * 0.02 * Math.PI * ip.cap * lp / inis; }
      else if (i === KUR) { kut = s.kursun; hac = kut / 11340; const r = Math.cbrt(0.2387 * hac); w = this._su(y, r); cn = ct = 0.5 * (s.kurCA ?? 0.47 * Math.PI * r * r) / (w > 0.5 ? inis : 1); if (gev) { if (v[j + 1] < 0.2) { cn = ct = cn / (1 + 5 * gev * w); f[j + 1] -= gev * w * (this.T0 + 1.2 * agir); } else cn = ct = cn * (1 + 4 * gev); } }
      else if (i > KUR && i < IGNE) { kut = 5e-5; hac = 4.5e-8; w = this._su(y, 0.05); cn = 0.5 * 1.15 * 0.0003 * s.kostek / 4 / inis; ct = cn * 0.05; }
      else if (i === IGNE) { kut = s.igneKg; hac = kut / 1500; w = this._su(y, 0.01); cn = ct = 0.5 * (s.yemCA ?? 0.8 * 3e-4) / inis; }
      else if (i > IGNE) {
        const b = this.balik, p = [0.24, 0.32, 0.26, 0.13, 0.05][i - IGNE - 1];
        kut = b.kg * p; hac = kut / 1030; w = this._su(y, 0.04);
        const yuk = b.boy * [0.2, 0.34, 0.3, 0.16, 0.2][i - IGNE - 1];
        cn = 0.5 * 1.1 * yuk * b.boy / 4; ct = 0.5 * 0.05 * yuk * b.boy / 4;
      }
      const ro = HAVA + (SU - HAVA) * w;
      const ek = i > R ? (i < KUR ? 1 : i === KUR ? 0.5 : i > IGNE ? 0.35 : 0.5) * hac * SU * w : 0; // sürüklenen su
      m[i] = kut + ek;
      f[j + 1] -= (kut - hac * SU * w) * G;
      // direnç: gövde eksenine dik ve boyuna ayrı
      const a = 3 * Math.max(0, i - 1), c = 3 * Math.min(N - 1, i + 1);
      let tx = x[a] - x[c], ty = x[a + 1] - x[c + 1], tz = x[a + 2] - x[c + 2]; const tb = Math.hypot(tx, ty, tz) || 1; tx /= tb; ty /= tb; tz /= tb;
      u[j + 1] = 0;
      if (this.akis) { const k = y > 0 ? 0 : (1 - 0.5 * Math.min(1, -y / s.derinlik)) * w; u[j] = this.akis[0] * k + this.hava[0] * (1 - w); u[j + 2] = this.akis[1] * k + this.hava[1] * (1 - w); }
      else { u[j] = 0; u[j + 2] = this.akintiZ(y) * w + s.ruzgar * (1 - w); }
      const rx = v[j] - u[j], ry = v[j + 1] - u[j + 1], rz = v[j + 2] - u[j + 2], vt = rx * tx + ry * ty + rz * tz;
      const vn = Math.sqrt(Math.max(0, rx * rx + ry * ry + rz * rz - vt * vt));
      this.xt[j] = Math.max(vn, this.xt[j] * 0.5 + vn * 0.5); this.xt[j + 1] = Math.max(Math.abs(vt), this.xt[j + 1] * 0.5 + Math.abs(vt) * 0.5); // artış anında, azalış yumuşak: titremeyi keser
      // havada asılı yük: elin farkında olmadan salınımı söndürmesi (gerçek hava direncinden fazlası, bilerek)
      const el = i >= KUR && this.s.sondur ? this.s.sondur * m[i] * (1 - w) * (v[j + 1] > 0 ? 1 + 5 * gev : 1) : 0;
      const kuresel = i === KUR || i === IGNE, vv = kuresel ? Math.hypot(vn, vt) : 0;
      const dn = ro * cn * (kuresel ? vv : this.xt[j]) + el, dt = ro * ct * (kuresel ? vv : this.xt[j + 1]) + el, q = 6 * i, e = dt - dn;
      D[q] = dn + e * tx * tx; D[q + 1] = dn + e * ty * ty; D[q + 2] = dn + e * tz * tz;
      D[q + 3] = e * tx * ty; D[q + 4] = e * tx * tz; D[q + 5] = e * ty * tz;
    }
    { // boşta kalan misina lastik gibi büzülüp açılmaz: havadaki kurşun uçla birlikte iner, boyu korunur
      const a = 3 * R, c = 3 * KUR, dx = x[c] - x[a], dy = x[c + 1] - x[a + 1], dz = x[c + 2] - x[a + 2], l = Math.hypot(dx, dy, dz) || 1, bos = this.T0 && x[c + 1] > 0 ? this.L - l : 0;
      if (bos > 0) {
        const vb = ((v[a] - v[c]) * dx + (v[a + 1] - v[c + 1]) * dy + (v[a + 2] - v[c + 2]) * dz) / l, F = m[KUR] * kis(DIK * DIK * bos + 2 * DIK * vb, 0, 160);
        f[c] += F * dx / l; f[c + 1] += F * dy / l; f[c + 2] += F * dz / l;
      }
    }
    if (this.ucYuk) { const a = 3 * R, l = Math.hypot(x[a + 3] - x[a], x[a + 4] - x[a + 1], x[a + 5] - x[a + 2]) || 1; for (let k = 0; k < 3; k++) f[a + k] += this.ucYuk * (x[a + 3 + k] - x[a + k]) / l; }
    if (!(this.yukN > 0.05 && this.pim)) { this.ekN = 0; this.kv = null; }
    else {
      // kurşunun kendi savrulması balığın çekişi sayılmaz: sayılırsa her salınım bir sonrakini besler, uç durmaz
      const c = 3 * KUR, kx = x[3 * R] - x[c], ky = x[3 * R + 1] - x[c + 1], kz = x[3 * R + 2] - x[c + 2], kv = this.kv ??= [v[c], v[c + 1], v[c + 2]];
      const T = Math.max(0, this.T - m[KUR] * ((v[c] - kv[0]) * kx + (v[c + 1] - kv[1]) * ky + (v[c + 2] - kv[2]) * kz) / ((Math.hypot(kx, ky, kz) || 1) * h));
      kv[0] = v[c]; kv[1] = v[c + 1]; kv[2] = v[c + 2];
      const a = 3 * R, p = this.pim, bx = p.x - x[a], by = p.y - x[a + 1], bz = p.z - x[a + 2], l = Math.hypot(bx, by, bz) || 1, ek = this.ekN = (this.ekN ?? 0) + (Math.max(0, this.yukN - T) * Math.min(1, l / 0.6) - (this.ekN ?? 0)) * Math.min(1, h / EK_SURE); // yumuşak izlenir: yük ip ile bu çekiş arasında gidip gelirse uç kendiliğinden sallanır
      f[a] += ek * bx / l; f[a + 1] += ek * by / l; f[a + 2] += ek * bz / l;
    }
    for (let k = 0; k < 3 * N; k++) xh[k] = x[k] + h * v[k];
  }

  // temaslar adım başında bulunur; Newton içinde düzlem olarak kalır
  _temasBul(h) {
    const { xh, N, KUR, IGNE, temaslar } = this;
    temaslar.length = 0;
    const p = [0, 0, 0], ty = this.tekneY;
    this.iceride = kamara(this.el.x, this.el.y - ty, this.el.z) < 0.25; // kaptan köşkündeyken kamara takımı dışarı itmez
    const yaricap = (i) => (i === KUR ? Math.cbrt(0.2387 * this.s.kursun / 11340) : i > IGNE ? this.balik.boy * [0.05, 0.075, 0.07, 0.035, 0.03][i - IGNE - 1] : 0.003);
    const d = DIPLER[this.s.dip];
    for (let i = R + 1; i < N; i++) {
      const j = 3 * i;
      if (xh[j + 1] < this.dipY(xh[j], xh[j + 2]) + 0.3) {
        const r = yaricap(i), y0 = this.dipY(xh[j], xh[j + 2]) + r, e = 0.02;
        if (xh[j + 1] < y0 + 0.02) {
          let nx = -(this.dipY(xh[j] + e, xh[j + 2]) - this.dipY(xh[j] - e, xh[j + 2])) / (2 * e), nz = -(this.dipY(xh[j], xh[j + 2] + e) - this.dipY(xh[j], xh[j + 2] - e)) / (2 * e);
          const b = Math.hypot(nx, 1, nz); nx /= b; nz /= b;
          temaslar.push({ a: i, c: i, t: 0, nx, ny: 1 / b, nz, o: (xh[j + 1] - y0) / b, x0: xh[j], y0: xh[j + 1], z0: xh[j + 2], k: i >= KUR ? 4000 : 200, mu: d.mu, ek: d.tut * (i >= KUR ? 1 : 0.01), id: 4 * i });
        }
      }
    }
    for (let i = R; i < N - 1; i++) {
      const a = 3 * i, c = a + 3;
      if (i === IGNE && !this.bagli) continue;
      const lx = xh[c] - xh[a], ly = xh[c + 1] - xh[a + 1], lz = xh[c + 2] - xh[a + 2], yb = Math.hypot(lx, ly, lz) / 2 + 0.15;
      const mx = xh[a] + lx / 2, my = xh[a + 1] + ly / 2 - ty, mz = xh[a + 2] + lz / 2;
      if (Math.abs(mx) > EN - 0.1 + yb || my > KUPESTE + yb || my < OMURGA - yb || mz < BAS - yb || mz > PLAT.son + yb) continue;
      const ra = i === R ? 0.003 : yaricap(i), rc = yaricap(i + 1);
      for (let q = 0; q < SEK; q++) {
        if (q === 6 && this.iceride) continue;
        const F = SEKILLER[q], sd = (t) => F(xh[a] + lx * t, xh[a + 1] + ly * t - ty, xh[a + 2] + lz * t) - ra - (rc - ra) * t;
        if (sd(0.5) > yb) continue;
        let lo = 0, hi = 1;
        for (let n = 0; n < 14; n++) { const t1 = lo + (hi - lo) * 0.382, t2 = lo + (hi - lo) * 0.618; if (sd(t1) < sd(t2)) hi = t2; else lo = t1; }
        const t = (lo + hi) / 2, o = sd(t);
        if (o > 0.02) continue;
        for (let k = 0; k < 3; k++) p[k] = xh[a + k] + (xh[c + k] - xh[a + k]) * t;
        const e = 1e-4, Y = p[1] - ty;
        let nx = F(p[0] + e, Y, p[2]) - F(p[0] - e, Y, p[2]), ny = F(p[0], Y + e, p[2]) - F(p[0], Y - e, p[2]), nz = F(p[0], Y, p[2] + e) - F(p[0], Y, p[2] - e);
        const b = Math.hypot(nx, ny, nz); if (b < 1e-9) continue;
        temaslar.push({ a: i, c: i + 1, t, nx: nx / b, ny: ny / b, nz: nz / b, o, x0: p[0], y0: p[1], z0: p[2], k: 15000, mu: i > IGNE ? 0.35 : 0.15, ek: 0, id: SEK * i + q });
      }
    }
    for (const c of temaslar) { // sürtünme katsayısı: önceki adımın baskısıyla
      const a = 3 * c.a, b = 3 * c.c, v = this.v, wa = 1 - c.t, wb = c.c === c.a ? 0 : c.t;
      const vx = v[a] * wa + v[b] * wb, vy = (v[a + 1] * wa + v[b + 1] * wb) - (this.tekneY - this.tekneYn) / h, vz = v[a + 2] * wa + v[b + 2] * wb, vn = vx * c.nx + vy * c.ny + vz * c.nz;
      const vt = Math.sqrt(Math.max(0, vx * vx + vy * vy + vz * vz - vn * vn)), N0 = (c.a === c.c ? this.yN[c.a] : this.segN[c.id]) || 0;
      c.vn = vn; c.fr = N0 > 0 ? c.mu * N0 / Math.max(vt, 0.01) + c.ek : 0;
    }
  }

  // çözümden sonra: tek adımda duvarı atlayan parça var mı? Varsa başladığı taraftaki düzlem temas olarak eklenir.
  _delindi() {
    const { x, xn, N, KUR, IGNE, temaslar } = this, ty = this.tekneY; let ek = 0;
    const r = (i) => (i === KUR ? Math.cbrt(0.2387 * this.s.kursun / 11340) : i > IGNE ? this.balik.boy * [0.05, 0.075, 0.07, 0.035, 0.03][i - IGNE - 1] : 0.003);
    for (let i = R; i < N - 1; i++) {
      if (i === IGNE && !this.bagli) continue;
      const a = 3 * i, c = a + 3, yb = Math.hypot(x[c] - x[a], x[c + 1] - x[a + 1], x[c + 2] - x[a + 2]) / 2 + 0.02, my = (x[a + 1] + x[c + 1]) / 2 - ty;
      if (my > KUPESTE + yb || my < OMURGA - yb || Math.abs(x[a] + x[c]) / 2 > EN - 0.1 + yb) continue;
      const ra = i === R ? 0.003 : r(i), rc = r(i + 1);
      for (let q = 0; q < SEK; q++) {
        if (q === 6 && this.iceride) continue;
        const F = SEKILLER[q], uz = (P, t, dy) => F(P[a] + (P[c] - P[a]) * t, P[a + 1] + (P[c + 1] - P[a + 1]) * t - dy, P[a + 2] + (P[c + 2] - P[a + 2]) * t) - ra - (rc - ra) * t;
        const enaz = (P, dy) => { let lo = 0, hi = 1; for (let n = 0; n < 12; n++) { const t1 = lo + (hi - lo) * 0.382, t2 = lo + (hi - lo) * 0.618; if (uz(P, t1, dy) < uz(P, t2, dy)) hi = t2; else lo = t1; } return (lo + hi) / 2; };
        if (uz(x, 0.5, ty) > yb) continue;
        if (uz(x, enaz(x, ty), ty) > -0.008) continue;
        const t = enaz(xn, this.tekneYn), o = uz(xn, t, this.tekneYn); if (o < -0.03) continue;
        const X0 = xn[a] + (xn[c] - xn[a]) * t, Y0 = xn[a + 1] + (xn[c + 1] - xn[a + 1]) * t - this.tekneYn, Z0 = xn[a + 2] + (xn[c + 2] - xn[a + 2]) * t, e = 1e-4;
        const nx = F(X0 + e, Y0, Z0) - F(X0 - e, Y0, Z0), ny = F(X0, Y0 + e, Z0) - F(X0, Y0 - e, Z0), nz = F(X0, Y0, Z0 + e) - F(X0, Y0, Z0 - e), b = Math.hypot(nx, ny, nz); if (b < 1e-9) continue;
        temaslar.push({ a: i, c: i + 1, t, nx: nx / b, ny: ny / b, nz: nz / b, o, x0: X0, y0: Y0 + ty, z0: Z0, k: 15000, mu: 0, ek: 0, fr: 0, N: 0, vn: ((this.v[a] * (1 - t) + this.v[c] * t) * nx + (this.v[a + 1] * (1 - t) + this.v[c + 1] * t) * ny + (this.v[a + 2] * (1 - t) + this.v[c + 2] * t) * nz) / b, id: SEK * i + q }); ek++;
      }
    }
    return ek;
  }

  // enerji; tam=true ise eğim ve bant matrisi de dolar. x0,x1 (sap) sabittir.
  _enerji(X, h, Tlim, tam) {
    const { N, m, f, D, u, L0, xn, v, g, A, s, KUR, IGNE, NL } = this, ih = 1 / h, ih2 = ih * ih;
    let E = 0;
    if (tam) { g.fill(0, 0, 3 * N); A.fill(0, 0, 3 * N * W); }
    // A[satır * W + BW + sütun - satır]; aşağıdaki sabitler bunun açılmış hâli (sıcak yol: her karede binlerce kez)
    const ekle = (i, j, val) => { A[i * W + j - i + BW] += val; }; // i >= j
    const kosegen = (a, xx, yy, zz, xy, xz, yz) => { const p = 3 * a * W + BW; A[p] += xx; A[p + W] += yy; A[p + 2 * W] += zz; A[p + W - 1] += xy; A[p + 2 * W - 2] += xz; A[p + 2 * W - 1] += yz; };
    const blok = (a, b, xx, yy, zz, xy, xz, yz) => { // a >= b düğüm
      const i = 3 * a, j = 3 * b;
      ekle(i, j, xx); ekle(i + 1, j + 1, yy); ekle(i + 2, j + 2, zz); ekle(i + 1, j, xy); ekle(i + 2, j, xz); ekle(i + 2, j + 1, yz);
      if (a !== b) { ekle(i, j + 1, xy); ekle(i, j + 2, xz); ekle(i + 1, j + 2, yz); }
    };
    for (let i = 2; i < N; i++) {
      const j = 3 * i, q = 6 * i, mi = m[i] * ih2;
      const ax = X[j] - xn[j] - h * v[j], ay = X[j + 1] - xn[j + 1] - h * v[j + 1], az = X[j + 2] - xn[j + 2] - h * v[j + 2];
      const wx = (X[j] - xn[j]) * ih - u[j], wy = (X[j + 1] - xn[j + 1]) * ih - u[j + 1], wz = (X[j + 2] - xn[j + 2]) * ih - u[j + 2];
      const dx = D[q] * wx + D[q + 3] * wy + D[q + 4] * wz, dy = D[q + 3] * wx + D[q + 1] * wy + D[q + 5] * wz, dz = D[q + 4] * wx + D[q + 5] * wy + D[q + 2] * wz;
      E += 0.5 * mi * (ax * ax + ay * ay + az * az) + 0.5 * h * (dx * wx + dy * wy + dz * wz) - f[j] * X[j] - f[j + 1] * X[j + 1] - f[j + 2] * X[j + 2];
      if (tam) {
        g[j] += mi * ax + dx - f[j]; g[j + 1] += mi * ay + dy - f[j + 1]; g[j + 2] += mi * az + dz - f[j + 2];
        kosegen(i, mi + D[q] * ih, mi + D[q + 1] * ih, mi + D[q + 2] * ih, D[q + 3] * ih, D[q + 4] * ih, D[q + 5] * ih);
      }
    }
    if (this.pim) {
      const p = this.pim, j = 3 * p.i, q = [X[j] - p.x, X[j + 1] - p.y, X[j + 2] - p.z];
      E += 0.5 * p.K * (q[0] * q[0] + q[1] * q[1] + q[2] * q[2]);
      if (tam) { for (let k = 0; k < 3; k++) g[j + k] += p.K * q[k]; blok(p.i, p.i, p.K, p.K, p.K, 0, 0, 0); }
    }
    if (this.daya) { // kamış bir yere yaslandı: o nokta sert yüzeyin ötesine geçemez, dip ilerledikçe kamış yay olur
      const { i, p, n } = this.daya, j = 3 * i, s = (X[j] - p[0]) * n[0] + (X[j + 1] - p[1]) * n[1] + (X[j + 2] - p[2]) * n[2], K = 400;
      if (s > 0) { E += 0.5 * K * s * s; if (tam) { for (let k = 0; k < 3; k++) g[j + k] += K * s * n[k]; blok(i, i, K * n[0] * n[0], K * n[1] * n[1], K * n[2] * n[2], K * n[0] * n[1], K * n[0] * n[2], K * n[1] * n[2]); } }
    }
    // boyuna yaylar
    const EA = this.EA;
    for (let i = 1; i < N - 1; i++) {
      if (i === IGNE && !this.bagli) continue;
      const a = 3 * i, c = a + 3, dx = X[c] - X[a], dy = X[c + 1] - X[a + 1], dz = X[c + 2] - X[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9, l0 = L0[i], e = l - l0;
      let F, K; // gerginlik ve boyuna sertlik
      if (i < R) { K = 4e5; F = K * e + this.Tuc; E += 0.5 * K * e * e + this.Tuc * l; } // Tuc: halkalardan geçen ip kamışı sıkıştırır
      else if (i < KUR) {
        const T0 = this.T0; // kurşunun ağırlığı misinayı hep çeker: boşluk kıvrılmaz, kurşun yetişene kadar düz durur
        if (e <= 0) { if (T0) { K = 0.5 * T0 / l0; F = T0 + K * e; } else { K = 12; F = K * e; } } else { K = EA / l0; F = T0 + K * e; }
        E += T0 * e + 0.5 * K * e * e;
        if (i === R && F > Tlim) { /* yalnız makineye en yakın parça kayar */ E -= 0.5 * (F - Tlim) ** 2 / K; F = Tlim; K *= 1e-4; }
      } else if (i <= IGNE) { if (e <= 0) continue; K = (i === IGNE ? 300 : 250) / l0; F = K * e; E += 0.5 * K * e * e; }
      else { K = 2e4; F = K * e; E += 0.5 * K * e * e; }
      if (!tam) continue;
      const ux = dx / l, uy = dy / l, uz = dz / l, kg = Math.max(0, F / l), q = K - kg;
      if (i > 1) { g[a] -= F * ux; g[a + 1] -= F * uy; g[a + 2] -= F * uz; }
      g[c] += F * ux; g[c + 1] += F * uy; g[c + 2] += F * uz;
      const xx = kg + q * ux * ux, yy = kg + q * uy * uy, zz = kg + q * uz * uz, xy = q * ux * uy, xz = q * ux * uz, yz = q * uy * uz;
      if (i > 1) {
        kosegen(i, xx, yy, zz, xy, xz, yz);
        const p = c * W + BW - 3; // komşu düğüm bloğu
        A[p] -= xx; A[p + 1] -= xy; A[p + 2] -= xz; A[p + W - 1] -= xy; A[p + W] -= yy; A[p + W + 1] -= yz; A[p + 2 * W - 2] -= xz; A[p + 2 * W - 1] -= yz; A[p + 2 * W] -= zz;
      }
      kosegen(i + 1, xx, yy, zz, xy, xz, yz);
    }
    // eğilme: B/l^3 |x(i-1) - 2x(i) + x(i+1)|²
    const lp = this.L / NL, kIp = (s.ipVeri ?? IPLER[s.ip]).B / Math.max(lp, 0.01) ** 3;
    for (let i = 1; i < N - 1; i++) {
      if (i === R || i === KUR || i === IGNE || i === IGNE + 1) continue;
      let K, bn = 0;
      if (i < R) { K = this.B[i] / this.lk ** 3; bn = this.s.icSonum * ih; }
      else if (i < KUR) K = kIp;
      else if (i < IGNE) K = 1e-3;
      else { K = 0.55 * this.balik.kg * this.balik.boy / (this.balik.boy / 4) ** 3 * 0.12; bn = 0.012 * ih; }
      const a = 3 * i - 3, b = 3 * i, c = 3 * i + 3, Kt = K * (1 + bn);
      for (let k = 0; k < 3; k++) {
        const d = X[a + k] - 2 * X[b + k] + X[c + k] - this.rot[b + k], d0 = xn[a + k] - 2 * xn[b + k] + xn[c + k] - this.rot[b + k];
        E += 0.5 * K * d * d + 0.5 * K * bn * (d - d0) * (d - d0);
        if (!tam) continue;
        const q = K * d + K * bn * (d - d0);
        g[a + k] += q; g[b + k] -= 2 * q; g[c + k] += q;
        const pa = (a + k) * W + BW, pb = pa + 3 * W, pc = pb + 3 * W;
        A[pa] += Kt; A[pb] += 4 * Kt; A[pc] += Kt; A[pb - 3] -= 2 * Kt; A[pc - 3] -= 2 * Kt; A[pc - 6] += Kt;
      }
    }
    const tv = (this.tekneY - this.tekneYn);
    for (const c of this.temaslar) {
      const a = 3 * c.a, b = 3 * c.c, tek = c.a === c.c, wa = 1 - c.t, wb = tek ? 0 : c.t;
      const px = X[a] * wa + X[b] * wb, py = X[a + 1] * wa + X[b + 1] * wb, pz = X[a + 2] * wa + X[b + 2] * wb;
      const o = c.o + (px - c.x0) * c.nx + (py - c.y0) * c.ny + (pz - c.z0) * c.nz;
      const kn = o < 0 ? c.k : 0, fr = c.fr;
      if (!kn && !fr) { c.N = 0; continue; }
      const sx = px - xn[a] * wa - xn[b] * wb, sy = py - xn[a + 1] * wa - xn[b + 1] * wb - (tek ? 0 : tv), sz = pz - xn[a + 2] * wa - xn[b + 2] * wb, sn = sx * c.nx + sy * c.ny + sz * c.nz;
      const tx = sx - sn * c.nx, ty = sy - sn * c.ny, tz = sz - sn * c.nz, r = fr * ih;
      E += 0.5 * kn * o * o + 0.5 * r * (tx * tx + ty * ty + tz * tz);
      c.N = -kn * o;
      if (!tam) continue;
      const gx = kn * o * c.nx + r * tx, gy = kn * o * c.ny + r * ty, gz = kn * o * c.nz + r * tz, q = kn - r;
      const xx = r + q * c.nx * c.nx, yy = r + q * c.ny * c.ny, zz = r + q * c.nz * c.nz, xy = q * c.nx * c.ny, xz = q * c.nx * c.nz, yz = q * c.ny * c.nz;
      const kat = (i, j, w) => blok(i, j, xx * w, yy * w, zz * w, xy * w, xz * w, yz * w);
      g[a] += gx * wa; g[a + 1] += gy * wa; g[a + 2] += gz * wa; kat(c.a, c.a, wa * wa);
      if (!tek) { g[b] += gx * wb; g[b + 1] += gy * wb; g[b + 2] += gz * wb; kat(c.c, c.c, wb * wb); kat(c.c, c.a, wa * wb); }
    }
    return E;
  }

  _coz() { // bant Cholesky; sonuç dx
    const { A, g, dx, N } = this, n = 3 * N;
    for (let i = 6; i < n; i++) {
      const j0 = i - BW < 6 ? 6 : i - BW, si = i * W + BW - i; let gt = -g[i], kos = A[si + i];
      for (let j = j0; j < i; j++) { // k her zaman j0'dan başlar: j - BW <= j0
        const sj = j * W + BW - j; let t = A[si + j];
        for (let k = j0; k < j; k++) t -= A[si + k] * A[sj + k];
        t /= A[sj + j]; A[si + j] = t; kos -= t * t; gt -= t * dx[j];
      }
      dx[i] = gt / (A[si + i] = Math.sqrt(kos > 1e-12 ? kos : 1e-12));
    }
    for (let i = n - 1; i >= 6; i--) {
      let t = dx[i]; const u = Math.min(n - 1, i + BW);
      for (let k = i + 1, p = k * W + BW - 1; k <= u; k++, p += W - 1) t -= A[p] * dx[k];
      dx[i] = t / A[i * W + BW];
    }
  }

  adim(h) {
    const { x, xn, v, dx, s, NL, KUR } = this, ip = s.ipVeri ?? IPLER[s.ip], n = 3 * this.N;
    // makine: sarma ipi kısaltır; yük arttıkça kol ağırlaşır; kalama aşılırsa ip verir
    const kalamaN = s.kalama * G;
    let dL = 0;
    if (this.sarma > 0 && !this.acik && this.L > 0.35) dL = -Math.min(this.L - 0.35, this.sarma * 1.1 * Math.max(0, 1 - this.T / 60) * h);
    if (this.topla > 0 && this.L > 0.3) dL -= Math.min(this.L - 0.3, this.topla * h);
    if (this.verme > 0) dL += this.verme * h;
    this.L += dL;
    this._boylar();
    this.L0[R] += dL; // sarılan ip makine ucundan eksilir
    this.zaman += h;
    xn.set(x);
    this.EA = Math.min(ip.EA, (this.parcaK ??= 40000) * this.L / NL); // kısa misinada parça sertliği sınırlanır: çözüm dağılmaz, sert sallamada bile uzama milimetreliktir
    this._kuvvet(h);
    this._sap();
    this._temasBul(h);
    const Tlim = this.acik ? (this.L < this.enUzun ? 0.02 : 4) : (this.kay ??= 0) >= KAY_SURE ? this.sinirN ?? kalamaN : this.pim ? (this.sinirN ?? kalamaN) * (1.3 - 0.3 * this.kay / KAY_SURE) : Infinity; /* balık takılıyken kalama yükü baştan sınırlar: kamış yay gibi kurulup boşalmaz */ // makara duruyorken bir anlık savrulma ip çekemez: kalama ancak yük sürerse döner
    // ilk tahmin
    const X = this.x;
    for (let i = 6; i < n; i++) X[i] = this.xh[i];
    if (!this._den) this._den = new Float64Array(X.length);
    const den = this._den;
    let it = 0;
    for (let tur = 0; tur < 4; tur++) {
     if (tur && !this._delindi()) break;
     let E0 = this._enerji(X, h, Tlim, true);
     for (let ic = 0; ic < s.iterasyon; ic++) {
      it++;
      this._coz();
      let enb = 0, eg = 0; for (let i = 6; i < n; i++) { enb = Math.max(enb, Math.abs(dx[i])); eg += dx[i] * this.g[i]; }
      let a = 1, hazir = false; den.set(X);
      for (let q = 0; q < 8; q++) {
        for (let i = 6; i < n; i++) den[i] = X[i] + a * dx[i];
        if (enb < 1e-5) { hazir = false; break; }
        const E = this._enerji(den, h, Tlim, true); // kabul edilirse bir sonraki turun matrisi de budur: aynı nokta iki kez hesaplanmaz
        if (E <= E0 + 1e-4 * a * eg + 1e-10 * Math.abs(E0)) { E0 = E; hazir = true; break; }
        a *= 0.5; hazir = false;
      }
      for (let i = 6; i < n; i++) X[i] = den[i];
      if (enb * a < 2e-6) break;
      if (!hazir && ic + 1 < s.iterasyon) E0 = this._enerji(X, h, Tlim, true);
     }
    }
    this.sonIt = it;
    for (let i = 0; i < n; i++) v[i] = (X[i] - xn[i]) / h;
    // güvenlik: ip hiçbir yerde 25 m/sn'yi geçemez (gerçek kırbaçta da hava bunu hızla keser)
    for (let i = R + 1; i < this.N; i++) { const j = 3 * i, q = Math.hypot(v[j], v[j + 1], v[j + 2]); if (q > this.hizSinir) { const k = this.hizSinir / q; v[j] *= k; v[j + 1] *= k; v[j + 2] *= k; } }
    // temas baskısını sakla
    this.yN.fill(0); this.segN.fill(0);
    if (this.temaslar.length) this._enerji(X, h, Tlim, false);
    for (const c of this.temaslar) if (c.a === c.c) this.yN[c.a] = c.N; else { this.segN[c.id] = c.N; if (c.a > this.IGNE) this.yN[c.a] += c.N; }
    // kalama / açık tel: sınırı aşan uzama ip verme sayılır
    const a = 3 * R, l0 = this.L0[R], top = Math.hypot(x[a + 3] - x[a], x[a + 4] - x[a + 1], x[a + 5] - x[a + 2]);
    const ver = Math.max(0, top / (1 + Math.max(0, Tlim - this.T0) / this.EA) - l0);
    this.L += ver; this.L0[R] += ver; this.verilen = ver; this.verHiz = (this.verHiz || 0) * 0.98 + ver / h * 0.02;
    if (ver > 0 || dL) this._yay();
    const T = Math.min(Tlim, Math.max(0, this.T0 + (top > l0 ? (top - l0) / l0 * this.EA : (top - l0) / l0 * this.T0 / 2)));
    this.Tuc += (Math.min(T, 60) - this.Tuc) * h / 0.5; // halkalardan kamışa binen yük; yavaş izlenir, yoksa titrer
    if (this.acik) this.kay = 0; else { const s = this.sinirN ?? kalamaN; this.ort = (this.ort ?? 0) + (Math.min(T, s * 3) - (this.ort ?? 0)) * Math.min(1, h / 0.06); this.kay = this.ort > s ? Math.min(KAY_SURE + 0.05, this.kay + h * Math.max(1, (this.ort / s) ** 2)) : ver > 0 && this.kay >= KAY_SURE ? this.kay : Math.max(0, this.kay - h); }
    this.T += (T - this.T) * 0.1;     // gösterge ve kol
    this.tekneYn = this.tekneY;
    if (this.T > ip.kopma) this.koptu = true;
  }

  // düğümleri ipin üstünde kaydırıp eşit aralığa getirir: ipin şekli ve hızı değişmez, yalnız işaret noktaları kayar
  _yay() {
    const { x, v, L0, NL, KUR } = this, lp = this.L / NL;
    if (!this._yx) { this._yx = new Float64Array(3 * (NL + 1)); this._yv = new Float64Array(3 * (NL + 1)); }
    const { _yx, _yv } = this;
    _yx.set(x.subarray(3 * R, 3 * KUR + 3)); _yv.set(v.subarray(3 * R, 3 * KUR + 3));
    let q = 0, s0 = 0;
    for (let i = 1; i < NL; i++) {
      const hedef = lp * i;
      while (q < NL - 1 && s0 + L0[R + q] < hedef) { s0 += L0[R + q]; q++; }
      const t = kis((hedef - s0) / L0[R + q], 0, 1), j = 3 * (R + i), k = 3 * q;
      for (let c = 0; c < 3; c++) { x[j + c] = _yx[k + c] + (_yx[k + 3 + c] - _yx[k + c]) * t; v[j + c] = _yv[k + c] + (_yv[k + 3 + c] - _yv[k + c]) * t; }
    }
    for (let i = R; i < KUR; i++) L0[i] = lp;
  }

  gerginlik(i) { const a = 3 * i, l = Math.hypot(this.x[a + 3] - this.x[a], this.x[a + 4] - this.x[a + 1], this.x[a + 5] - this.x[a + 2]); return Math.max(0, (l / this.L0[i] - 1) * this.EA); }
  dugum(i) { return [this.x[3 * i], this.x[3 * i + 1], this.x[3 * i + 2]]; }
  static get UC() { return R; }
}
