// Odada sesli sohbet: ses cihazdan cihaza gider (WebRTC), oda yalnız el sıkışmayı taşır.
// Ses teknedeki yerinden gelir; uzaktaki kısık, kamaradaki boğuk duyulur. Başkasının makarası da duyulur.
import { baglam } from './ses.js';

const BUZ = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };

export function konusKur({ sinyal, bildir }) {
  let akis = null, mesgul = false;
  const uyeler = new Map(); // id -> ses düğümleri ve bağlantı
  const dugme = document.createElement('button');
  dugme.id = 'mikAc'; dugme.hidden = true;
  dugme.onclick = () => { degistir(); dugme.blur(); };
  document.getElementById('ust').prepend(dugme);
  // telefonda yalnız simge görünür (.mikYazi gizlenir)
  const yaz = () => { dugme.innerHTML = akis ? '🎤<span class="mikYazi"> Açık</span>' : '🔇<span class="mikYazi"> Mikrofon</span>'; };
  yaz();
  addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat && !dugme.hidden) degistir(); });

  const parcam = () => akis?.getAudioTracks()[0] ?? null;
  const dagit = () => { for (const u of uyeler.values()) u.tr?.sender.replaceTrack(parcam()).catch(() => {}); };
  function kapat() { akis?.getTracks().forEach((t) => t.stop()); akis = null; dagit(); yaz(); }
  async function degistir() {
    if (mesgul) return;
    if (akis) { kapat(); bildir('Mikrofon kapalı.', 1.5); return; }
    mesgul = true;
    try {
      akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      dagit(); yaz(); bildir('Mikrofon açık, tekne seni duyuyor.', 2);
    } catch { bildir('Mikrofona izin verilmedi. Tarayıcının adres çubuğundan izin ver.', 3.5); }
    mesgul = false;
  }

  // ---------- üyeler ----------
  function uyeAl(id) {
    let u = uyeler.get(id);
    if (u) return u;
    const ses = baglam(), suzgec = ses.createBiquadFilter(), yer = ses.createPanner();
    suzgec.type = 'lowpass'; suzgec.frequency.value = 12000;
    yer.panningModel = 'equalpower'; yer.distanceModel = 'inverse'; yer.refDistance = 1.5; yer.rolloffFactor = 1;
    suzgec.connect(yer).connect(ses.destination);
    u = { suzgec, yer, sira: Promise.resolve(), denendi: 0, tikT: 0, konusuyor: false };
    uyeler.set(id, u);
    return u;
  }
  const baglantiKes = (u) => { u.pc?.close(); u.pc = u.tr = u.analiz = null; u.kaynak?.disconnect(); u.kaynak = null; if (u.el) u.el.srcObject = null; u.el = null; u.konusuyor = false; };
  function cikar(id) { const u = uyeler.get(id); if (!u) return; baglantiKes(u); u.suzgec.disconnect(); u.yer.disconnect(); uyeler.delete(id); }

  function baglantiKur(id, u) {
    const pc = new RTCPeerConnection(BUZ);
    u.pc = pc; u.adaylar = []; u.denendi = Date.now();
    pc.onicecandidate = (e) => { if (e.candidate) sinyal(id, { aday: e.candidate.toJSON() }); };
    pc.ontrack = (e) => {
      const akim = new MediaStream([e.track]), ses = baglam();
      // Chrome, gelen sesi ancak bir <audio> ögesine de bağlıysa işler
      u.el = new Audio(); u.el.muted = true; u.el.srcObject = akim; u.el.play().catch(() => {});
      u.kaynak = ses.createMediaStreamSource(akim);
      u.analiz = ses.createAnalyser(); u.analiz.fftSize = 512;
      u.kaynak.connect(u.analiz); u.kaynak.connect(u.suzgec);
    };
    return pc;
  }
  async function ara(id, u) {
    const pc = baglantiKur(id, u);
    u.tr = pc.addTransceiver('audio', { direction: 'sendrecv' });
    await u.tr.sender.replaceTrack(parcam());
    await pc.setLocalDescription();
    sinyal(id, { tanim: pc.localDescription.toJSON() });
  }
  async function isle(id, u, v) {
    if (v.tanim?.type === 'offer') {
      baglantiKes(u);
      const pc = baglantiKur(id, u);
      await pc.setRemoteDescription(v.tanim);
      u.tr = pc.getTransceivers()[0];
      u.tr.direction = 'sendrecv';
      await u.tr.sender.replaceTrack(parcam());
      await pc.setLocalDescription();
      sinyal(id, { tanim: pc.localDescription.toJSON() });
    } else if (v.tanim && u.pc) await u.pc.setRemoteDescription(v.tanim);
    else if (v.aday) u.adaylar?.push(v.aday);
    if (u.pc?.remoteDescription) for (const a of u.adaylar.splice(0)) await u.pc.addIceCandidate(a).catch(() => {});
  }

  // başkasının makarası: sararken tık tık, kalama boşalırken cırlama
  let gurultu = null;
  function makara(u, tur) {
    const ses = baglam(), t = ses.currentTime;
    if (!gurultu) {
      gurultu = ses.createBuffer(1, ses.sampleRate * 0.05, ses.sampleRate);
      const d = gurultu.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const k = ses.createBufferSource(), f = ses.createBiquadFilter(), g = ses.createGain();
    k.buffer = gurultu; f.type = 'bandpass'; f.Q.value = 10; f.frequency.value = tur === 2 ? 4300 : 2400;
    g.gain.setValueAtTime(tur === 2 ? 1.2 : 0.7, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    k.connect(f).connect(g).connect(u.suzgec);
    k.start(t);
  }

  const veri = new Float32Array(512);
  return {
    degistir,
    konusuyor: (id) => (id == null ? !!akis : !!uyeler.get(id)?.konusuyor),
    sinyal(id, v) {
      const u = uyeAl(id);
      u.sira = u.sira.then(() => isle(id, u, v)).catch(() => {});
    },
    // ben: { id, x, z, yaw, kamarada }, digerleri: [{ id, x, z, kamarada, mk }]
    kare(dt, ben, digerleri) {
      if (dugme.hidden !== !ben) dugme.hidden = !ben;
      if (!ben) { if (akis) kapat(); for (const id of uyeler.keys()) cikar(id); return; }
      for (const id of uyeler.keys()) if (!digerleri.some((d) => d.id === id)) cikar(id);
      if (!digerleri.length) return;
      const dinleyici = baglam().listener;
      dinleyici.setPosition(ben.x, 1.7, ben.z);
      dinleyici.setOrientation(-Math.sin(ben.yaw), 0, -Math.cos(ben.yaw), 0, 1, 0);
      for (const d of digerleri) {
        const u = uyeAl(d.id);
        u.yer.setPosition(d.x, 1.6, d.z);
        u.suzgec.frequency.value = d.kamarada === ben.kamarada ? 12000 : 800;
        // bağlantıyı küçük kimlikli olan kurar; koparsa yeniden dener
        const olu = !u.pc || u.pc.connectionState === 'failed';
        if (ben.id < d.id && olu && Date.now() - u.denendi > 8000) { baglantiKes(u); u.sira = u.sira.then(() => ara(d.id, u)).catch(() => {}); u.denendi = Date.now(); }
        if (d.mk && (u.tikT -= dt) <= 0) { u.tikT = d.mk === 2 ? 0.055 : 0.11; makara(u, d.mk); }
        if (u.analiz) {
          u.analiz.getFloatTimeDomainData(veri);
          let t = 0; for (const x of veri) t += x * x;
          u.konusuyor = Math.sqrt(t / veri.length) > 0.02;
        }
      }
    },
  };
}
