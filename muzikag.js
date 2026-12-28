// USB'deki şarkı teknedekilere canlı akar: dosya gönderilmez, teybin sesi cihazdan cihaza gider (WebRTC).
// Sesli konuşmadan ayrı bağlantıdır; dinleyen ister, çalan gönderir. İstemeyen (eski sürüm) hiç etkilenmez.
import { BUZ } from './konus.js';

// müzik için Opus: iki kanal, 96 kbit
const muzikAyari = (sdp) => sdp.replace(/(a=fmtp:\d+ )(?=[^\r\n]*useinbandfec)[^\r\n]*/g, '$1minptime=10;useinbandfec=1;stereo=1;sprop-stereo=1;maxaveragebitrate=96000');

// yolla(kime, haber) · parca(): çalanın ses parçası ya da null · geldi(parca | null): dinleyende ses başladı ya da bitti
export function muzikAgi({ yolla, parca, geldi }) {
  const verilen = new Map(); // dinleyenin kimliği -> { no, pc, adaylar }
  let alinan = null, istek = 0, kopuk = 0, deneme = 0, sira = Promise.resolve();
  const kapat = (h) => { if (h?.pc) { h.pc.ontrack = h.pc.onicecandidate = null; h.pc.close(); } };
  const kur = (kime, no, y) => { const h = { kim: kime, no, pc: new RTCPeerConnection(BUZ), adaylar: [] }; h.pc.onicecandidate = (e) => { if (e.candidate) yolla(kime, { no, y, aday: e.candidate.toJSON() }); }; return h; };
  const adayEkle = async (h) => { if (h.pc?.remoteDescription) for (const a of h.adaylar.splice(0)) await h.pc.addIceCandidate(a).catch(() => {}); };
  function birak() { const vardi = alinan?.pc; kapat(alinan); alinan = null; kopuk = 0; if (vardi) geldi(null); }
  const hizla = () => { const hiz = verilen.size > 4 ? 64000 : 96000; for (const h of verilen.values()) { const g = h.pc.getSenders()[0], p = g?.getParameters(); if (p?.encodings?.[0] && p.encodings[0].maxBitrate !== hiz) { p.encodings[0].maxBitrate = hiz; g.setParameters(p).catch(() => {}); } } };

  async function isle(kim, v) {
    if (v.iste) { // çalan benim, o dinlemek istiyor
      const s = parca(); if (!s || verilen.get(kim)?.no === v.no) return; // aynı istek birkaç hattan gelebilir
      kapat(verilen.get(kim)); verilen.delete(kim); if (verilen.size >= 9) return;
      const h = kur(kim, v.no, 'v'); verilen.set(kim, h); h.pc.addTrack(s, new MediaStream([s]));
      await h.pc.setLocalDescription(); yolla(kim, { no: v.no, tanim: h.pc.localDescription.toJSON() });
    } else if (v.birak) { const h = verilen.get(kim); if (h?.no === v.no) { kapat(h); verilen.delete(kim); } }
    else if (v.tanim?.type === 'offer') {
      if (alinan?.kim !== kim || alinan.no !== v.no || alinan.pc) return; // istemediğim ses açılmaz
      const eski = alinan, h = alinan = kur(kim, v.no, 'a'); h.adaylar = eski.adaylar;
      h.pc.ontrack = (e) => { if (alinan === h) geldi(e.track); };
      await h.pc.setRemoteDescription({ type: 'offer', sdp: muzikAyari(v.tanim.sdp) });
      const c = await h.pc.createAnswer(); await h.pc.setLocalDescription({ type: 'answer', sdp: muzikAyari(c.sdp) });
      yolla(kim, { no: v.no, tanim: h.pc.localDescription.toJSON() }); await adayEkle(h);
    } else {
      const h = v.y === 'v' ? (alinan?.kim === kim ? alinan : null) : verilen.get(kim); if (!h || h.no !== v.no) return;
      if (v.tanim?.type === 'answer') { if (h.pc.signalingState !== 'have-local-offer') return; await h.pc.setRemoteDescription({ type: 'answer', sdp: muzikAyari(v.tanim.sdp) }); hizla(); } else if (v.aday && h.adaylar.length < 60) h.adaylar.push(v.aday);
      await adayEkle(h);
    }
  }
  return {
    al(kim, v) { if (v && Number.isFinite(v.no)) sira = sira.then(() => isle(kim, v)).catch(() => {}); },
    // saniyede birkaç kez: kimi dinliyorum (yoksa null), odada kimler var
    bak(kim, burada) {
      const t = Date.now();
      if (!parca()) { for (const h of verilen.values()) kapat(h); verilen.clear(); } else for (const [id, h] of verilen) if (!burada(id) || h.pc.connectionState === 'failed') { kapat(h); verilen.delete(id); }
      if (alinan && alinan.kim !== kim) { yolla(alinan.kim, { no: alinan.no, birak: 1 }); birak(); deneme = 0; istek = 0; }
      if (!kim || !burada(kim)) return;
      const d = alinan?.pc?.connectionState; if (d === 'connected') { kopuk = deneme = 0; return; }
      if (d === 'disconnected') kopuk ||= t;
      if (t - istek < Math.min(30000, 9000 + deneme * 3000) && d !== 'failed' && !(kopuk && t - kopuk > 5000 && t - istek > 6000)) return;
      if (t - istek < 3000) return;
      birak(); istek = t; deneme++; alinan = { kim, no: t + Math.random(), adaylar: [] }; yolla(kim, { no: alinan.no, iste: 1 });
    },
    get bagli() { return alinan?.pc?.connectionState === 'connected'; }, get dinleyen() { return [...verilen.values()].filter((h) => h.pc.connectionState === 'connected').length; }, get deneme() { return deneme; },
  };
}
