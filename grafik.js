// ada: uzak adaların ayrıntısı (1 = tam); sadeMalzeme: teknede hafif ışık hesabı
// Grafik seviyesi: yalnız görüntüyü değiştirir. Misina, balık, kol ve ses her seviyede aynıdır.
// mp: çizilen en çok nokta (milyon); golge/yansima: doku boyu (0 = yok), Kare: kaç çizimde bir yenilenir; sinir: en çok çizim (0 = ekran hızı)
// 20 kademe: her adımda bir iki şey artar. Çift kademeler eski 1–10'un karşılığıdır (yeni = eski × 2).
export const SEVIYELER = [null,
  { ad: 'En hafif', ada: 0.3, sadeMalzeme: true, mp: 0.26, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 0, zerre: 0, insanKare: 4, sinir: 30, ipKalin: 1.6 },
  { ad: 'Çok hafif', ada: 0.3, sadeMalzeme: true, mp: 0.36, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 0, zerre: 0, insanKare: 3, sinir: 30, ipKalin: 1.5 },
  { ad: 'Hafif', ada: 0.35, sadeMalzeme: true, mp: 0.45, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 2, zerre: 0, insanKare: 3, sinir: 30, ipKalin: 1.4 },
  { ad: 'Hafif +', ada: 0.35, sadeMalzeme: true, mp: 0.55, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 3, zerre: 0, insanKare: 2, sinir: 30, ipKalin: 1.35 },
  { ad: 'Düşük', ada: 0.45, sadeMalzeme: true, mp: 0.65, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 3, zerre: 20, insanKare: 2, sinir: 40, ipKalin: 1.3 },
  { ad: 'Düşük +', ada: 0.45, sadeMalzeme: true, mp: 0.75, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 4, zerre: 40, insanKare: 2, sinir: 40, ipKalin: 1.25 },
  { ad: 'Dengeli', ada: 0.5, sadeMalzeme: true, mp: 0.85, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 4, zerre: 60, insanKare: 2, sinir: 60, ipKalin: 1.2 },
  { ad: 'Dengeli +', ada: 0.5, sadeMalzeme: true, mp: 0.95, golge: 0, golgeKare: 0, yansima: 128, yansimaKare: 4, hafifInsan: true, marti: 5, zerre: 80, insanKare: 1, sinir: 60, ipKalin: 1.15 },
  { ad: 'Orta', ada: 0.65, sadeMalzeme: true, mp: 1.05, golge: 0, golgeKare: 0, yansima: 160, yansimaKare: 4, hafifInsan: true, marti: 6, zerre: 100, insanKare: 1, sinir: 60, ipKalin: 1.1 },
  { ad: 'Orta +', ada: 0.65, sadeMalzeme: true, mp: 1.2, golge: 512, golgeKare: 10, yansima: 192, yansimaKare: 4, hafifInsan: true, marti: 7, zerre: 120, insanKare: 1, sinir: 60, ipKalin: 1.05 },
  { ad: 'Normal', ada: 0.75, sadeMalzeme: true, mp: 1.32, golge: 640, golgeKare: 9, yansima: 224, yansimaKare: 4, hafifInsan: true, marti: 7, zerre: 140, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Normal +', ada: 0.75, sadeMalzeme: false, mp: 1.45, golge: 768, golgeKare: 8, yansima: 256, yansimaKare: 3, hafifInsan: true, marti: 8, zerre: 160, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'İyi', ada: 0.9, sadeMalzeme: false, mp: 1.6, golge: 896, golgeKare: 7, yansima: 288, yansimaKare: 3, hafifInsan: true, marti: 9, zerre: 190, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'İyi +', ada: 0.9, sadeMalzeme: false, mp: 1.8, golge: 1024, golgeKare: 6, yansima: 320, yansimaKare: 3, hafifInsan: true, marti: 10, zerre: 220, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Yüksek', ada: 1, sadeMalzeme: false, mp: 2.05, golge: 1024, golgeKare: 5, yansima: 352, yansimaKare: 3, hafifInsan: true, marti: 11, zerre: 250, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Yüksek +', ada: 1, sadeMalzeme: false, mp: 2.3, golge: 1024, golgeKare: 4, yansima: 384, yansimaKare: 2, hafifInsan: false, marti: 12, zerre: 280, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Çok yüksek', ada: 1, sadeMalzeme: false, mp: 2.8, golge: 1280, golgeKare: 4, yansima: 448, yansimaKare: 2, hafifInsan: false, marti: 13, zerre: 310, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Çok yüksek +', ada: 1, sadeMalzeme: false, mp: 3.3, golge: 1536, golgeKare: 4, yansima: 512, yansimaKare: 2, hafifInsan: false, marti: 14, zerre: 340, insanKare: 1, sinir: 0, ipKalin: 1 },
  { ad: 'Ultra', ada: 1, sadeMalzeme: false, mp: 4.1, golge: 1792, golgeKare: 3, yansima: 640, yansimaKare: 2, hafifInsan: false, marti: 15, zerre: 380, insanKare: 1, sinir: 0, ipKalin: 1 },
  { ad: 'Ultra +', ada: 1, sadeMalzeme: false, mp: 5, golge: 2048, golgeKare: 2, yansima: 768, yansimaKare: 1, hafifInsan: false, marti: 16, zerre: 420, insanKare: 1, sinir: 0, ipKalin: 1 },
];
export const OLCUM = 3; // ölçüm yöntemi değişince artar: eskiden kendiliğinden seçilmiş kademe bir kez yeniden ölçülür
export const EN_COK = 20, VARSAYILAN = 8; // ölçüm bitene kadar hafif başla: zayıf cihaz da zorlanmasın
const ESKI = [0, 2, 4, 6, 8, 9]; // 3.5.0 ve öncesinin 5 kademesi
export const COZUNURLUK = [0, 540, 720, 900, 1080, 1440, 9999]; // satır sayısı; 0 = seviyeye göre, 9999 = ekranın tamamı
let kayit = {};
try {
  kayit = JSON.parse(localStorage.getItem('balik-grafik4')) ?? null;
  if (!kayit) { // 10 kademeli kayıt ikiyle çarpılır: oyuncunun gördüğü değişmez
    kayit = JSON.parse(localStorage.getItem('balik-grafik3')) ?? null;
    if (!kayit) { kayit = JSON.parse(localStorage.getItem('balik-grafik2')) ?? {}; kayit.secili = ESKI[kayit.secili] || 0; kayit.oto = 0; }
    kayit.secili = kayit.secili * 2 || 0; kayit.oto = kayit.oto * 2 || 0;
  }
} catch { /* bozuk kayıt: baştan */ }
const gecerli = (n) => Number.isInteger(n) && n >= 1 && n <= EN_COK;
kayit ??= {};
const secili = gecerli(kayit.secili) ? kayit.secili : 0; // 0 = oyuncu henüz seçmedi
// oyuncunun tek tek değiştirdikleri: seviyenin üstüne yazılır
const OZEL = { ada: [0.3, 1], uzak: [0.3, 6], sadeMalzeme: [0, 1], golge: [0, 2048], yansima: [0, 768], hafifInsan: [0, 1], marti: [0, 16], zerre: [0, 420], sinir: [0, 60], ipKalin: [0.8, 2] };
const ozel = {};
for (const [k, [a, b]] of Object.entries(OZEL)) { const v = kayit.ozel?.[k]; if (typeof v === 'boolean' || (Number.isFinite(v) && v >= a && v <= b)) ozel[k] = v; }

// telefon ile bilgisayar aynı kademede aynı şeyi çizmez: telefonda uzaktaki ada, kuş, gölge ve yansıma küçük ekranda seçilmez, ama ısıtır ve pili yer
const TELEFON = (matchMedia('(hover: none) and (pointer: coarse)').matches || /[?&]dokun/.test(location.search));
// Üst kademeler tavana takılıp aynı kalmasın: 13'ten sonrası da her adımda biraz artar, telefonun kaldıracağı kadar
const basamak = (n, l) => { let v = l[0][1]; for (const [k, d] of l) if (n >= k) v = d; return v; };
const yumusak = (n, l) => { for (let i = 1; i < l.length; i++) if (n <= l[i][0]) { const [a, p] = l[i - 1], [b, q] = l[i]; return p + (q - p) * (n - a) / (b - a); } return l[l.length - 1][1]; };
const telefonca = (d, n) => Object.assign(d, { ada: basamak(n, [[1, 0.3], [3, 0.35], [5, 0.45], [7, 0.5], [16, 0.6], [19, 0.7]]), mp: n <= 13 ? d.mp : yumusak(n, [[13, 1.6], [16, 1.85], [20, 2.4]]), marti: Math.ceil(d.marti / 2), sadeMalzeme: true, hafifInsan: true },
  d.yansima && { yansima: n <= 12 ? d.yansima : basamak(n, [[13, 256], [15, 288], [17, 320], [19, 384]]), yansimaKare: n >= 18 ? 3 : 4 },
  d.golge && { golge: basamak(n, [[10, 512], [12, 640], [14, 768], [17, 896], [19, 1024]]), golgeKare: basamak(n, [[10, 11], [12, 10], [14, 9], [17, 8], [19, 7]]) }, !d.sinir && { sinir: 60 });
// uzak: ekranda yarıçapı bundan küçük kalan parça çizilmez (720 satırlık ekranda nokta). Telefonun ekranı küçüktür, aynı nokta daha az seçilir: eşik yüksek
const uzakEsik = (n) => (TELEFON ? yumusak(n, [[1, 4.5], [4, 3.8], [8, 2.8], [12, 2], [16, 1.4], [20, 0.8]]) : yumusak(n, [[1, 2.6], [6, 2], [12, 1.4], [16, 0.9], [20, 0.5]]));
export const grafik = {
  telefon: TELEFON,
  get zayif() { return this.seviye <= (TELEFON ? 6 : 3); }, // ekran aletleri ve balık dokusu hafifler
  secili, ozel,
  oto: gecerli(kayit.oto) ? kayit.oto : 0, // ilk açılışta cihaza göre ölçülüp bulunan seviye; oyuncu seçince geçersiz
  otoGpu: String(kayit.otoGpu ?? ''),
  olcum: kayit.olcum | 0,
  kare: !!kayit.kare,
  gpu: '',
  yazilim: false, // tarayıcı ekran kartını kullanmıyor
  coz: COZUNURLUK.includes(kayit.coz) ? kayit.coz : 0,
  kis: 1, // kasınca çözünürlük geçici olarak bu orana iner
  seviye: secili || (gecerli(kayit.oto) ? kayit.oto : VARSAYILAN),
  _d: null,
  get d() {
    if (this._d) return this._d;
    const d = { ...SEVIYELER[this.seviye] }; if (TELEFON) telefonca(d, this.seviye); d.uzak = uzakEsik(this.seviye); d.suSik = !TELEFON ? 1 : this.seviye <= 4 ? 0.64 : this.seviye <= 9 ? 0.8 : 1; Object.assign(d, this.ozel);
    if (this.tut) { const g = this.tut.golge && !d.golge; Object.assign(d, { sadeMalzeme: this.tut.sadeMalzeme, hafifInsan: this.tut.hafifInsan, ada: this.tut.ada }, g && { golge: 512, golgeKare: 12 }); }
    d.golgeKare ||= 8; d.yansimaKare ||= 4;
    return (this._d = d);
  },
  get kat() { return Math.ceil(this.seviye / 2); }, // 1–10: ayrıntı eşikleri iki kademede bir değişir
  yenile() { this._d = null; },
  // oyun sürerken kendiliğinden inince malzeme türü ve gölgenin varlığı değişmez: değişirse bütün programlar yeniden derlenir, oyun 2-3 sn donar.
  // Çözünürlük, yansıma, gölge boyu, kuş, kare sınırı hemen iner; kalanı sonraki açılışta uygulanır
  tut: null,
  tutar() { const { sadeMalzeme, hafifInsan, ada, golge } = this.d; this.tut = { sadeMalzeme, hafifInsan, ada, golge: golge > 0 }; },
  get ozelMi() { return Object.keys(this.ozel).length > 0; },
  ozelSil() { this.ozel = {}; this._d = null; },
  sakla() { try { localStorage.setItem('balik-grafik4', JSON.stringify({ secili: this.secili, oto: this.oto, otoGpu: this.otoGpu, olcum: this.olcum, kare: this.kare, coz: this.coz, ozel: this.ozel })); } catch { /* gizli pencere */ } },
  // oyuncu hiçbir şey seçmediyse ve bu ekran kartı daha önce ölçülmediyse ölçmek gerekir
  get otoGerek() { return !this.secili && !this.ozelMi && !this.coz && !this.yazilim && !(this.oto && this.otoGpu === this.gpu && this.olcum === OLCUM); },
  tani(gl) {
    const e = gl.getExtension('WEBGL_debug_renderer_info');
    const ham = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
    this.gpu = (ham.match(/ANGLE \([^,]+, ([^,(]+(?:\([^)]*\))?[^,(]*)/)?.[1] ?? ham).replace(/\(0x[0-9a-f]+\)|Direct3D.*|\((?:R|TM)\)/gi, '').trim();
    this.yazilim = /swiftshader|llvmpipe|basic render|software/i.test(ham);
    if (this.yazilim && !this.secili) { this.seviye = 1; this._d = null; }
  },
};
