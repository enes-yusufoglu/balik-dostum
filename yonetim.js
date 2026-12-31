// Yönetici paneli: kişileri, kullanıcı adlarını ve ilk şifreleri tanımlar.
// Yetki ekranda değil veri tabanı kuralında: yalnız yönetici hesabı yazabilir (firestore.rules). Şifre cihazda saklanmaz, her açılışta sorulur.
import { adDuzelt, adHatasi, kullaniciDuzelt, kullaniciHatasi, kullaniciKodu, sifreHatasi } from './kayit.js';
import { ODALAR, odaDuzelt, odaAdi } from './onbag.js';
import { sure, ozetle, dugmeAdi } from './etkinlik.js';
import { MERALAR, TURLER } from './turler.js';
import { YER, iste, kimlikIste, girisIzi, jetonYenile } from './bulut.js';

const rasgele = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => (b % 36).toString(36)).join('');
const YONETICI = YER.on + 'yonetici@balik.example.com';

export const yoneticiMi = () => localStorage.getItem('balik-yonetici') === '1'; // bu cihazda yönetici girişi yapılmış mı
export function yonetimKur({ bildir, degisti }) {
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const stil = document.createElement('style');
  stil.textContent = `
  #yonetim{color-scheme:dark;position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.8);color:#eef6fa;font:14px/1.4 system-ui;text-shadow:none}
  #yonetim[hidden]{display:none} #yonetim .pen{display:flex;flex-direction:column;gap:10px;width:min(680px,96vw);max-height:94dvh;box-sizing:border-box;padding:16px;overflow:auto;background:linear-gradient(165deg,#182a49,#0e1a31);border:1px solid rgba(170,196,235,.25);border-radius:18px}
  #yonetim .ust{display:flex;align-items:center;gap:8px} #yonetim .ust b{flex:1;font-size:18px} #yonetim small{color:#a7b6cf}
  #yonetim button{font:600 13.5px system-ui;border:0;border-radius:10px;padding:9px 11px;background:#223a5f;color:#eef6fa;cursor:pointer} #yonetim button.ana{background:#f0874f;color:#111c33}#yonetim button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)} #yonetim button.sil{color:#ff9a90} #yonetim button:disabled{opacity:.5}
  #yonetim input{font:500 16px system-ui;border:0;border-radius:10px;padding:10px 12px;background:#eef6fa;color:#111c33;min-width:0;width:100%;box-sizing:border-box}
  #yonetim button:focus-visible,#yonetim input:focus-visible{outline:3px solid #fff;outline-offset:1px}
  #yonetim .yeni{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 96px auto;gap:7px} #yonetim .duzen{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto auto;gap:7px;flex:1} #yonetim .sifre{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px}
  #yonetim .odalar{display:inline-flex;gap:2px;padding:2px;border-radius:11px;background:rgba(0,0,0,.28)} #yonetim .odalar button{padding:7px 10px;background:none;color:#a7b6cf} #yonetim .odalar button.on{background:var(--secili);color:var(--krem);box-shadow:inset 0 0 0 1.5px var(--krem)} #yonetim .yeniOda{grid-column:1/-1;display:flex;align-items:center;gap:10px}
  #yonetim .kisi{display:flex;flex-wrap:wrap;gap:7px;align-items:center;background:rgba(255,255,255,.055);border-radius:11px;padding:8px 10px} #yonetim .kisi>span{flex:1 1 170px;min-width:0} #yonetim .kisi b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #yonetim .kisi.kapali>span{opacity:.55}
  #yonetim .kural{display:flex;gap:10px;align-items:center;justify-content:space-between;border-top:1px solid rgba(170,196,235,.18);padding-top:10px} #yonetim .kural b{display:block} #yonetim .haber{color:#f0874f} #yonetim .haber:empty{display:none}
  #yonetim .iz{display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.055);border-radius:11px;padding:9px 11px} #yonetim .iz .bs{display:flex;align-items:baseline;gap:8px;width:100%;padding:0;background:none;text-align:left} #yonetim .iz .bs b{flex:1;font-size:15px} #yonetim .iz .bs i{font-style:normal;font-weight:500;color:#a7b6cf} #yonetim .iz .bs i.var{color:#7fe0a0}
  #yonetim .iz .sy{display:flex;flex-wrap:wrap;gap:3px 14px;color:#cfe2ea;font-size:13px} #yonetim .iz .sy b{font-weight:650}
  #yonetim .iz .st{display:grid;grid-template-columns:repeat(24,1fr);gap:2px;align-items:end;height:26px} #yonetim .iz .st i{background:#f0874f;border-radius:2px 2px 0 0;min-height:2px} #yonetim .iz .st i.bos{background:rgba(255,255,255,.12)} #yonetim .iz .sa{display:flex;justify-content:space-between;font-size:11px;color:#a7b6cf}
  #yonetim .iz .gr{border-top:1px solid rgba(170,196,235,.14);padding-top:6px;font-size:13px} #yonetim .iz .gr small{display:block}
  @media (max-width:560px){#yonetim .yeni,#yonetim .duzen{grid-template-columns:1fr 1fr}}`;
  document.head.append(stil);
  const kok = el('div', { id: 'yonetim', hidden: true }), pen = el('div', { className: 'pen' }); kok.append(pen); document.body.append(kok);
  for (const o of ['keydown', 'keyup']) kok.addEventListener(o, (e) => { if (o === 'keydown' && e.code === 'Escape') return panel(false); if (e.target.matches('input')) e.stopPropagation(); });

  let o = null, haber = '', mesgul = false, kisiler = [], z = false, emin = '', duzen = null, sifreAcik = false, izler = null, izAcik = ''; // izler: oyun kayıtları açıksa liste. o: açık yönetici oturumu, yalnız bellekte
  const bos = (s = '', oda = 'aile') => ({ oda, ad: '', u: '', s, uElle: false, sElle: !!s });
  let taslak = bos();
  const yeniSifre = () => { let p; do p = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0'); while (/^(\d)\1+$/.test(p) || kisiler.some((k) => k.ilk === p)); return p; };
  const oner = (ad) => { const p = adDuzelt(ad).split(' '), k = kullaniciDuzelt(p[0]); return !k ? '' : kisiler.some((x) => kullaniciKodu(x.u) === kullaniciKodu(k)) && p.length > 1 ? kullaniciDuzelt(k.slice(0, 11) + p.at(-1)[0]) : k; };

  // ---------- veri tabanı ----------
  const deger = (v) => (typeof v === 'boolean' ? { booleanValue: v } : { stringValue: v });
  const belge = (yol, a) => ({ update: { name: `${YER.belge}/${yol}`, fields: Object.fromEntries(Object.entries(a).map(([k, v]) => [k, deger(v)])) } });
  const alan = (yol, a) => ({ ...belge(yol, a), updateMask: { fieldPaths: Object.keys(a) }, currentDocument: { exists: true } });
  const sil = (yol) => ({ delete: `${YER.belge}/${yol}` });
  async function jeton() { if (Date.now() > o.son) o = await jetonYenile(o.rt); return o.jeton; }
  const yolla = async (writes) => iste(YER.veri + ':commit', { writes }, await jeton());
  async function oku() {
    const l = []; let sayfa = '';
    do { const v = await iste(`${YER.veri}/${YER.uye}?pageSize=100${sayfa && '&pageToken=' + encodeURIComponent(sayfa)}`, null, await jeton()); l.push(...(v.documents ?? [])); sayfa = v.nextPageToken ?? ''; } while (sayfa);
    kisiler = l.map((d) => { const f = d.fields, m = (k) => f[k]?.stringValue ?? ''; return { uid: d.name.split('/').pop(), k: m('k'), u: m('u'), ad: m('ad'), e: m('e'), ilk: m('ilk'), oda: odaDuzelt(m('oda')), a: !!f.a?.booleanValue, oynadi: !!f.oynadi?.booleanValue || !m('ilk') }; }).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    try { z = !!(await iste(YER.veri + YER.genel)).fields?.z?.booleanValue; } catch (e) { if (e.kod !== 404) throw e; z = false; }
  }
  // oyun kayıtları (etkinlik.js): son 90 gün; daha eskisi burada silinir
  async function izOku() {
    const s = Date.now() - 90 * 86400000, sorgu = async (op, yon, limit) => ((await iste(YER.veri + ':runQuery', { structuredQuery: { from: [{ collectionId: YER.iz }], where: { fieldFilter: { field: { fieldPath: 'b' }, op, value: { doubleValue: s } } }, orderBy: [{ field: { fieldPath: 'b' }, direction: yon }], limit } }, await jeton())) ?? []).filter((x) => x.document).map((x) => x.document);
    const j = (f, v) => { try { return JSON.parse(f?.stringValue) ?? v; } catch { return v; } };
    izler = (await sorgu('GREATER_THAN_OR_EQUAL', 'DESCENDING', 600)).map((d) => { const f = d.fields, n = (a) => Number(f[a]?.doubleValue ?? f[a]?.integerValue ?? 0); return { k: f.k?.stringValue, u: f.u?.stringValue, c: f.c?.stringValue, e: !!f.e?.booleanValue, m: j(f.m, {}), y: j(f.y, {}), o: j(f.o, []), t: j(f.t, {}), b: n('b'), s: n('s'), n: n('n'), a: n('a'), g: n('g'), kz: n('kz'), hr: n('hr'), v: n('v') }; });
    const eski = await sorgu('LESS_THAN', 'ASCENDING', 200); if (eski.length) await yolla(eski.map((d) => ({ delete: d.name }))).catch(() => {});
  }
  const hesapAc = async (e, s) => (await kimlikIste('signUp', await girisIzi(e, s))).localId;

  async function yap(soz, is) {
    if (mesgul) return;
    mesgul = true; haber = 'Kaydediliyor…'; ciz();
    try { haber = (await is()) || soz; } catch (e) {
      haber = /ALREADY_EXISTS|already exists/i.test(e.message) ? 'Bu kullanıcı adı alınmış.' : e.kod === 403 || e.kod === 401 ? 'Yetki yok. Paneli kapatıp yeniden gir.' : /TOO_MANY/.test(e.message) ? 'Çok deneme oldu, birkaç dakika bekle.' : 'Yapılamadı: sunucuya ulaşılamadı. Yeniden dene.';
    }
    try { await oku(); } catch { /* eldeki liste durur */ }
    mesgul = false; ciz();
  }
  async function gir(sifre) {
    if (mesgul || !sifre) return;
    mesgul = true; haber = 'Bakılıyor…'; ciz();
    try {
      const y = await kimlikIste('signInWithPassword', { email: YONETICI, password: sifre.trim() });
      o = { uid: y.localId, jeton: y.idToken, rt: y.refreshToken, son: Date.now() + 50 * 60000 };
      await oku(); haber = ''; try { localStorage.setItem('balik-yonetici', '1'); } catch { /* yer yok */ }
    } catch (e) { o = null; haber = /INVALID_/.test(e.message) ? 'Şifre tutmadı.' : /TOO_MANY/.test(e.message) ? 'Çok deneme oldu, birkaç dakika bekle.' : 'Sunucuya ulaşılamadı. Yeniden dene.'; }
    mesgul = false; ciz();
  }
  const adVar = (u, haric) => kisiler.some((k) => k !== haric && kullaniciKodu(k.u) === kullaniciKodu(u));
  function ekle() {
    const ad = adDuzelt(taslak.ad), u = kullaniciDuzelt(taslak.u), s = taslak.s;
    const h = adHatasi(ad) || kullaniciHatasi(u) || sifreHatasi(s) || (adVar(u) ? 'Bu kullanıcı adı alınmış.' : '');
    if (h) { haber = h; return ciz(); }
    yap(`${u} eklendi. Kopyala ile giriş bilgisini gönder.`, async () => {
      const e = rasgele(20), uid = await hesapAc(e, s);
      await yolla([{ ...belge(`${YER.giris}/${kullaniciKodu(u)}`, { e }), currentDocument: { exists: false } }, belge(`${YER.uye}/${uid}`, { k: rasgele(20), u, ad, e, a: true, ilk: s, oynadi: false, oda: taslak.oda })]);
      taslak = bos(taslak.sElle ? s : '', taslak.oda); // elle yazılan ilk şifre sıradaki kişi için de durur
    });
  }
  // yeni giriş hesabı açılır, aynı kişiye bağlanır: balıklar yerinde kalır, eski şifre hiçbir cihazda geçmez
  const sifreVer = (k) => { const s = yeniSifre(); yap(`${k.u} için yeni ilk şifre: ${s}`, async () => {
    const e = rasgele(20), uid = await hesapAc(e, s);
    await yolla([sil(`${YER.uye}/${k.uid}`), belge(`${YER.uye}/${uid}`, { k: k.k, u: k.u, ad: k.ad, e, a: k.a, ilk: s, oynadi: k.oynadi, oda: k.oda }), belge(`${YER.giris}/${kullaniciKodu(k.u)}`, { e })]);
  }); };
  function duzenle() {
    const { k } = duzen, ad = adDuzelt(duzen.ad), u = kullaniciDuzelt(duzen.u), h = adHatasi(ad) || kullaniciHatasi(u) || (adVar(u, k) ? 'Bu kullanıcı adı alınmış.' : '');
    if (h) { haber = h; return ciz(); }
    yap('Kaydedildi ✓', async () => {
      const a = kullaniciKodu(k.u), b = kullaniciKodu(u);
      await yolla([alan(`${YER.uye}/${k.uid}`, { ad, u }), ...(a === b ? [] : [{ ...belge(`${YER.giris}/${b}`, { e: k.e }), currentDocument: { exists: false } }, sil(`${YER.giris}/${a}`)])]);
      duzen = null;
    });
  }
  async function kopyala(k) {
    const m = `Balık Dostum\n${location.origin + location.pathname}\nKullanıcı adın: ${k.u}\nİlk şifren: ${k.ilk}\nİlk girişte kendi şifreni seçeceksin.`;
    try { await navigator.clipboard.writeText(m); haber = `${k.u} için giriş bilgisi kopyalandı, mesajla gönderebilirsin.`; } catch { haber = `${k.u} · ilk şifre ${k.ilk}`; }
    ciz();
  }
  const yoneticiSifresi = (s) => { if (s.length < 8) { haber = 'Yönetici şifresi en az 8 karakter olmalı.'; return ciz(); } yap('Yönetici şifresi değişti. Unutma, geri getiren yok.', async () => {
    let y; try { y = await kimlikIste('update', { idToken: await jeton(), password: s }); } catch (e) { if (/TOO_OLD|TOKEN_EXPIRED/.test(e.message)) return 'Güvenlik için paneli kapatıp yeniden gir, sonra değiştir.'; throw e; }
    if (!y.idToken) y = await kimlikIste('signInWithPassword', { email: YONETICI, password: s });
    o = { uid: y.localId, jeton: y.idToken, rt: y.refreshToken, son: Date.now() + 50 * 60000 }; sifreAcik = false;
  }); };

  // ---------- görünüm ----------
  const dugme = (y, is, sinif = '', kapali = false) => el('button', { textContent: y, onclick: is, className: sinif, disabled: mesgul || kapali });
  async function izAc() {
    if (mesgul) return; mesgul = true; haber = 'Kayıtlar okunuyor…'; ciz();
    try { await izOku(); haber = ''; } catch (e) { haber = e.kod === 403 ? 'Oyun kaydı için veri tabanı kuralı henüz yayınlanmamış.' : 'Okunamadı: sunucuya ulaşılamadı. Yeniden dene.'; }
    mesgul = false; ciz();
  }
  const gun = (t) => { const a = new Date(), b = new Date(t); a.setHours(0, 0, 0, 0); const f = Math.ceil((a - b) / 86400000); return f <= 0 ? 'bugün' : f === 1 ? 'dün' : b.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }); }, saatYaz = (t) => new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const meraAd = (m) => MERALAR[m]?.ad ?? m, YERDE = { tekne: 'teknede', kiyi: 'kıyıda', giris: 'giriş ekranında' };
  const olayYaz = ([dk, kod, v], b) => `${saatYaz(b + dk * 60000)} ${kod === 'b' ? `${TURLER[v.split(' ')[0]]?.ad ?? v.split(' ')[0]} ${Math.round(Number(v.split(' ')[1]) * 1000)} g tuttu` : kod === 'm' ? `${meraAd(v)} merasına geçti` : kod === 'y' ? (v === 'tekne' ? 'tekneye çıktı' : v === 'kiyi' ? 'kıyıya indi' : 'tekneden ayrıldı') : kod === 'k' ? `kaptanın sözünü bildirdi: "${v}"` : kod === '+' ? `${v} TL kazandı` : `${v} TL harcadı`}`;
  function izKisi(k, l) {
    if (!l.length) return el('div', { className: 'iz' }, el('div', { className: 'bs' }, el('b', { textContent: k.u }), el('i', { textContent: 'kayıt yok' })));
    const z = ozetle(l), enSaat = Math.max(1, ...z.saat), ac = izAcik === k.k, bil = (ad, v) => el('span', {}, `${ad} `, el('b', { textContent: v }));
    return el('div', { className: 'iz' }, el('button', { className: 'bs', ariaExpanded: String(ac), onclick: () => { izAcik = ac ? '' : k.k; ciz(); } }, el('b', { textContent: k.u }), el('i', { className: z.oyunda ? 'var' : '', textContent: z.oyunda ? 'şu an oyunda' : `son ${gun(z.son)} ${saatYaz(z.son)}` })),
      el('div', { className: 'sy' }, bil('Bugün', sure(z.bugun)), bil('7 gün', sure(z.hafta)), bil('30 gün', `${sure(z.ay)}, ${z.giris} giriş`), bil('Tuttuğu', `${z.balik} balık · ${z.kg.toFixed(1)} kg`), ...(z.mera.length ? [bil('En çok', z.mera.slice(0, 2).map(([m, n]) => `${meraAd(m)} ${sure(n)}`).join(', '))] : [])),
      ...(ac ? [el('div', { className: 'st', title: 'Hangi saatlerde oynuyor (30 gün)' }, ...z.saat.map((n) => el('i', { className: n ? '' : 'bos', style: `height:${n ? Math.max(12, (n / enSaat) * 100) : 6}%` }))), el('div', { className: 'sa' }, ...['00', '06', '12', '18', '24'].map((t) => el('span', { textContent: t }))),
        ...(z.dugme.length ? [el('small', { textContent: `Düğmeler: ${z.dugme.slice(0, 14).map(([d, n]) => `${dugmeAdi(d)} ${n}`).join(' · ')}` })] : []),
        ...l.slice(0, 20).map((x) => el('div', { className: 'gr' }, el('b', { textContent: `${gun(x.b)} ${saatYaz(x.b)}–${saatYaz(x.s)} · ${sure(x.n)} · ${x.a ? `${x.a} balık, ${x.g.toFixed(1)} kg` : 'balık yok'}` }),
          el('small', { textContent: [Object.entries(x.m).sort((a, b) => b[1] - a[1]).map(([m, n]) => `${meraAd(m)} ${sure(n)}`).join(', '), Object.entries(x.y).filter(([y, n]) => y !== 'tekne' && n >= 60).map(([y, n]) => `${YERDE[y] ?? y} ${sure(n)}`).join(', '), x.kz || x.hr ? `+${x.kz} / -${x.hr} TL` : '', x.c === 't' ? 'telefon' : 'bilgisayar'].filter(Boolean).join(' · ') }),
          ...(x.o.length ? [el('small', { textContent: x.o.slice(-14).map((o) => olayYaz(o, x.b)).join(' · ') })] : [])))] : []));
  }
  const ust = () => el('div', { className: 'ust' }, el('b', { textContent: izler ? 'Kim ne kadar oynadı' : 'Yönetici paneli' }), ...(o ? [izler ? dugme('Kişiler', () => { izler = null; haber = ''; ciz(); }) : dugme('Oyun kayıtları', izAc)] : []), el('button', { textContent: 'Kapat', onclick: () => panel(false) }));
  const haberSatiri = () => el('div', { className: 'haber', textContent: haber });
  const kutu = (yer, deger_, yaz, oz = {}) => { const k = el('input', { placeholder: yer, value: deger_, autocomplete: 'off', oninput: () => yaz(k), ...oz }); return k; };
  const emindir = (ad, y, is, sinif) => dugme(emin === ad ? 'Emin misin?' : y, () => { if (emin === ad) { emin = ''; is(); } else { emin = ad; ciz(); } }, sinif);
  // kişinin göreceği oda: basınca hemen geçerli, kişi teknedeyse birkaç dakika içinde yeni odasına geçer
  const odaSec = (secili, sec) => el('div', { className: 'odalar', role: 'group', ariaLabel: 'Oda' }, ...ODALAR.map(([id, ad]) => el('button', { textContent: ad, className: id === secili ? 'on' : '', ariaPressed: String(id === secili), disabled: mesgul, onclick: () => { if (id !== secili) sec(id); } })));
  const odaVer = (k, oda) => yap(`${k.u} artık ${odaAdi(oda)} odasında.`, () => yolla([alan(`${YER.uye}/${k.uid}`, { oda })]).then(() => ''));
  function satir(k) {
    if (duzen?.k.uid === k.uid) {
      const ad = kutu('Adı Soyadı', duzen.ad, (n) => { duzen.ad = n.value; }, { maxLength: 40 }), u = kutu('Kullanıcı adı', duzen.u, (n) => { duzen.u = n.value = kullaniciDuzelt(n.value); }, { maxLength: 12, spellcheck: false });
      ad.onkeydown = u.onkeydown = (e) => { if (e.key === 'Enter') duzenle(); };
      return el('div', { className: 'kisi' }, el('div', { className: 'duzen' }, ad, u, dugme('Kaydet', duzenle, 'ana'), dugme('Vazgeç', () => { duzen = null; ciz(); })));
    }
    return el('div', { className: 'kisi' + (k.a ? '' : ' kapali') }, el('span', {}, el('b', { textContent: `${k.u} · ${k.ad}` }), el('small', { textContent: (k.a ? '' : 'Durduruldu · ') + (k.ilk ? `ilk şifre ${k.ilk} (${k.oynadi ? 'sıfırlandı, bekliyor' : 'henüz girmedi'})` : 'kendi şifresini seçti') })),
      odaSec(k.oda, (oda) => odaVer(k, oda)),
      ...(k.ilk ? [dugme('Kopyala', () => kopyala(k))] : []),
      emindir('s' + k.uid, 'Şifre sıfırla', () => sifreVer(k)),
      dugme('Düzenle', () => { duzen = { k, ad: k.ad, u: k.u }; ciz(); }),
      dugme(k.a ? 'Durdur' : 'Aç', () => yap(k.a ? `${k.u} durduruldu: giremez, balıkları durur.` : `${k.u} açıldı.`, () => yolla([alan(`${YER.uye}/${k.uid}`, { a: !k.a })]).then(() => ''))),
      ...(k.oynadi ? [] : [emindir('x' + k.uid, 'Sil', () => yap(`${k.u} silindi.`, () => yolla([sil(`${YER.uye}/${k.uid}`), sil(`${YER.giris}/${kullaniciKodu(k.u)}`)]).then(() => '')), 'sil')]));
  }
  function ciz() {
    if (kok.hidden) return;
    if (!o) {
      const s = el('input', { type: 'password', placeholder: 'Yönetici şifresi', autocomplete: 'off', disabled: mesgul });
      s.onkeydown = (e) => { if (e.key === 'Enter') gir(s.value); };
      pen.replaceChildren(ust(), el('div', { className: 'sifre' }, s, dugme('Gir', () => gir(s.value), 'ana')), haberSatiri());
      return s.focus();
    }
    if (izler) { const son = (k) => izler.find((x) => x.k === k.k)?.b ?? 0; // en son oynayan üstte
      return void pen.replaceChildren(ust(), haberSatiri(), ...[...kisiler].sort((a, b) => son(b) - son(a)).map((k) => izKisi(k, izler.filter((x) => x.k === k.k))), el('small', { textContent: 'Süre yalnız oyun ekrandayken ve oyuncu kıpırdarken sayılır. Kayıtlar 90 gün durur. Konuşma ve yazışma tutulmaz, oyuncular kaydı Ayarlar > Profil’de görür.' })); }
    taslak.s ||= yeniSifre();
    const u = kutu('Kullanıcı adı', taslak.u, (n) => { taslak.u = n.value = kullaniciDuzelt(n.value); taslak.uElle = !!n.value; }, { maxLength: 12, spellcheck: false });
    const ad = kutu('Adı Soyadı', taslak.ad, (n) => { taslak.ad = n.value; if (!taslak.uElle) taslak.u = u.value = oner(n.value); }, { maxLength: 40 });
    const s = kutu('İlk şifre', taslak.s, (n) => { taslak.s = n.value = n.value.replace(/\D/g, ''); taslak.sElle = !!n.value; }, { maxLength: 6, inputMode: 'numeric' });
    for (const n of [ad, u, s]) n.onkeydown = (e) => { if (e.key === 'Enter') ekle(); };
    const ys = kutu('Yeni yönetici şifresi (en az 8)', '', () => {}, { type: 'password', autocomplete: 'new-password' });
    const kac = kisiler.filter((k) => k.a).length;
    pen.replaceChildren(ust(),
      el('div', { className: 'yeni' }, ad, u, s, dugme('Ekle', ekle, 'ana'), el('div', { className: 'yeniOda' }, el('small', { textContent: 'Yeni kişinin odası' }), odaSec(taslak.oda, (oda) => { taslak.oda = oda; ciz(); }))), haberSatiri(),
      ...(kisiler.length ? [el('small', { textContent: `${ODALAR.map(([id, ad]) => `${ad} ${kisiler.filter((k) => k.a && k.oda === id).length}`).join(' · ')}. Herkes yalnız kendi odasını ve oradakileri görür.` })] : []),
      ...(kisiler.length ? kisiler.map(satir) : [el('small', { textContent: 'Henüz kimse yok. Önce kendini ekle, sonra arkadaşlarını.' })]),
      el('div', { className: 'kural' }, el('span', {}, el('b', { textContent: 'Herkes kullanıcı adıyla girsin' }), el('small', { textContent: z ? 'Açık: kullanıcı adı olmayan tekneye binemez. Teknede olanlar atılmaz.' : 'Kapalı: eskiden ad ve PIN’le girmiş cihazlar şimdilik oynayabilir. Arkadaşlarını ekleyince aç.' })),
        el('button', { textContent: z ? 'Açık' : 'Kapalı', className: z ? 'on' : '', disabled: mesgul || (!z && !kac), onclick: () => yap(z ? 'Kapatıldı.' : 'Açıldı: artık herkes kullanıcı adıyla giriyor.', async () => { await yolla([belge(YER.genel.slice(1), { z: !z })]); setTimeout(degisti, 100); return ''; }) })),
      sifreAcik ? el('div', { className: 'sifre' }, ys, dugme('Değiştir', () => yoneticiSifresi(ys.value.trim()), 'ana')) : dugme('Yönetici şifresini değiştir', () => { sifreAcik = true; haber = ''; ciz(); }));
  }
  function panel(v = true) {
    kok.hidden = !v; emin = ''; haber = ''; duzen = null; sifreAcik = false;
    if (!v) { o = null; izler = null; izAcik = ''; kisiler = []; taslak = bos(); pen.replaceChildren(); return; } // kapanınca şifre yeniden sorulur
    document.exitPointerLock?.();
    if (!crypto.subtle) { kok.hidden = true; return void bildir('Yönetici paneli yalnız güvenli (https) adreste açılır.', 4); }
    ciz();
  }
  const adresten = () => { if (location.hash === '#yonetici') { history.replaceState(null, '', location.pathname + location.search); panel(); } };
  addEventListener('hashchange', adresten); setTimeout(adresten, 300);
  return { panel };
}
