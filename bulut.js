// Balıkların kalıcı kopyası: önce cihaza yazılır, sonra buraya gönderilir; ulaşana kadar sırada bekler.
// Kişi ad soyad ve PIN'le tanınır. Veri tabanı kuralı silmeyi ve değiştirmeyi kabul etmez, yalnız ekler.
import { kayit, adAnahtari } from './kayit.js';
import { TURLER } from './turler.js';
import { BULUT } from './bulutayar.js';

const YEREL = location.port === '8084', sinama = YEREL && new URLSearchParams(location.search).get('bulut'); // yerel denemede sahte sunucu
const PROJE = sinama ? 'deneme' : BULUT.proje, KOK = YEREL ? 'deneme' : 'oyuncu';
const KIMLIK = sinama ? `http://${location.hostname}:${sinama}/kimlik/` : 'https://identitytoolkit.googleapis.com/v1/accounts:';
const BELGE = `projects/${PROJE}/databases/(default)/documents`, VERI = (sinama ? `http://${location.hostname}:${sinama}/` : 'https://firestore.googleapis.com/v1/') + BELGE;
const acik = !!(PROJE && crypto.subtle), PAKET = 200, SAYFA = 300;

const yazi = (s) => new TextEncoder().encode(s);
const onalti = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
// ad ve PIN olduğu gibi gitmez: adresin ve parolanın izi gider
async function izler(ad, pin) {
  const a = adAnahtari(ad), k = await crypto.subtle.importKey('raw', yazi(a + '|' + pin), 'PBKDF2', false, ['deriveBits']);
  const p = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: yazi('balik-dostum|' + a), iterations: 200000 }, k, 192);
  const e = await crypto.subtle.digest('SHA-256', yazi('balik-dostum|' + a));
  return { email: `${YEREL ? 'd' : 'o'}${onalti(e).slice(0, 32)}@balik.example.com`, password: onalti(p) };
}
async function iste(url, govde, jeton) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
  try {
    const y = await fetch(url, { method: govde ? 'POST' : 'GET', signal: c.signal, headers: { ...(govde && { 'Content-Type': 'application/json' }), ...(jeton && { Authorization: 'Bearer ' + jeton }) }, body: govde && JSON.stringify(govde) });
    const v = await y.json().catch(() => ({}));
    if (!y.ok) throw Object.assign(new Error(v.error?.message ?? 'HTTP ' + y.status), { kod: y.status });
    return v;
  } finally { clearTimeout(t); }
}
const kimlikIste = (is, g) => iste(`${KIMLIK}${is}?key=${BULUT.anahtar}`, { ...g, returnSecureToken: true });
// kayıtlıysa girer, değilse açar. PIN tutmazsa hata.message 'PIN' olur
async function oturumAc(ad, pin) {
  const g = await izler(ad, pin);
  let y;
  try { y = await kimlikIste('signInWithPassword', g); } catch (e) {
    if (!/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(e.message)) throw e;
    try { y = await kimlikIste('signUp', g); } catch (h) { throw /EMAIL_EXISTS/.test(h.message) ? new Error('PIN') : h; }
  }
  return { uid: y.localId, jeton: y.idToken, son: Date.now() + (Number(y.expiresIn) || 3600) * 1000 - 120000, ad, pin };
}

// ---------- belge biçimi ----------
const sayi = (n) => ({ doubleValue: Number(n) || 0 }), metin = (s) => ({ stringValue: String(s ?? '').slice(0, 40) });
const oku = (f) => (f?.stringValue ?? Number(f?.doubleValue ?? f?.integerValue ?? 0));
const belge = ([, t, k, z, m, y, r]) => ({ t: metin(t), k: sayi(k), z: sayi(z), m: metin(m), y: metin(y), r: sayi(r) });
const satir = (d) => { const f = d.fields ?? {}; return [d.name.split('/').pop(), oku(f.t), oku(f.k), oku(f.z), oku(f.m), oku(f.y), oku(f.r)]; };
const gecerli = (b) => TURLER[b[1]] && b[2] > 0 && b[2] < 100 && b[3] > 0;

const IZ = (id) => 'balik-bulut-' + id;
const izOku = (id) => { try { const v = JSON.parse(localStorage.getItem(IZ(id))); if (v && Array.isArray(v.g)) return v; } catch { /* baştan */ } return { g: [], son: '', eski: '', uid: '' }; };
const izYaz = (id, v) => { try { localStorage.setItem(IZ(id), JSON.stringify(v)); } catch { /* yer yok: bir sonrakinde yeniden gönderilir, çift yazılmaz */ } };

let oturum = null, calisiyor = null, yeniden = false, hal = acik ? 'bekle' : 'kapali', bekle = 0, zaman = 0;
const dinleyen = new Set(), halYaz = (h) => { if (hal !== h) { hal = h; dinleyen.forEach((f) => f()); } };

async function oturumBul(id) {
  if (oturum && oturum.ad === kayit.ad && oturum.pin === kayit.pin && Date.now() < oturum.son) return oturum;
  const iz = izOku(id);
  try { oturum = await oturumAc(kayit.ad, kayit.pin); } catch (e) {
    if (e.message !== 'PIN' || !iz.pin || iz.pin === kayit.pin || iz.ad !== adAnahtari(kayit.ad)) throw e;
    // PIN bu cihazda değişmiş: eskisiyle girip buluttakini de değiştirir
    const eski = await oturumAc(kayit.ad, iz.pin);
    await kimlikIste('update', { idToken: eski.jeton, password: (await izler(kayit.ad, kayit.pin)).password });
    oturum = await oturumAc(kayit.ad, kayit.pin);
  }
  if (kayit.id !== id) throw new Error('kişi değişti');
  // ad değiştiyse ya da başka hesapsa her şey yeni yere baştan gönderilir
  izYaz(id, { ...(iz.uid === oturum.uid ? iz : { g: [], son: '', eski: '' }), uid: oturum.uid, pin: oturum.pin, ad: adAnahtari(oturum.ad) });
  return oturum;
}
async function esitle() {
  const id = kayit.id;
  if (!acik || !id) return;
  const o = await oturumBul(id), kisi = `/${KOK}/${o.uid}`, iz = izOku(id);
  const ayni = () => { if (kayit.id !== id) throw new Error('kişi değişti'); };
  // 1) buluttakini al
  if (!iz.eskiAlindi) {
    try { const d = await iste(VERI + kisi, null, o.jeton); ayni(); if (d.fields?.eski) kayit.eskiBirlestir(JSON.parse(oku(d.fields.eski))); } catch (e) { if (e.kod !== 404) throw e; }
    iz.eskiAlindi = 1;
  }
  for (;;) {
    const s = { from: [{ collectionId: 'av' }], orderBy: [{ field: { fieldPath: 's' }, direction: 'ASCENDING' }, { field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: SAYFA };
    if (iz.son) s.startAt = { before: false, values: [{ timestampValue: iz.son }, { referenceValue: iz.sonAd }] };
    const l = (await iste(`${VERI}${kisi}:runQuery`, { structuredQuery: s }, o.jeton)).filter((x) => x.document).map((x) => x.document);
    ayni();
    if (!l.length) break;
    const b = l.map(satir).filter(gecerli);
    if (!kayit.birlestir(b)) throw new Error('cihazda yer yok');
    iz.g = [...new Set([...iz.g, ...b.map((x) => x[0])])]; iz.son = l.at(-1).fields.s.timestampValue; iz.sonAd = l.at(-1).name;
    izYaz(id, iz);
    if (l.length < SAYFA) break;
  }
  // 2) cihazdakini gönder
  const eski = JSON.stringify(kayit.eski);
  if (iz.eski !== eski || iz.kisa !== kayit.kisa) {
    await iste(`${VERI}:commit`, { writes: [{ update: { name: BELGE + kisi, fields: { ad: metin(kayit.kisa), eski: { stringValue: eski.slice(0, 5000) } } } }] }, o.jeton);
    iz.eski = eski; iz.kisa = kayit.kisa; izYaz(id, iz);
  }
  for (;;) {
    ayni();
    const g = new Set(iz.g), yeni = kayit.hepsi().filter((b) => !g.has(b[0])).slice(0, PAKET);
    if (!yeni.length) break;
    await iste(`${VERI}:commit`, { writes: yeni.map((b) => ({ update: { name: `${BELGE}${kisi}/av/${b[0]}`, fields: belge(b) }, updateTransforms: [{ fieldPath: 's', setToServerValue: 'REQUEST_TIME' }] })) }, o.jeton);
    iz.g.push(...yeni.map((b) => b[0])); izYaz(id, iz);
  }
}
function calis() {
  if (!acik || !kayit.var) return;
  if (calisiyor) { yeniden = true; return; }
  clearTimeout(zaman); zaman = 0; halYaz('gidiyor');
  calisiyor = esitle().then(() => { bekle = 0; halYaz('tamam'); }, (e) => {
    if (e.kod === 401) oturum = null;
    halYaz(e.message === 'PIN' ? 'pin' : 'sirada');
    bekle = Math.min(600, bekle ? bekle * 2 : 10); zaman = setTimeout(calis, bekle * 1000);
    if (YEREL) console.info('bulut:', e.message);
  }).finally(() => { calisiyor = null; dinleyen.forEach((f) => f()); if (yeniden) { yeniden = false; yakinda(); } });
}
let yakin = 0;
const yakinda = () => { if (!yakin) yakin = setTimeout(() => { yakin = 0; calis(); }, 1500); };
const sirada = () => { if (!kayit.id) return 0; const g = new Set(izOku(kayit.id).g); return kayit.hepsi().filter((b) => !g.has(b[0])).length; };

if (acik) {
  kayit.dinle(() => { if (kayit.var && (sirada() || izOku(kayit.id).pin !== kayit.pin || izOku(kayit.id).kisa !== kayit.kisa)) yakinda(); });
  addEventListener('online', () => { bekle = 0; calis(); });
  addEventListener('visibilitychange', () => { if (document.hidden && sirada()) calis(); });
  setInterval(() => { if (!document.hidden && !zaman) calis(); }, 300000); // öbür cihazda tutulanlar
  setTimeout(calis, 1500);
}
// tarayıcı yer açmak için bu sitenin verisini kendiliğinden silmesin
navigator.storage?.persist?.().catch(() => {});

export const bulut = {
  acik, calis, dinle: (f) => dinleyen.add(f),
  // giriş yapılırken: '' uygun ya da internet yok, 'pin' ad kayıtlı ama PIN başka
  async bak(ad, pin) {
    if (!acik) return '';
    try { oturum = await oturumAc(ad, pin); return ''; } catch (e) { return e.message === 'PIN' ? 'pin' : ''; }
  },
  get durum() {
    if (!acik) return 'Yalnız bu cihazda saklanıyor';
    if (!kayit.var) return '';
    const n = sirada();
    if (hal === 'pin') return 'Buluta gidemiyor: PIN’in buluttakiyle aynı değil';
    return n ? `${n} balık buluta gitmek için sırada` : hal === 'tamam' ? 'Bulutta saklı ✓' : hal === 'gidiyor' ? 'Buluta bakılıyor…' : 'Buluta ulaşılamadı, yeniden denenecek';
  },
};
