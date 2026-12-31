// Ekran: avda görünen yazılar, göstergeler ve düğmeler
import * as THREE from 'three';
import { tahtaKur } from './tahta.js';
import * as S from './ses.js';
import { ENAZ_CM, para, tamAd, kucuk, halAlmaz, tavaKg, tl, alisKilo, deger } from './para.js';
import { pencereAcik } from './pencere.js';
import { arayuzAcik } from './kolarayuz.js';
import { kol } from './dualsense.js';
import { tusCiz, tusla } from './tus.js';
import { karada, kiyiya } from './tekne.js';
import { simge } from './simge.js';
import { sureYaz } from './yolculuk.js';
import { capa as zincir } from './capa.js';
import { mescitte, kibleYonu } from './mescit.js';
import { sehirAdi } from './sehirsec.js';
import { kamisOk } from './ekran.js';
import { skorCiz } from './skor.js';
import { TURLER, YEM_BOY } from './turler.js';
import { tazeAd } from './ilerleme.js';
import { kesir } from './denizhava.js';
import { IGNE_YERI } from './inis.js';

// OY: oyun.js'in verdikleri. OY.ad diye okunanlar oyun sırasında değişir, başta kopyalanmaz
export function hudKur(OY) {
const {
  telefonca, $, V, sahne, o, kamera, yuksekte, sandalye, nesne, koltukYazi, dokunda, ustte, yemHazir, dikeyAt, konum, ustAvda, secim, balik, masada,
  dipDerin, yem, klipste, gercek, dipli, turSay, klipsM, metreYaz, yumusakOlur, misina, kostek, gerilimUyari, AD, NE, sade, kaptanaBakar,
  arkadasaBakar, esnaf, oltalikta, demirde, balikMasasinda, cantada, yayli, hamur, yuzde, bakis, kaptanYakin, dumende, konsolda, basHarf, nokta,
  kursunlu, idealKursun, yemDizi, yemAdi, mera, sahte, igneK, kanca, igneAd, igneTaze, halBar, suYemi, denizAn, klavye, sinirla,
} = OY;
// ---------- ekran ----------
const yazdir = (id, ham) => { const m = telefonca(ham); if ($(id).textContent !== m) $(id).textContent = m; };
const izdusum = V(), hazirHtml = {};
// elde tutulan balığı taşıyan kısa ip
const asiIp = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 3, 5).translate(0, 1.5, 0), new THREE.MeshBasicMaterial({ color: 0xe6f2f4 })); asiIp.visible = false; sahne.add(asiIp);
// "Metrede ölç" denince balık herkesle aynı 150 cm'lik metreye yatar; tahta kartın boş bıraktığı yeri doldurur
const tahta = tahtaKur(sahne);
let tahtaAlan = null, tahtaOlc = 0, olculuyor = false; // olculuyor: balık metrede; değilse misinaya asılı, elde sergilenir
const olcDegis = () => { olculuyor = !olculuyor; S.secim(); };
$('kartOlc').onclick = () => { $('kartOlc').blur(); olcDegis(); };
function tahtaKoy() {
  const b = o.balik; if (o.hal !== 'tuttun') olculuyor = false;
  asiIp.visible = o.hal === 'tuttun' && !!b?.model && !olculuyor;
  if (o.hal !== 'tuttun' || !b?.model || $('kart').hidden || !olculuyor) { tahta.kaldir(); tahtaAlan = null; return; }
  if (!tahtaAlan || OY.zaman > tahtaOlc) { tahtaOlc = OY.zaman + 0.4; const k = $('kart').getBoundingClientRect(), dik = innerWidth < innerHeight; tahtaAlan = dik ? [0.02, 0.98, 1 - Math.max(0.12, k.top / innerHeight)] : [0.02, k.left / innerWidth - 0.015, 0]; }
  tahta.koy(b, kamera, tahtaAlan, ENAZ_CM[b.id] ?? 0, OY.zaman);
}
const yazHtml = (id, h) => { if (hazirHtml[id] !== h) $(id).innerHTML = hazirHtml[id] = h; };
const acikMi = (id) => { const n = $(id); return !!n && !n.hidden; };
let hudSn = 0, hudNo = 0, hudHal = '', telTus = null, nesneTus = null;
function hud(dt) {
  OY.ogretici.guncelle(dt);
  // tam ekran bir pencere açıksa göstergeler ve telefon düğmeleri çekilir
  document.body.classList.toggle('perde', OY.menuAcik || o.hal === 'tuttun' || pencereAcik());
  const evre = OY.dumen ? 'dumen' : OY.yemleme.nisan ? 'nisan' : OY.seciciAcik ? 'yem' : o.hal;
  if (document.body.dataset.hal !== evre) document.body.dataset.hal = evre;
  document.body.classList.toggle('baskat', !OY.dumen && yuksekte()); // başka kattayken yemleme ve dümen düğmesi gizlenir
  OY.yardim.bak(); OY.dolas.bak(dt); const kg = OY.menuAcik || arayuzAcik() ? '' : OY.dolas.kim ? 'coz' + OY.dolas.dost : OY.yardim.kim ? 'yardim' : sandalye.gosterge, kx = (kg === 'otur' || kg === 'oturk') && nesne() === 'sandalye' ? (kol.bagli ? '✕' : 'X') : '';
  if (koltukYazi.dataset.d !== kg + kol.bagli + kx) { koltukYazi.dataset.d = kg + kol.bagli + kx; document.body.dataset.koltuk = kg; const t = kol.bagli ? 'R3' : 'G'; koltukYazi.hidden = !kg || dokunda(); const kd = document.querySelector('#dokun .koltuk'); if (kd) kd.lastChild.textContent = { kalk: 'Kalk', kova: 'Buzluğu al', kovab: 'Bırak', yardim: 'Kepçe tut', coz0: 'Tut, çöz', coz1: 'Tut, çöz' }[kg] ?? 'Otur'; koltukYazi.innerHTML = { otur: `${tusCiz(kx || t)} otur <i>${kx ? tusCiz(t) + ' ' : ''}basılı tut: çek</i>`, kalk: `${tusCiz(kol.bagli ? '◯' : t)} kalk`, tut: 'Yürü, sandalye gelsin <i>bırakınca kalır</i>', oturk: `${tusCiz(kx || t)} otur <i>${kx ? tusCiz(t) + ' ' : ''}basılı tut: buzluğu al</i>`, kova: `${tusCiz(t)} buzluğu al`, kovab: `${tusCiz(t)} buzluğu bırak`, coz0: `${tusCiz(t)} basılı tut, birlikte çözün`, coz1: `${tusCiz(t)} basılı tut <i>arkadaşın tutuyor</i>`, yardim: `${tusCiz(t)} kepçeyi tut <i>${OY.yardim.ad.replace(/[<>&]/g, '')}</i>` }[kg] ?? ''; }
  const atTus = document.querySelector('#dokun .at');
  if (atTus) {
    let yazi = o.hal === 'kaldir' && o.yol === 'el' ? 'TEKNEYE AL' : o.hal === 'cekim' && o.kepce && o.dinc <= 0.4 ? (ustte() ? 'KALDIR' : 'KEPÇE') : o.hal === 'guverte' ? 'TUT' : OY.seciciAcik || (o.hal === 'hazir' && !yemHazir()) ? 'YEM TAK' : dikeyAt() ? 'BIRAK' : 'AT';
    const iskelede = o.hal === 'hazir' && !OY.dumen && OY.sefer.bagli && !OY.limanAv(), hy = OY.hal.yakin(); if (iskelede && !OY.seciciAcik) yazi = OY.atmde() ? 'BANKA' : hy === 'sat' ? 'SAT' : hy === 'magaza' ? 'DÜKKÂN' : hy === 'market' ? 'MARKET' : hy === 'kedi' ? 'BESLE' : karada(konum.x, konum.z) || yuksekte() || !OY.acilir() ? '' : 'AÇIL'; else if (o.hal === 'hazir' && !OY.dumen && yuksekte() && !(ustAvda() && yemHazir())) yazi = ''; else if (OY.dumen && OY.sefer.yanasir) yazi = 'YANAŞ';
    if (o.hal === 'hazir' && OY.elBos && !OY.seciciAcik && (yazi === 'AT' || yazi === 'BIRAK' || (yazi === 'YEM TAK' && !sade()))) yazi = 'OLTAYI AL'; // elin boşken bu düğme oltayı alır: yazısı da onu söyler
    document.body.classList.toggle('buyukAl', yazi === 'OLTAYI AL');
    if (atTus.lastChild.textContent !== yazi) { atTus.lastChild.textContent = yazi; const s = atTus.querySelector('.sim'); if (s) s.outerHTML = simge(OY.AT_SIMGE[yazi] ?? 'igne'); }
    atTus.classList.toggle('parla', yazi === 'KEPÇE' || yazi === 'KALDIR' || yazi === 'TEKNEYE AL');
    atTus.classList.toggle('yok', o.hal === 'cekim' ? yazi !== 'KEPÇE' && yazi !== 'KALDIR' : o.hal === 'kaldir' ? yazi !== 'TEKNEYE AL' : !yazi || !['hazir', 'guverte'].includes(o.hal) || (OY.dumen && yazi !== 'YANAŞ'));
  }
  if (telTus ??= document.querySelector('#dokun .tel')) {
    const ac = !!o.acik && o.hal !== 'hazir', y = ac ? 'Teli kapat' : 'Teli aç';
    if (telTus.lastChild.textContent !== y) { telTus.lastChild.textContent = y; telTus.classList.toggle('acik', ac); telTus.setAttribute('aria-pressed', ac); }
    telTus.classList.toggle('parla', ac && o.hal === 'bekle' && !!o.dipte && dipli());
    telTus.classList.toggle('yok', o.hal === 'hazir' && atTus?.lastChild.textContent !== 'AT');
  }
  const kl = !kol.bagli;
  let baslik = '', alt = '', dipHali = '';
  if (o.hal === 'hazir') {
    baslik = OY.seciciAcik ? 'Yem seç' : yemHazir() ? 'Oltayı at' : 'Yem tak';
    alt = kl ? 'Sol tık: basılı tut, bırak · V: Oltayı bırak'
      : 'R2: tut, savur · L2: dibe bırak · ↓: Oltayı bırak';
    if (dikeyAt()) { baslik = secim.takim === 'capari' ? 'Çapariyi bırak' : 'Yemi dibe bırak'; alt = kl ? 'B: küpeşteden bırak' : 'L2: küpeşteden bırak'; }
    if (OY.dumen) { baslik = `${Math.round(Math.abs(OY.gemiHiz) * 1.944)} knot`; alt = kl ? 'T: bırak' : '◯: bırak'; }
    if (balik.kaynama) alt += ' · Martıların altında balık kaynıyor!';
    if (OY.seciciAcik) alt = '';
    else if (!yemHazir() && !OY.dumen) { baslik = 'Yem tak'; alt = !masada() ? 'Orta masadaki yem kutuna git' : kl ? 'Enter: yem kutusu' : '✕: yem kutusu'; }
  } else if (o.hal === 'bekle') {
      const L2 = kl ? 'B' : 'L2', vurunca = kl ? 'Balık vurunca ↑: Kamışı kaldır' : 'Balık vurunca kolu yukarı kaldır';
      const dipG = o.dipte || (o.t - (o.dipT ?? -9) < 2 && o.derin > dipDerin(yem.x, yem.z) - 1.2); // dalga kaldırdıkça yazı gidip gelmez
      const dipIpucu = o.acik ? `${L2}: Misinayı ${dipG ? 'tut' : 'durdur'}` : dipG || klipste() ? vurunca : `${L2}: Misinayı dibe sal`; // o an ne yapılacaksa yalnız o yazar
      const ipucu = {
        samandira: vurunca,
        daldirma: `${L2}: Misinayı ${o.acik ? 'durdur' : 'sal'} · ${kl ? 'R/V' : '↑↓'}: Derinlik`,
        spin: kl ? 'Boşluk: Aynı hızda sar' : 'R2: Yarım bas, aynı hızda sar',
        capari: kl ? '↑↓: Kamışı kaldır, indir' : 'Kolu kaldırıp indir, yem oynasın',
        atcek: (kl ? '↑: Yemi zıplat' : 'Kolu kaldır, yemi zıplat') + (o.ipSon && !o.dipte ? ` · ${L2}: Daha derine sal` : ''),
      };
      alt = o.takili ? 'Kamışı sertçe silkele' : ipucu[secim.takim] ?? dipIpucu;
      const dd = dipDerin(yem.x, yem.z); dipHali = o.takili ? 'takili' : dipG ? 'dipte' : o.acik ? 'iniyor' : 'askida';
      baslik = `${o.derin.toFixed(0)} / ${dd.toFixed(0)} m` + (gercek() && !o.takili && !dipG && !o.acik && dipli() && turSay(dd - o.derin) > 0 ? ` · Dipten ${turSay(dd - o.derin)} tur yukarıda` : '') + (o.takili ? ' · TAKILDI' : dipG ? ' · Dipte' : o.acik ? ' · İniyor' : '') + (klipsM() && (o.acik || klipste()) ? ` · Klips ${metreYaz(klipsM())}` : '');
  } else if (o.hal === 'vurdu') { baslik = 'TASMALA!'; alt = kl ? '↑ tuşu' : yumusakOlur() ? 'Kolu yukarı kaldır' : 'R2’yi sıkıp kolu sertçe kaldır'; }
  else if (o.hal === 'cekim') {
    if (o.kepceT != null) { baslik = 'Yüzeyde tut…'; alt = 'Misinayı gergin tut, kepçe altından giriyor'; }
    else if (o.kepce && o.dinc <= 0.4) {
      baslik = ustte() ? 'Balık aşağıda: kepçe buradan yetişmez' : 'Balık yanında: kepçe mi, kaldırmak mı?';
      const agir = o.balik.kilo > Math.min(misina().kg, kostek().kg) * 0.25, zayif = o.yer === 'dudak';
      alt = ustte() ? (dokunda() ? 'KALDIR: kamışla al' : `${kl ? 'Enter' : '✕'}: kamışla kaldır`) + (OY.oda.acik && OY.oda.kisiler.length > 1 ? ' · aşağıdaki kepçe uzatabilir' : '') : dokunda() ? 'KEPÇE: kepçeyle al · kamışı kaldır: elle al' : `${kl ? 'Sol tık / Enter' : '✕'}: KEPÇE · ${kl ? 'Sağ tık / ↑' : o.kaldirHazir ? 'kamışı yukarı çek' : 'kamışı indir, sonra yukarı çek'}: KALDIR${agir ? '' : ' · SAR: sudan çıkar'}`;
      if ((agir || zayif) && !ustte()) alt += agir ? ' · ağır balık, kepçe güvenli' : ' · iğne dudakta, kepçe güvenli';
    }
    else {
      const kalk = ['kos', 'salla', 'dal', 'kaya', 'kafes'].includes(o.faz) && !(o.egimY > 15), gd = gerilimUyari(dt);
      baslik = gd > 0 ? 'Kopacak!' : gd < 0 ? 'Gevşek, sar!' : o.faz === 'zipla' ? 'Kamışı indir' : kalk ? 'Kamışı kaldır' : AD[o.faz];
      alt = gd > 0 ? 'Kamışı indir, kalama ver' : gd < 0 ? '' : NE[o.faz];
    }
  }
  if (o.hal === 'kaldir') { baslik = o.yol === 'kepce' ? (o.yardim ? 'Arkadaşın kepçeyle alıyor…' : 'Kepçeyle alıyorsun…') : o.yol === 'ust' ? 'Yukarı alıyorsun…' : o.iceride ? 'Güvertenin üstünde' : 'Havada!'; alt = o.yol !== 'el' ? '' : o.iceride ? 'Kamışı indir, balığı yere koy' : 'SAR: ipi kısalt · kamışı kaldır · güverteye dön'; }
  if (o.hal === 'guverte') { baslik = 'Güvertede!'; alt = `${kl ? 'X' : '✕'}: balığı tut`; }
  if (OY.dolas.kim && OY.oltamSuda()) { baslik = 'Oltalar dolaştı'; alt = `${OY.dolas.ad} ile birlikte çözün ya da oltanı topla`; }
  document.body.classList.toggle('sade', sade()); document.body.classList.toggle('kiyi', OY.sefer.bagli && karada(konum.x, konum.z)); // iskelede av göstergeleri gizli
  if (dokunda()) { // telefonda kısa ipucu: düğmenin adı zaten düğmede yazıyor
    if (OY.dumen) alt = 'Çubukla sür';
    else if (OY.seciciAcik) alt = '';
    else if (o.hal === 'hazir') alt = !yemHazir() ? (masada() ? '' : 'Orta masadaki yem kutuna yürü') : dikeyAt() ? (sade() ? '' : 'Tel aç: dibe bırak') : 'Basılı tut, güç dolunca bırak';
    else if (o.hal === 'bekle') alt = OY.dolas.kim ? 'Birlikte çözün ya da topla' : o.takili ? 'Kamışı yukarı çekip silkele' : dipli() && o.acik ? (dipHali === 'dipte' ? 'Kurşun dipte: teli kapat' : 'Kurşun iniyor, dibe değince teli kapat') : 'Balık vurunca kamışı hızla yukarı çek';
    else if (o.hal === 'vurdu') alt = 'Kamışı hızla yukarı çek!';
    else if (o.hal === 'guverte') alt = '';
    else if (o.hal === 'cekim' && o.kepceT == null) { if (o.kepce && o.dinc <= 0.4) { baslik = 'Balık yanında'; alt = ustte() ? 'KALDIR: kamışla al' : 'KEPÇE ya da kamışı kaldır'; } else if (sade() && !OY.gerDurum) alt = 'Kamışı kaldır, indirirken SAR'; }
    else if (o.hal === 'kaldir' && o.yol === 'el' && !o.iceride) alt = 'SAR ile kısalt, TEKNEYE AL’a bas';
  }
  if (o.hal === 'hazir' && !OY.dumen && ((yuksekte() && !(ustAvda() && yemHazir()) && !(OY.elBos && ustte())) || OY.oltalik)) baslik = alt = '';
  else if (o.hal === 'hazir' && OY.elBos && !OY.dumen && !OY.seciciAcik) { baslik = 'Elin boş'; alt = dokunda() ? 'Oltayı al düğmesine bas' : (kl ? 'R' : '↑') + ': Oltayı al'; }
  if (o.hal === 'hazir' && !OY.seciciAcik && !OY.yemleme.nisan) { // iskele ve yol
    const x = dokunda() ? '' : kl ? 'X: ' : '✕: ', kr = OY.sefer.bagli && karada(konum.x, konum.z), y = OY.hal.yakin();
    const kaptanYaz = (x) => { baslik = OY.kaptanUyuyor() ? 'Osman Kaptan uyuyor' : 'Osman Kaptan'; alt = x ? (kl ? 'X: ' : '✕: ') + (OY.temas.bekler('kaptan') ? 'Cevap ver' : OY.kaptanUyuyor() ? 'Uyandır' : 'Konuş, yaz') : 'Dokun, ' + (OY.temas.bekler('kaptan') ? 'cevap ver' : OY.kaptanUyuyor() ? 'uyandır' : 'konuş'); };
    if (kaptanaBakar()) kaptanYaz(x);
    else if (arkadasaBakar()) { baslik = arkadasaBakar().ad; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'selamlaş, paylaş'; }
    else if (OY.dumen) { if (OY.sefer.yanasir) { baslik = 'İskeleye geldik'; alt = x + 'yanaş'; } else if (OY.sefer.bagli) alt = OY.sefer.kalkiyor ? 'Kalkıyoruz' : 'Gaz ver: kalk'; else if (OY.sefer.yol) alt = `${OY.sefer.yol.ad} yolu, oku izle · ${sureYaz(OY.sefer.yol.kalan / 9 + 5)}`; }
    else if (kr && OY.atmde()) { baslik = 'Bankamatik'; alt = x + 'para yatır, çek'; }
    else if (kr) { baslik = y === 'sat' ? 'Balık sat' : y === 'magaza' ? 'Yem ve av dükkânı' : y === 'market' ? 'Çarşı Market' : y === 'kedi' ? 'Kedi ve köpek' : esnaf.yakin(...kiyiya(konum.x, konum.z)) ? esnaf.kisi(esnaf.yakin(...kiyiya(konum.x, konum.z))).ad : 'İskele'; alt = y === 'kedi' ? x + (para.liste.length ? 'balık ver' : 'sev') : y === 'sat' || y === 'magaza' || y === 'market' ? x + 'aç' : esnaf.yakin(...kiyiya(konum.x, konum.z)) ? (x || 'Dokun, ') + 'konuş' : para.liste.length ? 'Tezgâha git, sat' : 'Tekneye bin'; }
    else if (oltalikta() && !demirde()) { baslik = 'Oltan burada'; alt = dokunda() ? 'Dokun, al' : (kl ? 'X' : '✕') + ': al'; }
    else if (demirde()) { baslik = zincir.h > 0 ? 'Demir iniyor' : zincir.h < 0 ? 'Demir çekiliyor' : OY.demirli ? 'Demir dipte' : 'Demir yukarıda'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (OY.demirli ? 'çek' : 'bırak'); }
    else if (!OY.sefer.kalkiyor && OY.sofrada()) { const y = OY.sofra.yazi(OY.sofrada()); baslik = y[0]; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1]; }
    else if (!OY.sefer.kalkiyor && balikMasasinda()) { baslik = 'Balık masası'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (para.liste.length ? `${para.liste.length} balığın` : 'balıklarına bak'); }
    else if (!OY.sefer.kalkiyor && OY.kovada()) { baslik = para.buz > 0 ? 'Buzluk: buzlu' : para.su > 0 ? 'Buzluk: sulu' : 'Buzluk: kuru'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (para.buz <= 0 && para.torba ? 'buz koy' : para.buz <= 0 && para.su <= 0 ? 'su ya da buz koy' : 'aç'); }
    else if (!OY.sefer.kalkiyor && cantada()) { baslik = 'Malzeme çantan'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'takımını değiştir'; }
    else if (!OY.sefer.kalkiyor && nesne() === 'hamur') { baslik = 'Hamur kovası'; alt = !yayli() ? 'Yaylı kurşun içindir' : (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (hamur.d > 0.9 ? 'çeşidi değiştir (' + hamur.ad.toLocaleLowerCase('tr') + ')' : `yaya sık (${yuzde(hamur.d)} dolu)`); }
    else if (!OY.sefer.kalkiyor && nesne() === 'yem') { baslik = 'Yem kutun'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'aç'; }
    else if (OY.salon.yazi()) { const y = OY.salon.yazi(); baslik = y[0]; alt = y[1] && (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1]; }
    else if (mescitte(konum)) { baslik = 'Mescit'; alt = 'Kıble ' + kibleYonu(balik.tekne.h, bakis.yaw); }
    else if (!OY.sefer.kalkiyor && OY.mangalYakin()) { const y = OY.mangal.yazi(); baslik = y[0]; alt = [y[1] && (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1], y[2] && !dokunda() && `${kl ? 'Boşluk: ' : 'R2: '}${y[2]}`].filter(Boolean).join(' · ') || 'Bekle'; if (kol.bagli && kol.veri?.dokY !== undefined && OY.mangal.evre === 'soguk') alt += ' · Yüzeyde ileri kaydır: çakmak'; }
    else if (!OY.sefer.kalkiyor && OY.dolapYakin()) { baslik = 'Buzdolabı'; alt = x ? (kl ? 'X: aç' : '✕: aç') : 'Dokun, aç'; }
    else if (!OY.sefer.kalkiyor && OY.tabelada()) { baslik = 'Namaz vakitleri: ' + sehirAdi(); alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'şehri değiştir'; }
    else if (!OY.sefer.kalkiyor && OY.yayinYakin()) { const r = OY.yayinYakin() === 'r'; baslik = r ? 'Radyo' : 'Televizyon'; const ne = r ? 'radyo kanalı seç' : 'kumandayı al'; alt = x ? (kl ? 'X: ' : '✕: ') + ne : 'Dokun, ' + ne; }
    else if (OY.sefer.bagli && !OY.limanAv()) { baslik = OY.sefer.kalkiyor ? 'Kalkıyoruz' : 'Tekne bağlı'; alt = OY.sefer.kalkiyor ? '' : OY.acilir() ? x + 'denize açıl' : 'Küpeştede açık suya dön: olta at · Dümene geç: denize açıl'; }
    else if (OY.sefer.donuyor) { baslik = 'İskeleye dönüyoruz'; alt = Math.round(OY.sefer.uzak) + ' m'; }
    else if (OY.sefer.yol && !OY.dumen) { const y = OY.sefer.yol; baslik = y.ad + ' yolunda'; alt = sureYaz(y.kalan / Math.max(6, OY.gemiHiz) + 5); }
    else if (OY.sefer.rota) { const h = OY.sefer.hedef ?? [0, 0]; baslik = OY.sefer.hedef ? 'Kaptan götürüyor' : 'Meraya gidiyoruz'; alt = Math.round(Math.hypot(balik.tekne.x - h[0], balik.tekne.z - h[1])) + ' m'; }
    else if (OY.sefer.gidecek) { baslik = 'Oltalar toplanıyor'; alt = 'Sonra kaptan götürecek'; }
    else if (kaptanYakin()) kaptanYaz(x);
    else if (dumende() && bakis.pitch > -0.8 && Math.cos(bakis.yaw) > 0.7) { baslik = 'Dümen'; alt = OY.oda.surucu ? OY.oda.surucu + ' sürüyor' : OY.izin.durum === 'demir' ? 'Irgat demiri çekiyor' : OY.izin.durum === 'anahtar' ? 'Kaptan motoru çalıştırıyor' : (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (OY.izin.motor || OY.sefer.suruyor ? 'geç' : 'kaptandan iste') + (x && kl && !OY.oda.surucu && konsolda() ? ` · N: ${OY.demirli ? 'demiri çek' : 'demir at'}` : ''); }
  }
  if (OY.yemleme.nisan) { baslik = 'Yem at'; alt = `Basılı tut: halka uzar · bırak: at${dokunda() ? '' : ` · ${kl ? 'Esc' : '◯'}: vazgeç`}`; }
  if (OY.menuAcik) baslik = alt = '';
  { const k = $('durumKart').dataset; if (k.dip !== dipHali) k.dip = dipHali; }
  yazHtml('baslik', tusla(basHarf(telefonca(baslik))).replace(/^Kamışı (kaldır|indir)$/, (_, a) => kamisOk(a === 'kaldır')));
  yazHtml('alt', tusla(basHarf(telefonca(alt))));
  if (nesneTus ??= document.querySelector('#dokun .nesneTus')) { // telefon: baktığın eşyanın tek düğmesi
    const y = alt.startsWith('Dokun, ') && !arayuzAcik() && !OY.yemleme.acik ? basHarf(alt.slice(7).split(' · ')[0]).replace(/^\p{Ll}/u, (h) => h.toLocaleUpperCase('tr')) : '';
    if (nesneTus.lastChild.textContent !== y) { nesneTus.lastChild.textContent = y; nesneTus.classList.toggle('yok', !y); document.body.classList.toggle('nesnede', !!y); }
  }
  $('durumKart').hidden = !baslik; $('durumKart').classList.toggle('dokunur', dokunda() && alt.startsWith('Dokun, '));
  const torba = OY.yemleme.torba;
  skorCiz({ kova: OY.yemleme.hak, torba: torba && Math.round(torba.kalan / torba.miktar * 100), siram: OY.oda.siram });
  const yer = nokta()?.ad;
  const kursunYazi = kursunlu() ? `${secim.kursun} g (ideal ~${idealKursun(dipDerin(o.hal === 'bekle' ? yem.x : 0, o.hal === 'bekle' ? yem.z : 0))}) · ` : '';
  $('yemPanel').hidden = !OY.seciciAcik || OY.menuAcik;
  if (!$('yemPanel').hidden) {
    const h = yemDizi().map((k) => `<div class="yemKart${k === secim.yem ? ' secili' : ''}" data-yem="${k}"${para.yem(k) ? '' : ' style="opacity:.45"'}>${simge(k)}${yemAdi(k)}<b> ${para.yem(k) || 'yok'}</b></div>`).join('');
    if (h !== OY.yemHtml) { $('yemListe').innerHTML = OY.yemHtml = h; $('yemListe').querySelector('.secili')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    const sevenler = [...Object.keys(mera().balik), 'loligo'].filter((k) => TURLER[k].yem[secim.yem] >= 0.5).map((k) => TURLER[k].ad).join(', ');
    $('yemBoy').hidden = sahte(); if (!sahte()) yazHtml('yemBoy', para.yemBoy(secim.yem).map(([n, s], i) => `<button data-boy="${i}" class="${i === secim.yemBoy ? 'on' : ''}${n ? '' : ' yok'}">${YEM_BOY[i]}<small>${n ? `${n} · %${Math.round(s)}` : 'yok'}</small></button>`).join(''));
    yazdir('yemNot', (sevenler ? 'Seveni: ' + sevenler : 'Bu merada seveni az') + (dokunda() ? '' : ` · ←→ yem, ${kl ? 'R V' : '↑↓'} boy, ${kl ? 'Enter' : '✕'} tak`));
  }
  const igneYem = !['hazir', 'guverte', 'tuttun'].includes(o.hal) ? yemAdi(igneK()) : yemHazir() ? `${yemAdi(igneK())} · ${para.yem(igneK())}` + (!sahte() && (OY.yemKalan < 0.85 || kanca() > 1) ? ' ' + igneAd() + (OY.yemKalan < 0.85 ? ' ' + yuzde(OY.yemKalan) : '') : igneTaze() < 50 ? ` (${tazeAd(igneTaze())})` : '') : 'İğne boş';
  {
    const ideal = kursunlu() ? idealKursun(dipDerin(o.hal === 'bekle' ? yem.x : 0, o.hal === 'bekle' ? yem.z : 0)) : 0, oran = secim.kursun / (ideal || 1);
    OY.ekran.guncelle({ hal: halBar(), enerji: OY.enerji, suYem: suYemi(), dh: denizAn(), h: balik.tekne.h, bak: balik.tekne.h + bakis.yaw, dumen: OY.dumen, kiyi: OY.sefer.bagli && karada(konum.x, konum.z), yem: igneK(), yemAd: yemAdi(igneK()), yemSay: sahte() ? 0 : para.yem(igneK()), bos: igneYem === 'İğne boş', kursun: ideal && secim.kursun, ideal, demir: OY.demirli, kutuda: masada(), uygun: !ideal || (oran > 0.7 && oran < 1.6), hiz: Math.abs(OY.gemiHiz) * 1.944, derin: dipDerin(), hedef: OY.sefer.hedef ? Math.hypot(balik.tekne.x - OY.sefer.hedef[0], balik.tekne.z - OY.sefer.hedef[1]) : null, kol: kol.bagli });
    OY.ayrinti.guncelle();
  }
  if (!OY.acilis?.acik && (OY.bildirimSure -= dt) < 0) yazdir('bildirim', '');

  const kart = o.hal === 'tuttun';
  $('kart').hidden = !kart;
  if (kart) {
    const tur = TURLER[o.balik.id];
    yazdir('kartAd', (o.kasa ? tamAd(o.kasa) : o.balik.ad) + (o.takimda > 1 ? ` · ${o.sirada}/${o.takimda}` : '')); {
      const f = o.kasa, ufak = f && kucuk(f), en = ENAZ_CM[o.balik.id], sg = para.sigar(), kg = para.toplamKg();
      yazHtml('kartDeger', `${tur.yenmez ? '<span class="rz kotu">Zehirli, yenmez<i>satılmaz, yem olmaz · denize dönecek</i></span>' : tur.dikenli ? '<span class="rz kotu">Dikeni zehirli<i>çıplak elle tutma, eldivenle al</i></span>' : ''}${f ? ufak ? `<span class="rz kotu">Küçük, hal almaz<i>yasal ${o.balik.id === 'ahtapotb' ? 'ağırlık 750 g' : `boy ${en} cm`} · bırakırsan +6 puan</i></span>` : halAlmaz(f) ? `<span class="rz">Tavalık<i>hal tek almaz · bu türden ${kesir(tavaKg(f), 2)} kg var, 1 kilo olunca satılır</i></span>` : `<span class="rz iyi">Hal alır<i>bugünkü tezgâh fiyatı</i></span>` : ''}<span class="kvd${kg > sg ? ' tas' : ''}"><i style="width:${Math.min(100, kg / sg * 100).toFixed(0)}%"></i></span>Elinde <b>${para.liste.length} balık · ${kesir(kg)} / ${sg} kg</b>${kg > sg ? '<br>Buzluk doldu, artan balık çabuk bozulur. İskelede sat ya da halden daha büyük buzluk al.' : ''}`);
    }
    yazHtml('kartOlcu', [['Ağırlık', kesir(o.balik.kilo, 2) + ' kg'], ['Boy', o.balik.uzunluk + ' cm'], ...(o.kasa ? halAlmaz(o.kasa) ? [] : [['Kilosu', tl(alisKilo(o.kasa))], ['Tutar', tl(deger(o.kasa))]] : [['Tür', tur.ad]])].map(([a, b]) => `<span><small>${a}</small>${b}</span>`).join(''));
    yazdir('kartNot', [o.balik.baba && 'Meranın babası!', o.ilkKez && 'Deftere yeni tür!', o.yeniRekor && 'Yeni rekor!', o.puan ? `+${o.puan} puan` : ''].filter(Boolean).join(' · '));
    $('kartNot').hidden = !$('kartNot').textContent;
    const dg = (ad, k, v) => ad + (dokunda() ? '' : ' ' + tusCiz(kl ? k : v));
    yazHtml('kartFoto', dg(dokunda() ? 'Foto' : 'Fotoğraf', 'F', '▢')); yazHtml('kartOlc', dg(dokunda() ? (olculuyor ? 'Elde' : 'Ölç') : olculuyor ? 'Elde göster' : 'Metrede ölç', '→', '→')); yazHtml('kartBirak', dg(OY.birakSor > OY.zaman ? 'Emin misin?' : dokunda() ? 'Bırak' : 'Denize bırak', 'Tab', '△')); yazHtml('kartDevam', dg(tur.yenmez ? 'Denize bırak' : 'Buzluğa koy', 'Enter', '✕'));
    $('kartBirak').hidden = !o.kasa; $('kartBirak').classList.toggle('sor', OY.birakSor > OY.zaman);
  }

  const dolu = o.hal === 'hazir' && o.dolum > 0 && klavye.has('Enter');
  $('guc').hidden = !dolu;
  if (dolu) $('gucDolu').style.width = (1 - Math.abs((o.dolum * 0.8) % 2 - 1)) * 100 + '%';

  $('mucadele').hidden = o.hal !== 'cekim';
  if (o.hal === 'cekim') {
    const G = sinirla(o.gerilim, 0, 1);
    $('ibre').style.left = G * 100 + '%';
    $('dinc').style.width = o.dinc * 100 + '%';
    yazdir('mesafe', `Misina ${(o.ipYaz ?? Math.hypot(yem.x, yem.z, o.derin)).toFixed(1).replace('.', ',')} m · derinlik ${o.derin.toFixed(0)} m${sade() ? '' : ` · kalama ${yuzde(OY.kalamaAyari)}${dokunda() ? '' : ` (${kl ? 'Q/E' : 'yön ← →'})`}`}`);
    const [gy, gr] = o.alis ? ['Misina alıyor', '#ffd166'] : (o.bos ?? 0) > 0.12 || G < 0.17 ? ['Gevşek, sar!', '#8fd0ff'] : G > 0.87 ? ['Kopacak!', '#ff8a80'] : G > 0.69 ? ['Gergin', '#ffc46b'] : ['İyi', '#8df0ab'];
    yazdir('gerilimYazi', gy); if ($('gerilimYazi').style.color !== gr) $('gerilimYazi').style.color = gr;
  }

  izdusum.copy(yem).setY(Math.max(0, yem.y) + 0.45).project(kamera);
  const gorunur = (o.hal === 'bekle' || o.hal === 'vurdu' || o.hal === 'ucus' || o.hal === 'cekim') && izdusum.z < 1 && Math.abs(izdusum.x) < 1 && izdusum.y < 0.45;
  const yakin = o.hal === 'cekim' && o.yer && o.dik < 1.6 && Math.hypot(yem.x, yem.z) < 8;
  $('etiket').hidden = !gorunur || !yakin; // suya atınca yazı çıkmaz; yalnız balık yanaşınca iğnenin yeri yazar
  if (gorunur) {
    $('etiket').style.transform = `translate(-50%,-100%) translate(${(izdusum.x + 1) * innerWidth / 2}px, ${(1 - izdusum.y) * innerHeight / 2}px)`;
    if (yakin) yazdir('etiket', `İğne ${IGNE_YERI[o.yer].ad} (${IGNE_YERI[o.yer].durum})`);
  }
  const v = kol.veri;
  yazdir('ham', OY.hamAcik && v ? `jiroskop ${v.gx.toFixed(0)} ${v.gy.toFixed(0)} ${v.gz.toFixed(0)} · ivme ${v.ax.toFixed(2)} ${v.ay.toFixed(2)} ${v.az.toFixed(2)} · eğim ${OY.egim.toFixed(0)} yatış ${OY.yatis.toFixed(0)}` : '');
}

return {
  tahta, asiIp, tahtaKoy, olcDegis, hud, get olculuyor() { return olculuyor; }, set olculuyor(v) { olculuyor = v; },
  get hudSn() { return hudSn; }, set hudSn(v) { hudSn = v; }, get hudNo() { return hudNo; }, set hudNo(v) { hudNo = v; },
  get hudHal() { return hudHal; }, set hudHal(v) { hudHal = v; },
};
}
