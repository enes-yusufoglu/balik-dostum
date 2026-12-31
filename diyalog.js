// Kaptanla karşılıklı konuşma: tek yazışma penceresi. Yazılır, mikrofona söylenir ya da hazır sözlerden seçilir; kaptan o anki derinliğe ve balığa göre cevap verir.
// Uzaktayken (sohbetten açılınca) telsizden yazışılır: söz duyulmaz, çay ve dümen gibi yanında olmayı isteyen işler kapalıdır.
import { noktaBul, derinlikAl } from './turler.js';
import { metin } from './kaptansoz.js';
import { cizim } from './simge.js';
import { canli } from './canlikaptan.js';
import { ayar, sakla } from './ayar.js';

const stil = document.createElement('style');
stil.textContent = `#diyalog{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:29;width:min(95vw,860px);box-sizing:border-box;padding:10px 12px 12px;border-radius:20px;background:linear-gradient(#14233bf5,#0e1829f5);border:1px solid #ffffff1f;box-shadow:0 14px 50px #000a;color:#eef6fa;display:grid;grid-template:"b b" auto "a s" minmax(0,1fr) "y s" auto/minmax(0,1.08fr) minmax(0,1fr);gap:9px 12px}
#diyalog[hidden]{display:none} #diyalog button{cursor:pointer;touch-action:manipulation;color:#eef6fa} #diyalog button:focus-visible{outline:3px solid #fff;outline-offset:1px}
#diyalog .bas{grid-area:b;display:flex;align-items:center;gap:10px;min-height:38px;padding-right:48px} #diyalog .bas .yuz{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--altin);color:var(--koyu)} #diyalog .bas .yuz svg{width:24px;height:24px} #diyalog .bas div{flex:1;min-width:0} #diyalog .bas b,#diyalog .bas small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #diyalog .bas b{font-size:15.5px;line-height:1.2} #diyalog .bas small{font-size:12.5px;color:#a7b6cf}
#diyalog .yz{flex:none;display:flex;align-items:center;gap:7px;min-height:32px;padding:0 11px;border-radius:16px;font-size:12.5px;font-weight:600;background:#ffffff14} #diyalog .yz[hidden]{display:none} #diyalog .yz i{width:9px;height:9px;border-radius:50%;background:#7d929f} #diyalog .yz.on i{background:#58d68d;box-shadow:0 0 0 3px #58d68d33}
#diyalog .akis{grid-area:a;box-sizing:border-box;height:0;min-height:100%;overflow:auto;display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:14px;background:#00000038;overscroll-behavior:contain} #diyalog .akis>:first-child{margin-top:auto}
#diyalog .bal{max-width:88%;padding:7px 12px;border-radius:15px;font-size:15.5px;line-height:1.38;overflow-wrap:anywhere;align-self:flex-start;background:#253a5c;border-bottom-left-radius:4px} #diyalog .bal.ben{align-self:flex-end;background:#1a6a63;border-radius:15px 15px 4px 15px} #diyalog .bal.soz{font-weight:600;background:#2b446c} #diyalog .bal.not{align-self:center;text-align:center;background:none;color:#ffe2a0;font-size:13.5px;padding:3px 8px} #diyalog .akis .bal:not(.soz):not(.ben):not(.not){opacity:.75}
#diyalog .bal .alt{display:flex;gap:10px;align-items:center;margin-top:3px;font-size:11.5px;font-weight:500;color:#a7b6cf} #diyalog .bal .alt button{min-height:28px;padding:0 9px;font-size:11.5px;font-weight:600;border-radius:9px;background:#0000002e}
#diyalog .dus{display:inline-flex;gap:5px;padding:4px 0} #diyalog .dus i{width:7px;height:7px;border-radius:50%;background:#cfe3ec;animation:diDus 1s infinite} #diyalog .dus i:nth-child(2){animation-delay:.15s} #diyalog .dus i:nth-child(3){animation-delay:.3s} @keyframes diDus{0%,60%,100%{opacity:.3}30%{opacity:1}}
#diyalog .sor{grid-area:y;display:flex;gap:7px} #diyalog .sor input{flex:1;min-width:0;height:44px;box-sizing:border-box;border:0;border-radius:22px;padding:0 16px;font:500 16px system-ui;background:#eef6fa;color:#111c33} #diyalog .sor input:focus-visible{outline:3px solid var(--altin)} #diyalog .sor button{flex:none;width:44px;height:44px;min-height:0;padding:0;border-radius:50%;display:grid;place-items:center;background:#ffffff1f} #diyalog .sor svg{width:22px;height:22px} #diyalog .sor .yolla{background:var(--altin);color:var(--koyu)} #diyalog .sor .yolla.bosta{opacity:.5} #diyalog .mik.acik{background:#e5533d;animation:diMik 1.2s infinite} @keyframes diMik{0%{box-shadow:0 0 0 0 #e5533d99}100%{box-shadow:0 0 0 13px #e5533d00}}
#diyalog .sec{grid-area:s;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(42px,auto);gap:7px;align-content:start;min-height:189px} #diyalog .sec button{padding:4px 10px;font-size:14px;line-height:1.2;font-weight:600;text-align:left;background:#ffffff14;border-radius:12px;display:flex;gap:8px;align-items:center} #diyalog .sec button:hover{background:#ffffff26} #diyalog .sec button svg{width:20px;height:20px;flex:none;color:var(--altin)} #diyalog .sec button b{margin-left:auto;font-size:11px;opacity:.5} #diyalog .sec .kapat{background:none;box-shadow:inset 0 0 0 1px #ffffff26}
body:has(#diyalog:not([hidden])) :is(#orta,#bildirim,#bulucu,#tuslar){visibility:hidden}
@media (max-width:480px){#diyalog .bas{gap:8px} #diyalog .yz{font-size:11.5px;padding:0 8px;gap:5px}}
@media (max-width:699px){#diyalog{grid-template:"b" auto "a" minmax(0,1fr) "s" auto "y" auto/minmax(0,1fr)} #diyalog .akis{height:clamp(110px,24vh,210px);min-height:0} #diyalog .sec{min-height:0}}
@media (max-height:520px){#diyalog{padding:7px 10px 9px;gap:7px 10px;bottom:max(6px,env(safe-area-inset-bottom))} #diyalog .sec{grid-auto-rows:minmax(38px,auto);gap:6px;min-height:170px} #diyalog .sec button{font-size:13px} #diyalog .bal{font-size:14.5px;padding:5px 11px} #diyalog .akis{padding:7px}}
body.dokun #diyalog:has(.sor input:focus){grid-template:"b" auto "a" minmax(0,1fr) "y" auto/minmax(0,1fr)} body.dokun #diyalog:has(.sor input:focus) .sec{display:none} body.dokun #diyalog:has(.sor input:focus) .akis{height:clamp(56px,calc(var(--bos,300px) - 120px),190px);min-height:0} @media (max-height:520px){body.dokun #diyalog:has(.sor input:focus){grid-template:"a" minmax(0,1fr) "y" auto/minmax(0,1fr)} body.dokun #diyalog:has(.sor input:focus) .bas{display:none} body.dokun #diyalog:has(.sor input:focus) .akis{height:clamp(44px,calc(var(--bos,300px) - 86px),190px);padding-right:52px}}`;
document.head.append(stil);

const Tani = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const sade = (s) => s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const MIK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>', YOLLA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.6 21.5 12 3.4 3.4 3.3 10l11 2-11 2z"/></svg>';
const el = (t, o, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };

export function diyalogKur({ kol, S, bilgi, de, haritaAc, goster, isaret, ses, cay, izin, pisir, bildir, durum }) {
  const adSoz = el('small'), yzY = el('span'), yzD = el('button', { type: 'button', className: 'yz' }, el('i'), yzY), yuz = el('span', { className: 'yuz' }); yuz.innerHTML = cizim('dumen');
  const akis = el('div', { className: 'akis' }), sor = el('div', { className: 'sor' }), sec = el('div', { className: 'sec' }), p = el('div', { id: 'diyalog', hidden: true }, el('div', { className: 'bas' }, yuz, el('div', {}, el('b', { textContent: 'Osman Kaptan' }), adSoz), yzD), akis, sec, sor); document.body.append(p);
  let yazNo = 0; // her yeni sözde artar; geç gelen canlı cevap başka sözün altına yazmaz
  let uzak = false; const dokun = () => document.body.classList.contains('dokun');
  const sayac = {}; let tani = null, dugmeler = [], kapanir = 0, sorulan = '';
  // aynı soruya sırayla başka cevap
  // torba: seçenekler karışık sırayla çıkar, hepsi bitmeden aynısı dönmez; oyun kapansa da son söylenen hatırlanır
  let torbalar = {}; try { torbalar = JSON.parse(localStorage.getItem('balik-torba')) ?? {}; } catch {} if (!torbalar || typeof torbalar !== 'object') torbalar = {};
  const sirayla = (ad, ...l) => {
    l = l.filter((x) => typeof x !== 'string' || metin(x)); const t = Object.hasOwn(torbalar, ad) && Array.isArray(torbalar[ad]) ? torbalar[ad] : [], son = t.at(-1); let y = l.filter((x) => !t.includes(x)), g = t;
    if (!y.length) { g = []; y = l.length > 1 ? l.filter((x) => x !== son) : l; } const x = y[Math.floor(Math.random() * y.length)]; torbalar[ad] = [...g, x]; try { localStorage.setItem('balik-torba', JSON.stringify(torbalar)); } catch {} return x;
  };
  const rast = (ad, n) => sirayla(ad, ...Array.from({ length: n }, (_, i) => ad + (i + 1))), bir = (ad, n) => sirayla(ad, ad, ...Array.from({ length: n - 1 }, (_, i) => ad + (i + 2)));
  // yazışma: konuşulanlar pencere kapanınca da durur, son 24 balon kalır
  function balon(sinif, ...c) { const b = el('div', { className: 'bal ' + sinif }, ...c); if (sinif === 'soz') akis.querySelector('.soz')?.classList.remove('soz'); akis.append(b); while (akis.children.length > 24) akis.firstChild.remove(); akis.scrollTop = akis.scrollHeight; return b; }
  const sen = (t) => { if (t) balon('ben', t); }, not = (t) => { yazNo++; return balon('not', t); };
  function yaz(l, ben) { yazNo++; sen(ben); return balon('soz', [].concat(l).map(metin).join(' ')); }
  function cevap(l, ben) { yaz(l, ben); de(l); if (ben) canli.ekle(ben, [].concat(l).map(metin).join(' ')); }
  const yaninda = (ben) => { if (!uzak) return true; sen(ben); not('Bunun için kaptanın yanına git.'); return false; };

  // ---------- canlı cevap (canlikaptan.js) ----------
  const kutu = el('input', { type: 'text', maxLength: 160, autocomplete: 'off', enterKeyHint: 'send', oninput: () => { clearTimeout(kapanir); yollaD.classList.toggle('bosta', !kutu.value.trim()); } }), yollaD = el('button', { type: 'button', className: 'yolla bosta', title: 'Gönder', ariaLabel: 'Gönder' }), mikD = el('button', { type: 'button', className: 'mik', title: 'Söyle, yazıya döksün (X)', ariaLabel: 'Sesli söyle' });
  kutu.setAttribute('aria-label', 'Kaptana yaz'); yollaD.innerHTML = YOLLA; mikD.innerHTML = MIK; sor.append(kutu, ...(Tani ? [mikD] : []), yollaD);
  let bekler = false;
  const gonder = () => { const s = kutu.value.trim(); if (!s || bekler) return; kutu.value = ''; yollaD.classList.add('bosta'); if (dokun()) kutu.blur(); clearTimeout(kapanir); anla(s); };
  yollaD.onpointerdown = (e) => e.preventDefault(); yollaD.onclick = () => { yollaD.blur(); gonder(); }; mikD.onclick = () => { mikD.blur(); dinle(); };
  for (const t of ['keydown', 'keyup']) kutu.addEventListener(t, (e) => { if (t === 'keydown' && e.code === 'Escape') { kutu.blur(); return; } if (t === 'keydown' && (e.key === 'Enter') && !e.isComposing) { e.preventDefault(); if (kutu.value.trim()) gonder(); else kutu.blur(); } e.stopPropagation(); }); // yazılanlar oyuna gitmesin
  const vv = window.visualViewport, kaldir = () => { const k = vv && document.activeElement === kutu ? innerHeight - vv.height - vv.offsetTop : 0; p.style.bottom = k > 80 ? k + 6 + 'px' : ''; if (vv) p.style.setProperty('--bos', vv.height + 'px'); akis.scrollTop = akis.scrollHeight; }; vv?.addEventListener('resize', kaldir); vv?.addEventListener('scroll', kaldir); kutu.addEventListener('focus', kaldir); kutu.addEventListener('blur', kaldir); // telefon klavyesi pencereyi örtmesin
  const basCiz = () => { adSoz.textContent = tani ? 'Seni dinliyor…' : bekler ? 'Düşünüyor…' : uzak ? 'Telsizden, uzakta' : 'Yanında'; yzD.hidden = !canli.kurulu; yzD.classList.toggle('on', canli.acik); yzY.textContent = 'Yapay zekâ ' + (canli.acik ? 'açık' : 'kapalı'); yzD.setAttribute('aria-pressed', canli.acik); yzD.title = canli.acik ? 'Yazdığına yapay zekâ cevap verir' : 'Kaptan hazır sözleriyle cevap verir'; kutu.placeholder = tani ? 'Dinliyorum, konuş' : 'Kaptana yaz' + (kol() || dokun() ? '' : ' (Enter)'); };
  yzD.onclick = () => { yzD.blur(); clearTimeout(kapanir); ayar.canli = canli.acik ? 0 : 1; sakla(); basCiz(); if (!canli.acik) return void not('Kapandı. Kaptan hazır sözleriyle cevap verir.'); not('Açıldı. Yazdığın ve o anki deniz durumu internete gider, adın gitmez. Günde 20 soru. Telefonunu, adresini yazma.'); canli.yokla().then((v) => { if (!v && !p.hidden) not('Şu an bağlanamıyor. Kaptan hazır sözleriyle cevap verir.'); }); };
  // soruyu yollar; cevap gelmezse yedek (hazır söz) konuşur
  async function canliSor(ben, yedek) {
    sen(ben); const b = balon('', el('span', { className: 'dus' }, el('i'), el('i'), el('i'))), n = ++yazNo; bekler = true; basCiz();
    const c = await canli.sor(ben, durum()); bekler = false; b.remove(); basCiz(); if (p.hidden || n !== yazNo) return;
    if (!c.id) { if (c.neden === 'yok') return yedek(); return void not(c.neden === 'kisisel' ? 'Telefon, adres gibi şeyleri burada yazma. Onlar sana kalsın.' : 'Bugünlük soruların bitti. Yarın gene sorarsın, düğmeler hep açık.'); }
    const s = yaz(c.id), bil = el('button', { type: 'button', textContent: 'Bu sözü bildir' }); de(c.id, false); s.append(el('div', { className: 'alt' }, 'Yapay zekâ yazdı', bil)); akis.scrollTop = akis.scrollHeight;
    bil.onclick = () => { bil.blur(); canli.unut(); ses.sus(); const g = bildir(c.yazi); s.remove(); not(g ? 'Sözü kaldırdım, bildirimin kaydedildi.' : 'Sözü kaldırdım.'); };
  }

  // ---------- cevaplar ----------
  const derinlik = () => { const d = bilgi(), m = derinlikAl(d.mera, d.tekne.x, d.tekne.z), n = noktaBul(d.mera, d.tekne.x, d.tekne.z); return ['d' + (m >= 65 ? 70 : m >= 57.5 ? 60 : Math.max(5, Math.round(m / 5) * 5)), { kum: 'kum', kaya: 'kaya', ot: 'ot' }[n?.dip ?? 'kum'] ?? 'kum']; };
  const neCikar = () => { const d = bilgi(), n = noktaBul(d.mera, d.tekne.x, d.tekne.z); if (!n) return sirayla('acik', 'b_genel', 'b_derin'); const i = d.mera.noktalar.indexOf(n), l = Object.entries(n.carpan ?? {}).filter(([k, v]) => v > 1 && k !== 'palamut' && metin('b_' + k)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => 'b_' + k); return sirayla(d.meraId + i, `n_${d.meraId}${i}`, ...l, 'b_derin'); };
  const enIyi = () => { const d = bilgi(), l = d.mera.noktalar.map((n, i) => [n, i]).filter(([n]) => Math.hypot(n.x - d.tekne.x, n.z - d.tekne.z) > n.r); const [n, i] = l[(sayac.oner = (sayac.oner ?? -1) + 1) % l.length] ?? []; return n ? { n, i } : null; };
  const kapatirken = (ms = 2600) => { clearTimeout(kapanir); kapanir = setTimeout(kapat, ms); };
  const pisirt = () => setTimeout(() => { kapat(); pisir(); }, 1400);
  function yereGit(n) { yaz([goster(...isaret(n))], `Kaptan, ${n.ad} tarafına götür.`); kapatirken(3800); }
  function don(ben) { const { sefer } = bilgi(); if (sefer.bagli) { cevap(bir('kalkalim', 5), ben); kapatirken(); return sefer.kalk(); } cevap(bir('donelim', 6), ben); kapatirken(); sefer.don(); }

  // dümeni ister: kaptan izin verir, demiri çeker, anahtarı takar (kaptanizin.js)
  function dumenIste(ben) { if (!yaninda(ben)) return; const l = izin(); cevap(l === true ? bir('al', 3) : l || 'izin4', ben); kapatirken(); }


  // ---------- seçenekler: [simge, yazı, iş] ----------
  const geri = ['yukari', 'Geri', () => { ciz(ana); }];
  const haritadan = (b) => { cevap(bir('gosterH', 2), b); setTimeout(() => { kapat(); haritaAc(); }, 1500); };
  const oner = (b) => { const e = enIyi(); if (!e) return cevap('b_genel', b); cevap(`n_${bilgi().meraId}${e.i}`, b); ciz(() => [['evet', `Götür, ${e.n.ad}`, () => yereGit(e.n)], ['pusula', 'Başka bir yer söyle', oner], ['hayir', 'Kalsın, buradayız', (y) => { cevap(bir('vazgec', 4), y); ciz(ana); }]]); };
  const ciftlige = (b) => { yaz('n_kazikli1', b); de('n_kazikli1'); bilgi().sefer.gotur(-22, -108); kapatirken(); };
  const ciftlikVar = () => { const { sefer, dumen, surucu, mera, tekne } = bilgi(); return mera.kafes && !sefer.bagli && !sefer.suruyor && !sefer.gidecek && !dumen && !surucu && Math.hypot(tekne.x + 22, tekne.z + 108) > 40; };
  const gidis = () => [['pusula', 'Haritadan göstereyim', haritadan], ['tam', 'Sen bir yer öner', oner], ...(ciftlikVar() ? [['balik', 'Çiftliğin dibine sokulalım', ciftlige]] : []), geri];
  const sofra = () => [['cay', 'Bir çay verir misin?', (b) => { cay(); cevap(bir('m_cay', 3), b); }], ['balik', 'Bize balık pişirir misin?', (b) => { cevap(sirayla('pisir', 'm_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'), b); pisirt(); }], geri];
  // ilk sayfa kısa: önce iş (gidiş, dümen, dönüş), sonra sorular; ayrıntı alt sayfada
  const ana = () => { const { sefer, dumen, surucu } = bilgi(), yolda = sefer.suruyor || sefer.gidecek, serbest = !dumen && !surucu && !yolda && !uzak; return [
    yolda && (sefer.hedef || sefer.yol) ? ['hayir', 'Burada duralım', (b) => { sefer.dur(); cevap(bir('vazgec', 4), b); kapatirken(); }] : sefer.bagli ? ['capa', 'Hadi denize açılalım', don] : dumen || surucu ? ['dumen', 'Dümen nasıl gidiyor?', (b) => cevap(dumen ? bir('dumendesin', 2) : 'dumen2', b)] : ['pusula', 'Başka yere gidelim', () => ciz(gidis)],
    ...(sefer.bagli || sefer.donuyor ? [] : [['capa', 'İskeleye dönelim', don]]),
    ...(serbest ? [['dumen', 'Dümene geçeyim mi?', dumenIste]] : []),
    ...(sefer.bagli ? [] : [['balik', 'Ne çıkar, kaç metre?', (b) => cevap([...derinlik(), neCikar()], b)]]),
    ['olta', 'Balık vurmuyor kaptan', (b) => cevap(sirayla('vur', 'm_gelmiyor', 'm_gelmiyor2', 'm_gelmiyor3', 'm_gelmiyor4', 'm_ogut', 'm_akinti', 'm_saat'), b)],
    ...(serbest ? [['cay', 'Çay ve yemek', () => { ciz(sofra); }]] : uzak ? [] : [['cay', 'Bir çay verir misin?', (b) => { cay(); cevap(bir('m_cay', 3), b); }]]),
    ['sohbet', 'Muhabbet edelim', () => { const b = sirayla('laf', 'buyur1', 'buyur10', 'buyur11'); yaz(b); de(b, false); ciz(muhabbet); }],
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
    const k = el('button', { type: 'button', className: 'kapat' }); k.dataset.k = 'tamam'; k.innerHTML = cizim('el') + '<span>Eyvallah kaptan</span>'; k.onclick = () => { k.blur(); S.secim?.(); cevap(rast('eyv', 8)); kapatirken(900); };
    sec.replaceChildren(...dugmeler, k); basCiz(); p.odak = dugmeler[0];
  }

  // ---------- konuşarak ----------
  // söylenen yazı kutusuna dökülür, susunca kendiliğinden gider
  function dinle() {
    if (p.hidden || !Tani) return; clearTimeout(kapanir); if (tani) return void tani.stop();
    ses.sus(); const t = tani = new Tani(); t.lang = 'tr-TR'; t.interimResults = true; t.maxAlternatives = 1; let son = '', hata = '';
    const cizM = () => { mikD.classList.toggle('acik', !!tani); mikD.setAttribute('aria-pressed', !!tani); basCiz(); };
    t.onresult = (e) => { if (tani !== t) return; son = [...e.results].map((r) => r[0].transcript).join(' '); kutu.value = son.slice(0, 160); yollaD.classList.remove('bosta'); };
    t.onerror = (e) => { hata = e.error; };
    t.onend = () => { if (tani !== t) return; tani = null; cizM(); if (p.hidden) return; if (hata === 'not-allowed' || hata === 'service-not-allowed') return void not('Mikrofon izni yok. Tarayıcıdan izin ver ya da yaz.'); if (son.trim()) { kutu.value = son.trim().slice(0, 160); return gonder(); } if (hata === 'network' || hata === 'audio-capture') return void not('Şu an dinlenemiyor, yazarak sor.'); if (!hata || hata === 'no-speech') not('Duyamadım. Mikrofona basıp bir daha söyle.'); };
    try { t.start(); } catch { tani = null; } cizM();
  }
  // söylenenden ne istendiğini çıkarır; ilk uyan geçerlidir
  function anla(ham) {
    const s = sade(ham), var_ = (r) => r.test(s), d = bilgi(), ben = ham.trim();
    if (/ölmek isti|intihar|kendimi öldür|kendime zarar|canıma kıy/.test(s)) { sen(ben); not('Bunu tek başına taşıma. Şimdi güvendiğin bir büyüğe söyle; tehlike varsa hemen 112\'yi ara.'); return; }
    if (onSoz && onSoz.anla(s, ben, api)) return;
    if (sorulan === 'nasil' && !canli.acik && !var_(/götür|gid|dön|balık/)) return nasil(var_(/kötü|değil|yok|yorgun|hasta|sıkıl|bezgin|üzgün|idare/) ? 'm_nasil_kotu' : 'm_nasil_iyi', ben);
    sorulan = '';
    if (var_(/iskele|limana|eve dön|kıyıya|dönelim|geri dön|balık hal/) && !d.sefer.bagli) return don(ben);
    if (var_(/vazgeç|dur(alım|sana)?( |$)|bekle/) && (d.sefer.hedef || d.sefer.suruyor)) { d.sefer.dur(); cevap(bir('vazgec', 4), ben); return kapatirken(); }
    if (d.sefer.bagli && var_(/açılalım|kalk|gidelim|halat|vira|hadi/)) return don(ben);
    if (var_(/dümen|anahtar|ben sür|ben kullan|tekneyi (sür|kullan)|motoru çalış/) && !d.dumen && !d.surucu) return dumenIste(ben);
    const yer = d.mera.noktalar.find((n) => sade(n.ad).split(' ').filter((k) => k.length > 3).every((k) => s.includes(k.slice(0, Math.max(4, k.length - 2)))));
    if (yer) { if (var_(/götür|gid|gitsek|yanaş|geç|sür|çek/)) return yereGit(yer); return cevap(`n_${d.meraId}${d.mera.noktalar.indexOf(yer)}`, ben); }
    if (var_(/götür|gidelim|yer değiş|başka yer|harita|şuraya|oraya/)) { if (var_(/öner|güzel|iyi|sen seç|bildiğin|balıklı/)) { const e = enIyi(); if (e) return yereGit(e.n); } return void haritadan(ben); }
    const L = [
      [/^(?!.*nasıl)(.*(balık|bize|şun).*pişir|.*(mangal|ızgara).*(yap|yak))|pişirir mi|pişirsene/, () => { if (uzak) return null; pisirt(); return sirayla('pisir', 'm_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'); }],
      [/çay/, () => { if (uzak) return null; cay(); return bir('m_cay', 3); }], [/dümen/, () => (d.dumen ? bir('dumendesin', 2) : bir('al', 3))],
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
    const hazirSoz = () => { for (const [r, f] of L) if (var_(r)) { const c = f(); return c ? cevap(c, ben) : void yaninda(ben); } cevap(sirayla('anlamadi', 'anla3', 'anla1', 'anla2'), ben); };
    // iş isteyen söz (çay, pişirme, dümen, veda) burada görülür; gerisini canlı kaptan cevaplar
    if (!canli.acik || L[0][0].test(s) || /fıkra|çay (ver|koy|getir|yap|iç)|bir çay|çay var|dümen|görüşürüz|hoşça|rastgele|kolay gelsin/.test(s)) return hazirSoz();
    canliSor(ben, hazirSoz);
  }

  // on: az önce olan bir şeye cevap (temas.js); söz zaten söylendiyse yalnız yazısı çıkar
  let onSoz = null; const api = { cevap: (l, b) => { onSoz = null; cevap(l, b); }, kapatirken, ana: () => { onSoz = null; ciz(ana); } };
  // yaz: sohbetten açıldı, kutu hazır gelir; uzak: kaptan duyacak yerde değil
  function ac({ on = null, uzak: u = false, yazarak = false } = {}) {
    if (!p.hidden) return; clearTimeout(kapanir); p.hidden = false; sorulan = ''; onSoz = on; uzak = u; bekler = false;
    if (on) { yaz(on.soz); if (!on.yeni) de(on.soz); ciz(on.sayfa(api)); } else { const b = rast('buyur', 12); yaz(b); de(b, false); ciz(ana); }
    if (yazarak && !dokun() && !kol()) kutu.focus();
  }
  function kapat() { clearTimeout(kapanir); if (p.hidden) return; p.hidden = true; if (p.contains(document.activeElement)) document.activeElement.blur(); kutu.value = ''; yollaD.classList.add('bosta'); const t = tani; tani = null; mikD.classList.remove('acik'); try { t?.abort(); } catch {} }
  addEventListener('keydown', (e) => { if (p.hidden || e.repeat || e.target.closest?.('input')) return; if (e.code === 'Escape') return kapat(); if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); return kutu.focus(); } const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code); if (n) dugmeler[n[1] - 1]?.click(); });
  return { ac, kapat, dinle, anla, get uzak() { return !p.hidden && uzak; }, get acik() { return !p.hidden; } };
}
