// Mikrofon: izin isteme, açma kapama, cihaz seçimi ve sesin temizlenmesi.
// Tarayıcı yankıyı ve gürültüyü siler; buradaki kapı da konuşma aralarında deniz, vantilatör ve makara sesini kısar.
import { baglam, sesUcu, ekranDisi } from './ses.js';
import { ayar, sakla } from './ayar.js';

const KAPI = `registerProcessor('kapi', class extends AudioWorkletProcessor {
  constructor() { super(); this.taban = 0.001; this.g = 1; this.acik = 0; this.k = 0.5; this.hep = false; this.port.onmessage = (e) => { if (typeof e.data === 'boolean') this.hep = e.data; else this.k = e.data; }; }
  process([giris], [cikis]) {
    const a = giris[0], c = cikis[0];
    if (!a) return true;
    let e = 0; for (const x of a) e += x * x;
    e = Math.sqrt(e / a.length);
    const dt = a.length / sampleRate;
    // sessiz anların düzeyi: hızla iner, yavaş yükselir; konuşma bunun belirgin üstündedir
    this.taban = Math.min(0.012, Math.max(0.0004, e < this.taban ? this.taban + (e - this.taban) * 0.05 : this.taban * (1 + 0.15 * dt)));
    if (e > Math.max(0.006 * this.k, this.taban * (1 + 2.4 * this.k))) this.acik = 0.4;
    if (this.hep) this.acik = 0.4; // bas konuşta kapı karışmaz: sesi yalnız tuş açar kapatır
    this.acik -= dt;
    const hedef = this.acik > 0 ? 1 : Math.max(0.02, 1 - 1.8 * this.k), once = this.g;
    this.g += (hedef - once) * Math.min(1, dt / (hedef > once ? 0.006 : 0.12));
    for (let i = 0; i < a.length; i++) c[i] = a[i] * (once + (this.g - once) * i / a.length);
    return true;
  }
});`;

export function mikrofonKur({ bildir, parcaDegisti, degisti }) {
  let test = false, dinle = null, tus = false, tusSon = 0, akis = null, dugumler = null, odada = false, calisiyor = false, tekrar = false, izin = 'bilinmiyor', cihazlar = [], kapiHazir = null, seviye = 0, tut = 0, ham = 0;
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
    const temel = { echoCancellation: ayar.mikYanki !== 0, noiseSuppression: ayar.mikGurultu !== 0, autoGainControl: ayar.mikOto !== 0, voiceIsolation: ayar.mikGurultu !== 0, channelCount: 1, sampleRate: 48000 };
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
    const guc = ses.createGain(), analiz = ses.createAnalyser(), geri = ses.createDelay(0.5), anahtar = ses.createGain(), cikis = ses.createMediaStreamDestination();
    alt.type = 'highpass'; alt.frequency.value = 95; analiz.fftSize = 512; // masa titremesi ve uğultu
    guc.gain.value = ayar.mikGuc ?? 1; kapi.port.postMessage(ayar.mikKapi ?? 0.5);
    kaynak.connect(alt).connect(guc).connect(kapi); kapi.connect(analiz); kapi.connect(geri).connect(anahtar).connect(cikis);
    return { kaynak, alt, guc, kapi, analiz, geri, anahtar, parca: cikis.stream.getAudioTracks()[0] };
  }
  // bas konuşta tuşa basılmadıkça ses hiç gitmez (sınama sırasında yalnız kendin duyarsın).
  // Mikrofon odada hep hazır bekler, tuş yalnız çıkıştaki anahtarı açar: açılış beklemesi olmaz.
  // Ses 0,12 sn geriden gider, tuşla aynı anda başlayan hece de yutulmaz.
  const temizMi = () => !!dugumler && baglam().state === 'running';
  function tusUygula() {
    const t = akis?.getAudioTracks()[0], gider = !ayar.basKonus || tus;
    if (t) t.enabled = !ekranDisi() && (test || gider || temizMi());
    if (!dugumler) return;
    const z = baglam().currentTime, a = dugumler.anahtar.gain;
    if (dugumler.gider !== gider) { dugumler.gider = gider; a.cancelScheduledValues(z); a.setTargetAtTime(gider ? 1 : 0, z, gider ? 0.004 : 0.03); }
    if (dugumler.bas !== !!ayar.basKonus) { dugumler.bas = !!ayar.basKonus; dugumler.geri.delayTime.value = dugumler.bas ? 0.12 : 0; dugumler.kapi.port.postMessage(dugumler.bas); }
  }
  function dinleKur() {
    dinle?.disconnect(); dinle = null;
    if (!test || test === 'ses' || !dugumler) return;
    dinle = baglam().createDelay(1); dinle.delayTime.value = 0.2;
    dugumler.kapi.connect(dinle); dinle.connect(sesUcu());
  }
  function birak() {
    dinle?.disconnect(); dinle = null;
    akis?.getTracks().forEach((t) => { t.onended = null; t.stop(); });
    if (dugumler) { dugumler.kaynak.disconnect(); dugumler.alt.disconnect(); dugumler.kapi.disconnect(); dugumler.geri.disconnect(); dugumler.anahtar.disconnect(); dugumler.parca.stop(); }
    akis = dugumler = null; seviye = 0;
  }
  const parca = () => (tusUygula(), ekranDisi() || !(odada && istek()) || (test && ayar.basKonus) ? null : dugumler && temizMi() ? dugumler.parca : akis?.getAudioTracks()[0]) ?? null;

  // ekranda değilken mikrofon da susar: farkında olmadan duyulmasın
  document.addEventListener('visibilitychange', () => { if (ekranDisi()) { tus = false; clearTimeout(tusSon); tusSon = 0; } parcaDegisti(); if (!ekranDisi()) esitle(); degisti(); });

  // istenen durumla gerçek durumu eşitler; izin beklerken yapılan değişiklikler sıraya girer
  async function esitle() {
    if (calisiyor) { tekrar = true; return; }
    calisiyor = true;
    try {
      do {
        tekrar = false;
        const olmali = test || (odada && istek());
        if (olmali && !akis) {
          const a = await al();
          if (!(test || (odada && istek()))) { a.getTracks().forEach((t) => t.stop()); continue; }
          akis = a;
          a.getAudioTracks()[0].contentHint = 'speech';
          a.getAudioTracks()[0].onended = () => { birak(); parcaDegisti(); degisti(); setTimeout(esitle, 800); }; // kulaklık çıktı: kalan mikrofona geç
          dugumler = await temizle(a).catch(() => null); // temizleme kurulamazsa ham ses gider
          if (dugumler) dugumler.parca.contentHint = 'speech';
          tusUygula();
          if (akis) { parcaDegisti(); if (odada && istek()) bildir(ayar.basKonus ? 'Mikrofon hazır: konuşurken bas konuş tuşunu basılı tut.' : 'Mikrofonun açık, tekne seni duyuyor.', 2.5); }
        } else if (!olmali && akis) { birak(); parcaDegisti(); }
      } while (tekrar);
    } catch { /* bildirildi */ }
    calisiyor = false; degisti();
  }

  return {
    parca, esitle,
    // basınca hemen açılır, bırakınca sözün sonu kesilmesin diye 1 sn sonra kapanır
    konusTus(v) {
      if (v) { clearTimeout(tusSon); tusSon = 0; if (!tus) { tus = true; tusUygula(); degisti(); } }
      else if (tus && !tusSon) tusSon = setTimeout(() => { tusSon = 0; tus = false; tusUygula(); degisti(); }, 1000);
    },
    get gidiyor() { return !!ayar.basKonus && tus && !!akis; },
    // ayar penceresindeki sınama: 'ses' yalnız düzey çubuğu, 'dinle' kendi sesini 0,2 sn sonra duyurur, false kapatır
    async sina(v) { if (test === v) return; test = v; await esitle(); tusUygula(); parcaDegisti(); dinleKur(); degisti(); },
    get sinama() { return test; },
    ayarla() { if (dugumler) { dugumler.guc.gain.value = ayar.mikGuc ?? 1; dugumler.kapi.port.postMessage(ayar.mikKapi ?? 0.5); } tusUygula(); degisti(); },
    async yenidenAl() { if (akis) { birak(); await esitle(); dinleKur(); } degisti(); },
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
      if (!dugumler) return (ham = 0, seviye = akis ? seviye : 0);
      dugumler.analiz.getFloatTimeDomainData(veri);
      let t = 0; for (const x of veri) t += x * x;
      ham = t = Math.sqrt(t / veri.length);
      if (ayar.basKonus && !tus && !test) return (tut = 0, seviye = 0);
      tut = t > 0.012 ? 0.4 : tut - dt;
      return (seviye = tut > 0 ? Math.min(1, 0.3 + t * 6) : 0);
    },
    get seviye() { return seviye; },
    get ham() { return Math.min(1, ham * 7); }, // düzey çubuğu
    NASIL,
  };
}
