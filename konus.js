// Odada sesli sohbet: ses cihazdan cihaza gider (WebRTC), oda yalnız el sıkışmayı taşır.
// Ses teknedeki yerinden gelir; uzaktaki kısık, kamaradaki boğuk duyulur. Başkasının makarası da duyulur.
import { baglam, konusmaKanali, biriKonusuyor, benKonusuyorum, duzeyVer, sesAc } from './ses.js';
import { agiz } from './uzam.js';
import { mikrofonKur } from './mikrofon.js';
import { ayar, sakla } from './ayar.js';
import { cizim } from './simge.js';

export const BUZ = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };

// konuşma için Opus: 40 kbit, paket kaybına dayanıklı, susunca veri göndermez
const konusmaAyari = (tanim) => ({ ...tanim, sdp: tanim.sdp.replace(/(a=fmtp:\d+ )(?=[^\r\n]*useinbandfec)[^\r\n]*/g, '$1minptime=10;useinbandfec=1;usedtx=1;stereo=0;maxaveragebitrate=40000') });

export function konusKur({ sinyal, bildir, degisti = () => {}, veriGeldi = () => {} }) {
  const uyeler = new Map(); // id -> ses düğümleri ve bağlantı
  let odada = false;
  const ust = document.getElementById('ust');
  const stil = document.createElement('style');
  stil.textContent = `
  #ust .sesDugme .im{position:relative;display:flex}
  #ust .sesDugme.kapali{background:rgba(110,36,48,.88);color:#ffdfe0}
  .sesDugme.kapali .im::after{content:'';position:absolute;left:-1px;right:-1px;top:50%;height:2.5px;border-radius:2px;background:#ff5a5f;transform:rotate(-45deg)}
  /* mikrofonun dört hâli: kapalı (kırmızı, çizgili) · bas konuşta bekliyor (soluk, BAS etiketi) · konuşuyor (yeşil, dalgalı) · sürekli açık (yeşil dolu simge, nokta) */
  .sesDugme.gidiyor,#ust .sesDugme.gidiyor{background:#1f8f57;color:#fff}
  .sesDugme.bekle .im .cizim{opacity:.6;transform:translateY(-4px) scale(.86)}
  .sesDugme.bekle .im::after{content:'BAS';position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);padding:1px 4px;border-radius:4px;background:#ffd166;color:#1c2530;font:800 8.5px/1.25 system-ui,sans-serif;letter-spacing:.3px}
  .sesDugme.surekli .im{color:#7dedaa}
  .sesDugme.surekli .im::after{content:'';position:absolute;right:-4px;top:-3px;width:7px;height:7px;border-radius:50%;background:#59d98e;box-shadow:0 0 0 2px #14202b}
  .cizim .dalga{animation:mikDalga .9s ease-in-out infinite}.cizim .dalga.d2{animation-delay:.22s}@keyframes mikDalga{0%,100%{opacity:.25}50%{opacity:1}}
  .sesDugme.konusuyor{box-shadow:0 0 0 3px #59d98e}
  #oda .mikIzin{display:flex;align-items:center;gap:10px;background:rgba(255,209,102,.1);border-radius:12px;padding:8px 10px;font-size:12.5px;line-height:1.35}#oda .mikIzin span{flex:1}#oda .mikIzin button{flex:none;padding:8px 11px;font-size:13px}`;
  document.head.append(stil);
  const dugmeYap = (id, is) => { const d = document.createElement('button'); d.id = id; d.onclick = () => { sesAc(); is(); d.blur(); }; return d; };
  const mikDugme = dugmeYap('mikAc', () => { if (!(ayar.basKonus && mik.istek && mik.izin === 'granted')) mikDegistir(); }), sesDugme = dugmeYap('sesAcKapa', () => sesDegistir());
  ust.prepend(mikDugme, sesDugme);
  // bas konuş: C, koldaki konuşma tuşu ya da ekrandaki düğme basılıyken ses gider
  const basili = new Set(); let benKonus = 0;
  const basTut = (kim, v) => {
    if (!mik || v === basili.has(kim)) return;
    if (v) { basili.add(kim); sesAc(); if (ayar.basKonus && !mik.istek) mik.sec(true); } else basili.delete(kim);
    mik.konusTus(basili.size > 0);
  };
  addEventListener('keydown', (e) => { if (e.code === 'KeyC' && !e.target.closest?.('input,textarea')) basTut('c', true); });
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
  const MIK_SIMGE = { kapali: 'mik', bekle: 'mik', gidiyor: 'mikSes', surekli: 'mikDolu' };
  const MIK_AD = { kapali: 'Mikrofon kapalı, açmak için bas (M)', bekle: 'Bas konuş: basılı tutunca konuşursun (C)', gidiyor: 'Konuşuyorsun, teknedekiler duyuyor', surekli: 'Mikrofon sürekli açık, kapatmak için bas (M)' };
  const mikHal = () => (!mik?.istek || mik.izin === 'denied' || mik.izin === 'yok' ? 'kapali' : !ayar.basKonus ? 'surekli' : mik.gidiyor ? 'gidiyor' : 'bekle');
  const yaz = () => {
    if (!mik) return;
    const engel = mik.istek && (mik.izin === 'denied' || mik.izin === 'yok'), acik = mik.istek && !engel;
    const hal = mikHal(); mikDugme.className = 'sesDugme ' + hal; mikDugme.dataset.hal = hal;
    document.body.classList.toggle('basKonus', !!ayar.basKonus && odada); document.body.classList.toggle('sesGidiyor', mik.gidiyor);
    mikDugme.innerHTML = `<span class="im">${cizim(MIK_SIMGE[hal])}</span><span class="mikYazi"> ${engel ? 'İzin yok' : acik && mik.izin !== 'granted' ? 'Mikrofona izin ver' : acik ? (odada && !mik.acik ? 'Açılıyor' : mik.gidiyor ? 'Sesin gidiyor' : ayar.basKonus ? 'Bas konuş' : 'Mikrofon açık') : 'Mikrofon kapalı'}</span>`;
    mikDugme.title = MIK_AD[hal]; mikDugme.setAttribute('aria-label', MIK_AD[hal]);
    const s = ayar.sesAcik !== 0;
    sesDugme.className = 'sesDugme' + (s ? '' : ' kapali');
    sesDugme.innerHTML = `<span class="im">${cizim('ses')}</span><span class="mikYazi"> ${s ? 'Ses açık' : 'Ses kapalı'}</span>`;
    sesDugme.title = 'Bütün sesleri aç ya da kapat (L)';
    izinSatiri.hidden = !mik.istek || mik.izin === 'granted'; izinSatiri.style.display = izinSatiri.hidden ? 'none' : '';
    izinYazi.textContent = mik.izin === 'denied' ? mik.NASIL : mik.izin === 'yok' ? 'Bu tarayıcıda mikrofon kullanılamıyor. Chrome ya da Edge ile aç.' : 'Arkadaşların seni duysun diye mikrofona izin ver.';
    izinDugme.textContent = mik.izin === 'denied' ? 'Yeniden dene' : 'Mikrofona izin ver'; izinDugme.hidden = mik.izin === 'yok';
    degisti();
  };
  const dagit = () => { for (const u of uyeler.values()) u.tr?.sender.replaceTrack(mik.parca()).catch(() => {}); };
  mik = mikrofonKur({ bildir, parcaDegisti: dagit, degisti: yaz });
  // engelliyken basış kapatmak yerine nasıl açılacağını gösterir ve yeniden dener
  function mikDegistir() { if (ayar.basKonus && mik.istek && mik.izin === 'granted') bildir(`Bas konuş açık: konuşurken C tuşunu, kolda ${ayar.konusTusu ? 'dokunmatik yüzeyi' : 'L1 tuşunu'} basılı tut.`, 3); if (mik.istek && !mik.acik && mik.izin !== 'granted') mik.yenidenDene(); else mik.sec(!mik.istek); }
  const duzeyler = () => duzeyVer({ acik: ayar.sesAcik !== 0, genel: ayar.sesGenel ?? 1, oyun: ayar.sesOyun ?? 1, su: ayar.sesSu ?? 1, marti: ayar.sesMarti ?? 1, motor: ayar.sesMotor ?? 1, deniz: ayar.sesDeniz ?? 1, ruzgar: ayar.sesRuzgar ?? 1, konusma: ayar.sesKonusma ?? 1, makara: ayar.sesMakara ?? 1, uzak: ayar.sesUzakMakara ?? 1, kisma: ayar.sesKisma ?? 0.7 });
  function sesDegistir() { ayar.sesAcik = ayar.sesAcik === 0 ? 1 : 0; sakla(); duzeyler(); bildir(ayar.sesAcik ? 'Ses açık.' : 'Bütün sesler kapalı.', 1.5); yaz(); }
  duzeyler(); yaz(); mik.sor();
  baglam().addEventListener('statechange', dagit); // ses motoru uyanınca temizlenmiş sese geçer
  addEventListener('visibilitychange', () => { if (!document.hidden) sesAc(); });
  addEventListener('keydown', (e) => { if (e.repeat || e.target.closest?.('input')) return; if (e.code === 'KeyM') mikDegistir(); if (e.code === 'KeyL') sesDegistir(); });

  // ---------- üyeler ----------
  function uyeAl(id) {
    let u = uyeler.get(id);
    if (u) return u;
    const ag = agiz(() => u?.nerede, { hedef: konusmaKanali() }), suzgec = ag.giris;
    u = { suzgec, ag, nerede: null, ilk: Date.now(), kopuk: 0, olcT: 0, kayip: 0, alinan: 0, sira: Promise.resolve(), denendi: 0, tikT: 0, konusuyor: false, tut: 0 };
    uyeler.set(id, u);
    return u;
  }
  const baglantiKes = (u) => { u.pc?.close(); u.kanal = null; u.kopuk = 0; u.pc = u.tr = u.analiz = null; u.kaynak?.disconnect(); u.kaynak = null; if (u.el) u.el.srcObject = null; u.el = null; u.konusuyor = false; };
  function cikar(id) { const u = uyeler.get(id); if (!u) return; baglantiKes(u); u.ag.sil(); uyeler.delete(id); }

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

  const veri = new Float32Array(512);
  return {
    mikDegistir, sesDegistir, mik, basTut, mikHal, mikSimge: () => MIK_SIMGE[mikHal()], mikAd: () => MIK_AD[mikHal()], yaz, duzeyler, izinSatiri,
    konusuyor: (id) => (id == null ? mik.seviye > 0 : !!uyeler.get(id)?.konusuyor),
    kisiSes(id, v) { const u = uyeler.get(id); if (u) u.ag.kat = v * 1.15; },
    // cihazdan cihaza açık yollardan gönderir, ulaştığı kişileri döndürür
    yolla(v) {
      const y = JSON.stringify(v), ulasan = new Set();
      for (const [id, u] of uyeler) if (u.kanal?.readyState === 'open' && u.kanal.bufferedAmount < 20000) try { u.kanal.send(y); ulasan.add(id); } catch { /* kapanıyor */ }
      return ulasan;
    },
    ulasmiyor: (id) => { const u = uyeler.get(id); return !!u && u.pc?.connectionState !== 'connected' && Date.now() - (u.kopuk || u.ilk) > 20000; },
    acik: (id) => { const u = uyeler.get(id); return u?.konusuyor ? u.ag.acik() : 0; }, // ağız açıklığı
    bagli: (id) => uyeler.get(id)?.pc?.connectionState === 'connected',
    sinyal(id, v) {
      const u = uyeAl(id);
      u.sira = u.sira.then(() => isle(id, u, v)).catch(() => {});
    },
    // ben: { id, x, z, yaw, kamarada }, digerleri: [{ id, x, z, kamarada, mk }]
    kare(dt, ben, digerleri) {
      if (odada !== !!ben) { odada = !!ben; mik.odada(odada); }
      if (!ben) { for (const id of uyeler.keys()) cikar(id); biriKonusuyor(false); benKonusuyorum(0); return; }
      const k = mik.olc(dt) > 0; mik.konusTus(basili.size > 0); if (k !== mikDugme.classList.contains('konusuyor')) mikDugme.classList.toggle('konusuyor', k);
      for (const id of uyeler.keys()) if (!digerleri.some((d) => d.id === id)) cikar(id);
      benKonus = k && digerleri.length ? 0.9 : benKonus - dt; benKonusuyorum(benKonus > 0 && ayar.sesAcik !== 0 ? (basili.size ? 0.8 : 0.5) : 0); // sözcük arasında inip çıkmasın
      if (!digerleri.length) return biriKonusuyor(false);
      let biri = false;
      for (const d of digerleri) {
        const u = uyeAl(d.id);
        u.nerede = { x: d.x, z: d.z, yaw: d.yaw, y: d.y, kam: d.kamarada };
        // bağlantıyı küçük kimlikli olan kurar; koparsa yeniden dener
        const h = u.pc?.connectionState; if (h === 'connected') { u.kopuk = 0; u.bagliydi = 1; } else if (u.bagliydi) u.kopuk ||= Date.now();
        u.ag.kat = (d.duzey ?? 1) * 1.15;
        const olu = !u.pc || h === 'failed' || (h === 'disconnected' && Date.now() - u.kopuk > 6000);
        if (h === 'connected' && (u.olcT -= dt) <= 0) { u.olcT = 5; olcum(u).catch(() => {}); }
        if (ben.id < d.id && olu && Date.now() - u.denendi > 8000) { baglantiKes(u); u.sira = u.sira.then(() => ara(d.id, u)).catch(() => {}); u.denendi = Date.now(); }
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
