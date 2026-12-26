// Kişi listesi ve yönetici paneli.
// Listeyi yalnız yönetici şifresini bilen imzalayabilir; herkes imzayı buradaki açık anahtarla denetler, sahtesi yok sayılır.
// Liste iki aktarma sunucusunda durur, her cihaz da bir kopyasını saklar ve sunucu unutursa geri koyar.
// Açıkta yalnız kısa ad ("Enes Y.") görünür. Tam adlar ve PIN'ler yönetici şifresiyle kilitli kısımdadır.
import { kayit, kisaAd, adDuzelt, adAnahtari, adHatasi, pinHatasi } from './kayit.js';
import { ACIK, TUZ, KILITLI } from './yonetimanahtar.js';

const YER = 'balik-liste', ENCOK = 40, TUR = 150000;
const b64 = (b) => btoa(Array.from(new Uint8Array(b), (x) => String.fromCharCode(x)).join(''));
const coz64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const yazi = (s) => new TextEncoder().encode(s);
const rasgele = (n) => crypto.getRandomValues(new Uint8Array(n));
const kucuk = (ad) => kisaAd(ad).toLocaleLowerCase('tr');
const EGRI = { name: 'ECDSA', namedCurve: 'P-256' }, IMZA = { name: 'ECDSA', hash: 'SHA-256' };

async function pinIzi(ad, pin, tuz) {
  const k = await crypto.subtle.importKey('raw', yazi(adAnahtari(ad) + '|' + pin), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: coz64(tuz), iterations: TUR }, k, 128));
}
async function kilitAnahtari(sifre) {
  const k = await crypto.subtle.importKey('raw', yazi(sifre.trim()), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: coz64(TUZ), iterations: 600000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const kilitle = async (k, b) => { const iv = rasgele(12); return { iv: b64(iv), c: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, b)) }; };
const ac_ = (k, z) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: coz64(z.iv) }, k, coz64(z.c));

export function listeKur({ oda, yayinla, bagli, bildir }) {
  let liste = null, ham = null, acikAnahtar = null; // liste: { no, z, u: [{ i, k, t, d }], y }
  const sunucuda = [0, 0], koyuldu = [0, 0], baglandi = [0, 0];

  async function denetle(v) {
    if (!v || typeof v.v !== 'string' || typeof v.s !== 'string' || v.v.length > 60000 || !crypto.subtle) return null;
    try {
      acikAnahtar ??= await crypto.subtle.importKey('raw', coz64(ACIK), EGRI, false, ['verify']);
      if (!await crypto.subtle.verify(IMZA, acikAnahtar, coz64(v.s), yazi(v.v))) return null;
      const l = JSON.parse(v.v);
      return l.o === oda && Number.isFinite(l.no) && Array.isArray(l.u) ? l : null;
    } catch { return null; }
  }
  function al(l, v) { if (liste && l.no <= liste.no) return; liste = l; ham = v; try { localStorage.setItem(YER, JSON.stringify(v)); } catch { /* yer yok */ } if (!kok.hidden && !mesgul) ciz(); }
  const ilk = (async () => { try { const v = JSON.parse(localStorage.getItem(YER)), l = await denetle(v); if (l) al(l, v); } catch { /* kopya yok */ } })();
  async function geldi(v, no) {
    const l = await denetle(v); await ilk;
    if (!l) sunucuda[no] = 0; // silinmiş ya da bozulmuş: aşağıda geri konur
    else { sunucuda[no] = Math.max(sunucuda[no], l.no); al(l, v); }
  }
  // sunucu listeyi unutmuşsa (ya da biri bozmuşsa) elimizdeki imzalı kopya geri konur
  // (yeni bağlanan önce sunucudakini bekler, eski kopyasını yenisinin üstüne yazmaz)
  setInterval(() => { for (const no of [0, 1]) if (!bagli().includes(no)) { baglandi[no] = 0; sunucuda[no] = 0; } else baglandi[no] ||= Date.now(); if (!liste) return; for (const no of [0, 1]) if (baglandi[no] && Date.now() - baglandi[no] > 6000 && sunucuda[no] < liste.no && Date.now() - koyuldu[no] > 60000) { koyuldu[no] = Date.now(); yayinla(ham, no); } }, 7000);

  // yazılan ad ve PIN listedeki kiminle eşleşiyor?
  async function bul(ad, pin) {
    await ilk;
    if (!liste || !crypto.subtle) return null;
    const k = kucuk(ad);
    for (const u of liste.u) if (kucuk(u.k) === k && await pinIzi(ad, pin, u.t) === u.d) return { i: u.i, d: u.d };
    return null;
  }
  const zorunlu = () => !!(liste?.z && liste.u.length);
  const onayli = () => { const o = kayit.onay; return !!o && !!liste?.u.some((u) => u.i === o.i && u.d === o.d); };
  kayit.kilit = zorunlu;

  // ---------- panel ----------
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const stil = document.createElement('style');
  stil.textContent = `
  #yonetim{color-scheme:dark;position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:rgba(4,16,26,.8);color:#eef6fa;font:14px/1.4 system-ui;text-shadow:none}
  #yonetim[hidden]{display:none} #yonetim .pen{display:flex;flex-direction:column;gap:10px;width:min(560px,96vw);max-height:94dvh;box-sizing:border-box;padding:16px;overflow:auto;background:linear-gradient(165deg,#113449,#081c2a);border:1px solid rgba(150,205,228,.25);border-radius:18px}
  #yonetim .ust{display:flex;align-items:center;gap:8px} #yonetim .ust b{flex:1;font-size:18px} #yonetim small{color:#a9c6d3}
  #yonetim button{font:600 14px system-ui;border:0;border-radius:10px;padding:9px 12px;background:#24465a;color:#eef6fa;cursor:pointer} #yonetim button.ana,#yonetim button.on{background:#ffd166;color:#10222c} #yonetim button.sil{color:#ff9a90} #yonetim button:disabled{opacity:.5}
  #yonetim input{font:500 16px system-ui;border:0;border-radius:10px;padding:10px 12px;background:#eef6fa;color:#10222c;min-width:0;box-sizing:border-box}
  #yonetim button:focus-visible,#yonetim input:focus-visible{outline:3px solid #fff;outline-offset:1px}
  #yonetim .yeni{display:grid;grid-template-columns:minmax(0,1fr) 84px auto;gap:7px} #yonetim .sifre{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px}
  #yonetim .kisi{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;gap:7px;align-items:center;background:rgba(255,255,255,.055);border-radius:11px;padding:7px 9px} #yonetim .kisi b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #yonetim .kural{display:flex;gap:10px;align-items:center;justify-content:space-between;border-top:1px solid rgba(150,205,228,.18);padding-top:10px} #yonetim .kural b{display:block} #yonetim .haber{color:#ffd166} #yonetim .haber:empty{display:none}`;
  document.head.append(stil);
  const kok = el('div', { id: 'yonetim', hidden: true }), pen = el('div', { className: 'pen' }); kok.append(pen); document.body.append(kok);
  for (const o of ['keydown', 'keyup']) kok.addEventListener(o, (e) => { if (o === 'keydown' && e.code === 'Escape') return panel(false); if (e.target.matches('input')) e.stopPropagation(); });

  let anahtar = null, imzaAnahtari = null, haber = '', mesgul = false, silinecek = '', kisiler = [], sonBag = 0;
  const taslak = { ad: '', pin: '' };
  const yeniPin = () => { let p; do p = String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, '0'); while (/^(\d)\1{3}$|1234|4321/.test(p) || kisiler.some((k) => k.pin === p)); return p; };
  const dugme = (y, is, sinif = '') => el('button', { textContent: y, onclick: is, className: sinif, disabled: mesgul });
  const ust = () => el('div', { className: 'ust' }, el('b', { textContent: 'Yönetici paneli' }), el('button', { textContent: 'Kapat', onclick: () => panel(false) }));
  const haberSatiri = () => el('div', { className: 'haber', textContent: haber });

  async function gir(sifre) {
    if (mesgul || !sifre) return;
    mesgul = true; haber = 'Bakılıyor…'; ciz();
    try {
      const k = await kilitAnahtari(sifre);
      imzaAnahtari = await crypto.subtle.importKey('pkcs8', await ac_(k, KILITLI), EGRI, false, ['sign']);
      anahtar = k; haber = ''; try { localStorage.setItem('balik-yonetici', '1'); } catch { /* yer yok */ }
    } catch { haber = 'Şifre tutmadı.'; }
    mesgul = false; await oku(); ciz();
  }
  async function oku() { if (!anahtar) return; try { kisiler = liste?.y ? JSON.parse(new TextDecoder().decode(await ac_(anahtar, liste.y))) : []; } catch { kisiler = []; haber = 'Liste okunamadı.'; } }
  // sunucudaki son liste gelmeden değişiklik yapılırsa eski kişiler silinebilir
  const listeHazir = () => bagli() && Date.now() - sonBag > 4000;
  async function kaydet(yeni, z = !!liste?.z) {
    if (!listeHazir()) { haber = 'Sunucuya bağlanılıyor, birkaç saniye sonra yeniden dene.'; return ciz(); }
    mesgul = true; haber = 'Kaydediliyor…'; ciz();
    try {
      const u = await Promise.all(yeni.map(async (k) => ({ i: k.i, k: kisaAd(k.ad), t: k.t, d: await pinIzi(k.ad, k.pin, k.t) })));
      const l = { o: oda, no: Math.max(Date.now(), (liste?.no ?? 0) + 1), z: z ? 1 : 0, u, y: await kilitle(anahtar, yazi(JSON.stringify(yeni))) };
      const v = JSON.stringify(l), paket = { v, s: b64(await crypto.subtle.sign(IMZA, imzaAnahtari, yazi(v))) };
      al(l, paket); kisiler = yeni; yayinla(paket); koyuldu.fill(Date.now()); haber = 'Kaydedildi ✓';
    } catch { haber = 'Kaydedilemedi, yeniden dene.'; }
    mesgul = false; ciz();
  }
  function ekle() {
    const ad = adDuzelt(taslak.ad), pin = taslak.pin, h = adHatasi(ad) || pinHatasi(pin) || (kisiler.some((k) => adAnahtari(k.ad) === adAnahtari(ad)) ? 'Bu isim listede var.' : '') || (kisiler.length >= ENCOK ? `En çok ${ENCOK} kişi eklenir.` : '');
    if (h) { haber = h; return ciz(); }
    taslak.ad = ''; taslak.pin = '';
    kaydet([...kisiler, { i: b64(rasgele(6)), ad, pin, t: b64(rasgele(12)) }]);
  }
  async function kopyala(k) {
    const m = `Balık Dostum\n${location.origin + location.pathname}\nAdın: ${k.ad}\nPIN: ${k.pin}`;
    try { await navigator.clipboard.writeText(m); haber = `${k.ad} için giriş bilgisi kopyalandı, mesajla gönderebilirsin.`; } catch { haber = `${k.ad} · PIN ${k.pin}`; }
    ciz();
  }
  function ciz() {
    if (!anahtar) {
      const s = el('input', { type: 'password', placeholder: 'Yönetici şifresi', autocomplete: 'current-password' });
      s.onkeydown = (e) => { if (e.key === 'Enter') gir(s.value); };
      pen.replaceChildren(ust(), el('div', { className: 'sifre' }, s, dugme('Gir', () => gir(s.value), 'ana')), haberSatiri());
      return s.focus();
    }
    const ad = el('input', { placeholder: 'Adı Soyadı', maxLength: 40, value: taslak.ad, autocomplete: 'off', oninput: () => { taslak.ad = ad.value; } });
    taslak.pin ||= yeniPin();
    const pin = el('input', { placeholder: 'PIN', maxLength: 4, inputMode: 'numeric', value: taslak.pin, autocomplete: 'off', oninput: () => { taslak.pin = pin.value = pin.value.replace(/\D/g, ''); } });
    ad.onkeydown = pin.onkeydown = (e) => { if (e.key === 'Enter') ekle(); };
    pen.replaceChildren(ust(),
      el('div', { className: 'yeni' }, ad, pin, dugme('Ekle', ekle, 'ana')), haberSatiri(),
      ...(kisiler.length ? kisiler.map((k) => el('div', { className: 'kisi' }, el('span', {}, el('b', { textContent: k.ad }), el('small', { textContent: `PIN ${k.pin} · teknede ${kisaAd(k.ad)}` })),
        dugme('Kopyala', () => kopyala(k)), dugme('Yeni PIN', () => kaydet(kisiler.map((x) => (x === k ? { ...x, pin: yeniPin(), t: b64(rasgele(12)) } : x)))),
        dugme(silinecek === k.i ? 'Emin misin?' : 'Sil', () => { if (silinecek === k.i) { silinecek = ''; kaydet(kisiler.filter((x) => x !== k)); } else { silinecek = k.i; ciz(); } }, 'sil')))
        : [el('small', { textContent: 'Listede kimse yok. Şu an herkes kendi adını ve PIN’ini yazıp girebilir.' })]),
      el('div', { className: 'kural' }, el('span', {}, el('b', { textContent: 'Yalnız listedekiler girsin' }), el('small', { textContent: zorunlu() ? 'Açık: listede olmayan tekneye binemez. Teknede olanlar atılmaz.' : 'Kapalı: herkes girebilir. Önce arkadaşlarını ekle, sonra aç.' })),
        el('button', { textContent: liste?.z ? 'Açık' : 'Kapalı', className: liste?.z ? 'on' : '', disabled: mesgul || !kisiler.length, onclick: () => kaydet(kisiler, !liste?.z) })));
  }
  async function panel(v = true) {
    kok.hidden = !v; silinecek = ''; haber = '';
    if (!v) return;
    document.exitPointerLock?.();
    if (!crypto.subtle) return void bildir('Yönetici paneli yalnız güvenli (https) adreste açılır.', 4);
    await oku(); ciz();
  }
  const adresten = () => { if (location.hash === '#yonetici') { history.replaceState(null, '', location.pathname + location.search); panel(); } };
  addEventListener('hashchange', adresten); setTimeout(adresten, 300);
  setInterval(() => { if (!bagli()) sonBag = Date.now(); }, 500); sonBag = Date.now();

  return { geldi, bul, onayli, panel, get zorunlu() { return zorunlu(); }, adVar: (ad) => !!liste?.u.some((u) => kucuk(u.k) === kucuk(ad)), get liste() { return liste; } };
}
