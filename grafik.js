// ada: uzak adaların ayrıntısı (1 = tam); sadeMalzeme: teknede hafif ışık hesabı
// Grafik seviyesi: yalnız görüntüyü değiştirir. Misina, balık, kol ve ses her seviyede aynıdır.
// mp: çizilen en çok nokta (milyon); golge/yansima: doku boyu (0 = yok), Kare: kaç çizimde bir yenilenir; sinir: en çok çizim (0 = ekran hızı)
export const SEVIYELER = [null,
  { ad: 'En hafif', ada: 0.3, sadeMalzeme: true, mp: 0.36, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 0, zerre: 0, insanKare: 3, sinir: 30, ipKalin: 1.5 },
  { ad: 'Çok düşük', ada: 0.35, sadeMalzeme: true, mp: 0.55, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 3, zerre: 0, insanKare: 2, sinir: 30, ipKalin: 1.35 },
  { ad: 'Düşük', ada: 0.45, sadeMalzeme: true, mp: 0.75, golge: 0, golgeKare: 0, yansima: 0, yansimaKare: 0, hafifInsan: true, marti: 4, zerre: 40, insanKare: 2, sinir: 45, ipKalin: 1.25 },
  { ad: 'Ortanın altı', ada: 0.5, sadeMalzeme: true, mp: 0.95, golge: 0, golgeKare: 0, yansima: 128, yansimaKare: 4, hafifInsan: true, marti: 5, zerre: 80, insanKare: 1, sinir: 60, ipKalin: 1.15 },
  { ad: 'Orta', ada: 0.65, sadeMalzeme: true, mp: 1.2, golge: 512, golgeKare: 10, yansima: 192, yansimaKare: 4, hafifInsan: true, marti: 7, zerre: 120, insanKare: 1, sinir: 60, ipKalin: 1.05 },
  { ad: 'Normal', ada: 0.75, sadeMalzeme: false, mp: 1.45, golge: 768, golgeKare: 8, yansima: 256, yansimaKare: 3, hafifInsan: true, marti: 8, zerre: 160, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'İyi', ada: 0.9, sadeMalzeme: false, mp: 1.8, golge: 1024, golgeKare: 6, yansima: 320, yansimaKare: 3, hafifInsan: true, marti: 10, zerre: 220, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Yüksek', ada: 1, sadeMalzeme: false, mp: 2.3, golge: 1024, golgeKare: 4, yansima: 384, yansimaKare: 2, hafifInsan: false, marti: 12, zerre: 280, insanKare: 1, sinir: 60, ipKalin: 1 },
  { ad: 'Çok yüksek', ada: 1, sadeMalzeme: false, mp: 3.3, golge: 1536, golgeKare: 4, yansima: 512, yansimaKare: 2, hafifInsan: false, marti: 14, zerre: 340, insanKare: 1, sinir: 0, ipKalin: 1 },
  { ad: 'Ultra', ada: 1, sadeMalzeme: false, mp: 5, golge: 2048, golgeKare: 2, yansima: 768, yansimaKare: 1, hafifInsan: false, marti: 16, zerre: 420, insanKare: 1, sinir: 0, ipKalin: 1 },
];
export const EN_COK = 10, VARSAYILAN = 4; // ölçüm bitene kadar hafif başla: zayıf cihaz da zorlanmasın
const ESKI = [0, 2, 4, 6, 8, 9]; // 3.5.0 ve öncesinin 5 kademesi
export const COZUNURLUK = [0, 540, 720, 900, 1080, 1440, 9999]; // satır sayısı; 0 = seviyeye göre, 9999 = ekranın tamamı
let kayit = {};
try {
  kayit = JSON.parse(localStorage.getItem('balik-grafik3')) ?? null;
  if (!kayit) { kayit = JSON.parse(localStorage.getItem('balik-grafik2')) ?? {}; kayit.secili = ESKI[kayit.secili] || 0; kayit.oto = 0; }
} catch { /* bozuk kayıt: baştan */ }
const gecerli = (n) => Number.isInteger(n) && n >= 1 && n <= EN_COK;
kayit ??= {};
const secili = gecerli(kayit.secili) ? kayit.secili : 0; // 0 = oyuncu henüz seçmedi
// oyuncunun tek tek değiştirdikleri: seviyenin üstüne yazılır
const OZEL = { ada: [0.35, 1], sadeMalzeme: [0, 1], golge: [0, 2048], yansima: [0, 768], hafifInsan: [0, 1], marti: [0, 16], zerre: [0, 420], sinir: [0, 60], ipKalin: [0.8, 2] };
const ozel = {};
for (const [k, [a, b]] of Object.entries(OZEL)) { const v = kayit.ozel?.[k]; if (typeof v === 'boolean' || (Number.isFinite(v) && v >= a && v <= b)) ozel[k] = v; }

export const grafik = {
  secili, ozel,
  oto: gecerli(kayit.oto) ? kayit.oto : 0, // ilk açılışta cihaza göre ölçülüp bulunan seviye; oyuncu seçince geçersiz
  otoGpu: String(kayit.otoGpu ?? ''),
  kare: !!kayit.kare,
  gpu: '',
  yazilim: false, // tarayıcı ekran kartını kullanmıyor
  coz: COZUNURLUK.includes(kayit.coz) ? kayit.coz : 0,
  kis: 1, // kasınca çözünürlük geçici olarak bu orana iner
  seviye: secili || (gecerli(kayit.oto) ? kayit.oto : VARSAYILAN),
  _d: null,
  get d() {
    if (this._d) return this._d;
    const d = { ...SEVIYELER[this.seviye], ...this.ozel };
    d.golgeKare ||= 8; d.yansimaKare ||= 4;
    return (this._d = d);
  },
  yenile() { this._d = null; },
  get ozelMi() { return Object.keys(this.ozel).length > 0; },
  ozelSil() { this.ozel = {}; this._d = null; },
  sakla() { try { localStorage.setItem('balik-grafik3', JSON.stringify({ secili: this.secili, oto: this.oto, otoGpu: this.otoGpu, kare: this.kare, coz: this.coz, ozel: this.ozel })); } catch { /* gizli pencere */ } },
  // oyuncu hiçbir şey seçmediyse ve bu ekran kartı daha önce ölçülmediyse ölçmek gerekir
  get otoGerek() { return !this.secili && !this.ozelMi && !this.coz && !this.yazilim && !(this.oto && this.otoGpu === this.gpu); },
  tani(gl) {
    const e = gl.getExtension('WEBGL_debug_renderer_info');
    const ham = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
    this.gpu = (ham.match(/ANGLE \([^,]+, ([^,(]+(?:\([^)]*\))?[^,(]*)/)?.[1] ?? ham).replace(/\(0x[0-9a-f]+\)|Direct3D.*|\((?:R|TM)\)/gi, '').trim();
    this.yazilim = /swiftshader|llvmpipe|basic render|software/i.test(ham);
    if (this.yazilim && !this.secili) { this.seviye = 1; this._d = null; }
  },
};
