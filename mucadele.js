// Mücadele: tasma, balıkla çekişme, tekne sürme ve her karedeki av akışı
import { ayar, sakla } from './ayar.js';
import { kat as sevKat } from './seviye.js';
import * as TUR from './tur.js';
import { huyBul } from './huylar.js';
import { TURLER, TAKIMLAR } from './turler.js';
import { huyu } from './kamisbicim.js';
import * as S from './ses.js';
import { BAS, KIC, genislik, UST, KAMARA, basUstu, geciste, kamaraYari, tekneIci, kamarada, kupeste, GOZ, karada, DUMEN, kara, kiyiya } from './tekne.js';
import { IGNE_YERI, igneTakGercek, igneTak, igneSok } from './inis.js';
import * as EK from './ekipman.js';
import { para, ciftlikMi, tl, kucuk, tamAd } from './para.js';
import { kepceKacis, kaldirma, kepcedenSicrama, yorma, iriKilo, kopmaHizi } from './takim.js';
import { kayit } from './kayit.js';
import { dunyaya, don } from './yon.js';
import { vakitAdi, oyunSaati, SAAT_SN } from './saat.js';
import { unvan, odul, YEM_KAYIP } from './ilerleme.js';
import { hatirla } from './hatira.js';
import { gunlukYaz } from './avgunlugu.js';
import { giysiEtki } from './giyim.js';
import { IRGAT, capaAdim, capa as zincir } from './capa.js';
import { demirleKur } from './demirle.js';
import { ruzgar, dalgaY } from './dunya.js';
import { EN_HIZ, gemi, surus as gemiSur } from './gemi.js';
import { hasarTl } from './hasar.js';
import { tetik, kol } from './dualsense.js';
import { arayuzAcik } from './kolarayuz.js';
import { geriAn } from './pencere.js';
import { telKol } from './telkol.js';
import { sarKol, kamisKol } from './kamiskol.js';
import { tetikYuku, agirlikYuku, kafaYuku } from './tetikyuk.js';

// OY: oyun.js'in verdikleri. OY.ad diye okunanlar oyun sırasında değişir, başta kopyalanmaz
export function mucadeleKur(OY) {
const {
  gercek, sahte, cengel, o, nokta, rastgele, su, TIT, kamis, kacti, titret, sinirla, konum, PENCERE, ipMi, yem, cesit, secim, kendiTakilir, kursunlu,
  yeniBekleme, bildir, yemYuttu, birak, igneKorelt, gec, V, olta, dipli, D, deneme, sade, katar, kanca, doluIgne, balik, KG, ustte, GUVERTE, TELEFON,
  misina, kostek, sandalye, bakis, ASKI_BOY, sar, makine, sonTik, klavye, dunya, murekkep, pan, kir, ekipYuk, parcaKirildi, isirilan, yemGitti,
  palaGitti, saglam, igneK, mera, kaptanDe2, sarGucu, dipDerin, bosalt, yukO, huy, ipYiprat, yuzeyCirpin, guc4, boslukKat, ipM, yuksekte, onumde,
  balikta, tekneOynat, akintiGucu, egilCevir, egilGuncelle, surukle, kovam, elVer, kutuyaBakiyor, yemDizi, secimSakla, eksik, igHesap, yemDayan,
  igneGeri, yemAdi, kalamaDegis, kalamaBasili, direnc, elBak, ustAvda, eldeSar, fizikli, oltaKoy, arkadasaBakar, nesneKullan, esnaf, esnafDe, yemSec,
  nesne, hamurSik, yemKutuAc, yemHazir, masada, yemTak, masayaGit, yayli, dikeyAt, uzunMu, kutuyaDon, yandanBirak, at, suzul, suyaDegdi, takimSuya, telAyarla,
  ciftTak, klipsM, klipsDur, CIFT_YER, yiprat, CIFT_KAL, hizliSar, duzSar, kursunYuku, askiNoktasi, batmaHizi, klipste, dipTuru, dipVur, oynat,
  kursunOrani, akintiHizi, disaKay, idealKursun, vurdumu, hamur, balikGelsin, haramiYokla, tetikTitre, yanas, cokAc, yemEksil, olay, yemBitti,
  sonVurus, yemBak, agzaGel, kamera, denizeBirak, darbeOku,
} = OY;
// ---------- mücadele ----------
const AD = { tasma: 'İĞNE OTURDU!', kos: 'Kaçıyor!', salla: 'Kafa atıyor!', dal: 'Dibe dalıyor!', zipla: 'Sıçradı!', kaya: 'KAYAYA GİDİYOR!', kafes: 'KAFESE GİDİYOR!', yorgun: 'Yoruldu' };
const NE = {
  tasma: 'Kamışı yukarıda tut', kos: 'Sarma, kalama boşalsın, kamış dik dursun', salla: 'Misinayı gergin tut', dal: 'Kamışın ucunu YUKARI kaldır',
  zipla: 'R2’yi bırak!', kaya: 'Kamışı KALDIR ve sar, yoksa misina kesilir', kafes: 'Kamışı KALDIR ve sar, halata dolanmasın', yorgun: 'Şimdi pompala ve sar',
};
// her türün dövüşü: [yüklenme-hafifleme süresi (sn), farkı, kafa vuruşu aralığı (sn), sertliği]
const DOVUS = {
  ahtapotb: [3.4, 0.25, 6, 0.1], balon: [2, 0.35, 0.8, 0.6], trakonya: [1.8, 0.25, 0.9, 0.4], yabani: [2, 0.3, 0.6, 0.6], tekir: [1.5, 0.2, 0.4, 0.4], benekli: [0.9, 0.2, 0.3, 0.2],
  lahoz: [3.6, 0.5, 2.2, 1.15], tranca: [3.4, 0.4, 0.9, 1.15], avci: [4.5, 0.6, 1.8, 1.2], lambuka: [1.6, 0.5, 0.5, 0.9], iskarmoz: [2.4, 0.5, 1.2, 0.6], tombik: [1.2, 0.3, 0.22, 0.6],
  minekop: [3.2, 0.4, 1, 0.9], eskina: [2.8, 0.4, 1.1, 0.8], kirma: [1.7, 0.35, 0.4, 0.6], sarigoz: [2, 0.4, 0.5, 0.75], sivriburun: [2.4, 0.45, 0.8, 0.75], sarpa: [2, 0.5, 1, 0.55],
  lipsoz: [3, 0.25, 2, 0.45], iskorpit: [2.6, 0.15, 3, 0.2], hani: [1.4, 0.2, 0.7, 0.3], yazili: [1.3, 0.25, 0.5, 0.35], izmarit: [0.9, 0.2, 0.25, 0.25], kirlangic: [3, 0.25, 1.6, 0.4],
  loligo: [2.2, 0.3, 4, 0.12], // kafa atmaz: su püskürtüp ağır ağır asılır
  cipura: [3.2, 0.35, 0.9, 1], mercan: [3, 0.3, 0.8, 0.9], sinarit: [4, 0.45, 1.4, 1.2], levrek: [2.6, 0.4, 0.7, 0.9],
  lufer: [1.8, 0.55, 0.5, 0.85], palamut: [1.5, 0.3, 0.25, 0.6], kolyoz: [1.3, 0.3, 0.22, 0.45], akya: [5, 0.6, 1.6, 1.2],
  migri: [4, 0.5, 0.9, 1.1], zargana: [1, 0.3, 0.3, 0.35],
  sargoz: [2.2, 0.4, 0.6, 0.75], karagoz: [2.2, 0.4, 0.55, 0.7], kefal: [2.4, 0.5, 1.2, 0.6], istavrit: [1, 0.2, 0.2, 0.3],
  kupes: [0.9, 0.2, 0.18, 0.25], isparoz: [1.2, 0.2, 0.3, 0.3], melanur: [1.1, 0.3, 0.3, 0.35], mirmir: [2, 0.35, 0.5, 0.5], barbun: [1.5, 0.2, 0.4, 0.4],
};
let avsiz = 0; // Gerçek tür: oltası dipteyken balıksız geçen süre (sn)
const yumusakOlur = () => (gercek() ? !sahte() && !!cengel().kendi : ayar.zorluk < 2); // daire iğne asılmadan, sarınca oturur
const zorlukAc = () => { const z = zorlukTablo(), e = OY.yemek.etki(); return e ? { ...z, guc: z.guc * e.guc, pencere: z.pencere * e.pencere, dinc: z.dinc * e.dinc } : z; }, zorluk = () => OY.enerji.etki(zorlukAc()); // açlık ve fazla tokluk eli ağırlaştırır
// pencere: vuruşa karşılık verme süresi · tutmaz: iğnenin boşa gelme payı · urker: erken vurunca ürkme payı · bosluk: gevşek ipte kurtulma payı
const zorlukTablo = () => { const z = zorlukTemel(), k = sevKat('kacma'); return { ...z, guc: z.guc * sevKat('guc'), pencere: z.pencere * sevKat('sure'), dinc: z.dinc / sevKat('diren'), kopma: z.kopma / sevKat('kopma'), bosluk: z.bosluk * k }; };
const kacPay = () => (0.3 + 0.7 * zorluk().tutmaz) * sevKat('kacma'); // iğneyi atma payı: zorluk ile seviyenin çarpımı
const zorlukTemel = () => gercek() ? { guc: 1.05, kopma: 1, pencere: TUR.PENCERE_G, dinc: 1, tutmaz: 0.9, urker: 0.5, bosluk: 0.8 } : [{ guc: 0.85, kopma: 2.4, pencere: 4.2, dinc: 1.5, tutmaz: 0.2, urker: 0.1, bosluk: 0.25 }, { guc: 0.95, kopma: 1.6, pencere: 3.4, dinc: 1.1, tutmaz: 0.45, urker: 0.25, bosluk: 0.5 }, { guc: 1.18, kopma: 0.75, pencere: 1.5, dinc: 0.72, tutmaz: 1, urker: 0.7, bosluk: 1 }][ayar.zorluk];

function fazSec(zorla) {
  const b = o.balik;
  let faz = zorla;
  if (!faz && o.faz === 'tasma' && b.kilo >= 0.45) { const i = huyBul(b).ilk; if (i && (i !== 'dal' || o.dik > 4)) faz = i; } // iğneyi yiyince ilk işi türe göre değişir
  if (!faz) {
    if (o.faz !== 'yorgun' && (Math.random() > o.dinc + 0.05 || o.dinc < 0.12)) faz = 'yorgun';
    else {
      const liste = b.kilo < 0.45 || TURLER[b.id].kafadan ? ['kos'] : ['kos', 'kos', 'salla', o.dik > 4 ? 'dal' : 'salla'];
      if (b.huy === 'sicrayan' && o.dik < 1.4 && b.y > -1.6) liste.push('zipla', 'zipla'); // derindeki balık önce yüzeye çıkmalı
      if (b.huy === 'kosucu') liste.push('kos', 'kos');
      if (b.huy === 'kafaci') liste.push('salla', 'salla', 'dal');
      if (b.huy === 'kayaci') liste.push('dal');
      const n = nokta(b.x, b.z);
      if (n?.dip === 'kaya' && (b.huy === 'kayaci' || b.huy === 'kafaci') && b.kilo > 0.4) liste.push('kaya', 'kaya');
      if (n?.kafes && b.kilo > 1) liste.push('kafes', 'kafes');
      const uygun = liste.filter((f) => f !== o.faz);
      if (!uygun.length) uygun.push('yorgun');
      faz = uygun[Math.floor(Math.random() * uygun.length)];
    }
  }
  o.faz = faz;
  o.fazSure = faz === 'zipla' ? 1.1 : faz === 'yorgun' ? rastgele(1.8, 3) + (1 - o.dinc) * 3 : faz === 'kaya' || faz === 'kafes' ? 3.2 : rastgele(1.8, 3.4);
  o.yon = Math.random() < 0.5 ? -1 : 1;
  o.vurusSayac = 0.2; o.tehlike = 0;
  if (faz === 'zipla') { o.zip = 0; o.zipY = b.y; su(1); TIT.sicra(); if (o.gerilim > (gercek() ? 0.4 : 0.55) && Math.random() < (1 - o.igne) / huyu(kamis()).yut * kacPay()) return kacti('Havada silkindi, iğneyi attı. Sıçrarken R2’yi bırak.'); }
  if (faz === 'kos') titret([0.9, 0.5, 0.25]);
  if (faz === 'kaya' || faz === 'kafes') { S.uyari(); titret([1, 1, 0.1], [1, 1, 0.1, 0.2]); }
}

// tasmalama: kamışı ani kaldırışın zamanı ve sertliği iğnenin ne kadar oturduğunu belirler
// balık hangi bordada tutulduysa orada kalır: teknenin altına ya da öbür yanına geçmez
const sinirZ = (z) => sinirla(z, BAS + 0.3, KIC - 0.3);
function cepheSec(x, z) {
  const uc = z < BAS ? BAS - z : z > KIC ? z - KIC : 0;
  return uc > 0 && uc > Math.abs(x) - genislik(sinirZ(z)) ? (z < 0 ? 'bas' : 'kic') : x >= 0 ? 'sag' : 'sol';
}
function cepheKisit(p, c, ara = 1.1) {
  if (c === 'bas') p.z = Math.min(p.z, BAS - ara); // gövdenin altına girmesin
  else if (c === 'kic') p.z = Math.max(p.z, KIC + ara + 0.35); // platformun ötesinde
  else { const pay = genislik(sinirZ(p.z)) + ara; p.x = c === 'sag' ? Math.max(p.x, pay) : Math.min(p.x, -pay); }
}
// balığın / takımın yukarı geleceği borda noktası: oyuncunun hizası
const govdeUzakligi = (p, c) => (c === 'bas' ? BAS - p.z : c === 'kic' ? p.z - KIC : Math.abs(p.x) - genislik(sinirZ(p.z)));
function bordaNoktasi(c, ek = 0) {
  if (c === 'bas' || c === 'kic') return [sinirla(konum.x, -0.8, 0.8), c === 'bas' ? BAS - 1.2 - ek : KIC + 1.55 + ek];
  const z = sinirla(konum.z, BAS + 1.2, KIC - 0.8);
  return [(c === 'sag' ? 1 : -1) * (genislik(z) + 1.2 + ek), z];
}

const tasmaSoz = { damak: 'İğne sağlam oturdu. İpi gergin tut.', kose: 'İğne oturdu. İpi gergin tut.', dudak: 'Hafif kaldı: ucundan tutmuş olabilir, yavaş çek.', yutmus: 'Geç kaldın: iğneyi yutmuş olabilir.' };
const agizSoz = (id) => TUR.agizi(id).ad;
const yerTut = () => (gercek() ? TUR.yerTutma(o.balik.id, o.yer) : IGNE_YERI[o.yer].tutma);
function tasmala(sertlik, kendiKendine) {
  const b = o.balik, pencere = zorluk().pencere * PENCERE[b.vurus] * huyBul(b).pen;
  const zamanlama = o.t < 0.18 ? 0.55 : o.t < pencere * 0.65 ? 1 : 0.6;
  const guc = sinirla(sertlik, 0.6, 1.4), asilma = sinirla(b.kilo * guc / 4, 0, 1); // asılma: uçtaki ağırlık vuruşa ne kadar direniyor
  const esneme = !ipMi() && Math.hypot(yem.x, yem.z, o.derin) > 18; // uzakta misina esner, darbe zayıf iner
  const igne = 1 - (1 - sinirla(zamanlama * (0.55 + 0.45 * Math.min(1, guc)) * (esneme ? 0.85 : 1) * huyu(kamis()).tas, 0.3, 1)) * (0.35 + 0.65 * zorluk().tutmaz); // kolay oyunda kusurlu vuruş da iğneyi daha iyi oturtur
  const erken = o.t < 0.18;
  const cg = sahte() ? null : cengel(), buyuk = cg && b.kilo > cg.cok ? (cg.cok / b.kilo) ** 0.25 : 1; // iri ağızda küçük iğne iyi oturmaz
  const tutma = buyuk * (cesit().tut ?? 1) * (cg ? EK.sivriEtki(para.sivri(secim.takim)) : 1) * (cg?.kendi ? 0.9 : kendiTakilir(b) ? 0.92 : ((b.vurus === 'cupra' ? 0.45 : 0.62) + 0.38 * igne) * (kursunlu() ? sinirla(1.05 - 0.13 * secim.kursun / kamis().agirlik[1], 0.88, 1.03) : 1) * [0.98, 1, 1.02][kamis().kalite - 1]);
  const an = TUR.tasmaAni(o.t, pencere), kendi = !!cg?.kendi || !!kendiKendine;
  if (Math.random() < sevKat('tutma') * (gercek() ? 1 - TUR.tutmaOlasi(b.id, { an, guc, sivri: cg ? para.sivri(secim.takim) / 100 : 1, oran: cg ? TUR.igneOran(b.id, b.uzunluk, cg) : 1, esneme: esneme ? 0.85 : 1, kendi, sans: 0.12 * TUR.sansEk(avsiz / 60) }) : (1 - tutma) * zorluk().tutmaz)) {
    o.tasma = 1; S.tasma(0.5); titret([0.6, 0.3, 0.08]);
    const geri = { derin: o.derin, ip: o.ip, yandan: o.yandan, bosluk: o.bosluk, acik: o.acik, dipte: o.dipte };
    if (b.vurus === 'cupra' && Math.random() < 0.5) { yeniBekleme({ ...geri, balik: b }); o.balik = b; bildir('İğne tutmadı! Çupra hâlâ yemde, bekle.', 2.5); }
    else { yemYuttu(b); birak(); yeniBekleme(geri); bildir(gercek() ? `İğne tutmadı: ${an < 0.5 ? (o.t < 0.2 ? 'erken' : 'geç') + ' vurdun' : agizSoz(b.id) + ' balık'}. Yemden ne kaldı, çekince belli olur.` : (b.vurus === 'cupra' ? 'İğne sert damağa denk geldi, tutmadı.' : 'İğne tutmadı, balık kurtuldu.') + (sahte() ? '' : ' Yemden ne kaldı, çekince belli olur.'), 3); }
    return;
  }
  const z = cg?.kendi ? 0.7 : igne + rastgele(-0.18, 0.14), yer = gercek() ? TUR.yerSec(b.id, { t: o.t, pencere, an, daire: !!cg?.kendi }) : z > 0.84 ? 'damak' : z > 0.56 ? 'kose' : 'dudak';
  b.igneYer = yer;
  if (cg) igneKorelt(EK.sivriKayip(cg.k, yer === 'damak', b.kilo));
  b.x = yem.x; b.z = yem.z;
  gec('cekim', { gelis: 0, gelisSayac: undefined, yardim: null, yonCek: 1, seri: 0, ucOnce: null, ipUz: Math.max(V(b.x, -Math.max(0.5, o.derin), b.z).distanceTo(olta.uc), dipli() ? D.L + 0.3 : 0), ipYaz: null, tutma: 0, darbe: 0, kayiyor: false, akis: 0, cikT: 0, agirDe: false, cekBirik: 0, tx: 0, tz: 0, cephe: cepheSec(yem.x, yem.z), sinir: Math.max(6, Math.hypot(yem.x, yem.z)) + 6, yer, kepceT: null, kepceKac: 0, igne: gercek() ? TUR.yerTutma(b.id, yer) : yer === 'damak' ? Math.max(0.85, igne) : yer === 'dudak' ? Math.min(0.55, igne) : igne, gerilim: 0.4 + 0.5 * asilma, asiri: 0, gevsek: 0, dinc: b.kilo < 0.45 ? 0.5 : 1, dik: Math.max(0.5, o.derin), faz: 'tasma', fazSure: 0.8, vurGuc: guc, gic: 0, zip: -1, tasma: 1, yon: 1, tehlike: 0, vurusSayac: 1.2, kepce: false, nefes: 1, nefesSayac: 1.5, yuklu: false, alis: false, bos: 0, pompa: 0, egimY: null, bosUyari: 0, yukUyari: false, yukT: 0, kalUyari: false, catirUyari: false, dipUyari: false, palaT: !sahte() && !deneme?.takimsiz && Math.random() < EK.igneRisk(cengel(), b.kilo) * (sade() ? 0.4 : 0.8) ? rastgele(1.5, 7) : 0 });
  b.y = -o.dik;
  katar.basla(b, { bos: sahte() ? kanca() - 1 : doluIgne() - 1, en: gercek() ? kanca() - 1 : secim.takim === 'capari' ? Math.round(kanca() / 2) : kanca() > 3 ? 3 : 2, sira: secim.takim === 'capari', azal: gercek() ? TUR.COK_AZALMA + (secim.takim === 'capari' ? 0.3 : 0) : 0, sans: sevKat('coklu') * (gercek() ? TUR.cokluSans(b.id, { bos: sahte() ? kanca() - 1 : doluIgne() - 1, capari: secim.takim === 'capari', kaynama: balik.kaynamaya(yem.x, yem.z) }) : secim.takim === 'capari' ? 0.6 : secim.takim === 'atcek' || secim.takim === 'spin' ? 0 : 0.24 + 0.05 * Math.max(0, kanca() - 3) + 0.16 * balik.bereket(yem.x, yem.z) + 0.2 * balik.kaynamaya(yem.x, yem.z)) });
  TIT.tasma(0.3 + 0.7 * asilma); S.tasma(guc); if (b.y > -0.5) su(0.4 + Math.min(0.5, b.kilo / 6)); // dipteki balık yüzeyi oynatmaz
  bildir(gercek() ? tasmaSoz[yer] : igne > 0.85 ? 'TAM İSABET! İğne sağlam oturdu.' : erken ? 'Biraz erken: iğne ucundan tuttu.' : zamanlama < 1 ? 'Geç kaldın: iğne zayıf tuttu.' : igne > 0.7 ? 'İğne oturdu, boşluk vermeden çek.' : 'Hafif kaldı: iğne zayıf tuttu.', 2.2);
}

// kepçe altından girene kadar balık yüzeyde sakin tutulmalı
const KEPCE_SURE = 1.3;
function kepceTut(dt) {
  const b = o.balik;
  if (!o.kepceT) o.kepKac = Math.random() < kepceKacis(KG(b), { dinc: o.dinc, tutma: yerTut(), kolay: sade() }) * (o.yardim ? 0.4 : 1) * kacPay() ? KEPCE_SURE * rastgele(0.45, 1) : null; // ne zaman silkineceği belli olmaz
  o.kepceT += dt;
  if (o.yardim && !OY.oda.durumu(o.yardim)) o.yardim = null; // arkadaş ayrıldıysa kepçe bende
  if (!o.yardim && ustte()) { o.kepceT = null; return; }
  OY.bakHedef = -sinirla(Math.atan2(1.95 + guverteY() - GUVERTE, Math.hypot(yem.x - konum.x, yem.z - konum.z)) + 0.05, 0.4, ustte() ? 1.15 : 0.85); // göz kepçeyle balıkta
  o.kepceKac = (TELEFON || sade() ? o.dik > 2.5 : o.gerilim < 0.04 || o.gerilim > 0.93 || o.dik > 1.8) ? o.kepceKac + dt * (o.yardim ? 0.5 : 1) : Math.max(0, o.kepceKac - dt);
  const urktu = () => { o.kepceT = null; o.yardim = null; o.dinc = Math.min(1, o.dinc + 0.14); fazSec('kos'); su(0.9); };
  if (o.kepceKac > 0.9) { urktu(); return bildir('Balığı yüzeyde tutamadın, kepçeyi görünce daldı!', 3); }
  if (o.kepKac != null && o.kepceT >= o.kepKac) {
    S.uyari(); titret([0.8, 0.6, 0.14]);
    if (Math.random() < 0.55 * (1.1 - yerTut()) * kacPay()) { su(1); return kacti(o.yer === 'dudak' ? 'Kepçenin kenarına çarptı, dudaktaki iğne kurtuldu!' : 'Tam kepçeye girerken silkindi, iğneyi attı!'); }
    urktu(); return bildir(KG(b) > 5 ? 'Balık kepçeye sığmadı, kuyruk vurup daldı! Yeniden getir.' : 'Kepçenin ağzından sıyrıldı! Biraz daha yor.', 3);
  }
  if (o.kepceT < KEPCE_SURE) return;
  kaldir('kepce');
}

// sudan güverteye: kamışla savurarak ya da kepçeyle
const guverteY = () => GUVERTE + (ustte() ? UST.ek : 0), GUVERTE_YER = V(); // balığın konacağı yer: oyuncunun yanı, teknenin iç tarafı
function kaldir(yol) {
  const b = o.balik;
  let sonuc = 'al';
  if (yol !== 'kepce') { // bütün ağırlık iğneye ve ipe biner
    const p = kaldirma(KG(b), { ip: Math.min(misina().kg, kostek().kg), kamisGuc: kamis().guc, tutma: yerTut() * (cengel() ? EK.sivriEtki(para.sivri(secim.takim)) : 1), dinc: o.dinc, kolay: sade() });
    sonuc = Math.random() < p.kopar * sevKat('kopma') ? 'kop' : Math.random() < p.at * sevKat('kacma') ? 'at' : 'al';
  } else if (Math.random() < kepcedenSicrama(KG(b), o.dinc, sade()) * (o.yardim ? 0.5 : 1) * sevKat('kacma')) sonuc = 'at';
  const onceki = b.mesgul;
  b.mesgul = 'elde'; OY.bakHedef = yol === 'el' ? -0.35 : -0.72; S.savurma(0.6); su(0.8); titret([0.7, 0.5, 0.2]);
  const zor = sinirla((1.75 - govdeUzakligi(b, o.cephe)) / 0.55, 0, 1);
  if (yol === 'el' && zor > 0.35) bildir('Balık bordanın dibinde: kamışı biraz ileri uzatırsan kaldırmak kolaylaşır.', 3);
  sandalye.kalk(); // balığı içeri almak için ayağa kalkılır
  gec('kaldir', { denizYaw: bakis.yaw, donSon: yol !== 'el' ? bakis.yaw : null, oto: false, ucY: null, yol, sonuc, onceki, zor, carpti: false, p: null, iceride: false, kopAn: sonuc === 'kop' ? rastgele(0.25, 1.2) : rastgele(0.3, 2.6), bas: V(b.x, Math.min(0, b.y), b.z), kepceT: null });
}
const hedefYer = V(), kepceYer = V();
// Kepçeyle alırken gövde balığın konduğu yere döner, kart açılınca denize geri döner. Oyuncu kendisi bakarsa bırakır.
function govdeDon(hedefYaw, dt) {
  if (o.donSon == null) return;
  if (Math.abs(bakis.yaw - o.donSon) > 0.7 * dt + 0.002) { o.donSon = null; return; }
  const fark = hedefYaw - bakis.yaw, kisa = Math.atan2(Math.sin(fark), Math.cos(fark));
  bakis.yaw += sinirla(kisa * Math.min(1, dt * 7), -2.6 * dt, 2.6 * dt);
  o.donSon = o.hal === 'hazir' && Math.abs(kisa) < 0.02 ? null : bakis.yaw;
}
const baligaDon = (dt) => govdeDon(Math.atan2(konum.x - GUVERTE_YER.x, konum.z - GUVERTE_YER.z), dt);
// Elle kaldırma: balık kamış ucundan misinayla asılı bir ağırlıktır. SAR misinayı kısaltır (en az 1 m),
// kamış yukarı kaldırır, dönmek balığı tekneye taşır, güvertenin üstünde kamışı indirmek yatırır.
const IP_ENAZ = ASKI_BOY + 0.3; // karabina uçta: balık en çok bu kadar yaklaşır
const kamaraDibi = (z) => z - 1.6 < KAMARA.arka; // önümüzde kepçe dolaştıracak yer yok
function guverteYeri() { // balığın konacağı yer: güvertede yanımız, başta ırgatın gerisi, yan geçitte arkamız
  const x = konum.x, z = konum.z, y = Math.sign(x || 1);
  if (ustte()) return GUVERTE_YER.set(x - y * 0.75, guverteY(), z);
  if (basUstu(z)) return GUVERTE_YER.set(Math.abs(x) < 0.3 ? 0.55 * -y : 0, GUVERTE, -7.5);
  if (geciste(x, z)) { const zz = Math.min(z + 0.8, KAMARA.arka - 0.2); return GUVERTE_YER.set(y * (kamaraYari(zz) + genislik(zz)) / 2, GUVERTE, zz); }
  return GUVERTE_YER.set(x - y * 0.9, GUVERTE, sinirla(z + (kamaraDibi(z) ? 0.6 : -0.4), KAMARA.arka + 0.4, KIC - 0.8));
}
// Gerçek tür: balık durmadan sallanmaz; kısa kısa ve hızlı çırpınır, soluklanır. Yoruldukça çırpınış kısalır, aralar uzar.
const igneGoster = (model, b, yer) => (gercek() ? igneTakGercek(model, yer, TUR.igneAcik(sahte() ? null : cengel()), b.olcek) : igneTak(model, yer));
const cirp = { b: null, acik: false, sure: 0, guc: 0 };
const kuyrukHz = (b) => sinirla(3.2 / Math.sqrt(Math.max(0.05, b.olcek)), 2.5, 9); // küçük balığın kuyruğu daha sık vurur
function cirpin(b, dt, dinc, fazla = true) {
  if (cirp.b !== b) Object.assign(cirp, { b, acik: true, sure: 0.6, guc: 0 });
  cirp.basladi = false;
  if ((cirp.sure -= dt) < 0) { cirp.acik = cirp.basladi = !cirp.acik; cirp.sure = cirp.acik ? rastgele(0.3, 0.6) + 0.7 * dinc : rastgele(0.35, 0.8) + 1.7 * (1 - dinc); }
  cirp.guc += ((cirp.acik ? 0.35 + 0.65 * dinc : 0.03) - cirp.guc) * Math.min(1, dt * (cirp.acik ? 18 : 7));
  if (fazla) { b.faz += dt * (1.5 + cirp.guc * kuyrukHz(b) * 6.28); b.cirpinma = 0.1 + cirp.guc * 2.1; }
  return cirp.guc;
}
function elTasi(dt, g) {
  const b = o.balik, taban = GUVERTE + 0.05 + 0.08 * b.olcek, tepe = olta.uc, yarim = b.olcek * 0.45;
  if (o.p == null) { o.p = o.bas.clone(); o.pEski = o.p.clone(); o.ipBoy = Math.max(IP_ENAZ, o.ipUz ?? tepe.distanceTo(o.p)); o.otoEg = 35; o.hava = 0; o.sarsak = 0; }
  guverteYeri();
  // başta kamış yana uzanınca ucu denize taşar: balığı elle alan, ırgatla kamara arasındaki geniş güverteye döner
  if (basUstu(konum.z)) GUVERTE_YER.set(0.9 * (Math.sign(GUVERTE_YER.x) || (bakis.yaw > 0 ? -1 : 1)), GUVERTE, -6.9);
  const p = o.p, sudaMi = p.y < 0.02, cek = g.r2 > 0.1 ? g.r2 : 0;
  o.sariyor = false;
  // ağır balık kamışın ani hareketini yumuşatır
  o.ucY ??= tepe.clone();
  const ucFark = tepe.distanceTo(o.ucY);
  if (ucFark > 0.001) o.ucY.lerp(tepe, Math.min(1, dt * 14, dt * 8 / (1 + KG(b) * 0.12) / ucFark));
  if (g.onay && !o.oto && o.t > 0.4) { o.oto = true; bildir('Balığı tekneye alıyorsun…', 1.5); }
  if (o.oto) {
    o.otoEg = Math.max(-50, o.otoEg + (o.iceride ? -45 : 60) * dt); if (o.otoEg > 35) o.otoEg = 35; // balık kamış indirilerek yatırılır: misina boyu değişmez
    g.egim = o.otoEg; g.canli = false;
    if (!o.iceride && o.ipBoy > 1.1) { o.ipBoy = Math.max(1.1, o.ipBoy - 1.1 * dt); o.sariyor = true; sar(1.1, dt); }
    const fark = Math.atan2(konum.x - GUVERTE_YER.x, konum.z - GUVERTE_YER.z) - bakis.yaw;
    if (!o.iceride) bakis.yaw += sinirla(Math.atan2(Math.sin(fark), Math.cos(fark)), -1.1 * dt, 1.1 * dt);
  }
  if (cek && o.ipBoy > IP_ENAZ) { // sudan çıkınca ağırlık biner: sarmak zorlaşır
    const v = cek * makine().hiz * (sudaMi ? 1 : 0.65 / (1 + KG(b) * 0.3)) * dt;
    o.ipBoy = Math.max(IP_ENAZ, o.ipBoy - v); o.sariyor = true; sar(v / Math.max(dt, 0.001), dt);
  } else if (cek) sonTik(dt);
  if (!cek && (g.l2 > 0.45 || klavye.has('KeyB'))) o.ipBoy = Math.min(o.ipBoy + 1.1 * dt, 6); // misina yalnız tel açılınca uzar; kamışı indirmek boyu değiştirmez
  if (sade() && cek && !o.oto && o.ipBoy <= IP_ENAZ + 0.02 && !sudaMi && (o.sarT = (o.sarT ?? 0) + dt) > 1.2) { o.oto = true; o.sarT = 0; } // kolay oyunda sarmayı sürdürmek balığı içeri alır
  if (TURLER[b.id].kafadan && !b.murek && !sudaMi && p.y > 0.25) { // sudan çıkınca mürekkebini püskürtür
    b.murek = true; dunya.sicrat(p.x, p.z, 0.45); murekkep.sik(p.x, p.z); S.sicrama(0.5, pan()); titret([0.5, 0.3, 0.12]); if (tekneIci(p.x, p.z)) kir.murek(p.x, p.z, 0.2); bildir('Mürekkep püskürttü!', 2);
  }
  // diri balık havada arada silkinir
  if ((o.sarsak -= dt) < 0) {
    o.sarsak = rastgele(0.35, 1.1); const k = (0.2 + o.dinc * 0.8) * sinirla(0.5 + KG(b) * 0.3, 0.5, 1.6);
    o.pEski.x += rastgele(-0.02, 0.02) * k; o.pEski.z += rastgele(-0.02, 0.02) * k;
    if (p.y > taban + 0.1) { titret([0.3 + 0.3 * k, 0.15, 0.06]); if (!sudaMi) o.dinc = Math.max(0, o.dinc - 0.03); }
  }
  const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const sonum = Math.pow(p.y < 0 ? 0.03 : 0.16, h), disarida = !tekneIci(p.x, p.z);
    const x = p.x, y = p.y, z = p.z;
    p.x += (p.x - o.pEski.x) * sonum; p.y += (p.y - o.pEski.y) * sonum - (p.y < 0 ? 1.5 : 9.8) * h * h; p.z += (p.z - o.pEski.z) * sonum;
    o.pEski.set(x, y, z);
    const u = p.distanceTo(o.ucY); // ip yalnız çeker, itmez
    if (u > o.ipBoy) p.lerp(o.ucY, (u - o.ipBoy) / u); // misina suda da uzamaz
    const hiz = Math.hypot(p.x - x, p.y - y, p.z - z), enHiz = 7 * h;
    if (hiz > enHiz) { const k = enHiz / hiz; p.set(x + (p.x - x) * k, y + (p.y - y) * k, z + (p.z - z) * k); }
    const yanB = Math.sign(o.bas.x), sinir = genislik(sinirZ(p.z)) - 0.35;
    if (yanB && !basUstu(konum.z) && p.x * yanB < -sinir) { p.x = -yanB * sinir; o.pEski.x = p.x; }
    if (p.y < 2.54 && kamarada(p.x, p.z)) { p.x = x; p.z = z; o.pEski.x = x; o.pEski.z = z; } // kamara duvarı
    if (disarida === tekneIci(p.x, p.z) && p.y - yarim < kupeste(sinirZ(p.z))) { // gövdeye çarpar, içinden geçmez
      p.x = x; p.z = z; o.pEski.x = x; o.pEski.z = z;
      if (disarida && !o.carpti && o.zor > 0.3 && p.y > -0.1) {
        o.carpti = true; titret([0.9, 0.4, 0.15]); S.savurma(0.2);
        if (Math.random() < o.zor * sinirla(KG(b) * 0.35, 0.08, 0.6) * (1.1 - o.igne) * kacPay()) { b.y = -0.2; su(1); o.p = null; return kacti('Balık küpeşteye çarpıp kurtuldu. Kaldırmadan önce kamışı ileri uzat.'); }
        bildir('Balık bordaya sürtündü!', 1.2);
      }
    }
    if (p.y < 1.3 && p.z < -7.55 && tekneIci(p.x, p.z)) { const c = (-7.45 - p.z) * Math.min(1, h * 5); p.z += c; o.pEski.z += c; } // başta ırgatın üstüne değil, gerisindeki boş güverteye
    if (tekneIci(p.x, p.z) && p.y < taban) { p.y = taban; o.pEski.lerp(p, 0.5); }
  }
  o.iceride = tekneIci(p.x * 1.08, p.z) && p.y > GUVERTE - 0.01;
  const asiliMi = p.y > yarim && !(o.iceride && p.y < taban + 0.05);
  const model = balik.modelAl(b);
  model.rotation.order = 'YXZ';
  b.x = p.x; b.z = p.z; b.y = p.y < 0 ? p.y : Math.max(o.iceride ? taban : Math.min(p.y, 0), p.y - yarim);
  if (gercek()) { // asılı balık misinanın ucunda ağır ağır döner; çırpınınca gövdesi iki yana kırılır, misina sallanır
    const k = cirpin(b, dt, o.dinc), s = Math.sin(b.faz * 0.5);
    b.aci = bakis.yaw + Math.sin(o.t * 0.8) * 0.5 + s * 0.45 * k; model.rotation.x = s * 0.2 * k;
    if (asiliMi) { const it = s * k * 14 * dt / 120; o.pEski.x += it * Math.cos(bakis.yaw); o.pEski.z -= it * Math.sin(bakis.yaw); }
    if (cirp.basladi && !sudaMi) S.cirpinti(0.15 + 0.25 * k, pan());
  } else {
    b.cirpinma = 1.3; b.faz += dt * 9;
    b.aci = bakis.yaw + Math.sin(o.t * 5) * 0.3 * o.dinc;
    model.rotation.x = 0;
  }
  model.rotation.z += ((asiliMi ? 1.4 : 0) - model.rotation.z) * Math.min(1, dt * 5);
  yem.copy(p);
  const dx = p.x - konum.x, dz = p.z - konum.z;
  OY.bakHedef = sinirla(Math.atan2(p.y - GOZ, Math.max(1, Math.hypot(dx, dz))), -0.6, 0.2);
  if (sade() && !sudaMi && g.egim > 20) { // kolay oyunda güverteye dönmeye oyun da yardım eder
    const fark = Math.atan2(konum.x - GUVERTE_YER.x, konum.z - GUVERTE_YER.z) - bakis.yaw;
    bakis.yaw += sinirla(Math.atan2(Math.sin(fark), Math.cos(fark)), -0.7 * dt, 0.7 * dt);
  }
  if (p.y > 0.1) { o.hava += dt; const kr = ekipYuk(KG(b) * 1.3, dt); if (kr) return parcaKirildi(kr); }
  // kopacaksa ağırlık binince kopar; silkinecekse ne zaman olacağı belli değil: çabuk içeri alırsan güverteye düşer, senindir
  if (o.sonuc !== 'al' && o.hava > o.kopAn && !(o.iceride && o.sonuc === 'at')) {
    su(1.3); model.rotation.set(0, 0, 0); o.p = null; b.y = -0.2;
    if (o.sonuc === 'kop') { S.kopma(); TIT.kopma(); return kacti(`${b.kilo.toFixed(1)} kg balık havada ipi kopardı! İrisini kepçeyle al.`); }
    S.uyari(); return kacti(o.yer === 'dudak' ? 'Havada iğne dudağı yırttı, suya düştü!' : 'Havada silkindi, iğneden kurtuldu! Kaldırınca oyalanmadan içeri al.');
  }
  if (sudaMi && !o.iceride && !cek && !o.oto && g.egim < -5 && o.t > 0.8) { // indirdi: balık suya döner
    model.rotation.set(0, 0, 0); b.mesgul = o.onceki; o.p = null; su(0.8);
    return gec('cekim', { dik: 0.3, ipUz: o.ipBoy, secT: 0, cikT: 0, kepce: false, dinc: Math.min(1, o.dinc + 0.1) });
  }
  if (o.iceride && p.y < taban + 0.12) { model.rotation.z = 0; o.p = null; o.donSon = bakis.yaw; yakala(); }
}
function kaldirYuru(dt, g) {
  if (o.yol === 'el') return elTasi(dt, g);
  const b = o.balik, ust = ustte(), sure = ust ? 2.6 : o.yol === 'kepce' ? 1.8 : 1.3, p = Math.min(1, o.t / sure), y = p * p * (3 - 2 * p);
  if (o.t < 0.1) guverteYeri();
  hedefYer.copy(GUVERTE_YER).setY(guverteY() + 0.05 + 0.08 * b.olcek);
  b.x = o.bas.x + (hedefYer.x - o.bas.x) * y; b.z = o.bas.z + (hedefYer.z - o.bas.z) * y;
  // yandan alınca kepçe içimizden geçmez, önümüzden dolanır (kamaraya yakınsak arkamızdan)
  if ((o.cephe === 'sag' || o.cephe === 'sol') && !basUstu(konum.z) && !geciste(konum.x, konum.z)) b.z += Math.sin(y * Math.PI) * (kamaraDibi(konum.z) ? 0.75 : -0.75);
  b.y = o.bas.y + (hedefYer.y - o.bas.y) * y + Math.sin(p * Math.PI) * 1.25;
  if (ust) { // önce korkuluğun üstüne kadar dik çıkar, sonra içeri döner; misina makaraya sarılır
    const c = sinirla(p / 0.68, 0, 1), i = sinirla((p - 0.6) / 0.4, 0, 1), k = i * i * (3 - 2 * i), tepe = hedefYer.y + 1.3;
    b.x = o.bas.x + (hedefYer.x - o.bas.x) * k; b.z = o.bas.z + (hedefYer.z - o.bas.z) * k; b.y = o.bas.y + (tepe - o.bas.y) * c * c * (3 - 2 * c) - (tepe - hedefYer.y) * k * k;
    if (o.yol !== 'kepce') { const eski = o.ipUz ?? 9, u = Math.max(IP_ENAZ, olta.uc.distanceTo(b)); o.ipUz = k > 0 ? u : Math.min(eski, u); if (eski > o.ipUz) sar((eski - o.ipUz) / Math.max(dt, 0.001), dt); }
  }
  const ck = gercek() ? cirpin(b, dt, o.dinc) : 0;
  if (!gercek()) { b.cirpinma = 1.4; b.faz += dt * 9; }
  const model = balik.modelAl(b);
  model.rotation.order = 'YXZ';
  b.aci = bakis.yaw + (gercek() ? Math.sin(b.faz * 0.5) * 0.4 * ck : Math.sin(o.t * 7) * 0.3);
  // misinada baş yukarı asılı, kepçede yan yatık
  model.rotation.z = (o.yol !== 'kepce' ? 1.25 : 0.2) * Math.sin(Math.min(1, p * 1.15) * Math.PI);
  model.rotation.x = y * Math.PI / 2;
  yem.set(b.x, b.y, b.z);
  if (o.yol !== 'el') { if (p > (ust ? 0.6 : 0.15) && Math.hypot(b.x - konum.x, b.z - konum.z) > 0.35) govdeDon(Math.atan2(konum.x - b.x, konum.z - b.z), dt); else o.donSon = bakis.yaw; // göz kepçedeki balığı izler
    kepceYer.set(b.x, b.y - 0.06, b.z); OY.bakHedef = sinirla(Math.atan2(b.y - 1.8 - guverteY() + GUVERTE, Math.max(0.8, Math.hypot(b.x - konum.x, b.z - konum.z))), -0.85, -0.1); }
  if (o.sonuc !== 'al' && p > 0.42) {
    su(1.3); model.rotation.set(0, 0, 0);
    if (o.sonuc === 'kop') { S.kopma(); TIT.kopma(); return kacti(`${b.kilo.toFixed(1)} kg balık havada ipi kopardı! İrisini kepçeyle al.`); }
    S.uyari(); return kacti(o.yol === 'kepce' ? 'Kepçenin içinden sıçradı, suya kaçtı!' : 'Havada silkindi, iğneden kurtuldu!');
  }
  if (p >= 1) { model.rotation.z = 0; yakala(); }
}

// güvertede çırpınır: yan yatar, kuyruğuyla iki üç kez arka arkaya vurur, soluklanır; vuruşlar seyrelip zayıflar
function guverteYuru(dt) {
  const b = o.balik, siddet = Math.max(0.08, 1 - o.t / 14), vurus = o.zip >= 0, model = balik.modelAl(b);
  const taban = guverteY() + 0.02 + 0.08 * b.olcek;
  if (!vurus && (o.cirp -= dt) < 0) {
    if (!(o.kal > 0)) { o.kal = 1 + Math.round(rastgele(0.6, 3.6) * siddet); o.dn = rastgele(-0.35, 0.35); o.kx = rastgele(-0.05, 0.05); o.kz = rastgele(-0.05, 0.05); }
    o.kal--; o.zip = 0; o.vg = rastgele(0.45, 1) * (0.35 + 0.65 * siddet); o.dn *= -0.8;
  }
  const sureZ = 0.13 + b.olcek * 0.09, p = o.zip >= 0 ? Math.min(1, (o.zip += dt) / sureZ) : 1, ziplama = o.zip >= 0 ? Math.sin(p * Math.PI) * o.vg : 0;
  if (o.zip >= 0) {
    b.aci += o.dn * dt / sureZ * siddet;
    b.x = sinirla(b.x + o.kx * dt * 3, GUVERTE_YER.x - 0.4, GUVERTE_YER.x + 0.4); b.z = sinirla(b.z + o.kz * dt * 3, GUVERTE_YER.z - 0.35, GUVERTE_YER.z + 0.35);
    if (p >= 1) { o.zip = -1; o.cirp = o.kal > 0 ? rastgele(0.03, 0.12) : rastgele(0.7, 2.2) / Math.max(0.3, siddet);
      S.saplak(o.vg, b.olcek, pan()); titret([0.3 * o.vg * sinirla(b.kilo, 0.4, 1.4), 0.12, 0.05]);
      if (!ustte()) { if (Math.random() < 0.4) kir.pul(b.x, b.z, 1 + Math.random() * 2 | 0, 0.2 + b.olcek * 0.3); if (Math.random() < 0.12) kir.kan(b.x, b.z, 0.04 + b.olcek * 0.08); if (Math.random() < 0.25) kir.su(b.x, b.z, 0.3 + b.olcek * 0.5); } }
  }
  b.y = taban + ziplama * (0.02 + 0.07 * Math.min(1, b.olcek * 1.4));
  const burst = o.zip >= 0 || o.kal > 0; b.cirpinma = (b.cirpinma ?? 0) + ((burst ? 0.5 + siddet * 1.1 : 0.05) - (b.cirpinma ?? 0)) * Math.min(1, dt * (burst ? 22 : 7)); b.faz += dt * (burst ? 12 + 9 * siddet : 2.5); // arada yalnız solungaç oynar
  model.rotation.order = 'YXZ';
  model.rotation.x = Math.PI / 2 - ziplama * 0.3;
  model.rotation.z = ziplama * 0.14 * (o.dn < 0 ? -1 : 1);
  // kamış kalkarsa misina uzamaz, balık yerden kalkar
  if (o.boyG != null) { const u = ipYer.set(b.x, b.y, b.z).distanceTo(olta.uc); if (u > o.boyG) { ipYer.lerp(olta.uc, (u - o.boyG) / u); b.x = ipYer.x; b.y = Math.max(taban, ipYer.y); b.z = ipYer.z; } }
  yem.set(b.x, b.y, b.z);
}

function yakala() {
  const b = o.balik; avsiz = 0; o.disariT = OY.zaman - (o.hava ?? 0);
  GUVERTE_YER.set(b.x, guverteY(), b.z); // konduğu yer
  const kilolar = [b.kilo]; o.sira = katar.liste.map((f) => ({ id: f.id, kilo: f.kilo, boy: f.uzunluk, ad: f.ad })); o.sirada = 1; o.takimda = 1 + o.sira.length;
  S.basari(); TIT.zafer(); S.saplak(1, o.balik?.olcek ?? 0.3);
  balik.modelAl(b);
  { const i = sahte() ? 0 : isirilan(); yemGitti(false, b);
    if (!sahte() && !deneme?.takimsiz && Math.random() < EK.igneRisk(cengel(), b.kilo)) { palaGitti(1, i); setTimeout(() => { S.uyari(); bildir(`İğnenin ucu açılmış, attın.${saglam() > 0 ? ` ${saglam()} iğnen duruyor.` : ''} Yem kutunun başında yenisini bağla.`, 4); }, 2600); } }
  if (katar.n) {
    const ek = katar.n; kilolar.push(...katar.kilolar);
    for (let i = 0; i < kilolar.length - 1; i++) yemGitti();
    setTimeout(() => bildir(`${['İkili', 'Üçlü', 'Dörtlü', 'Beşli', 'Altılı'][ek - 1] ?? 'Dolu'} çıktı! Her balığın kartı sırayla gelecek.`, 4), 1500);
  }
  const y = kayit.ekle(b.id, kilolar, { mera: secim.mera, yem: igneK(), zorluk: gercek() ? 3 : ayar.zorluk });
  { const [X, Z] = dunyaya(balik.tekne, b.x, b.z), c = ciftlikMi(b.id, mera(), X, Z); const yk = TURLER[b.id].yenmez; o.kasa = yk ? null : para.ekle(b.id, c, b.kilo); if (!yk) for (const e of o.sira) e.kasa = para.ekle(e.id, c, e.kilo); if (!o.kasa && !yk) bildir('Kasan doldu, bu balık satılamaz.', 4); }
  if (b.baba) OY.baba.tutuldu(secim.mera, b);
  OY.yarisma.balik(b.id, kilolar); OY.gorev.olay('balik', { t: b.id, kg: b.kilo, n: kilolar.length, gece: vakitAdi() === 'gece' });
  { const cayli = OY.gorev.cay > 0; if (cayli) OY.gorev.cay--; const s = para.ogren(y.puan * (cayli ? 1.2 : 1) * (OY.mangal.tokYe() ? 1.25 : 1)); if (s) setTimeout(() => { S.para(); bildir(`Seviye ${s}: ${unvan(s)}! Kaptan ${tl(odul(s))} harçlık verdi. Mağazada yeni ürünler olabilir.`, 6); kaptanDe2('seviye', 5, { ara: 1, gec: 2 }); }, 3500); }
  hatirla.tutulan(b, igneK(), y.ilkKez || y.turRekor);
  if (y.ilkKez || y.turRekor) gunlukYaz(b.id, { kg: b.kilo, cm: b.uzunluk, s: oyunSaati(), h: OY.hava.sis > 0.4 ? 'sisli' : OY.hava.yagmur > 0.2 ? 'yağmurlu' : OY.hava.bulut > 0.55 ? 'bulutlu' : 'açık', mera: secim.mera, yem: igneK(), z: Date.now() });
  o.ilkKez = y.ilkKez; o.yeniRekor = y.yeniRekor; o.puan = y.puan;
  b.mesgul = 'elde'; OY.bakHedef = -0.72;
  gec('guverte', { gerilim: 0, cirp: 0.25, zip: -1, kal: 0, boyG: (o.yol === 'el' ? o.ipBoy : ustte() ? null : o.ipUz) ?? null });
}

// Takımda birden çok balık varsa kart sırayla gelir: her biri için ayrı karar verilir. Hepsi zaten buzluktadır, yarıda kalsa da kaybolmaz
function kartBitti(b) {
  balik.yenile(b); o.balik = null; const e = o.sira?.shift();
  if (!e) return gec('hazir', { tepe: 0, dolum: 0 });
  Object.assign(o, { balik: balik.goster(e.id, e.kilo, e.boy, e.ad), kasa: e.kasa ?? null, ilkKez: false, yeniRekor: false, puan: 0, sirada: (o.sirada ?? 1) + 1 });
  o.balik.gosteri = false; OY.birakSor = 0; OY.birakIste = false; OY.HUD.olculuyor = false; S.cirpinti(0.12, 0); gec('tuttun', { gerilim: 0 });
}

// Misina boyu sabittir: kamış ucuyla balığın arası yalnız sarınca kısalır, kalama boşalınca uzar.
// Uç uzaklaşırsa balık peşinden gelir; çekilemeyen fark kamışı büker, fazlası kalamadan boşalır.
const ipYer = V();
const SARMA = 0.5; // balıklı oltada makara saniyede yarım-bir metre toplar: 40 metreden balık bir dakikaya yakın gelir
const ucYuk = (e) => Math.sin(0.52 + (e < 0 ? e * 0.029 : e * 0.014)); // kamış açısına göre ucun yüksekliği (boyun katı)
const agirMi = (b) => KG(b) > Math.min(misina().kg, kostek().kg) * 0.25;
const KACAN = new Set(['kos', 'salla', 'dal', 'kaya', 'kafes']);
function ipSabit(dt, cek, verir, asil = 0) {
  const b = o.balik, tepe = olta.uc;
  if (o.zip >= 0) { o.ipFark = 0; ipSes(0, dt); return; }
  if (o.faz === 'tasma') { // vuruş: misina uzamaz, kalkan uç balığı da kaldırır. Ağır balık geriden gelir, aradaki farkı kamış bükülerek taşır
    const u = ipYer.set(b.x, -o.dik, b.z).distanceTo(tepe), fark = u - (o.ipUz ??= u);
    if (fark > 0) { const k = Math.min(fark, 10 / (1 + KG(b) * 0.3) * (0.5 + fark * 1.5) * dt) / u; b.x += (tepe.x - b.x) * k; b.z += (tepe.z - b.z) * k; o.dik = Math.max(0.2, o.dik - (tepe.y + o.dik) * k); }
    o.ipFark = 0; o.ipAra = Math.max(0, fark); ipSes(0, dt); return;
  }
  const u = ipYer.set(b.x, -o.dik, b.z).distanceTo(tepe);
  o.ipUz ??= u;
  const onceki = o.ipUz;
  if (verir > 0 && u > o.ipUz) o.ipUz = Math.min(u, o.ipUz + verir * dt);
  let fark = u - o.ipUz;
  if (fark > 0) {
    const k = Math.min(fark, Math.max(6 / (1 + KG(b) * 0.12), asil * 1.5) * (1 + Math.max(0, fark - 0.3) * 3) * dt) / u; // ip uzamaz: fark büyüdükçe balık daha sert gelir
    b.x += (tepe.x - b.x) * k; b.z += (tepe.z - b.z) * k; o.dik = Math.max(0, o.dik - (tepe.y + o.dik) * k);
  } else if (cek) o.ipUz = Math.max(u, o.ipUz - 2.6 * sarGucu() * dt);
  if (fark < 0 && o.bos <= 0.05 && !(o.cekBirik > 0)) { // sarmadan boy kısalmaz: balık boşluğu kendi alır, önce dibe sonra açığa
    const once = o.dik, al = Math.min(-fark, 1.4 * dt); o.dik = Math.min(o.dik + al, Math.max(o.dik, dipDerin(b.x, b.z) - 0.2));
    if (!cek && !(o.gelis > 0) && KACAN.has(o.faz)) { const dx = b.x - tepe.x, dz = b.z - tepe.z, m = Math.hypot(dx, dz) || 1, y = Math.min(-fark - (o.dik - once), (1 + Math.min(2, KG(b) * 0.5)) * dt); if (y > 0) { b.x += dx / m * y; b.z += dz / m * y; } }
  }
  o.ipFark = Math.max(0, fark); o.ipAra = fark; o.ipYaz = o.ipUz;
  ipSes((o.ipUz - onceki) / Math.max(dt, 0.001), dt);
}
// Makara yalnız misina gerçekten uzarken döner ve öter: ses, boyun ölçülen artışıdır
function ipSes(artis, dt) {
  o.akis = (o.akis ?? 0) + (Math.max(0, artis) - (o.akis ?? 0)) * Math.min(1, dt * (artis > (o.akis ?? 0) ? 12 : 9));
  if (artis > 0) olta.bosalt(artis * dt);
  o.alis = o.akis > (o.alis ? 0.12 : 0.34);
  if (o.alis) bosalt(o.akis, dt, false, true);
}
function mucadele(dt, g) {
  const b = o.balik, m = Math.hypot(b.x, b.z) || 1, ux = b.x / m, uz = b.z / m, z = zorluk();
  const dayanim = Math.sqrt(Math.min(misina().kg, kostek().kg) / 6.5) * Math.sqrt(kamis().guc), yuk = yukO(b);
  if (b.disli && !cesit().celik && Math.random() < dt * ({ ince: 0.04, orta: 0.012 }[secim.kostek] ?? 0)) { S.kopma(); TIT.kopma(); return kacti(`${b.ad} dişiyle kösteği kesti. Kalın köstek tak.`, 'kostek'); }
  o.fazSure -= dt;
  if (o.fazSure < 0) {
    if (o.faz === 'kaya' && o.tehlike > 1.3) { S.kopma(); TIT.kopma(); return kacti('Misina kayada kesildi! Dalışta kamışı kaldırıp sar.'); }
    if (o.faz === 'kafes' && o.tehlike > 1.3) { S.kopma(); TIT.kopma(); return kacti('Balık kafes halatına dolandı! Kamışı kaldırıp sar.'); }
    fazSec();
    if (o.hal !== 'cekim') return;
  }
  const f = o.faz;
  const cek = g.r2 > 0.1 ? g.r2 : 0;
  const elEgim = g.egim; // oyuncunun kendi kaldırışı (kolay oyunun eklediği değil)
  // kamışı ileri uzatınca balık açıkta durur, ucu aşağı bastırınca bordanın dibine girer
  const [hx, hz] = bordaNoktasi(o.cephe, 0.9 * sinirla((elEgim + 20) / 30, 0, 1));
  o.sariyor = cek > 0;
  let yardim = false;
  if (sade()) { // kolay oyunda ince işi ve kayada kaldırmayı oyun yapar
    OY.kalamaAyari = 0.7;
    if (!g.yatis) { yardim = true; g.yatis = -o.yon * 9; g.kamisYan = -o.yon * 12; }
    if (cek && (f === 'kaya' || f === 'dal' || f === 'kafes')) { if (g.egim < 40) g.canli = false; g.egim = Math.max(g.egim, 40); }
  }
  const dik = g.egim > 15;
  // mücadele yukarı aşağı kurulur: kalkık kamış balığı döndürür. Yana yatırmak isteyene küçük artı, yanlış yanın cezası yok
  const karsi = yardim ? 1 : Math.max(0, sinirla(g.kamisYan / 40, -1, 1) * -o.yon, dik ? 0.65 : 0);
  // pompalama: kamışı kaldırınca balık gelir; indirirken çıkan boşluğu sararak almak gerekir
  const egimHedef = sinirla(g.egim, -40, 60);
  o.egimY ??= egimHedef;
  const eH = f === 'tasma' ? 420 / (1 + KG(b) * 0.25) : 110; // vuruşta el serbest: uçtaki ağırlık kadar yavaşlar
  const dE = sinirla(egimHedef - o.egimY, -110 * dt, eH * dt);
  const yuk0 = ucYuk(o.egimY);
  o.egimY += dE;
  const kamisHiz = dE / Math.max(dt, 0.001); // derece/sn
  let h = (ucYuk(o.egimY) - yuk0) * kamis().boy; // metre: ucun gerçekten aldığı yol
  let cekilen = 0;
  if (h > 0 && f !== 'zipla' && f !== 'tasma') {
    const al = Math.min(o.bos, h); o.bos -= al;
    cekilen = (h - al) * sinirla(1.15 - KG(b) * 0.05 - o.gerilim * 0.35, 0.25, 1) * (f === 'kos' ? 0.25 : 1);
    o.pompa = Math.min(2.6, o.pompa + cekilen);
    o.cekBirik = Math.min(1.5, (o.cekBirik ?? 0) + cekilen); cekilen = 0;
  } else if (h < 0) {
    const ver = Math.min(o.pompa, -h); o.pompa -= ver; o.bos += ver * (ipMi() ? 1 : 0.6); // misina boşluğun bir kısmını toparlar
  }
  const boyut = sinirla(0.75 + KG(b) * 0.06, 0.75, 1.35);
  // ufak balık olduğu yerde çırpınır, irisi sürükler
  const cekme = sinirla(Math.pow(KG(b) / 2, 0.7), 0.12, 1.7);
  const kuvvet = b.guc * (1 + 0.08 * katar.n) * boyut * (0.5 + 0.5 * o.dinc) * z.guc * 1.08;
  let ham = {
    tasma: 0.6 + cek * 0.2, kos: 0.7 * kuvvet + cek * 0.4, salla: 0.5 * kuvvet + cek * 0.28,
    dal: (dik ? 0.45 : 0.78) * kuvvet + cek * 0.28, zipla: 0.25 + cek * 0.8,
    kaya: (dik ? 0.62 : 0.5) * kuvvet + cek * 0.35, kafes: (karsi > 0.3 ? 0.66 : 0.5) * kuvvet + cek * 0.35,
    yorgun: 0.14 + cek * 0.4 + (dik ? 0.12 : 0),
  }[f];
  if (f !== 'zipla' && f !== 'tasma') ham *= 1 + sinirla(g.egim, -6, 50) * 0.006; // kamışı kaldırınca yük artar
  ham *= 0.55 + 0.45 * Math.min(1.15, cekme);
  ham *= (1 - 0.18 * karsi) / Math.sqrt(dayanim);
  ham += sinirla(kamisHiz, 0, 110) / 110 * 0.16; // sert asılınca yük biner
  // balık düz çekmez: bir yüklenir, bir soluklanır; yoruldukça soluklanma uzar
  const [nSure, nFark, kAralik, kSert] = DOVUS[b.id] ?? DOVUS.sargoz;
  if ((o.nefesSayac -= dt) < 0) { o.yuklu = !o.yuklu; o.nefesSayac = nSure * rastgele(0.5, 1.2) * (o.yuklu ? 0.4 + 0.6 * o.dinc : 1.6 - o.dinc); }
  o.nefes += ((o.yuklu ? 1 + nFark * (0.4 + 0.6 * o.dinc) : 1 - nFark) - o.nefes) * Math.min(1, dt * 5);
  const nefes = f === 'tasma' || f === 'zipla' ? 1 : o.nefes;
  ham *= nefes;
  // balık hep kaçmaz: arada oltaya doğru yüzer, yük düşer ve boşluk doğar. Dibe dalarken kamış daha çok bükülür, kol ağırlaşır
  if (o.gelis > 0) o.gelis = f === 'kos' || f === 'salla' ? o.gelis - dt : 0;
  else if ((o.gelisSayac = (o.gelisSayac ?? rastgele(4, 8)) - dt) < 0) { o.gelisSayac = rastgele(5, 11); if ((f === 'kos' || f === 'salla') && KG(b) > 0.35 && o.dinc > 0.2 && o.dik > 1) o.gelis = rastgele(0.5, 1.1); }
  const gelir = o.gelis > 0;
  if (gelir) ham *= 0.35;
  o.yonCek = (o.yonCek ?? 1) + ((gelir ? 0.4 : { dal: 1.3, kaya: 1.3, kafes: 1.15, kos: 1.08, yorgun: 0.85 }[f] ?? 1) - (o.yonCek ?? 1)) * Math.min(1, dt * 5);
  // Kalama: çekiş ayarı aşmadıkça makara kilitlidir, balık yalnız olduğu yerde dolanır ve yük ipe biner.
  // Aşınca diskler kayar, misina uzar. Kafa vuruşu yükü bir an büyütür: sınırdaki kalamayı kısacık kaydırır.
  ham += (o.tutma ?? 0) + (o.darbe = (o.darbe ?? 0) * Math.max(0, 1 - dt * 8));
  const esik = sinirla(OY.kalamaAyari * 1.07 * (0.6 + 0.4 * makine().drag), 0.04, 1.25);
  const kayma = Math.max(0, ham - esik), gerili = f !== 'tasma' && f !== 'zipla' && o.bos <= 0.05 && !((o.ipAra ?? 0) < -0.2); // ip sarkarken kalama dönmez
  o.kaySure = o.kayiyor ? (o.kaySure ?? 0) + dt : 0;
  o.kayiyor = gerili && ham > esik + (o.kayiyor ? (o.kaySure < 0.3 ? -0.2 : -0.05) : huy().kalk); // duran disk kayan diskten zor kalkar
  const hedef = ham - kayma * (0.8 - 0.5 * sinirla((OY.kalamaAyari - 0.72) / 0.16, 0, 1)); // sert kalama yükü yutmaz
  // ip esnemez: yük anında biner, boşalınca anında düşer. Misina ikisini de yumuşatır
  const gHedef = o.bos > (ipMi() ? 0.05 : 0.25) ? 0.03 : hedef;
  o.gerilim += (gHedef - o.gerilim) * Math.min(1, dt * (gHedef < o.gerilim ? (ipMi() ? 18 : 5) : (ipMi() ? 6 : 3)));

  let disari = { tasma: 0.4, kos: 2.3, salla: 0.4, dal: dik ? 0.3 : 1.1, zipla: 0.3, kaya: dik && cek ? 0.1 : 1.1, kafes: karsi > 0.3 && cek ? 0.2 : 1.4, yorgun: 0 }[f] * kuvvet * (1 - cek * 0.3) * nefes * nefes;
  disari *= gelir ? 0 : 0.6 * Math.pow(cekme, 1.4);
  if (o.kayiyor || !gerili) disari += Math.max(0, kayma - 0.03) * 4.5;
  if (o.kayiyor && kayma > 0 && !gelir && (f === 'kos' || f === 'dal')) disari = Math.max(disari, sinirla(0.3 + KG(b) * 0.8, 0.3, 0.8) * nefes); // gevşek kalamada küçük balık da misina alır
  const iceri = cek * Math.max({ tasma: 0, kos: 0.35, salla: 0.6, dal: dik ? 0.6 : 0.2, zipla: 0.3, kaya: dik ? 1.3 : 0.3, kafes: karsi > 0.3 ? 1.2 : 0.3, yorgun: dik ? 2.1 : 1.6 }[f], f === 'tasma' ? 0 : 1.6 * (1 - Math.min(1, cekme))) * (1 + 0.3 * Math.max(0, karsi)) * sinirla(0.2 + OY.kalamaAyari * 1.6, 0.25, 1) * sarGucu() * giysiEtki().sar
    * (1 - Math.min(0.85, kayma * 3)) * (o.yuklu ? 0.8 : 1.3)
    * sinirla(1.4 / (0.6 + KG(b) * 0.4), 0.45, 1.25) * (1 - 0.45 * o.dinc * Math.min(1, KG(b) / 2)); // diri iri balık zor gelir; makara boşalırken kol çevirmek misina toplamaz
  // boşluk varsa makara önce onu toplar; kaçan balık da boşluğu kendi alır
  let sarilan = 0;
  if (o.bos > 0) {
    sarilan = Math.min(o.bos, (cek * 1.9 * sarGucu() + disari) * dt);
    o.bos -= sarilan;
  }
  // iri, yüklü balık yalnız makarayla zor gelir: kaldır–sar gerekir
  const agirlik = sinirla(1.2 - o.gerilim * 0.75 - KG(b) * 0.05, 0.25, 1) * yorma(yuk, KG(b)) * (2 - sinirla(o.yonCek, 0.8, 1.3));
  const bosta = o.bos > 0.05;
  const net = disari - (bosta ? 0 : iceri * agirlik), tutuk = net > 0 && gerili && !o.kayiyor, bosDon = net > 0 && gerili && o.kayiyor; // kalama akarken kol boşa döner: misina ne toplanır ne ileri geri oynar
  const radyal = tutuk ? 0 : net > 0 && gerili ? Math.min(net, 0.25 + kayma * 9) : net;
  o.tutma = (o.tutma ?? 0) + ((gerili ? Math.min(0.32, Math.max(0, net - Math.max(0, radyal)) * 0.13) : 0) - (o.tutma ?? 0)) * Math.min(1, dt * 5); // tutulan balığın asılması
  if ((f === 'kaya' || f === 'kafes') && o.tehlike > 0.2) ipYiprat(EK.ipSurtme(ipMi(), dt)); // sürtünen ip incelir
  if (f === 'kaya' || f === 'kafes') o.tehlike += (f === 'kaya' ? !(dik && cek) : !(karsi > 0.3 && cek)) ? dt : -dt * 0.6;
  const yanHiz = o.yon * { tasma: 0, kos: 1.5, salla: 0.4, dal: 0.4, zipla: 0.6, kaya: 0.5, kafes: 1.6, yorgun: 0.2 }[f] * (1 - 0.5 * Math.max(0, karsi)) * cekme;
  // balık uzağa değil dibe kaçar: kaçışın çoğu derinliğe gider, yatayda sınırı aşamaz
  const tabanda = o.dik >= dipDerin(b.x, b.z) - 0.6;
  const uzaga = Math.hypot(b.x, b.z) < o.sinir ? disari * (tabanda ? 0.25 : 0.12) : 0;
  const vx = ux * uzaga - uz * yanHiz, vz = uz * uzaga + ux * yanHiz;
  b.x += vx * dt; b.z += vz * dt;
  o.dik = Math.min(o.dik + disari * 0.7 * dt, Math.max(o.dik, dipDerin(b.x, b.z) - 0.2));
  if (o.cekBirik > 0) { cekilen = Math.min(o.cekBirik, (0.9 + o.cekBirik * 1.5) * dt); o.cekBirik -= cekilen; } // uzun kamış sert kalksa da balık suda en çok birkaç m/sn gelir
  if (cekilen > 0 && !cek && o.ipUz != null) cekilen = Math.min(cekilen, Math.max(0, ipYer.set(b.x, -o.dik, b.z).distanceTo(olta.uc) - o.ipUz)); // balık ancak ucun kalktığı kadar gelir
  if (cekilen > 0) { // kaldırışla gelen yol
    const uzaklik = Math.hypot(b.x - hx, b.z - hz, o.dik) || 1, oran = Math.max(0, 1 - cekilen / uzaklik);
    b.x = hx + (b.x - hx) * oran; b.z = hz + (b.z - hz) * oran; o.dik *= oran;
  }
  if (gelir) { // boşluk, balığın sana yüzdüğü yol kadardır
    const yol = 0.9 * dt * Math.max(0, 1 - o.bos / 0.6), tam = ipYer.set(b.x, -o.dik, b.z).distanceTo(olta.uc) || 1, k = yol / tam;
    b.x += (olta.uc.x - b.x) * k; b.z += (olta.uc.z - b.z) * k; o.dik = Math.max(0.3, o.dik - (olta.uc.y + o.dik) * k); o.bos += yol;
  }
  // sarılan misina hem yatay mesafeyi hem derinliği azaltır
  const yatay = Math.hypot(b.x - hx, b.z - hz), giris = bosDon ? 0 : gercek() ? Math.min(iceri * agirlik * SARMA, TUR.balikliSarma(KG(b)) * sarGucu() * cek * (f === 'yorgun' ? 1.25 : 1)) : iceri * agirlik * SARMA * 1.35; // 1.35: kalama akarken toplanmayanın karşılığı, kavga süresi değişmesin
  if (yatay > 0.4) {
    const oran = Math.max(0, 1 - (bosta ? 0 : giris) * dt / Math.hypot(yatay, o.dik));
    b.x = hx + (b.x - hx) * oran; b.z = hz + (b.z - hz) * oran; o.dik *= oran;
  } else o.dik -= (bosta ? 0 : giris) * dt;
  const batis = { tasma: 0, kos: 1.2, salla: 0.5, dal: dik ? 0.3 : 1.8 * kuvvet, zipla: 0, kaya: dik && cek ? -0.2 : 1.4, kafes: 0.8, yorgun: cek || dik ? -0.3 : 0 }[f];
  o.dik = sinirla(o.dik + batis * Math.min(1, cekme) * dt, f === 'yorgun' || (cek && yatay < 1.5) ? 0 : 0.3, dipDerin(b.x, b.z) - 0.2);
  // kamış ucu nereye giderse balık da arkasından, ağır ağır gelir (dinç balık daha az uyar)
  const tepe = olta.uc;
  if (o.ucOnce && !bosta) { const uy = 1 - 0.65 * o.dinc; o.tx += sinirla(tepe.x - o.ucOnce.x, -0.3, 0.3) * uy; o.tz += sinirla(tepe.z - o.ucOnce.z, -0.3, 0.3) * uy; }
  o.ucOnce = { x: tepe.x, z: tepe.z };
  const akis = Math.min(1, dt * 2.5);
  b.x += o.tx * akis; b.z += o.tz * akis; o.tx -= o.tx * akis; o.tz -= o.tz * akis;
  if (yatay < 1.6 && o.dik < 1) { const y = Math.min(1, dt * 1.2 * (1 - 0.6 * o.dinc)); b.x += (hx - b.x) * y; b.z += (hz - b.z) * y; } // yüzeydeki balık kamışın açısına göre açılır
  o.sariyor = cek > 0 && !tutuk; // kilitlenen kolu balık çevirtmez
  const uzOnce = o.ipUz;
  ipSabit(dt, cek && !tutuk && !bosDon, Math.max(0, radyal), disari);
  const toplanan = cek ? Math.max(sarilan, (uzOnce ?? o.ipUz) - o.ipUz) / dt : 0; // kol, gerçekten toplanan misina kadar döner
  cepheKisit(b, o.cephe);
  { const y = f === 'yorgun' && cek ? Math.atan2(uz, -ux) : Math.atan2(-vz, vx || ux), k = Math.atan2(Math.sin(y - b.aci), Math.cos(y - b.aci)); b.aci += k * Math.min(1, dt * 7); } // gövde bir anda değil dönerek yön değiştirir
  b.hiz = f === 'kos' ? 3 : 1;
  if (toplanan > 0.02) sar(toplanan, dt);
  o.dinc = Math.max(0, o.dinc - dt * (f === 'yorgun' ? 0.004 : 0.011 + o.gerilim * 0.032) * z.dinc * yorma(yuk, KG(b)) * (bosDon ? 1.9 : 1) * Math.max(0.92, Math.sqrt(kamis().guc)) / (b.guc * (1 + 0.12 * katar.n) * (gercek() ? 1 / (0.45 * TUR.yorulma(KG(b))) : 0.5 + 0.75 * iriKilo(KG(b)))));
  if (cek === 0 && o.gerilim < 0.2) o.dinc = Math.min(1, o.dinc + dt * (gercek() ? 0.006 : 0.03)); // boş bırakırsan toparlanır

  const yuzey = f === 'zipla' ? -0.2 : -o.dik;
  b.y += (yuzey - b.y) * Math.min(1, dt * 4);
  const model = balik.modelAl(b);
  b.savrul = Math.max(0, (b.savrul ?? 0) - dt * (1.7 - Math.min(0.9, b.olcek))); if (b.y < -0.5) b.savrul = 0;
  if (gercek() && b.y > -0.35 && !(o.zip >= 0)) { const k = cirpin(b, dt, Math.max(0.15, o.dinc), false); if (cirp.acik) { b.savrul = Math.max(b.savrul, k * 0.8); b.faz += dt * k * kuyrukHz(b) * 5; } if (cirp.basladi) yuzeyCirpin(b, 0.25 + k * 0.6 + 0.3 * o.dinc); } // yüzeye gelen balık kısa kısa köpürtür, yorulunca yan yatar
  model.rotation.order = 'YZX'; model.rotation.x += ((gercek() ? (b.y > -0.35 ? sinirla((0.45 - o.dinc) / 0.35, 0, 1) * 1.3 : 0) : b.y > -0.2 && o.dinc < 0.12 ? 0.9 : 0) + Math.sin(b.faz * 0.5) * 0.7 * b.savrul - model.rotation.x) * Math.min(1, dt * (b.savrul > 0.05 ? 14 : 2)); // yan yatar, çırpınırken bir o yana bir bu yana döner
  if (o.zip >= 0) {
    o.zip += dt;
    const p = o.zip / 0.9;
    const cik = Math.min(1, p / 0.35), yay = Math.sin(Math.min(1, p) * Math.PI) * (0.5 + b.olcek) - 0.2;
    b.y = (o.zipY ?? -0.2) + (yay - (o.zipY ?? -0.2)) * cik * cik * (3 - 2 * cik); // bulunduğu yerden hızlanarak sudan çıkar
    model.rotation.z = (0.5 - p) * 2.2;
    if (p >= 1) { o.zip = -1; b.y = -0.4; model.rotation.z = 0; su(1.2); TIT.sicra(); }
  }
  const iri = sinirla(KG(b) / 4, 0.15, 1);
  if (f !== 'zipla' && f !== 'tasma' && (o.vurusSayac -= dt) < 0) {
    const sallar = f === 'salla' || f === 'dal';
    const guc = sinirla(kSert * (sallar ? 1 : 0.55) * (0.35 + 0.65 * iri) * (0.45 + 0.55 * o.dinc) * rastgele(0.6, 1.25) * (o.seri > 0 ? 0.8 : 1) * (gelir ? 0.3 : 1), 0.08, 1);
    // vuruşlar eşit aralıklı değildir: bazen üst üste iner, bazen uzun susar
    const sr = huyBul(b).seri; if (o.seri > 0) o.seri--; else if (Math.random() < sr[0]) o.seri = 1 + Math.floor(Math.random() * sr[1]);
    o.vurusSayac = kAralik * (o.seri > 0 ? rastgele(0.25, 0.45) * sr[2] : rastgele(0.8, 2)) * (sallar ? 0.65 : 1.5);
    S.kafa(guc);
    o.kafaG = guc; titret([0.1 + guc * 0.9, 0.04 + guc * 0.12, 0.04 + guc * 0.06], [guc * 0.6, 0, 0.05, 0.12]);
    o.darbe = Math.max(o.darbe ?? 0, guc * (sallar ? 0.3 : 0.16) * Math.min(1, cekme));
    o.gerilim = Math.min(1, o.gerilim + guc * (sallar ? 0.17 : 0.06) * (ipMi() ? 1 : 0.6)); o.vurdu = 0.07 + guc * 0.11;
    yuzeyCirpin(b, 0.35 + guc * 0.4); if (f === 'salla') b.aci += rastgele(-1, 1);
  }
  o.vurdu = (o.vurdu ?? 0) - dt;

  yem.set(b.x, Math.max(0, b.y), b.z);
  o.derin = o.dik;
  OY.izSayac -= dt;
  if (OY.izSayac < 0) {
    if (b.y > -1.5) dunya.halkaEkle(b.x, b.z, f === 'kos' ? 1.2 : 0.7, 1.4);
    else dunya.halkaEkle(b.x, b.z, 0.3, 0.9);
    OY.izSayac = f === 'kos' || f === 'salla' ? 0.2 : 0.5;
  }

  if (sade()) o.gerilim = Math.min(o.gerilim, 0.9); // kolay oyunda misina kopmaz
  const G = sinirla(o.gerilim, 0, 1);
  if (f !== 'tasma') { const kr = ekipYuk(KG(b) * (0.6 + 0.35 * b.guc) * (0.25 + 0.9 * G) * (gelir ? 0.3 : 1), dt, o.kayiyor && cek > 0.3); if (kr) return parcaKirildi(kr); }
  o.asiri = G > 0.93 ? o.asiri + dt : Math.max(0, o.asiri - dt * 0.6);
  if (o.asiri > 0.5 && !o.kalUyari && OY.kalamaAyari > 0.5) { o.kalUyari = true; bildir('Balık çok yükleniyor: kalamayı gevşet, ip kopacak!', 2.5); }
  if (f !== 'tasma') {
    if (yuk > 1 && !o.yukUyari && (o.yukT = (o.yukT ?? 0) + dt) > 2) { o.yukUyari = true; bildir(sade() ? (yuk > 1.6 ? 'Bu balık takımına göre çok iri! Kaçarken sarma, yorulmasını bekle.' : 'Balık iri: kaçarken sarmayı bırak, yorulunca sar.') : yuk > 1.6 ? 'Bu balık takımına göre çok iri! Kalamayı gevşet, acele etme.' : 'Balık iri, takımın sınırında: kalamayı gevşek tut, yorarak getir.', 4); }
    if (Math.random() < dt * sevKat('kopma') * kopmaHizi(yuk, G, o.dinc, sade())) {
      const h = guc4(), kg = `${b.kilo.toFixed(1)} kg ${b.ad}`;
      S.kopma(); TIT.kopma();
      return kacti(h.halka === 'igne' ? `${kg}: iğne açıldı! Bu balığa daha kalın iğne gerek.` : h.halka === 'kamis' ? `${kg}: kamış bu balığı döndüremedi, iğne açıldı! Daha güçlü kamış gerek.` : h.halka === 'makine' ? `${kg}: makine yükü taşıyamadı, ip koptu! Daha büyük makine gerek.` : `${kg} ${h.halka === 'kostek' ? 'kösteği' : h.ad === 'ip' ? 'ipi' : 'misinayı'} kopardı! Bu balığa daha kalını gerek.`, h.halka === 'kostek' ? 'kostek' : h.halka === 'misina' ? 'ip' : ['igne', 'kamis'].includes(h.halka) ? 'igne' : undefined);
    }
  }
  const bosluklu = o.bos > (cek ? 0.5 : 0.12) * (ipMi() ? 1 : 2); // sarıyorsan küçük boşluk bağışlanır
  // kamışı sarmadan hızlı indirince ip bir an boşa düşer: iğne zayıfsa balık atabilir (az ama gerçek ihtimal)
  if (o.palaT > 0 && o.gerilim > 0.35 && (o.palaT -= dt) <= 0) { S.catirti?.(0.5, true); TIT.kopma(); return kacti(`İğne çat diye kırıldı! ${cengel().k < 3 ? 'Karbon çelik iğne daha sağlamdır.' : 'Şanssızlık, en sağlamı da bazen kırılır.'}`, 'igne'); }
  if (gercek()) { if (f !== 'tasma' && Math.random() < dt * TUR.atma(b.id, o.yer, { bos: o.bos, gerilim: G, faz: f, damakli: !sahte() && !!cengel().kendi }) * (sade() ? 0.5 : 1) * sevKat('kacma')) return kacti(o.bos > 0.35 ? 'Misina boşaldı, balık iğneyi attı. Kamışı indirirken sar.' : o.yer === 'dudak' ? `İğne dudağı yırttı, balık kurtuldu (${agizSoz(b.id)}).` : f === 'salla' ? 'Kafa atarken iğneyi attı.' : 'İğne deliği büyüdü, balık kurtuldu.'); }
  else if (!sade() && f !== 'tasma' && o.bos > (ipMi() ? 0.3 : 0.55) && Math.random() < dt * 0.11 * (1.15 - o.igne) * boslukKat() * z.bosluk) return kacti('Boşa düşen ipte iğne gevşedi, balık attı. Kamışı indirirken sar.');
  o.gevsek = f !== 'tasma' && (bosluklu || (G < 0.22 * sinirla(cekme, 0.3, 1) && !cek && !o.kayiyor)) ? o.gevsek + dt * (bosluklu ? 1.6 : 1) * (0.5 + 0.5 * boslukKat()) : Math.max(0, o.gevsek - dt * 1.5);
  if (bosluklu && (o.bosUyari -= dt) < 0) { bildir(gelir ? 'Balık sana doğru yüzüyor: boşluğu sar!' : 'Misina boşaldı! R2 ile sar.', 1.2); o.bosUyari = 2.5; }
  if (o.asiri > z.kopma * dayanim * misina().esnek / Math.sqrt(Math.max(1, yuk))) { S.kopma(); TIT.kopma(); return kacti('Misina koptu! Kalamayı gevşet, kırmızıda R2’yi bırak.'); }
  if (o.gevsek > (1.5 + o.igne * 3.5) * (sade() ? 3 : 1) / Math.max(0.35, z.bosluk)) return kacti('Misina boş kaldı, iğne ağzından çıktı.');
  { const kalan = ipM() - Math.hypot(m, o.dik); // makaranın dibi görünürse ip düğümden gerilir ve kopar
    if (kalan < 15 && !o.dipUyari) { o.dipUyari = true; S.uyari(); bildir('Makaranın dibi göründü! Kalamayı sık, balığı çevir.', 3); }
    if (kalan < 0.5) { S.kopma(); TIT.kopma(); return kacti(`Makaradaki ${ipM()} metre ip bitti, takım yüke dayanmadı! ${sade() ? 'Bu balığa daha uzun ip, daha büyük makine gerek.' : 'Kalamayı daha erken sık ya da uzun ip sardır.'}`); } }
  if (!model.userData.igne) igneGoster(model, b, o.yer);
  // yanaşan balıkta seçim oyuncunundur: kepçe ya da kamışla kaldırma. Sarmak yalnız balığı yüzeyde tutar
  o.kepce = Math.hypot(b.x - hx, b.z - hz) < (o.kepce ? 2.1 : 1.6) && o.dik < (o.kepce ? 1.1 : 0.8) && f !== 'zipla';
  if (!o.kepce) { o.secT = 0; o.kaldirHazir = false; } else { o.secT = (o.secT ?? 0) + dt; if (elEgim <= 22) o.kaldirHazir = true; }
  if (o.kepceT != null) return kepceTut(dt);
  if (o.kepce && o.dinc > (gercek() && KG(b) < 0.35 ? 2 : 0.4)) { fazSec('kos'); bildir('Tekneyi gördü, yeniden kaçıyor!', 2); }
  else if (o.kepce && o.kaldirHazir && o.secT > 0.5 && elEgim > 30) return kaldir(ustte() ? 'ust' : 'el');
  // yüzeye gelmiş balığı sarmayı sürdürmek ya da kısa misinayla kamışı kaldırmak sudan çıkarır
  else if (o.kepce && o.secT > 0.8 && o.dik < 0.35 && !agirMi(b) && (cek || o.ipFark > 0.12) && (o.cikT = (o.cikT ?? 0) + dt) > 0.35) { o.cikT = 0; return kaldir(ustte() ? 'ust' : 'el'); }
  else if (o.kepce && cek && o.secT > 1.5 && agirMi(b) && !o.agirDe) { o.agirDe = true; bildir(ustte() ? 'Kepçe buradan yetişmez. Aşağıdaki arkadaşın kepçeyi uzatsın ya da kamışla kaldırmayı dene.' : 'Ağır balık sarmakla sudan çıkmaz: kepçeyi al ya da kamışla kaldırmayı dene.', 3.5); }
  else if (o.kepce && g.onay && ustte()) return kaldir('ust'); // üst kattan kepçe yetişmez: ya kamışla kaldırılır ya aşağıdaki arkadaş uzatır
  else if (o.kepce && !ustte() && (g.onay || (sade() && cek && o.secT > 3))) { // kolay oyunda sarmayı sürdürürsen kepçe kendiliğinden gelir
    o.yardim = null; o.kepceT = 0; o.kepceKac = 0; S.savurma(0.2); titret([0.2, 0.3, 0.08]); bildir('Kepçe suda: misinayı gergin tut, balık ağza giriyor.', 1.8); }

  // gergin misina ıslığı
  if (G > 0.6 && (o.gic -= dt) < 0) { S.vinlama(G); if (G > 0.85) S.gicirti(); o.gic = 0.22; }
}

// vites yok: gaz kolu çubuğu (tuşta basılı tutmayı) ağır ağır izler, tekne de gaza ağır ağır uyar
let gazKolu = 0, motorSes = 0;
let hizliSinif = false;
// demir motorlu ırgattan: kamaradaki düğmeden, dümenden ya da ırgatın yanından basınca zincir yavaşça iner ya da sarılır
const demirde = () => o.hal === 'hazir' && !OY.dumen && !OY.sefer.bagli && !OY.sefer.suruyor && !yuksekte() && !karada(konum.x, konum.z) && onumde(IRGAT.x, IRGAT.z, 1.5, 9);
const dumende = () => !yuksekte() && !karada(konum.x, konum.z) && Math.hypot(konum.x, konum.z - DUMEN.goz) < 1.3;
const konsolda = () => !OY.sefer.suruyor && !yuksekte() && (OY.dumen || !karada(konum.x, konum.z) && kamarada(konum.x, konum.z) || dumende());
let kapiYani = false, demirYani = false, dumenYani = false, irgatSes = 0, demirBen = false;
function demirVer(v, k) { OY.demirli = v; OY.tekneEl = OY.zaman; OY.oda.olay({ ne: 'demir', v, k: k ? 1 : 0 }); }
function irgatAdimi(dt, g) {
  if (g.demir) {
    if (OY.sefer.bagli) { if (konsolda()) kapiVer(!kara.kapali); else if (!karada(konum.x, konum.z)) bildir('Kapı düğmesi kamarada.', 2.5); }
    else if (demirde() || konsolda()) irgatDugme();
    else if (!OY.sefer.suruyor) bildir('Demir düğmesi kamarada, dümenin yanında.', 2.5);
  }
  // iskeleden gelen kapalı kapıda kalmaz: yaklaşınca açılır
  if (kara.kapali && (!OY.sefer.bagli || karada(konum.x, konum.z) && Math.hypot(konum.x - 4.2, konum.z - 2.5) < 2)) OY.sefer.bagli ? kapiVer(false) : (kara.kapali = false);
  if (OY.dumen && OY.demirli && !OY.sefer.bagli && !OY.sefer.suruyor && Math.abs(gazKolu) > 0.05) OY.izin.demirCek(); // sürerken biri demir atmışsa ırgat çeker
  { const a = demirde() || !OY.sefer.bagli && !OY.dumen && konsolda(), b = !OY.dumen && dumende(), c = OY.sefer.bagli && !OY.sefer.kalkiyor && !OY.dumen && konsolda(); if (c !== kapiYani) document.body.classList.toggle('kapida', kapiYani = c); if (a !== demirYani) document.body.classList.toggle('demirde', demirYani = a); if (b !== dumenYani) document.body.classList.toggle('dumende', dumenYani = b); }
  const ne = capaAdim(dt, OY.demirli && !OY.sefer.bagli, dipDerin(0.26, -9.24)), uz = Math.hypot(konum.x - IRGAT.x, konum.z - IRGAT.z), yakin = 1 / (1 + uz * 0.35);
  if (zincir.h && (irgatSes -= dt) < 0) { irgatSes = zincir.h > 0 ? 0.1 : 0.15; S.irgat(yakin, zincir.h < 0); if (demirBen && uz < 1.8) titret([0.22, 0.1, 0.08]); }
  if (ne === 'su') { dunya.sicrat(0.26, -9.24, 0.5); S.sicrama(0.4 * yakin, 0); }
  if (ne === 'dip' || ne === 'yerinde') { if (demirBen) bildir(ne === 'dip' ? 'Demir tuttu. Tekne ağır ağır başını akıntıya verir.' : 'Demir yukarıda: tekne akıntı ve rüzgârla sürüklenir.', 3); demirBen = false; }
}
function irgatDugme() {
    if (OY.sefer.bagli || OY.sefer.suruyor) return; if (balikta()) return bildir('Önce balığı al.', 2);
    if (!OY.demirli && Math.abs(OY.gemiHiz) > 1.2) return bildir('Önce yavaşla, sonra demir at.', 2.5);
    demirVer(!OY.demirli); demirBen = true; S.secim(); bildir(OY.demirli ? 'Irgat demiri bırakıyor.' : 'Irgat demiri çekiyor.', 2.5);
}
// iskele kapısı: bağlanınca kendiliğinden açılır, kamaradan kapatılıp açılabilir; herkeste birlikte
function kapiVer(v, herkese = true, ad = '') {
  if (!OY.sefer.bagli || OY.sefer.kalkiyor || v === kara.kapali) return; kara.kapali = v; S.secim(); if (herkese && OY.oda.acik) OY.oda.olay({ ne: 'sefer', t: 'kapi', v: v ? 1 : 0 });
  bildir((ad ? ad + ' kapıyı ' : 'Kapı ') + (v ? (ad ? 'kapattı.' : 'kapanıyor.') : (ad ? 'açtı.' : 'açılıyor.')), 2.5);
}
let demirle = null;
const misinaSuda = () => ['suzul', 'bekle', 'vurdu', 'cekim'].includes(o.hal) || OY.oda.acik && OY.oda.kisiler.some((k) => k.id !== OY.oda.kimlik && OY.oda.durumu(k.id)?.suda);
function demirAdimi(dt) {
  demirle ??= demirleKur({ tekne: balik.tekne, oynat: tekneOynat, guc: () => akintiGucu() + ruzgar.g * 0.7, oltada: misinaSuda });
  demirle.adim(dt, OY.demirli && zincir.tutuyor && !OY.sefer.bagli && !OY.sefer.suruyor && !OY.gemiHiz, OY.oda.yonetir);
}
let dayali = 0; // önü kapalıyken gaza basılan süre
function tekneSur(dt, g) {
  // gerçek sürüş: ileri/geri gaz, dümen yalnız tekne yol alırken döndürür, durmak zaman alır
  const [x, y] = g.git, surus = OY.dumen && o.hal === 'hazir';
  const has = ayar.gazHas ?? 1, kivrak = 1 - 0.3 * Math.min(1, Math.abs(OY.gemiHiz) / EN_HIZ); // hassasiyet: çubuğun başındaki gaz ve teknenin gaza uyma çabukluğu
  const kol_ = surus && Math.abs(y) > 0.12 ? Math.sign(-y) * Math.min(1, (Math.abs(y) - 0.12) / 0.83) : 0;
  gazKolu += sinirla(kol_ - gazKolu, -dt * (gazKolu > 0 ? 1.1 : 0.6), dt * (gazKolu < 0 ? 1.1 : 0.42 * has)); if (!surus) gazKolu = 0;
  const gaz = Math.abs(gazKolu) > 0.01 ? Math.sign(gazKolu) * Math.abs(gazKolu) ** (1.5 / has) : 0, kirma = surus && Math.abs(x) > 0.1 ? sinirla(x, -1, 1) : 0;
  S.motor(motorSes = OY.sefer.suruyor ? 0.15 + Math.min(1.4, Math.abs(OY.gemiHiz) / 8 + Math.abs(gemi.a) * 0.3) : OY.dumen ? 0.15 + Math.abs(gazKolu) * 0.5 + Math.min(1, Math.abs(OY.gemiHiz) / EN_HIZ) * 0.8 : OY.oda.surucu || OY.sefer.suruyor || Math.abs(OY.gemiHiz) > 0.5 ? 0.15 + Math.min(1.4, Math.abs(OY.gemiHiz) / 8) : OY.izin.motor ? 0.13 : 0);
  if (OY.sefer.bagli) { if (kol_ && !OY.sefer.kalkiyor) OY.sefer.kalk(); if (OY.oda.yonetir) OY.gemiHiz = OY.donHizi = 0; return; }
  if (OY.sefer.suruyor) return; // kaptan sürüyor
  if (!OY.oda.yonetir) return; // hız ve yer dümendekinden gelir
  OY.gemiHiz = gemiSur(OY.gemiHiz, gaz, dt, { has, guc: OY.kira.t.hiz * (OY.hasar?.guc ?? 1), tut: zincir.tutuyor || zincir.s > 0.4 && !!gaz, bos: !OY.dumen }); // ağır gövde: hız birikir, gaz kesilince süzülür; demir toplanmadan yol alınmaz
  // ağır tekne dümene gecikerek uyar, dümen bırakılınca biraz daha savrulur; keskin dönüş yolu keser
  OY.donHizi += (-kirma * 0.38 * kivrak * sinirla((OY.gemiHiz + Math.max(0, gaz) * 0.9) / 2.5, -1, 1) - OY.donHizi) * Math.min(1, dt * 1.4); // gaz verince pervane suyu dümeni besler: tekne yavaşken de döner
  OY.gemiHiz *= 1 - Math.min(0.5, Math.abs(OY.donHizi) * 0.5 * dt);
  if (!OY.gemiHiz && Math.abs(OY.donHizi) < 0.004) { OY.donHizi = 0; return; }
  const dh = OY.donHizi * dt, [dX, dZ] = don(0, -OY.gemiHiz * dt, balik.tekne.h + dh);
  if (tekneOynat(dX, dZ, dh) || dh && tekneOynat(dX, dZ, 0)) { dayali = Math.max(0, dayali - dt * 0.5); return; }
  if (Math.abs(gaz) > 0.2 && (dayali += dt * 2) > 5) { dayali = 0; bildir(gaz > 0 ? 'Önün kapalı. Önce geri al, sonra dümeni kır.' : 'Arkan kapalı, ileri git.', 3); }
  const deger = Math.abs(OY.gemiHiz), sert = Math.min(1, deger / 4), yer = dunya.carpmaYeri({ x: balik.tekne.x + dX, z: balik.tekne.z + dZ, h: balik.tekne.h + dh });
  if (yer.pay <= 0) { OY.gemiHiz *= Math.max(0, 1 - dt * 3); OY.donHizi *= 0.9; if (deger > 1 && OY.zaman - sinirSoz > 6) { sinirSoz = OY.zaman; bildir('Avlağın sınırı. Dümeni geri kır.', 2.5); } return; } // çarpma değil, su bitti // yavaş değince usturmaça yumuşatır, hızlı gelince çarpar
  OY.gemiHiz = deger > 1 ? -OY.gemiHiz * 0.15 : 0; OY.donHizi *= 0.3; gemi.a = 0;
  if (deger > 0.3 && deger <= 1) { S.carpma(0.1); titret([0.15, 0.1, 0.12]); }
  if (deger > 1) { S.carpma(sert); titret([sert, sert, 0.3]); if (!hasarYaz(yer, sert)) bildir('Çarptın! Geri al, sonra dümeni kır.', 2); }
}
let sinirSoz = -9;
// çarpan öder: parası yetmezse kaptan üstünü tamamlar, borç yazılmaz
function hasarYaz(yer, sert) {
  if (!OY.hasar?.carp(yer, sert, OY.zaman, { s: Math.round(sert * 100) / 100 })) return false;
  const f = Math.min(hasarTl(sert), Math.floor(para.tl)); if (f > 0) para.harca(f);
  bildir(`${sert > 0.7 ? 'Sert çarptın, borda göçtü!' : 'Çarptın, borda çizildi!'} Tekne %${Math.round(OY.hasar.d)}. ${f > 0 ? `Kaptan tamir için ${tl(f)} aldı.` : 'Paran yok, tamir kaptandan.'}`, 4.5); return true;
}

function guncelle(dt, g) {
  o.t += dt; if (o.hal !== 'bekle') o.hizli = false; if (hizliSinif !== !!o.hizli) document.body.classList.toggle('hizlisar', hizliSinif = !!o.hizli);
  o.sariyor = false; // yalnız o karede sarılıyorsa makara döner
  o.tasma = Math.max(0, o.tasma - dt * 1.3);
  let sagTetik = tetik.bos(), solTetik = tetik.bos(), isik = [0, 90, 255], sol = 0, sag = 0;
  if (OY.dumen && !OY.oda.dumendeyim) { OY.dumen = false; bildir(`Dümene ${OY.oda.surucu || 'başkası'} senden önce geçti.`, 3); }
  if (OY.dumenIste) { OY.dumenIste = false; if (!OY.dumen) g.dumen = true; }
  if (OY.yemAc && OY.seciciAcik && g.dumen) { OY.yemAc = false; g.dumen = g.egil = false; S.secim(); } // ◯ önce yem kutusunu kapatır; dümen ve eğilme bakışı görmez
  if (g.egil && !(OY.seciciAcik && g.egil !== 2) && !OY.menuAcik && !arayuzAcik() && !OY.yemleme.acik && performance.now() - geriAn.t > 400 && (g.egil === 2 || (!OY.dumen && !dumende()))) { if (g.egil !== 2) g.dumen = false; egilCevir(); }
  egilGuncelle(dt);
  if (g.dumen && !OY.dumen && karada(konum.x, konum.z)) { g.dumen = false; bildir('Önce tekneye bin.', 2); }
  if (g.dumen && !OY.yemleme.acik && !OY.dumen && o.hal === 'hazir' && OY.oda.surucu) { g.dumen = false; bildir(`Dümende ${OY.oda.surucu} var. Bırakınca geçebilirsin.`, 3); }
  if (g.dumen && !OY.dumen && yuksekte()) { g.dumen = false; bildir(`Dümen kamarada, önce güverteye ${konum.kat < 0 ? 'çık' : 'in'}.`, 2.5); }
  if (g.dumen && !OY.dumen && o.hal === 'hazir' && !OY.yemleme.acik && !arayuzAcik() && !dumende()) { g.dumen = false; bildir('Dümen kamarada, önüne geç.', 2.5); }
  if (g.dumen && !OY.dumen && !OY.yemleme.acik && o.hal === 'hazir' && !OY.izin.iste()) { g.dumen = false; S.secim(); } // önce kaptandan izin
  if (g.dumen && !OY.yemleme.acik && (o.hal === 'hazir' || OY.dumen)) { sandalye.kalk(); sandalye.birak(); OY.dumen = !OY.dumen; if (OY.dumen) { OY.oda.dumenAl(); OY.sefer.iptal(); OY.izin.gecti(); } else OY.oda.dumenBirak(); if (OY.dumen) { bakis.yaw = 0; bakis.pitch = -0.17; OY.basYaw = 0; } S.secim(); bildir(OY.dumen ? 'Dümendesin: sol çubuk / WASD ile gez, ◯ / T ile oltaya dön.' : 'Dümeni bıraktın.', 3.5); }
  tekneSur(dt, g);
  surukle(dt); irgatAdimi(dt, g); demirAdimi(dt);
  if (kovam.elde && (OY.dumen || o.hal !== 'hazir')) kovam.birak(true);
  if (o.hal !== 'hazir') elVer(false); else if (OY.dumen) elVer(true);
  const yemlenir = !OY.menuAcik && !OY.dumen && !(OY.sefer.bagli && karada(konum.x, konum.z)) && !['cekim', 'kaldir', 'guverte', 'tuttun', 'vurdu'].includes(o.hal), oltaSuda = o.hal === 'bekle' || o.hal === 'vurdu';
  if (OY.yemleme.acik) klavye.delete('bas:Enter');
  if (OY.yemleme.acik && klavye.has('bas:Escape')) g.dumen = true;
  OY.yemleme.guncelle(dt, g, { olur: yemlenir, iptal: g.menu, x: oltaSuda ? yem.x : konum.x, z: oltaSuda ? yem.z : konum.z, suda: oltaSuda, hiz: OY.gemiHiz, ok: ['hazir', 'bekle'].includes(o.hal) && !OY.dumen });

  { const onc = OY.seciciAcik; const goz = o.hal === 'hazir' && kutuyaBakiyor(); if (OY.yemAc && (o.hal !== 'hazir' || !goz && OY.zaman > OY.yemAcT || klavye.has('bas:Escape') || g.dumen)) { OY.yemAc = false; g.dumen = g.egil = false; } OY.seciciAcik = goz && OY.yemAc;
    if (OY.seciciAcik && !onc && !sahte() && !para.yem(secim.yem)) { const k = yemDizi()[0]; if (para.yem(k) > 0) { secim.yem = k; secimSakla(); } } } // biten yem seçili gelmez
  if (!OY.igne && OY.yemli && !sahte() && (OY.ig.length !== kanca() || (eksik() && OY.ig[OY.ig.length - 1] > 0))) { OY.ig = Array(kanca()).fill(1); OY.ig.fill(0, saglam()); igHesap(); }
  if (OY.igne) { OY.igne.s = Math.max(0, OY.igne.s - (YEM_KAYIP[OY.igne.k] ?? 4) * dt / SAAT_SN * (oltaSuda ? 3 : 1)); // suda yem çabuk solar
    if (oltaSuda && !sahte() && OY.yemli && OY.igne.k === 'hamur') { for (let i = 0; i < OY.ig.length; i++) if (OY.ig[i] > 0) OY.ig[i] = Math.max(0, OY.ig[i] - dt / SAAT_SN); igHesap(); } // hamur suda ağır ağır dağılır
    else if (oltaSuda && !sahte() && OY.yemli) { const h = dt / (1500 * yemDayan()); for (let i = 0; i < OY.ig.length; i++) if (OY.ig[i] > 0) OY.ig[i] = Math.max(0, OY.ig[i] - h); igHesap(); } // tuzlu su her yemi yumuşatır
    if (o.hal === 'hazir' && !OY.menuAcik && !sahte() && OY.ig.length !== kanca()) { // takım değişti: artan yem kutuya döner, yeni iğneler boş gelir
      const fazla = OY.ig.slice(kanca()).filter((x) => x > 0.8).length; if (fazla) para.yemEkle(OY.igne.k, fazla, OY.igne.boy, OY.igne.s);
      OY.ig = Array.from({ length: kanca() }, (_, i) => (i < kanca() - eksik() ? OY.ig[i] ?? 0 : 0)); OY.isirik = null; if (OY.yemli) igHesap();
    }
    if (o.hal === 'hazir' && !OY.seciciAcik && !OY.menuAcik && !sahte() && OY.yemli) {
      if (!TAKIMLAR[secim.takim].yem.includes(OY.igne.k)) { igneGeri(); yemGitti(true); }
      else if (OY.igne.k === secim.yem) OY.yemUyari = ''; else if (OY.yemUyari !== secim.yem) { OY.yemUyari = secim.yem; bildir(`İğnede hâlâ ${yemAdi(OY.igne.k).toLocaleLowerCase('tr')} var. Değiştirmek için kutundan tak.`, 3.5); }
    } }
  if (!OY.seciciAcik && !(o.hal === 'tuttun' && !klavye.has('KeyE') && !klavye.has('KeyQ') && (g.yan || g.kalTut))) { if (g.kalama) kalamaDegis(Math.sign(g.kalama)); kalamaBasili(dt, g.kalTut); } // elde balık varken sağ/sol tartıyı çevirir, kalamaya dokunmaz

  switch (o.hal) {
    case 'hazir': {
      sagTetik = direnc(60, 90);
      yem.set(D.x, D.y, D.z);
      elBak(dt);
      if (g.r2 > 0.08 && OY.mangal.yanik && OY.mangalYakin()) { OY.mangal.ufle(0.35 + g.r2 * 0.5, true); g.r2 = 0; sagTetik = direnc(20, 60); } // mangal başında sarma tuşu yelpazedir
      const bosta0 = !OY.menuAcik && !OY.dumen && !OY.elBos && !OY.seciciAcik && (!yuksekte() || ustAvda()) && !(OY.sefer.bagli && karada(konum.x, konum.z));
      if (bosta0) { if (eldeSar(dt, g)) g.r2 = 0; } else { o.elSar = 0; o.otoSar = false; }
      if (o.elSar) sagTetik = direnc(20, 60);
      // takım suya girdiyse av sürer: misina elde ne kadarsa o kadar sarkar
      if (bosta0 && !o.elSar && OY.durT > 0.3 && fizikli() && o.t > 0.5 && D.y < -0.35 && !tekneIci(D.x, D.z) && (!OY.sefer.bagli || OY.limanAv() && !OY.rihtim(D.x, D.z)) && !OY.sefer.donuyor && !OY.sefer.suruyor && !OY.sefer.gidecek) { yeniBekleme({ acik: false, yandan: true, derin: -D.y, ip: -D.y, bosluk: 0.003, birakBekle: false }); break; }
      if (OY.dumen) { o.donSon = null; if (g.onay && OY.sefer.yanasir) OY.sefer.yanas(); break; }
      if (g.ust && !OY.menuAcik && !OY.yemleme.acik && !OY.seciciAcik && !OY.hal.acik) { oltaKoy(g.ust < 0); g.ust = 0; } // al bırak her yerde, her yolculukta çalışır
      if (OY.sefer.bagli && karada(konum.x, konum.z)) { // rıhtım: tezgâh, buz, dükkânlar
        if (kol.bagli && g.onay && !klavye.has('bas:Enter') && arkadasaBakar() && nesneKullan(g)) { g.onay = false; break; }
        o.dolum = 0; o.tepe = 0; const y = OY.hal.yakin();
        if (g.onay && OY.atmde()) { g.onay = false; klavye.delete('bas:Enter'); OY.telefon.ac('atm'); break; }
        if (g.onay && !y && !OY.hal.acik && esnaf.yakin(...kiyiya(konum.x, konum.z))) { g.onay = false; klavye.delete('bas:Enter'); esnafDe(esnaf.de(esnaf.yakin(...kiyiya(konum.x, konum.z)), 'konus') ?? { ad: esnaf.kisi(esnaf.yakin(...kiyiya(konum.x, konum.z))).ad, soz: '' }); }
        if (g.onay && y && !OY.hal.acik) { g.onay = false; klavye.delete('bas:Enter'); if (y === 'sat') OY.hal.ac(y); else if (y === 'magaza' || y === 'market') OY.hal.ac('al'); else if (y === 'kedi') { if (para.liste.length) OY.hal.ac('kasa'); else { dunya.kiyi?.pati.sev(); if (Math.random() < 0.5) S.havla(1); else S.miyavla(1); bildir('Seni kokladılar. Balığın olunca getir.', 3); } } }
        break;
      }
      govdeDon(o.denizYaw, dt); // balıktan sonra yüzümüz yine denize döner
      if (OY.seciciAcik) { o.dolum = 0; o.tepe = 0; yemSec(g); break; }
      if (g.onay && nesne() === 'hamur') { g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; hamurSik(); break; }
      if (g.onay && nesne() === 'yem') { g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; yemKutuAc(); break; }
      if (kol.bagli && g.onay && !klavye.has('bas:Enter') && nesneKullan(g)) { g.onay = false; if (g.demir) { irgatAdimi(0, g); g.demir = false; } break; }
      if (OY.sefer.bagli && !OY.limanAv() || OY.sefer.donuyor || OY.sefer.suruyor || OY.sefer.gidecek) { // yolda olta atılmaz; iskelede yalnız küpeşteden
        o.dolum = 0; o.tepe = 0;
        if (OY.sefer.bagli && g.onay && !OY.sefer.kalkiyor && OY.acilir()) { g.onay = false; OY.sefer.kalk(); } else if (g.onay || g.tel > 0 || g.r2 > 0.6) bildir(OY.sefer.kalkiyor ? 'Halatlar çözülüyor.' : OY.sefer.bagli ? (yemHazir() ? 'Limanda da avlanabilirsin: küpeşteye geç, açık suya dön.' : 'Limanda da avlanabilirsin: önce iğneye yem tak.') : OY.sefer.donuyor ? 'Dönüyoruz, av bitti.' : 'Meraya varınca atarsın.', 2.5);
        break;
      }
      if (ustAvda() && !yemHazir()) { o.dolum = 0; o.tepe = 0; if (g.tel > 0 || g.onay || g.r2 > 0.6 || klavye.has('bas:Enter')) { g.onay = false; klavye.delete('bas:Enter'); bildir('İğne boş. Yem kutun aşağıda, küpeştede: in, yemini tak.', 3); } break; }
      if (yuksekte() && !ustAvda()) { // üst katta yalnız yan korkuluğun önünden, denize dönükken
        o.dolum = 0; o.tepe = 0; if (g.tel > 0 || g.onay || g.r2 > 0.6 || klavye.has('bas:Enter')) { g.onay = false; klavye.delete('bas:Enter'); bildir(ustte() ? 'Yan korkuluğun önüne geç, denize dön: olta oradan atılır.' : `Olta buradan atılmaz, güverteye ${konum.kat < 0 ? 'çık' : 'in'}.`, 2.5); } break;
      }
      if (sade()) { // kolay oyunda AT: iğne boşsa önce yem takar
        if (!yemHazir() && g.onay) { if (masada()) yemTak(); else masayaGit(); g.onay = false; break; }
        if (g.onay && yayli()) hamurSik(true); // yay da kendiliğinden dolar
        if (dikeyAt() && g.onay) { g.tel = 1; g.onay = false; }
      }
      if (OY.elBos) { // elinde olta yok: atmaya kalkınca çantadan çıkarır
        o.dolum = 0; o.tepe = 0; if (g.tel > 0 || g.onay || g.r2 > 0.6 || klavye.has('bas:Enter')) { klavye.delete('bas:Enter'); oltaKoy(false); } break;
      }
      if (OY.zaman - OY.elAn < 0.45) { o.dolum = 0; o.tepe = 0; break; }
      if (o.otoSar && !sade() && (klavye.has('bas:Enter') || g.onay)) { o.otoSar = false; g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; break; } // ikinci basış durdurur; kolay oyunda durdurmaz: üst üste dokunan hiç atamıyordu
      // sarkan takım tekne içindeyse salmak işe yaramaz: önce kendiliğinden toplanır, sonra dışarı salınır
      if (o.salBekle && (OY.elBos || OY.dumen)) o.salBekle = false;
      if (yemHazir() && g.tel > 0 && uzunMu() && tekneIci(D.x, D.z)) { o.otoSar = o.salBekle = true; g.tel = 0; o.dolum = 0; o.tepe = 0; break; }
      if (o.salBekle && !o.otoSar) { o.salBekle = false; if (!uzunMu()) g.tel = 1; }
      if (yemHazir() && uzunMu() && !dikeyAt() && (klavye.has('bas:Enter') || (sade() && g.onay))) { o.otoSar = true; o.dolum = 0; o.tepe = 0; break; } // atmadan önce misina toplanır
      if (o.otoSar) { if (g.tel > 0) o.otoSar = false; else break; }
      if (!yemHazir()) { // yemsiz atılmaz
        if (g.onay && masada()) kutuyaDon();
        else if (g.onay || g.tel > 0 || g.r2 > 0.6) masayaGit();
        break;
      }
      if (!konum.kat && kamarada(konum.x, konum.z)) { // duvarların içinden olta atılmasın
        o.dolum = 0; o.tepe = 0;
        if (g.tel > 0 || g.onay || g.r2 > 0.6) bildir('Kamaradan olta atılmaz, güverteye çık.', 2.5);
        break;
      }
      if (g.tel > 0) { if (sade() && tekneIci(olta.uc.x, olta.uc.z)) { bildir('Küpeşteye geç, denize dön: olta dışarı sarksın, sonra sal.', 3); break; } yandanBirak(); break; }
      if (dikeyAt()) { // atış yok: kamışı tekne dışına uzat, L2 ile bırak
        if (OY.zaman - (o.dikeyDe ?? -99) > 6 && (klavye.has('bas:Enter') || (g.r2 > 0.6 && g.asagi > ayar.atisEsik))) { o.dikeyDe = OY.zaman; bildir('Bu takım savrulmaz: kamışı tekneden dışarı uzat, L2 ile bırak.', 4); }
        break;
      }
      if (g.r2 > 0.6) { // kolla: R2 basılıyken savur
        if (g.asagi > ayar.atisEsik) o.tepe = Math.max(o.tepe, g.asagi);
        if (o.tepe && g.asagi < ayar.atisEsik / 2) at(sinirla((o.tepe - ayar.atisEsik) / (ayar.atisTam - ayar.atisEsik), 0, 1));
      } else if (telKol.elde && o.dolum > 0 && klavye.has('Enter')) { // telefon elde: AT basılıyken savur; savurmadan bırakınca eskisi gibi
        if (g.asagi > ayar.atisEsik) o.tepe = Math.max(o.tepe, g.asagi);
        if (o.tepe && g.asagi < ayar.atisEsik / 2) { const gc = sinirla((o.tepe - ayar.atisEsik) / (ayar.atisTam - ayar.atisEsik), 0.05, 1); o.dolum = 0; o.tepe = 0; at(gc); break; }
      } else o.tepe = 0;
      // klavyeyle: Enter basılı tut, bırak
      if (klavye.has('bas:Enter') && o.t > 0.2) o.dolum = 0.001;
      if (klavye.has('Enter') && o.dolum > 0) o.dolum += dt;
      if (klavye.has('birak:Enter') && o.dolum > 0 && o.hal === 'hazir') at(1 - Math.abs((o.dolum * 0.8) % 2 - 1));
      break;
    }

    case 'suzul': { // tel açık: takım kamış ucundan kendi ağırlığıyla iner
      sagTetik = direnc(40, 30 + secim.kursun);
      yem.set(D.x, D.y, D.z);
      {
        suzul(D.hiz, dt);
        if (!tekneIci(yem.x, yem.z)) { if (yem.y <= dalgaY(yem.x, yem.z, OY.zaman)) { suyaDegdi(); break; } }
        else if (D.hiz < 0.25 && o.t > 0.4 && yem.y < 1.3) {
          titret([0.3, 0.3, 0.06]); gec('hazir', { tepe: 0, dolum: 0 });
          bildir('Takım ' + (D.mal === 'masa' ? 'masaya' : 'güverteye') + ' indi, misina tutuldu. R2 ile topla ya da kamışı dışarı uzat.', 4); break;
        }
      }
      if (g.tel < 0 || g.r2 > 0.3) { // teli kapat ya da sar: takım uca geri döner
        telAyarla(false);
        gec('hazir', { tepe: 0, dolum: 0 });
      }
      break;
    }

    case 'ucus': {
      const p = Math.min(1, o.t / o.sure);
      yem.lerpVectors(o.bas, o.son, p);
      yem.y = o.bas.y * (1 - p * p) + Math.sin(p * Math.PI) * o.son.length() * 0.14;
      const ne = p > 0.4 ? dunya.ciftlikDeg(...dunyaya(balik.tekne, yem.x, yem.z), yem.y) : '';
      if (ne && ne !== 'halat') { yeniBekleme(); ciftTak(ne, [yem.x, yem.y, yem.z]); break; } // takım suya değil çiftliğin üstüne düştü
      if (p >= 1) {
        yem.y = 0; takimSuya(yem.x, yem.z, Math.hypot(Math.hypot(o.son.x - o.bas.x, o.son.z - o.bas.z), 2 * o.bas.y + Math.PI * 0.14 * o.son.length()) / o.sure); titret([0.35, 0.4, 0.1]); // uçuş eğrisinin suya değdiği andaki hızı
        if (balik.kaynamaya(yem.x, yem.z)) bildir('Kaynamanın içine düştü!', 2);
        yeniBekleme();
        const dipM = dipDerin(yem.x, yem.z);
        if (secim.takim === 'samandira' && dipM - secim.derinlik > 10) bildir(`Yem ${secim.derinlik} m’de, dip ${dipM.toFixed(0)} m. Çupra, mırmır dipte gezer: dip takımı seç ya da yemi derinleştir.`, 5);
      }
      break;
    }

    case 'bekle': {
      isik = [0, 180, 180];
      const fz = fizikli();
      if (fz) { yem.x = D.x; yem.z = D.z; o.derin = Math.max(0, -D.y); }
      const m = Math.hypot(yem.x, yem.z) || 1, ux = yem.x / m, uz = yem.z / m;
      if (o.birakBekle && g.r2 < 0.15) o.birakBekle = false;
      let cek = g.r2 > 0.15 && !o.birakBekle ? g.r2 : 0;
      // hızlı sar: bir basış başlatır, ikinci basış, elle sarma, tel ya da balık durdurur
      const dokundu = o.balik && o.yak?.hal !== 'gel'; // uzaktan gelen balık sarmayı kesmez, yeme dokunan keser
      if (g.onay && !o.takili && !dokundu) { o.hizli = !o.hizli; S.secim(); }
      if (sarKol.hizli) { if (o.takili || dokundu) cek = 1; else if (!g.tel) o.hizli = true; } else if (sarKol.dur) o.hizli = false; sarKol.dur = false;
      if (o.hizli && (cek || g.tel || o.takili || g.kaldir || dokundu)) o.hizli = false;
      if (o.hizli) cek = 1;
      const t = secim.takim, dikey = dikeyAt() || o.yandan, dip = dipDerin(yem.x, yem.z), dipTakimi = dipli();
      if (g.tel) { telAyarla(g.tel > 0); if (g.tel < 0 && D.L > 3 && !klipsM() && !sade() && (ayar.klipsDe ?? 0) < 2) { ayar.klipsDe = (ayar.klipsDe ?? 0) + 1; sakla(); bildir('Bu boyu sabitlemek için teli kapatırken basılı tut.', 3); } }
      klipsDur();
      if (cek && o.acik) telAyarla(false); // kol çevrilince tel kendiliğinden kapanır

      // çiftliğin ağı, halatı, dubası: değen iğne tutunur
      if (!o.takili && (o.takMuaf = (o.takMuaf ?? 0) - dt) <= 0) {
        const [tx, ty, tz] = fz && D.L ? [D.x, D.y, D.z] : [yem.x, -o.derin, yem.z], ne = dunya.ciftlikDeg(...dunyaya(balik.tekne, tx, tz), Math.min(ty, 2.5));
        if (o.agUst && !dunya.ciftlikUst(...dunyaya(balik.tekne, tx, tz))) o.agUst = false; // ağın kenarından aştı
        if (ne && Math.random() < dt * (o.agUst ? (cek > 0 ? 0.35 : 0) : 2.5)) { o.cekVar = cek > 0; ciftTak(ne, [tx, ty, tz]); }
      }
      // takılma: kayada iğne ya da kurşun sıkışır
      if (o.takili) {
        const silk = g.yukari > ayar.cekEsik * 0.7 || klavye.has('bas:ArrowUp') || (cek > 0 && !o.cekVar) || !!g.onay; o.cekVar = cek > 0; // her cihazda kurtulur: silkele ya da sarmayı bırakıp yeniden bas
        if (silk) {
          o.tasma = 0.6; titret([1, 0.6, 0.1]); o.silk = (o.silk ?? 0) + 1;
          if (Math.random() < (o.takNe ? 0.55 - 0.1 * Math.min(4, kanca()) : 0.4) + o.silk * 0.12) { o.takili = false; o.silk = 0; o.takMuaf = o.agUst ? 0.6 : 5; o.ip = Math.max(0, o.derin - 0.8); o.derin = o.ip; bildir('Silkeledin, takım kurtuldu.'); if (o.takNe) ipYiprat(2); o.takNe = ''; } else bildir(`Takım ${CIFT_YER[o.takNe] ?? 'taşa takılı'}. Bir daha asıl.`, 1.8);
        }
        o.asil = cek > 0.6 ? o.asil + dt : 0; if (o.asil) { yiprat('kamis', 0.5 * dt); yiprat('makine', 0.6 * dt); } // taşa takılı ipi zorlamak ikisini de yorar
        if (o.asil > 3.5) { S.kopma(); TIT.kopma(); kacti(`Misina koptu, takım ${CIFT_KAL[o.takNe] ?? 'kayada kaldı'}.`); o.takNe = ''; break; }
        cek = 0;
      }
      o.sariyor = cek > 0;
      const hizCek = cek * (fz && !gercek() ? 1 + sinirla((o.bosluk - 0.004) * 25, 0, 1) : 1) * (o.hizli ? Math.max(hizliSar(), t === 'atcek' || t === 'spin' ? 2.3 : 0) : t === 'atcek' || t === 'spin' ? 2.3 : duzSar()) * sarGucu() * kursunYuku();
      if (cek) {
        if (fz) {} // misinayı makine kısaltır, yeri fizik belirler
        else if (o.hatBoy != null && o.hatBoy > Math.hypot(yem.x - olta.uc.x, yem.z - olta.uc.z, olta.uc.y + (t === 'samandira' ? 0 : o.derin)) + 0.25) {} // önce boşluk toplanır
        else if (dikey) o.derin -= hizCek * 1.5 * dt;
        else {
          const { x: bx, z: bz } = askiNoktasi(), uzak = Math.hypot(bx - yem.x, bz - yem.z);
          if (uzak < 0.4) o.derin -= hizCek * 1.5 * dt;
          else { const adimi = Math.min(uzak, hizCek * dt); yem.x += (bx - yem.x) / uzak * adimi; yem.z += (bz - yem.z) / uzak * adimi; if (t !== 'samandira') o.derin -= hizCek * 0.35 * dt; }
          cepheKisit(yem, cepheSec(bx, bz), 0.35);
        }
        if (!fz) o.ip = o.derin;
        sar(hizCek, dt); sagTetik = direnc(20, t === 'atcek' || t === 'spin' ? 110 : dipTakimi ? 50 + secim.kursun * 0.6 : 70);
      }

      // batış: tel açıkken kurşun kendi ağırlığıyla iner; kapalıyken verilen misina boyunda kalır
      const v = batmaHizi(), kaldirma = sinirla(g.egim, 0, 60) / 60 * 1.8;
      if (fz) { if (o.acik && !o.dipte) suzul(D.hiz, dt); }
      if (fz && o.acik && !o.dipte && D.L > ipM() - 0.4 && dipDerin(yem.x, yem.z) - o.derin > 1.5) { // ip bitti, dip hâlâ aşağıda
        telAyarla(false); S.carpma(0.05); titret([0.8, 0.6, 0.08]); bildir(`Makaradaki ip bitti: ${ipM()} m. Dip ${Math.round(dipDerin(yem.x, yem.z))} m, takımın yetişmiyor. Daha uzun ip sardır.`, 5);
      }
      else if (!o.takili) {
        if (o.acik) {
          const once = o.ip;
          o.ip = t === 'samandira' ? Math.min(secim.derinlik, o.ip + v * dt) : o.ip + v * dt;
          o.ip = Math.min(fz ? Math.max(o.ip, o.derin) : o.ip, dip + 6);
          if (!fz) o.derin = Math.min(dip, o.derin + v * dt, o.ip); // fizikte derinliği kurşunun kendi yeri söyler
          if (o.ip > once) suzul(v, dt);
        } else if (t === 'spin') o.derin += (cek ? -0.3 : 0.7) * dt;
        else if (t === 'atcek') o.derin += (cek ? -0.6 : 1.9) * dt;
        else if (t === 'samandira') o.derin += sinirla(secim.derinlik - o.derin, 0, v * dt) * (cek ? 0 : 1);
        else if (!cek) { // kamışı kaldırınca kurşun yükselir, indirince yeniden dibe iner
          const hedef = Math.min(dip, o.ip - kaldirma);
          o.derin += sinirla(hedef - o.derin, -4 * dt, v * dt);
        }
      }
      o.derin = sinirla(o.derin, 0, dip);
      if (t === 'spin' || t === 'atcek') o.ip = o.derin;

      // dip hissi
      o.topla = cek ? hizCek : 0; o.verme = 0;
      if (fz && g.kaldir > 0 && !(o.acik && !o.dipte)) { o.topla += 1.15; sar(1.15, dt); o.sariyor = true; }
      // aşağı tuşu: tel kapalıyken misina uzamaz, tuş basılı kaldıkça tel açılır, bırakınca kapanır
      if (g.kaldir < 0 && t !== 'samandira' && !o.acik && !o.dipte && !o.takili && !cek && !klipste()) { telAyarla(true); o.tusTel = true; }
      else if (o.tusTel && (!(g.kaldir < 0) || o.dipte)) { o.tusTel = false; telAyarla(false); }
      // tel kapalıyken misina uzamaz: kamış geri çekilince takım sürüklenip gelir
      if (!fz && !o.acik && !o.takili) {
        const u = olta.uc, dx = yem.x - u.x, dz = yem.z - u.z, yatay = Math.hypot(dx, dz), dus = u.y + (t === 'samandira' ? 0 : o.derin), uzak = Math.hypot(yatay, dus);
        o.hatBoy ??= Math.max(uzak, D.L); // tel kapandığı an dışarıda ne kadar ip varsa o kalır
        if (cek) o.hatBoy = Math.max(Math.min(uzak, o.hatBoy), o.hatBoy - hizCek * 1.6 * dt);
        else if (g.kaldir > 0 && t !== 'samandira') o.hatBoy = Math.max(1, o.hatBoy - 1.15 * dt);
        if (uzak > o.hatBoy && yatay > 0.5) {
          const k = Math.max(0.5, Math.sqrt(Math.max(0, o.hatBoy ** 2 - dus ** 2))) / yatay;
          yem.x = u.x + dx * k; yem.z = u.z + dz * k; cepheKisit(yem, cepheSec(u.x, u.z), 0.35);
        }
        o.ipSon = false;
        if (t === 'atcek' || t === 'spin') { // ucun altına salınıp gelen takım ipin boyundan derine inemez
          const enDerin = Math.max(0.3, Math.sqrt(Math.max(0, o.hatBoy ** 2 - Math.hypot(yem.x - u.x, yem.z - u.z) ** 2)) - u.y);
          if (o.derin > enDerin) { o.derin += Math.max(enDerin - o.derin, -3 * dt); o.ip = o.derin; o.ipSon = true; }
        }
      } else { o.hatBoy = null; o.ipSon = false; }
      const dipte = t !== 'samandira' && o.derin >= dip - (o.dipte ? 0.3 : fz ? 0.13 : 0.06), tur = dipTuru();
      if (dipte && !o.dipte) {
        const ara = o.t - (o.dipT ?? -9), yeni = ara > 4; // kurşunu hafif kaldırıp koyunca yazı yinelenmez
        if (ara > 0.9) { dipVur(tur, yeni ? 1 : 0.5); S.dip(tur, yeni ? 0.7 : 0.25); o.dipSes = 1.6; } // dalga oynattıkça yeniden vurmaz
        if (yeni) bildir('Dibe değdi', 1.6);
      }
      if (dipte) o.dipT = o.t;
      o.asili = (o.asili ?? 0) + ((!dipte && !o.acik ? 1 : 0) - (o.asili ?? 0)) * Math.min(1, dt * 7); // ağırlık elden birden kesilmez, yumuşak iner
      o.dipte = dipte;
      if (o.takili) sagTetik = direnc(0, 255);
      else if (!cek && dipTakimi && o.asili > 0.05) sagTetik = direnc(40, (30 + secim.kursun) * o.asili); // asılı kurşunun ağırlığı

      // misinadaki boşluk
      if (fz) o.bosluk = sinirla(D.L / Math.max(0.3, Math.hypot(D.x - olta.uc.x, D.y - olta.uc.y, D.z - olta.uc.z)) - 1, 0, 0.22);
      else if (cek) o.bosluk = Math.max(0, o.bosluk - dt * 0.12);
      else if (o.acik && dipte) o.bosluk = Math.min(0.22, o.bosluk + dt * (0.015 + akintiGucu() * 0.04));
      else if (dipTakimi && !dipte) o.bosluk = 0; // asılı kurşun misinayı gerer
      else if (t === 'samandira') o.bosluk = Math.max(o.bosluk, 0.012);
      else o.bosluk = Math.max(0, o.bosluk - dt * 0.01);

      // yön tuşu: yukarı kurşunu kaldırır, aşağı indirir
      if (g.kaldir && !o.takili && t !== 'samandira' && !fz) {
        if (g.kaldir > 0) { const h = 1.15 * dt; o.derin = Math.max(0.3, o.derin - h); o.ip = o.derin; o.acik = false; sar(1.15, dt); o.sariyor = true; }
      }

      if (g.ust && t === 'samandira') { secim.derinlik = sinirla(secim.derinlik - g.ust, 1, 40); secimSakla(); S.secim(); bildir(`Şamandıra boyu ${secim.derinlik} m` + (secim.derinlik >= dip ? ' · yem dipte' : ''), 1.4); }

      // jiroskop: kamışı yana yatırınca yem sürüklenir, kaldırınca tekneye doğru gelir
      const a = g.kamisYan;
      const yan = !o.takili && Math.abs(a) > 12 ? Math.sign(a) * Math.min(1, (Math.abs(a) - 12) / 40) : 0;
      if (yan && !fz) { const c = Math.cos(bakis.yaw), sn = Math.sin(bakis.yaw); yem.x += c * yan * 1.1 * dt; yem.z += -sn * yan * 1.1 * dt; sag = 0.06 * Math.abs(yan); }
      const egimSimdi = sinirla(g.egim, -20, 60), kalkis = o.egimOnce == null ? 0 : sinirla(egimSimdi - o.egimOnce, 0, 45);
      o.egimOnce = egimSimdi;
      if (!sahte() && !o.takili && oynat.yurut(dt, { acik: o.acik && !o.dipte, egim: egimSimdi, sar: cek > 0 || !!g.kaldir, yan: g.kamisYan })) bildir('Yemi çok oynatıyorsun, balık yanaşamıyor. Biraz durgun bırak.', 3.5);
      if (kalkis > 0.5 && !dikey && !o.takili && !o.acik && !fz) { yem.x -= ux * kalkis * 0.03; yem.z -= uz * kalkis * 0.03; }
      const zipla = t === 'atcek' && g.yukari > 60 && g.yukari < ayar.cekEsik * 0.7 || t === 'atcek' && klavye.has('bas:ArrowUp');
      o.sicratma = Math.max(0, o.sicratma - dt);
      if (t === 'capari' && (g.yukari > 60 || klavye.has('bas:ArrowUp')) && o.sicratma < 1.2) { o.sicratma = 2.5; o.tasma = 0.4; titret([0.2, 0.4, 0.07]); }
      if (zipla && o.sicratma < 1.2) { o.sicratma = 2.2; o.derin = Math.max(0.3, o.derin - 2); o.ip = o.derin; o.tasma = 0.4; titret([0.2, 0.4, 0.07]); }

      // akıntı: hafif kurşun sürüklenir
      const oran = kursunOrani(dip);
      let suruk = o.takili ? 0 : akintiHizi();
      if (dipte) suruk = dipTakimi && oran >= 0.85 ? 0 : suruk * 0.5;
      if (fz) suruk = 0; // akıntı zaten misinayı ve kurşunu itiyor
      o.suruk = suruk;
      if (suruk) {
        const c = cepheSec(yem.x, yem.z), [kx, kz] = disaKay(yem, ...don(suruk * dt, 0, -balik.tekne.h));
        yem.x += kx; yem.z += kz;
        cepheKisit(yem, c, 0.35); // akıntı takımı teknenin altına sokmaz
      }
      if (dipTakimi && oran < 0.85 && !o.uyarildi) { o.uyarildi = true; bildir(`Akıntı yemi sürüklüyor; ~${idealKursun(dip)} g kurşun tak.`, 4); }
      if (dipTakimi && dipte && oran > 3 && !o.uyarildi) { o.uyarildi = true; bildir(`Kurşun fazla ağır: ufak vuruşları hissetmezsin. ~${idealKursun(dip)} g yeter.`, 4); }
      // ideal kurşun akıntıda dipte hafifçe yürür: elde seyrek, ufak "tık tık"
      if (dipTakimi && dipte && !o.takili && !o.acik && !o.balik && akintiGucu() > 0.1 && oran >= 0.85 && oran <= 1.6 && (o.yuru = (o.yuru ?? 3) - dt) < 0) {
        o.yuru = rastgele(5, 10); titret([0, 0.09, 0.04], [0, 0.07, 0.04, 0.16]); S.tik();
      }

      // dipte sürünen kurşun: zemine göre tıkırtı; kayada takılabilir
      const yurur = o.yemOnce ? Math.hypot(yem.x - o.yemOnce.x, yem.z - o.yemOnce.z) / Math.max(dt, 0.001) : 0;
      o.yemOnce = { x: yem.x, z: yem.z };
      o.ucTik = Math.max(0, (o.ucTik ?? 0) - dt * 0.5);
      const surtme = dipte && !o.takili && ((yan && !fz) || suruk > 0.03 || cek || yurur > 0.22); // yalnız gerçekten sürüklenince
      if (surtme && (o.dipSes -= dt) < 0) {
        const tur2 = dipTuru();
        o.ucTik = tur2 === 'kaya' ? 0.07 : tur2 === 'ot' ? 0.03 : 0.012; S.tik(tur2 === 'kaya' ? 0.6 : 0.3);
        const hizK = sinirla(yurur * 1.2, 0.35, 1); // hızlı sürüklenen biraz daha belirgin
        if (tur2 === 'kaya') { titret([0, rastgele(0.07, 0.17) * hizK, 0.05]); o.dipSes = rastgele(0.3, 0.8); }
        else if (tur2 === 'ot') { titret([0.07 * hizK, 0, 0.2]); o.dipSes = rastgele(0.4, 0.9); }
        else { titret([0, rastgele(0.03, 0.06) * hizK, 0.06]); o.dipSes = rastgele(0.4, 0.8); }
      }
      if (surtme && tur === 'kaya' && !sade() && Math.random() < dt * 0.06 * (cesit().takil ?? (kanca() > 1 ? 1.6 : 1))) { o.takili = true; o.takNe = ''; o.asil = 0; igneKorelt(4); ipYiprat(1.5); titret([1, 1, 0.3]); o.silk = 0; o.cekVar = cek > 0; bildir('Takım taşa takıldı! Kısa kısa asıl ya da kamışı silkele. Uzun asılırsan kopar.', 4.5); }

      OY.izSayac -= dt;
      if ((cek || yan) && OY.izSayac < 0 && o.derin < 1.5) { dunya.halkaEkle(yem.x, yem.z, 0.5, 1.2); OY.izSayac = 0.25; }
      o.dalis = Math.max(0, o.dalis - dt * 1.6);
      const cekis = vurdumu(g);
      if (cekis) o.tasma = 0.8;
      if (t.startsWith('yayli') && o.dipte) { const h = hamur.dagil(dt); if (h) { balik.sizdir(yem.x, yem.z, o.derin, h.koku, h.m); if (h.bitti) bildir(sade() ? 'Yaydaki hamur dağıldı. Çekip yeniden atınca yay dolar.' : 'Yaydaki hamur dağıldı. Çekince hamur kovasından yeniden sık.', 4); } }
      if (!o.takili) balikGelsin(dt, cek);
      if (!o.takili && !o.balik && !sahte() && OY.yemli) haramiYokla(dt);
      o.tik -= dt;
      if (o.tik > 0 && !o.takili) sagTetik = tetikTitre(38, 60 + o.tikGuc * 190);
      const b = o.balik;
      if (b) {
        const hizli = t === 'atcek' || t === 'spin' || t === 'capari';
        if (yanas(b, hizli, dt)) {
          if (!o.dizi) { o.dizi = sahte() ? [] : gercek() ? TUR.yoklamaUzat(b.id, huyBul(b).dizi()) : huyBul(b).dizi(); o.don = 0; if (o.yak?.dogru && Math.random() < 0.6) o.dizi = o.dizi.slice(-1); else if (cokAc(b) && o.dizi.length > 2) o.dizi = o.dizi.slice(-2); /* aç balık yoklamadan yutar */ o.sira = o.dizi[0]?.[2] ?? 0.15; }
          o.sira -= dt;
          if (cekis && !hizli && !o.acik) { // erken tasmalama: çupra yemi henüz ezerken neredeyse hiç tutmaz
            S.tasma(0.5);
            if (Math.random() < (!o.dizi.length || OY.zaman - (o.takAn ?? -9) < 0.8 ? 1 - zorluk().tutmaz * 0.8 : b.vurus === 'cupra' ? 0.08 : 0.15)) { /* belirgin vuruşun hemen ardından kaldıran da yakalar */ gec('vurdu', { derin: o.derin }); tasmala(0.6); break; }
            if (Math.random() < zorluk().urker) { balik.korkut(b, 20); birak(); o.ilgi = 0; o.dizi = null; kaptanDe2('erken', 7, { ara: 7, olas: 0.6 }); bildir(b.vurus === 'cupra' ? 'Erken vurdun! Çupra önce ezer; kamış ucu çekilip kalınca vur.' : 'Erken vurdun, ürktü kaçtı. Sert çekişi bekle.', 4); }
            else { o.sira = 1.2; bildir('Boşa vurdun! Sert çekişi bekle.'); }
          } else if (o.sira < 0) {
            if (o.dizi.length) { if (!hizli) yemEksil(rastgele(0.03, 0.08) * sinirla(0.6 + b.kilo * 0.6, 0.6, 2) * (b.vurus === 'cupra' ? 1.6 : 1) * (gercek() ? 1.5 * TUR.yemKopar(b.id) : 1), gercek() ? 0 : 0.12); /* yoklarken ucundan koparır: iri ağız çok, çupra ezerek daha çok */ olay(o.dizi.shift()); o.sira = o.dizi[0]?.[2] ?? rastgele(0.3, 0.9); if (gercek() && !hizli && !sahte() && OY.isirik != null && !(OY.ig[OY.isirik] > 0)) yemBitti(b); }
            else if (!hizli && !sahte() && (o.don ?? 1) < 1 && !o.yak?.dogru && Math.random() < huyBul(b).don) { o.don++; const d = huyBul(b).dizi(); o.dizi = d.slice(-Math.ceil(d.length / 2)); o.sira = rastgele(1.4, 3.2); } // bırakır, susar, bir daha gelir
            else sonVurus();
          }
        }
      }
      if (o.hal !== 'bekle') break;
      if (fz ? (cek || g.kaldir > 0) && D.y > -0.12 && D.L < olta.uc.y + 1.2 : dikey ? cek && o.derin < 0.4 : cek && o.derin < 0.5 && (() => { const a = askiNoktasi(); return Math.hypot(a.x - yem.x, a.z - yem.z) < 0.9; })()) { birak(); gec('hazir', { tepe: 0, dolum: 0, acik: false, otoSar: !!o.hizli }); yemBak(); }
      break;
    }

    case 'vurdu': {
      isik = [255, 200, 0];
      const b = o.balik;
      agzaGel(b, dt, 7);
      sagTetik = tetikTitre(o.t % 0.4 < 0.2 ? 24 : 40, 80 + 140 * sinirla(b.kilo, 0.1, 1));
      sol = ['otur', 'yuru', 'agirlas'].includes(o.sonB) ? 0.35 : 0; // uç aşağıda kalır
      o.dalis = o.sonB === 'bosal' && o.t > 0.25 ? 0.05 : 0.15 + 0.65 * sinirla(b.kilo, 0, 1);
      OY.izSayac -= dt;
      if (secim.takim === 'samandira' && OY.izSayac < 0) { dunya.halkaEkle(yem.x, yem.z, 0.9, 1); OY.izSayac = 0.2; }
      if (g.tel) telAyarla(g.tel > 0);
      if (o.acik) bosalt(0.8, dt, true); // balık tel açıkken misinayı alıp gider
      if (vurdumu(g)) { o.vurT ??= o.t; o.vurTepe = Math.max(o.vurTepe ?? 0, g.yukari); }
      else if (kol.bagli && g.yukari > ayar.cekEsik * 0.7) { o.vurBos = OY.zaman; o.vurTepe = Math.max(o.vurTepe ?? 0, g.yukari); }
      if (o.vurBos && o.vurT == null) { if (OY.zaman - OY.r2An < 0.6) o.vurT = o.t; else if (OY.zaman - o.vurBos > 0.35) { if (yumusakOlur()) o.yumusak = true; else { bildir('R2 sıkılmadı, misina elden kaydı. Kolu kaldırırken R2’yi de sık.', 2); o.vurTepe = 0; } o.vurBos = 0; } } // R2 geç geldiyse de sayılır; hiç gelmediyse iğne daha zayıf oturur
      // sert savurmayan da yakalar: kamışı ağır ağır kaldırmak ya da vuruştan sonra sarmaya başlamak iğneyi yumuşak oturtur
      if (o.t < dt * 1.5) { o.egB = g.egim; o.sarB = g.r2 > 0.2; o.sarT = 0; }
      o.egB = Math.min(o.egB ?? g.egim, g.egim); if (g.r2 < 0.1) o.sarB = false;
      o.sarT = !o.sarB && g.r2 > 0.4 ? (o.sarT ?? 0) + dt : 0;
      if (yumusakOlur() && o.vurT == null && !o.vurBos && o.t > 0.18 && (!kamisKol.basili && g.egim - o.egB > 13 || o.sarT > 0.45)) o.yumusak = true;
      const vur = o.vurT != null && (g.yukari < o.vurTepe * 0.7 || o.t - o.vurT > 0.1); // savuruşun tepesi beklenir: vuruş gerçek hızıyla ölçülür
      if (o.acik && (vur || g.onay || o.yumusak)) telAyarla(false); // vuran elini misinaya da kapatır
      if (vur || g.onay || o.yumusak) {
        const ilk = o.t; if (o.vurT != null) o.t = o.vurT; // zamanlama, elin kalktığı andır
        const yum = !vur && !g.onay; o.yumusak = false; tasmala(vur ? o.vurTepe / (ayar.cekEsik * 1.6) : yum ? 0.65 : 0.8); if (o.hal === 'vurdu') { o.t = ilk; o.vurT = null; o.vurTepe = 0; }
      } else if (o.t > zorluk().pencere * PENCERE[b.vurus] * huyBul(b).pen) {
        if (Math.random() < (!sahte() && cengel().kendi ? 0.8 : kendiTakilir(b) ? 0.5 : gercek() ? 0.08 : 0)) { tasmala(0.6, true); if (o.hal === 'cekim') bildir('Balık kendini taktı!', 2); }
        else if (Math.random() > zorluk().tutmaz * 1.2) { const geri = { derin: o.derin, ip: o.ip, yandan: o.yandan, bosluk: o.bosluk, acik: o.acik, dipte: o.dipte }; yeniBekleme({ ...geri, balik: b }); o.balik = b; bildir('Geç kaldın ama balık hâlâ yemde. Bir daha asılınca kaldır!', 3); }
        else { kaptanDe2('gec', 7, { ara: 7, olas: 0.6 }); yemYuttu(b); balik.korkut(b, 20); birak(); bildir(sahte() ? 'Bırakıp kaçtı. Daha çabuk tasmala.' : 'Geç kaldın, bırakıp kaçtı.', 4); yeniBekleme({ derin: o.derin, ip: o.ip, yandan: o.yandan, bosluk: o.bosluk, acik: o.acik, dipte: o.dipte }); }
      }
      break;
    }

    case 'cekim': {
      mucadele(dt, g);
      if (o.hal !== 'cekim') break;
      const G = sinirla(o.gerilim, 0, 1), f = o.faz;
      // titreşim: yük büyüdükçe artar, kopmaya yakın kalp atışı
      const ty = tetikYuku(KG(o.balik), o.balik.guc ?? 1, G, f, { gelir: o.gelis > 0, nefes: o.nefes ?? 1 }), tk = ty / 255; // kilo, cins, hareket
      sol = G * G * (0.15 + 0.5 * tk);
      sag = f === 'kos' ? (0.12 + G * 0.2) * (0.4 + 0.8 * tk) : 0;
      if (G > 0.85 && (OY.zaman * 5) % 1 < 0.3) sol = 0.55 + 0.45 * tk;
      if (o.tasma > 0.55) sagTetik = direnc(0, 25 + agirlikYuku(KG(o.balik), 1.2 * (o.vurGuc ?? 1))); // vuruşta tetik balığın ağırlığı kadar diretir
      else if (o.vurdu > 0) sagTetik = direnc(0, kafaYuku(ty, o.kafaG ?? 0.3)); // kafa vuruşu tetiği aşağı çeker
      else if (o.alis) sagTetik = tetikTitre(16 + G * 22, 50 + ty * 0.8); // kalama tetikte hissedilir
      else if (G > 0.86) sagTetik = tetikTitre(22, 130 + ty * 0.5);
      else sagTetik = direnc(15, ty); // balık dibe asılınca kol ağırlaşır, sana yüzünce boşalır
      solTetik = direnc(20, ty * 0.85); // yüklü kamışın ağırlığı
      isik = [255 * G, 255 * (1 - G), 0];
      break;
    }

    case 'kaldir': {
      isik = [255, 209, 102];
      sagTetik = direnc(10, agirlikYuku(o.balik.kilo));
      sol = sinirla(o.balik.kilo / 5, 0.15, 0.7);
      kaldirYuru(dt, g);
      break;
    }

    case 'guverte': {
      isik = [0, 255, 60];
      guverteYuru(dt); baligaDon(dt);
      if (o.t > 0.8 && g.onay) { OY.bakHedef = -0.17; gec('tuttun', { gerilim: 0 }); }
      break;
    }

    case 'tuttun': {
      isik = [0, 255, 60];
      const b = o.balik, dik = kamera.aspect < 1, ty = Math.tan(kamera.fov * Math.PI / 360), uzak = Math.max(0.5, b.olcek * 0.58 / (ty * (dik ? 0.29 : 0.8)));
      // kart yanda (dik ekranda altta) durur; balık boş kalan yarının ortasında, herkes için aynı uzaklıkta
      const ileri = V(dik ? 0 : -0.42 * ty * kamera.aspect * uzak, dik ? 0.58 * ty * uzak : -0.01, -uzak).applyQuaternion(kamera.quaternion).add(kamera.position);
      b.x = ileri.x; b.y = ileri.y; b.z = ileri.z;
      b.aci = bakis.yaw + Math.sin(o.t * 0.9) * 0.35;
      b.cirpinma = Math.max(0.15, 1.6 - o.t * 0.4) * (Math.sin(o.t * 2.2) > 0.3 ? 1 : 0.2);
      if (b.model) { // ağzından misinaya asılı durur: baş yukarıda, gerçek ağırlığıyla
        const a = b.model.userData.agiz ?? { x: 0.55, y: 0 };
        b.model.rotation.order = 'YXZ'; b.model.rotation.set(0, b.aci, Math.PI / 2 + Math.sin(o.t * 5) * 0.05 * b.cirpinma);
        if (!gercek()) igneSok(b.model); else if (!b.model.userData.igne && !b.gosteri) igneGoster(b.model, b, b.igneYer ?? o.yer ?? 'kose');
        OY.asiIp.position.set(b.x - a.y * b.olcek * Math.cos(b.aci), b.y + a.x * b.olcek, b.z + a.y * b.olcek * Math.sin(b.aci));
      }
      if (b.cirpinma > 0.9) titret([0.3, 0, 0.05]);
      govdeDon(o.denizYaw, dt);
      yem.set(olta.uc.x, olta.uc.y - 0.55, olta.uc.z);
      if (o.t > 0.6 && g.yemle) OY.fotoIste = true;
      if (o.t > 0.3 && (g.yan || klavye.has('bas:ArrowRight') || klavye.has('bas:ArrowLeft'))) { klavye.delete('bas:ArrowRight'); klavye.delete('bas:ArrowLeft'); OY.olcDegis(); g.yan = g.kalama = 0; }
      if (o.t > 1 && (g.menu || OY.birakIste) && o.kasa) { // iki kez sorulur, yanlışlıkla gitmez
        OY.birakIste = false; g.menu = false;
        if (OY.birakSor <= OY.zaman) { OY.birakSor = OY.zaman + 3; S.secim(); }
        else { OY.birakSor = 0; para.cikar(o.kasa.no); igneSok(b.model); denizeBirak([o.kasa]);
          const yasadi = !gercek() || Math.random() < TUR.yasar(b.igneYer ?? o.yer, OY.zaman - (o.disariT ?? OY.zaman), KG(b));
          { const kc = kucuk(o.kasa) ? 6 : 0, sv = kc && para.ogren(kc); bildir(kc ? `${tamAd(o.kasa)} denize bırakıldı. Boyu küçüktü, doğru yaptın: +${kc} puan.${sv ? ` Seviye ${sv}: ${unvan(sv)}!` : ''}` : `${tamAd(o.kasa)} denize bırakıldı.${!gercek() ? '' : yasadi ? ' Bir an durdu, sonra dibe daldı.' : (b.igneYer ?? o.yer) === 'yutmus' ? ' İğneyi yutmuştu, yüzemedi.' : ' Suyun dışında çok kaldı, yüzemedi.'}`, 4); } kaptanDe2('sal', 3, { gec: 1.2, ara: 5, olas: 0.7 }); if (b.baba) OY.baba.birakildi(secim.mera, b); kartBitti(b); break; }
      }
      OY.birakIste = false;
      if (o.t > 1 && g.onay) { OY.birakSor = 0; igneSok(b.model); const kf = TURLER[b.id].kafadan; if (!b.gosteri && !TURLER[b.id].yenmez) (kf ? kir.murek : kir.kan)(konum.x - Math.sign(konum.x || 1) * 0.35, konum.z - 0.3, 0.09); if (!kf && !b.gosteri && !TURLER[b.id].yenmez) kir.pul(konum.x - Math.sign(konum.x || 1) * 0.35, konum.z - 0.3, 3 + b.kilo * 6 | 0); if (o.kasa && !b.gosteri) OY.tezgah.balik(b.id, b.kilo); kartBitti(b); }
      break;
    }
  }

  if (!balikta() && ['gel', 'denetim'].includes(OY.sahil?.hal)) isik = OY.zaman % 1 < 0.5 ? [0, 0, 255] : [0, 0, 20]; // sahil güvenlik yakında: kol mavi çakar
  if (kol.veri?.pil <= 1 && !kol.veri.dolar && !OY.pilDedi) { OY.pilDedi = true; bildir('Kolun şarjı bitmek üzere, kabloya tak.', 5); }
  if (OY.zaman - OY.kopAn < 0.6) sagTetik = tetik.bos();
  const [ds, dg] = darbeOku();
  Object.assign(kol.cikis, {
    solMotor: Math.min(1, Math.max(sol, ds) * ayar.titresim), sagMotor: Math.min(1, Math.max(sag, dg) * ayar.titresim),
    sag: sagTetik, sol: solTetik, isik: (kol.telSurek?.(Math.max(sol, sag * 0.6) * ayar.titresim), isik.map(Math.round)),
    led: o.hal === 'cekim' ? Math.max(1, Math.min(5, Math.ceil((o.gerilim ?? 0) * 5))) : 0, // beş küçük ışık: misinanın gerginliği
    mikIsik: OY.oda.acik && OY.oda.konus.mikHal() === 'kapali' ? 1 : 0,
  });
  kol.gonder();
}

return {
  igneGoster, irgatDugme, kapiVer, demirde, dumende, cepheKisit, cepheSec, fazSec, yumusakOlur, AD, NE, konsolda, demirVer, sinirZ, guncelle, kepceYer,
  KEPCE_SURE, zorluk, tasmala, kaldir, get avsiz() { return avsiz; }, set avsiz(v) { avsiz = v; },
  get demirBen() { return demirBen; }, set demirBen(v) { demirBen = v; }, get motorSes() { return motorSes; }, get gazKolu() { return gazKolu; },
  get demirle() { return demirle; },
};
}
