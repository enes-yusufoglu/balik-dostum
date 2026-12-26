// Odada sesli sohbet: ses cihazdan cihaza gider (WebRTC), oda yalnız el sıkışmayı taşır.
// Ses teknedeki yerinden gelir; uzaktaki kısık, kamaradaki boğuk duyulur. Başkasının makarası da duyulur.
import { baglam, konusmaKanali, biriKonusuyor, duzeyVer, sesAc } from './ses.js';
import { mikrofonKur } from './mikrofon.js';
import { ayar, sakla } from './ayar.js';

const BUZ = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };

// konuşma için Opus: 40 kbit, paket kaybına dayanıklı, susunca veri göndermez
const konusmaAyari = (tanim) => ({ ...tanim, sdp: tanim.sdp.replace(/(a=fmtp:\d+ )(?=[^\r\n]*useinbandfec)[^\r\n]*/g, '$1minptime=10;useinbandfec=1;usedtx=1;stereo=0;maxaveragebitrate=40000') });

export function konusKur({ sinyal, bildir, degisti = () => {}, veriGeldi = () => {} }) {
  const uyeler = new Map(); // id -> ses düğümleri ve bağlantı
  let odada = false;
  const ust = document.getElementById('ust');
  const stil = document.createElement('style');
  stil.textContent = `
  .sesDugme .im{position:relative;display:inline-block;width:1.25em;text-align:center}
  .sesDugme.kapali{background:#5b2630;color:#ffdfe0}
  .sesDugme.kapali .im::after{content:'';position:absolute;left:-1px;right:-1px;top:50%;height:2.5px;border-radius:2px;background:#ff5a5f;transform:rotate(-45deg)}
  .sesDugme.konusuyor{box-shadow:0 0 0 3px #59d98e}
  #oda .mikIzin{display:flex;flex-direction:column;gap:6px;background:#12384c;border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.4}`;
  document.head.append(stil);
  const dugmeYap = (id, is) => { const d = document.createElement('button'); d.id = id; d.onclick = () => { sesAc(); is(); d.blur(); }; return d; };
  const mikDugme = dugmeYap('mikAc', () => { if (!(ayar.basKonus && mik.istek && mik.izin === 'granted')) mikDegistir(); }), sesDugme = dugmeYap('sesAcKapa', () => sesDegistir());
  ust.prepend(mikDugme, sesDugme);
  // bas konuş: C, koldaki mikrofon tuşu ya da ekrandaki mikrofon düğmesi basılıyken ses gider
  const basili = new Set();
  const basTut = (kim, v) => { if (v) basili.add(kim); else basili.delete(kim); mik?.konusTus(basili.size > 0); };
  addEventListener('keydown', (e) => { if (e.code === 'KeyC' && !e.target.closest?.('input')) basTut('c', true); });
  addEventListener('keyup', (e) => { if (e.code === 'KeyC') basTut('c', false); });
  addEventListener('blur', () => { basili.clear(); mik?.konusTus(false); });
  mikDugme.addEventListener('pointerdown', (e) => { if (ayar.basKonus) { mikDugme.setPointerCapture(e.pointerId); basTut('d', true); } });
  for (const o of ['pointerup', 'pointercancel']) mikDugme.addEventListener(o, () => basTut('d', false));
  mikDugme.addEventListener('contextmenu', (e) => e.preventDefault());
  // giriş ekranında ve lobide duran izin satırı; izin tamamsa görünmez
  const izinSatiri = document.createElement('div'); izinSatiri.className = 'mikIzin';
  const izinYazi = document.createElement('span'), izinDugme = document.createElement('button');
  izinDugme.type = 'button'; izinDugme.onclick = () => { mik.yenidenDene(); };
  izinSatiri.append(izinYazi, izinDugme);

  let mik = null;
  const yaz = () => {
    if (!mik) return;
    const engel = mik.istek && (mik.izin === 'denied' || mik.izin === 'yok'), acik = mik.istek && !engel;
    mikDugme.className = 'sesDugme' + (acik ? '' : ' kapali');
    mikDugme.innerHTML = `<span class="im">🎤</span><span class="mikYazi"> ${engel ? 'İzin yok' : acik && mik.izin !== 'granted' ? 'Mikrofona izin ver' : acik ? (odada && !mik.acik ? 'Açılıyor' : ayar.basKonus ? 'Bas konuş' : 'Mikrofon açık') : 'Mikrofon kapalı'}</span>`;
    mikDugme.title = 'Mikrofonu aç ya da kapat (M)';
    const s = ayar.sesAcik !== 0;
    sesDugme.className = 'sesDugme' + (s ? '' : ' kapali');
    sesDugme.innerHTML = `<span class="im">🔊</span><span class="mikYazi"> ${s ? 'Ses açık' : 'Ses kapalı'}</span>`;
    sesDugme.title = 'Bütün sesleri aç ya da kapat (L)';
    izinSatiri.hidden = !mik.istek || mik.izin === 'granted'; izinSatiri.style.display = izinSatiri.hidden ? 'none' : '';
    izinYazi.textContent = mik.izin === 'denied' ? mik.NASIL : mik.izin === 'yok' ? 'Bu tarayıcıda mikrofon kullanılamıyor. Chrome ya da Edge ile aç.' : 'Arkadaşların seni duysun diye mikrofona izin ver.';
    izinDugme.textContent = mik.izin === 'denied' ? 'Yeniden dene' : 'Mikrofona izin ver'; izinDugme.hidden = mik.izin === 'yok';
    degisti();
  };
  const dagit = () => { for (const u of uyeler.values()) u.tr?.sender.replaceTrack(mik.parca()).catch(() => {}); };
  mik = mikrofonKur({ bildir, parcaDegisti: dagit, degisti: yaz });
  // engelliyken basış kapatmak yerine nasıl açılacağını gösterir ve yeniden dener
  function mikDegistir() { if (ayar.basKonus && mik.istek && mik.izin === 'granted') bildir('Bas konuş açık: konuşurken C tuşunu ya da kolun mikrofon tuşunu basılı tut.', 3); if (mik.istek && !mik.acik && mik.izin !== 'granted') mik.yenidenDene(); else mik.sec(!mik.istek); }
  const duzeyler = () => duzeyVer({ acik: ayar.sesAcik !== 0, genel: ayar.sesGenel ?? 1, oyun: ayar.sesOyun ?? 1, su: ayar.sesSu ?? 1, marti: ayar.sesMarti ?? 1, motor: ayar.sesMotor ?? 1, deniz: ayar.sesDeniz ?? 1, ruzgar: ayar.sesRuzgar ?? 1, konusma: ayar.sesKonusma ?? 1, kisma: ayar.sesKisma ?? 0.7 });
  function sesDegistir() { ayar.sesAcik = ayar.sesAcik === 0 ? 1 : 0; sakla(); duzeyler(); bildir(ayar.sesAcik ? 'Ses açık.' : 'Bütün sesler kapalı.', 1.5); yaz(); }
  duzeyler(); yaz(); mik.sor();
  baglam().addEventListener('statechange', dagit); // ses motoru uyanınca temizlenmiş sese geçer
  addEventListener('visibilitychange', () => { if (!document.hidden) sesAc(); });
  addEventListener('keydown', (e) => { if (e.repeat || e.target.closest?.('input')) return; if (e.code === 'KeyM') mikDegistir(); if (e.code === 'KeyL') sesDegistir(); });

  // ---------- üyeler ----------
  function uyeAl(id) {
    let u = uyeler.get(id);
    if (u) return u;
    const ses = baglam(), suzgec = ses.createBiquadFilter(), yer = ses.createPanner(), duzey = ses.createGain();
    suzgec.type = 'lowpass'; suzgec.frequency.value = 12000;
    yer.panningModel = 'equalpower'; yer.distanceModel = 'inverse'; yer.refDistance = 4; yer.rolloffFactor = 0.6; // tekne boyu uzaktan da anlaşılır
    suzgec.connect(yer).connect(duzey).connect(konusmaKanali());
    u = { suzgec, yer, duzey, ilk: Date.now(), kopuk: 0, olcT: 0, kayip: 0, alinan: 0, sira: Promise.resolve(), denendi: 0, tikT: 0, konusuyor: false, tut: 0 };
    uyeler.set(id, u);
    return u;
  }
  const baglantiKes = (u) => { u.pc?.close(); u.kanal = null; u.kopuk = 0; u.pc = u.tr = u.analiz = null; u.kaynak?.disconnect(); u.kaynak = null; if (u.el) u.el.srcObject = null; u.el = null; u.konusuyor = false; };
  function cikar(id) { const u = uyeler.get(id); if (!u) return; baglantiKes(u); u.suzgec.disconnect(); u.yer.disconnect(); u.duzey.disconnect(); uyeler.delete(id); }

  function baglantiKur(id, u) {
    const pc = new RTCPeerConnection(BUZ);
    u.pc = pc; u.adaylar = []; u.denendi = Date.now();
    // durum haberleri için ikinci yol: sunucuya uğramadan, gecikmesiz
    const kanal = pc.createDataChannel('d', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 });
    u.kanal = kanal;
    kanal.onmessage = (e) => { if (e.data.length < 4000) try { veriGeldi(id, JSON.parse(e.data)); } catch { /* bozuk */ } };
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
    await gonderici(u.tr);
    await pc.setLocalDescription();
    sinyal(id, { tanim: pc.localDescription.toJSON() });
  }
  async function gonderici(tr) {
    await tr.sender.replaceTrack(mik.parca());
    const p = tr.sender.getParameters();
    if (p.encodings?.[0]) { p.encodings[0].priority = p.encodings[0].networkPriority = 'high'; await tr.sender.setParameters(p).catch(() => {}); }
  }
  async function isle(id, u, v) {
    if (v.tanim?.type === 'offer') {
      baglantiKes(u);
      const pc = baglantiKur(id, u);
      await pc.setRemoteDescription(konusmaAyari(v.tanim));
      u.tr = pc.getTransceivers()[0];
      u.tr.direction = 'sendrecv';
      await gonderici(u.tr);
      await pc.setLocalDescription();
      sinyal(id, { tanim: pc.localDescription.toJSON() });
    } else if (v.tanim && u.pc) await u.pc.setRemoteDescription(konusmaAyari(v.tanim));
    else if (v.aday) u.adaylar?.push(v.aday);
    if (u.pc?.remoteDescription) for (const a of u.adaylar.splice(0)) await u.pc.addIceCandidate(a).catch(() => {});
  }

  // zayıf internette ses kopacağına biraz incelsin
  async function olcum(u) {
    const p = u.tr?.sender.getParameters(); if (!p?.encodings?.[0]) return;
    let kayip = 0;
    for (const r of (await u.pc.getStats()).values()) if (r.type === 'remote-inbound-rtp') kayip = r.fractionLost ?? 0;
    const hiz = kayip > 0.08 ? 24000 : kayip < 0.02 ? 40000 : p.encodings[0].maxBitrate ?? 40000;
    if (p.encodings[0].maxBitrate !== hiz) { p.encodings[0].maxBitrate = hiz; await u.tr.sender.setParameters(p); }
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
    mikDegistir, sesDegistir, mik, basTut, yaz, duzeyler, izinSatiri,
    konusuyor: (id) => (id == null ? mik.seviye > 0 : !!uyeler.get(id)?.konusuyor),
    kisiSes(id, v) { const u = uyeler.get(id); if (u) u.duzey.gain.value = v; },
    // cihazdan cihaza açık yollardan gönderir, ulaştığı kişileri döndürür
    yolla(v) {
      const y = JSON.stringify(v), ulasan = new Set();
      for (const [id, u] of uyeler) if (u.kanal?.readyState === 'open' && u.kanal.bufferedAmount < 20000) try { u.kanal.send(y); ulasan.add(id); } catch { /* kapanıyor */ }
      return ulasan;
    },
    ulasmiyor: (id) => { const u = uyeler.get(id); return !!u && u.pc?.connectionState !== 'connected' && Date.now() - (u.kopuk || u.ilk) > 20000; },
    bagli: (id) => uyeler.get(id)?.pc?.connectionState === 'connected',
    sinyal(id, v) {
      const u = uyeAl(id);
      u.sira = u.sira.then(() => isle(id, u, v)).catch(() => {});
    },
    // ben: { id, x, z, yaw, kamarada }, digerleri: [{ id, x, z, kamarada, mk }]
    kare(dt, ben, digerleri) {
      if (odada !== !!ben) { odada = !!ben; mik.odada(odada); }
      if (!ben) { for (const id of uyeler.keys()) cikar(id); biriKonusuyor(false); return; }
      const k = mik.olc(dt) > 0; mik.konusTus(basili.size > 0); if (k !== mikDugme.classList.contains('konusuyor')) mikDugme.classList.toggle('konusuyor', k);
      for (const id of uyeler.keys()) if (!digerleri.some((d) => d.id === id)) cikar(id);
      if (!digerleri.length) return biriKonusuyor(false);
      let biri = false;
      const dinleyici = baglam().listener;
      dinleyici.setPosition(ben.x, 1.7, ben.z);
      dinleyici.setOrientation(-Math.sin(ben.yaw), 0, -Math.cos(ben.yaw), 0, 1, 0);
      for (const d of digerleri) {
        const u = uyeAl(d.id);
        u.yer.setPosition(d.x, 1.6, d.z);
        u.suzgec.frequency.value = d.kamarada === ben.kamarada ? 12000 : 1500; // kamara boğuk ama anlaşılır
        // bağlantıyı küçük kimlikli olan kurar; koparsa yeniden dener
        const h = u.pc?.connectionState; if (h === 'connected') { u.kopuk = 0; u.bagliydi = 1; } else if (u.bagliydi) u.kopuk ||= Date.now();
        u.duzey.gain.value = d.duzey ?? 1;
        const olu = !u.pc || h === 'failed' || (h === 'disconnected' && Date.now() - u.kopuk > 6000);
        if (h === 'connected' && (u.olcT -= dt) <= 0) { u.olcT = 5; olcum(u).catch(() => {}); }
        if (ben.id < d.id && olu && Date.now() - u.denendi > 8000) { baglantiKes(u); u.sira = u.sira.then(() => ara(d.id, u)).catch(() => {}); u.denendi = Date.now(); }
        if (d.mk && (u.tikT -= dt) <= 0) { u.tikT = d.mk === 2 ? 0.055 : 0.11; makara(u, d.mk); }
        if (u.analiz) {
          u.analiz.getFloatTimeDomainData(veri);
          let t = 0; for (const x of veri) t += x * x;
          u.tut = Math.sqrt(t / veri.length) > 0.012 ? 0.5 : u.tut - dt;
          u.konusuyor = u.tut > 0; biri ||= u.konusuyor;
        }
      }
      biriKonusuyor(biri && ayar.sesAcik !== 0);
    },
  };
}
