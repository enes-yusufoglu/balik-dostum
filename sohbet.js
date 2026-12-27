// Sohbet paneli: teknedekiler, durumları, sesleri; herkese ya da tek kişiye yazı.
// Herkese yazılan aktarma sunucusundan açık geçer. Kişiye özel yazı yalnız iki cihazın bildiği anahtarla şifrelenir (ECDH + AES-GCM).
// Yazılar sunucuda durmaz; bu sekme kapanana kadar yalnız bu cihazda saklanır.
import { cizim } from './simge.js';
import { sozYazi } from './sozler.js';
import { secim as tikSesi } from './ses.js';
import { ayar, sakla } from './ayar.js';
import { kol } from './dualsense.js';

// presence kaydında kısa anahtar gider; tanınmayan anahtar "müsait" sayılır
export const DURUM = {
  '': ['Müsaitim', '#59d98e'], av: ['Avlanıyorum', '#4fb6e8'], din: ['Yalnız dinliyorum', '#b79cf0'], mes: ['Meşgulüm', '#ff7a70'],
  don: ['Birazdan dönerim', '#f2b544'], yok: ['Bilgisayar başında değilim', '#93a6b1'],
};
// başkası için üçüncü kişi ağzı
const ONUN = { '': 'Müsait', av: 'Avlanıyor', din: 'Yalnız dinliyor', mes: 'Meşgul', don: 'Birazdan döner', yok: 'Bilgisayar başında değil' };
export const durumTemiz = (v) => (typeof v === 'string' && Object.hasOwn(DURUM, v) ? v : '');
export const durumAdi = (k) => ONUN[durumTemiz(k)];
export const durumRengi = (k) => DURUM[durumTemiz(k)][1];

const HAZIR = ['rastgele', 'burada', 'bekle', 'masallah', 'eline', 'sagol']; // sesli: sozler.js
const ENCOK = 240, SAKLI = 60, YER = 'balik-sohbet', HERKES = '*';
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
const coz64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const temizle = (s) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, ENCOK);

export function sohbetKur({ kimlik, kisiler, benim, durumu, renk, konus, sesKim, odayaYolla, kisiyeYolla, durumDegis, bildir, sozSoyle }) {
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const stil = document.createElement('style');
  stil.textContent = `
  #sohbet{color-scheme:dark;position:fixed;top:0;right:0;height:100dvh;width:min(400px,100vw);z-index:29;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:12px;background:linear-gradient(165deg,rgba(17,52,73,.97),rgba(8,28,42,.97));border-left:1px solid rgba(150,205,228,.25);box-shadow:-10px 0 34px rgba(0,0,0,.35);color:#eef6fa;font:14px/1.35 system-ui;text-shadow:none}
  #sohbet[hidden]{display:none}
  #sohbet div{text-shadow:none}
  #sohbet button,#sohbet select,#sohbet input:not([type=range]){font:600 14px system-ui;border:0;border-radius:11px;padding:9px 12px;background:#24465a;color:#eef6fa;box-sizing:border-box;min-width:0}
  #sohbet button{cursor:pointer}
  #sohbet .bas{display:flex;align-items:center;gap:6px} #sohbet .bas b{font-size:18px;flex:1}
  #sohbet .bas button{display:flex;align-items:center;justify-content:center;min-width:42px;min-height:40px;padding:0 10px} #sohbet .bas .im{position:relative;display:flex} #sohbet .cizim{width:20px;height:20px}
  #sohbet .bas .kapat,#sohbet .yaz button{background:#ffd166;color:#10222c}
  #sohbet .durum{display:flex;align-items:center;gap:8px;color:#a9c6d3} #sohbet .durum select{flex:1;background:#1b4357;color:#eef6fa}
  #sohbet .kisiler{display:flex;flex-direction:column;gap:4px;max-height:34%;overflow:auto;flex:none;padding:3px;margin:-3px}
  #sohbet .kisiler button{display:grid;grid-template-columns:12px minmax(0,1fr) auto auto;align-items:center;gap:9px;text-align:left;padding:6px 10px;background:rgba(255,255,255,.055);min-height:44px;flex:none}
  #sohbet .kisiler button.on{background:rgba(255,209,102,.18);box-shadow:inset 0 0 0 2px #ffd166}
  #sohbet .kisiler i{width:11px;height:11px;border-radius:50%} #sohbet .kisiler b,#sohbet .kisiler small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #sohbet .kisiler small{font-weight:500;font-size:12px;color:#a9c6d3}
  #sohbet .mk{position:relative;display:flex;color:#8df0ab} #sohbet .mk.yok{color:#8ba0ab} #sohbet .mk.yok::after{content:'';position:absolute;left:-1px;right:-1px;top:9px;height:2px;background:#ff6a6a;transform:rotate(-45deg)} #sohbet .mk.konusan{color:#0b2130;background:#59d98e;border-radius:50%;box-shadow:0 0 0 4px #59d98e}
  .okunmadi{min-width:19px;height:19px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#ff5a5f;color:#fff;font:800 11.5px/19px system-ui;text-align:center} .okunmadi:empty{display:none}
  #sohbet .kime{display:flex;align-items:center;gap:8px;border-top:1px solid rgba(150,205,228,.18);padding-top:8px;min-height:32px} #sohbet .kime b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #sohbet .kime input{width:96px;accent-color:#ffd166} #sohbet .kime button{padding:6px 9px} #sohbet .kime button.sus{color:#ff8a80}
  #sohbet .akis{flex:1;min-height:60px;overflow:auto;display:flex;flex-direction:column;gap:6px;overscroll-behavior:contain}
  #sohbet .akis>:first-child{margin-top:auto} #sohbet .bos{color:#a9c6d3;text-align:center;padding:14px;margin-bottom:auto}
  #sohbet .m{max-width:84%;padding:7px 11px;border-radius:13px;background:rgba(255,255,255,.09);overflow-wrap:anywhere;align-self:flex-start} #sohbet .m.ben{align-self:flex-end;background:#1d5a77} #sohbet .m small{display:block;font-size:11.5px;color:#a9c6d3} #sohbet .m small b{color:var(--r)} #sohbet .m .hata{color:#ff9a90}
  #sohbet .hazir{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:none} #sohbet .hazir button{flex:none;padding:7px 11px;font-size:12.5px;background:rgba(255,255,255,.1)}
  #sohbet .yaz{display:flex;gap:7px} #sohbet .yaz input{flex:1;font-size:16px;font-weight:500;background:#eef6fa;color:#10222c}
  #sohbet button:focus-visible,#sohbet select:focus-visible,#sohbet input:focus-visible{outline:3px solid #fff;outline-offset:1px}
  #balonlar{position:fixed;right:14px;top:66px;z-index:3;display:flex;flex-direction:column;gap:7px;width:min(300px,64vw);pointer-events:none} body.perde #balonlar{visibility:hidden}
  #balonlar button{pointer-events:auto;box-sizing:border-box;width:100%;text-align:left;border:0;border-left:4px solid var(--r,#ffd166);border-radius:4px 14px 14px 4px;padding:8px 12px 9px;background:rgba(8,28,41,.9);color:#eef6fa;font:500 13.5px/1.35 system-ui;box-shadow:0 5px 18px rgba(0,0,0,.35);animation:balonGel .25s ease-out;cursor:pointer} @keyframes balonGel{from{opacity:0;transform:translateX(24px)}}
  #balonlar button.git{opacity:0;transition:opacity .4s} #balonlar b{display:flex;gap:7px;align-items:baseline;font-size:12.5px;color:var(--r,#ffd166)} #balonlar b small{margin-left:auto;font-weight:600;font-size:11px;color:#a9c6d3} #balonlar .yz{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
  body.dokun #balonlar{right:auto;left:var(--sol);top:40%} @media (orientation:landscape){body.dokun #balonlar{left:calc(var(--sol) + 190px);top:calc(var(--ust) + 74px);width:min(280px,40vw)}}
  #sohbetAc{position:relative} #sohbetAc[hidden]{display:none!important} #sohbetAc .okunmadi{position:absolute;right:-6px;top:-7px}
  body.dokun #sohbet{padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) 10px}
  @media (max-width:620px){#sohbet{width:100vw;border:0}}
  @media (max-width:620px){body.dokun #ust{gap:5px!important} body.dokun #ust>button{width:38px!important;min-width:0!important;padding:0!important}}
  @media (max-height:480px){#sohbet{width:min(620px,100vw);display:grid;grid-template:"b b" auto "d k" auto "l a" minmax(0,1fr) "l h" auto "l y" auto/minmax(0,.8fr) minmax(0,1fr);gap:6px 10px;padding:8px 10px} #sohbet .bas{grid-area:b} #sohbet .durum{grid-area:d} #sohbet .kisiler{grid-area:l;max-height:none} #sohbet .kime{grid-area:k;border:0;padding:0} #sohbet .akis{grid-area:a;min-height:0} #sohbet .hazir{grid-area:h} #sohbet .yaz{grid-area:y}}`;
  document.head.append(stil);

  // ---------- veri ----------
  let kim = HERKES, sakli = {}; // kim: açık olan yazışma
  try { sakli = JSON.parse(sessionStorage.getItem(YER)) ?? {}; } catch { /* gizli pencere */ }
  if (typeof sakli.k === 'string') kim = sakli.k;
  const yazilar = new Map(Object.entries(sakli.y ?? {})); // kişi ya da '*' -> [{ id, ad, r, m, t, ben, hal }]
  const adlar = new Map(Object.entries(sakli.a ?? {}));
  const okunmadi = new Map(Object.entries(sakli.o ?? {}));
  const taslaklar = new Map(Object.entries(sakli.t ?? {}));
  const kaydet = () => { try { sessionStorage.setItem(YER, JSON.stringify({ y: Object.fromEntries(yazilar), a: Object.fromEntries(adlar), o: Object.fromEntries(okunmadi), t: Object.fromEntries(taslaklar), k: kim })); } catch { /* yer yok */ } };
  function ekle(yer, m) {
    const l = yazilar.get(yer) ?? []; l.push(m); if (l.length > SAKLI) l.shift(); yazilar.set(yer, l);
    kaydet(); if (!kok.hidden && kim === yer) akisCiz();
  }

  // ---------- şifre ----------
  let ozel = null, acikAnahtar = ''; const ortak = new Map();
  if (crypto.subtle) crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']).then(async (c) => { ozel = c.privateKey; acikAnahtar = b64(await crypto.subtle.exportKey('raw', c.publicKey)); durumDegis(); }).catch(() => {});
  function anahtar(pk) {
    if (!ortak.has(pk)) { if (ortak.size > 40) ortak.clear(); ortak.set(pk, crypto.subtle.importKey('raw', coz64(pk), { name: 'ECDH', namedCurve: 'P-256' }, false, []).then((p) => crypto.subtle.deriveKey({ name: 'ECDH', public: p }, ozel, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']))); }
    return ortak.get(pk);
  }
  async function sifrele(k, v) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), c: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await anahtar(k.pk), new TextEncoder().encode(JSON.stringify(v)))) }; }
  const coz = async (k, z) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: coz64(z.iv) }, await anahtar(k.pk), coz64(z.c))));

  // ---------- arayüz ----------
  const kok = el('div', { id: 'sohbet', hidden: true });
  for (const o of ['keydown', 'keyup']) kok.addEventListener(o, (e) => { if (o === 'keydown' && e.code === 'Escape') return ac(false); if (e.target.matches('input,select')) e.stopPropagation(); }); // yazılanlar oyuna gitmesin
  const rozet = el('span', { className: 'okunmadi' }), dugme = el('button', { id: 'sohbetAc', className: 'sesDugme', hidden: true, title: 'Teknedekiler ve sohbet (Y)' });
  dugme.innerHTML = `${cizim('sohbet')}<span class="mikYazi">Sohbet</span>`; dugme.setAttribute('aria-label', 'Sohbet'); dugme.append(rozet);
  dugme.onclick = () => { dugme.blur(); ac(kok.hidden); };
  const mikB = el('button', { onclick: () => { konus.mikDegistir(); sesCiz(); } }), sesB = el('button', { onclick: () => { konus.sesDegistir(); sesCiz(); } });
  const kapatB = el('button', { className: 'kapat', textContent: 'Kapat', onclick: () => ac(false) });
  const durumSec = durumSecimi();
  const liste = el('div', { className: 'kisiler' }), kime = el('div', { className: 'kime' }), akis = el('div', { className: 'akis' });
  const hazirlar = el('div', { className: 'hazir' }, ...HAZIR.map((y) => el('button', { textContent: sozYazi(y), onclick: () => sozSoyle(y) })));
  const giris = el('input', { type: 'text', maxLength: ENCOK, autocomplete: 'off', enterKeyHint: 'send', oninput: () => { taslaklar.set(kim, giris.value); kaydet(); } });
  const gonderB = el('button', { textContent: 'Gönder', onclick: () => yazGonder() });
  giris.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); yazGonder(); } };
  gonderB.onpointerdown = (e) => e.preventDefault(); // telefonda klavye kapanmasın
  kok.append(el('div', { className: 'bas' }, el('b', { textContent: 'Sohbet' }), mikB, sesB, kapatB), el('div', { className: 'durum' }, 'Durumum', durumSec), liste, kime, akis, hazirlar, el('div', { className: 'yaz' }, giris, gonderB));
  document.body.append(kok);

  // aynı seçim kutusu oda penceresinde de kullanılır
  function durumSecimi() {
    const s = el('select', { title: 'Arkadaşların bunu adının yanında görür', onchange: () => durumDegis(s.value) }, ...Object.entries(DURUM).map(([k, [ad]]) => el('option', { value: k, textContent: ad })));
    s.value = benim()?.dr ?? ''; return s;
  }
  function sesCiz() {
    const m = konus.mik.acik, s = ayar.sesAcik !== 0;
    mikB.className = 'sesDugme' + (m ? '' : ' kapali'); mikB.innerHTML = `<span class="im">${cizim('mik')}</span>`; mikB.title = m ? 'Mikrofonun açık' : 'Mikrofonun kapalı'; mikB.setAttribute('aria-label', mikB.title);
    sesB.className = 'sesDugme' + (s ? '' : ' kapali'); sesB.innerHTML = `<span class="im">${cizim('ses')}</span>`; sesB.title = s ? 'Ses açık' : 'Ses kapalı'; sesB.setAttribute('aria-label', sesB.title);
  }
  const satirlar = new Map();
  function satir(id, sinif, is) {
    let s = satirlar.get(id);
    if (!s) {
      s = { i: el('i'), ad: el('b'), alt: el('small'), mk: el('span', { className: 'mk' }), ok: el('span', { className: 'okunmadi' }) };
      s.mk.innerHTML = id === HERKES ? '' : cizim('mik');
      s.b = el('button', { onclick: () => sec(id) }, s.i, el('span', {}, s.ad, s.alt), s.ok, s.mk);
      satirlar.set(id, s);
    }
    return s;
  }
  const yaz = (n, v) => { if (n.textContent !== v) n.textContent = v; };
  const digerleri = () => kisiler().filter((k) => k.id !== kimlik);
  // seçili kişi inse de yazışma açık kalır
  const kisiBul = (id) => digerleri().find((k) => k.id === id);
  function sesHali(k) {
    const d = durumu(k.id), s = k.id === kimlik ? null : sesKim(k), acik = k.id === kimlik ? konus.mik.acik : !!d?.mik;
    const konusan = konus.konusuyor(s);
    return { acik, konusan, yazi: k.yenile ? 'yenileniyor' : k.gizli ? 'başka pencerede' : konusan ? 'konuşuyor' : s && konus.ulasmiyor(s) ? 'sesi ulaşmıyor' : !d && s ? '' : acik ? 'mikrofon açık' : 'mikrofon kapalı' };
  }
  function kisilerCiz() {
    const l = kisiler(), kalan = new Set([HERKES, ...l.map((k) => k.id)]);
    const h = satir(HERKES); yaz(h.ad, 'Herkes'); yaz(h.alt, `Teknede ${l.length} kişi`); h.i.style.background = '#ffd166';
    for (const k of l) {
      const s = satir(k.id), v = sesHali(k); adlar.set(k.id, k.ad);
      yaz(s.ad, k.ad + (k.id === kimlik ? ' (sen)' : '')); s.i.style.background = durumRengi(k.dr);
      yaz(s.alt, [durumAdi(k.dr), v.yazi].filter(Boolean).join(' · ')); s.mk.className = 'mk' + (v.konusan ? ' konusan' : v.acik ? '' : ' yok');
      if (k.id === kimlik) s.b.disabled = true;
    }
    // inmiş ama yazışması olanlar altta durur
    for (const id of yazilar.keys()) if (!kalan.has(id)) { const s = satir(id); yaz(s.ad, adlar.get(id) ?? 'Balıkçı'); yaz(s.alt, 'teknede değil'); s.i.style.background = '#5d7180'; s.mk.className = 'mk yok'; kalan.add(id); }
    for (const id of satirlar.keys()) if (!kalan.has(id)) satirlar.delete(id);
    if (!kalan.has(kim)) sec(HERKES);
    for (const [id, s] of satirlar) { s.b.classList.toggle('on', id === kim); yaz(s.ok, okunmadi.get(id) ? String(okunmadi.get(id)) : ''); }
    const sirali = [HERKES, ...[...kalan].filter((i) => i !== HERKES)].map((i) => satirlar.get(i).b);
    if (sirali.length !== liste.children.length || sirali.some((b, i) => liste.children[i] !== b)) liste.replaceChildren(...sirali);
    if (durumSec !== document.activeElement) durumSec.value = benim()?.dr ?? '';
  }
  let kimeAnahtar = '';
  function kimeCiz() {
    const k = kisiBul(kim), a = kim + (k ? k.n + k.ad + !!k.pk : ''); if (a === kimeAnahtar) return; kimeAnahtar = a;
    giris.placeholder = kim === HERKES ? 'Herkese yaz' : `Yalnız ${adlar.get(kim) ?? ''} görür`;
    if (kim === HERKES) return kime.replaceChildren(el('b', { textContent: 'Herkese' }));
    if (!k) return kime.replaceChildren(el('b', { textContent: `${adlar.get(kim) ?? ''} teknede değil` }));
    const deger = () => ayar.kisiSes?.[k.id] ?? 1, ver = (v) => { ayar.kisiSes = { ...ayar.kisiSes, [k.id]: v }; sakla(); konus.kisiSes(sesKim(k), v); susB.className = v ? '' : 'sus'; susB.title = v ? 'Sesini kapat' : 'Sesini aç'; };
    const kaydir = el('input', { type: 'range', min: 0, max: 2, step: 0.1, value: deger(), title: `${k.ad}: ses düzeyi`, oninput: () => ver(+kaydir.value) });
    const susB = el('button', { onclick: () => { ver(deger() ? 0 : 1); kaydir.value = deger(); } }); susB.innerHTML = cizim('ses'); susB.className = deger() ? '' : 'sus'; susB.title = 'Sesini kapat';
    kime.replaceChildren(el('b', { textContent: `Yalnız ${k.ad}` }), kaydir, susB);
  }
  function akisCiz() {
    const l = yazilar.get(kim) ?? [], k = kisiBul(kim);
    if (!l.length) return akis.replaceChildren(el('div', { className: 'bos', textContent: kim === HERKES ? 'Buraya yazdığını teknedeki herkes görür.' : k && !k.pk ? `${k.ad} oyunun eski sürümünde. Güncelleyince buradan yazışabilirsiniz.` : 'Buraya yazdığını yalnız ikiniz görürsünüz.' }));
    akis.replaceChildren(...l.map((m) => {
      const saat = new Date(m.t).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' });
      const n = el('div', { className: 'm' + (m.ben ? ' ben' : '') }), ust = el('small');
      if (!m.ben && kim === HERKES) ust.append(el('b', { textContent: m.ad }), ' · ');
      ust.append(saat); if (m.ben && kim !== HERKES) ust.append(m.hal === 1 ? ' · ulaştı' : m.hal === 2 ? el('span', { className: 'hata', textContent: ' · ulaşmadı' }) : ' · gidiyor');
      n.style.setProperty('--r', m.r ?? '#ffd166'); n.append(m.m, ust); return n;
    }));
    akis.scrollTop = akis.scrollHeight;
  }
  const toplam = () => [...okunmadi.values()].reduce((a, b) => a + b, 0);
  const rozetCiz = () => { const t = toplam(); yaz(rozet, t ? (t > 9 ? '9+' : String(t)) : ''); };
  function sec(id) {
    kim = id; okunmadi.delete(id); giris.value = taslaklar.get(id) ?? ''; kaydet(); rozetCiz();
    kimeAnahtar = ''; kisilerCiz(); kimeCiz(); akisCiz();
    if (!matchMedia('(pointer: coarse)').matches && !kok.hidden && document.activeElement?.closest?.('#sohbet')) giris.focus();
  }
  function ac(v) {
    if (v && !benim()) return;
    kok.hidden = !v;
    if (v) { balonlar.replaceChildren(); document.exitPointerLock?.(); sesCiz(); const y = [...okunmadi.keys()].at(-1); sec(okunmadi.get(kim) ? kim : y ?? kim); }
    else if (kok.contains(document.activeElement)) document.activeElement.blur();
  }
  addEventListener('keydown', (e) => { if (e.code === 'KeyY' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.target.closest?.('input') && benim()) { ac(kok.hidden); if (!kok.hidden) { e.preventDefault(); giris.focus(); } } });
  // telefon klavyesi açılınca panel kalan alana sığar
  const vv = window.visualViewport, sigdir = () => { if (kok.hidden) return; const kucuk = vv.height < innerHeight - 80; kok.style.height = kucuk ? vv.height + 'px' : ''; kok.style.top = kucuk ? vv.offsetTop + 'px' : ''; akis.scrollTop = akis.scrollHeight; };
  vv?.addEventListener('resize', sigdir); vv?.addEventListener('scroll', sigdir);

  // ---------- gönder, al ----------
  let sonGonder = 0;
  const bekleyenler = new Map(); // özel yazı no -> { m, id }
  function yazGonder() { const y = temizle(giris.value); if (!y || !gonder(y)) return; giris.value = ''; taslaklar.delete(kim); kaydet(); }
  function gonder(yazi, hs) {
    const b = benim(); if (!b || Date.now() - sonGonder < 350) return false;
    if (kim !== HERKES) {
      const k = kisiBul(kim);
      if (!k) { bildir('Bu kişi şu an teknede değil.', 2.5); return false; }
      if (!k.pk || !ozel) { bildir(`${k.ad} oyunun eski sürümünde, özel yazı alamaz.`, 3); return false; }
    }
    sonGonder = Date.now();
    const m = { id: Math.random().toString(36).slice(2, 10), m: yazi, t: Date.now(), ben: 1, hal: 0 };
    ekle(kim, m);
    if (kim === HERKES) odayaYolla(hs ? { yz: yazi, hs } : { yz: yazi });
    else { bekleyenler.set(m.id, { m, kim, kac: 0 }); ulastir(m.id); }
    return true;
  }
  // karşı cihaz "aldım" diyene kadar birkaç kez dener
  async function ulastir(no) {
    const b = bekleyenler.get(no); if (!b) return;
    const k = kisiBul(b.kim);
    if (b.kac++ >= 5) { bekleyenler.delete(no); b.m.hal = 2; kaydet(); if (kim === b.kim) akisCiz(); return; }
    if (k?.pk) try { kisiyeYolla(k, { oz: await sifrele(k, { no, m: b.m.m }) }); } catch { /* sonra yine */ }
    setTimeout(() => ulastir(no), 2500 + b.kac * 1000);
  }
  const hizlar = new Map(), alinan = new Set();
  function cokHizli(id) { const t = Date.now(), l = (hizlar.get(id) ?? []).filter((x) => t - x < 8000); l.push(t); hizlar.set(id, l); return l.length > 10; } // yazı yağmuru ekranı doldurmasın
  // köşe balonu: 5 sn durur, en çok iki tane; dokununca o yazışma açılır
  const balonlar = el('div', { id: 'balonlar' }); document.body.append(balonlar);
  function balon(yer, k, m) {
    const kolVar = kol.bagli, b = el('button', { onclick: () => balonAc(b) }, el('b', {}, k.ad + (yer === HERKES ? '' : ' · yalnız sana'), el('small', { textContent: kolVar ? 'L3: aç' : matchMedia('(pointer: coarse)').matches ? 'dokun' : 'Y: aç' })), el('span', { className: 'yz', textContent: m }));
    b.yer = yer; b.style.setProperty('--r', renk(k.yer) ?? '#ffd166'); balonlar.append(b); while (balonlar.children.length > 2) balonlar.firstChild.remove();
    setTimeout(() => { b.classList.add('git'); setTimeout(() => b.remove(), 400); }, 5000);
  }
  function balonAc(b = balonlar.lastChild) { if (!b) return false; const yer = b.yer; balonlar.replaceChildren(); ac(true); if (!kok.hidden) sec(yer); return true; }
  function geldi(yer, k, yazi) {
    const m = temizle(yazi); if (!m) return;
    adlar.set(k.id, k.ad); ekle(yer, { ad: k.ad, r: renk(k.yer), m, t: Date.now() });
    if (!kok.hidden && kim === yer && !document.hidden) return;
    okunmadi.set(yer, Math.min(99, (okunmadi.get(yer) ?? 0) + 1)); kaydet(); rozetCiz(); if (!kok.hidden) kisilerCiz();
    if (['mes', 'yok'].includes(benim()?.dr)) return; // meşgulken yalnız sayı artar
    tikSesi(); if (kok.hidden) balon(yer, k, m);
  }
  async function ozelGeldi(k, z) {
    if (!ozel || !k.pk || typeof z?.iv !== 'string' || typeof z?.c !== 'string' || z.c.length > 3000) return;
    let v; try { v = await coz(k, z); } catch { return; }
    if (v.al) { const b = bekleyenler.get(v.al); if (b && b.kim === k.id) { bekleyenler.delete(v.al); b.m.hal = 1; kaydet(); if (kim === b.kim && !kok.hidden) akisCiz(); } return; }
    if (typeof v.no !== 'string') return;
    sifrele(k, { al: v.no }).then((oz) => kisiyeYolla(k, { oz })).catch(() => {});
    const a = k.id + v.no; if (alinan.has(a) || cokHizli(k.id)) return;
    alinan.add(a); if (alinan.size > 300) alinan.delete(alinan.values().next().value);
    geldi(k.id, k, v.m);
  }

  setInterval(() => { dugme.hidden = !benim(); if (!benim()) { if (!kok.hidden) ac(false); return; } if (!kok.hidden) { kisilerCiz(); kimeCiz(); sesCiz(); } }, 300);
  rozetCiz();
  return {
    dugme, ac, balonAc, durumSecimi, ozelGeldi, durumDegis,
    odadan(k, yazi) { if (cokHizli(k.id)) return false; geldi(HERKES, k, yazi); return true; },
    // sesli hazır söz her zaman tekneye söylenir
    soyle(yazi, hs) { const once = kim; kim = HERKES; const oldu = gonder(yazi, hs); kim = once; return oldu; },
    get acik() { return !kok.hidden; }, get anahtar() { return acikAnahtar; }, get okunmamis() { return toplam(); },
  };
}
