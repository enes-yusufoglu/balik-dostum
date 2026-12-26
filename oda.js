// Çok oyunculu oda: kurucunun tarayıcısı odayı yönetir (mesajlar ag.js üzerinden).
// Oyun ayarları yalnız kurucudan gelir; herkesin balığı kendi bilgisayarında hesaplanır.
import * as THREE from 'three';
import { insanYap, oyuncuTipi, elKamisi } from './insan.js';
import { peerKur } from './ag.js';
import { SANDALYELER as YERLER, kamarada } from './tekne.js';
import { konusKur } from './konus.js';

const ON_EK = 'egebalik-oda-';
const AYAR_AD = { mera: 'Mera', akinti: 'Akıntı', ruzgar: 'Rüzgâr', zorluk: 'Zorluk' };
const KILITLI = ['Mera', 'Akıntı', 'Rüzgâr', 'Zorluk'];

const sayi = (v, enAz = -200, enCok = 200) => (Number.isFinite(v) ? Math.min(enCok, Math.max(enAz, v)) : 0);
const dizi = (a) => [0, 1, 2].map((i) => sayi(a?.[i]));
const metin = (s, n = 12) => String(s ?? '').slice(0, n);
const temizDurum = (d) => ({
  x: sayi(d?.x, -2.6, 2.6), z: sayi(d?.z, -10, 8), yaw: sayi(d?.yaw, -1000, 1000),
  uc: dizi(d?.uc), yem: dizi(d?.yem), suda: !!d?.suda, kg: sayi(d?.kg, 0, 9999), adet: sayi(d?.adet, 0, 9999), elde: metin(d?.elde, 40), mk: sayi(d?.mk, 0, 2), mik: sayi(d?.mik, 0, 1),
});

export function odaKur({ sahne, tekne, secenekler, ayarlar, uygula, otur, durumAl, tekneAl, tekneUygula, olayGeldi, olanlar, bildir, sesDegisti }) {
  let rol = null, peer = null, kurucuHat = null, kod = '', basladi = false, benimId = 'k', sayac = 0, benimYer = null;
  let oyuncular = []; // { id, ad, hazir, yer }
  let mesgul = false, sonVeri = 0;
  const sonGorulen = new Map();
  const hatlar = new Map(), durumlar = new Map(), govdeler = new Map();

  // sesli sohbet: el sıkışma mesajları yönetici üzerinden geçer
  const konus = konusKur({
    bildir, degisti: () => sesDegisti?.(),
    sinyal: (kime, veri) => {
      if (rol === 'misafir') kurucuHat.send({ t: 'ses', kime, veri });
      else hatlar.get(kime)?.send({ t: 'ses', kimden: 'k', veri });
    },
  });

  // ---------- arayüz ----------
  const stil = document.createElement('style');
  stil.textContent = `
  #oda{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(4,16,26,.72);color:#eef6fa;font:15px system-ui}
  #oda[hidden],#odaListe[hidden]{display:none}
  #oda .kutu{width:min(440px,92vw);max-height:92vh;overflow:auto;background:#0d2635;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:10px}
  #oda input,#oda select,#oda button{font:inherit;padding:9px 12px;border-radius:8px;border:0}
  #oda button{background:#ffd166;color:#10222c;cursor:pointer;font-weight:600}
  #oda button.ikinci{background:#2a4a5e;color:#eef6fa}
  #oda button:disabled,#oda select:disabled{opacity:.55;cursor:default}
  #oda .sira{display:flex;gap:8px;align-items:center;justify-content:space-between}
  #oda .kod{font-size:40px;font-weight:700;letter-spacing:8px;text-align:center}
  #oda .qr{align-self:center;background:#fff;padding:8px;border-radius:8px;line-height:0}
  #oda .oyuncu i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:8px}
  #odaListe{position:fixed;left:12px;top:200px;z-index:5;background:rgba(6,28,42,.7);color:#eef6fa;border-radius:8px;padding:8px 12px;font:13px system-ui;pointer-events:none}`;
  document.head.append(stil);
  const perde = document.createElement('div'); perde.id = 'oda';
  const kutu = document.createElement('div'); kutu.className = 'kutu'; perde.append(kutu);
  const liste = document.createElement('div'); liste.id = 'odaListe'; liste.hidden = true;
  document.body.append(perde, liste);
  // lobide yazılanlar oyuna gitmesin
  for (const olay of ['keydown', 'keyup']) perde.addEventListener(olay, (e) => e.stopPropagation());

  const el = (etiket, ozellik = {}, ...cocuk) => { const n = Object.assign(document.createElement(etiket), ozellik); n.append(...cocuk); return n; };
  const dugme = (yazi, is, sinif = '', kapali = false) => el('button', { textContent: yazi, onclick: is, className: sinif, disabled: kapali });
  let uyari = '';
  const davet = () => new URLSearchParams(location.search).get('oda') ?? '';
  const adresYaz = (k) => history.replaceState(null, '', location.pathname + (k ? '?oda=' + k : ''));

  function giris() {
    const ad = el('input', { placeholder: 'Adın', maxLength: 12, value: localStorage.getItem('balik-ad') ?? '' });
    const kodKutu = el('input', { placeholder: '4 haneli kod', maxLength: 4, inputMode: 'numeric', value: davet() || kod, style: 'width:100%' });
    const adAl = () => { const a = metin(ad.value.trim()) || 'Balıkçı'; localStorage.setItem('balik-ad', a); return a; };
    const gir = () => katil(kodKutu.value.trim(), adAl());
    const katilSira = el('div', { className: 'sira' }, kodKutu, dugme('Katıl', gir, '', mesgul));
    const kurDugme = dugme('Oda kur', () => kur(adAl()), davet() ? 'ikinci' : '', mesgul);
    kodKutu.onkeydown = ad.onkeydown = (e) => { if (e.key === 'Enter' && !mesgul) { if (kodKutu.value) gir(); else kur(adAl()); } };
    kutu.replaceChildren(
      el('h2', { textContent: 'Balık Dostum', style: 'margin:0' }), el('small', { textContent: 'Özbek Kaptan teknesi · Kaptan Enes Özbek' }), ad,
      ...(davet() ? [katilSira, kurDugme] : [kurDugme, katilSira]),
      dugme('Tek başıma oyna', () => { perde.hidden = true; }, 'ikinci'),
      dugme('Ayarlar (grafik kalitesi)', () => document.getElementById('ayarlarAc').click(), 'ikinci'),
      konus.izinSatiri,
      el('div', { textContent: uyari }),
      el('small', { textContent: 'Bilgisayarda W A S D: yürü, fare: bak, M: mikrofon, L: ses (DualSense için Chrome/Edge). Telefonda ekrandaki tuşlar; dik ya da yan tutabilirsin.' }),
    );
    (ad.value ? kodKutu : ad).focus();
  }

  function lobi() {
    if (!rol) return;
    const ben = oyuncular.find((o) => o.id === benimId), a = ayarlar(), s = secenekler();
    const baglanti = `${location.origin}${location.pathname}?oda=${kod}`;
    const qr = el('div', { className: 'qr' });
    if (window.__qr) { const q = window.__qr(0, 'M'); q.addData(baglanti); q.make(); qr.innerHTML = q.createSvgTag(4, 0); }
    const secimler = Object.keys(AYAR_AD).map((k) => {
      const sec = el('select', { disabled: rol !== 'kurucu', onchange: () => { uygula({ ...ayarlar(), [k]: k === 'mera' ? sec.value : Number(sec.value) }); yay(); } },
        ...s[k].map(([deger, ad]) => el('option', { value: deger, textContent: ad })));
      sec.value = a[k];
      return el('div', { className: 'sira' }, el('span', { textContent: AYAR_AD[k] }), sec);
    });
    const herkesHazir = oyuncular.every((o) => o.hazir || o.id === 'k');
    kutu.replaceChildren(
      el('div', { textContent: 'Oda kodu' }), el('div', { className: 'kod', textContent: kod }), qr,
      dugme('Bağlantıyı kopyala', (e) => { const d = e.target; navigator.clipboard.writeText(baglanti).then(() => { d.textContent = 'Kopyalandı ✓'; }, () => { d.textContent = baglanti; }); }, 'ikinci'),
      el('b', { textContent: `${basladi ? 'Teknede' : 'Lobide'} ${oyuncular.length} / ${YERLER.length} kişi` }),
      ...oyuncular.map((o) => el('div', { className: 'sira oyuncu' },
        el('span', {}, el('i', { style: 'background:#' + RENKLER[o.yer % RENKLER.length].toString(16).padStart(6, '0') }), o.ad + (o.id === benimId ? ' (sen)' : '')),
        el('span', { textContent: o.id === 'k' ? 'yönetici' : basladi ? 'teknede' : o.hazir ? '✓ hazır' : 'bekliyor' }))),
      konus.izinSatiri,
      el('b', { textContent: rol === 'kurucu' ? 'Oyun ayarları' : 'Oyun ayarları (yalnız yönetici değiştirir)' }), ...secimler,
      basladi ? dugme('Ava dön', () => { perde.hidden = true; })
        : rol === 'kurucu' ? dugme('Başlat', () => { basladi = true; yay(); perde.hidden = true; }, '', !herkesHazir)
          : dugme(ben?.hazir ? 'Hazır değilim' : 'Hazırım', () => kurucuHat.send({ t: 'hazir', v: !ben?.hazir })),
      dugme(rol === 'kurucu' ? 'Odayı kapat' : 'Odadan ayrıl', () => { adresYaz(''); kod = ''; bozuldu(''); }, 'ikinci'),
    );
  }

  const odaDugme = el('button', { textContent: 'Oda', onclick: () => { document.exitPointerLock?.(); perde.hidden = false; if (rol) lobi(); else giris(); odaDugme.blur(); } });
  document.getElementById('ust').prepend(odaDugme);
  addEventListener('keydown', (e) => { if (e.code === 'KeyO' && !e.repeat) { if (perde.hidden) odaDugme.click(); else if (rol) perde.hidden = true; } });
  // kim katıldı, kim ayrıldı
  function haberVer(once) {
    const eski = new Set(once.map((o) => o.id)), yeni = new Set(oyuncular.map((o) => o.id));
    for (const o of oyuncular) if (!eski.has(o.id) && o.id !== benimId) bildir(`${o.ad} tekneye katıldı`, 3);
    for (const o of once) if (!yeni.has(o.id)) bildir(`${o.ad} ayrıldı`, 3);
  }

  // ---------- bağlantı ----------
  // biri açılmazsa öbür dağıtım ağından dene
  const yukle = (paket) => import('https://esm.sh/' + paket).catch(() => import(`https://cdn.jsdelivr.net/npm/${paket}/+esm`));
  async function kitaplik() {
    const [m, qr] = await Promise.all([import('https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.esm.js'), yukle('qrcode-generator@1.4.4').catch(() => null)]);
    window.__qr = qr?.default;
    return peerKur(m.default);
  }
  const bozuldu = (m) => { document.exitPointerLock?.(); odaDugme.textContent = 'Oda'; const eski = peer; peer = null; eski?.destroy(); rol = null; mesgul = false; benimYer = null; basladi = false; oyuncular = []; sonGorulen.clear(); hatlar.clear(); durumlar.clear(); liste.hidden = true; uyari = m; perde.hidden = false; giris(); };
  // telefon uygulama değiştirince bağlantı kopabilir: aynı odaya kendiliğinden dön
  let denendi = 0;
  const geriDon = () => {
    const eskiKod = kod, mesaj = 'Odayla bağlantı koptu. "Katıl" ile geri dön.';
    bozuldu(mesaj);
    if (Date.now() - denendi < 60000) return;
    denendi = Date.now(); katil(eskiKod, localStorage.getItem('balik-ad') || 'Balıkçı');
  };
  // uykudan dönünce hemen kimseyi atma
  addEventListener('visibilitychange', () => { if (document.hidden) return; sonVeri = Date.now(); for (const id of sonGorulen.keys()) sonGorulen.set(id, sonVeri); });
  const bosYer = () => YERLER.findIndex((_, i) => !oyuncular.some((o) => o.yer === i));

  function yay() {
    if (rol !== 'kurucu') return;
    odaDugme.textContent = `Oda ${kod} · ${oyuncular.length} kişi`;
    for (const [id, h] of hatlar) h.send({ t: 'oda', sen: id, oyuncular, ayar: ayarlar(), basladi, kod });
    lobi();
  }

  async function kur(ad) {
    if (mesgul) return;
    mesgul = true; uyari = 'Oda kuruluyor…'; giris();
    let Peer;
    try { Peer = await kitaplik(); } catch { return bozuldu('Bağlantı kitaplığı yüklenemedi. İnterneti kontrol et.'); }
    // sayfa yenilense de aynı kod: gönderilmiş bağlantı ölmesin
    const dene = (kalan) => {
      kod = (kalan === 3 && sessionStorage.getItem('balik-kod')) || String(1000 + Math.floor(Math.random() * 9000));
      peer = new Peer(ON_EK + kod);
      peer.on('error', (e) => { if (e.type === 'unavailable-id' && kalan) { peer.destroy(); dene(kalan - 1); } else if (!rol) bozuldu('Oda kurulamadı: ' + e.type); });
      // eşleştirme sunucusu koparsa yeniden bağlan, yoksa yeni gelen giremez
      peer.on('disconnected', () => setTimeout(() => { if (peer && !peer.destroyed && peer.disconnected) peer.reconnect(); }, 2000));
      peer.on('open', () => {
        if (rol) return;
        mesgul = false; uyari = ''; adresYaz(''); sessionStorage.setItem('balik-kod', kod); rol = 'kurucu'; benimId = 'k'; basladi = false;
        oyuncular = [{ id: 'k', ad, hazir: true, yer: 0 }]; benimYer = 0; otur(YERLER[0]);
        liste.hidden = false; lobi();
      });
      peer.on('connection', kabul);
    };
    dene(3);
  }

  function kabul(hat) {
    const id = 'm' + ++sayac;
    hat.on('data', (v) => {
      sonGorulen.set(id, Date.now());
      if (v?.t === 'merhaba') {
        if (hatlar.has(id)) return;
        const yer = bosYer();
        if (yer < 0) { hat.send({ t: 'dolu' }); return; }
        hatlar.set(id, hat); const once = [...oyuncular];
        oyuncular.push({ id, ad: metin(v.ad) || 'Balıkçı', hazir: basladi, yer }); haberVer(once); yay();
        for (const [kim, y] of olanlar()) hat.send({ t: 'olay', kim, y }); // sonradan gelen kurulu meraya katılır
        return;
      }
      const o = oyuncular.find((x) => x.id === id);
      if (!o) return;
      if (v?.t === 'hazir') { o.hazir = !!v.v; yay(); }
      if (v?.t === 'durum') durumlar.set(id, temizDurum(v.d));
      if (v?.t === 'olay' && v.y && v.y.ne !== 'liman') { olayGeldi(id, v.y); for (const [b, h] of hatlar) if (b !== id) h.send({ t: 'olay', kim: id, y: v.y }); }
      if (v?.t === 'ses' && v.veri) {
        if (v.kime === 'k') konus.sinyal(id, v.veri);
        else hatlar.get(v.kime)?.send({ t: 'ses', kimden: id, veri: v.veri });
      }
    });
    const gitti = () => { sonGorulen.delete(id); if (!hatlar.delete(id)) return; const once = oyuncular; oyuncular = oyuncular.filter((o) => o.id !== id); durumlar.delete(id); haberVer(once); yay(); };
    hat.on('close', gitti);
    hat.on('iceStateChanged', (s) => { if (s === 'disconnected' || s === 'failed') gitti(); });
  }

  async function katil(girilen, ad) {
    if (mesgul) return;
    if (!/^\d{4}$/.test(girilen)) { uyari = 'Kod 4 rakam olmalı.'; return giris(); }
    mesgul = true; uyari = 'Odaya bağlanılıyor…'; giris();
    let Peer;
    try { Peer = await kitaplik(); } catch { return bozuldu('Bağlantı kitaplığı yüklenemedi. İnterneti kontrol et.'); }
    kod = girilen; peer = new Peer();
    const sure = setTimeout(() => { if (!rol) bozuldu('Odaya bağlanılamadı. Yönetici oyunu açık tutmalı; tekrar dene.'); }, 25000);
    peer.on('error', (e) => { if (!rol) { clearTimeout(sure); bozuldu(e.type === 'peer-unavailable' ? 'Bu kodla açık oda yok. Yönetici sayfayı açık tutup "Oda kur"a basmış olmalı.' : 'Bağlantı kurulamadı. İnterneti kontrol et.'); } });
    peer.on('open', () => {
      kurucuHat = peer.connect(ON_EK + kod);
      kurucuHat.on('open', () => kurucuHat.send({ t: 'merhaba', ad }));
      const buPeer = peer;
      kurucuHat.on('close', () => { if (peer === buPeer) geriDon(); });
      kurucuHat.on('data', (v) => {
        sonVeri = Date.now();
        if (v?.t === 'dolu') { clearTimeout(sure); return bozuldu('Oda dolu.'); }
        if (v?.t === 'oda') {
          clearTimeout(sure);
          const ilk = !rol, basliyor = v.basladi && !basladi, once = oyuncular;
          rol = 'misafir'; mesgul = false; uyari = ''; adresYaz(kod); benimId = v.sen; oyuncular = v.oyuncular; basladi = v.basladi;
          uygula(v.ayar);
          const yer = oyuncular.find((o) => o.id === benimId)?.yer;
          if (yer != null && yer !== benimYer) { benimYer = yer; otur(YERLER[yer]); }
          liste.hidden = false;
          odaDugme.textContent = `Oda ${kod} · ${oyuncular.length} kişi`;
          if (!ilk) haberVer(once);
          if (ilk || !perde.hidden) lobi();
          if (basliyor) { perde.hidden = true; bildir(ilk ? 'Tekneye katıldın, rastgele!' : 'Av başladı, rastgele!', 2.5); }
        }
        if (v?.t === 'ses' && v.veri && oyuncular.some((o) => o.id === v.kimden)) konus.sinyal(v.kimden, v.veri);
        if (v?.t === 'olay' && v.y) olayGeldi(v.kim, v.y);
        if (v?.t === 'herkes') {
          tekneUygula(sayi(v.tekne?.[0], -200, 200), sayi(v.tekne?.[1], -200, 200), sayi(v.tekne?.[2], -7, 7));
          durumlar.clear();
          for (const [id, d] of Object.entries(v.d)) if (id !== benimId) durumlar.set(id, temizDurum(d));
        }
      });
    });
  }

  // ---------- diğer oyuncular ----------
  const malzeme = (color) => new THREE.MeshLambertMaterial({ color });
  const RENKLER = [0xd9573b, 0x2f7fbf, 0x3d9a55, 0xd8a32a, 0x8a55b5, 0x2a9d9d, 0xc2477f, 0x6b7a2a, 0x4a5bd0, 0x8a5a3a];
  function adEtiketi(ad) {
    const c = el('canvas', { width: 256, height: 64 }), k = c.getContext('2d');
    k.font = 'bold 34px system-ui'; k.textAlign = 'center'; k.lineWidth = 5; k.strokeStyle = '#08202e'; k.strokeText(ad, 128, 42); k.fillStyle = '#fff'; k.fillText(ad, 128, 42);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
    s.scale.set(0.95, 0.24, 1); return s;
  }
  function govdeKur(o) {
    const g = new THREE.Group(), renk = malzeme(RENKLER[o.yer % RENKLER.length]);
    const kisi = new THREE.Group(), don = new THREE.Group();
    const uzuv = (x, y, boy, mat) => { const k = new THREE.Group(), m = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, boy, 3, 6), mat); m.position.y = -boy / 2 - 0.03; k.position.set(x, y, 0); k.add(m); don.add(k); return k; };
    const pantolon = malzeme(0x26333f);
    const bacaklar = [uzuv(-0.09, 0.66, 0.38, pantolon), uzuv(0.09, 0.66, 0.38, pantolon)];
    const kollar = [uzuv(-0.23, 1.14, 0.34, renk), uzuv(0.23, 1.14, 0.34, renk)];
    kollar.forEach((k) => (k.rotation.x = 0.9)); // eller kamışta
    const beden = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.36, 3, 8), renk); beden.position.y = 0.92;
    const bas = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), malzeme(0xd9a878)); bas.position.y = 1.4;
    const yazi = adEtiketi(o.ad); yazi.position.y = 2.2;
    don.add(beden, bas);
    kisi.add(don, yazi);
    // model yüklenince eklemli insan gelir, basit gövde kalkar
    const m = { insan: null };
    insanYap(oyuncuTipi(o.yer, RENKLER[o.yer % RENKLER.length])).then((i) => { if (!i) return; m.insan = i; don.clear(); i.g.position.y = 0.2; don.add(i.g); });
    const cizgi = (renkKodu) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: renkKodu })); l.frustumCulled = false; return l; };
    const kamis = elKamisi(), ip = cizgi(0x9dffb0);
    g.add(kisi, kamis); (tekne ?? sahne).add(g); sahne.add(ip);
    return Object.assign(m, { g, kisi, don, bacaklar, kamis, ip, adim: 0, yuru: 0 });
  }
  const elYer = new THREE.Vector3(), ucYer = new THREE.Vector3();
  const uclar = (cizgi, a, b) => { const p = cizgi.geometry.attributes.position; p.setXYZ(0, ...a); p.setXYZ(1, ...b); p.needsUpdate = true; };

  function kare(dt) {
    for (const [id, m] of govdeler) if (!durumlar.has(id) || !rol) { m.g.removeFromParent(); m.ip.removeFromParent(); govdeler.delete(id); }
    if (!rol) return konus.kare(dt, null);
    const ben = durumAl();
    konus.kare(dt, { id: benimId, x: ben.x, z: ben.z, yaw: ben.yaw, kamarada: kamarada(ben.x, ben.z) },
      [...durumlar].map(([id, d]) => ({ id, x: d.x, z: d.z, mk: d.mk, kamarada: kamarada(d.x, d.z) })));
    for (const [id, d] of durumlar) {
      const o = oyuncular.find((x) => x.id === id);
      if (!o) continue;
      let m = govdeler.get(id);
      if (!m) { m = govdeKur(o); govdeler.set(id, m); m.kisi.position.set(d.x, 0, d.z); }
      const k = Math.min(1, dt * 10);
      const fx = (d.x - m.kisi.position.x) * k, fz = (d.z - m.kisi.position.z) * k;
      m.kisi.position.x += fx; m.kisi.position.z += fz;
      const hiz = dt ? Math.hypot(fx, fz) / dt : 0;
      m.adim += hiz > 0.15 ? dt * 9 : 0;
      m.bacaklar.forEach((b, i) => (b.rotation.x = hiz > 0.15 ? Math.sin(m.adim + i * Math.PI) * 0.6 : 0));
      m.don.rotation.y += Math.atan2(Math.sin(d.yaw - m.don.rotation.y), Math.cos(d.yaw - m.don.rotation.y)) * k;
      m.yuru += ((hiz > 0.15 ? 1 : 0) - m.yuru) * Math.min(1, dt * 8);
      elYer.set(m.kisi.position.x - Math.sin(d.yaw) * 0.25, 1.05, m.kisi.position.z - Math.cos(d.yaw) * 0.25);
      if (m.insan) {
        m.insan.poz(performance.now() / 1000, 'olta', m.yuru, m.adim);
        m.g.updateWorldMatrix(true, true); m.g.worldToLocal(m.insan.p.elD.getWorldPosition(elYer));
      }
      m.kamis.userData.kur(elYer, ucYer.set(...d.uc));
      m.ip.visible = d.suda; if (d.suda) uclar(m.ip, d.uc, d.yem);
    }
  }
  // saniyede 10 kez paylaş; sekme arkadayken de sürer (tarayıcı yavaşlatır)
  setInterval(() => {
    if (!rol) return;
    // sessizce kopanları ayıkla (arka plandaki sekme saniyede 1 gönderir)
    const simdi = Date.now();
    if (rol === 'misafir' && simdi - sonVeri > 45000) return geriDon();
    if (rol === 'kurucu') for (const [id, t] of sonGorulen) if (simdi - t > 90000) { sonGorulen.delete(id); hatlar.get(id)?.close(); if (hatlar.delete(id)) { const once = oyuncular; oyuncular = oyuncular.filter((o) => o.id !== id); durumlar.delete(id); haberVer(once); yay(); } }
    const benim = { ...durumAl(), mik: konus.mik.acik ? 1 : 0 };
    if (rol === 'misafir') kurucuHat.send({ t: 'durum', d: benim });
    else {
      const d = Object.fromEntries(durumlar); d.k = benim;
      for (const h of hatlar.values()) h.send({ t: 'herkes', d, tekne: tekneAl() });
    }
    const hepsi = new Map(durumlar).set(benimId, benim);
    liste.replaceChildren(el('b', { textContent: 'Oda ' + kod }), ...oyuncular.map((o) => {
      const d = hepsi.get(o.id);
      return el('div', { textContent: `${konus.konusuyor(o.id === benimId ? null : o.id) ? '🎤 ' : ''}${o.ad}${d && !d.mik ? ' (mikrofon kapalı)' : ''}: ${d?.adet ?? 0} balık · ${(d?.kg ?? 0).toFixed(1)} kg${d?.elde ? ' · ' + d.elde : ''}` });
    }));
  }, 100);

  addEventListener('pagehide', () => peer?.destroy());
  kitaplik().catch(() => {}); // giriş hızlansın diye önden indir
  giris();

  return {
    kare,
    yenile() { for (const m of govdeler.values()) { m.g.removeFromParent(); m.ip.removeFromParent(); } govdeler.clear(); }, // grafik seviyesi değişince gövdeler yeni modelle kurulur
    yay,
    // yem atma, torba, limana dönüş: bir kez gönderilir, herkes kendi suyunda uygular
    olay: (y) => { if (rol === 'misafir') kurucuHat.send({ t: 'olay', y }); else if (rol) for (const h of hatlar.values()) h.send({ t: 'olay', kim: 'k', y }); },
    mikrofon: () => konus.mikDegistir(),
    konus,
    get acik() { return !!rol; },
    get misafir() { return rol === 'misafir'; },
    kilitli: (ad) => rol === 'misafir' && KILITLI.includes(ad),
  };
}
