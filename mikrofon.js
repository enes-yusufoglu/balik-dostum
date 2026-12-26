// Mikrofon: izin isteme, açma kapama, cihaz seçimi ve sesin temizlenmesi.
// Tarayıcı yankıyı ve gürültüyü siler; buradaki kapı da konuşma aralarında deniz, vantilatör ve makara sesini kısar.
import { baglam } from './ses.js';
import { ayar, sakla } from './ayar.js';

const KAPI = `registerProcessor('kapi', class extends AudioWorkletProcessor {
  constructor() { super(); this.taban = 0.001; this.g = 1; this.acik = 0; }
  process([giris], [cikis]) {
    const a = giris[0], c = cikis[0];
    if (!a) return true;
    let e = 0; for (const x of a) e += x * x;
    e = Math.sqrt(e / a.length);
    const dt = a.length / sampleRate;
    // sessiz anların düzeyi: hızla iner, yavaş yükselir; konuşma bunun belirgin üstündedir
    this.taban = Math.min(0.012, Math.max(0.0004, e < this.taban ? this.taban + (e - this.taban) * 0.05 : this.taban * (1 + 0.15 * dt)));
    if (e > Math.max(0.003, this.taban * 2.2)) this.acik = 0.4;
    this.acik -= dt;
    const hedef = this.acik > 0 ? 1 : 0.1, once = this.g;
    this.g += (hedef - once) * Math.min(1, dt / (hedef > once ? 0.006 : 0.12));
    for (let i = 0; i < a.length; i++) c[i] = a[i] * (once + (this.g - once) * i / a.length);
    return true;
  }
});`;

export function mikrofonKur({ bildir, parcaDegisti, degisti }) {
  let akis = null, dugumler = null, odada = false, calisiyor = false, tekrar = false, izin = 'bilinmiyor', cihazlar = [], kapiHazir = null, seviye = 0, tut = 0;
  const istek = () => ayar.mik !== 0; // son seçim hatırlanır; ilk açılışta açık
  const veri = new Float32Array(512);
  const NASIL = 'Mikrofon bu sitede engelli. Adres çubuğunun solundaki simgeye dokun, Mikrofon için "İzin ver"i seç; kendiliğinden açılır.';

  // izin durumu değişince (adres çubuğundan açılınca) sayfa yenilemeden devam eder
  const izinOku = navigator.permissions?.query({ name: 'microphone' }).then((d) => {
    izin = d.state;
    d.onchange = () => { izin = d.state; if (izin === 'granted') { cihazOku(); esitle(); } degisti(); };
    degisti();
  }).catch(() => {}) ?? Promise.resolve();
  async function cihazOku() {
    const l = await navigator.mediaDevices?.enumerateDevices().catch(() => []) ?? [];
    cihazlar = l.filter((c) => c.kind === 'audioinput' && c.label && c.deviceId !== 'communications');
    degisti();
  }
  navigator.mediaDevices?.addEventListener?.('devicechange', cihazOku);

  async function al() {
    if (!navigator.mediaDevices?.getUserMedia) { izin = 'yok'; throw new Error('yok'); }
    const temel = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, voiceIsolation: true, channelCount: 1, sampleRate: 48000 };
    try {
      const a = await navigator.mediaDevices.getUserMedia({ audio: { ...temel, ...(ayar.mikCihaz ? { deviceId: { ideal: ayar.mikCihaz } } : {}) } });
      izin = 'granted'; cihazOku();
      return a;
    } catch (e) {
      if (e.name === 'NotAllowedError') { if (izin !== 'prompt') izin = 'denied'; bildir(izin === 'denied' ? NASIL : 'Mikrofon izni verilmedi. Arkadaşların seni duysun istersen Mikrofon düğmesine bas.', 8); }
      else bildir(e.name === 'NotFoundError' ? 'Mikrofon bulunamadı. Takıp yeniden dene.' : 'Mikrofon açılamadı. Başka bir program kullanıyor olabilir.', 6);
      throw e;
    } finally { degisti(); }
  }
  async function temizle(a) {
    const ses = baglam();
    kapiHazir ??= ses.audioWorklet.addModule(URL.createObjectURL(new Blob([KAPI], { type: 'text/javascript' })));
    await kapiHazir;
    const kaynak = ses.createMediaStreamSource(a), alt = ses.createBiquadFilter(), kapi = new AudioWorkletNode(ses, 'kapi', { outputChannelCount: [1], channelCount: 1, channelCountMode: 'explicit' });
    const analiz = ses.createAnalyser(), cikis = ses.createMediaStreamDestination();
    alt.type = 'highpass'; alt.frequency.value = 95; analiz.fftSize = 512; // masa titremesi ve uğultu
    kaynak.connect(alt).connect(kapi); kapi.connect(analiz); kapi.connect(cikis);
    return { kaynak, alt, kapi, analiz, parca: cikis.stream.getAudioTracks()[0] };
  }
  function birak() {
    akis?.getTracks().forEach((t) => { t.onended = null; t.stop(); });
    if (dugumler) { dugumler.kaynak.disconnect(); dugumler.alt.disconnect(); dugumler.kapi.disconnect(); dugumler.parca.stop(); }
    akis = dugumler = null; seviye = 0;
  }
  const parca = () => (dugumler && baglam().state === 'running' ? dugumler.parca : akis?.getAudioTracks()[0]) ?? null;

  // istenen durumla gerçek durumu eşitler; izin beklerken yapılan değişiklikler sıraya girer
  async function esitle() {
    if (calisiyor) { tekrar = true; return; }
    calisiyor = true;
    try {
      do {
        tekrar = false;
        const olmali = odada && istek();
        if (olmali && !akis) {
          const a = await al();
          if (!odada || !istek()) { a.getTracks().forEach((t) => t.stop()); continue; }
          akis = a;
          a.getAudioTracks()[0].contentHint = 'speech';
          a.getAudioTracks()[0].onended = () => { birak(); parcaDegisti(); degisti(); setTimeout(esitle, 800); }; // kulaklık çıktı: kalan mikrofona geç
          dugumler = await temizle(a).catch(() => null); // temizleme kurulamazsa ham ses gider
          if (dugumler) dugumler.parca.contentHint = 'speech';
          if (akis) { parcaDegisti(); bildir('Mikrofonun açık, tekne seni duyuyor.', 2.5); }
        } else if (!olmali && akis) { birak(); parcaDegisti(); }
      } while (tekrar);
    } catch { /* bildirildi */ }
    calisiyor = false; degisti();
  }

  return {
    parca, esitle,
    // sayfa açılınca bir kez izin sorar; mikrofon odaya girene kadar kapalı kalır
    async sor() {
      await izinOku;
      if (!istek() || odada || izin === 'denied') { degisti(); return; }
      if (izin === 'granted') { cihazOku(); return; }
      try { (await al()).getTracks().forEach((t) => t.stop()); if (!odada) bildir('Mikrofon hazır. Odaya girince açılır.', 3); } catch { /* bildirildi */ }
    },
    odada(v) { if (v !== odada) { odada = v; esitle(); degisti(); } },
    sec(ac) {
      ayar.mik = ac ? 1 : 0; sakla();
      if (odada) esitle(); else if (ac) this.sor();
      bildir(!ac ? 'Mikrofon kapalı.' : izin === 'denied' ? NASIL : odada ? 'Mikrofon açılıyor…' : 'Mikrofon odaya girince açılır.', izin === 'denied' && ac ? 9 : 2);
      degisti();
    },
    // engel kalkmış mı diye yeniden dener
    yenidenDene() { ayar.mik = 1; sakla(); if (odada) return esitle(); return al().then((a) => { a.getTracks().forEach((t) => t.stop()); bildir('Mikrofon hazır. Odaya girince açılır.', 3); }).catch(() => {}); },
    cihazSec(y) {
      if (!cihazlar.length) return;
      const i = Math.max(0, cihazlar.findIndex((c) => c.deviceId === ayar.mikCihaz));
      ayar.mikCihaz = cihazlar[(i + y + cihazlar.length) % cihazlar.length].deviceId; sakla();
      if (akis) { birak(); esitle(); }
      degisti();
    },
    get cihazAd() { return cihazlar.length ? (cihazlar.find((c) => c.deviceId === ayar.mikCihaz) ?? cihazlar[0]).label.replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)/i, '') : 'İzin verince görünür'; },
    get istek() { return istek(); },
    get acik() { return !!akis; },
    get izin() { return izin; },
    // konuşurken 0'dan büyük
    olc(dt) {
      if (!dugumler) return (seviye = akis ? seviye : 0);
      dugumler.analiz.getFloatTimeDomainData(veri);
      let t = 0; for (const x of veri) t += x * x;
      t = Math.sqrt(t / veri.length);
      tut = t > 0.012 ? 0.4 : tut - dt;
      return (seviye = tut > 0 ? Math.min(1, 0.3 + t * 6) : 0);
    },
    get seviye() { return seviye; },
    NASIL,
  };
}
