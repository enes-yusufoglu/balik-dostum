// Balıkların kalıcı kopyası: önce cihaza yazılır, sonra buraya gönderilir; ulaşana kadar sırada bekler.
// Kişi kullanıcı adı ve şifreyle tanınır (108 ve öncesinde ad soyad ve PIN'le; onların kaydı eski yerinde sürer).
// Balıklar giriş hesabına değil kişi numarasına bağlıdır: şifre sıfırlansa da yerinde kalır. Kural silmeyi ve değiştirmeyi kabul etmez, yalnız ekler.
import { SURUM } from './surum.js';
import { kayit, adAnahtari, kullaniciKodu } from './kayit.js';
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
export async function iste(url, govde, jeton) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
  try {
    const y = await fetch(url, { method: govde ? 'POST' : 'GET', signal: c.signal, headers: { ...(govde && { 'Content-Type': 'application/json' }), ...(jeton && { Authorization: 'Bearer ' + jeton }) }, body: govde && JSON.stringify(govde) });
    const v = await y.json().catch(() => ({}));
    if (!y.ok) throw Object.assign(new Error(v.error?.message ?? 'HTTP ' + y.status), { kod: y.status });
    return v;
  } finally { clearTimeout(t); }
}
// giriş istekleri: bağlantı bir an koparsa kullanıcıya hata göstermeden bir kez daha denenir
const dene = async (is) => { try { return await is(); } catch (e) { if ((e.kod && e.kod < 500) || navigator.onLine === false) throw e; await new Promise((r) => setTimeout(r, 700)); return is(); } };
export const kimlikIste = (is, g) => iste(`${KIMLIK}${is}?key=${BULUT.anahtar}`, { ...g, returnSecureToken: true });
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

// ---------- kullanıcı adıyla giriş ----------
export const YER = { veri: VERI, belge: BELGE, uye: YEREL ? 'uyedeneme' : 'uye', giris: YEREL ? 'girisdeneme' : 'giris', genel: '/genel/' + KOK, iz: YEREL ? 'izdeneme' : 'iz', on: YEREL ? 'd' : '' };
// e: kullanıcının giriş kodu (şifre sıfırlanınca yenilenir). Şifre olduğu gibi gitmez, izi gider
export async function girisIzi(e, sifre) {
  const k = await crypto.subtle.importKey('raw', yazi(e + '|' + sifre), 'PBKDF2', false, ['deriveBits']);
  return { email: `${YEREL ? 'd' : 'o'}k${e}@balik.example.com`, password: onalti(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: yazi('balik-dostum|' + e), iterations: 200000 }, k, 192)) };
}
export async function jetonYenile(rt) {
  const v = await iste('https://securetoken.googleapis.com/v1/token?key=' + BULUT.anahtar, { grant_type: 'refresh_token', refresh_token: rt });
  return { uid: v.user_id, jeton: v.id_token, rt: v.refresh_token, son: Date.now() + (Number(v.expires_in) || 3600) * 1000 - 120000 };
}
const acikla = (e) => (/TOO_MANY/.test(e.message) ? 'Çok deneme oldu. Birkaç dakika bekleyip yeniden dene.' : /INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT/.test(e.message) ? 'Şifre tutmadı.' : e.soz ? e.message : 'Sunucuya ulaşılamadı. İnternetini kontrol edip yeniden dene.');
const soz = (m) => Object.assign(new Error(m), { soz: 1 });
const uyeOku = (d) => { const f = d.fields ?? {}; return { k: oku(f.k), u: oku(f.u), ad: oku(f.ad), e: oku(f.e), a: f.a?.booleanValue === true, ilk: f.ilk?.stringValue ?? '', oda: f.oda?.stringValue ?? '' }; };
const uyeDegis = (uid, alanlar, jeton) => iste(`${VERI}:commit`, { writes: [{ update: { name: `${BELGE}/${YER.uye}/${uid}`, fields: Object.fromEntries(Object.entries(alanlar).map(([k, v]) => [k, { stringValue: v }])) }, updateMask: { fieldPaths: Object.keys(alanlar) }, currentDocument: { exists: true } }] }, jeton);

// ---------- belge biçimi ----------
const sayi = (n) => ({ doubleValue: Number(n) || 0 }), metin = (s) => ({ stringValue: String(s ?? '').slice(0, 40) });
const oku = (f) => (f?.stringValue ?? Number(f?.doubleValue ?? f?.integerValue ?? 0));
const belge = ([, t, k, z, m, y, r]) => ({ t: metin(t), k: sayi(k), z: sayi(z), m: metin(m), y: metin(y), r: sayi(r) });
const satir = (d) => { const f = d.fields ?? {}; return [d.name.split('/').pop(), oku(f.t), oku(f.k), oku(f.z), oku(f.m), oku(f.y), oku(f.r)]; };
const gecerli = (b) => TURLER[b[1]] && b[2] > 0 && b[2] < 100 && b[3] > 0;

// para ve envanter kaydı buluttaki 5000 harf sınırını aşarsa sıkıştırılır, kesik gitmez
const akit = async (b, a) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(a)).arrayBuffer());
async function eskiPaket(s) {
  if (s.length <= 5000) return s;
  const z = 'z:' + btoa(String.fromCharCode(...await akit(yazi(s), new CompressionStream('deflate-raw'))));
  if (z.length > 5000) throw new Error('kayıt sığmıyor');
  return z;
}
async function eskiAc(s) {
  try { return JSON.parse(s.startsWith('z:') ? new TextDecoder().decode(await akit(Uint8Array.from(atob(s.slice(2)), (c) => c.charCodeAt(0)), new DecompressionStream('deflate-raw'))) : s); } catch { return null; } // eskiden kesik gitmiş kayıt eşitlemeyi durdurmaz
}
const IZ = (id) => 'balik-bulut-' + id;
const izOku = (id) => { try { const v = JSON.parse(localStorage.getItem(IZ(id))); if (v && Array.isArray(v.g)) return v; } catch { /* baştan */ } return { g: [], son: '', eski: '', uid: '' }; };
const izYaz = (id, v) => { if (kayit.tasan) return; try { // cihaza sığmayan balık varken iz ilerlemez: açılınca buluttan yeniden alınır
  localStorage.setItem(IZ(id), JSON.stringify(v)); } catch { /* yer yok: bir sonrakinde yeniden gönderilir, çift yazılmaz */ } };

let oturum = null, calisiyor = null, yeniden = false, hal = acik ? 'bekle' : 'kapali', bekle = 0, zaman = 0;
const dinleyen = new Set(), halYaz = (h) => { if (hal !== h) { hal = h; dinleyen.forEach((f) => f()); } };

let uyeBakis = 0;
async function uyeOturumu(id) {
  const u = kayit.uye;
  if (oturum?.k === u.k && Date.now() < oturum.son) {
    if (Date.now() - uyeBakis > 240000) { // yönetici oyun sürerken odasını değiştirmiş olabilir
      uyeBakis = Date.now(); const s = oturum;
      try { const d = uyeOku(await iste(`${VERI}/${YER.uye}/${s.uid}`, null, s.jeton)); if (kayit.id === id && kayit.uye?.k === u.k) kayit.uyeYaz({ oda: d.oda }); } catch { /* bir sonrakinde */ }
    }
    if (oturum) return oturum;
  }
  let o;
  // bu sırada şifre değişmiş ya da yeniden girilmiş olabilir: eski anahtarın sonucu yenisinin üstüne yazılmaz
  const guncel = () => kayit.id === id && kayit.uye?.rt === u.rt;
  try { o = await jetonYenile(u.rt); } catch (e) { if (/TOKEN_EXPIRED|USER_|INVALID_REFRESH/.test(e.message)) { if (!guncel()) throw new Error('kişi değişti'); kayit.uyeYaz({ gecmez: 'cikis' }); throw new Error('CIKIS'); } throw e; }
  let d = null;
  try { d = uyeOku(await iste(`${VERI}/${YER.uye}/${o.uid}`, null, o.jeton)); } catch (e) { if (e.kod !== 404) throw e; }
  if (!guncel()) throw new Error('kişi değişti');
  const gecmez = !d ? 'cikis' : d.a ? '' : 'kapali';
  uyeBakis = Date.now(); kayit.uyeYaz({ rt: o.rt, gecmez, ...(d && { u: d.u, oda: d.oda }) }, d?.ad);
  if (gecmez) throw new Error(gecmez === 'cikis' ? 'CIKIS' : 'KAPALI');
  oturum = { ...o, k: u.k };
  const iz = izOku(id); if (iz.uid !== u.k) izYaz(id, { g: [], son: '', eski: '', uid: u.k });
  return oturum;
}
async function oturumBul(id) {
  if (kayit.uye) return uyeOturumu(id);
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
const buAcilis = new Set();
async function esitle() {
  const id = kayit.id;
  if (!acik || !id) return;
  const o = await oturumBul(id), kisi = `/${KOK}/${o.k ?? o.uid}`, iz = izOku(id);
  const ayni = () => { if (kayit.id !== id) throw new Error('kişi değişti'); };
  // 1) buluttakini al. Bu sürümün tanımadığı tür atlandıysa sürüm değişince hepsi yeniden alınır
  if (iz.atla && iz.atla !== SURUM.no) { iz.son = ''; iz.atla = 0; }
  if (!iz.eskiAlindi || !buAcilis.has(id)) { // her açılışta bir kez: görünüş başka cihazda değişmiş olabilir
    try { const d = await iste(VERI + kisi, null, o.jeton); const g = d.fields?.eski && await eskiAc(oku(d.fields.eski)); ayni(); if (g) kayit.eskiBirlestir(g); } catch (e) { if (e.kod !== 404) throw e; }
    iz.eskiAlindi = 1; buAcilis.add(id);
  }
  for (;;) {
    const s = { from: [{ collectionId: 'av' }], orderBy: [{ field: { fieldPath: 's' }, direction: 'ASCENDING' }, { field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: SAYFA };
    if (iz.son) s.startAt = { before: false, values: [{ timestampValue: iz.son }, { referenceValue: iz.sonAd }] };
    const l = (await iste(`${VERI}${kisi}:runQuery`, { structuredQuery: s }, o.jeton)).filter((x) => x.document).map((x) => x.document);
    ayni();
    if (!l.length) break;
    const b = l.map(satir).filter(gecerli);
    if (!kayit.birlestir(b)) throw new Error('cihazda yer yok');
    if (b.length < l.length) iz.atla = SURUM.no;
    iz.g = [...new Set([...iz.g, ...b.map((x) => x[0])])]; iz.son = l.at(-1).fields.s.timestampValue; iz.sonAd = l.at(-1).name;
    izYaz(id, iz);
    if (l.length < SAYFA) break;
  }
  // 2) cihazdakini gönder
  const eski = JSON.stringify(kayit.eski);
  if (iz.eski !== eski || iz.kisa !== kayit.kisa) {
    let paket = null; try { paket = await eskiPaket(eski); } catch { /* balıklar yine gitsin */ }
    if (paket) await iste(`${VERI}:commit`, { writes: [{ update: { name: BELGE + kisi, fields: { ad: metin(kayit.kisa), eski: { stringValue: paket } } } }] }, o.jeton);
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
    if (e.kod === 401 || e.kod === 403) oturum = null; // 403: hesap durdurulmuş ya da sıfırlanmış olabilir, yeniden bakılır
    halYaz({ PIN: 'pin', CIKIS: 'cikis', KAPALI: 'kapali' }[e.message] ?? 'sirada');
    bekle = Math.min(e.kod ? 600 : 60, bekle ? bekle * 2 : 5); zaman = setTimeout(calis, bekle * 1000); // internet yoksa sık, sunucu geri çeviriyorsa seyrek
    if (YEREL) console.info('bulut:', e.message);
  }).finally(() => { calisiyor = null; dinleyen.forEach((f) => f()); if (yeniden) { yeniden = false; yakinda(); } });
}
let yakin = 0;
const yakinda = () => { if (!yakin) yakin = setTimeout(() => { yakin = 0; calis(); }, 1500); };
const sirada = () => { if (!kayit.id) return 0; const g = new Set(izOku(kayit.id).g); return kayit.hepsi().filter((b) => !g.has(b[0])).length; };

if (acik) {
  kayit.dinle(() => { if (kayit.var && !kayit.uye?.gecmez && (sirada() || izOku(kayit.id).kisa !== kayit.kisa || ((kayit.eski.gor || kayit.eski.para) && izOku(kayit.id).eski !== JSON.stringify(kayit.eski)))) yakinda(); });
  addEventListener('online', () => { bekle = 0; calis(); });
  addEventListener('visibilitychange', () => { if (document.hidden ? sirada() : zaman) { bekle = 0; calis(); } }); // oyuna dönünce uzun beklemeden yeniden bakılır
  setInterval(() => { if (!document.hidden && !zaman) calis(); }, 300000); // öbür cihazda tutulanlar
  setTimeout(calis, 1500);
}
// tarayıcı yer açmak için bu sitenin verisini kendiliğinden silmesin
navigator.storage?.persist?.().catch(() => {});

export const bulut = {
  hemen() { bekle = 0; calis(); }, get sirada() { return kayit.var && acik ? sirada() : 0; }, get tamam() { return hal === 'tamam'; },
  acik, calis, dinle: (f) => dinleyen.add(f),
  // kullanıcı adıyla giriş: { hata } ya da { k, u, ad, e, uid, rt, ilk } (ilk: kendi şifresini seçmesi gerekiyor)
  async gir(u, sifre) {
    if (!crypto.subtle) return { hata: 'Giriş yalnız güvenli (https) adreste çalışır.' };
    try {
      let g; try { g = await dene(() => iste(`${VERI}/${YER.giris}/${encodeURIComponent(kullaniciKodu(u))}`)); } catch (e) { throw e.kod === 404 ? soz('Bu kullanıcı adı yok. Yöneticiden adını iste.') : e; }
      const izi = await girisIzi(oku(g.fields.e), sifre), y = await dene(() => kimlikIste('signInWithPassword', izi));
      let d; try { d = uyeOku(await dene(() => iste(`${VERI}/${YER.uye}/${y.localId}`, null, y.idToken))); } catch (e) { throw e.kod === 404 ? soz('Bu hesap artık geçerli değil. Yöneticiye sor.') : e; }
      if (!d.a) throw soz('Hesabın durdurulmuş. Yöneticiye sor.');
      // şifresini seçmiş ama işareti silinememiş (bağlantı kopmuş): şimdi silinir
      if (d.ilk && d.ilk !== sifre) await uyeDegis(y.localId, { ilk: '' }, y.idToken).catch(() => {});
      return { k: d.k, u: d.u, ad: d.ad, e: d.e, uid: y.localId, rt: y.refreshToken, oda: d.oda, ilk: d.ilk === sifre };
    } catch (e) { return { hata: acikla(e) }; }
  },
  // kisi: gir() sonucu ya da kayit.uye. { hata } ya da { rt }
  async sifreDegis(kisi, eskisi, yeni) {
    try {
      const yeniIz = await girisIzi(kisi.e, yeni), eskiIz = await girisIzi(kisi.e, eskisi);
      let y; try { y = await dene(() => kimlikIste('signInWithPassword', eskiIz)); } catch (e) {
        if (!/INVALID_LOGIN|INVALID_PASSWORD/.test(e.message)) throw e;
        try { y = await kimlikIste('signInWithPassword', yeniIz); } catch { throw e; } // önceki denemede değişmiş ama yanıtı gelmemiş
      }
      const n = await kimlikIste('update', { idToken: y.idToken, password: yeniIz.password });
      let jeton = n.idToken, rt = n.refreshToken;
      if (!jeton) { const t = await dene(() => kimlikIste('signInWithPassword', yeniIz)); jeton = t.idToken; rt = t.refreshToken; }
      await uyeDegis(kisi.uid, { ilk: '' }, jeton).catch(() => {});
      oturum = null;
      return { rt };
    } catch (e) { return { hata: acikla(e) }; }
  },
  // oyun kaydı (etkinlik.js): her giriş bir belge, aynı giriş yeniden gönderilince üstüne yazılır. Yalnız yönetici okur
  async etkinlikYolla(l) {
    if (!acik || !kayit.uye) throw new Error('kapalı');
    const k = kayit.uye.k, u = kayit.uye.u, o = await uyeOturumu(kayit.id), y = (s) => ({ stringValue: s });
    await iste(`${VERI}:commit`, { writes: l.map((x) => ({
      update: { name: `${BELGE}/${YER.iz}/${o.uid}_${Math.round(x.b).toString(36)}`, fields: { k: y(k), u: metin(u), c: metin(x.c), e: { booleanValue: !!x.e }, m: y(JSON.stringify(x.m)), y: y(JSON.stringify(x.y)), o: y(JSON.stringify(x.o)), t: y(JSON.stringify(x.t ?? {})), ...Object.fromEntries(['b', 's', 'n', 'a', 'g', 'kz', 'hr', 'v'].map((a) => [a, sayi(x[a])])) } },
      updateTransforms: [{ fieldPath: 'z', setToServerValue: 'REQUEST_TIME' }] })) }, o.jeton);
  },
  async adDegis(ad) {
    try { const o = await uyeOturumu(kayit.id); await uyeDegis(o.uid, { ad }, o.jeton); kayit.uyeYaz({}, ad); return ''; } catch { return 'Değiştirilemedi: sunucuya ulaşılamadı.'; }
  },
  // eski ad + PIN kaydındaki balıklar etkin kullanıcıya eklenir. { hata } ya da { adet }
  async eskiGetir(ad, pin) {
    try {
      const once = kayit.hepsi().length, id = kayit.id, y = await kimlikIste('signInWithPassword', await izler(ad, pin)), kisi = `${VERI}/${KOK}/${y.localId}`;
      let son = null;
      for (;;) {
        const s = { from: [{ collectionId: 'av' }], orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: SAYFA, ...(son && { startAt: { before: false, values: [{ referenceValue: son }] } }) };
        const l = (await iste(kisi + ':runQuery', { structuredQuery: s }, y.idToken)).filter((x) => x.document).map((x) => x.document);
        if (kayit.id !== id) throw new Error('kişi değişti');
        if (!kayit.birlestir(l.map(satir).filter(gecerli))) throw soz('Bu cihazda kayıt yeri dolu.');
        if (l.length < SAYFA) break;
        son = l.at(-1).name;
      }
      try { const d = await iste(kisi, null, y.idToken); const g = d.fields?.eski && await eskiAc(oku(d.fields.eski)); if (g) kayit.eskiBirlestir(g); } catch (e) { if (e.kod !== 404) throw e; }
      calis();
      return { adet: kayit.hepsi().length - once };
    } catch (e) { return { hata: /INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT/.test(e.message) ? 'Bu ad ve PIN’le bulutta kayıt yok.' : acikla(e) }; }
  },
  // eski kayıtlılar da kullanıcı adıyla mı girsin? undefined: öğrenilemedi
  async zorunlu() { try { return (await iste(VERI + YER.genel)).fields?.z?.booleanValue === true; } catch (e) { return e.kod === 404 ? false : undefined; } },
  get durum() {
    if (!acik) return 'Yalnız bu cihazda saklanıyor';
    if (!kayit.var) return '';
    const n = sirada();
    if (kayit.uye?.gecmez) return kayit.uye.gecmez === 'kapali' ? 'Buluta gidemiyor: hesabın durdurulmuş' : 'Buluta gidemiyor: şifren değişmiş, yeniden giriş yap';
    if (hal === 'pin') return 'Buluta gidemiyor: PIN’in buluttakiyle aynı değil';
    return n ? `${n} balık buluta gitmek için sırada` : hal === 'tamam' ? 'Bulutta saklı ✓' : hal === 'gidiyor' ? 'Buluta bakılıyor…' : 'Buluta ulaşılamadı, yeniden denenecek';
  },
};
