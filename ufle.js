// Mikrofona üfleme: konuşma kanalı nefesi gürültü diye siler, o yüzden mangal başında ayrı ve ham bir kanal açılır. Ses kaydedilmez, kimseye gitmez; yalnız gücü ölçülür.
// Nefes sürekli, tınısız bir uğultudur; konuşma tınılıdır ve kesik kesiktir.
import { baglam } from './ses.js';
import { ayar } from './ayar.js';

export function uflemeOlc() {
  let v = null, f = null, taban = 0.004, sure = 0, g = 0;
  return (an, dt) => {
    v ??= new Float32Array(an.fftSize); f ??= new Float32Array(an.frequencyBinCount); an.getFloatTimeDomainData(v); an.getFloatFrequencyData(f);
    let e = 0; for (const x of v) e += x * x; e = Math.sqrt(e / v.length); taban += (Math.min(e, 0.03) - taban) * Math.min(1, dt * (e < taban ? 3 : 0.06));
    const hz = an.context.sampleRate / an.fftSize, a = Math.ceil(150 / hz), b = Math.floor(3000 / hz), n = b - a + 1; let ln = 0, top = 0;
    for (let i = a; i <= b; i++) { const p = 10 ** (Math.max(-120, f[i]) / 10) * i ** 1.5; ln += Math.log(p); top += p; } // nefes peslere yatıktır, çarpan düzler
    const duz = Math.exp(ln / n) / (top / n + 1e-20), ses = Math.max(0, Math.min(1, (e - Math.max(0.018, taban * 3)) / 0.09)), nefes = Math.max(0, Math.min(1, (duz - 0.5) / 0.16)) * Math.min(1, ses * 6);
    sure = nefes > 0.25 ? Math.min(0.6, sure + dt) : Math.max(0, sure - dt * 3); const hedef = sure > 0.2 ? (0.35 + 0.65 * ses) * nefes : 0; g += (hedef - g) * Math.min(1, dt * 9);
    uflemeOlc.son = { e, duz, ses, nefes }; return g < 0.03 ? 0 : g;
  };
}
// iPhone'da ikinci kanal açılınca konuşma susar: orada yalnız yelpaze var
const APPLE = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let akis = null, an = null, kaynak = null, olc = null, aciliyor = false, iste = false, bekle = 0;
const kapat = () => { akis?.getTracks().forEach((t) => t.stop()); kaynak?.disconnect(); akis = an = kaynak = olc = null; };
async function ac() {
  aciliyor = true; bekle = performance.now() + 15000;
  try {
    const temel = { echoCancellation: true, noiseSuppression: false, autoGainControl: false, channelCount: 1 };
    const a = await navigator.mediaDevices.getUserMedia({ audio: { ...temel, ...(ayar.mikCihaz ? { deviceId: { ideal: ayar.mikCihaz } } : {}) } });
    if (!iste) return a.getTracks().forEach((t) => t.stop());
    const c = baglam(); akis = a; kaynak = c.createMediaStreamSource(a); an = c.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0.6; kaynak.connect(an); olc = uflemeOlc(); a.getAudioTracks()[0].onended = kapat;
  } catch { /* izin ya da cihaz yok: yelpaze var */ } finally { aciliyor = false; }
}
// her karede: ateşin başında mı. İzin yeniden sorulmaz, mikrofonu kapatan oyuncuda açılmaz
export function ufleme(basinda, izinli, dt) {
  iste = basinda && izinli && ayar.mik !== 0 && !APPLE;
  if (!iste) { if (akis) kapat(); return 0; }
  if (!akis) { if (!aciliyor && performance.now() > bekle) ac(); return 0; }
  return olc(an, dt);
}
export const ufleAcik = () => !!akis;
