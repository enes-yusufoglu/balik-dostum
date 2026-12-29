// Kaptanla karşılıklı konuşma: hazır sözlerden seçilir ya da mikrofona söylenir; kaptan kayıtlı sesiyle, o anki derinliğe ve balığa göre cevap verir.
import { noktaBul, derinlikAl } from './turler.js';
import { metin } from './kaptansoz.js';
import { cizim } from './simge.js';

const stil = document.createElement('style');
stil.textContent = `#diyalog{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:29;width:min(94vw,640px);box-sizing:border-box;padding:12px;border-radius:18px;background:#0b2230f2;border:1px solid #ffd16655;box-shadow:0 14px 50px #000a;color:#eef6fa}
#diyalog[hidden]{display:none} #diyalog .soz{font-size:18px;line-height:1.4;font-weight:600;min-height:50px;display:flex;gap:11px;align-items:flex-start} #diyalog .soz svg{width:30px;height:30px;flex:none;color:var(--altin);margin-top:-1px} #diyalog .soz small{display:block;font-size:13.5px;font-weight:500;color:#a9c6d3}
#diyalog .sec{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px} #diyalog button{min-height:48px;padding:4px 13px;font-size:15.5px;font-weight:700;text-align:left;background:#234355;color:#eef6fa;border-radius:12px;display:flex;gap:9px;align-items:center} #diyalog button svg{width:22px;height:22px;flex:none;color:var(--altin)} #diyalog .kapat{background:#1a3140}
#diyalog .mik.acik{background:var(--altin);color:var(--koyu)} #diyalog .mik.acik svg{color:inherit} #diyalog button b{margin-left:auto;font-size:12px;opacity:.55}
body:has(#diyalog:not([hidden])) :is(#orta,#bildirim,#bulucu,#tuslar){visibility:hidden}
@media (max-height:520px){#diyalog{width:min(96vw,760px);padding:8px} #diyalog .sec{grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px} #diyalog button{font-size:13px;padding:3px 8px} #diyalog .soz{font-size:15px;min-height:40px}}`;
document.head.append(stil);

const Tani = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const sade = (s) => s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const MIK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

export function diyalogKur({ kol, S, bilgi, de, haritaAc, goster, isaret, ses, cay, izin, pisir }) {
  const p = Object.assign(document.createElement('div'), { id: 'diyalog', hidden: true }), soz = document.createElement('div'), sec = document.createElement('div'); soz.className = 'soz'; sec.className = 'sec'; p.append(soz, sec); document.body.append(p);
  let K = null, kSayfa = null; // K: kaptandan başka biriyle konuşuluyorsa o kişi (mico.js)
  const sayac = {}; let tani = null, dugmeler = [], kapanir = 0, sorulan = '';
  // aynı soruya sırayla başka cevap
  // torba: seçenekler karışık sırayla çıkar, hepsi bitmeden aynısı dönmez; oyun kapansa da son söylenen hatırlanır
  let torbalar = {}; try { torbalar = JSON.parse(localStorage.getItem('balik-torba')) ?? {}; } catch {} if (!torbalar || typeof torbalar !== 'object') torbalar = {};
  const sirayla = (ad, ...l) => {
    l = l.filter((x) => typeof x !== 'string' || metin(x)); const t = Object.hasOwn(torbalar, ad) && Array.isArray(torbalar[ad]) ? torbalar[ad] : [], son = t.at(-1); let y = l.filter((x) => !t.includes(x)), g = t;
    if (!y.length) { g = []; y = l.length > 1 ? l.filter((x) => x !== son) : l; } const x = y[Math.floor(Math.random() * y.length)]; torbalar[ad] = [...g, x]; try { localStorage.setItem('balik-torba', JSON.stringify(torbalar)); } catch {} return x;
  };
  const rast = (ad, n) => sirayla(ad, ...Array.from({ length: n }, (_, i) => ad + (i + 1))), bir = (ad, n) => sirayla(ad, ad, ...Array.from({ length: n - 1 }, (_, i) => ad + (i + 2)));
  function yaz(l, ben) { soz.innerHTML = K ? K.simge : cizim('dumen'); const y = document.createElement('div'); if (ben) { const k = document.createElement('small'); k.textContent = 'Sen: ' + ben; y.append(k); } y.append([].concat(l).map(K ? K.metin : metin).join(' ')); soz.append(y); }
  function cevap(l, ben) { yaz(l, ben); (K ? K.de : de)(l); }

  // ---------- cevaplar ----------
  const derinlik = () => { const d = bilgi(), m = derinlikAl(d.mera, d.tekne.x, d.tekne.z), n = noktaBul(d.mera, d.tekne.x, d.tekne.z); return ['d' + (m >= 65 ? 70 : m >= 57.5 ? 60 : Math.max(5, Math.round(m / 5) * 5)), { kum: 'kum', kaya: 'kaya', ot: 'ot' }[n?.dip ?? 'kum'] ?? 'kum']; };
  const neCikar = () => { const d = bilgi(), n = noktaBul(d.mera, d.tekne.x, d.tekne.z); if (!n) return sirayla('acik', 'b_genel', 'b_derin'); const i = d.mera.noktalar.indexOf(n), l = Object.entries(n.carpan ?? {}).filter(([k, v]) => v > 1 && k !== 'palamut' && metin('b_' + k)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => 'b_' + k); return sirayla(d.meraId + i, `n_${d.meraId}${i}`, ...l, 'b_derin'); };
  const enIyi = () => { const d = bilgi(), l = d.mera.noktalar.map((n, i) => [n, i]).filter(([n]) => Math.hypot(n.x - d.tekne.x, n.z - d.tekne.z) > n.r); const [n, i] = l[(sayac.oner = (sayac.oner ?? -1) + 1) % l.length] ?? []; return n ? { n, i } : null; };
  const kapatirken = (ms = 2600) => { clearTimeout(kapanir); kapanir = setTimeout(kapat, ms); };
  const pisirt = () => setTimeout(() => { kapat(); pisir(); }, 1400);
  function yereGit(n) { yaz([goster(...isaret(n))], `Kaptan, ${n.ad} tarafına götür.`); kapatirken(3800); }
  function don(ben) { const { sefer } = bilgi(); if (sefer.bagli) { cevap(bir('kalkalim', 5), ben); kapatirken(); return sefer.kalk(); } cevap(bir('donelim', 6), ben); kapatirken(); sefer.don(); }

  // dümeni ister: kaptan izin verir, demiri çeker, anahtarı takar (kaptanizin.js)
  function dumenIste(ben) { const l = izin(); cevap(l === true ? bir('al', 3) : l || 'izin4', ben); kapatirken(); }


  // ---------- seçenekler: [simge, yazı, iş] ----------
  const geri = ['yukari', 'Geri', () => { ciz(ana); }];
  const haritadan = (b) => { cevap(bir('gosterH', 2), b); setTimeout(() => { kapat(); haritaAc(); }, 1500); };
  const oner = (b) => { const e = enIyi(); if (!e) return cevap('b_genel', b); cevap(`n_${bilgi().meraId}${e.i}`, b); ciz(() => [['evet', `Götür, ${e.n.ad}`, () => yereGit(e.n)], ['pusula', 'Başka bir yer söyle', oner], ['hayir', 'Kalsın, buradayız', (y) => { cevap(bir('vazgec', 4), y); ciz(ana); }]]); };
  const ciftlige = (b) => { yaz('n_kazikli1', b); de('n_kazikli1'); bilgi().sefer.gotur(-22, -108); kapatirken(); };
  const ciftlikVar = () => { const { sefer, dumen, surucu, mera, tekne } = bilgi(); return mera.kafes && !sefer.bagli && !sefer.suruyor && !sefer.gidecek && !dumen && !surucu && Math.hypot(tekne.x + 22, tekne.z + 108) > 40; };
  const gidis = () => [['pusula', 'Haritadan göstereyim', haritadan], ['tam', 'Sen bir yer öner', oner], ...(ciftlikVar() ? [['balik', 'Çiftliğin dibine sokulalım', ciftlige]] : []), geri];
  const sofra = () => [['cay', 'Bir çay verir misin?', (b) => { cay(); cevap(bir('m_cay', 3), b); kapatirken(); }], ['balik', 'Bize balık pişirir misin?', (b) => { cevap(sirayla('pisir', 'm_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'), b); pisirt(); }], geri];
  // ilk sayfa kısa: önce iş (gidiş, dümen, dönüş), sonra sorular; ayrıntı alt sayfada
  const ana = () => { const { sefer, dumen, surucu } = bilgi(), yolda = sefer.suruyor || sefer.gidecek, serbest = !dumen && !surucu && !yolda; return [
    yolda && (sefer.hedef || sefer.yol) ? ['hayir', 'Burada duralım', (b) => { sefer.dur(); cevap(bir('vazgec', 4), b); kapatirken(); }] : sefer.bagli ? ['capa', 'Hadi denize açılalım', don] : dumen || surucu ? ['dumen', 'Dümen nasıl gidiyor?', (b) => cevap(dumen ? bir('dumendesin', 2) : 'dumen2', b)] : ['pusula', 'Başka yere gidelim', () => ciz(gidis)],
    ...(sefer.bagli || sefer.donuyor ? [] : [['capa', 'İskeleye dönelim', don]]),
    ...(serbest ? [['dumen', 'Dümene ben geçeyim mi?', dumenIste]] : []),
    ...(sefer.bagli ? [] : [['balik', 'Burada ne çıkar, kaç metre?', (b) => cevap([...derinlik(), neCikar()], b)]]),
    ['olta', 'Balık vurmuyor, ne yapayım?', (b) => cevap(sirayla('vur', 'm_gelmiyor', 'm_gelmiyor2', 'm_gelmiyor3', 'm_gelmiyor4', 'm_ogut', 'm_akinti', 'm_saat'), b)],
    serbest ? ['cay', 'Çay ve yemek', () => { ciz(sofra); }] : ['cay', 'Bir çay verir misin?', (b) => { cay(); cevap(bir('m_cay', 3), b); }],
    ['sohbet', 'Biraz muhabbet edelim', () => { const b = sirayla('laf', 'buyur1', 'buyur10', 'buyur11'); yaz(b); de(b, false); ciz(muhabbet); }],
  ]; };
  const muhabbet = () => [
    ['sohbet', 'Nasılsın kaptan?', (b) => { cevap(sirayla('nasil', 'm_nasil', 'm_nasil2', 'm_nasil3'), b); sorulan = 'nasil'; ciz(() => [['evet', 'İyiyim, sağ ol', (y) => nasil('m_nasil_iyi', y)], ['hayir', 'Pek keyfim yok', (y) => nasil('m_nasil_kotu', y)]]); }],
    ['olta', 'En büyük balığın neydi?', (b) => cevap(sirayla('buyuk', 'm_buyuk', 'm_buyuk2', 'm_buyuk3'), b)],
    ['dumen', 'Bu tekne kaç yıllık?', (b) => cevap(sirayla('tekne', 'm_tekne', 'm_tekne2', 'm_tekne3'), b)],
    ['capa', 'Nerelisin sen?', (b) => cevap(sirayla('nereli', 'm_nereli', 'm_nereli2'), b)],
    ['balik', 'Bir fıkra anlat', (b) => cevap(sirayla('fikra', 'm_fikra', 'm_fikra2', 'm_fikra3', 'm_fikra4'), b)],
    ['dalga', 'Fırtınaya yakalandın mı?', (b) => cevap(sirayla('firtina', 'm_firtina', 'm_firtina2', 'm_firtina3'), b)],
    ['kisi', 'Çoluk çocuk var mı?', (b) => cevap(sirayla('aile', 'm_aile', 'm_aile2', 'm_aile3'), b)],
    geri,
  ];
  function nasil(id, ben) { sorulan = ''; cevap(id, ben); ciz(muhabbet); }
  let sayfa = ana;
  function ciz(s) {
    sayfa = s; const l = s().map(([simge, ad, is]) => ({ simge, ad, is: () => { clearTimeout(kapanir); S.secim?.(); is(ad); } }));
    dugmeler = l.map((d, i) => { const b = document.createElement('button'); b.innerHTML = (cizim(d.simge) ?? '') + '<span></span>' + (kol() || document.body.classList.contains('dokun') ? '' : `<b>${i + 1}</b>`); b.children[1].textContent = d.ad; b.onclick = () => { b.blur(); d.is(); }; return b; });
    const k = document.createElement('button'); k.className = 'kapat'; k.dataset.k = 'tamam'; k.innerHTML = cizim('el') + `<span>${K ? K.hoscakal : 'Eyvallah kaptan'}</span>`; k.onclick = () => { k.blur(); S.secim?.(); cevap(K ? K.veda() : rast('eyv', 8)); kapatirken(900); };
    const m = document.createElement('button'); m.className = 'mik'; m.innerHTML = MIK + `<span></span>${kol() || document.body.classList.contains('dokun') ? '' : '<b>X</b>'}`; m.onclick = () => { m.blur(); dinle(); };
    sec.replaceChildren(...dugmeler, ...(Tani ? [m] : []), k); mikYaz(); p.odak = dugmeler[0];
  }
  const mikYaz = (y) => { const m = sec.querySelector('.mik'); if (!m) return; m.classList.toggle('acik', !!tani); m.children[1].textContent = y ?? (tani ? 'Dinliyorum…' : 'Sesli söyle'); };

  // ---------- konuşarak ----------
  function dinle() {
    if (p.hidden || !Tani) return; clearTimeout(kapanir); if (tani) return void tani.stop();
    (K ? K.ses : ses).sus(); const t = tani = new Tani(); t.lang = 'tr-TR'; t.interimResults = true; t.maxAlternatives = 1; let son = '', hata = '';
    t.onresult = (e) => { son = [...e.results].map((r) => r[0].transcript).join(' '); mikYaz(son.slice(-34)); };
    t.onerror = (e) => { hata = e.error; };
    t.onend = () => { if (tani !== t) return; tani = null; mikYaz(hata === 'not-allowed' || hata === 'service-not-allowed' ? 'Mikrofon izni yok' : hata === 'network' ? 'Şu an dinlenemiyor' : undefined); if (p.hidden) return; if (son.trim()) anla(son); else if (!hata || hata === 'no-speech') cevap(K ? K.selam() : sirayla('duymadi', 'anla2', 'anla1')); };
    try { t.start(); mikYaz(); } catch { tani = null; mikYaz(); }
  }
  // söylenenden ne istendiğini çıkarır; ilk uyan geçerlidir
  function anla(ham) {
    const s = sade(ham), var_ = (r) => r.test(s), d = bilgi(), ben = ham.trim(); if (onSoz && onSoz.anla(s, ben, api)) return; if (K) return kSayfa.anla(s, ben);
    if (sorulan === 'nasil' && !var_(/götür|gid|dön|balık/)) return nasil(var_(/kötü|değil|yok|yorgun|hasta|sıkıl|bezgin|üzgün|idare/) ? 'm_nasil_kotu' : 'm_nasil_iyi', ben);
    sorulan = '';
    if (var_(/iskele|limana|eve dön|kıyıya|dönelim|geri dön|balık hal/) && !d.sefer.bagli) return don(ben);
    if (var_(/vazgeç|dur(alım|sana)?( |$)|bekle/) && (d.sefer.hedef || d.sefer.suruyor)) { d.sefer.dur(); cevap(bir('vazgec', 4), ben); return kapatirken(); }
    if (d.sefer.bagli && var_(/açılalım|kalk|gidelim|halat|vira|hadi/)) return don(ben);
    if (var_(/dümen|anahtar|ben sür|ben kullan|tekneyi (sür|kullan)|motoru çalış/) && !d.dumen && !d.surucu) return dumenIste(ben);
    const yer = d.mera.noktalar.find((n) => sade(n.ad).split(' ').filter((k) => k.length > 3).every((k) => s.includes(k.slice(0, Math.max(4, k.length - 2)))));
    if (yer) { if (var_(/götür|gid|gitsek|yanaş|geç|sür|çek/)) return yereGit(yer); return cevap(`n_${d.meraId}${d.mera.noktalar.indexOf(yer)}`, ben); }
    if (var_(/götür|gidelim|yer değiş|başka yer|harita|şuraya|oraya/)) { if (var_(/öner|güzel|iyi|sen seç|bildiğin|balıklı/)) { const e = enIyi(); if (e) return yereGit(e.n); } return void haritadan(ben); }
    const L = [
      [/^(?!.*nasıl)(.*(balık|bize|şun).*pişir|.*(mangal|ızgara).*(yap|yak))|pişirir mi|pişirsene/, () => { pisirt(); return sirayla('pisir', 'm_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'); }],
      [/çay/, () => { cay(); return bir('m_cay', 3); }], [/dümen/, () => (d.dumen ? bir('dumendesin', 2) : bir('al', 3))],
      [/vurmuyor|gelmiyor|tutamı|çıkmıyor|yok balık|balık yok/, () => sirayla('vur', 'm_gelmiyor', 'm_gelmiyor2', 'm_akinti')], [/en büyük|kaç kilo|rekor/, () => sirayla('buyuk', 'm_buyuk', 'm_buyuk2', 'm_buyuk3')],
      [/kaç metre|derin|dip|altımız/, derinlik], [/nasıl pişir|yemek|ızgara|tava|yenir|çorba|acık/, () => sirayla('yemek', 'm_yemek', 'm_yemek2')],
      [/ne çıkar|ne var|hangi balık|balık var|ne tut|çupra|levrek|lüfer|sinarit|palamut/, neCikar],
      [/saat|ne zaman|hangi vakit/, () => 'm_saat'], [/akıntı/, () => 'm_akinti'], [/hava|rüzgar|rüzgâr|deniz nasıl/, () => (d.yagmur > 0.2 ? 'lodos1' : d.bulut > 0.6 ? 'bak3' : 'm_hava')],
      [/fırtına|lodos|korktu|korkar/, () => sirayla('firtina', 'm_firtina', 'm_firtina2', 'm_firtina3')], [/fıkra|güldür|espri|komik/, () => sirayla('fikra', 'm_fikra', 'm_fikra2', 'm_fikra3', 'm_fikra4')], [/hahaha|güldüm|ha ha/, () => 'm_gul'],
      [/şarkı|türkü|söyle bir/, () => 'm_sarki'], [/evli|çocuk|aile|eşin|hanım|kız|karın/, () => sirayla('aile', 'm_aile', 'm_aile2', 'm_aile3')], [/nereli|memleket|nerede doğ/, () => sirayla('nereli', 'm_nereli', 'm_nereli2')],
      [/kaç yaş|kaç yıl|ne zamandır|kaç sene/, () => (/tekne/.test(s) ? 'm_tekne' : 'm_genc')], [/tekne|motor/, () => sirayla('tekne', 'm_tekne', 'm_tekne2', 'm_tekne3')], [/öğüt|tavsiye|öğret|nasıl tut|ne yap/, () => sirayla('vur2', 'm_ogut', 'm_gelmiyor2', 'b_derin')],
      [/nasılsın|naber|ne haber|nasıl gidiyor|iyi misin/, () => { sorulan = 'nasil'; return sirayla('nasil', 'm_nasil', 'm_nasil2', 'm_nasil3'); }], [/teşekkür|sağ ol|eyvallah|eline sağlık/, () => bir('m_tesekkur', 3)], [/görüşürüz|hoşça|rastgele|kolay gelsin/, () => { kapatirken(3200); return rast('eyv', 8); }],
      [/merhaba|selam|kaptan|reis|günaydın/, () => rast('buyur', 12)],
    ];
    for (const [r, f] of L) if (var_(r)) return cevap(f(), ben);
    cevap(sirayla('anlamadi', 'anla3', 'anla1', 'anla2'), ben);
  }

  // on: az önce olan bir şeye cevap (temas.js); söz zaten söylendiyse yalnız yazısı çıkar
  let onSoz = null; const api = { cevap: (l, b) => { onSoz = null; cevap(l, b); }, kapatirken, ana: () => { onSoz = null; ciz(K ? kSayfa.ana : ana); } };
  function ac(kisi = null, on = null) { if (!p.hidden) return; clearTimeout(kapanir); p.hidden = false; sorulan = ''; K = kisi; onSoz = on; if (K) kSayfa = K.ana({ bilgi, cevap, ciz, kapatirken }); if (on) { yaz(on.soz); if (!on.yeni) (K ? K.de : de)(on.soz); return ciz(on.sayfa(api)); } if (K) { const b = K.selam(); yaz(b); K.de(b, false); return ciz(kSayfa.ana); } const b = rast('buyur', 12); yaz(b); de(b, false); ciz(ana); }
  function kapat() { clearTimeout(kapanir); if (p.hidden) return; p.hidden = true; const t = tani; tani = null; try { t?.abort(); } catch {} }
  addEventListener('keydown', (e) => { if (p.hidden || e.repeat || e.target.closest?.('input')) return; if (e.code === 'Escape') return kapat(); const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code); if (n) dugmeler[n[1] - 1]?.click(); });
  return { ac, kapat, dinle, anla, get kisi() { return p.hidden ? null : K; }, get acik() { return !p.hidden; } };
}
