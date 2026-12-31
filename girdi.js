// Girdi: klavye, fare, dokunma ve kol tuşlarının okunması
import { tuslarPencerede, pencereAcik, geriAn } from './pencere.js';
import * as S from './ses.js';
import { kol } from './dualsense.js';
import { tusKol, tusCiz, tusDizi } from './tus.js';
import { kolTanit } from './koltanit.js';
import { denizHava } from './denizhava.js';
import { ruzgar } from './dunya.js';
import { arayuzAcik } from './kolarayuz.js';
import { para, tl, CUVAL } from './para.js';
import { avKaydiAc } from './avkaydi.js';
import { kara, merdivende, kamarada, KAPI, karada, alcak, merdiven, iniste, ustKenar } from './tekne.js';
import { SUS_AD } from './teknesus.js';
import { dikSecili, dikMi, yonDegis } from './yatay.js';
import { MERALAR, TURLER, kapali, TAKIMLAR, YEMLER } from './turler.js';
import { skorSirala } from './skor.js';
import { ayar, ivmeEgim as olcEgim, ivmeYatis as olcYatis } from './ayar.js';
import { kupesteYeri, yuvaBul } from './oltalik.js';
import { giysiEtki } from './giyim.js';
import { kovaKur } from './kova.js';
import { sandalyeKur } from './sandalye.js';
import { telKol } from './telkol.js';
import { kamisKol, kamisKolOku, sarKol } from './kamiskol.js';
import { sehirSec } from './sehirsec.js';
import { kolCevir } from './tusceviri.js';

// OY: oyun.js'in verdikleri. OY.ad diye okunanlar oyun sırasında değişir, başta kopyalanmaz
export function girdiKur(OY) {
const {
  cizici, dikeyAt, bildir, $, akintiGucu, secim, menuBitir, balikta, menuAc, haritaAc, yemAdi, cuvalYem, cuvalAl, kilavuzAc, mera, kaptanlaKonus,
  yayinAc, ayarlarAc, menuSatirlari, menuCiz, MENU, KUME, kumeNo, koy, sade, yuksekte, sinirla, titret, ustAvda, ustYan, masada, masaUzak, ustte, olta,
  dunya, kaptanaBakar, arkadasaBakar, balikMasasinda, cantada, hamurda, kutuyaBakiyor, kaptanYakin, yemHazir, cantaAc, hamurSik, yemTak, yemKutuAc,
  mangalAc, dolapAc, sonTakim, sonTakimKur, startBas, sozAc, elIsareti, klipsTut, sozSoyle,
} = OY;
// ---------- girdi ----------
const klavye = new Set();
addEventListener('keydown', (e) => {
  if (tuslarPencerede()) return void S.sesAc(); // açık pencere varken olta oynamaz
  if (e.code === 'Space' || e.code === 'Tab' || e.code.startsWith('Arrow')) e.preventDefault();
  S.sesAc();
  if (!e.repeat) klavye.add('bas:' + e.code);
  klavye.add(e.code);
  if (e.code === 'KeyG' && e.shiftKey && e.altKey) hamAcik = !hamAcik; // geliştirici: ham jiroskop
});
addEventListener('keyup', (e) => { klavye.delete(e.code); klavye.add('birak:' + e.code); });
let fareX = 0, fareY = 0, hamAcik = false;
// sürükleyerek bakış (fare ve parmak; movementX dokunmatikte her tarayıcıda yok)
const imlec = new Map();
cizici.domElement.addEventListener('pointerdown', (e) => { S.sesAc(); cizici.domElement.setPointerCapture(e.pointerId); imlec.set(e.pointerId, [e.clientX, e.clientY]); });
cizici.domElement.addEventListener('pointermove', (e) => {
  const once = imlec.get(e.pointerId);
  if (!once || !e.buttons) return;
  fareX += e.clientX - once[0]; fareY += e.clientY - once[1]; once[0] = e.clientX; once[1] = e.clientY;
});
for (const olay of ['pointerup', 'pointercancel']) cizici.domElement.addEventListener(olay, (e) => imlec.delete(e.pointerId));
addEventListener('pointerup', () => S.sesAc());

// bilgisayar: tıklayınca fare bakışa kilitlenir, tuşlar duruma göre çalışır (Esc bırakır)
const dokunda = () => { const l = document.body.classList; return l.contains('dokun') && !l.contains('kolda'); };
let parmakAn = -1e9; addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') parmakAn = performance.now(); }, true);
function kolYuzu(v) { // kol bağlıyken ekrandaki parmak düğmeleri çekilir, yazılar kolun tuşlarını söyler; ekrana dokununca düğmeler sekiz saniye geri gelir
  if (!document.body.classList.contains('dokun')) return;
  if (v && (v.r2 > 0.3 || v.l2 > 0.3 || Math.max(Math.abs(v.solX), Math.abs(v.solY), Math.abs(v.sagX), Math.abs(v.sagY)) > 0.35 || v.carpi || v.daire || v.kare || v.ucgen || v.l1 || v.r1 || v.yukariTus || v.asagiTus || v.solTus || v.sagTus || v.options || v.create)) parmakAn = -1e9;
  const k = kol.bagli && performance.now() - parmakAn > 8000; if (k !== document.body.classList.contains('kolda')) document.body.classList.toggle('kolda', k);
}
const tus = (tip, code) => dispatchEvent(new KeyboardEvent(tip, { code }));
const kilitli = () => document.pointerLockElement === cizici.domElement;
const solTikTusu = () => {
  if (OY.salon.aktif) return 'Space';
  if (OY.seciciAcik || OY.o.hal === 'guverte' || OY.o.hal === 'tuttun') return 'Enter';
  if (OY.o.hal === 'hazir') return dikeyAt() ? 'KeyB' : 'Enter';
  if (OY.o.hal === 'vurdu') return 'ArrowUp';
  if (OY.o.hal === 'cekim' && OY.o.kepce && OY.o.dinc <= 0.4 && OY.o.kepceT == null) return 'Enter';
  return 'Space';
};
const basiliTus = new Map();
cizici.domElement.addEventListener('mousedown', (e) => {
  if (dokunda()) return;
  if (!kilitli()) { Promise.resolve(cizici.domElement.requestPointerLock?.()).catch(() => {}); return; }
  const code = e.button === 0 ? solTikTusu() : e.button === 2 ? 'ArrowUp' : e.button === 1 && ['bekle', 'hazir'].includes(OY.o.hal) && !OY.dumen ? 'Enter' : null; if (e.button === 1) e.preventDefault();
  if (code) { basiliTus.set(e.button, code); tus('keydown', code); }
});
addEventListener('mouseup', (e) => { const code = basiliTus.get(e.button); if (code) { basiliTus.delete(e.button); tus('keyup', code); } });
addEventListener('mousemove', (e) => { if (kilitli()) { fareX += e.movementX * 0.8; fareY += e.movementY * 0.8; } });
addEventListener('contextmenu', (e) => { if (e.target === cizici.domElement) e.preventDefault(); });
cizici.domElement.addEventListener('wheel', (e) => {
  const code = OY.seciciAcik ? (e.deltaY > 0 ? 'ArrowRight' : 'ArrowLeft') : (e.deltaY < 0 ? 'KeyE' : 'KeyQ');
  tus('keydown', code); tus('keyup', code);
}, { passive: true });

const koltukYazi = Object.assign(document.createElement('div'), { id: 'koltukYazi', hidden: true }); document.body.append(koltukYazi);
const tuslar = Object.assign(document.createElement('div'), { id: 'tuslar' });
const TUS_KLAVYE = [['Sol tık', 'at, sar, tasmala'], ['Sağ tık', 'kamışı kaldır'], ['Tekerlek', 'kalama, yem seç'], ['W|A|S|D', 'yürü · Shift: koş'], ['V|R', 'oltayı çantana koy, çıkar · küpeştede bir daha V: tutucuya tak'], ['↑|↓', 'kamışı kaldır, indir'], ['Enter', 'olta sudayken: hızlı sar, dur · orta tık da olur'], ['B', 'teli aç, kapat · kapatırken tut: boyu klipsle · açarken tut: klipsi çıkar'], ['F', 'kova · tut: yem at'], ['R|V', 'kurşunu kaldır, indir'], ['N', 'baştaki ırgatın yanında: demiri bırak, çek'], ['G', 'tut: sandalye çek, buzluğu al'], ['2', 'eğil, doğrul'], ['Tab', 'takım ve yem'], ['P', 'harita: kaptan götürür'], ['X', 'baktığın şeyi kullan: dümen, sandalye, çanta, buzluk, ırgat, televizyon, kaptan · balık gelince kepçe'], ['0', 'radyo ve televizyon: yanında kanal seç, uzakta ses'], ['U', 'sesli hazır söz'], ['I', 'yanındaki buzluk ya da dükkân'], ['Y', 'sohbet'], ['M|L', 'mikrofon · ses'], ['Esc', 'bırak, kalk, geri']];
const TUS_KOL = [['Kol', 'kaldır: kamış kalkar · R2 ile birlikte sert kaldır: tasmala'], ['R2', 'tutup savur: at · sonra sar'], ['L2', 'teli aç, kapat · kapatırken tut: boyu klipsle · açarken tut: klipsi çıkar'], ['LS', 'yürü · yürürken bas: koş · dururken: hazır söz'], ['RS', 'bak'], ['←→', 'kalama'], ['↑↓', 'oltayı çantana koy, çıkar · küpeştede bir daha ↓: tutucuya tak · suda: kurşunu kaldır, indir'], ['✕', 'baktığın şeyi kullan: dümen, sandalye, çanta, buzluk, ırgat, televizyon, kaptan · olta sudayken: hızlı sar, dur'], ['▢', 'kova · tut: yem at · balık gelince: kepçe'], ['△', 'takım ve yem · tut: son takıma dön'], ['◯', 'bırak, kalk, geri · boştayken: eğil'], ['L1', 'bas konuş · sürekli açıkta: mikrofonu aç, kapat'], ['R1', 'karşıya bak · dümende tut: arkaya bak · ↑→↓← ile birlikte: selam, tamam, eyvallah, gel'], ['R3', 'tut: sandalye çek, buzluğu al'], ['Yüzey', 'sola bas: harita · sağa bas: deniz ve hava · mangalda ileri kaydır: çakmak · kedide sağa sola sürt: sev'], ['Create', 'yanındaki buzluk ya da dükkân'], ['Options', 'menü ve ayarlar · tut: tuşlar'], ['Mik tuşu', 'mikrofon']];
const R1_BOS = 'olta sudayken: kamışı kaldır, balık vurunca tasmala · boştayken: karşıya bak · dümende tut: arkaya bak · ↑→↓← ile birlikte: selam, tamam, eyvallah, gel';
// jiroskopsuz kol: kamış R1 ve sağ çubukla, atış klavyedeki gibi tut-bırak
const TUS_DUZ = [['R2', 'basılı tut, güç dolunca bırak: at · sonra sar'], ['R1', R1_BOS], ['RS', 'bak · olta sudayken yukarı aşağı: kamışı kaldır, indir · hızlı yukarı: tasmala · balık çekerken yana: kamışı yatır'], ...TUS_KOL.filter(([k]) => !['Kol', 'R2', 'R1', 'RS', 'Mik tuşu', 'Yüzey'].includes(k)), ['Yüzey', 'bas: deniz ve hava · tut: harita']];
let pilDedi = false, tusTuru, kolSoz = false, yabanciAd = '';
const tusDugme = Object.assign(document.createElement('button'), { id: 'tusDugme', onclick: () => { tusDugme.blur(); tusCevir(); } }); document.body.append(tusDugme);
const tusYaz = () => {
  if (tusTuru === (tusTuru = kol.bagli ? (kol.duz ? kol.duz.marka + (kol.yalin ? '' : '+') : kol.yalin ? 'ds-' : 'ds') : '')) return; tusKol(!!tusTuru, tusTuru.replace(/[+-]/, ''));
  if (kol.duz?.yabanci && !kolTanit.tanimli(kol.duz.id) && yabanciAd !== kol.duz.id) { yabanciAd = kol.duz.id; kolSoz = true; bildir('Kol bağlandı. Tuşlar karışıksa: Ayarlar, Kol ve kontrol, Tuşları tanıt.', 7); }
  if (tusTuru && document.body.classList.contains('dokun') && !kolSoz) { kolSoz = true; bildir(!kol.yalin ? 'Kol tam bağlandı: jiroskop, tetik ve ışık açık.' : navigator.hid && kol.duz?.marka === 'ps' ? 'Kol bağlandı. Jiroskopu ekrandaki karttan aç.' : 'Kol bağlandı. Kamış R1 ve sağ çubukla kalkar.', 6); }
  { const dz = kol.duz, bs = $('baglan'); if (dz) $('durum').textContent = dz.ad + ' bağlı'; else if (!tusTuru && / kolu bağlı$/.test($('durum').textContent)) $('durum').textContent = 'Kol bağlı değil'; if (dz) bs.hidden = dz.marka !== 'ps'; else if (!tusTuru) bs.hidden = false; }
  tuslar.innerHTML = `<header><b>Tuşlar</b><button>Gizle ${kol.duz ? '' : tusCiz(tusTuru ? 'Pad' : 'H')}</button></header>` + (kol.yalin ? TUS_DUZ : tusTuru ? TUS_KOL : TUS_KLAVYE).map(([k, a]) => `<span class="tk">${tusDizi(k)}</span><span>${a.replace(/(^|· )(\p{Ll})/gu, (_, x, y) => x + y.toLocaleUpperCase('tr'))}</span>`).join('');
  tuslar.querySelector('button').onclick = () => tusCevir(); tusDugme.innerHTML = `${kol.duz ? '' : tusCiz(tusTuru ? 'Pad' : 'H')}Tuşlar`;
};
document.body.append(tuslar);
let tusAcik = localStorage.getItem('balik-tuslar2') === '1';
// misina uyarısı: yarım saniye tutulur ki yazı titremesin
let gerDurum = 0, gerSure = 0;
function gerilimUyari(dt) { if ((gerSure -= dt) < 0) { const y = OY.o.gerilim > 0.87 ? 1 : !OY.o.alis && ((OY.o.bos ?? 0) > 0.12 || OY.o.gerilim < 0.17) ? -1 : 0; if (y !== gerDurum) { gerDurum = y; gerSure = 0.6; } } return gerDurum; }
const denizAn = () => denizHava({ ruzgar: ruzgar.g, akinti: akintiGucu(), hava: OY.hava, mera: secim.mera });
function ayrintiAc(s) { if (OY.ayrinti.acik) return OY.ayrinti.kapat(); if (s === 'Menü' && OY.menuAcik && OY.menuTur === 'av') return menuBitir(() => ayrintiAc(s)); if (OY.menuAcik || arayuzAcik()) return; if (balikta()) return void (s === 'Menü' && bildir('Önce balığı al, sonra menüyü aç.', 2.5)); OY.ayrinti.ac(s); }
// Ana menünün satırları (ayrinti.js; ilk ad sekmenin adı): bütün cihazlarda aynı ad ve sıra, en çok kullanılan önde. Buzluk ve dükkân burada yok: yanına gidince açılır. [simge, ad, açıklama, iş, klavye tuşu, { gor: görünür mü, kal: basınca açık kalır, don: geri tuşu menüye döner }]
const kisaTus = (k) => { tus('keydown', k); setTimeout(() => tus('keyup', k), 80); };
const kalabalik = () => OY.oda.acik && OY.oda.kisiler.length > 1, DONER = { don: 1 };
const anaMenu = () => [
  ['Av', [
    ['canta', 'Takım ve yem', 'Olta, iğne, yem, kurşun, mera', () => menuAc(true), 'Tab'],
    ['pusula', 'Harita', 'Yer seç, kaptan götürsün', haritaAc, 'P', DONER],
    ['kitap', 'Balık kılavuzu', 'Hangi balık, hangi yem', () => kilavuzAc(), 'K'],
    ['balik', 'Balıklarım', 'Türlerin ve son avların', () => avKaydiAc(), '', DONER],
    ['kupa', 'Av yarışması', 'Arkadaşlarınla, ilk üçe ödül', () => { OY.birakFare(); OY.yarisma.ac(); }, '', DONER],
    ['evet', 'İşler', OY.gorev?.hazir ? `${OY.gorev.hazir} iş bitti, ödülünü al` : 'Küçük görevler, ödüller', () => OY.hal.ac('kahve'), '', DONER],
  ]],
  ['Tekne', [
    OY.sefer?.bagli ? ['tekne', 'Denize açıl', mera().ad.split(' ·')[0] + ' merasına', () => OY.sefer.kalk(), ''] : ['tekne', 'İskeleye dön', 'Kaptan götürür', () => OY.sefer.don(), ''],
    ['capa', demirli ? 'Demiri al' : 'Demir at', demirli ? 'Irgat çeker, tekne serbest kalır' : 'Irgat bırakır, tekne merada durur', () => OY.irgatDugme(), 'N', { gor: !OY.sefer?.bagli }],
    ['tekne', kara.kapali ? 'Kapıyı aç' : 'Kapıyı kapat', kara.kapali ? 'İskeleye geçiş açılır' : 'İskeleye geçiş kalkar', () => OY.kapiVer(!kara.kapali), 'N', { gor: !!OY.sefer?.bagli && !OY.sefer?.kalkiyor }],
    ['dumen', 'Kaptanla konuş', 'Yaz, söyle ya da seç', kaptanlaKonus, 'X'],
    ['kova', 'Kaptandan yem al', `${CUVAL.adet} ${yemAdi(cuvalYem()).toLocaleLowerCase('tr')}, dünkü, ${tl(CUVAL.tl)}`, () => cuvalAl(), '', { kal: 1 }],
    ['tv', 'Radyo ve televizyon', OY.yayin.durum.n ? 'Sesini ayarla, sende kapat' : 'Kamaradaki radyo ve televizyon', () => yayinAc(), '0', DONER],
    ['tel', 'Oltayı küpeşteye tak', 'Elin boş kalsın', () => { const v = elBos; kisaTus('KeyV'); if (!v) setTimeout(() => kisaTus('KeyV'), 260); }, '', { gor: dokunda() }],
    ['kisi', 'Eğil, doğrul', 'Alçak yerden geç', () => kisaTus('Digit2'), '2'],
    ['bayrak', 'Tekne süsü', [...new Set(OY.sus.secili)].map((n) => SUS_AD[n]).join(', '), () => { OY.birakFare(); OY.sus.ac(); }, '', DONER],
    ['para', 'Tekne kirala', 'İskelede başka tekneye geç', () => OY.hal.ac('tekne'), '', { gor: !!OY.sefer?.bagli, don: 1 }],
  ]],
  ['Arkadaşlar', [
    ['simit', 'Oda', 'Arkadaşlarınla oyna', () => document.querySelector('.odaDugme').click(), 'O'],
    ['sohbet', 'Sohbet', 'Yazış, teknedekileri gör', () => (OY.oda.acik ? OY.oda.sohbet.ac(true) : bildir('Önce tekneye bin.', 2)), 'Y'],
    ['ses', 'Hazır söz', 'Sesli söyle, herkes duysun', () => kisaTus('KeyU'), 'U'],
    ['kutu', 'Paylaş', kalabalik() ? 'Yem, yiyecek, para iste ya da ver' : 'Teknede başka kimse yok', () => { OY.birakFare(); OY.yemPay.ac(); }, '', DONER],
    ['tel', 'Telefon', para.borc ? `Ceza borcun ${tl(para.borc)}, karekodla öde` : `Hesabında ${tl(para.banka)}, arkadaşa gönder`, () => { OY.birakFare(); OY.telefon.ac(); }, '', DONER],
  ]],
  ['Oyun', [
    ['disli', 'Ayarlar', 'Görüntü, ses, kol, karakterin', () => ayarlarAc(true), ''],
    ['oynat', 'Öğretici', 'Adım adım göstersin', () => OY.ogretici.ac(), '', DONER],
    ['menu', 'Tuşlar', tusAcik ? 'Ekranda açık' : 'Ekranda göster', () => tusCevir(), 'H', { gor: !dokunda() }],
    ['ses', 'Teknenin sesi', 'Aç ya da kapat', () => $('sesAcKapa')?.click(), '', { gor: dokunda(), kal: 1 }],
    ['tam', 'Tam ekran', 'Aç ya da kapat', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().then(() => (dikSecili() ? 0 : screen.orientation?.lock?.('landscape')))).catch(() => {}), '', { gor: dokunda() && !!document.documentElement.requestFullscreen }],
    ['cevir', dikMi() ? 'Yatay oyna' : 'Dik oyna', dikMi() ? 'Önerilen, geniş görünüm' : 'Tek elle, dar görünüm', () => yonDegis(), '', { gor: dokunda() }],
  ]],
].map(([ad, l]) => [ad, l.filter((x) => x[5]?.gor !== false)]);
// menüdeki arama kutusunun dizini: adı yazılan her şey yerinde açılır (sıralama ara.js'te)
const menuGit = (ad, m) => { menuAc(true); if (!OY.menuAcik) return; if (m) OY.bakilan = m; const i = menuSatirlari().findIndex((x) => x[0] === ad); if (i >= 0) { OY.menuSira = i; OY.menuDuzey = 1; } menuCiz(); };
const araDizin = () => [
  ...anaMenu().flatMap(([sekme, l]) => l.map(([ic, ad, not, yap, , e = {}]) => ({ ic, ad, yol: sekme, not, yap, don: e.don, on: 0.5 }))),
  ...MENU.filter((m) => (!m[3] || m[3]()) && m[0] !== 'Bu meraya git').map((m) => ({ ic: typeof m[5] === 'function' ? m[5]() : m[5], ad: m[0], yol: KUME[kumeNo(m[0])][0], not: m[4] ? '' : m[1]().split(' · ')[0], yap: () => menuGit(m[0]), on: 0.3 })),
  ...Object.entries(MERALAR).map(([k, m]) => ({ ic: 'pusula', ad: m.ad.split(' ·')[0], yol: 'Mera', not: m.ad.split(' ·')[1]?.trim() ?? '', yap: () => menuGit('Mera', k) })),
  ...Object.keys(TURLER).filter((k) => !kapali('tur', k)).map((k) => ({ ic: 'balik', ad: TURLER[k].ad, yol: 'Balık kılavuzu', not: 'yeri, yemi, vuruşu', yap: () => avKaydiAc(true, k), don: 1 })),
  ...[...new Set(Object.values(TAKIMLAR).flatMap((t) => t.yem))].filter((k) => YEMLER[k]).map((k) => ({ ic: k, ad: YEMLER[k], yol: 'Yem', not: `${para.yem(k)} adet`, yap: () => (para.yem(k) ? menuGit('Yem') : bildir(`${YEMLER[k].replace(/ \(.*/, '')} sende yok. İskeledeki yem dükkânında satılır.`, 3.5)) })),
  ...OY.ayarPen.bolumler.map((a) => ({ ic: 'disli', ad: a, yol: 'Ayarlar', yap: () => ayarlarAc(true, a) })),
  ...OY.ayarPen.dizin().map((s) => ({ ic: 'disli', ad: s.ad, yol: 'Ayarlar › ' + s.bolum, not: '', es: '', yap: () => ayarlarAc(true, s.bolum, s.ad) })),
];
document.addEventListener('anamenu', () => ayrintiAc('Menü'));
function tusCevir(v = !tusAcik) { tusAcik = v; koy('balik-tuslar2', v ? '1' : '0'); }
addEventListener('keydown', (e) => { if (e.repeat || e.target.closest?.('input,textarea')) return; if (e.code === 'KeyJ') bildir('Skor: ' + skorSirala(), 1.5); if (e.code === 'KeyH') tusCevir(); if (e.code === 'Escape' && tusAcik && !pencereAcik()) tusCevir(false); });
// kısa ekranda sol sütun sığacak kadar küçülür, alttaki düğmeye binmez
let solOran = 1;
const solSigdir = () => {
  const s = $('sol'); let z = 1; if (!dokunda()) { const boy = s.getBoundingClientRect(), alt = boy.height / solOran; z = Math.max(0.7, Math.min(1, (innerHeight - boy.top - 50) / Math.max(1, alt))); }
  if (Math.abs(z - solOran) > 0.012 || (z === 1 && solOran !== 1)) { solOran = z; s.style.transformOrigin = '0 0'; s.style.transform = z === 1 ? '' : `scale(${z.toFixed(3)})`; }
};
new ResizeObserver(() => requestAnimationFrame(solSigdir)).observe($('sol')); addEventListener('resize', solSigdir);
let tusYerS = 0;
const tuslarYer = () => { // liste balık bulucunun üstünü kapatmaz: boşluk varsa üstüne, yoksa yanına açılır
  const c = $('cihaz').getBoundingClientRect(), z = tuslar.currentCSSZoom ?? 1, st = tuslar.style, H = innerHeight;
  if (!c.width) { st.left = st.bottom = st.maxHeight = ''; return; }
  const ust = Math.max($('sol').getBoundingClientRect().bottom, 60) + 10, bos = c.top - ust - 8;
  if (bos > 330) { st.left = ''; st.bottom = (H - c.top + 8) / z + 'px'; st.maxHeight = bos / z + 'px'; }
  else { st.left = (c.right + 10) / z + 'px'; st.bottom = ''; st.maxHeight = (H - ust - 12) / z + 'px'; }
};
const tuslarGoster = () => { kolYuzu(kol.veri); tusYaz(); const yok = dokunda() || OY.menuAcik || OY.o.hal === 'cekim' || OY.o.hal === 'tuttun'; const once = tuslar.hidden; tuslar.hidden = !tusAcik || yok; if (!tuslar.hidden && (once || ++tusYerS % 40 === 0)) tuslarYer(); tusDugme.hidden = tusAcik || yok; };

let egim = 0, yatis = 0, sonOrnek = 0, r2An = -9;
// Kolla tasmalama: kamış sertçe kalkarken R2 de sıkılırsa iğne tam oturur (aradaki 0,6 sn hoş görülür). Tek başına kaldırmak da yakalar, iğne biraz daha zayıf tutar
const vurdumu = (g) => g.yukari > ayar.cekEsik * 0.7 && (!kol.bagli || kol.yalin || sade() || klavye.has('ArrowUp') || klavye.has('bas:ArrowUp') || OY.zaman - r2An < 0.6);
let kolYaw = 0, basYaw = 0, demirli = true, kalamaAn = -1;
const konum = { x: 1.8, z: 0.6 }; // sancak küpeştesi
// teknede yürüme: baktığın yöne göre ileri, geri, sağa, sola
let otoYurur = false; // kalkışta kıyıda kalan, tekneye kendi yürür
// el boş: olta çantada, eller serbest. Koşunca olta kendiliğinden çantaya girer; atmak isteyince geri çıkar
// oltalik: küpeştede duran oltanın yeri. elOto: yürürken kendiliğinden çantaya girdi, küpeştede durunca geri gelir
let oltalik = null, elOto = false, yurM = 0, durT = 0, yurX = 0, yurZ = 0;
const oltaUzak = () => (oltalik ? Math.hypot(konum.x - oltalik.x, konum.z - oltalik.z) : 0), oltalikta = () => !!oltalik && !OY.dumen && !yuksekte() && oltaUzak() < 1.7, oltaYeri = () => `Oltan ${oltalik.yon < 0 ? 'iskele' : 'sancak'} küpeştesinde duruyor. Yanına git, al.`;
const elVer = (v) => { if (!v) { oltalik = null; elOto = false; } elBos = v; };
// elde: 1 olta elde, 0 çantada. Olta aniden kaybolmaz: omuz üstünden çantaya gider, oradan gelir
let elde = 1, tutucudan = false;
// saklı yer: kıyı, kamara, alt kat, merdiven. Olta orada kendiliğinden çantada durur; istersen çıkarırsın (elIste), çıkınca eline döner
let elIste = false, elSinif = null;
const sakliYer = () => (konum.kat === 1 ? merdivende(konum.x, konum.z, 1) : yuksekte() || kamarada(konum.x, konum.z)) || (OY.sefer.bagli && konum.x > KAPI && Math.abs(konum.z - 2.5) < 0.5) || karada(konum.x, konum.z);
const oltaGizli = () => OY.o.hal === 'hazir' && (OY.dumen || elBos || (!elIste && sakliYer()));
const eldeAdim = (dt) => { if (elIste && (elBos || !sakliYer())) elIste = false; const h = oltaGizli() ? 0 : 1; { const b = !h && !OY.dumen; if (b !== elSinif) document.body.classList.toggle('elbos', elSinif = b); } elde = OY.o.hal !== 'hazir' ? Math.min(1, elde + dt * 8) : sinirla(elde + Math.sign(h - elde) * dt / 0.6, 0, 1); if (elde === 1) tutucudan = false; };
let elBos = true, kosu = false, kosuK = 0, kosuT = 0, elAn = -9;
function oltaKoy(v, soyle = true) {
  if (elBos && v && soyle) { // olta zaten elde değil: ikinci basış küpeştedeki tutucuyla çanta arasında taşır
    if (oltalik) { if (oltalikta()) { oltalik = null; S.secim(); bildir('Oltanı küpeşteden alıp çantana koydun.', 1.8); } else if (OY.zaman - elAn > 1.5) { elAn = OY.zaman; bildir(oltaYeri(), 2.5); } return; }
    const k = !yuksekte() && (!elOto || !sandalye.oturuyor) ? kupesteYeri(konum) : null; elOto = false;
    if (k && !sandalye.oturuyor && OY.o.hal === 'hazir' && !OY.dumen) { oltalik = yuvaBul(k, OY.oda.kisiler.flatMap((d) => { const ol = d.id === OY.oda.kimlik ? null : OY.oda.durumu(d.id)?.ol; return ol ? [{ z: ol[1], yon: ol[2] }] : []; })); S.disli?.(0.35); titret([0.3, 0.2, 0.06]); return bildir('Oltanı küpeşteye taktın. Altında adın yazıyor.', 1.8); }
    return bildir('Oltan çantanda. Almak için ' + (dokunda() ? 'Çıkar.' : kol.bagli ? '↑.' : 'R.'), 1.8);
  }
  if (elBos && !v && oltalik && !oltalikta()) { if (OY.zaman - elAn > 1.5) { elAn = OY.zaman; bildir(oltaYeri(), 2.5); } return; }
  if (!elBos && !v && !OY.dumen && oltaGizli()) { if (kovam.elde && !kovam.birak()) return; elIste = true; elAn = OY.zaman; S.secim(); titret([0.3, 0.2, 0.06]); if (soyle) bildir('Oltanı aldın.', 1.8); return; }
  if (elBos === v || (v && OY.o.hal !== 'hazir') || (!v && kovam.elde && !kovam.birak())) return;
  if (!v) { tutucudan = !!oltalik; if (soyle) elIste = sakliYer(); }
  elVer(v); elAn = OY.zaman; S.secim(); titret([0.3, 0.2, 0.06]);
  if (v) { elOto = !soyle; oltalik = null; }
  if (soyle) bildir(v ? (!sandalye.oturuyor && !yuksekte() && kupesteYeri(konum) ? `Olta çantanda. ${dokunda() ? 'Menüden' : kol.bagli ? 'Bir daha ↓:' : 'Bir daha V:'} küpeşteye tak.` : 'Olta çantanda, elin boş.') : 'Oltanı aldın.', 1.8);
}
// uzun yürüyünce olta çantaya girer, küpeştede denize bakıp durunca ele gelir
function elBak(dt) {
  const m = Math.min(0.3, Math.hypot(konum.x - yurX, konum.z - yurZ)); yurX = konum.x; yurZ = konum.z; const giden = m > 0.4 * dt;
  yurM = giden ? yurM + m : 0; durT = giden ? 0 : durT + dt;
  // küpeştedeki olta orada kalmaz: başından ayrılınca çantaya geçer, başka yerde küpeşteye durunca ele gelir
  if (oltalik && (OY.dumen || yuksekte() || konum.kat || oltaUzak() > 3)) { oltalik = null; elOto = true; bildir('Oltan çantana geçti.', 1.6); }
  if (OY.o.hal !== 'hazir' || OY.dumen || OY.menuAcik || arayuzAcik() || (yuksekte() && !ustAvda()) || karada(konum.x, konum.z) || sandalye.tasiyor || kovam.elde) return;
  if (!elBos) return; // olta elindeyken yürürsün; çantaya koymak sana kalmış, koymazsan kamış bir yerlere takılır
  if (!elOto || durT < 0.4) return;
  const k = ustAvda() ? { yon: ustYan() } : kupesteYeri(konum, 0.95); if (sandalye.oturuyor || (k && -Math.sin(bakis.yaw) * k.yon > 0.35) || (masada() && masaUzak() < 1.35)) oltaKoy(false, false);
}
let merdivenUyari = -9;
// eğilme: 2 / kolda ◯ / telefonda Eğil. Alçak yerin altındayken doğrulunmaz; olta suya inince ve oturunca kendiliğinden doğrulur
const egil = { ac: false, b: 0, uyari: -9, gor: 0 };
const alcakta = () => alcak(konum.x, konum.z, konum.kat);
const egilTus = () => kol.bagli ? '◯ ile' : dokunda() ? 'Eğil düğmesiyle' : '2 ile';
function egilCevir() {
  if (sandalye.oturuyor) return sandalye.kalk(); if (kovam.elde) return void kovam.birak(); // geri tuşu önce elindekini bırakır
  if (OY.dumen || sandalye.oturuyor || sandalye.tasiyor || !['hazir', 'tuttun'].includes(OY.o.hal)) return bildir(sandalye.oturuyor ? 'Önce sandalyeden kalk.' : sandalye.tasiyor ? 'Önce sandalyeyi bırak.' : OY.dumen ? 'Önce dümeni bırak.' : 'Önce oltanı topla.', 2);
  if (egil.ac && alcakta()) return bildir('Burası alçak, biraz ilerleyince doğrulursun.', 2);
  egil.ac = !egil.ac; titret([0.12, 0.05, 0.05]);
}
function egilGuncelle(dt) {
  if (alcakta()) egil.ac = true;
  else if (egil.ac && (OY.dumen || sandalye.oturuyor || sandalye.tasiyor || !['hazir', 'tuttun'].includes(OY.o.hal))) egil.ac = false;
  merdiven.egik = egil.ac; egil.b += ((egil.ac ? 1 : 0) - egil.b) * Math.min(1, dt * 6.5);
  if (merdiven.alcak) { merdiven.alcak = false; egil.gor = OY.zaman; if (OY.zaman - egil.uyari > 5) { egil.uyari = OY.zaman; bildir(`Burası alçak: ${egilTus()} eğil.`, 2.5); } }
  document.body.classList.toggle('egik', egil.ac); document.body.classList.toggle('alcakyer', OY.zaman - egil.gor < 2.5 && egil.gor > 0);
}
const yuru = (sag, ileri, dt) => {
  if (otoYurur || OY.salon.aktif) return 0;
  const giden = Math.hypot(sag, ileri) > 0.5, hizli = giden && !egil.ac && (kosu || klavye.has('ShiftLeft') || klavye.has('ShiftRight')) && !sandalye.tasiyor && !kovam.elde && !sandalye.oturuyor && ['hazir', 'tuttun'].includes(OY.o.hal);
  if (giden) kosuT = hizli ? 0.25 : 0;
  merdiven.acik = ['hazir', 'tuttun'].includes(OY.o.hal) && !sandalye.tasiyor && !kovam.elde; merdiven.istek = false;
  const ustX = konum.x, ustZ = konum.z, ustOlta = ustte() && UST_AV.includes(OY.o.hal);
  const y = sandalye.yuru(sag, ileri, dt * (OY.temas?.hiz ?? 1) * (olta.carpan.takili && !elBos && !oltaGizli() ? 1 - 0.55 * Math.min(1, olta.carpan.egim / 0.2) : 1) * (hizli ? 1.95 : egil.ac ? 0.55 : kovam.elde ? 0.85 : 1) * giysiEtki().yuru * (merdivende(konum.x, konum.z, konum.kat) || iniste(konum.x, konum.z, konum.kat) ? 0.7 : 1));
  if (ustOlta && !ustKenar(konum.x, konum.z)) { konum.x = ustX; konum.z = ustZ; } // olta sudayken korkuluktan ayrılınmaz: misina güverteye düşer
  if (merdiven.istek && OY.zaman - merdivenUyari > 6) { merdivenUyari = OY.zaman; bildir(kovam.elde ? 'Buzlukla merdiven kullanılmaz, önce bırak.' : sandalye.tasiyor ? 'Sandalyeyle merdiven kullanılmaz, önce bırak.' : 'Önce oltanı topla.', 2.5); }
  return y;
};
const onceki = {};
let konusL1 = false;
let dugmeSay = null; // etkinlik.js: hangi düğme ne kadar kullanılıyor
const basildi = (ad, deger) => { const yeni = deger && !onceki[ad]; onceki[ad] = deger; if (yeni) dugmeSay?.('P:' + ad); return yeni; };
// kısa basış bırakınca, uzun basış yarım saniyede çalışır; uzun işi yoksa basınca hemen
const tutulan = {};
function tutBas(ad, basili, uzunVar, uzun) {
  const yeni = basildi(ad, basili);
  if (yeni) { if (!uzunVar) return true; tutulan[ad] = OY.zaman; return false; }
  if (tutulan[ad] == null) return false;
  if (!basili) { tutulan[ad] = null; return true; }
  if (OY.zaman - tutulan[ad] > 0.5) { tutulan[ad] = null; uzun(); }
  return false;
}
// dümende R1 basılıyken arkaya bakılır, bırakınca öne dönülür
let arkaT = 0, arkada = false;
function arkayaBak(b) {
  arkaT = b ? arkaT || OY.zaman : 0;
  const v = b && OY.zaman - arkaT > 0.3;
  if (v !== arkada) { arkada = v; bakis.yaw += v ? Math.PI : -Math.PI; }
}
// dokunmatik yüzey: mangalda ileri kaydır (çakmak taşı), kedinin yanında sağa sola sürt (sev)
let cak = null, surt = null;
function yuzeyOku(v) {
  if (v.dokX == null || v.dokY == null || OY.menuAcik || arayuzAcik()) { cak = surt = null; return; }
  if (OY.mangal.evre === 'soguk' && OY.mangalYakin()) {
    if (!cak || v.dokY > cak.y || OY.zaman - cak.t > 0.5) cak = { y: v.dokY, t: OY.zaman };
    else if (cak.y - v.dokY > 0.28) { cak = { y: v.dokY, t: OY.zaman }; if (OY.mangal.cakmak()) titret([0, 0.7, 0.03], [0, 0.35, 0.05, 0.05]); }
  } else cak = null;
  if (OY.o.hal === 'hazir' && OY.sefer.bagli && !OY.hal.acik && OY.hal.yakin() === 'kedi') {
    surt ??= { x: v.dokX, yon: 0, n: 0 };
    const d = v.dokX - surt.x;
    if (Math.abs(d) > 0.12) { if (surt.yon && Math.sign(d) !== surt.yon) { surt.n++; titret([0.12, 0, 0.18]); } surt.yon = Math.sign(d); surt.x = v.dokX; }
    if (surt.n >= 3) { surt.n = 0; dunya.kiyi?.pati.sev(); if (Math.random() < 0.7) S.miyavla(1); else S.havla(1); }
  } else surt = null;
}
const sapma = { gx: 0, gy: 0, gz: 0 };
// ince bakışın kendi sıfırı: kol gerçekten kıpırtısızken hemen, elde ağır ağır öğrenilir; yoksa yavaş bakış sıfır sanılıp yutulur
const ince = { gx: 0, gy: 0, ox: 0, oy: 0, oynama: 9, durgun: 0 };
function inceSifir(v, sure) {
  const h = Math.min(1, sure / 0.25); ince.ox += (v.gx - ince.ox) * h; ince.oy += (v.gy - ince.oy) * h;
  ince.oynama += (Math.abs(v.gx - ince.ox) + Math.abs(v.gy - ince.oy) - ince.oynama) * h;
  ince.durgun = ince.oynama < 0.5 && Math.hypot(ince.ox, ince.oy) < 6 ? ince.durgun + sure : 0;
  const k = ince.durgun > 0.6 ? sure / 0.5 : Math.hypot(v.gx - ince.gx, v.gy - ince.gy) < 3 ? sure / 40 : 0;
  ince.gx += (ince.ox - ince.gx) * k; ince.gy += (ince.oy - ince.gy) * k;
}
const bakis = { yaw: -Math.PI / 2, pitch: -0.17 };
const kovam = kovaKur({ konum, bakis, oda: () => OY.oda, bildir, S, titret: (...k) => titret(...k), musait: () => OY.o.hal === 'hazir' && !OY.dumen, eliBosalt: () => { if (!elBos) oltaKoy(true, false); if (!elBos) bildir('Önce oltanı topla.', 2); return elBos; } });
const sandalye = sandalyeKur({ uyuyan: () => dunya.insanlar?.kaptan?.koltuk ?? -1, kova: kovam, konum, bakis, oda: () => OY.oda, bildir, S, titret: (...k) => titret(...k), mesgul: () => OY.dumen || OY.menuAcik || OY.yemleme.acik || ['cekim', 'kaldir', 'guverte', 'tuttun'].includes(OY.o.hal) });
const olu = (x, e = 0.12) => (Math.abs(x) < e ? 0 : x - Math.sign(x) * e);

const UST_AV = ['suzul', 'ucus', 'bekle', 'vurdu', 'cekim'];
const ROD_HAL = ['ucus', 'bekle', 'vurdu', 'cekim', 'kaldir'];
// kol yok, telefon elde kamış: dönünce görüş döner; olta sudayken telefonun yatıklığı kamıştır, elde beklerken yukarı aşağı bakıştır
let telHal = '';
function telElde(g) {
  const t = telKol.oku(), suda = ROD_HAL.includes(OY.o.hal);
  if (telHal === 'hazir' && suda) telKol.atildi(); telHal = OY.o.hal; // atıştan sonraki ilk rahat tutuş kamışın düz halidir
  if (OY.menuAcik || arayuzAcik() || kamisKol.basili) return;
  const atis = OY.o.hal === 'hazir' && klavye.has('Enter');
  if (OY.dumen) { const y = Math.abs(t.yatis) < 8 ? 0 : sinirla((t.yatis - Math.sign(t.yatis) * 8) / 30, -1, 1); g.git = [y, 0]; }
  else if (!atis) bakis.yaw += t.donus * (ayar.telDon ?? 1.2);
  if (!suda) { if (!atis && !OY.dumen) bakis.pitch += t.dikey * (ayar.telDon ?? 1.2) * (ayar.bakTers ? -1 : 1); g.asagi = atis ? t.asagi : 0; return; }
  g.egim = sinirla(t.egim * ayar.hassas, -50, 65); g.yatis = Math.abs(t.yatis) < 6 ? 0 : sinirla(t.yatis * ayar.hassas, -45, 45); g.kamisYan = sinirla(g.yatis * 1.5, -70, 70); g.canli = true;
  g.yukari = t.yukari; g.asagi = t.asagi;
}
// sağ çubuğun yukarı itiliş hızı, derece/sn: yalnız ortanın üstündeki yol sayılır, geri gelen çubuk vuruş yapmaz
let cubukIz = [];
function cubukHizi(yukari) {
  const an = performance.now(), u = Math.max(0, yukari); while (cubukIz.length > 1 && an - cubukIz[0][0] > 90) cubukIz.shift(); cubukIz.push([an, u]);
  const [t0, u0] = cubukIz[0], fark = u - u0; return fark > 0.35 ? fark * 55 / Math.max(0.03, (an - t0) / 1000) : 0;
}
const hassasBakis = () => oltaGizli() && !OY.menuAcik && !arayuzAcik() && !OY.yemleme?.acik && !OY.yemleme?.nisan;
const r1Bos = () => !kol.yalin || OY.o.hal === 'hazir'; // hareket algılayıcısı yoksa R1 yalnız olta sudayken kamıştır
const duzEski = { r1: false, r2: false };
function duzBirak() { if (duzEski.r1) klavye.delete('ArrowUp'); if (duzEski.r2) { klavye.delete('Enter'); klavye.add('birak:Enter'); } duzEski.r1 = duzEski.r2 = false; }
// R1 klavyedeki ↑, R2 (olta eldeyken) Enter gibi çalışır; çekerken sağ çubuk kamışı da oynatır
function duzKol(g, v, bx, by) {
  const kapali = OY.menuAcik || arayuzAcik() || OY.dumen;
  if (!v.r1 || kapali || OY.o.hal === 'hazir') { if (duzEski.r1) klavye.delete('ArrowUp'); duzEski.r1 = false; } else if (!duzEski.r1 && g.r1) { duzEski.r1 = true; klavye.add('ArrowUp'); klavye.add('bas:ArrowUp'); }
  const at = v.r2 > 0.6 && OY.o.hal === 'hazir' && !kapali && !OY.yemleme.nisan && !(OY.mangal.yanik && OY.mangalYakin()); // yanan mangalın başında R2 yelpazedir, olta atmaz
  if (at && !duzEski.r2) { duzEski.r2 = true; klavye.add('Enter'); klavye.add('bas:Enter'); duzEnter = true; } else if (duzEski.r2 && (v.r2 < 0.35 || kapali || OY.o.hal !== 'hazir')) { duzEski.r2 = false; klavye.delete('Enter'); klavye.add('birak:Enter'); if (kapali) OY.o.dolum = 0; }
  g.yatis = g.kamisYan = 0; g.egim = 0; g.yukari = g.asagi = 0;
  const hiz = cubukHizi(-by), yer = ayar.sagCubuk ?? 'suda';
  if (kapali || yer === 'yok') return;
  if (['cekim', 'kaldir'].includes(OY.o.hal)) { g.kamisYan = bx * 60; g.yatis = bx * 38; g.egim = -by * 45; g.yukari = hiz; }
  else if (yer === 'suda' && ['bekle', 'vurdu'].includes(OY.o.hal)) { g.egim = -by * 45; g.yukari = hiz; }
}
let duzEnter = false, kepceAn = -9, dumenIste = false;
// baktığın şey: ✕, X ve telefonda dokunuş hep bunu kullanır; aynı anda yalnız biri seçilidir
const nesne = () => kaptanaBakar() ? 'kaptan' : arkadasaBakar() ? 'kisi' : OY.salon.yazi() ? 'salon' : oltalikta() && !OY.demirde() && elBos && OY.o.hal === 'hazir' ? 'olta' : OY.demirde() ? 'demir' : OY.sofrada() ? 'sofra' : balikMasasinda() ? 'kasa' : OY.kovada() ? 'buzluk' : cantada() ? 'canta' : !OY.seciciAcik && hamurda() ? 'hamur' : OY.o.hal === 'hazir' && kutuyaBakiyor() ? 'yem' : OY.mangalYakin() ? 'mangal' : OY.dolapYakin() ? 'dolap' : OY.tabelada() ? 'tabela' : OY.yayinYakin() ? 'yayin'
  : !balikta() && !karada(konum.x, konum.z) && kaptanYakin() ? 'kaptan' : dumeneBakar() ? 'dumen' : oturulur() ? 'sandalye' : '';
const dumeneBakar = () => OY.o.hal === 'hazir' && !OY.dumen && !OY.sefer.bagli && !OY.sefer.donuyor && !OY.sefer.yol && !OY.sefer.rota && !OY.sefer.gidecek && !OY.oda.surucu && OY.dumende() && bakis.pitch > -0.8 && Math.cos(bakis.yaw) > 0.7;
const oturulur = () => OY.o.hal === 'hazir' && !dokunda() && !(kol.bagli && (sade() || (masada() && !yemHazir()))) && ['otur', 'oturk'].includes(sandalye.gosterge);
// X'in onay olduğu yerler: iskele, yanaşma, denize açılma, güvertedeki balık, kepçe
const onayYeri = () => !OY.menuAcik && !arayuzAcik() && !arkadasaBakar() && ((OY.o.hal === 'hazir' && (OY.sefer.bagli && karada(konum.x, konum.z) || (OY.dumen && !!OY.sefer.yanasir) || (OY.sefer.bagli && !OY.sefer.kalkiyor && !OY.limanAv() && !nesne() && OY.acilir()))) || OY.o.hal === 'guverte' || (OY.o.hal === 'cekim' && !!OY.o.kepce));
function nesneKullan(g) {
  switch (nesne()) {
    case 'kisi': OY.birakFare(); S.secim(); OY.yemPay.ac('', arkadasaBakar().id); break;
    case 'salon': OY.salon.tus(); break;
    case 'olta': oltaKoy(false); break;
    case 'demir': g.demir = true; break;
    case 'sofra': OY.sofra.ye(OY.sofrada()); break;
    case 'kasa': OY.hal.ac('kasa'); break;
    case 'buzluk': OY.hal.buzluk(); break;
    case 'canta': cantaAc(); break;
    case 'hamur': hamurSik(); break;
    case 'yem': if (OY.seciciAcik) { OY.bakHedef = -0.17; yemTak(); } else yemKutuAc(); break;
    case 'mangal': mangalAc(); break;
    case 'dolap': dolapAc(); break;
    case 'tabela': sehirSec.ac(); break;
    case 'yayin': yayinAc(OY.yayinYakin()); break;
    case 'kaptan': kaptanlaKonus(); break;
    case 'dumen': dumenIste = true; break;
    case 'sandalye': sandalye.otur(); break;
    default: return false;
  }
  return true;
}
function girdiOku(dt) {
  const g = { r2: 0, l2: 0, yatis: 0, egim: 0, kamisYan: 0, dumen: false, git: [0, 0], yukari: 0, asagi: 0, onay: false, yemle: false, tel: 0, sifirla: false, menu: false, ust: 0, yan: 0 };
  kol.tara(); if (OY.acilis?.acik || document.hidden) return g; const v = kol.bagli ? kolCevir(kol.veri) : null; // perde inikken tuş işlemez
  let bx = 0, by = 0;
  if (!v) { OY.oda.konus.basTut('kol', false); if (duzEski.r1 || duzEski.r2) duzBirak(); } // kol koparsa konuşma tuşu takılı kalmaz
  if (v) {
    const oran = (k) => 1 - (1 - k) ** (dt * 60); // 60 adımdaki his, her adım hızında aynı
    if (Math.hypot(v.gx, v.gy, v.gz) < 6) { const k = oran(0.02); sapma.gx += (v.gx - sapma.gx) * k; sapma.gz += (v.gz - sapma.gz) * k; sapma.gy += (v.gy - sapma.gy) * k; }
    const gx = (v.gx - sapma.gx) * ayar.gxIsaret, gz = (v.gz - sapma.gz) * ayar.gzIsaret;
    const sure = sonOrnek ? Math.min((v.zaman - sonOrnek) / 1000, 0.05) : dt;
    sonOrnek = v.zaman; inceSifir(v, sure);
    // kolu sağa sola çevirince görüş döner; kamış kendi ekseninde dönmez
    const gy = v.gy - sapma.gy;
    if (OY.salon.jiro) { const o1 = (h) => (Math.abs(h) < 0.7 ? 0 : h) * sure * (Math.PI / 180) * (ayar.jiroGuc ?? 1); g.jx = o1(gy) * ayar.gyIsaret; g.jy = o1(gx) * ayar.yonEgim; } // oyun masasında elin nişandır
    else if (hassasBakis()) { // olta elde değilken kol ince bakıştır: döndüğün kadar döner, yukarı aşağı da bakar
      const o1 = (h) => h * sinirla((Math.abs(h) - 0.6) / 2.4, 0, 1) * sure * (Math.PI / 180) * (ayar.jiroGuc ?? 1); // elin titremesi görüşü oynatmaz
      bakis.yaw += o1(v.gy - ince.gy) * ayar.gyIsaret; bakis.pitch += o1((v.gx - ince.gx) * ayar.gxIsaret) * ayar.yonEgim * (ayar.bakTers ? -1 : 1); basYaw = kolYaw = 0;
    } else if (Math.abs(gy) > 8) { // jiroskop yalnız başı çevirir
      const yeni = sinirla(basYaw + (gy - Math.sign(gy) * 8) * sure * ayar.gyIsaret * (Math.PI / 180) * 1.8 * (ayar.jiroGuc ?? 1), -1.3, 1.3);
      bakis.yaw += yeni - basYaw; basYaw = yeni;
    }
    if (Math.abs(gy) > 1.5) kolYaw += gy * sure * ayar.gyIsaret; kolYaw = sinirla(kolYaw * (1 - sure / 25), -50, 50); // kolun ortadan sapması, derece: kamış o yana biraz daha döner, o açıdan görünür
    g.r1 = basildi('r1', v.r1);
    if (g.r1 && !OY.menuAcik && r1Bos()) { bakis.pitch = -0.17; bakis.yaw -= basYaw; basYaw = kolYaw = 0; }
    g.l1 = basildi('l1', v.l1);
    g.dumen = basildi('daire', v.daire); g.egil = g.dumen;
    const buyukluk = Math.hypot(v.ax, v.ay, v.az);
    const guven = buyukluk > 0.8 && buyukluk < 1.2 ? oran(0.04) : 0;
    egim = (egim + gx * sure) * (1 - guven) + olcEgim(v) * guven;
    yatis = (yatis - gz * sure) * (1 - guven) + olcYatis(v) * guven;
    // kareler arasında kaçan ani savurmalar da sayılsın
    const tepe = kol.tepeAl();
    const hizlar = [tepe.arti, tepe.eksi].map((h) => (h - sapma.gx) * ayar.gxIsaret * ayar.yonEgim);
    g.yukari = Math.max(0, ...hizlar);
    g.asagi = Math.max(0, ...hizlar.map((h) => -h));
    g.r2 = v.r2; g.l2 = v.l2; if (v.r2 > 0.25) r2An = OY.zaman;
    g.egim = (egim - ayar.sifirEgim) * ayar.yonEgim * ayar.hassas;
    g.yatis = (yatis - ayar.sifirYatis) * ayar.yonYatis * ayar.hassas;
    g.onay = basildi('carpi', v.carpi);
    g.yemle = basildi('kare', v.kare);
    g.menu = tutBas('ucgen', v.ucgen, !OY.menuAcik && !arayuzAcik() && OY.o.hal === 'hazir' && !OY.yemleme.acik && !OY.yemleme.nisan && !!sonTakim(), sonTakimKur);
    if (tutBas('options', v.options, !OY.menuAcik && !arayuzAcik(), () => tusCevir())) startBas();
    arkayaBak(!!v.r1 && !!OY.dumen && !OY.menuAcik && !arayuzAcik());
    yuzeyOku(v);
    // her tuş tek iş: konuşma L1 ve mikrofon tuşunda, ayrıntılar dokunmatik yüzeyde; ayarla ikisi yer değiştirir. Pencerede L1 sekme değiştirir
    const padKonus = !!(ayar.basKonus && ayar.konusTusu && !kol.duz), yuzeyYok = !!kol.duz && v.dokX == null, padBas = yuzeyYok ? tutBas('pad', v.pad, !OY.menuAcik && !arayuzAcik(), haritaAc) : basildi('pad', v.pad), mikBas = basildi('mik', v.mik), pencerede = OY.menuAcik || arayuzAcik();
    konusL1 = !!v.l1 && !padKonus && (konusL1 || (g.l1 && !pencerede));
    if (padBas && !padKonus && v.dokX != null && v.dokX < 0.45) haritaAc(); else if (padKonus ? g.l1 && !pencerede : padBas) ayrintiAc(); // yüzeyin solu harita, sağı ayrıntılar
    OY.oda.konus.basTut('kol', !!(ayar.basKonus && (v.mik || (padKonus ? v.pad : konusL1))));
    if (!ayar.basKonus && (mikBas || (g.l1 && !pencerede))) OY.oda.mikrofon();
    const iter = Math.hypot(olu(v.solX, 0.2), olu(v.solY, 0.2)); if (iter < 0.3) kosu = false;
    if (basildi('l3', v.l3) && !OY.menuAcik && !arayuzAcik() && !balikta()) { if (iter > 0.5 && !OY.dumen) kosu = !kosu; else if (!OY.oda.sohbet.balonAc()) sozAc(); } // yürürken bas: koş, dururken bas: gelen yazı ya da hazır söz
    if (!!v.create !== OY.createTut) OY.guncel.tut(OY.createTut = !!v.create);
    if (basildi('create', v.create) && !OY.bosluk.uyanik() && !OY.sahil?.evet() && !OY.saat?.evet() && !OY.sefer?.evet() && !OY.yemPay.evet() && !OY.sozOneri.onayla()) { if (OY.hal.acik) OY.hal.kapat(); else if (!OY.menuAcik && !arayuzAcik() && OY.o.hal !== 'tuttun') OY.hal.yerinde(); }
    g.ust = (basildi('yt', v.yukariTus) ? 1 : 0) - (basildi('at', v.asagiTus) ? 1 : 0);
    g.yan = (basildi('sg', v.sagTus) ? 1 : 0) - (basildi('sl', v.solTus) ? 1 : 0);
    if (v.r1 && (g.ust || g.yan) && r1Bos() && !OY.menuAcik && !arayuzAcik() && !OY.dumen && !balikta()) { elIsareti(g.ust > 0 ? 'selam' : g.ust < 0 ? 'kalp' : g.yan > 0 ? 'tamam' : 'gel'); g.ust = g.yan = 0; }
    g.kamisYan = sinirla(g.yatis * 1.6 - kolYaw * 0.45, -70, 70); g.canli = !kol.yalin;
    // sağ çubuk her zaman bakış (gövde de döner); kalama yön tuşlarında
    bx = olu(v.sagX); by = olu(v.sagY); g.sag = [bx, by]; if (arayuzAcik()) bx = by = 0; // pencere açıkken bakış durur, haritada imleci gezdirir
    g.git = [olu(v.solX, 0.2), olu(v.solY, 0.2)];
    if (kol.yalin) duzKol(g, v, bx, by); else if (duzEski.r1 || duzEski.r2) duzBirak();
    const kamista = kol.yalin && ayar.sagCubuk !== 'yok' && !OY.dumen; if (kamista && (ayar.sagCubuk ?? 'suda') === 'suda' && ['bekle', 'vurdu'].includes(OY.o.hal)) by = 0;
    if (kamista && ['cekim', 'kaldir'].includes(OY.o.hal)) { bx *= 0.5; by = 0; } // sağ çubuk kamışta: görüş ağır döner
    if (!OY.dumen && !OY.menuAcik && !arayuzAcik()) yuru(g.git[0], -g.git[1], dt);
    if (basildi('l2', v.l2 > 0.45) && !OY.dumen) g.tel = OY.o.acik && OY.o.hal !== 'hazir' ? -1 : 1;
  }
  if (!v && OY.salon.jiro && telKol.nisan) { const t = telKol.nisanOku(); g.jx = t.donus; g.jy = t.dikey; g.yukari = t.savur; g.canli = true; }
  else if (!v && telKol.elde) telElde(g);
  const bas = (k) => klavye.has('bas:' + k);
  const yon = (klavye.has('ArrowRight') ? 1 : 0) - (klavye.has('ArrowLeft') ? 1 : 0);
  if (OY.bakHedef != null) { bakis.pitch += (OY.bakHedef - bakis.pitch) * Math.min(1, dt * 6); if (Math.abs(OY.bakHedef - bakis.pitch) < 0.01 || by) OY.bakHedef = null; }
  if (klavye.has('Space')) g.r2 = (secim.takim === 'atcek' || secim.takim === 'spin') && OY.o.hal === 'bekle' ? 0.6 : 1; // sahte yemde klavye sabit hızda sarar
  if (yon) { g.yatis = yon * 35; g.kamisYan = yon * 45; }
  if (bas('KeyT')) g.dumen = true;
  if (bas('Digit2')) g.egil = 2;
  if (bas('ArrowUp')) g.yukari = 500;
  if (klavye.has('ArrowUp')) g.egim = 40;
  if (bas('Enter') && !duzEnter) g.onay = true; duzEnter = false;
  if (klavye.has('ArrowDown') && !OY.menuAcik) g.egim = -40;
  if (yon || klavye.has('ArrowUp') || klavye.has('ArrowDown')) g.canli = false; // tuşla kaldırışta kamış kendi hızında kalkar
  kamisKolOku(g, ayar.cekEsik * 0.7); if (kamisKol.basili) g.canli = true;
  if (sarKol.hizli) { if (OY.o.hal !== 'bekle') g.r2 = 1; } else if (klavye.has('Space') && dokunda() && ['vurdu', 'cekim'].includes(OY.o.hal)) g.r2 = 0.75; // telefonda SAR ölçülü, HIZLI SAR tam güç: hızlı sarış misinayı daha çok gerer
  if (bas('KeyB') && !OY.dumen) g.tel = OY.o.acik && OY.o.hal !== 'hazir' ? -1 : 1;
  klipsTut(g.tel, !OY.dumen && !OY.menuAcik && !arayuzAcik() && ((v?.l2 ?? 0) > 0.45 || klavye.has('KeyB')), dt);
  { const b = !!v?.r3 || klavye.has('KeyG'); if (!b) OY.yardim.yut = false; else if (!OY.yardim.eski && OY.dolas.kim) OY.yardim.yut = true; else if (!OY.yardim.eski && OY.yardim.kim) { OY.yardim.tut(); OY.yardim.yut = true; } OY.yardim.eski = b; OY.dolas.tut = b && OY.yardim.yut && !!OY.dolas.kim;
    if (!OY.menuAcik && !arayuzAcik() || sandalye.tasiyor) sandalye.guncelle(dt, b && !OY.yardim.yut); }
  if (bas('KeyF')) g.yemle = true;
  g.yemleTut = !!v?.kare || klavye.has('KeyF');
  if (bas('KeyN')) g.demir = true;
  if (bas('Digit1') && !OY.diyalog.acik) ayrintiAc();
  if (bas('KeyP')) haritaAc();
  if (bas('KeyX')) { if (arkadasaBakar() && !kaptanaBakar() && !OY.menuAcik && !arayuzAcik()) nesneKullan(g); else if (OY.salon.tus()); else if (onayYeri()) g.onay = true; else if (!nesneKullan(g)) kaptanlaKonus(); }
  if (bas('Escape') && !OY.menuAcik && !arayuzAcik() && !OY.yemleme?.acik && !OY.yemleme?.nisan && !OY.salon.aktif && performance.now() - geriAn.t > 400) { if (OY.dumen) g.dumen = true; else if (sandalye.oturuyor || kovam.elde || egil.ac) egilCevir(); }
  if (g.yemle && OY.o.hal === 'cekim') { g.yemle = false; if (OY.o.kepce) g.onay = true; else if (OY.zaman - kepceAn > 4) { kepceAn = OY.zaman; sozSoyle('kepce'); } } // balık çekerken kova tuşu: kepçe
  if (bas('Digit0')) yayinAc(OY.yayinYakin());
  if (bas('KeyU') && !OY.sozOneri.onayla()) sozAc();
  if (bas('Tab')) g.menu = true;
  if (OY.menuAcik || OY.yemleme?.acik) {
    g.ust += (bas('ArrowUp') ? 1 : 0) - (bas('ArrowDown') ? 1 : 0);
    g.yan += (bas('ArrowRight') ? 1 : 0) - (bas('ArrowLeft') ? 1 : 0);
  }
  const wasd = [(klavye.has('KeyD') ? 1 : 0) - (klavye.has('KeyA') ? 1 : 0), (klavye.has('KeyS') ? 1 : 0) - (klavye.has('KeyW') ? 1 : 0)];
  if (OY.dumen) { if (wasd[0] || wasd[1]) g.git = !v && telKol.elde ? [wasd[0] || g.git[0], wasd[1]] : wasd; }
  else if (!OY.menuAcik) yuru(wasd[0], -wasd[1], dt);
  const cubukHiz = ayar.bakHiz ?? 1, fareHiz = 0.003 * (ayar.fareHiz ?? 1), ters = ayar.bakTers ? -1 : 1;
  bakis.yaw -= bx * dt * 1.9 * cubukHiz + fareX * fareHiz;
  bakis.pitch = sinirla(bakis.pitch - (by * dt * 1.2 * cubukHiz + fareY * fareHiz) * ters, -0.9, 0.5);
  fareX = fareY = 0;
  g.yanTut = (v?.sagTus || klavye.has('ArrowRight') ? 1 : 0) - (v?.solTus || klavye.has('ArrowLeft') ? 1 : 0);
  const elde = v?.r1 && r1Bos() && !balikta(); // R1 + yön tuşu el işaretidir, olta oynamaz
  g.kaldir = (v?.yukariTus && !elde || klavye.has('KeyR') ? 1 : 0) - (v?.asagiTus && !elde || klavye.has('KeyV') ? 1 : 0);
  if (!OY.menuAcik) g.ust += (bas('KeyR') ? 1 : 0) - (bas('KeyV') ? 1 : 0);
  g.kalama = OY.menuAcik ? 0 : g.yan + (bas('KeyE') ? 1 : 0) - (bas('KeyQ') ? 1 : 0);
  g.kalTut = OY.menuAcik || elde ? 0 : (v?.sagTus || klavye.has('KeyE') ? 1 : 0) - (v?.solTus || klavye.has('KeyQ') ? 1 : 0);
  return g;
}

return {
  elVer, konum, bakis, klavye, oltaGizli, dokunda, kovam, ayrintiAc, tus, sandalye, egilCevir, egilGuncelle, elBak, oltaKoy, nesneKullan, nesne,
  vurdumu, koltukYazi, gerilimUyari, oltalikta, denizAn, egil, tusCevir, girdiOku, UST_AV, eldeAdim, tuslarGoster, anaMenu, araDizin,
  get elBos() { return elBos; }, set elBos(v) { elBos = v; }, get kalamaAn() { return kalamaAn; }, set kalamaAn(v) { kalamaAn = v; },
  get demirli() { return demirli; }, set demirli(v) { demirli = v; }, get dumenIste() { return dumenIste; }, set dumenIste(v) { dumenIste = v; },
  get basYaw() { return basYaw; }, set basYaw(v) { basYaw = v; }, get durT() { return durT; }, get elAn() { return elAn; },
  get r2An() { return r2An; }, get pilDedi() { return pilDedi; }, set pilDedi(v) { pilDedi = v; }, get gerDurum() { return gerDurum; },
  get oltalik() { return oltalik; }, get hamAcik() { return hamAcik; }, get egim() { return egim; }, get yatis() { return yatis; },
  get kosu() { return kosu; }, set kosu(v) { kosu = v; }, get dugmeSay() { return dugmeSay; }, set dugmeSay(v) { dugmeSay = v; },
  get tusAcik() { return tusAcik; }, get elde() { return elde; }, get tutucudan() { return tutucudan; },
  get otoYurur() { return otoYurur; }, set otoYurur(v) { otoYurur = v; }, get kosuT() { return kosuT; }, set kosuT(v) { kosuT = v; },
};
}
