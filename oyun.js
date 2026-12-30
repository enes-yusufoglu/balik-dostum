import { dikMi, dikSecili, yonDegis } from './yatay.js';
import './tuval.js'; // ilk sırada: bütün tuvallerden önce
import { ceviri, kolCevir } from './tusceviri.js'; // tuşu herkesten önce çevirir
import { onay } from './onay.js'; // tuş dinleyicisi öbürlerinden önce kurulsun
import { tusAta } from './tusata.js';
import { sehirSec, sehirAdi } from './sehirsec.js';
import { telefonKur } from './telefon.js';
import { BANKAMATIK } from './banka.js';
import * as THREE from 'three';
import { kol, tetik } from './dualsense.js';
import { dunyaKur, dalgaY, ruzgar, martiYap } from './dunya.js';
import { kirKur } from './kir.js';
import { guverteSuKur } from './guvertesu.js';
import { murekkepKur } from './murekkep.js';
import { suY, denizCabuk, deniz } from './deniz.js';
import { isaretKur } from './isaret.js';
import { ISARET_AD } from './elisaret.js';
import { kamisKolOku, kamisKol, sarKol } from './kamiskol.js';
import { yemlemeKur, kovaKg } from './yemleme.js';
import { balikDunyasi, agirlikliSec, balikModeli, balikOrnek, dokuHazirla } from './balik.js';
import { insanOrnek } from './tekneler.js';
import { suruOrnek } from './baliksuru.js';
import { tetikYuku, kafaYuku, agirlikYuku } from './tetikyuk.js';
import { oltaKur } from './olta.js';
import { kamisBicim, EK_ADI, huyu } from './kamisbicim.js';
import { bicim, frenAdi, kolAdi, donusAdi } from './makinebicim.js';
import { telKol } from './telkol.js';
import { kolTanit } from './koltanit.js';
import { ayar, sakla, ayarAcik, ayarBaslat, ayarKapat, ayarGuncelle, ivmeEgim as olcEgim, ivmeYatis as olcYatis } from './ayar.js';
import { MERALAR, TAKIMLAR, YEMLER, TURLER, KAMISLAR, KAMIS_TUR, AKSIYON, kamisUygun, ipRengi, kapali, turCm, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, KURSUNLAR, YEM_BOY, noktaBul, derinlikAl, OYALAN } from './turler.js';
import { boyAdi } from './bilgi.js';
import { balikCiz } from './balikcizim.js';
import { yankiCiz, ortaBalik } from './bulucu.js';
import { denizHava, kesir } from './denizhava.js';
import { ekranKur, kamisOk } from './ekran.js';
import { ayrintiKur } from './ayrinti.js';
import * as S from './ses.js';
import { sahilKur } from './sahil.js';
import * as EK from './ekipman.js';
import { takimGucu, yukOrani, kopmaHizi, yorma, iriKilo, kaldirma, kepceKacis, kepcedenSicrama } from './takim.js';
import { IGNE_YERI, igneTak, igneTakGercek, igneSok, kepceKur } from './inis.js';
import { katarKur } from './katar.js';
import * as TUR from './tur.js';
import { SEVLER, SEVIYE_AD, DENIZ_SEV, kat as sevKat, sevOku, sevYaz, sevTemiz } from './seviye.js'; // tek tek seviye ayarı
const gercek = TUR.gercek; // oyun türü: Gerçek hesapları tur.js'te
import { oynatmaKur } from './oynat.js';
import { tahtaKur } from './tahta.js';
import { kasaKur } from './kasa3d.js';
import { kutuOku } from './kutu.js';
import { posetKur } from './poset.js';
import { odaKur, kepceSap } from './oda.js';
import { ayarlarKur, komsu } from './ayarlar.js';
import { acilisKur } from './acilis.js';
import { bulut } from './bulut.js';
import { etkinlikKur } from './etkinlik.js';
import { baglantiKur } from './baglanti.js';
import { guncelleKur, devamSakla, devamAl } from './guncelle.js';
import { fotoDuzenle, fotoVer } from './foto.js';
import { saatKur, vakitAdi, saatIstahi, oyunGunu, oyunAn, oyunSaati, SAAT_SN } from './saat.js';
import { havaKur, havaBak, havaSec, ruzgarBak } from './hava.js';
import { U as islakU, kuru as islakYok } from './islak.js';
import { tenteKur, tenteVar } from './tente.js';
import { skorbordKur } from './skorbord.js';
import { tezgahKur } from './tezgah.js';
import { hamurKur } from './hamur.js';
import { YER as MANGAL_YER } from './mangal.js';
import { sofraKur } from './sofra.js';
import { asciKur } from './asci.js';
import { kolArayuz, arayuzAcik, klavyeAc } from './kolarayuz.js';
import { geriAn, pencereKur, pencereAcik, pencereGeri, tuslarPencerede } from './pencere.js';
import { sandalyeKur } from './sandalye.js';
import { oltalikKur, kupesteYeri, yuvaBul } from './oltalik.js';
import { kovaKur } from './kova.js';
import { salonKur } from './salon.js';
import { UST, ustKenar, KAPI, BALIK_MASASI, CANTA_YERI, KUTU_YERI, YEM_DOLABI, HAMUR_KOVASI, tekneIci, DUMEN, GOZ, MASA, kamarada, BAS, KIC, genislik, basUstu, geciste, basilir, KAMARA, kamaraYari, kupeste, karada, zemin, YERLER, merdiven, bosMu, oyuncular, merdivende, alcak, iniste, kattaMi, katta, kara, kiyiya } from './tekne.js';
import { yolDisi, UZAK, iskelePozu } from './iskele.js';
import { yolSuresi, sureYaz, kisaAd as yoreAd } from './yolculuk.js';
import { kiraKur } from './kiralik.js';
import { hasarKur, hasarTl } from './hasar.js';
import { yayinKur } from './yayin.js';
import { mangalKur } from './mangal.js';
import { ufleme } from './ufle.js';
import { yemekKur, tokRenk, tokAd } from './yemek.js';
import { enerjiKur } from './enerji.js';
import { hatiraKur, hatirla } from './hatira.js';
import { hitapKur } from './hitap.js';
import { durumTopla } from './canlikaptan.js';
import { yemPaylasKur } from './yempaylas.js';
import { susKur, SUS_AD } from './teknesus.js';
import { desenBitir } from './balikyigin.js';
import { yarismaKur } from './yarisma.js';
import { yunusKur } from './yunus.js';
import { gokDenizKur } from './gokdeniz.js';
import { kesfet } from './kesif.js';
import { seferKur, KARA_YER } from './sefer.js';
import { halKur } from './hal.js';
import { giyimBaslat, giysiEtki } from './giyim.js';
import { huyBul, sonSec, egri, VURUS_TIT, SON_SOZ } from './huylar.js';
import { mevsimEtki, bolOlan, cekilen, buAy, AYLAR, ayIsigi } from './mevsim.js';
import { gunlukYaz } from './avgunlugu.js';
import { para, ciftlikMi, tamAd, deger, kucuk, halAlmaz, tavaKg, CESITLER, kiloFiyati, alisKilo, tl, ENAZ_CM, yemAvuc, CUVAL, boyCm, TOK } from './para.js';
import { YEM_PAKET, YEM_KAYIP, tazeEtki, tazeAd, unvan, odul } from './ilerleme.js';
import { gorevKur } from './gorev.js';
import { geziKur } from './gezi.js';
import { babaKur } from './baba.js';
import { takimOner, baglanisOner, hedefKilo, rahatKilo } from './oneri.js';
import { CESITLER as BAGLANIS, cesitSirasi, cesitId, cesitBilgi, cesitIstah } from './cesit.js';
import { semaTuval } from './magaza.js';
import { don, dunyaya, yerele } from './yon.js';
import { EN_HIZ, gemi, surus as gemiSur } from './gemi.js';
import { capa as zincir, capaAdim, IRGAT } from './capa.js';
import { demirleKur } from './demirle.js';
import { izinKur } from './kaptanizin.js';
import { grafik, SEVIYELER, EN_COK, OLCUM, COZUNURLUK } from './grafik.js';
import { pilKur } from './pil.js';
import { golgelikKur } from './golgelik.js';
import { hizliMatris } from './matris.js';
import { simge, cizim } from './simge.js';
import { tusla, tusCiz, tusDizi, tusKol } from './tus.js';
import { radarCiz, sonarTikla } from './radar.js';
import { haritaKur, isaretYeri, yerDenetle } from './harita.js';
import { kaptanSes } from './kaptanses.js';
import { kulakVer } from './uzam.js';
import { sozCal, sozYazi, sozPenceresi } from './sozler.js';
import { sozOneriKur } from './sozoneri.js';
import { boslukKur } from './bosluk.js';
import { gorunum as kilik } from './gorunum.js';
import { diyalogKur } from './diyalog.js';
import { temasKur } from './temas.js';
import { metin } from './kaptansoz.js';
import { tepkiKur } from './tepki.js';
import { kuralKur, ortakSoz, savasSozu } from './kaptankural.js';
import { SURUM } from './surum.js';
import { lafKur } from './laf.js';
import { duduk } from './korna.js';
import { ezanIzle } from './namaz.js';
import { esnafKur, GECER } from './esnaf.js';
import { kayit } from './kayit.js';
import { avKaydiAc, avKaydiEk } from './avkaydi.js';
import { skorCiz, skorSirala } from './skor.js';
import { ogreticiKur } from './ogretici.js';
import { mescitte, kibleYonu } from './mescit.js';

const $ = (id) => document.getElementById(id);
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const rastgele = (a, b) => a + Math.random() * (b - a);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---------- sahne ----------
const cizici = new THREE.WebGLRenderer({ alpha: true, /* televizyon camı delik olabilsin: YouTube tuvalin arkasında oynar */ antialias: grafik.kat >= 6 && !/[?&]puruz\b/.test(location.search), powerPreference: 'high-performance' }); // kenar yumuşatma yalnız sayfa açılırken seçilir
cizici.setClearAlpha(1); // yalnız televizyon camı delik; başka hiçbir yerden sayfa görünmez
const golgelik = golgelikKur(cizici);
islakYok.v = !!grafik.d.sinir && document.body.classList.contains('dokun');
cizici.debug.checkShaderErrors = /[?&]golgehata\b/.test(location.search); // denetim her malzemede ekran kartını bekletir: yalnız istenince
grafik.tani(cizici.getContext());
let olcek = 1;
cizici.toneMapping = THREE.ACESFilmicToneMapping;
const isikVer = () => { cizici.toneMappingExposure = 0.55 * (ayar.parlaklik ?? 1); };
isikVer();
document.body.prepend(cizici.domElement);
const sahne = new THREE.Scene(), murekkep = murekkepKur(sahne); hizliMatris(sahne);
const kamera = new THREE.PerspectiveCamera(68, 1, 0.05, 6000);
kamera.rotation.order = 'YXZ';
function boyutla() {
  olcek = Math.min(devicePixelRatio, grafik.coz ? grafik.coz / Math.max(1, Math.min(innerWidth, innerHeight)) : Math.sqrt(grafik.d.mp * 1e6 / Math.max(1, innerWidth * innerHeight))) * grafik.kis;
  cizici.setPixelRatio(olcek);
  cizici.setSize(innerWidth, innerHeight);
  kamera.aspect = innerWidth / innerHeight;
  const aci = ayar.gorus ?? 75;
  kamera.fov = kamera.aspect < 1 ? Math.min(Math.max(86, aci), aci + (1 - kamera.aspect) * 34) : aci;
  kamera.updateProjectionMatrix();
}
addEventListener('resize', boyutla);
boyutla();
const deneme = location.port === '8084' ? (window.__b = { golgelik }) : null;
const dunya = dunyaKur(sahne, cizici, kamera);
const olta = oltaKur(sahne);
const kepce = kepceKur(sahne);
const balik = balikDunyasi(sahne, dunya);
const oynat = oynatmaKur(), katar = katarKur({ balik, uc: () => olta.uc, vurdu: katarVurdu, tak: (M, f) => igneGoster(M, f, f.igneYer ?? 'kose') });
// boştaki iğneye bir balık daha atladı: kamışa ayrı bir vuruş iner, takım ağırlaşır
function katarVurdu(f, n) {
  S.kafa(0.6); titret([0.8, 0.35, 0.1]); o.vurdu = 0.16; o.gerilim = Math.min(1, o.gerilim + 0.12); o.dinc = Math.min(1, Math.max(o.dinc, 0.4) + 0.12);
  bildir(n > 1 ? 'Bir vuruş daha! Üç balık birden var.' : 'Bir vuruş daha! İkinci iğneye de takıldı.', 3);
}

const nisan = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.75, 32).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.8, depthTest: false }));
nisan.renderOrder = 3;
sahne.add(nisan);

// ---------- takım seçimi ----------
const oku = (anahtar) => { try { return JSON.parse(localStorage.getItem(anahtar)) ?? {}; } catch { return {}; } };
const VARSAYILAN_TAKIM = { mera: 'kazikli', takim: 'daldirma', yem: 'karides', derinlik: 6, kursun: 40, kostek: 'ince', kamis: 'eski', makine: 'eski', misina: 'mono20', igne: 'cinu4' };
const secim = { ...VARSAYILAN_TAKIM, ...oku('balik-takim') };
for (const [k, tablo] of [['mera', MERALAR], ['takim', TAKIMLAR], ['yem', YEMLER], ['kostek', KOSTEKLER], ['igne', IGNELER], ['kamis', KAMISLAR], ['makine', MAKINELER], ['misina', MISINALAR]]) if (!(k in tablo) && !(secim[k] in tablo)) secim[k] = VARSAYILAN_TAKIM[k];
if (kapali('takim', secim.takim)) secim.takim = VARSAYILAN_TAKIM.takim;
if (!TAKIMLAR[secim.takim].yem.includes(secim.yem)) secim.yem = 'karides';
if (!TURLER[secim.hedef] || kapali('tur', secim.hedef)) secim.hedef = 'cipura'; // "şu balığı tutmak istiyorum"
const mera = () => MERALAR[secim.mera];
const kamis = () => EK.asinmis('kamis', secim.kamis, KAMISLAR[secim.kamis], para.parca('kamis', secim.kamis)), makine = () => EK.asinmis('makine', secim.makine, MAKINELER[secim.makine], para.parca('makine', secim.makine)), misina = () => EK.asinmis('misina', secim.misina, MISINALAR[secim.misina], para.parca('misina', secim.misina)), kostek = () => KOSTEKLER[secim.kostek], cengel = () => IGNELER[secim.igne]; // cengel: uçtaki iğne (igne: üstündeki yem)
const nokta = (x = 0, z = 0) => noktaBul(mera(), ...dunyaya(balik.tekne, x, z));
const CIFT_TAK = { ag: 'Takım kafesin ağına takıldı! Kısa kısa silkele; uzun asılırsan kopar.', ust: 'Takım kafesin kuş ağına düştü! Silkele, sıyrılmazsa kopar.', halat: 'Takım çiftliğin bağlama halatına dolandı! Silkele.', duba: 'Takım yem dubasına çıktı, bir yere takıldı. Silkele.' };
function ciftTak(ne, yer) { o.takili = true; o.takNe = ne; o.takYer = yer; o.agUst = ne === 'ust'; o.asil = 0; o.silk = 0; telAyarla(false); titret([1, 0.7, 0.2]); igneKorelt(ne === 'duba' ? 1 : 3); bildir(CIFT_TAK[ne], 4.5); }
const CIFT_YER = { ag: 'ağa takılı', ust: 'kuş ağına takılı', halat: 'halata dolaşık', duba: 'dubaya takılı' }, CIFT_KAL = { ag: 'ağda kaldı', ust: 'kuş ağında kaldı', halat: 'halatta kaldı', duba: 'dubada kaldı' };
const agTaban = (x, z) => { const [y, a, b] = dunya.ciftlikUst(...dunyaya(balik.tekne, x, z)), [ex, ez] = don(a, b, -balik.tekne.h); return { x, z, y, ex, ez }; };
const dipDerin = (x = 0, z = 0) => derinlikAl(mera(), ...dunyaya(balik.tekne, x, z));
const koy = (k, v) => { try { localStorage.setItem(k, v); } catch { /* yer yok */ } };
const secimSakla = () => koy('balik-takim', JSON.stringify(secim));
// son takım: suya inen son iki ayrı takım hatırlanır, △ basılı tutunca ya da menüden geri kurulur
const TAKIM_ALAN = ['takim', 'yem', 'yemBoy', 'derinlik', 'kursun', 'kamis', 'makine', 'misina', 'kostek', 'igne'];
const takimAl = () => ({ ...Object.fromEntries(TAKIM_ALAN.map((k) => [k, secim[k]])), cesit: secim.cesit?.[secim.takim] });
const takimAyni = (a, b) => !!a && !!b && [...TAKIM_ALAN, 'cesit'].every((k) => (k === 'derinlik' && a.takim !== 'samandira') || a[k] === b[k]);
let sonIki = []; try { const v = JSON.parse(localStorage.getItem('balik-sontakim')); if (Array.isArray(v)) sonIki = v.filter((t) => t && TAKIMLAR[t.takim]).slice(0, 2); } catch {}
function takimNot() { const t = takimAl(); if (takimAyni(t, sonIki[0])) return; sonIki = [t, sonIki[0]].filter(Boolean); koy('balik-sontakim', JSON.stringify(sonIki)); }
const sonTakim = () => sonIki.find((t) => !takimAyni(t, takimAl()) && !kapali('takim', t.takim) && ['takim', 'kamis', 'makine', 'misina', 'kostek', 'igne'].every((k) => para.sahip(k, t[k]))) ?? null;
function sonTakimKur() {
  const t = sonTakim(); if (!t || o.hal !== 'hazir') return;
  if (!cantaElde()) return void bildir(CANTA_UZAK, 4);
  for (const k of ['takim', 'yemBoy', 'derinlik', 'kamis', 'makine', 'misina', 'kostek', 'igne']) secim[k] = t[k];
  if (t.cesit != null) secim.cesit = { ...secim.cesit, [t.takim]: t.cesit };
  if (para.stok('kursun', t.kursun) > 0) secim.kursun = t.kursun;
  const uyan = TAKIMLAR[t.takim].yem; if (uyan.includes(t.yem) && para.yem(t.yem) > 0) secim.yem = t.yem; else if (!uyan.includes(secim.yem)) secim.yem = uyan[0];
  secimSakla(); oda.yay(); S.secim(); titret([0.2, 0.4, 0.06]);
  bildir(`Son takımın kuruldu: ${TAKIMLAR[secim.takim].ad}, ${yemAdi().toLocaleLowerCase('tr')}${kursunlu() ? ', ' + secim.kursun + ' g' : ''}.`, 3);
}
if (!KURSUNLAR.includes(secim.kursun)) secim.kursun = VARSAYILAN_TAKIM.kursun;
if (!YEM_BOY[secim.yemBoy]) secim.yemBoy = 1;

// ---------- iğnedeki yem ----------
// kaçan vuruşta, kaçan ya da alınan balıkta doğal yem gider; sahte yem iğnede kalır
let yemli = true, seciciAcik = false, yemAc = false, yemAcT = 0, bakHedef = null;
const sahte = () => secim.takim === 'spin' || secim.takim === 'atcek' || secim.takim === 'capari';
// dibe bırakılan (tekne altı) takımlar ve kurşunlu takımlar; kanca sayısı yemin ne kadar dayanacağını belirler
const dikeyAt = () => secim.takim === 'daldirma' || secim.takim === 'capari';
const dipli = () => ['dip', 'daldirma', 'uclu', 'yayli', 'yaylitek', 'surgulu', 'capari'].includes(secim.takim);
const cesitNo = () => cesitId(secim.takim, secim.cesit?.[secim.takim]), cesit = () => cesitBilgi(secim.takim, cesitNo()); // takımın nasıl bağlandığı (cesit.js)
const kanca = () => cesit().kanca ?? ({ uclu: 3, yayli: 3, capari: 5 })[secim.takim] ?? 1;
// her iğnenin yemi ayrıdır: 1 bütün, arası didiklenmiş, 0 boş. yemKalan ortalamasıdır
let ig = [1], yemKalan = 1, isirik = null; // isirik: balığın ya da haraminin uğraştığı iğne
// kopan pala: kösteğin ucu boş kalır, sondaki sıralar eksik sayılır. Çantadan yenisi bağlanana kadar kalanlarla avlanılır
const eksik = () => (sahte() ? 0 : Math.min(kanca(), para.eksik(secim.takim))), saglam = () => ig.length - eksik(), igGor = () => (eksik() ? ig.map((x, i) => (i < saglam() ? x : -1)) : ig);
const igneAd = () => igGor().map((x) => (x < 0 ? '×' : x <= 0 ? '○' : x < 0.85 ? '◐' : '●')).join(''), doluIgne = () => ig.filter((x) => x > 0).length;
const igHesap = () => { yemKalan = ig.reduce((t, x) => t + x, 0) / Math.max(1, saglam()); if (doluIgne() === 0) { yemli = false; yemKalan = 0; } };
const isirilan = () => { if (isirik == null || !(ig[isirik] > 0)) { const l = ig.map((x, i) => i).filter((i) => ig[i] > 0); isirik = l.length ? l[Math.random() * l.length | 0] : 0; } return isirik; };
let igne = null, yemUyari = ''; // iğnedeki yem: { k, n, boy, s }. Kutuda ne seçilirse seçilsin suya bu iner
const igneK = () => (!sahte() && yemli && igne ? igne.k : secim.yem), igneBoy = () => (!sahte() && yemli && igne ? igne.boy : secim.yemBoy), igneTaze = () => (!sahte() && igne ? igne.s : 100);
const igneGeri = () => { const n = igne && yemli ? ig.filter((x) => x > 0.8).length : 0; if (n) para.yemEkle(igne.k, n, igne.boy, igne.s); igne = null; }; // dokunulmamış yem kutuya döner
const yemHazir = () => (sahte() ? para.yem(secim.yem) > 0 : yemli);
// hepsi: takım koptu. Yoksa yalnız balığın ağzındaki iğne boşalır
// yem ne kadar dayanır: türü, boyu, iğnenin tutuşu. Tazelikten ayrıdır
const yemDayan = () => (YEM_PAKET[igneK()]?.dayan ?? 1) * [0.8, 1, 1.35][igneBoy()] * cengel().dayan * (['kurt', 'mamun', 'cimcim', 'sulunez'].includes(igneK()) ? cengel().canli ?? 1 : 1);
const artik = (b, i) => { // balığın ağzından kalan parça: yutan ve kıran bir şey bırakmaz
  if (!b || b.baba || b.id === 'sinarit' || ['kapma', 'saldiri', 'agir'].includes(b.vurus)) return 0;
  return Math.random() < Math.min(0.6, 0.35 * Math.sqrt(yemDayan())) ? Math.min(ig[i], rastgele(0.2, 0.5)) : 0;
};
// n pala gitti: i. sıradaki çıkar, kalanlar öne kayar
function palaGitti(n, i = 0) {
  if (sahte() || deneme?.takimsiz) return; if (ig.length !== kanca()) ig = Array(kanca()).fill(0);
  if (n >= saglam()) ig.fill(0); else { ig.splice(i, 1); ig.push(0); }
  para.eksikYaz(secim.takim, Math.min(ig.length, eksik() + n)); isirik = null; if (yemli) igHesap();
}
// çantadan iğne ve köstek bağlar. O iğne bittiyse elindeki başkası, hiç yoksa kaptanınki
function palaBagla() {
  const n = eksik(); if (!n) return '';
  let soz = '';
  for (const [t, yedek, L] of [['igne', 'cinu4', IGNELER], ['kostek', 'ince', KOSTEKLER]]) if (!para.stok(t, secim[t])) {
    const b = Object.keys(L).filter((id) => para.sahip(t, id) && para.stok(t, id) > 0).sort((x, y) => Math.abs(L[x].kg - L[secim[t]].kg) - Math.abs(L[y].kg - L[secim[t]].kg))[0];
    if (b) { soz += ` ${L[secim[t]].ad} bitti, ${L[b].ad} bağladın.`; secim[t] = b; } else { secim[t] = yedek; para.stokYaz(t, yedek, 3); soz += ` ${t === 'igne' ? 'İğnen' : 'Kösteğin'} bitmişti, kaptan 3 tane verdi.`; }
    secimSakla();
  }
  const k = Math.min(n, para.stok('igne', secim.igne), para.stok('kostek', secim.kostek)); para.stokKullan('igne', secim.igne, k); para.stokKullan('kostek', secim.kostek, k); para.eksikYaz(secim.takim, n - k); S.disli?.(0.3); if (yemli) igHesap();
  { const s = Math.max(0, kanca() - n); para.palaYaz(secim.takim, n - k, k ? Math.round((para.sivri(secim.takim) * s + 100 * k) / (s + k)) : para.sivri(secim.takim)); } return `Çantandan ${k} pala bağladın, ${para.stok('igne', secim.igne)} iğnen kaldı.${soz}`;
}
// ucu körelen iğne yem başında değişir; çantada iğne yoksa eğelenir (yenisi kadar olmaz)
function igneYenile() {
  if (sahte() || deneme?.takimsiz || para.sivri(secim.takim) >= EK.KOR) return '';
  const n = Math.max(1, saglam()), var_ = para.stok('igne', secim.igne) >= n; if (var_) para.stokKullan('igne', secim.igne, n);
  para.palaYaz(secim.takim, eksik(), var_ ? 100 : 65); uyarilan.igne = 100; S.disli?.(0.3);
  return var_ ? `Körelen ${n > 1 ? n + ' iğneyi' : 'iğneyi'} değiştirdin, çantanda ${para.stok('igne', secim.igne)} kaldı.` : 'Yedek iğnen yok: ucunu eğeledin, idare eder.';
}
const yemGitti = (hepsi, b) => { if (sahte() || !yemli) return; if (hepsi) ig.fill(0); else { const i = isirilan(); ig[i] = artik(b, i); } isirik = null; igHesap(); };
// ısırılan iğneden yer: sert, iri, taze yem daha uzun dayanır
const yemEksil = (miktar, enAz = 0) => { if (sahte() || !yemli) return; const i = isirilan(), x = ig[i] - miktar * sevKat('yem') / (yemDayan() * (0.6 + 0.4 * igneTaze() / 100)); ig[i] = Math.max(Math.min(enAz, ig[i]), x < 0.08 ? 0 : x); igHesap(); };
const yemGram = () => (sahte() ? 0 : (YEM_PAKET[igneK()]?.gr ?? 6) * [0.7, 1, 1.5][igneBoy()]); // yuttuğu yem balığı doyurur
const yemYuttu = (b, hepsi) => { if (b && !sahte() && yemli) balik.yedi(b, yemGram() * ig[isirilan()]); yemGitti(hepsi, b); };
// çuvaldan takımına uyan yem çıkar: karides, sardalya ya da midye
const cuvalYem = () => ['karides', 'sardalya', 'midye'].find((k) => TAKIMLAR[secim.takim].yem.includes(k)) ?? 'karides';
function cuvalAl() {
  const k = cuvalYem(), n = para.cuval(k); if (n) { S.carpma(0.05); return bildir(n + '.', 3); }
  S.para(); bildir(`Kaptan çuvaldan ${CUVAL.adet} ${yemAdi(k).toLocaleLowerCase('tr')} verdi, dünkü yem.`, 4.5); menuCiz();
}
// yaylı kurşunun hamuru
const yayli = () => secim.takim.startsWith('yayli'), hamur = hamurKur({ stok: () => para.yem('hamur'), harca: () => para.yemKullan('hamur', 1) });
const hamurSik = (oto) => {
  if (!yayli()) { if (!oto) bildir('Hamur, yaylı kurşunun yayına sıkılır. Çantandan yaylı takımı seçersen buradan doldurursun.', 4); return ''; }
  const h = hamur.sik(secim.yem, oto); if (!h) return ''; if (h.ayni) { if (!oto) bildir('Yay sade hamurla dolu. Kendi hamurun olursa başka çeşit de sıkarsın.', 3); return ''; }
  S.secim(); titret([0.35, 0.3, 0.1], [0, 0.4, 0.05, 0.16]); const m = `Yaya ${h.ad.toLocaleLowerCase('tr')} sıkıldı: ${h.not}.${h.kaptan ? ' Hamurun bitmiş, kaptan kendi kovasından verdi.' : ''}`; if (!oto) bildir(m + (h.kaptan ? '' : ' Çeşidi değiştirmek için bir daha sık.'), 4); return m;
};
const yemAdi = (k = secim.yem) => YEMLER[k].replace(/ \(.*/, '');
// dolapta hiç doğal yem kalmadıysa kaptan kendi yeminden verir: denizde kimse eli boş kalmaz
function yemTak() {
  if (sahte()) { if (!yemHazir()) bildir(`${yemAdi()} kalmadı. İskelede Yemci'de var; takım sekmesinden başka takıma geçebilirsin.`, 4); return; }
  const tam = kanca(); if (ig.length !== tam) { igneGeri(); ig = Array(tam).fill(0); yemli = false; }
  const bagSoz = eksik() >= tam ? palaBagla() : ''; let N = saglam(); // hepsi koptuysa önce takım bağlanır
  const kor = igneYenile();
  // aynı yemse yalnız boşalan ve çok didiklenen iğneye takılır, sağlam olana dokunulmaz
  const ayni = igne && yemli && igne.k === secim.yem && (igne.boy === secim.yemBoy || igne.boy === para.yemBoyu(secim.yem, secim.yemBoy));
  const bosBul = (sinir) => ig.map((x, i) => i).filter((i) => i < N && ig[i] < sinir); let bos = ayni ? bosBul(0.5) : null; if (ayni && !bos.length) bos = bosBul(0.85);
  if (ayni && !bos.length && eksik()) { const m = palaBagla(); N = saglam(); elVer(false); titret([0.2, 0.4, 0.06]); return bildir(m + ' Yem takmak için bir daha bas.', 4); } // kalan iğneler dolu: bu basış eksik palayı bağlar
  if (kor && ayni && !bos.length) { elVer(false); titret([0.2, 0.4, 0.06]); return bildir(kor, 4); }
  if (ayni && !bos.length && igneTaze() > 50) { bildir(N > 1 ? 'Bütün iğneler dolu.' : `İğnedeki yem sağlam: dayanıklılık ${yuzde(yemKalan)}.`, 2); return; }
  if (ayni && bos.length && bos.length < N && para.yem(secim.yem)) {
    const al = para.yemKullan(secim.yem, bos.length, secim.yemBoy), kalan = N - bos.length;
    bos.slice(0, al.n).forEach((i) => (ig[i] = 1)); igne.s = (igne.s * kalan + al.s * al.n) / (kalan + al.n); igne.n = doluIgne(); isirik = null; igHesap();
    elVer(false); S.secim(); titret([0.2, 0.4, 0.06]); bildir(`${al.n === 1 ? 'Boş iğneye' : al.n + ' boş iğneye'} ${yemAdi().toLocaleLowerCase('tr')} taktın ${igneAd()}.${kor ? ' ' + kor : ''} Kutunda ${para.yem(secim.yem)} kaldı.`, 2.5); return;
  }
  igneGeri();
  if (!para.yem(secim.yem)) {
    const l = TAKIMLAR[secim.takim].yem.filter((k) => para.yem(k) > 0);
    if (l.length) secim.yem = l.sort((a, b) => para.yem(b) - para.yem(a))[0]; // o yem bitti: dolaptakine geçer
    else { para.yemEkle('karides', 4); secim.yem = 'karides'; kaptanDe2('fakir', 3, { ara: 2 }); bildir('Yemin bitmiş. Kaptan kendi kovasından 4 karides verdi.', 4.5); }
    secimSakla();
  }
  igne = para.yemKullan(secim.yem, N, secim.yemBoy) || null; elVer(false); yemli = true; isirik = null; ig = ig.map((x, i) => (i < (igne?.n ?? 1) ? 1 : 0)); igHesap(); S.secim(); titret([0.25, 0.5, 0.08], [0, 0.6, 0.03, 0.18]); bildir(`${bagSoz ? bagSoz + ' ' : ''}${kor ? kor + ' ' : ''}${YEM_BOY[igneBoy()]} ${yemAdi().toLocaleLowerCase('tr')} iğnede${tam > 1 ? ' ' + igneAd() : ''}${eksik() ? `, ${eksik()} pala eksik: bağlamak için yeniden bas` : ''}${igneTaze() < 50 ? ', ama ' + tazeAd(igneTaze()) + ': balık nazlanır' : ''}. Kutunda ${para.yem(secim.yem)} kaldı.`, 2.5);
}
function yemBak() { // yukarı çekince iğnede ne kaldığı görünür
  if (!sahte()) { const n = saglam(), bos = n - doluIgne(); if (n <= 0) return bildir('Takımın ucu boş: iğne kopmuş. Yem kutunun başında yenisini bağla.', 3.5); bildir(!yemli ? 'Yem gitmiş! Haramiler götürmüş olabilir. Yeni yem tak.' : bos ? `${n} iğneden ${bos} tanesi boşalmış ${igneAd()}. Kutundan yalnız boşlara takabilirsin.` : yemKalan < 0.85 ? (yemKalan < 0.5 ? `Yemden az bir parça kalmış, dayanıklılık ${yuzde(yemKalan)}. Tazele: iri balık bakmaz.` : `Yem didiklenmiş, dayanıklılık ${yuzde(yemKalan)}. İstersen tazele.`) : igneTaze() < 50 ? 'Yem suda solmuş, kokusu gitmiş. Tazelersen iyi olur.' : 'Yem yerinde duruyor.', 3.5); }
}
// harami: ufak balıklar yemi hafif hafif tıkırdatır, bazen de yiyip kaçar; iğne sudayken belli olmaz
function haramiYokla(dt) {
  if (o.haramiTik > 0) {
    if ((o.haramiSira -= dt) > 0) return;
    o.haramiSira = rastgele(0.07, 0.35);
    o.tik = 0.05; o.tikGuc = 0.1; o.dalis = Math.max(o.dalis, secim.takim === 'samandira' ? 0.2 : 0.12);
    titret([0, 0.16, 0.025]); S.tik();
    if (!--o.haramiTik && Math.random() < 0.6) haramiYedi();
    if (!o.haramiTik) isirik = null;
    return;
  }
  if (((o.harami ??= rastgele(10, 24)) , (o.harami -= dt)) > 0) return;
  { let u = 0; for (const f of balik.liste) if (f.kilo < 0.16 && !f.mesgul && Math.hypot(f.x - yem.x, f.z - yem.z) < 6) u++; o.haramiN = u; }
  o.harami = rastgele(25, 50) / (1 + Math.min(1.6, o.haramiN * 0.11)) * (secim.takim.startsWith('yayli') ? 0.7 : 1) * (cesit().harami ?? 1);
  if (Math.random() < 0.3) { haramiYedi(); isirik = null; return; } // küçük ağızlar ucundan sessizce kemirir: ne kamış oynar ne yazı çıkar
  o.haramiTik = 3 + (Math.random() * 5 | 0); o.haramiSira = 0;
}
// bekleme uzadıkça iğnenin başına üşüşen çoğalır; yemin bittiği ancak yukarı sarınca görülür
function haramiYedi() { const c = 1 + Math.min(1, o.t / 180); yemEksil(rastgele(0.1, 0.26) * c); if (kanca() > 1 && Math.random() < 0.6) { isirik = null; yemEksil(rastgele(0.1, 0.26) * c); } }
let yemHtml = '', kutuT = -1;
// küçük parça ufak balığa da sığar, iri parça yalnız irisine gider
const boyEtki = (b) => (sahte() || igneBoy() === 1 ? 1 : igneBoy() === 0 ? sinirla(0.55 / (b.kilo + 0.15), 0.55, 1.3) : sinirla(b.kilo / 0.6, 0.25, 1.35));

// herkesin yem kutusu orta masada, üstünde adı yazar; kamara duvarındaki ortak kutudan da alınır: hangisi yakınsa
const kutumBen = () => KUTU_YERI(oda?.yerim ?? 0), kutum = () => { const k = kutumBen(), [x, z] = YEM_DOLABI; return !konum.kat && Math.hypot(konum.x - x, konum.z - z) < Math.min(1.5, Math.hypot(konum.x - k.x, konum.z - k.z)) ? { x, z, y: 0.75 } : k; };
const masaUzak = () => { const k = kutum(); return Math.hypot(konum.x - k.x, konum.z - k.z); };
const masaYaw = () => { const k = kutum(); return Math.atan2(konum.x - k.x, konum.z - k.z); };
const yuksekte = () => kattaMi(konum); // üst katta ya da merdivende: güvertedeki işler kapalı
const masada = () => !dumen && !yuksekte() && !kamarada(konum.x, konum.z) && masaUzak() < 2.3;
// denize bakarken masadaki kutu araya girmesin: bakış gerçekten kutunun üstünde olmalı
const kutuyaBakiyor = () => { if (!masada() || bakis.pitch > -0.35) return false; const u = masaUzak(); return u < 1.9 && Math.abs(bakis.pitch + Math.atan2(GOZ - 0.9, u)) < 0.32 && Math.abs(Math.atan2(Math.sin(bakis.yaw - masaYaw()), Math.cos(bakis.yaw - masaYaw()))) * Math.min(1, u) < 0.3; };
// üst kattan olta: yan korkuluğun önünde, denize dönükken. Misina güverteye değmeden doğruca suya iner
const ustte = () => konum.kat === 1 && !dumen, ustYan = () => Math.sign(konum.x || 1);
const ustAvda = () => ustte() && ustKenar(konum.x, konum.z) && -Math.sin(bakis.yaw) * ustYan() > 0.42;
const yemKutuAc = () => { yemAc = true; yemAcT = zaman + 1.6; S.secim(); }; // kutu yalnız düğmeyle açılır; başka yere bakınca kapanır
const kutuyaDon = () => { yemKutuAc(); { const k = kutum(), u = masaUzak(); if (u < 0.45) { const x = konum.x + Math.sign(konum.x - k.x) * (0.47 - u); if (basilir(x, konum.z, konum.kat)) konum.x = x; } } bakis.yaw = masaYaw(); bakHedef = -sinirla(Math.atan2(GOZ - 0.87, masaUzak()), 0.45, 0.9); };
// malzeme çantası: takım yalnız oradan değişir. İskelede çanta sırtımızdadır
const cantam = () => CANTA_YERI(oda?.yerim ?? 0), cantaUzak = () => { const c = cantam(); return Math.hypot(konum.x - c.x, konum.z - c.z); };
const onumde = (x, z, menzil, egik) => { const dx = x - konum.x, dz = z - konum.z, m = Math.hypot(dx, dz); return m < menzil && bakis.pitch < egik && (m < 0.35 || (dx * -Math.sin(bakis.yaw) + dz * -Math.cos(bakis.yaw)) / m > 0.85); };
const cantada = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && onumde(cantam().x, cantam().z, 1.6, -0.35);
const hamurda = () => { if (o.hal !== 'hazir' || dumen || yuksekte() || konum.kat || karada(konum.x, konum.z) || bakis.pitch > -0.3) return false; const dx = HAMUR_KOVASI[0] - konum.x, dz = HAMUR_KOVASI[1] - konum.z, s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), on = -dx * s - dz * c; return on > 0 && on < 1.5 && Math.abs(dx * c - dz * s) < 0.21; };
const balikMasasinda = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && onumde(BALIK_MASASI[0], BALIK_MASASI[1], 1.4, -0.3);
const cantaElde = () => karada(konum.x, konum.z) || (!yuksekte() && cantaUzak() < 1.7);
const CANTA_UZAK = 'Takım malzeme çantandan değişir. Çantan küpeştenin dibinde, üstünde adın yazıyor: yanına git.';
const cantaAc = () => { S.sesAc(); menuAc(true); if (!menuAcik) return; menuCanta = true; kumeyeGec(1); };
const masayaGit = () => bildir('İğne boş. Yem kutun orta masada, üstünde adın yazıyor: yanına git.', 3);
// yem kutusunda seçim: ←→ yem, ↑↓ parça boyu, ✕ tak
// elde olan yemler başa gelir: yeni oyuncu kaydırmadan bulsun
const yemDizi = () => { const l = TAKIMLAR[secim.takim].yem; return sahte() ? l : [...l.filter((k) => para.yem(k) > 0), ...l.filter((k) => !para.yem(k))]; };
function yemSec(g) {
  const liste = yemDizi();
  const yan = g.yan + (klavye.has('bas:ArrowRight') ? 1 : 0) - (klavye.has('bas:ArrowLeft') ? 1 : 0);
  if (yan) { secim.yem = dondur(liste, secim.yem, yan); secimSakla(); S.secim(); titret([0, 0.3, 0.03]); }
  if (g.ust && !sahte()) { secim.yemBoy = sinirla(secim.yemBoy + Math.sign(g.ust), 0, 2); secimSakla(); S.secim(); titret([0, 0.2, 0.03]); }
  if (g.onay) {
    bakHedef = -0.17; yemTak();
  }
}

// ---------- akıntı ve kurşun uyumu ----------
// saatin balığa etkisi: Normal seviyede saatIstahi ile aynıdır; artınca canlı saatler daha canlı, ötekiler daha durgun
const saatEtki = () => { const s = saatIstahi(), k = sevKat('saat'); return k === 1 ? s : 1 + (s - 1) * k - (k > 1 ? 0.25 * (k - 1) * (1 - (s - 1) / 0.35) : 0); };
const AKINTI = ['Meraya göre', 'Durgun', 'Hafif', 'Orta', 'Sert'];
const akintiGucu = () => (ayar.akinti ? [0, 0, 0.25, 0.5, 0.8][ayar.akinti] : mera().akinti);
const akintiAdi = () => { const a = akintiGucu(); return a < 0.1 ? 'durgun' : a < 0.35 ? 'hafif akıntı' : a < 0.65 ? 'orta akıntı' : 'sert akıntı'; };
// yemi dipte tutan en hafif kurşun: akıntı, ip kalınlığı ve derinlik büyüdükçe ağırlaşır
// öneri çizelgesi (metre; hafif, orta, sert akıntıda gram); aradaki değerler oranlanır, kalın ip bir tık ağır ister
const KURSUN_CIZELGE = [[4, 20, 30, 50], [10, 30, 50, 80], [22, 50, 80, 120], [40, 80, 120, 150], [60, 120, 150, 200]];
const onerKursun = (derin) => {
  const c = KURSUN_CIZELGE, d = sinirla(derin, 4, 60), i = Math.max(1, c.findIndex((s) => s[0] >= d)), k = (d - c[i - 1][0]) / (c[i][0] - c[i - 1][0]), a = sinirla((akintiGucu() - 0.2) / 0.3, 0, 2), j = Math.min(1, Math.floor(a));
  const s = [1, 2, 3].map((n) => c[i - 1][n] + (c[i][n] - c[i - 1][n]) * k);
  return (s[j] + (s[j + 1] - s[j]) * (a - j)) * Math.sqrt(misina().cap) * (akintiGucu() < 0.1 ? 0.7 : 1);
};
// dipte tutan en hafif ağırlık önerinin üçte ikisi kadardır
const gerekenKursun = (derin) => Math.max(15, onerKursun(derin) * 0.62);
const idealKursun = (derin) => { const l = KURSUNLAR.filter((k) => k <= kamis().agirlik[1]), o1 = onerKursun(derin); return l.find((k) => k >= o1 * 0.9) ?? l.at(-1) ?? KURSUNLAR[0]; };
const kursunOrani = (derin) => secim.kursun / gerekenKursun(derin);
// kurşun idealse vuruş net gelir; gereğinden ağırsa tıkırtıyı yutar, hafifse ipte bel yapar
const kursunHissi = (derin) => { if (!kursunlu()) return 1; const r = kursunOrani(derin); return (r < 0.85 ? 0.85 : sinirla(1.85 / r, 0.4, 1.15)) * sinirla(1.14 - 0.32 * secim.kursun / kamis().agirlik[1], 0.75, 1.1); };
// Gerçek tür: makaranın o anki doluluğu (kesilip eksilen + dışarıdaki misina), kurşunun ve yemin su direnci
const gobekK = () => TUR.gobek(turCm(makine()), makine().oran, misina().mm, Math.max(0, D.L) + Math.max(0, Math.min(misina().boy, EK.kapasite(secim.makine, misina())) - ipM()));
const turCmSimdi = () => turCm(makine()) * (gercek() ? gobekK() : 1);
const kurCA = () => TUR.kursunCA(secim.takim, secim.kursun, hamur.d), yemCA = () => TUR.yemCA(secim.takim, igGor(), igneBoy());
// makaranın o anki toplama gücü: misina dışarıdayken göbek incelir, ağır kurşun kolu yavaşlatır
const ipM = () => Math.min(para.ipM(secim.misina), EK.kapasite(secim.makine, misina())); // makarada gerçekten sarılı metre
const sarGucu = () => (zaman < tutukBit ? 0.06 : 1) * enerji.kol * makine().hiz * (gercek() ? gobekK() : 1 - 0.18 * Math.min(1, D.L / misina().boy)), kursunYuku = () => (gercek() ? TUR.kolYavas(TUR.takimYuku(kursunlu() ? secim.kursun / 1000 : 0.02, kurCA() + yemCA(), duzSar() * makine().hiz, D.y < 0 ? D.L : 0, misina().mm), makine().drag) : kursunlu() ? 1 / (1 + secim.kursun * 0.0016 / Math.sqrt(makine().drag)) : 1);
const kamisUyumu = () => (kamisUygun(kamis(), secim.takim) ? 1 : 0.88) * agirlikUyumu();
const agirlikUyumu = () => { if (!kursunlu()) return 1; const [az, cok] = kamis().agirlik; return secim.kursun > cok ? 0.75 : secim.kursun < az ? 0.85 : 1; };
const ipMi = () => misina().tip === 'ip';
const BOSLUK_AD = ['Affedici', 'Gerçekçi', 'Sert'];
const boslukKat = () => [0.3, 1, 2.2][ayar.boslukHassas ?? 1];
let kalamaAyari = 0.7, dumen = false;

let yemleme = null; // yem kovası (yemleme.js)
let sefer = null, hal = null, kira = null, hasar = null; // iskele yolculuğu ve balık hali
function meraKur() {
  TUR.turVer(ayar.tur);
  dunya.meraSec(secim.mera);
  balik.karaVer(dunya.engel, !!mera().kafes); balik.istekVer(yemCeker); balik.meraSec(secim.mera);
  yemleme?.mera();
  sefer?.yerles();
}
function yoreyeGir({ x, z, h }) { Object.assign(balik.tekne, { x, z, h }); dunya.kaydir(balik.tekne); }
const oltaTopla = () => { if (['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal)) return; birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false }); };
// balıkların durduğu yerler: odada herkeste aynı
const meraHaber = () => ({ ne: 'mera', mera: secim.mera, yerler: balik.yerler });
let bekleyenYerler = null;
const dondur = (liste, deger, yon) => liste[(liste.indexOf(deger) + yon + liste.length) % liste.length];
const sira = (anahtar, tablo) => (y) => { secim[anahtar] = dondur(Object.keys(tablo), secim[anahtar], y); };
// kamış, makine ve ip: yalnız sahip olunanlar seçilir, ötekiler mağazadan alınır
const benim = (ad, tablo) => Object.keys(tablo).filter((k) => para.sahip(ad, k) && !kapali(ad, k));
const rafSoyle = () => bildir('Elinde başkası yok. Mağazadan alabilirsin.', 3);
const benimSira = (ad, tablo) => (y) => { const l = benim(ad, tablo); if (l.length < 2) return rafSoyle(); secim[ad] = dondur(l, secim[ad], y); };
function takTak(t, id) { if (o.hal !== 'hazir' || !cantaElde()) return false; secim[t] = id; secimSakla(); oda.yay(); return true; }
function takimDenetle() {
  if (!$('oda').hidden || !kayit.id || o.hal !== 'hazir') return;
  let d = false;
  for (const t of ['kamis', 'makine', 'misina', 'kostek', 'igne', 'takim']) if (!para.sahip(t, secim[t]) || kapali(t, secim[t])) { secim[t] = (t === 'kamis' && benim(t, KAMISLAR).at(-1)) || VARSAYILAN_TAKIM[t]; d = true; }
  if (d) { if (!TAKIMLAR[secim.takim].yem.includes(secim.yem)) secim.yem = 'karides'; secimSakla(); oda.yay(); }
  const iade = para.iadeAl(); if (iade) bildir(`${para.iadeNe}. Verdiğin ${tl(iade)} cebine geri döndü.`, 8);
  if (para.eskidenMi()) bildir('Yeni dönem: herkes en baştan başlıyor. Av kaydın duruyor; takım, yem ve para sıfırlandı. Tut, sat, takımını büyüt.', 9);
}
function denizeBirak(l) {
  const yon = Math.sign(konum.x || 1), k = karada(konum.x, konum.z), ky = kiyiya(konum.x, konum.z), [x, z] = !k ? [yon * 3, konum.z] : kiyiya(ky[0], 15.7);
  l.slice(0, 6).forEach((f, i) => setTimeout(() => { dunya.sicrat(x + rastgele(-0.4, 0.4), z + rastgele(-0.4, 0.4), 0.35 + Math.min(0.5, f.kg * 0.2)); S.sicrama(0.35, 0); }, i * 160));
}
const yuzde = (x) => '%' + Math.round(x * 100);
const ZORLUK = ['Kolay', 'Normal', 'Zor'];
const kursunlu = () => dipli();
// telefonda varsayılan kolay: kalama, demir, derinlik gibi ayrıntıları oyun kendisi halleder
const TELEFON = matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('dokun');
const sade = () => ayar.sade ?? TELEFON;
// kamış bir yere çarptı ya da yaslandı: hafif dokunuş yalnız duyulur, sert vuruş ve bastırarak yürümek kamışı yıpratır
let kamisVurT = -9, kamisZor = 0, kamisSoz = -99;
function kamisTemas(dt) {
  const c = olta.carpan, v = c.vurus; c.vurus = 0; c.kapali = ayar.oltaCarp === 0;
  if (elBos || oltaGizli() || !['hazir', 'bekle'].includes(o.hal)) { kamisZor = 0; return; }
  let d = 0;
  if (v > 0.6 && zaman - kamisVurT > 0.35) {
    kamisVurT = zaman; const s = sinirla((v - 0.6) / 7, 0, 1); S.darbe(c.mal, 0.12 + s * 0.88, panYer(olta.uc.x, olta.uc.z), true); titret([0.15 + s * 0.6, 0.2 + s * 0.4, 0.04 + s * 0.06]);
    if (v > 3) d += 0.25 + (v - 3) * 0.28;
    if (v > 6) S.catirti(0.35);
    if (v > 3 && zaman - kamisSoz > 45) { kamisSoz = zaman; bildir(`Kamışı çarptın! Dolaşırken ${dokunda() ? 'Oltayı bırak' : kol.bagli ? '↓' : 'V'} ile çantana koy.`, 3.5); }
  }
  kamisZor = c.zor > 0.35 ? kamisZor + dt : Math.max(0, kamisZor - dt * 2);
  if (kamisZor > 0.6) { d += c.zor * 1.6 * dt; if ((catirT -= dt) < 0) { catirT = rastgele(0.8, 1.5); S.catirti(0.5); titret([0.5, 0.3, 0.05]); if (zaman - kamisSoz > 12) { kamisSoz = zaman; bildir('Kamış çatırdıyor! Zorlama, geri çekil.', 2.5); } } }
  if (!(d > 0) || !yiprat('kamis', d, 0, true)) return;
  const ad = KAMISLAR[secim.kamis].ad.split(' ·')[0]; S.catirti(1.4); TIT.kopma(); secim.kamis = EK.DEDE; secimSakla(); oda.yay(); if (o.hal === 'bekle') { birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false }); }
  bildir(`${ad} kırıldı! Çok zorladın. Dededen kalma kamışa döndün.`, 5);
}
const guc4 = () => takimGucu(kamis(), makine(), misina(), kostek(), sahte() ? null : cengel()); // takımın gücü: en zayıf halka
// ---------- yıpranma ----------
let tutukBit = 0, tutukSoz = -99, catirT = 0, sarilanM = 0; const uyarilan = {};
const kaliteSi = (t) => EK.kaliteOf(t, secim[t], KAMISLAR[secim.kamis]);
function yiprat(t, d, b = 0, kirma = false) { // kirma: parça bu işte kırılabilir (yalnız balık çekerken)
  if (deneme?.takimsiz) return false;
  const id = secim[t], k = t + id, h = para.parca(t, id), P = t === 'kamis' ? KAMISLAR[id] : MAKINELER[id]; d *= sade() ? 0.5 : 1; if (!kirma) d = Math.max(0, Math.min(d, h.d - 1));
  const bitti = para.yipran(t, id, d, b), n = para.parca(t, id), es = n.d <= 0 ? 0 : n.d < 10 ? 10 : n.d < 25 ? 25 : n.d < 40 ? 40 : 100, ad = t === 'kamis' ? 'Kamışın' : 'Makinen';
  if (es < (uyarilan[k] ?? 100)) bildir({ 40: `${ad} yıprandı. İskelede Nermin Abla tamir eder.`, 25: `${ad} tamir istiyor, gücü düştü.`, 10: `${ad} kırılmak üzere! Tamir ettirmezsen çöp olur.` }[es] ?? '', 4);
  uyarilan[k] = es;
  if (bitti && id === EK.DEDE) { S.catirti(1); bildir(`${P.ad.split(' ·')[0]} çatladı. İş görür ama çok zayıf: tamir ettir.`, 5); return false; }
  return bitti;
}
// ip ve iğne ucu: azalınca bir kez haber verir
const esik = (k, v, sozler) => { const e = sozler.find(([s]) => v < s)?.[0] ?? 100; if (e < (uyarilan[k] ?? 100)) bildir(sozler.find(([s]) => s === e)[1], 4); uyarilan[k] = e; };
function ipYiprat(n) { if (deneme?.takimsiz || !(n > 0)) return; esik('ip' + secim.misina, para.ipYor(secim.misina, n * (sade() ? 0.5 : 1)), [[12, 'İpin kopmak üzere! İskelede yenisini sardır.'], [25, 'İpin inceldi, taşıdığı yük azaldı. Yeni ip sardır.'], [45, 'İpin yıprandı.']]); }
function igneKorelt(n) { if (deneme?.takimsiz || sahte()) return; esik('igne', para.sivriDus(secim.takim, n * (sade() ? 0.6 : 1)), [[15, 'İğnenin ucu küt, balık zor takılır. Yem kutunun başında değiştir.'], [EK.KOR, 'İğnenin ucu köreldi. Yem takarken yenisini bağlarsın.']]); }
// ekrandaki uyarı: yalnız ilgilenmek gerekeni söyler, en acil iki tanesi: [yazı, renk]. Hepsi Takım ve çanta ekranında durur
function halBar() { const l = halUyari().sort((a, b) => a[2] - b[2]); return l.slice(0, 2); }
function halUyari() {
  const t = para.tok, l = t < TOK.ac || t > TOK.fazla ? [[tokAd(t), tokRenk(t), t < TOK.ac ? t : 34, t < TOK.ac ? 'ac' : 'tok']] : []; if (para.borc) l.push([`Borç ${tl(para.borc)}`, para.borc > para.tl ? '#ff8a6b' : '#ffd166', para.borc > para.tl ? 8 : 30, 'borc']);
  if (elBos || kovam.elde || dumen) return l;
  const hk = para.parca('kamis', secim.kamis).d, m = para.parca('makine', secim.makine), ip = para.ipHal(secim.misina), s = para.sivri(secim.takim), e = (ad, v, k) => { if (v < 35) l.push([`${ad} %${Math.max(0, Math.round(v))}`, EK.halRenk(v), v, k]); };
  const yag = m.b < 35 && m.b < m.d; e('Kamış', hk, 'kamis'); e(yag ? 'Makine yağı' : 'Makine', Math.min(m.d, m.b), yag ? 'yag' : 'makine'); e('İp', ip, 'ip'); if (!sahte() && saglam() > 0) e('İğne ucu', s, 'igne');
  return l;
}
// balığın o anki asılması kamışı ve makineyi yorar; kırılan parçanın adı döner
function ekipYuk(kg, dt, kayarkenSar) {
  const K = KAMISLAR[secim.kamis], M = MAKINELER[secim.makine], ky = kg / (5.9 * K.guc ** 2), my = kg / (7 * M.drag ** 1.8), kk = kaliteSi('kamis'), mk = kaliteSi('makine');
  let dk = EK.kamisYipranma(ky, kk, dt), dm = EK.makineYipranma(my, mk, para.parca('makine', secim.makine).b, kayarkenSar, dt);
  if ((catirT -= dt) < 0 && (ky > EK.RAHAT[kk - 1] * 1.15 || my > EK.RAHAT[mk - 1] * 1.15)) { // yük sınırı aştı: çatırdar, duyulur
    const kamisMi = ky / EK.RAHAT[kk - 1] >= my / EK.RAHAT[mk - 1]; catirT = rastgele(5, 9);
    dk += EK.darbeHasari(ky, kk); dm += EK.darbeHasari(my, mk); S.catirti(kamisMi ? 0.8 : 0.5, !kamisMi); titret([0.9, 0.4, 0.05], [0, 0.8, 0.04, 0.08]);
    if (!o.catirUyari) { o.catirUyari = true; bildir(kamisMi ? 'Kamış çatırdıyor! Kalamayı gevşet, zorlama.' : 'Makine zorlanıyor! Kalamayı gevşet, zorlama.', 3); }
  }
  ipYiprat(EK.ipYipranma(kg / misina().kg, ipMi(), dt));
  return yiprat('kamis', dk, 0, true) ? 'kamis' : yiprat('makine', dm, 0, true) ? 'makine' : '';
}
function parcaKirildi(t) {
  const ad = (t === 'kamis' ? KAMISLAR : MAKINELER)[secim[t]].ad.split(' ·')[0];
  S.catirti(1.4, t === 'makine'); S.kopma(); TIT.kopma();
  kacti(`${ad} kırıldı, takım koptu! Bu ${t === 'kamis' ? 'kamış' : 'makine'} artık çöp. ${t === 'kamis' ? 'Dededen kalma kamışa' : 'Eski makineye'} döndün.`);
  secim[t] = EK.DEDE; secimSakla(); oda.yay();
}
const KG = (b) => b.kilo + (b === o.balik ? katar.kg : 0); // uçtaki toplam ağırlık
const yukO = (b) => yukOrani(KG(b), b.guc, guc4()) * (deneme?.takimsiz ? 0 : 1);
const MENU = [ // [ad, değer, değiştir, görünür mü, iş satırı mı, simge]
  ['Mera', () => MERALAR[bakilan].ad, (y) => { bakilan = dondur(Object.keys(MERALAR), bakilan, y); }, null, false, 'pusula'],
  ['Bu meraya git', () => `Yol ${sureYaz(yolSuresi(secim.mera, bakilan, 11 * kira.t.hiz))}${oda.acik && oda.kisiler.length > 1 ? ', bütün tekne gider' : ''}`, () => { const m = bakilan; menuBitir(() => yoreyeGit(m)); }, () => bakilan !== secim.mera, true, 'dumen'],
  ['Takım', () => TAKIMLAR[secim.takim].ad, (y) => {
    benimSira('takim', TAKIMLAR)(y);
    if (!TAKIMLAR[secim.takim].yem.includes(secim.yem)) secim.yem = TAKIMLAR[secim.takim].yem[0];
  }, null, false, 'canta'],
  ['Bağlanış', () => `${cesit().ad}${cesitUygun() ? ' · buraya uygun' : ''}`, (y) => { secim.cesit = { ...secim.cesit, [secim.takim]: dondur(cesitSirasi(secim.takim), cesitNo(), y) }; }, () => cesitSirasi(secim.takim).length > 1, false, 'igne'],
  ['Yem', () => `${YEMLER[secim.yem]} · ${para.yem(secim.yem)} adet`, (y) => { secim.yem = dondur(TAKIMLAR[secim.takim].yem, secim.yem, y); }, null, false, () => secim.yem],
  ['Yem boyu', () => { const n = para.yemBoy(secim.yem)[secim.yemBoy]?.[0] ?? 0; return `${YEM_BOY[secim.yemBoy]} · ${n} adet`; }, (y) => { secim.yemBoy = sinirla(secim.yemBoy + y, 0, YEM_BOY.length - 1); }, () => !sahte(), false, () => secim.yem],
  ['Şamandıra boyu', () => secim.derinlik + ' m', (y) => { secim.derinlik = sinirla(secim.derinlik + y, 1, 40); }, () => secim.takim === 'samandira', false, 'samandira'],
  ['Kurşun', () => `${secim.kursun} g · ideal ~${idealKursun(dipDerin())} g · çantanda ${para.stok('kursun', secim.kursun)}`, (y) => { secim.kursun = dondur(KURSUNLAR.filter((k) => k === secim.kursun || para.stok('kursun', k) > 0), secim.kursun, y); }, kursunlu, false, 'kursun'],
  ['Son takım', () => { const t = sonTakim(); return t ? `${TAKIMLAR[t.takim].ad.replace(/ \(.*/, '')} · ${YEMLER[t.yem] ?? ''} · ${t.kursun} g` : ''; }, () => sonTakimKur(), () => !!sonTakim(), true, 'canta'],
  ['Hedef balık', () => `${kisaAd(secim.hedef)}${TURLER[secim.hedef].kafadan && !TURLER[secim.hedef].kollu ? ' · gece, lamba ışığında' : mera().balik[secim.hedef] ? '' : ' · bu merada yok'}`, (y) => { secim.hedef = dondur(Object.keys(TURLER).filter((k) => !kapali('tur', k)), secim.hedef, y); }, null, false, 'balik'],
  ['Önerilen takımı kur', () => (oneriKurulu() ? 'Kurulu: takımın bu balığa hazır' : 'Kamış, makine, ip, köstek ve yem tek dokunuşta'), () => oneriKur(), null, true, 'canta'],
  ['Mağaza', () => `Kamış, makine, ip, yem al · ${tl(para.tl)}`, () => menuBitir(() => hal.ac('al')), null, true, 'canta'],
  ['Kamış türü', () => KAMIS_TUR[kamis().tur].ad, (y) => { const l = benim('kamis', KAMISLAR), tr = [...new Set(l.map((k) => KAMISLAR[k].tur))]; if (tr.length < 2) return rafSoyle(); const t = dondur(tr, kamis().tur, y); secim.kamis = l.filter((k) => KAMISLAR[k].tur === t).at(-1); }, null, false, 'kaldir'],
  ['Kamış', () => kamis().ad, (y) => { const l = benim('kamis', KAMISLAR).filter((k) => KAMISLAR[k].tur === kamis().tur); if (l.length < 2) return rafSoyle(); secim.kamis = dondur(l, secim.kamis, y); }, null, false, 'kaldir'],
  ['Makine', () => makine().ad, benimSira('makine', MAKINELER), null, false, 'makara'],
  ['İp / misina', () => misina().ad, benimSira('misina', MISINALAR), null, false, 'tel'],
  ['Köstek', () => kostek().ad, benimSira('kostek', KOSTEKLER), null, false, 'igne'],
  ['İğne', () => `${cengel().ad} · ${para.stok('igne', secim.igne)} adet`, benimSira('igne', IGNELER), () => !sahte(), false, 'igne'],
  ['Deniz, balık ve zorluk', () => 'Ayarlar, Oynanış bölümünde', () => ayarlarAc(true, 'Oynanış'), null, true, 'kupa'],
];
// menü kümeleri: soldaki düğmeler
const KUME = [['Mera', 'pusula', ['Mera', 'Bu meraya git', 'Deniz, balık ve zorluk']], ['Olta', 'canta', ['Takım', 'Bağlanış', 'Yem', 'Yem boyu', 'Şamandıra boyu', 'Kurşun', 'Son takım']], ['Donanım', 'makara', ['Hedef balık', 'Önerilen takımı kur', 'Mağaza', 'Kamış türü', 'Kamış', 'Makine', 'İp / misina', 'Köstek', 'İğne']]];
// Ayarlar › Oynanış: oyunun kendi ayarları. herkes: teknedeki herkeste geçerli, Uygula denince arkadaşlara da gider
function oynanisAyar() {
  const tur = ayar.tur ?? 0, k = (grup, ad, liste, al, ver, vars, not, ek = {}) => ({ grup, ad, tur: 'sec', liste: liste.map((x, i) => (Array.isArray(x) ? x : [i, x])), al, ver, vars, not, ...ek }), h = { herkes: true };
  const a = (anah, vars) => [() => ayar[anah] ?? vars, (v) => { ayar[anah] = v; }, vars];
  const sev = (d) => SEVLER.map(([an, ad, , , not], i) => (DENIZ_SEV.includes(an) === d ? k(d ? 'Deniz ve balık' : 'Zorluk seviyeleri', ad, SEVIYE_AD, () => sevOku(i, tur), (v) => sevYaz(i, v, tur), 2, `${not} ${TUR.TUR_AD[tur]} türü için saklanır.`, { ...h, sev: true, ek: tur }) : null)).filter(Boolean);
  return [
    k('Oyun', 'Oyun türü', TUR.TUR_AD, () => tur, (v) => { ayar.tur = v; }, undefined, 'Keyif: balık sık vurur. Gerçek: süreler, boylar ve kaçışlar denizdeki gibidir. Seviyeler iki tür için ayrı saklanır.', h),
    ...(tur ? [] : [k('Oyun', 'Zorluk', ZORLUK, ...a('zorluk', 1), 'Balığın vuruşu, kaçışı ve takımın dayanması birlikte değişir.', h)]),
    ...sev(true),
    k('Deniz ve balık', 'Rüzgâr ve dalga', RUZGAR, ...a('ruzgar', 4), 'Değişken: rüzgâr gün içinde kendiliğinden döner.', h),
    k('Deniz ve balık', 'Hava', GOK, ...a('gok', 0), 'Gökyüzü ve yağmur.', h),
    k('Deniz ve balık', 'Akıntı', AKINTI, ...a('akinti', 0), 'Sert akıntıda dipte durmak için ağır kurşun gerekir.', h),
    ...sev(false),
    k('Yalnız sende', 'Oyun şekli', [[true, 'Kolay'], [false, 'Detaylı']], sade, (v) => { ayar.sade = v; }, undefined, 'Kolay: atma ve sarma az tuşla yapılır. Detaylı: her hareket sende.'),
  ];
}
let bakilan = secim.mera; // menüde bakılan mera; tekne ancak "Bu meraya git" deyince gider
const DIP_YAZI = { ot: 'otluk', kum: 'kum', kaya: 'kaya' }, resimler = {};
const turResmi = (id) => { // kılavuzdaki çizimin küçüğü, bir kez çizilir
  if (!resimler[id]) { const c = document.createElement('canvas'); c.width = 132; c.height = 64; balikCiz(c.getContext('2d'), TURLER[id], 61, 33, 112, {}); resimler[id] = c.toDataURL(); }
  return resimler[id];
};
const meraDerece = (m) => { const p = m.derin / 25 + m.akinti * 3; return p < 1.5 ? ['Kolay', 1] : p < 3 ? ['Orta', 2] : ['Zor', 3]; };
function meraHtml() {
  const m = MERALAR[bakilan], [ad, n] = meraDerece(m), derin = m.noktalar.map((x) => x.derin), tur = Object.entries(m.balik).sort((a, b) => b[1] - a[1]), tepe = tur[0][1];
  const yildiz = (v) => (v > tepe * 0.6 ? 'bol' : v > tepe * 0.3 ? 'var' : 'nadir');
  return `<div class="meraKart"><p class="etk"><span class="d${n}">${ad}</span><span>${Math.min(...derin)}-${Math.max(...derin)} m</span><span>${m.akinti < 0.3 ? 'zayıf' : m.akinti < 0.6 ? 'orta' : 'sert'} akıntı</span>${bakilan === secim.mera ? '<span class="bura">Şu an buradasın</span>' : ''}</p>
    <div class="noktalar">${m.noktalar.map((x) => `<span><b>${x.ad}</b> ${x.derin} m · ${DIP_YAZI[x.dip] ?? x.dip}</span>`).join('')}</div>
    <div class="turler">${tur.map(([id, v]) => `<figure class="${yildiz(v)}"><img src="${turResmi(id)}" alt=""><figcaption>${TURLER[id].ad.replace(/ \(.*/, '')}<small>${yildiz(v)}</small></figcaption></figure>`).join('')}</div></div>`;
}
const kisaAd = (id) => TURLER[id].ad.replace(/ \(.*/, ''), kgAd = (k) => (k < 1 ? Math.round(k * 20) * 50 + ' g' : k.toFixed(k < 5 ? 1 : 0).replace('.', ',') + ' kg');
const PARCA = [['takim', 'Takım', TAKIMLAR], ['yem', 'Yem', null], ['kamis', 'Kamış', KAMISLAR], ['makine', 'Makine', MAKINELER], ['misina', 'İp', MISINALAR], ['kostek', 'Köstek', KOSTEKLER], ['igne', 'İğne', IGNELER]];
const parcaAd = (k, tablo, v) => (tablo ? tablo[v].ad : YEMLER[v]).replace(/^(İp|Misina) · /, '').replace(/ \(senin\)/, '');
const oneriKurulu = () => { const r = takimOner(secim.hedef, para.sahip, yemVarMi); return PARCA.every(([k]) => secim[k] === r[k]); };
const yemVarMi = (k) => para.yem(k) > 0;
const suHali = () => ({ akinti: akintiGucu(), kaya: nokta(yem.x, yem.z)?.dip === 'kaya' }), cesitUygun = () => baglanisOner(secim.hedef, secim.takim, suHali()) === cesitNo();
let semaSon = ['', ''];
function baglanisHtml() { // eldeki takımın çizimi: köstek, fırdöndü ve kurşunun yeri
  const im = secim.takim + '.' + cesitNo(); if (semaSon[0] !== im) semaSon = [im, semaTuval(secim.takim, cesitNo()).toDataURL()];
  const c = cesit(); return `<div class="kamisKart oneri"><img src="${semaSon[1]}" alt=""><div><b>${TAKIMLAR[secim.takim].ad}${c.ad ? ' · ' + c.ad.toLocaleLowerCase('tr') : ''}</b><small>${c.not ?? ''}</small></div></div>`;
}
function oneriKur() {
  const r = takimOner(secim.hedef, para.sahip, yemVarMi), d = TURLER[secim.hedef].derin * dipDerin();
  for (const [k] of PARCA) secim[k] = r[k];
  if (BAGLANIS[secim.takim]) secim.cesit = { ...secim.cesit, [secim.takim]: baglanisOner(secim.hedef, secim.takim, suHali()) };
  if (secim.takim === 'samandira') secim.derinlik = sinirla(Math.round(d), 1, 40);
  if (kursunlu()) secim.kursun = KURSUNLAR.find((k) => para.stok('kursun', k) > 0 && k >= Math.max(idealKursun(dipDerin()), kamis().agirlik[0])) ?? KURSUNLAR.findLast((k) => para.stok('kursun', k) > 0) ?? secim.kursun;
  bildir(`${kisaAd(secim.hedef)} takımı kuruldu.`, 2.5);
}
// hedef balığa göre: parçalar (uyan yeşil), eldeki takımın taşıdığı kilo, nerede bulunur
function oneriHtml() {
  const id = secim.hedef, r = takimOner(id), [az, cok] = TURLER[id].kg, rahat = rahatKilo(id, kamis(), makine(), misina(), kostek(), sahte() ? null : cengel()), yer = Object.values(MERALAR).filter((m) => m.balik[id]).map((m) => m.ad.split(' ·')[0]);
  return `<div class="kamisKart oneri"><img src="${turResmi(id)}" alt=""><div><p class="etk"><span>${kgAd(az)} – ${kgAd(cok)}</span><span class="${rahat >= r.kilo ? 'd1' : 'd2'}">${rahat >= cok ? 'Takımın en irisini bile taşır' : rahat <= az ? 'Takımın bu balığa zayıf' : `Takımın ~${kgAd(rahat)} olanını rahat taşır`}</span></p>
    <ul>${PARCA.map(([k, ad, tablo]) => `<li class="${secim[k] === r[k] ? 'tam' : ''}"><em>${ad}</em>${parcaAd(k, tablo, r[k])}${k === 'yem' ? (yemVarMi(r.yem) ? ` <small>${para.yem(r.yem)} adet</small>` : ` <span class="fy">${tl(YEM_PAKET[r.yem].tl)}</span>`) : para.sahip(k, r[k]) ? '' : ` <span class="fy">${tl(para.takimFiyat(k, r[k]))}</span>`}</li>`).join('')}</ul>
    <small>Bulunduğu yer: ${TURLER[id].kafadan && !TURLER[id].kollu ? 'gece her merada, teknenin lamba ışığında' : yer.join(', ')}. Bu takım ~${kgAd(r.kilo)} balığa göre seçildi.${PARCA.every(([k]) => para.sahip(k, r[k])) ? '' : ' Fiyatı yazanlar mağazada; düğme şimdilik elindekilerin en uygununu kurar.'}</small></div></div>`;
}
// Donanım sayfasındaki kamış künyesi
function kamisHtml() {
  const hk = para.parca('kamis', secim.kamis), hm = para.parca('makine', secim.makine), dur = (ad, v, yazi) => `<div><span>${ad}</span><i><b style="width:${Math.max(4, Math.round(v))}%;background:${EK.halRenk(v)}"></b></i><em>%${Math.round(v)} ${yazi}</em></div>`;
  const k = kamis(), uy = kamisUygun(k, secim.takim), cubuk = (ad, v, yazi) => `<div><span>${ad}</span><i><b style="width:${Math.round(sinirla(v, 0.06, 1) * 100)}%"></b></i><em>${yazi}</em></div>`;
  return `<div class="kamisKart"><p class="etk"><span class="k${k.kalite}">${['Giriş', 'Orta', 'Üst'][k.kalite - 1]} kalite</span><span class="${uy ? 'd1' : 'd2'}">${uy ? 'Takımına uygun' : 'Bu takıma uygun değil'}</span><span>${AKSIYON[k.aksiyon]}</span></p>
    <div class="olcu">${cubuk('Boy', k.boy / 3, k.boy.toFixed(2) + ' m')}${cubuk('Atar', k.agirlik[1] / 400, k.agirlik.join('-') + ' g')}${cubuk('Hassasiyet', (k.hassas - 0.4) / 1.1, k.hassas >= 1.3 ? 'çok yüksek' : k.hassas >= 1.1 ? 'yüksek' : k.hassas >= 0.9 ? 'orta' : 'düşük')}${cubuk('Güç', k.guc / 1.9, '~' + Math.round(5.9 * k.guc ** 2) + ' kg balık')}${cubuk('Atış', k.atis / 1.45, k.atis >= 1.2 ? 'uzun' : k.atis >= 0.95 ? 'orta' : 'kısa')}</div>
    <div class="olcu">${dur('Kamışın hali', hk.d, EK.halAdi(hk.d).toLocaleLowerCase('tr'))}${dur('Makinenin hali', hm.d, EK.halAdi(hm.d).toLocaleLowerCase('tr'))}${dur('Sarılı ip', Math.min(100, ipM() / 3), '').replace(/%\d+ <\/em>/, `${ipM()} m · makinen ${EK.kapasite(secim.makine, misina())} alır</em>`)}${dur('Makinenin yağı', hm.b, EK.bakimAdi(hm.b).toLocaleLowerCase('tr'))}${dur('İpin sağlamlığı', para.ipHal(secim.misina), EK.ipAdi(para.ipHal(secim.misina)))}${sahte() ? '' : dur('İğnenin ucu', para.sivri(secim.takim), EK.sivriAdi(para.sivri(secim.takim)))}</div>
    <small>${huyu(k).yazi} ${kamisBicim(k, secim.kamis).ad[0].toLocaleUpperCase('tr')}${kamisBicim(k, secim.kamis).ad.slice(1)}${kamisBicim(k, secim.kamis).ek === 'iki' ? '' : ', ' + EK_ADI[kamisBicim(k, secim.kamis).ek]}.<br>${k.halka} halka · dip çapı ${k.dipMm} mm · uç ${k.ucMm} mm · ip ${misina().mm.toFixed(2)} mm${misina().renkler ? ' (her 10 m’de renk değişir)' : ''}</small></div>`;
}
const kumeNo = (ad) => KUME.findIndex((k) => k[2].includes(ad));
// kalite seçilince ayrıntılar ve çözünürlük o kaliteninkine döner
const kaliteSec = (n) => { grafik.secili = n; grafik.coz = 0; grafik.kis = 1; grafik.ozelSil(); uyardi = false; grafik.sakla(); grafikUygula(n); };
const cozListe = () => { const tam = Math.round(Math.min(innerWidth, innerHeight) * devicePixelRatio); return COZUNURLUK.filter((c) => !c || c === 9999 || c < tam); };
let menuAcik = false, menuSira = 0, menuTur = 'av', menudenGeldi = false;
const RUZGAR = ['Süt liman', 'Hafif', 'Orta', 'Sert', 'Değişken'], GOK = ['Kendiliğinden', 'Güneşli', 'Bulutlu', 'Yağmurlu'];
if (!ayar.ruzgarYeni) { ayar.ruzgarYeni = 1; if ((ayar.ruzgar ?? 1) === 1) ayar.ruzgar = 4; } // eski varsayılan hep aynı esiyordu
let ruzgarHedef = 0.3, ruzgarDuzey = -1;
// rüzgâr saatten hesaplanır: teknedeki herkes aynı denizi görür, ağır ağır değişir
function ruzgarYuru(dt) {
  const s = ayar.ruzgar ?? 4; havaSec.v = ayar.gok ?? 0; ruzgarHedef = deneme?.ruzgarDene ?? ruzgarBak(oyunAn(), s);
  if (ruzgarDuzey !== s) { if (ruzgarDuzey < 0) ruzgar.g = ruzgarHedef; else denizCabuk(); ruzgarDuzey = s; }
  ruzgar.g += (ruzgarHedef - ruzgar.g) * Math.min(1, dt * 0.35);
  S.ruzgarSiddeti(ruzgar.g);
}
const menuSatirlari = () => MENU.filter((m) => (!m[3] || m[3]()) && (!menuCanta || [1, 2].includes(kumeNo(m[0]))));
let menuDuzey = 0, menuDon = null, menuIlk = null; const menuYer = {}; // düzey 0: bölümler, 1: bölümün içi, 2: satır açık (sağ sol ancak o zaman değiştirir). menuYer: her bölümde kalınan satır
const menuDuzeyVer = (n) => { menuDuzey = n; S.secim(); menuCiz(); };
// menüde seçilenler "Uygula" denince saklanır ve arkadaşlara gider; vazgeçilince açıldığı andaki hâline döner
const MENU_SECIM = [...TAKIM_ALAN, 'cesit', 'hedef'], MENU_AYAR = [];
const menuOzet = () => Object.fromEntries(MENU.filter((m) => !m[4] && m[0] !== 'Mera' && (!m[3] || m[3]())).map((m) => [m[0], m[1]().split(' · ')[0]]));
const menuAl = () => ({ s: Object.fromEntries(MENU_SECIM.map((k) => [k, secim[k]])), a: Object.fromEntries(MENU_AYAR.map((k) => [k, ayar[k]])), ozet: menuOzet() });
const menuDegisti = () => !!menuIlk && (MENU_SECIM.some((k) => JSON.stringify(secim[k]) !== JSON.stringify(menuIlk.s[k])) || MENU_AYAR.some((k) => ayar[k] !== menuIlk.a[k]));
const menuUygula = () => { secimSakla(); sakla(); oda.yay(); menuIlk = menuAl(); };
const menuVazgec = () => { Object.assign(secim, menuIlk.s); Object.assign(ayar, menuIlk.a); menuUygula(); };
function menuBitir(sonra) {
  if (!menuAcik || menuTur !== 'av' || !menuDegisti()) { menuKapa(); return void sonra?.(); }
  const y = menuOzet(), e = menuIlk.ozet, l = Object.keys(y).filter((k) => y[k] !== e[k]).map((k) => [k, e[k] ?? '', y[k]]);
  onay.sor('Değişiklikler uygulansın mı?', l, [['Uygula', () => { menuUygula(); menuKapa(); sonra?.(); }], ['Vazgeç', () => { menuVazgec(); menuKapa(); sonra?.(); }], ['Düzenlemeye dön', () => { menuDon = null; }]]);
}
// basılan alanın önünde açılan küçük kutu: değer, okları ve kısa açıklaması
const menuKutu = (ad, i, resim, yazi) => `<div id="menuKutu"><div><p class="bas">${resim}<b>${ad}</b></p><div class="dgr"><button data-i="${i}" data-y="-1" aria-label="önceki">‹</button>${yazi}<button data-i="${i}" data-y="1" aria-label="sonraki">›</button></div>${['Kamış', 'Kamış türü'].includes(ad) ? kamisHtml() : ad === 'Bağlanış' || ad === 'Takım' ? baglanisHtml() : ''}<p class="ders">${ders(ad)}</p><button data-kapa="1">Tamam</button></div></div>`;
let menuCanta = false; // çantadan açıldı: yalnız Olta ve Donanım
function menuCiz() {
  $('menuBaslik').textContent = menuCanta ? 'Malzeme çantası' : 'Mera ve takım';
  const satirlar = menuSatirlari();
  menuSira = Math.min(menuSira, satirlar.length - 1);
  const kn = kumeNo(satirlar[menuSira][0]); menuYer[KUME[kn][0]] = satirlar[menuSira][0]; $('menu').classList.toggle('ust', menuDuzey === 0);
  const dg = menuDegisti(); $('menuVazgec').hidden = !dg; $('kilavuzAc').hidden = dg; $('menuKapat').textContent = dg ? 'Uygula' : 'Ava dön';
  $('menuIpucu').textContent = dokunda() ? '' : menuDuzey === 0 ? '✕ / Enter: bölüme gir · ○ / Esc: kapat' : menuDuzey === 2 ? 'sağ sol: değiştir · ✕ / Enter: tamam' : satirlar[menuSira][4] ? '✕ / Enter: seç · ○ / Esc: geri' : satirlar[menuSira][0] === 'Mera' ? 'sağ sol: meralara bak · ○ / Esc: geri' : '✕ / Enter: aç, değiştir · ○ / Esc: geri';
  $('menuGrup').innerHTML = KUME.map(([ad, s], i) => menuCanta && i !== 1 && i !== 2 ? '' : `<button data-k="${i}" class="${i === kn ? 'on' : ''}">${simge(s)}${ad}</button>`).join('');
  let kutu = '';
  $('menuSatirlar').innerHTML = satirlar.map(([ad, deger, , , is, s], i) => {
    if (kumeNo(ad) !== kn) return '';
    const orta = `${simge(typeof s === 'function' ? s() : s)}`, [asil, ...ek] = ad === 'Mera' || is ? [deger()] : deger().split(' · '), yazi = `<p><small>${ad}</small><b>${asil}</b>${ek.length ? `<i>${ek.join(' · ')}</i>` : ''}</p>`; // asıl değer büyük, eki altında küçük
    if (is) return `<div class="satir is${i === menuSira ? ' secili' : ''}" data-is="${i}">${orta}<p><b>${ad}</b><small>${deger()}</small></p></div>${ad === 'Önerilen takımı kur' ? oneriHtml() : ''}`;
    if (ad !== 'Mera') { if (i === menuSira && menuDuzey === 2) kutu = menuKutu(ad, i, orta, yazi); return `<div class="satir karo${i === menuSira ? ' secili' : ''}" data-s="${i}">${orta}${yazi}</div>`; }
    return `<div class="satir${i === menuSira ? ' secili' : ''}" data-s="${i}">${orta}<button data-i="${i}" data-y="-1" aria-label="önceki">‹</button>${yazi}<button data-i="${i}" data-y="1" aria-label="sonraki">›</button></div>`;
  }).join('') + kutu + (kn === 0 ? meraHtml() : KUME[kn][0] === 'Donanım' ? kamisHtml() : KUME[kn][0] === 'Olta' ? baglanisHtml() : '');
  $('menuSatirlar').querySelector('.secili')?.scrollIntoView({ block: 'nearest' });
  const mb = MERALAR[kn === 0 ? bakilan : secim.mera];
  const sevenler = Object.keys(mb.balik).filter((k) => TURLER[k].yem[secim.yem] >= 0.5).sort((a, b) => TURLER[b].yem[secim.yem] - TURLER[a].yem[secim.yem]).slice(0, 5).map((k) => `${TURLER[k].ad} ~${Math.max(1, Math.round(TURLER[k].derin * mera().derin))} m`);
  const dersi = ders(satirlar[menuSira][0]), sans = `${YEMLER[secim.yem]} ile şansın: ${sevenler.join(', ') || 'bu merada zayıf'}.`; // aynı uzun yazı her sekmede tekrarlanmaz
  $('menuNot').textContent = kn === 0 ? `${mb.not}. ${sans} Defter: ${Object.keys(kayit.ozet().turler).length}/${Object.keys(TURLER).length} tür.` : kn === 1 ? `${dersi ? dersi + ' ' : ''}${sans}` : dersi || `${mb.not}.`;
}
// seçili satırın ne işe yaradığı: balıkçılık bilmeyene kısa ders
function ders(ad) {
  const h = guc4(), sinir = ['Kamış', 'Kamış türü', 'Makine', 'İp / misina', 'Köstek', 'İğne'].includes(ad) ? ` Takımın ~${Math.max(1, Math.round(h.kg))} kg balığı taşır; en zayıf halka: ${h.ad}. Daha irisi koparabilir.` : '';
  const k = kamis(), his = k.hassas >= 1.1 ? 'ucu yumuşak, ufak tıkırtıyı bile gösterir' : k.hassas >= 0.9 ? 'orta hassas' : 'sert ve kalın: ufak tıkırtıyı hissettirmez';
  return ({
    'Hedef balık': 'Tutmak istediğin balığı seç, altta ona uyan takımı gör. İri balık sağlam kamış, büyük makine, kalın ip ve köstek ister; en zayıf parça belirler.',
    'Önerilen takımı kur': 'Aşağıdaki takımı olduğu gibi kurar. Kalın takım iri balığı taşır ama ürkek balık daha az vurur.',
    'Kamış türü': `${KAMIS_TUR[k.tur].not}${kamisUygun(k, secim.takim) ? '' : ` Seçili takıma (${TAKIMLAR[secim.takim].ad}) uygun değil: his ve atış düşer.`}`,
    'Kamış': `Atar = kamışın rahat fırlatıp taşıdığı ağırlık (kurşun + yem). Bu kamış: ${k.agirlik[0]}-${k.agirlik[1]} g, ${his}. Kaliteli karbon aynı kurşunda daha az esner, tıkırtıyı daha net verir. Atarın üstü kamışı yorar, altı kamışı köreltir.`,
    'Makine': `Kolun bir turu ${gercek() ? 'dolu makarada ' : ''}${turCm(makine())} cm misina toplar${gercek() ? ', misina dışarıdayken biraz daha az' : ''} (${String(makine().oran).replace('.', ',')}:1). Büyük makine bir turda daha çok sarar ve balığı daha sıkı tutar ama elde ağırdır. Bunun kolu ${kolAdi(huy())}, ${donusAdi(huy())}; freni ${frenAdi(huy())}${huy().kalk >= 0.055 ? ': kalamayı biraz gevşek tut' : ''}. Ağır kurşun ve dibe asılan balık kolu yavaşlatır.`,
    'Kurşun': 'Gram, kurşunun ağırlığı. Akıntıda dipte duracak en hafif kurşun en iyisidir: ağır olursa balık hisseder, sen de vuruşu alamazsın; hafif olursa yem sürüklenir.',
    'İğne': `${cengel().not} ${cengel().az >= 0.1 ? kgAd(cengel().az) + ' altındaki balığın ağzına sığmaz, yalnız yemi tırtıklar.' : 'Ufak balık da takılır.'} İnce iğneyi iri balık açar, büyük iğne ufak balığı tutmaz.`,
    'Köstek': 'Köstek, iğnenin bağlı olduğu uç misina. İnce köstek daha çok vuruş alır ama iri ya da dişli balık koparır.',
    'İp / misina': 'Örgü ip esnemez, vuruşu net iletir. Misina (monofil) esner: tıkırtı zayıf gelir ama kafa vuruşunu yutar.',
    'Bağlanış': `${cesit().not ?? ''} Aynı parçalarla kendin bağlarsın, para istemez.`,
    'Takım': ({ dip: 'Kurşun dipte bekler: çupra, mırmır, mercan.', daldirma: 'Teknenin altına, istediğin derinliğe iner.', samandira: 'Yem seçtiğin derinlikte asılı durur.', uclu: 'İki iğneden beşe kadar bağlanır. İğne arttıkça şans da yem gideri de takılma da artar.', yayli: 'Yaya kovadan hamur sıkılır. Dipte beş dakikada dağılır, balığı çağırır.', yaylitek: 'Yaya kovadan hamur sıkılır. Dipte beş dakikada dağılır, balığı çağırır.', surgulu: 'Balık çekerken kurşunu duymaz, ürkmez.', capari: 'Çok iğneli, sürü balığı için.', spin: 'Sahte yemi sabit sararsın, yırtıcı kovalar.', atcek: 'Sahte yemi zıplatırsın, yırtıcı saldırır.' })[secim.takim] ?? '',
  }[ad] ?? '') + sinir;
}
const TAKIM_SATIR = new Set(['Bu meraya git', ...KUME.filter((k) => ['Olta', 'Donanım'].includes(k[0])).flatMap((k) => k[2])].filter((a) => !['Hedef balık', 'Mağaza'].includes(a))); // olta sudayken değişmeyenler
// menü açıkken ekranın üstündeki bildirim görünmez: uyarı menünün altındaki yazıya da konur
function menuUyar(m, sure) { bildir(m, sure); S.carpma(0.05); $('menuNot').innerHTML = `<b class="uyar">${$('bildirim').innerHTML}</b>`; }
function menuDegis(i, y) {
  menuSira = i; const satir = menuSatirlari()[i];
  if (o.hal !== 'hazir' && TAKIM_SATIR.has(satir[0])) { menuCiz(); return void menuUyar(`Olta suda. Önce topla (${dokunda() ? 'Hızlı sar' : kol.bagli ? '✕: hızlı sar' : 'Enter: hızlı sar'}), sonra değiştir.`, 3); }
  if (TAKIM_SATIR.has(satir[0]) && !['Bu meraya git', 'Yem', 'Yem boyu', 'Şamandıra boyu'].includes(satir[0]) && !cantaElde()) { menuCiz(); return void menuUyar(CANTA_UZAK, 4); }
  satir[2](y);
  if (menuTur === 'ayar' || !menuAcik) return; // Ayarlar'a ya da odaya geçildi
  menuSira = Math.max(0, menuSatirlari().indexOf(satir)); // takım değişince satır sayısı da değişebilir: seçili satır aynı kalsın
  S.secim(); menuCiz();
}
const menuKapa = () => { menuIlk = null; menuCanta = false; menuAcik = false; menuTur = 'av'; menudenGeldi = false; bakilan = secim.mera; $('menu').hidden = true; };
function menuAc(acik) {
  if (!acik) return menuBitir();
  if (balikta()) return void bildir('Önce balığı al, sonra menüyü aç.', 2.5);
  menuCanta = false; menuAcik = true; menuTur = 'av'; menudenGeldi = false; bakilan = secim.mera;
  document.exitPointerLock?.(); $('menu').hidden = false; menuIlk = menuAl();
  menuDuzey = 0; if (o.hal === 'hazir') Object.assign(o, { gerilim: 0, tepe: 0, dolum: 0 }); menuCiz(); // olta sudaysa suda kalır
}
// Ayarlar (ayarlar.js): suda takım varken de açılır, atış bozulmaz; menüden gelindiyse menüye döner
function ayarlarAc(acik, bolum, satir) {
  if (!acik) return ayarPen.ac(false);
  if (balikta()) { bildir('Önce balığı al, sonra ayarları aç.', 2.5); return; }
  if (menuAcik && menuTur === 'av' && menuDegisti()) return menuBitir(() => ayarlarAc(true, bolum, satir));
  menudenGeldi = menuAcik && menuTur === 'av'; menuTur = 'ayar'; menuAcik = true;
  $('menu').hidden = true; ayarPen.ac(true, bolum, satir);
}
// kolun Start tuşu: her yerden ana menüyü açar, açık pencereyi kapatır; olta neredeyse orada kalır
function startBas() {
  if (onay.acik || tusAta.acik || sehirSec.acik || telefon.acik) return;
  S.sesAc(); if (ayarAcik()) return;
  if (menuTur === 'ayar') { menudenGeldi = false; return ayarlarAc(false); }
  if (menuAcik) return menuAc(false);
  if (pencereAcik() && $('oda').hidden) return void pencereGeri();
  if ($('oda').hidden) ayrintiAc('Menü'); else ayarlarAc(true);
}
const balikta = () => ['vurdu', 'cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal);
$('ayarlarAc').onclick = () => { S.sesAc(); $('ayarlarAc').blur(); if (menuTur === 'ayar') ayarlarAc(false); else menuBitir(() => ayarlarAc(true)); };
$('menuSatirlar').onclick = (e) => {
  if (e.target.id === 'menuKutu' || e.target.dataset.kapa) return menuDuzeyVer(1);
  const d = e.target.closest('button')?.dataset, n = e.target.closest('.satir')?.dataset; if (d || n) menuDuzey = n?.s && menuSatirlari()[n.s][0] === 'Mera' ? 1 : d ? (menuDuzey === 2 && Number(d.i) === menuSira ? 2 : 1) : n.s ? 2 : 1;
  if (d) menuDegis(Number(d.i), Number(d.y)); else if (n?.is) menuDegis(Number(n.is), 1); else if (n?.s) { menuSira = Number(n.s); menuCiz(); }
};
const kumeyeGec = (k) => { if (menuCanta) k = k === 2 || k === 0 ? 2 : 1; k = (k + KUME.length) % KUME.length; const l = menuSatirlari(), y = l.findIndex((m) => m[0] === menuYer[KUME[k][0]] && kumeNo(m[0]) === k); menuSira = y >= 0 ? y : Math.max(0, l.findIndex((m) => kumeNo(m[0]) === k)); S.secim(); menuCiz(); $('menuSatirlar').scrollTop = 0; };
$('menuGrup').onclick = (e) => { const b = e.target.closest('button'); if (b) { menuDuzey = 1; kumeyeGec(Number(b.dataset.k)); } };
$('yemListe').onclick = (e) => { const k = e.target.closest('.yemKart')?.dataset.yem; if (!k || !seciciAcik) return; S.sesAc(); if (k === secim.yem) { bakHedef = -0.17; yemTak(); } else { secim.yem = k; secimSakla(); S.secim(); } };
$('yemBoy').onclick = (e) => { const b = e.target.closest('button'); if (sahte() || !b) return; secim.yemBoy = +b.dataset.boy; secimSakla(); S.secim(); b.blur(); };
// balık fotoğrafı: istek bir sonraki çizimde, sahne ekrandayken alınır
let fotoIste = false;
const flas = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'flas' }));
$('kartFoto').onclick = () => { $('kartFoto').blur(); fotoIste = true; };
function fotoAl() {
  fotoIste = false;
  const b = o.balik; if (o.hal !== 'tuttun' || !b?.model) return;
  const dik = kamera.aspect < 1, eskiOran = cizici.getPixelRatio();
  // fotoğrafta balık misinaya asılı durur, metre görünmez
  tahta.kaldir(); b.model.position.set(b.x, b.y, b.z); b.model.rotation.set(0, b.aci, Math.PI / 2); b.model.scale.setScalar(b.olcek); asiIp.visible = true;
  cizici.setPixelRatio(sinirla(1350 / (innerHeight * (dik ? 0.42 : 1)), 1, 3)); cizici.render(sahne, kamera); tahtaKoy();
  const W = cizici.domElement.width, H = cizici.domElement.height;
  const tuval = fotoDuzenle(cizici.domElement, dik ? { x: 0, y: 0, w: W, h: H * 0.42 } : { x: 0, y: 0, w: W * 0.58, h: H }, {
    ad: b.ad, olcu: `${b.kilo.toFixed(2)} kg · ${b.uzunluk} cm`, rozet: o.yeniRekor ? 'Yeni rekor' : o.ilkKez ? 'İlk kez' : '',
    alt: [kayit.ad, mera().ad, new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' · '),
  });
  cizici.setPixelRatio(eskiOran); boyutla(); cizici.render(sahne, kamera);
  if (deneme) deneme.foto = tuval;
  flas.classList.remove('yan'); void flas.offsetWidth; flas.classList.add('yan'); S.deklansor();
  fotoVer(tuval, `balik-dostum-${b.ad.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g, '-')}-${b.uzunluk}cm`, dokunda())
    .then((n) => { if (n === 'indi') bildir('Fotoğraf İndirilenler klasörüne kaydedildi.', 3); })
    .catch(() => bildir('Fotoğraf kaydedilemedi. Bir daha dene.', 3));
}
let birakSor = 0, birakIste = false; // karttaki "Denize bırak"
$('kartBirak').onclick = () => { $('kartBirak').blur(); birakIste = true; };
$('kartDevam').onclick = () => { $('kartDevam').blur(); tus('keydown', 'Enter'); setTimeout(() => tus('keyup', 'Enter'), 80); };
$('menuAc').onclick = () => { S.sesAc(); menuAc(!menuAcik); $('menuAc').blur(); };
$('menuKapat').onclick = () => { if (menuDegisti()) menuUygula(); menuAc(false); $('menuKapat').blur(); };
$('menuVazgec').onclick = () => { $('menuVazgec').blur(); menuVazgec(); S.secim(); menuCiz(); };

// balık kılavuzu: Balıklarım penceresindeki tür sayfaları. Takım ve hal fiyatı buradan verilir
avKaydiEk((id) => { const r = takimOner(id); return [
  ['Takım', `${kgAd(hedefKilo(id))} için: ${PARCA.filter(([k]) => k !== 'yem').map(([k, , tablo]) => parcaAd(k, tablo, r[k])).join(' · ')}`],
  ...(TURLER[id].yenmez ? [] : [['Hal alış', CESITLER.filter((f) => f.t === id).map((f) => `${f.ad} ${tl(kiloFiyati(f))}`).join(' · ') + ' (kilosu)', 1]]),
]; });
const kilavuzAc = () => (menuAcik ? menuBitir(avKaydiAc) : avKaydiAc());
$('kilavuzAc').onclick = () => { $('kilavuzAc').blur(); kilavuzAc(); };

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
const dokunda = () => document.body.classList.contains('dokun');
const tus = (tip, code) => dispatchEvent(new KeyboardEvent(tip, { code }));
const kilitli = () => document.pointerLockElement === cizici.domElement;
const solTikTusu = () => {
  if (salon.aktif) return 'Space';
  if (seciciAcik || o.hal === 'guverte' || o.hal === 'tuttun') return 'Enter';
  if (o.hal === 'hazir') return dikeyAt() ? 'KeyB' : 'Enter';
  if (o.hal === 'vurdu') return 'ArrowUp';
  if (o.hal === 'cekim' && o.kepce && o.dinc <= 0.4 && o.kepceT == null) return 'Enter';
  return 'Space';
};
const basiliTus = new Map();
cizici.domElement.addEventListener('mousedown', (e) => {
  if (dokunda()) return;
  if (!kilitli()) { Promise.resolve(cizici.domElement.requestPointerLock?.()).catch(() => {}); return; }
  const code = e.button === 0 ? solTikTusu() : e.button === 2 ? 'ArrowUp' : e.button === 1 && ['bekle', 'hazir'].includes(o.hal) && !dumen ? 'Enter' : null; if (e.button === 1) e.preventDefault();
  if (code) { basiliTus.set(e.button, code); tus('keydown', code); }
});
addEventListener('mouseup', (e) => { const code = basiliTus.get(e.button); if (code) { basiliTus.delete(e.button); tus('keyup', code); } });
addEventListener('mousemove', (e) => { if (kilitli()) { fareX += e.movementX * 0.8; fareY += e.movementY * 0.8; } });
addEventListener('contextmenu', (e) => { if (e.target === cizici.domElement) e.preventDefault(); });
cizici.domElement.addEventListener('wheel', (e) => {
  const code = seciciAcik ? (e.deltaY > 0 ? 'ArrowRight' : 'ArrowLeft') : (e.deltaY < 0 ? 'KeyE' : 'KeyQ');
  tus('keydown', code); tus('keyup', code);
}, { passive: true });

const koltukYazi = Object.assign(document.createElement('div'), { id: 'koltukYazi', hidden: true }); document.body.append(koltukYazi);
const tuslar = Object.assign(document.createElement('div'), { id: 'tuslar' });
const TUS_KLAVYE = [['Sol tık', 'at, sar, tasmala'], ['Sağ tık', 'kamışı kaldır'], ['Tekerlek', 'kalama, yem seç'], ['W|A|S|D', 'yürü · Shift: koş'], ['V|R', 'oltayı çantana koy, çıkar · küpeştede bir daha V: tutucuya tak'], ['↑|↓', 'kamışı kaldır, indir'], ['Enter', 'olta sudayken: hızlı sar, dur · orta tık da olur'], ['B', 'teli aç, kapat · kapatırken tut: boyu klipsle · açarken tut: klipsi çıkar'], ['F', 'kova · tut: yem at'], ['R|V', 'kurşunu kaldır, indir'], ['N', 'baştaki ırgatın yanında: demiri bırak, çek'], ['G', 'tut: sandalye çek, buzluğu al'], ['2', 'eğil, doğrul'], ['Tab', 'mera ve takım'], ['P', 'harita: kaptan götürür'], ['X', 'baktığın şeyi kullan: dümen, sandalye, çanta, buzluk, ırgat, televizyon, kaptan · balık gelince kepçe'], ['0', 'radyo ve televizyon: yanında kanal seç, uzakta ses'], ['U', 'sesli hazır söz'], ['I', 'envanter'], ['Y', 'sohbet'], ['M|L', 'mikrofon · ses'], ['Esc', 'bırak, kalk, geri']];
const TUS_KOL = [['Kol', 'kaldır: kamış kalkar · R2 ile birlikte sert kaldır: tasmala'], ['R2', 'tutup savur: at · sonra sar'], ['L2', 'teli aç, kapat · kapatırken tut: boyu klipsle · açarken tut: klipsi çıkar'], ['LS', 'yürü · yürürken bas: koş · dururken: hazır söz'], ['RS', 'bak'], ['←→', 'kalama'], ['↑↓', 'oltayı çantana koy, çıkar · küpeştede bir daha ↓: tutucuya tak · suda: kurşunu kaldır, indir'], ['✕', 'baktığın şeyi kullan: dümen, sandalye, çanta, buzluk, ırgat, televizyon, kaptan · olta sudayken: hızlı sar, dur'], ['▢', 'kova · tut: yem at · balık gelince: kepçe'], ['△', 'mera ve takım · tut: son takıma dön'], ['◯', 'bırak, kalk, geri · boştayken: eğil'], ['L1', 'bas konuş · sürekli açıkta: mikrofonu aç, kapat'], ['R1', 'karşıya bak · dümende tut: arkaya bak · ↑→↓← ile birlikte: selam, tamam, eyvallah, gel'], ['R3', 'tut: sandalye çek, buzluğu al'], ['Yüzey', 'sola bas: harita · sağa bas: ayrıntılar · mangalda ileri kaydır: çakmak · kedide sağa sola sürt: sev'], ['Create', 'envanter'], ['Options', 'menü ve ayarlar · tut: tuşlar'], ['Mik tuşu', 'mikrofon']];
// jiroskopsuz kol: kamış R1 ve sağ çubukla, atış klavyedeki gibi tut-bırak
const TUS_DUZ = [['R2', 'basılı tut, güç dolunca bırak: at · sonra sar'], ['R1', 'kamışı kaldır · balık vurunca: tasmala'], ['RS', 'bak · olta sudayken yukarı aşağı: kamışı kaldır, indir · hızlı yukarı: tasmala · balık çekerken yana: kamışı yatır'], ...TUS_KOL.filter(([k]) => !['Kol', 'R2', 'R1', 'RS', 'Mik tuşu', 'Yüzey'].includes(k))];
let pilDedi = false, tusTuru, kolSoz = false, yabanciAd = '';
const tusDugme = Object.assign(document.createElement('button'), { id: 'tusDugme', onclick: () => { tusDugme.blur(); tusCevir(); } }); document.body.append(tusDugme);
const tusYaz = () => {
  if (tusTuru === (tusTuru = kol.bagli ? (kol.duz ? kol.duz.marka + (kol.yalin ? '' : '+') : kol.yalin ? 'ds-' : 'ds') : '')) return; tusKol(!!tusTuru, tusTuru.replace(/[+-]/, ''));
  if (kol.duz?.yabanci && !kolTanit.tanimli(kol.duz.id) && yabanciAd !== kol.duz.id) { yabanciAd = kol.duz.id; kolSoz = true; bildir('Kol bağlandı. Tuşlar karışıksa: Ayarlar, Kol ve kontrol, Tuşları tanıt.', 7); }
  if (tusTuru && dokunda() && !kolSoz) { kolSoz = true; bildir(kol.yalin ? 'Kol bağlandı. Jiroskop ve titreşim: Ayarlar, Kol ve kontrol.' : 'Kol bağlandı, jiroskop açık.', 5); }
  { const dz = kol.duz, bs = $('baglan'); if (dz) $('durum').textContent = dz.ad + ' bağlı'; else if (!tusTuru && / kolu bağlı$/.test($('durum').textContent)) $('durum').textContent = 'Kol bağlı değil'; if (dz) bs.hidden = dz.marka !== 'ps'; else if (!tusTuru) bs.hidden = false; }
  tuslar.innerHTML = `<header><b>Tuşlar</b><button>Gizle ${kol.duz ? '' : tusCiz(tusTuru ? 'Pad' : 'H')}</button></header>` + (kol.yalin ? TUS_DUZ : tusTuru ? TUS_KOL : TUS_KLAVYE).map(([k, a]) => `<span class="tk">${tusDizi(k)}</span><span>${a.replace(/(^|· )(\p{Ll})/gu, (_, x, y) => x + y.toLocaleUpperCase('tr'))}</span>`).join('');
  tuslar.querySelector('button').onclick = () => tusCevir(); tusDugme.innerHTML = `${kol.duz ? '' : tusCiz(tusTuru ? 'Pad' : 'H')}Tuşlar`;
};
document.body.append(tuslar);
let tusAcik = localStorage.getItem('balik-tuslar2') === '1';
// misina uyarısı: yarım saniye tutulur ki yazı titremesin
let gerDurum = 0, gerSure = 0;
function gerilimUyari(dt) { if ((gerSure -= dt) < 0) { const y = o.gerilim > 0.87 ? 1 : !o.alis && ((o.bos ?? 0) > 0.12 || o.gerilim < 0.17) ? -1 : 0; if (y !== gerDurum) { gerDurum = y; gerSure = 0.6; } } return gerDurum; }
const denizAn = () => denizHava({ ruzgar: ruzgar.g, akinti: akintiGucu(), hava, mera: secim.mera });
function ayrintiAc(s) { if (ayrinti.acik) return ayrinti.kapat(); if (s === 'Menü' && menuAcik && menuTur === 'av') return menuBitir(() => ayrintiAc(s)); if (menuAcik || arayuzAcik()) return; if (balikta()) return void (s === 'Menü' && bildir('Önce balığı al, sonra menüyü aç.', 2.5)); ayrinti.ac(s); }
// Ana menü (ayrinti.js Menü sekmesi): bütün cihazlarda aynı ad ve sıra, en çok kullanılan önde. [simge, ad, açıklama, iş, klavye tuşu, { gor: görünür mü, kal: basınca açık kalır, don: geri tuşu menüye döner }]
const kisaTus = (k) => { tus('keydown', k); setTimeout(() => tus('keyup', k), 80); };
const kalabalik = () => oda.acik && oda.kisiler.length > 1, DONER = { don: 1 };
const anaMenu = () => [
  ['Av', [
    ['canta', 'Mera ve takım', 'Nerede, hangi olta ve yemle', () => menuAc(true), 'Tab'],
    ['kasa', 'Çantam', `${para.liste.length} balık, ${tl(para.tl)}`, () => hal.ac(), 'I', DONER],
    ['pusula', 'Harita', 'Yer seç, kaptan götürsün', haritaAc, 'P', DONER],
    ['kova', 'Çuval yem', `${CUVAL.adet} ${yemAdi(cuvalYem()).toLocaleLowerCase('tr')}, dünkü, ${tl(CUVAL.tl)}`, () => cuvalAl(), '', { kal: 1 }],
    ['balik', 'Balıklarım', 'Türlerin ve son avların', () => avKaydiAc(), '', DONER],
    ['kitap', 'Balık kılavuzu', 'Hangi balık, hangi yem', () => kilavuzAc(), 'K'],
    ['kupa', 'Av yarışması', 'Teknedeki arkadaşlarınla, ilk üçe ödül', () => { birakFare(); yarisma.ac(); }, '', DONER],
  ]],
  ['Tekne', [
    sefer?.bagli ? ['tekne', 'Denize açıl', mera().ad.split(' ·')[0] + ' merasına', () => sefer.kalk(), ''] : ['tekne', 'İskeleye dön', 'Kaptan götürür', () => sefer.don(), ''],
    ['capa', demirli ? 'Demiri al' : 'Demir at', demirli ? 'Irgat çeker, tekne serbest kalır' : 'Irgat bırakır, tekne merada durur', () => irgatDugme(), 'N', { gor: !sefer?.bagli }],
    ['tekne', kara.kapali ? 'Kapıyı aç' : 'Kapıyı kapat', kara.kapali ? 'İskeleye geçiş açılır' : 'İskeleye geçiş kalkar', () => kapiVer(!kara.kapali), 'N', { gor: !!sefer?.bagli && !sefer?.kalkiyor }],
    ['dumen', 'Kaptanla konuş', 'Yaz, söyle ya da seç', kaptanlaKonus, 'X'],
    ['tv', 'Radyo ve televizyon', yayin.durum.n ? 'Sesini ayarla, sende kapat' : 'Kamaradaki radyo ve televizyon', () => yayinAc(), '0', DONER],
    ['gunes', 'Saati değiştir', 'Teknedekiler onaylar', () => $('saatAc').click(), 'Z', DONER],
    ['tel', 'Oltayı küpeşteye tak', 'Elin boş kalsın', () => { const v = elBos; kisaTus('KeyV'); if (!v) setTimeout(() => kisaTus('KeyV'), 260); }, '', { gor: dokunda() }],
    ['kisi', 'Eğil, doğrul', 'Alçak yerden geç', () => kisaTus('Digit2'), '2'],
    ['bayrak', 'Tekne süsü', [...new Set(sus.secili)].map((n) => SUS_AD[n]).join(', '), () => { birakFare(); sus.ac(); }, '', DONER],
  ]],
  ['Arkadaşlar', [
    ['simit', 'Oda', 'Arkadaşlarınla oyna', () => document.querySelector('.odaDugme').click(), 'O'],
    ['sohbet', 'Sohbet', 'Yazış, teknedekileri gör', () => (oda.acik ? oda.sohbet.ac(true) : bildir('Önce tekneye bin.', 2)), 'Y'],
    ['ses', 'Hazır söz', 'Sesli söyle, herkes duysun', () => kisaTus('KeyU'), 'U'],
    ['kutu', 'Paylaş', kalabalik() ? 'Yem, yiyecek, para iste ya da ver' : 'Teknede başka kimse yok', () => { birakFare(); yemPay.ac(); }, '', DONER],
    ['para', 'Telefon', para.borc ? `Ceza borcun ${tl(para.borc)}, karekodla öde` : `Hesabında ${tl(para.banka)}, arkadaşa gönder`, () => { birakFare(); telefon.ac(); }, '', DONER],
  ]],
  ['Oyun', [
    ['disli', 'Ayarlar', 'Görüntü, ses, kol, karakterin', () => ayarlarAc(true), ''],
    ['oynat', 'Öğretici', 'Adım adım göstersin', () => ogretici.ac(), '', DONER],
    ['menu', 'Tuşlar', tusAcik ? 'Ekranda açık' : 'Ekranda göster', () => tusCevir(), 'H', { gor: !dokunda() }],
    ['ses', 'Teknenin sesi', 'Aç ya da kapat', () => $('sesAcKapa')?.click(), '', { gor: dokunda(), kal: 1 }],
    ['tam', 'Tam ekran', 'Aç ya da kapat', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().then(() => (dikSecili() ? 0 : screen.orientation?.lock?.('landscape')))).catch(() => {}), '', { gor: dokunda() && !!document.documentElement.requestFullscreen }],
    ['cevir', dikMi() ? 'Yatay oyna' : 'Dik oyna', dikMi() ? 'Önerilen, geniş görünüm' : 'Tek elle, dar görünüm', () => yonDegis(), '', { gor: dokunda() }],
  ]],
].map(([ad, l]) => [ad, l.filter((x) => x[5]?.gor !== false)]);
// menüdeki arama kutusunun dizini: adı yazılan her şey yerinde açılır (sıralama ara.js'te)
const menuGit = (ad, m) => { menuAc(true); if (!menuAcik) return; if (m) bakilan = m; const i = menuSatirlari().findIndex((x) => x[0] === ad); if (i >= 0) { menuSira = i; menuDuzey = 1; } menuCiz(); };
const araDizin = () => [
  ...anaMenu().flatMap(([, l]) => l.map(([ic, ad, not, yap, , e = {}]) => ({ ic, ad, yol: 'Menü', not, yap, don: e.don, on: 0.5 }))),
  ...MENU.filter((m) => (!m[3] || m[3]()) && m[0] !== 'Bu meraya git').map((m) => ({ ic: typeof m[5] === 'function' ? m[5]() : m[5], ad: m[0], yol: KUME[kumeNo(m[0])][0], not: m[4] ? '' : m[1]().split(' · ')[0], yap: () => menuGit(m[0]), on: 0.3 })),
  ...Object.entries(MERALAR).map(([k, m]) => ({ ic: 'pusula', ad: m.ad.split(' ·')[0], yol: 'Mera', not: m.ad.split(' ·')[1]?.trim() ?? '', yap: () => menuGit('Mera', k) })),
  ...Object.keys(TURLER).filter((k) => !kapali('tur', k)).map((k) => ({ ic: 'balik', ad: TURLER[k].ad, yol: 'Balık kılavuzu', not: 'yeri, yemi, vuruşu', yap: () => avKaydiAc(true, k), don: 1 })),
  ...[...new Set(Object.values(TAKIMLAR).flatMap((t) => t.yem))].filter((k) => YEMLER[k]).map((k) => ({ ic: k, ad: YEMLER[k], yol: 'Yem', not: `${para.yem(k)} adet`, yap: () => (para.yem(k) ? menuGit('Yem') : hal.ac('al')), don: !para.yem(k) })),
  ...ayarPen.bolumler.map((a) => ({ ic: 'disli', ad: a, yol: 'Ayarlar', yap: () => ayarlarAc(true, a) })),
  ...ayarPen.dizin().map((s) => ({ ic: 'disli', ad: s.ad, yol: 'Ayarlar › ' + s.bolum, not: '', es: '', yap: () => ayarlarAc(true, s.bolum, s.ad) })),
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
const tuslarGoster = () => { tusYaz(); const yok = dokunda() || menuAcik || o.hal === 'cekim' || o.hal === 'tuttun'; const once = tuslar.hidden; tuslar.hidden = !tusAcik || yok; if (!tuslar.hidden && (once || ++tusYerS % 40 === 0)) tuslarYer(); tusDugme.hidden = tusAcik || yok; };

let egim = 0, yatis = 0, sonOrnek = 0, r2An = -9;
// Kolla tasmalama: kamış sertçe kalkarken R2 de sıkılırsa iğne tam oturur (aradaki 0,6 sn hoş görülür). Tek başına kaldırmak da yakalar, iğne biraz daha zayıf tutar
const vurdumu = (g) => g.yukari > ayar.cekEsik * 0.7 && (!kol.bagli || kol.yalin || sade() || klavye.has('ArrowUp') || klavye.has('bas:ArrowUp') || zaman - r2An < 0.6);
let kolYaw = 0, basYaw = 0, demirli = true, kalamaAn = -1;
const konum = { x: 1.8, z: 0.6 }; // sancak küpeştesi
// teknede yürüme: baktığın yöne göre ileri, geri, sağa, sola
let otoYurur = false; // kalkışta kıyıda kalan, tekneye kendi yürür
// el boş: olta çantada, eller serbest. Koşunca olta kendiliğinden çantaya girer; atmak isteyince geri çıkar
// oltalik: küpeştede duran oltanın yeri. elOto: yürürken kendiliğinden çantaya girdi, küpeştede durunca geri gelir
let oltalik = null, elOto = false, yurM = 0, durT = 0, yurX = 0, yurZ = 0;
const oltaUzak = () => (oltalik ? Math.hypot(konum.x - oltalik.x, konum.z - oltalik.z) : 0), oltalikta = () => !!oltalik && !dumen && !yuksekte() && oltaUzak() < 1.7, oltaYeri = () => `Oltan ${oltalik.yon < 0 ? 'iskele' : 'sancak'} küpeştesinde duruyor. Yanına git, al.`;
const elVer = (v) => { if (!v) { oltalik = null; elOto = false; } elBos = v; };
// elde: 1 olta elde, 0 çantada. Olta aniden kaybolmaz: omuz üstünden çantaya gider, oradan gelir
let elde = 1, tutucudan = false;
// saklı yer: kıyı, kamara, alt kat, merdiven. Olta orada kendiliğinden çantada durur; istersen çıkarırsın (elIste), çıkınca eline döner
let elIste = false, elSinif = null;
const sakliYer = () => (konum.kat === 1 ? merdivende(konum.x, konum.z, 1) : yuksekte() || kamarada(konum.x, konum.z)) || (sefer.bagli && konum.x > KAPI && Math.abs(konum.z - 2.5) < 0.5) || karada(konum.x, konum.z);
const oltaGizli = () => o.hal === 'hazir' && (dumen || elBos || (!elIste && sakliYer()));
const eldeAdim = (dt) => { if (elIste && (elBos || !sakliYer())) elIste = false; const h = oltaGizli() ? 0 : 1; { const b = !h && !dumen; if (b !== elSinif) document.body.classList.toggle('elbos', elSinif = b); } elde = o.hal !== 'hazir' ? Math.min(1, elde + dt * 8) : sinirla(elde + Math.sign(h - elde) * dt / 0.6, 0, 1); if (elde === 1) tutucudan = false; };
let elBos = true, kosu = false, kosuK = 0, kosuT = 0, elAn = -9;
function oltaKoy(v, soyle = true) {
  if (elBos && v && soyle) { // olta zaten elde değil: ikinci basış küpeştedeki tutucuyla çanta arasında taşır
    if (oltalik) { if (oltalikta()) { oltalik = null; S.secim(); bildir('Oltanı küpeşteden alıp çantana koydun.', 1.8); } else if (zaman - elAn > 1.5) { elAn = zaman; bildir(oltaYeri(), 2.5); } return; }
    const k = !yuksekte() && (!elOto || !sandalye.oturuyor) ? kupesteYeri(konum) : null; elOto = false;
    if (k && !sandalye.oturuyor && o.hal === 'hazir' && !dumen) { oltalik = yuvaBul(k, oda.kisiler.flatMap((d) => { const ol = d.id === oda.kimlik ? null : oda.durumu(d.id)?.ol; return ol ? [{ z: ol[1], yon: ol[2] }] : []; })); S.disli?.(0.35); titret([0.3, 0.2, 0.06]); return bildir('Oltanı küpeşteye taktın. Altında adın yazıyor.', 1.8); }
    return bildir('Oltan çantanda. Almak için ' + (dokunda() ? 'Çıkar.' : kol.bagli ? '↑.' : 'R.'), 1.8);
  }
  if (elBos && !v && oltalik && !oltalikta()) { if (zaman - elAn > 1.5) { elAn = zaman; bildir(oltaYeri(), 2.5); } return; }
  if (!elBos && !v && !dumen && oltaGizli()) { if (kovam.elde && !kovam.birak()) return; elIste = true; elAn = zaman; S.secim(); titret([0.3, 0.2, 0.06]); if (soyle) bildir('Oltanı aldın.', 1.8); return; }
  if (elBos === v || (v && o.hal !== 'hazir') || (!v && kovam.elde && !kovam.birak())) return;
  if (!v) { tutucudan = !!oltalik; if (soyle) elIste = sakliYer(); }
  elVer(v); elAn = zaman; S.secim(); titret([0.3, 0.2, 0.06]);
  if (v) { elOto = !soyle; oltalik = null; }
  if (soyle) bildir(v ? (!sandalye.oturuyor && !yuksekte() && kupesteYeri(konum) ? `Olta çantanda. ${dokunda() ? 'Menüden' : kol.bagli ? 'Bir daha ↓:' : 'Bir daha V:'} küpeşteye tak.` : 'Olta çantanda, elin boş.') : 'Oltanı aldın.', 1.8);
}
// uzun yürüyünce olta çantaya girer, küpeştede denize bakıp durunca ele gelir
function elBak(dt) {
  const m = Math.min(0.3, Math.hypot(konum.x - yurX, konum.z - yurZ)); yurX = konum.x; yurZ = konum.z; const giden = m > 0.4 * dt;
  yurM = giden ? yurM + m : 0; durT = giden ? 0 : durT + dt;
  // küpeştedeki olta orada kalmaz: başından ayrılınca çantaya geçer, başka yerde küpeşteye durunca ele gelir
  if (oltalik && (dumen || yuksekte() || konum.kat || oltaUzak() > 3)) { oltalik = null; elOto = true; bildir('Oltan çantana geçti.', 1.6); }
  if (o.hal !== 'hazir' || dumen || menuAcik || arayuzAcik() || (yuksekte() && !ustAvda()) || karada(konum.x, konum.z) || sandalye.tasiyor || kovam.elde) return;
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
  if (dumen || sandalye.oturuyor || sandalye.tasiyor || !['hazir', 'tuttun'].includes(o.hal)) return bildir(sandalye.oturuyor ? 'Önce sandalyeden kalk.' : sandalye.tasiyor ? 'Önce sandalyeyi bırak.' : dumen ? 'Önce dümeni bırak.' : 'Önce oltanı topla.', 2);
  if (egil.ac && alcakta()) return bildir('Burası alçak, biraz ilerleyince doğrulursun.', 2);
  egil.ac = !egil.ac; titret([0.12, 0.05, 0.05]);
}
function egilGuncelle(dt) {
  if (alcakta()) egil.ac = true;
  else if (egil.ac && (dumen || sandalye.oturuyor || sandalye.tasiyor || !['hazir', 'tuttun'].includes(o.hal))) egil.ac = false;
  merdiven.egik = egil.ac; egil.b += ((egil.ac ? 1 : 0) - egil.b) * Math.min(1, dt * 6.5);
  if (merdiven.alcak) { merdiven.alcak = false; egil.gor = zaman; if (zaman - egil.uyari > 5) { egil.uyari = zaman; bildir(`Burası alçak: ${egilTus()} eğil.`, 2.5); } }
  document.body.classList.toggle('egik', egil.ac); document.body.classList.toggle('alcakyer', zaman - egil.gor < 2.5 && egil.gor > 0);
}
const yuru = (sag, ileri, dt) => {
  if (otoYurur || salon.aktif) return 0;
  const giden = Math.hypot(sag, ileri) > 0.5, hizli = giden && !egil.ac && (kosu || klavye.has('ShiftLeft') || klavye.has('ShiftRight')) && !sandalye.tasiyor && !kovam.elde && !sandalye.oturuyor && ['hazir', 'tuttun'].includes(o.hal);
  if (giden) kosuT = hizli ? 0.25 : 0;
  merdiven.acik = ['hazir', 'tuttun'].includes(o.hal) && !sandalye.tasiyor && !kovam.elde; merdiven.istek = false;
  const ustX = konum.x, ustZ = konum.z, ustOlta = ustte() && UST_AV.includes(o.hal);
  const y = sandalye.yuru(sag, ileri, dt * (temas?.hiz ?? 1) * (olta.carpan.takili && !elBos && !oltaGizli() ? 1 - 0.55 * Math.min(1, olta.carpan.egim / 0.2) : 1) * (hizli ? 1.95 : egil.ac ? 0.55 : kovam.elde ? 0.85 : 1) * giysiEtki().yuru * (merdivende(konum.x, konum.z, konum.kat) || iniste(konum.x, konum.z, konum.kat) ? 0.7 : 1));
  if (ustOlta && !ustKenar(konum.x, konum.z)) { konum.x = ustX; konum.z = ustZ; } // olta sudayken korkuluktan ayrılınmaz: misina güverteye düşer
  if (merdiven.istek && zaman - merdivenUyari > 6) { merdivenUyari = zaman; bildir(kovam.elde ? 'Buzlukla merdiven kullanılmaz, önce bırak.' : sandalye.tasiyor ? 'Sandalyeyle merdiven kullanılmaz, önce bırak.' : 'Önce oltanı topla.', 2.5); }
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
  if (yeni) { if (!uzunVar) return true; tutulan[ad] = zaman; return false; }
  if (tutulan[ad] == null) return false;
  if (!basili) { tutulan[ad] = null; return true; }
  if (zaman - tutulan[ad] > 0.5) { tutulan[ad] = null; uzun(); }
  return false;
}
// dümende R1 basılıyken arkaya bakılır, bırakınca öne dönülür
let arkaT = 0, arkada = false;
function arkayaBak(b) {
  arkaT = b ? arkaT || zaman : 0;
  const v = b && zaman - arkaT > 0.3;
  if (v !== arkada) { arkada = v; bakis.yaw += v ? Math.PI : -Math.PI; }
}
// dokunmatik yüzey: mangalda ileri kaydır (çakmak taşı), kedinin yanında sağa sola sürt (sev)
let cak = null, surt = null;
function yuzeyOku(v) {
  if (v.dokX == null || v.dokY == null || menuAcik || arayuzAcik()) { cak = surt = null; return; }
  if (mangal.evre === 'soguk' && mangalYakin()) {
    if (!cak || v.dokY > cak.y || zaman - cak.t > 0.5) cak = { y: v.dokY, t: zaman };
    else if (cak.y - v.dokY > 0.28) { cak = { y: v.dokY, t: zaman }; if (mangal.cakmak()) titret([0, 0.7, 0.03], [0, 0.35, 0.05, 0.05]); }
  } else cak = null;
  if (o.hal === 'hazir' && sefer.bagli && !hal.acik && hal.yakin() === 'kedi') {
    surt ??= { x: v.dokX, yon: 0, n: 0 };
    const d = v.dokX - surt.x;
    if (Math.abs(d) > 0.12) { if (surt.yon && Math.sign(d) !== surt.yon) { surt.n++; titret([0.12, 0, 0.18]); } surt.yon = Math.sign(d); surt.x = v.dokX; }
    if (surt.n >= 3) { surt.n = 0; dunya.kiyi?.pati.sev(); if (Math.random() < 0.7) S.miyavla(1); else S.havla(1); }
  } else surt = null;
}
const sapma = { gx: 0, gy: 0, gz: 0 };
const bakis = { yaw: -Math.PI / 2, pitch: -0.17 };
const kovam = kovaKur({ konum, bakis, oda: () => oda, bildir, S, titret: (...k) => titret(...k), musait: () => o.hal === 'hazir' && !dumen, eliBosalt: () => { if (!elBos) oltaKoy(true, false); if (!elBos) bildir('Önce oltanı topla.', 2); return elBos; } });
const sandalye = sandalyeKur({ uyuyan: () => dunya.insanlar?.kaptan?.koltuk ?? -1, kova: kovam, konum, bakis, oda: () => oda, bildir, S, titret: (...k) => titret(...k), mesgul: () => dumen || menuAcik || yemleme.acik || ['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal) });
const olu = (x, e = 0.12) => (Math.abs(x) < e ? 0 : x - Math.sign(x) * e);

const UST_AV = ['suzul', 'ucus', 'bekle', 'vurdu', 'cekim'];
const ROD_HAL = ['ucus', 'bekle', 'vurdu', 'cekim', 'kaldir'];
// kol yok, telefon elde kamış: dönünce görüş döner; olta sudayken telefonun yatıklığı kamıştır, elde beklerken yukarı aşağı bakıştır
let telHal = '';
function telElde(g) {
  const t = telKol.oku(), suda = ROD_HAL.includes(o.hal);
  if (telHal === 'hazir' && suda) telKol.atildi(); telHal = o.hal; // atıştan sonraki ilk rahat tutuş kamışın düz halidir
  if (menuAcik || arayuzAcik() || kamisKol.basili) return;
  const atis = o.hal === 'hazir' && klavye.has('Enter');
  if (dumen) { const y = Math.abs(t.yatis) < 8 ? 0 : sinirla((t.yatis - Math.sign(t.yatis) * 8) / 30, -1, 1); g.git = [y, 0]; }
  else if (!atis) bakis.yaw += t.donus * (ayar.telDon ?? 1.2);
  if (!suda) { if (!atis && !dumen) bakis.pitch += t.dikey * (ayar.telDon ?? 1.2) * (ayar.bakTers ? -1 : 1); g.asagi = atis ? t.asagi : 0; return; }
  g.egim = sinirla(t.egim * ayar.hassas, -50, 65); g.yatis = Math.abs(t.yatis) < 6 ? 0 : sinirla(t.yatis * ayar.hassas, -45, 45); g.kamisYan = sinirla(g.yatis * 1.5, -70, 70); g.canli = true;
  g.yukari = t.yukari; g.asagi = t.asagi;
}
// sağ çubuğun yukarı itiliş hızı, derece/sn: yalnız ortanın üstündeki yol sayılır, geri gelen çubuk vuruş yapmaz
let cubukIz = [];
function cubukHizi(yukari) {
  const an = performance.now(), u = Math.max(0, yukari); while (cubukIz.length > 1 && an - cubukIz[0][0] > 90) cubukIz.shift(); cubukIz.push([an, u]);
  const [t0, u0] = cubukIz[0], fark = u - u0; return fark > 0.35 ? fark * 55 / Math.max(0.03, (an - t0) / 1000) : 0;
}
const duzEski = { r1: false, r2: false };
function duzBirak() { if (duzEski.r1) klavye.delete('ArrowUp'); if (duzEski.r2) { klavye.delete('Enter'); klavye.add('birak:Enter'); } duzEski.r1 = duzEski.r2 = false; }
// R1 klavyedeki ↑, R2 (olta eldeyken) Enter gibi çalışır; çekerken sağ çubuk kamışı da oynatır
function duzKol(g, v, bx, by) {
  const kapali = menuAcik || arayuzAcik() || dumen;
  if (!v.r1 || kapali) { if (duzEski.r1) klavye.delete('ArrowUp'); duzEski.r1 = false; } else if (!duzEski.r1 && g.r1) { duzEski.r1 = true; klavye.add('ArrowUp'); klavye.add('bas:ArrowUp'); }
  const at = v.r2 > 0.6 && o.hal === 'hazir' && !kapali && !yemleme.nisan && !(mangal.yanik && mangalYakin()); // yanan mangalın başında R2 yelpazedir, olta atmaz
  if (at && !duzEski.r2) { duzEski.r2 = true; klavye.add('Enter'); klavye.add('bas:Enter'); duzEnter = true; } else if (duzEski.r2 && (v.r2 < 0.35 || kapali || o.hal !== 'hazir')) { duzEski.r2 = false; klavye.delete('Enter'); klavye.add('birak:Enter'); if (kapali) o.dolum = 0; }
  g.yatis = g.kamisYan = 0; g.egim = 0; g.yukari = g.asagi = 0;
  const hiz = cubukHizi(-by), yer = ayar.sagCubuk ?? 'suda';
  if (kapali || yer === 'yok') return;
  if (['cekim', 'kaldir'].includes(o.hal)) { g.kamisYan = bx * 60; g.yatis = bx * 38; g.egim = -by * 45; g.yukari = hiz; }
  else if (yer === 'suda' && ['bekle', 'vurdu'].includes(o.hal)) { g.egim = -by * 45; g.yukari = hiz; }
}
let duzEnter = false, kepceAn = -9, dumenIste = false;
// baktığın şey: ✕, X ve telefonda dokunuş hep bunu kullanır; aynı anda yalnız biri seçilidir
const nesne = () => kaptanaBakar() ? 'kaptan' : arkadasaBakar() ? 'kisi' : salon.yazi() ? 'salon' : oltalikta() && !demirde() && elBos && o.hal === 'hazir' ? 'olta' : demirde() ? 'demir' : sofrada() ? 'sofra' : balikMasasinda() ? 'kasa' : kovada() ? 'buzluk' : cantada() ? 'canta' : !seciciAcik && hamurda() ? 'hamur' : o.hal === 'hazir' && kutuyaBakiyor() ? 'yem' : mangalYakin() ? 'mangal' : dolapYakin() ? 'dolap' : tabelada() ? 'tabela' : yayinYakin() ? 'yayin'
  : !balikta() && !karada(konum.x, konum.z) && kaptanYakin() ? 'kaptan' : dumeneBakar() ? 'dumen' : oturulur() ? 'sandalye' : '';
const dumeneBakar = () => o.hal === 'hazir' && !dumen && !sefer.bagli && !sefer.donuyor && !sefer.yol && !sefer.rota && !sefer.gidecek && !oda.surucu && dumende() && bakis.pitch > -0.8 && Math.cos(bakis.yaw) > 0.7;
const oturulur = () => o.hal === 'hazir' && !dokunda() && !(kol.bagli && (sade() || (masada() && !yemHazir()))) && ['otur', 'oturk'].includes(sandalye.gosterge);
// X'in onay olduğu yerler: iskele, yanaşma, denize açılma, güvertedeki balık, kepçe
const onayYeri = () => !menuAcik && !arayuzAcik() && !arkadasaBakar() && ((o.hal === 'hazir' && (sefer.bagli && karada(konum.x, konum.z) || (dumen && !!sefer.yanasir) || (sefer.bagli && !sefer.kalkiyor && !limanAv() && !nesne() && acilir()))) || o.hal === 'guverte' || (o.hal === 'cekim' && !!o.kepce));
function nesneKullan(g) {
  switch (nesne()) {
    case 'kisi': birakFare(); S.secim(); yemPay.ac('', arkadasaBakar().id); break;
    case 'salon': salon.tus(); break;
    case 'olta': oltaKoy(false); break;
    case 'demir': g.demir = true; break;
    case 'sofra': sofra.ye(sofrada()); break;
    case 'kasa': hal.ac('kasa'); break;
    case 'buzluk': hal.buzluk(); break;
    case 'canta': cantaAc(); break;
    case 'hamur': hamurSik(); break;
    case 'yem': if (seciciAcik) { bakHedef = -0.17; yemTak(); } else yemKutuAc(); break;
    case 'mangal': mangalAc(); break;
    case 'dolap': dolapAc(); break;
    case 'tabela': sehirSec.ac(); break;
    case 'yayin': yayinAc(yayinYakin()); break;
    case 'kaptan': kaptanlaKonus(); break;
    case 'dumen': dumenIste = true; break;
    case 'sandalye': sandalye.otur(); break;
    default: return false;
  }
  return true;
}
function girdiOku(dt) {
  const g = { r2: 0, l2: 0, yatis: 0, egim: 0, kamisYan: 0, dumen: false, git: [0, 0], yukari: 0, asagi: 0, onay: false, yemle: false, tel: 0, sifirla: false, menu: false, ust: 0, yan: 0 };
  kol.tara(); if (acilis?.acik) return g; const v = kol.bagli ? kolCevir(kol.veri) : null; // perde inikken tuş işlemez
  let bx = 0, by = 0;
  if (!v) { oda.konus.basTut('kol', false); if (duzEski.r1 || duzEski.r2) duzBirak(); } // kol koparsa konuşma tuşu takılı kalmaz
  if (v) {
    const oran = (k) => 1 - (1 - k) ** (dt * 60); // 60 adımdaki his, her adım hızında aynı
    if (Math.hypot(v.gx, v.gy, v.gz) < 6) { const k = oran(0.02); sapma.gx += (v.gx - sapma.gx) * k; sapma.gz += (v.gz - sapma.gz) * k; sapma.gy += (v.gy - sapma.gy) * k; }
    const gx = (v.gx - sapma.gx) * ayar.gxIsaret, gz = (v.gz - sapma.gz) * ayar.gzIsaret;
    const sure = sonOrnek ? Math.min((v.zaman - sonOrnek) / 1000, 0.05) : dt;
    sonOrnek = v.zaman;
    // kolu sağa sola çevirince görüş döner; kamış kendi ekseninde dönmez
    const gy = v.gy - sapma.gy;
    if (salon.jiro) { const o1 = (h) => (Math.abs(h) < 0.7 ? 0 : h) * sure * (Math.PI / 180) * (ayar.jiroGuc ?? 1); g.jx = o1(gy) * ayar.gyIsaret; g.jy = o1(gx) * ayar.yonEgim; } // oyun masasında elin nişandır
    else if (Math.abs(gy) > 8) { // jiroskop yalnız başı çevirir
      const yeni = sinirla(basYaw + (gy - Math.sign(gy) * 8) * sure * ayar.gyIsaret * (Math.PI / 180) * 1.8 * (ayar.jiroGuc ?? 1), -1.3, 1.3);
      bakis.yaw += yeni - basYaw; basYaw = yeni;
    }
    if (Math.abs(gy) > 1.5) kolYaw += gy * sure * ayar.gyIsaret; kolYaw = sinirla(kolYaw * (1 - sure / 25), -50, 50); // kolun ortadan sapması, derece: kamış o yana biraz daha döner, o açıdan görünür
    g.r1 = basildi('r1', v.r1);
    if (g.r1 && !menuAcik && !kol.yalin) { bakis.pitch = -0.17; bakis.yaw -= basYaw; basYaw = kolYaw = 0; }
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
    g.r2 = v.r2; g.l2 = v.l2; if (v.r2 > 0.25) r2An = zaman;
    g.egim = (egim - ayar.sifirEgim) * ayar.yonEgim * ayar.hassas;
    g.yatis = (yatis - ayar.sifirYatis) * ayar.yonYatis * ayar.hassas;
    g.onay = basildi('carpi', v.carpi);
    g.yemle = basildi('kare', v.kare);
    g.menu = tutBas('ucgen', v.ucgen, !menuAcik && !arayuzAcik() && o.hal === 'hazir' && !yemleme.acik && !yemleme.nisan && !!sonTakim(), sonTakimKur);
    if (tutBas('options', v.options, !menuAcik && !arayuzAcik(), () => tusCevir())) startBas();
    arkayaBak(!!v.r1 && !!dumen && !menuAcik && !arayuzAcik());
    yuzeyOku(v);
    // her tuş tek iş: konuşma L1 ve mikrofon tuşunda, ayrıntılar dokunmatik yüzeyde; ayarla ikisi yer değiştirir. Pencerede L1 sekme değiştirir
    const padKonus = !!(ayar.basKonus && ayar.konusTusu && !kol.duz), padBas = basildi('pad', v.pad), mikBas = basildi('mik', v.mik), pencerede = menuAcik || arayuzAcik();
    konusL1 = !!v.l1 && !padKonus && (konusL1 || (g.l1 && !pencerede));
    if (padBas && !padKonus && v.dokX != null && v.dokX < 0.45) haritaAc(); else if (padKonus ? g.l1 && !pencerede : padBas) ayrintiAc(); // yüzeyin solu harita, sağı ayrıntılar
    oda.konus.basTut('kol', !!(ayar.basKonus && (v.mik || (padKonus ? v.pad : konusL1))));
    if (!ayar.basKonus && (mikBas || (g.l1 && !pencerede))) oda.mikrofon();
    const iter = Math.hypot(olu(v.solX, 0.2), olu(v.solY, 0.2)); if (iter < 0.3) kosu = false;
    if (basildi('l3', v.l3) && !menuAcik && !arayuzAcik() && !balikta()) { if (iter > 0.5 && !dumen) kosu = !kosu; else if (!oda.sohbet.balonAc()) sozAc(); } // yürürken bas: koş, dururken bas: gelen yazı ya da hazır söz
    if (!!v.create !== createTut) guncel.tut(createTut = !!v.create);
    if (basildi('create', v.create) && !bosluk.uyanik() && !sahil?.evet() && !saat?.evet() && !sefer?.evet() && !yemPay.evet() && !sozOneri.onayla()) { if (hal.acik) hal.kapat(); else if (!menuAcik && !arayuzAcik() && o.hal !== 'tuttun') hal.ac(); }
    g.ust = (basildi('yt', v.yukariTus) ? 1 : 0) - (basildi('at', v.asagiTus) ? 1 : 0);
    g.yan = (basildi('sg', v.sagTus) ? 1 : 0) - (basildi('sl', v.solTus) ? 1 : 0);
    if (v.r1 && (g.ust || g.yan) && !kol.yalin && !menuAcik && !arayuzAcik() && !dumen && !balikta()) { elIsareti(g.ust > 0 ? 'selam' : g.ust < 0 ? 'kalp' : g.yan > 0 ? 'tamam' : 'gel'); g.ust = g.yan = 0; }
    g.kamisYan = sinirla(g.yatis * 1.6 - kolYaw * 0.45, -70, 70); g.canli = !kol.yalin;
    // sağ çubuk her zaman bakış (gövde de döner); kalama yön tuşlarında
    bx = olu(v.sagX); by = olu(v.sagY); g.sag = [bx, by]; if (arayuzAcik()) bx = by = 0; // pencere açıkken bakış durur, haritada imleci gezdirir
    g.git = [olu(v.solX, 0.2), olu(v.solY, 0.2)];
    if (kol.yalin) duzKol(g, v, bx, by); else if (duzEski.r1 || duzEski.r2) duzBirak();
    const kamista = kol.yalin && ayar.sagCubuk !== 'yok' && !dumen; if (kamista && (ayar.sagCubuk ?? 'suda') === 'suda' && ['bekle', 'vurdu'].includes(o.hal)) by = 0;
    if (kamista && ['cekim', 'kaldir'].includes(o.hal)) { bx *= 0.5; by = 0; } // sağ çubuk kamışta: görüş ağır döner
    if (!dumen && !menuAcik && !arayuzAcik()) yuru(g.git[0], -g.git[1], dt);
    if (basildi('l2', v.l2 > 0.45) && !dumen) g.tel = o.acik && o.hal !== 'hazir' ? -1 : 1;
  }
  if (!v && salon.jiro && telKol.nisan) { const t = telKol.nisanOku(); g.jx = t.donus; g.jy = t.dikey; g.yukari = t.savur; g.canli = true; }
  else if (!v && telKol.elde) telElde(g);
  const bas = (k) => klavye.has('bas:' + k);
  const yon = (klavye.has('ArrowRight') ? 1 : 0) - (klavye.has('ArrowLeft') ? 1 : 0);
  if (bakHedef != null) { bakis.pitch += (bakHedef - bakis.pitch) * Math.min(1, dt * 6); if (Math.abs(bakHedef - bakis.pitch) < 0.01 || by) bakHedef = null; }
  if (klavye.has('Space')) g.r2 = (secim.takim === 'atcek' || secim.takim === 'spin') && o.hal === 'bekle' ? 0.6 : 1; // sahte yemde klavye sabit hızda sarar
  if (yon) { g.yatis = yon * 35; g.kamisYan = yon * 45; }
  if (bas('KeyT')) g.dumen = true;
  if (bas('Digit2')) g.egil = 2;
  if (bas('ArrowUp')) g.yukari = 500;
  if (klavye.has('ArrowUp')) g.egim = 40;
  if (bas('Enter') && !duzEnter) g.onay = true; duzEnter = false;
  if (klavye.has('ArrowDown') && !menuAcik) g.egim = -40;
  if (yon || klavye.has('ArrowUp') || klavye.has('ArrowDown')) g.canli = false; // tuşla kaldırışta kamış kendi hızında kalkar
  kamisKolOku(g, ayar.cekEsik * 0.7); if (kamisKol.basili) g.canli = true;
  if (sarKol.hizli) { if (o.hal !== 'bekle') g.r2 = 1; } else if (klavye.has('Space') && dokunda() && ['vurdu', 'cekim'].includes(o.hal)) g.r2 = 0.75; // telefonda SAR ölçülü, HIZLI SAR tam güç: hızlı sarış misinayı daha çok gerer
  if (bas('KeyB') && !dumen) g.tel = o.acik && o.hal !== 'hazir' ? -1 : 1;
  klipsTut(g.tel, !dumen && !menuAcik && !arayuzAcik() && ((v?.l2 ?? 0) > 0.45 || klavye.has('KeyB')), dt);
  { const b = !!v?.r3 || klavye.has('KeyG'); if (!b) yardim.yut = false; else if (!yardim.eski && dolas.kim) yardim.yut = true; else if (!yardim.eski && yardim.kim) { yardim.tut(); yardim.yut = true; } yardim.eski = b; dolas.tut = b && yardim.yut && !!dolas.kim;
    if (!menuAcik && !arayuzAcik() || sandalye.tasiyor) sandalye.guncelle(dt, b && !yardim.yut); }
  if (bas('KeyF')) g.yemle = true;
  g.yemleTut = !!v?.kare || klavye.has('KeyF');
  if (bas('KeyN')) g.demir = true;
  if (bas('Digit1') && !diyalog.acik) ayrintiAc();
  if (bas('KeyP')) haritaAc();
  if (bas('KeyX')) { if (arkadasaBakar() && !kaptanaBakar() && !menuAcik && !arayuzAcik()) nesneKullan(g); else if (salon.tus()); else if (onayYeri()) g.onay = true; else if (!nesneKullan(g)) kaptanlaKonus(); }
  if (bas('Escape') && !menuAcik && !arayuzAcik() && !yemleme?.acik && !yemleme?.nisan && !salon.aktif && performance.now() - geriAn.t > 400) { if (dumen) g.dumen = true; else if (sandalye.oturuyor || kovam.elde || egil.ac) egilCevir(); }
  if (g.yemle && o.hal === 'cekim') { g.yemle = false; if (o.kepce) g.onay = true; else if (zaman - kepceAn > 4) { kepceAn = zaman; sozSoyle('kepce'); } } // balık çekerken kova tuşu: kepçe
  if (bas('Digit0')) yayinAc(yayinYakin());
  if (bas('KeyU') && !sozOneri.onayla()) sozAc();
  if (bas('Tab')) g.menu = true;
  if (menuAcik || yemleme?.acik) {
    g.ust += (bas('ArrowUp') ? 1 : 0) - (bas('ArrowDown') ? 1 : 0);
    g.yan += (bas('ArrowRight') ? 1 : 0) - (bas('ArrowLeft') ? 1 : 0);
  }
  const wasd = [(klavye.has('KeyD') ? 1 : 0) - (klavye.has('KeyA') ? 1 : 0), (klavye.has('KeyS') ? 1 : 0) - (klavye.has('KeyW') ? 1 : 0)];
  if (dumen) { if (wasd[0] || wasd[1]) g.git = !v && telKol.elde ? [wasd[0] || g.git[0], wasd[1]] : wasd; }
  else if (!menuAcik) yuru(wasd[0], -wasd[1], dt);
  const cubukHiz = ayar.bakHiz ?? 1, fareHiz = 0.003 * (ayar.fareHiz ?? 1), ters = ayar.bakTers ? -1 : 1;
  bakis.yaw -= bx * dt * 1.9 * cubukHiz + fareX * fareHiz;
  bakis.pitch = sinirla(bakis.pitch - (by * dt * 1.2 * cubukHiz + fareY * fareHiz) * ters, -0.9, 0.5);
  fareX = fareY = 0;
  g.yanTut = (v?.sagTus || klavye.has('ArrowRight') ? 1 : 0) - (v?.solTus || klavye.has('ArrowLeft') ? 1 : 0);
  const elde = v?.r1 && !kol.yalin && !balikta(); // R1 + yön tuşu el işaretidir, olta oynamaz
  g.kaldir = (v?.yukariTus && !elde || klavye.has('KeyR') ? 1 : 0) - (v?.asagiTus && !elde || klavye.has('KeyV') ? 1 : 0);
  if (!menuAcik) g.ust += (bas('KeyR') ? 1 : 0) - (bas('KeyV') ? 1 : 0);
  g.kalama = menuAcik ? 0 : g.yan + (bas('KeyE') ? 1 : 0) - (bas('KeyQ') ? 1 : 0);
  g.kalTut = menuAcik || elde ? 0 : (v?.sagTus || klavye.has('KeyE') ? 1 : 0) - (v?.solTus || klavye.has('KeyQ') ? 1 : 0);
  return g;
}

// ---------- titreşim ve tetik ----------
let darbeler = [];
// [sol (kalın motor), sağ (ince motor), süre, gecikme]
function titret(...kalip) { kol.telVur?.(kalip, ayar.titresim); for (const [sol, sag, sure, gecikme = 0] of kalip) darbeler.push({ sol, sag, bas: zaman + gecikme, son: zaman + gecikme + sure }); }
function darbeOku() {
  darbeler = darbeler.filter((d) => d.son > zaman);
  return darbeler.reduce(([a, b], d) => (d.bas <= zaman ? [Math.max(a, d.sol), Math.max(b, d.sag)] : [a, b]), [0, 0]);
}
let kopAn = -9;
const TIT = {
  yoklama: () => titret([0, 0.45, 0.05], [0, 0.25, 0.04, 0.13]),
  vurus: () => titret([1, 1, 0.16], [0.9, 0.5, 0.16, 0.24], [1, 1, 0.26, 0.48]),
  tasma: (k) => titret([1, 1, 0.12], [k, 0.3, 0.2, 0.14], [k * 0.6, 0, 0.25, 0.4]),
  kafa: () => titret([0.9, 0, 0.07], [0.65, 0, 0.07, 0.14]),
  sicra: () => titret([1, 0.8, 0.22]),
  kopma: () => { kopAn = zaman; titret([1, 1, 0.12], [0.3, 0, 0.5, 0.12]); }, // misina kopunca tetik birden boşalır
  zafer: () => titret([0.4, 0.8, 0.12], [0.5, 0.9, 0.12, 0.2], [0.8, 1, 0.4, 0.4]),
};
const direnc = (bas, guc) => (ayar.tetik ? tetik.direnc(bas, Math.round(sinirla(guc * ayar.tetik, 0, 255))) : tetik.bos());
const tetikTitre = (frekans, guc) => (ayar.tetik ? tetik.titre(Math.round(frekans), Math.round(sinirla(guc * ayar.tetik, 0, 255))) : tetik.bos());

// ---------- oyun durumu ----------
const o = { hal: 'hazir', t: 0, balik: null, tepe: 0, gerilim: 0, tasma: 0, acik: false };
const dipTuru = () => nokta(yem.x, yem.z)?.dip ?? 'kum';
const DIP_AD = { kum: 'kum', kaya: 'kaya', ot: 'otluk' };
// kurşunun dibe değişi: kumda tok, kayada sert çift, eriştede yumuşak
// kurşunun dibe değişi: tek, ufak "tık"; ağır kurşun biraz daha belli, aynı yere yeniden konunca daha hafif
const dipVur = (tur, k = 1) => { k *= sinirla(Math.sqrt(secim.kursun / 80), 0.7, 1.25); titret(...(tur === 'kaya' ? [[0.06 * k, 0.22 * k, 0.04], [0, 0.13 * k, 0.035, 0.09]] : tur === 'ot' ? [[0.07 * k, 0, 0.18]] : [[0.1 * k, 0.05 * k, 0.05]])); }; // taş: iki kuru tık, ot: uzun yumuşak, kum: tek tok
// saniyede metre: 80 g kurşunla 45 m yaklaşık 18 sn (gerçeğin yarısı)
// serbest inişte hız katı: derinde artar; yön tuşu aşağı hızlandırır, yukarı parmakla frenler
const inisKat = (g) => gercek() ? (g.kaldir > 0 ? 0.45 : 1) : (1.72 + 0.8 * sinirla((o.derin - 8) / 30, 0, 1)) * Math.pow(80 / Math.max(20, secim.kursun), 0.15) * (g.kaldir < 0 ? 1.4 : g.kaldir > 0 ? 0.45 : 1);
const batmaHizi = () => (secim.takim === 'samandira' ? 1 : secim.takim === 'spin' ? 0.9 : secim.takim === 'atcek' ? 1.3 : 2.1 * Math.sqrt(secim.kursun / 80));
function akintiHizi() {
  const a = akintiGucu() * (0.8 + ruzgar.g * 0.7), g = dipli() ? secim.kursun : secim.takim === 'samandira' ? 12 : 30;
  return a ? a * sinirla(1 - g / (a * 125), 0.05, 1) * 0.6 : 0;
}
const akisYonu = () => { const [x, z] = don(1, 0, -balik.tekne.h), g = 0.15 + akintiGucu(); return [x * g, z * g]; };
// makine teli: aç / kapat
function telAyarla(acik) {
  if (o.acik === acik) return;
  o.acik = acik; S.tel(acik); titret([0.55, 0.8, 0.045], [0.25, 0.4, 0.04, 0.09]);
  bildir(acik ? 'Misina boşalıyor' : 'Misina tutuldu', 1.6);
}
// Misina klipsi: ip makaranın eteğindeki klipse takılır, tel açılınca en çok o boya kadar boşalır.
// Teli kapatırken basılı tut: o boyda sabitle. Teli açarken basılı tut: klipsi çıkar.
const klipsM = () => { const k = ayar.klips; return k && k.mk === secim.makine && k.ms === secim.misina && !balikta() ? k.m : 0; };
const klipste = () => { const m = klipsM(); return m > 0 && D.L >= m - 0.06; };
const metreYaz = (m) => m.toFixed(1).replace('.', ',') + ' m';
const klipsEl = { yon: 0, t: 0 };
function klipsTut(bas, basili, dt) {
  if (bas) { klipsEl.yon = bas; klipsEl.t = 0; }
  if (!basili) { klipsEl.yon = 0; return; }
  if (!klipsEl.yon || (klipsEl.t += dt) < 0.7) return;
  const yon = klipsEl.yon; klipsEl.yon = 0;
  if (yon < 0 && o.hal === 'bekle' && !o.takili && !o.balik && D.L > 3) {
    ayar.klips = { m: Math.round(D.L * 10) / 10, mk: secim.makine, ms: secim.misina }; ayar.klipsDe = 9; sakla();
    S.tik(0.9); titret([0.7, 0.5, 0.05], [0, 0.5, 0.03, 0.05]); bildir(`Misina ${metreYaz(ayar.klips.m)} boyunda klipslendi. Bundan fazla açılmaz.`, 3);
  } else if (yon > 0 && klipsM() && ['hazir', 'suzul', 'bekle'].includes(o.hal)) {
    delete ayar.klips; sakla(); S.tik(0.7); titret([0.4, 0.5, 0.05]); bildir('Misina klipsten çıktı.', 2); if (o.hal === 'bekle' && !o.dipte) telAyarla(true);
  }
}
// açılan ip klipse dayandı: makara tık diye tutar
function klipsDur() {
  if (o.hal !== 'bekle' || !o.acik || !klipste()) return;
  telAyarla(false); o.tusTel = false; S.carpma(0.05); titret([0.7, 0.5, 0.06], [0, 0.6, 0.04, 0.06]);
  bildir(`Klips tuttu: ${metreYaz(klipsM())}. Çıkarmak için teli açarken basılı tut.`, 2.6);
}
const GUVERTE = 0.22;
const ASKI_BOY = 0.55; // karabina kamış ucuna dayanınca takım bu kadar sarkar: daha fazla sarılamaz
const uzunMu = () => D.L > ASKI_BOY + 0.02;
const hizliSar = () => gercek() ? TUR.turMetre(TUR.TUR_SN + (TUR.TUR_HIZLI - TUR.TUR_SN) * sinirla((D.L - ASKI_BOY - 0.6) / 2.5, 0, 1)) : 1.25 + 1.65 * sinirla((D.L - ASKI_BOY - 0.6) / 2.5, 0, 1); // balık yokken seri sarma (m/sn); uca yaklaşınca yavaşlar
const duzSar = () => (gercek() ? TUR.turMetre(TUR.TUR_SN) : 1.25);
// karabina uca dayandı: kol dönmez, elde ve kulakta hafif "tık tık tık"
function sonTik(dt) {
  if ((o.sonT = (o.sonT ?? 0) - dt) > 0) return;
  o.sonT = 0.135; S.tik(0.55); titret([0.05, 0.26, 0.022]); olta.sonaDayan?.();
  if (zaman - (o.sonDe ?? -99) > 25) { o.sonDe = zaman; bildir('Karabina kamış ucunda, misina sonuna kadar toplandı.', 2); }
}
// takım eldeyken misinayı yalnız oyuncu sarar; boy başka hiçbir şeyle değişmez. Dönen değer: SAR şu an makineye ait
function eldeSar(dt, g) {
  o.elSar = 0;
  const bas = g.r2 > 0.1;
  if (!bas) { o.sarBit = false; if (!o.otoSar) return false; }
  else if (o.t < 0.05) o.sarBit = true; // sudan sararak geldi
  const uzun = uzunMu();
  if (uzun) { const v = (o.otoSar ? hizliSar() : g.r2 * duzSar()) * sarGucu() * kursunYuku(); o.elSar = v; o.sarBit ||= bas; o.sariyor = true; sar(v, dt); }
  else {
    if (o.otoSar) { o.otoSar = false; if (klavye.has('Enter')) o.dolum = 0.001; else if (sade() && !o.salBekle) bildir('Misina toplandı. ✕ / Enter basılı tut, bırakınca atar.', 2.5); }
    if (o.sarBit || (bas && (dikeyAt() || klavye.has('Space')))) sonTik(dt);
  }
  return uzun || o.sarBit;
}
function yandanBirak() {
  telAyarla(true);
  gec('suzul');
}
function suyaDegdi() {
  kursunSuda(); titret([0.1 + D.hiz * 0.012, 0.3, 0.08]);
  yeniBekleme({ acik: true, yandan: true, derin: 0, ip: 0, bosluk: 0.003 });
}
function gec(hal, ek = {}) { if (hal === 'ucus' || hal === 'suzul') takimNot(); Object.assign(o, { hal, t: 0, vurT: null, vurTepe: 0, vurBos: 0, yumusak: false }, ek); if (hal === 'hazir') { o.acik = o.otoSar = o.salBekle = false; o.elSar = 0; } } // takım eldeyken tel hep kapalıdır; açık kalırsa L2 bir daha bırakmaz
const yem = V(0, 0, -10);
kayit.uyariKur((m) => bildir(m, 6));
let bildirimSure = 0;
const DUZ_YAZI = [['R2: tut, savur', 'R2: tut, dolunca bırak'], ['vurunca kolu yukarı kaldır', 'vurunca R1: Kamışı kaldır'], ['Kolu kaldırıp indir, yem oynasın', 'R1: Kamışı kaldır, bırak, yem oynasın'], ['Kolu kaldır, yemi zıplat', 'R1: Yemi zıplat'], ['R2’yi sıkıp kolu sertçe kaldır', 'R1'], ['Kolu yukarı kaldır', 'R1: Kamışı kaldır'], ['kamışı indir, sonra yukarı çek', 'R1'], ['kamışı yukarı çek', 'R1'], ['Kamışı sertçe silkele', 'R1 ile silkele']];
const telefonca = (m) => (kol.yalin && !document.body.classList.contains('dokun') ? DUZ_YAZI.reduce((y, [a, b]) => y.replace(a, b), String(m)) : document.body.classList.contains('dokun') ? m
  .replace(/R2’y[ei]/g, 'SAR’ı').replace(/R2/g, 'SAR').replace(/L2/g, 'Tel aç').replace(/✕ \/ Enter|✕|Enter/g, 'AT').replace(/Boşluk/g, 'SAR')
  .replace(/▢|\bF(?=:)/g, 'Yemle').replace(/◯( \/ T)?/g, 'Dümen').replace(/ \/ WASD/g, '').replace('↑↓ / R V', 'Derin +/−').replace('↑ tuşu', 'Kamış kolunu yukarı çekmek') : m);
// ekrandaki kısa yazılar: her parça ve tuştan sonraki iş büyük harfle başlar ("L2: Misinayı sal · Dipte")
const basHarf = (m) => String(m).replace(/(^|· |[\p{L}\d✕◯▢△↑↓]: )(\p{Ll})/gu, (_, a, b) => a + b.toLocaleUpperCase('tr'));
function bildir(m, sure = 2.5) { $('bildirim').innerHTML = tusla(telefonca(String(m).replace(/(^|· )(\p{Ll})/gu, (_, a, b) => a + b.toLocaleUpperCase('tr')))); bildirimSure = sure; }

const pan = () => sinirla(Math.sin(Math.atan2(yem.x, -yem.z) + bakis.yaw), -1, 1);
function su(guc) { dunya.sicrat(yem.x, yem.z, guc); S.sicrama(guc, pan()); }
// takım suya çarpar: su da ses de çarpma hızına ve ağırlığa göre
let kursunUst = 0, kursunVurT = -9, kursunSuT = -9;
const uzakM = (x, z) => Math.hypot(x - konum.x, z - konum.z), panYer = (x, z) => sinirla(Math.sin(Math.atan2(x - konum.x, konum.z - z) + bakis.yaw), -1, 1);
function kursunSuda() {
  kursunSuT = zaman; const g = Math.max(8, secim.kursun), v = D.hiz;
  if (v > 1.2) dunya.sicrat(D.x, D.z, sinirla(v * Math.cbrt(g / 100) * 0.018, 0.02, 0.26)); else dunya.halkaEkle(D.x, D.z, 0.25, 0.9);
  S.suGir(v, g, panYer(D.x, D.z), uzakM(D.x, D.z));
}
// kurşun neye, ne hızla vurduysa sesi o; suya sallanınca da
function kursunSes() {
  const v = D.vurus; D.vurus = 0;
  if (elBos || oltaGizli() || dumen) { kursunUst = 0; return; }
  if (v > 0.3 && zaman - kursunVurT > 0.1) { kursunVurT = zaman; const g = sinirla(v * Math.cbrt(Math.max(8, secim.kursun) / 100) / 5, 0.04, 1); S.darbe(D.mal, g, panYer(D.x, D.z)); if (g > 0.12) titret([g * 0.4, 0.1 + g * 0.3, 0.03 + g * 0.04]); }
  if (tekneIci(D.x, D.z)) { kursunUst = 0; return; }
  const u = D.y - dalgaY(D.x, D.z, zaman);
  if (u > 0.06) kursunUst = 1; else if (u < 0 && kursunUst) { kursunUst = 0; if (zaman - kursunSuT > 0.5 && !dipli()) kursunSuda(); }
}
// kamış ucu suya dalar: girişte hızına göre ses, gezdirince suyun yarılması, çıkınca damlalar
const ucSu = { ic: false, x: 0, y: 0, z: 0, t: 0, h: 0 };
function kamisSu(dt) {
  const p = olta.uc, u = ucSu; if (dt <= 0) return;
  const vx = (p.x - u.x) / dt, vy = (p.y - u.y) / dt, vz = (p.z - u.z) / dt, v = Math.hypot(vx, vy, vz); u.x = p.x; u.y = p.y; u.z = p.z;
  if (elBos || oltaGizli() || v > 40) { u.ic = false; return; }
  const ust = p.y - dalgaY(p.x, p.z, zaman);
  if (!u.ic && ust < 0 && !tekneIci(p.x, p.z)) { u.ic = true; u.t = 0.15; u.h = 0; S.suGir(v * 0.8, 12, panYer(p.x, p.z)); if (v > 2.5) dunya.sicrat(p.x, p.z, Math.min(0.14, v * 0.015)); else dunya.halkaEkle(p.x, p.z, 0.22, 0.9); titret([0.05 + Math.min(0.3, v * 0.05), 0.15, 0.04]); }
  else if (u.ic && ust > 0.04) { u.ic = false; S.suDamla(2 + (Math.min(3, v) | 0), panYer(p.x, p.z)); dunya.halkaEkle(p.x, p.z, 0.14, 0.7); }
  if (!u.ic) return;
  u.h += (Math.min(6, Math.hypot(vx, vz)) - u.h) * Math.min(1, dt * 8);
  if ((u.t -= dt) < 0 && u.h > 0.2) { u.t = 0.17; const g = Math.min(1, u.h / 3.5); S.suYar(g, panYer(p.x, p.z)); dunya.halkaEkle(p.x, p.z, 0.12 + g * 0.2, 0.7); titret([0, 0.05 + g * 0.2, 0.12]); }
}
// balık yüzeyde kafa atınca gövdesi gerçekten savrulur; su ve ses balığın irisine ve o vuruşun gücüne göre
function yuzeyCirpin(b, guc) {
  if (b.y < -0.22 - b.olcek * 0.15) return;
  const iri = Math.min(1, Math.sqrt(KG(b)) / 2.2); guc *= 0.15 + 0.85 * iri; b.savrul = Math.min(1, (b.savrul ?? 0) + 0.45 + guc * 0.5);
  dunya.halkaEkle(b.x, b.z, 0.4 + iri * 0.8, 1);
  if (zaman - (o.suSes ?? -9) < (o.suAra ?? 0)) return;
  o.suSes = zaman; o.suAra = rastgele(1.4, 3.2);
  if (guc > 0.12) dunya.sicrat(b.x, b.z, guc * 0.7); S.cirpinti(guc, pan(), iri);
}
const bakisYonu = () => V(Math.sin(-bakis.yaw), 0, -Math.cos(bakis.yaw));
const atisNoktasi = () => bakisYonu().multiplyScalar(dikeyAt() ? 2.5 : 14).add(V(konum.x, 0, konum.z));

// kurşunlu takımlarda kurşunun yeri olta fiziğinden gelir (fizik.js); burada hesaplanmaz
const fizikli = dipli;
const kir = kirKur(dunya.tekne, martiYap);
const gSu = guverteSuKur({ tekne: dunya.tekne, halka: (x, z, r, g) => dunya.halkaEkle(x, z, r, g), ses: (g, x, z) => S.sicrama(g / (1 + Math.hypot(x - konum.x, z - konum.z) * 0.12), 0) });
balik.kir = kir;
// kaptanın konuşma kuralı ve iskele halkı
const kaptanUzak = () => { const k = dunya.insanlar?.kaptan?.yer; return k ? Math.hypot(k.x - konum.x, k.z - konum.z) : 99; };
const kural = kuralKur({ durum: () => ({ uzak: kaptanUzak(), karada: sefer.bagli && karada(konum.x, konum.z), mesgul: o.hal !== 'hazir' && o.hal !== 'bekle' || !!o.dizi, konuskan: ayar.kaptan ?? 1 }) });
const kaptanDuyulur = (sinif) => kural.duyulur(sinif);
const esnaf = esnafKur({ bilgi: () => { const l = para.liste, iri = l.reduce((a, f) => Math.max(a, f.kg), 0); return { balik: l.length, iri, bayat: l.length > 0 && l.reduce((a, f) => a + f.s, 0) / l.length < 55, tl: para.tl, seviye: para.seviye, yem: para.yem(secim.yem), odul: gorev.hazir > 0, vakit: vakitAdi(), yagmur: hava.yagmur, ruzgar: ruzgar.g }; } });
const esnafDe = (s) => { if (s?.soz) bildir(`${s.ad}: ${s.soz}`, 5); else if (s) bildir(`${s.ad} başıyla selam verdi.`, 2.5); };
const yemIsaret = isaretKur(sahne);
// yemlemenin faydası ekranda: başına kaç balık toplandı, oltaya vuruş kaç kat arttı
let suYemT = 0, suYemL = [];
function suYemi() {
  if (zaman < suYemT && zaman > suYemT - 2) return suYemL;
  suYemT = zaman + 1; suYemL = yemleme.sudaki();
  const suda = o.hal === 'bekle', x = suda ? yem.x : konum.x, z = suda ? yem.z : konum.z, k = 1 + yemHizi() / 0.82 * (suda ? 1 : 0), n = balik.yemde(x, z);
  if (n || k > 1.15) suYemL.unshift(['balik', 'Yem başı', `${n ? n + ' balık' : 'koku yayılıyor'}${k > 1.15 ? ` · vuruş ${k.toFixed(1).replace('.', ',')} kat` : ''}`]);
  return suYemL;
}
yemleme = yemlemeKur({
  izin: { sor: (m) => kural.sor('ipucu:' + m), soylendi: (m) => kural.soylendi('ipucu:' + m) },
  yemlik: () => { const l = para.liste.filter((f) => yemAvuc(f) > 0).sort((a, b) => a.kg - b.kg), f = l[0]; return f ? { ad: tamAd(f), avuc: yemAvuc(f), adet: l.length, al: () => para.cikar(f.no) } : null; },
  sahne, dunya, balik, kir, suDok: (x, z) => gSu.dok(x, z, 1.4, 8), paylas: (y) => oda.olay(y), kutu: $('kova'), bildir, S, titret, konum, mera, bakisYonu, dipDerin,
  bosMu: () => bildirimSure <= 0, akisHizi: () => akintiGucu() * 0.35, dalga: (x, z) => dalgaY(x, z, zaman),
});
const D = olta.hat.durum;
const kalamaKg = () => kalamaAyari * 7 * makine().drag ** 1.8 / (gercek() ? gobekK() : 1); // makaranın misina vermeye başladığı çekiş
function askiNoktasi(p = olta.uc) { // kamış ucunun suya izdüşümü, teknenin dışında
  let { x, z } = p;
  const q = { x, z }; // uç güvertenin üstündeyse en yakın bordanın dışı
  cepheKisit(q, cepheSec(x, z), 0.35);
  return q;
}
// akıntı takımı yalnız tekneden dışarı ya da borda boyunca kaydırır, altına doğru değil
function disaKay(a, kx, kz) {
  const c = cepheSec(a.x, a.z);
  if (c === 'bas') kz = Math.min(0, kz);
  else if (c === 'kic') kz = Math.max(0, kz);
  else if (kx * a.x < 0) kx = 0;
  return [kx, kz];
}
// Olta fiziğine bu karede ne istendiğini söyler: makine, tel, akıntı, dip ve (varsa) misinanın ucunu tutan şey.
const pimYer = V(), AKIS = 0.35; // oyunun akıntı gücü 1 = 0,35 m/sn
const TAKIM_FIZ = { samandira: [0.012, 0.003, 0.3], spin: [0.001, 0.02, 0.12], atcek: [0.001, 0.035, 0.12] };
function fizikIste(g) {
  const [kursun, igneKg, kostekBoy] = TAKIM_FIZ[secim.takim] ?? [secim.kursun / 1000, 0.003, secim.takim === 'capari' || secim.takim.startsWith('yayli') ? 0.06 : cesit().kos ?? 0.3];
  const hal = o.hal, b = o.balik, f = olta.hat.f, guc = kamis().guc / 1.3;
  if ((hal === 'hazir' || hal === 'tuttun') && D.L > 9) olta.hat.sifirla(); // oyun sıfırlandı: takım yenilenir
  const kx = f ? D.x : yem.x, kz = f ? D.z : yem.z, d0 = dipDerin(kx, kz), akis = akintiGucu() * AKIS * (0.8 + ruzgar.g * 0.7);
  const z = {
    kursun, igneKg, kostek: kostekBoy, aski: ASKI_BOY, pim: null, ucta: false, hizli: false, acik: false, gergin: 45, enKisa: ASKI_BOY, topla: 0, verme: 0, ucYuk: 0,
    akis: disaKay({ x: kx, z: kz }, ...don(akis, 0, -balik.tekne.h)), ruzgar: [ruzgar.g * 1.5, 0],
    dip: { x: kx, z: kz, y: -d0, ex: d0 - dipDerin(kx + 1, kz), ez: d0 - dipDerin(kx, kz + 1) },
    ...(o.agUst && dunya.ciftlikUst(...dunyaya(balik.tekne, kx, kz)) ? { dip: agTaban(kx, kz) } : null), // kuş ağının üstünde sürünür
    dipTur: { kaya: 'tas', ot: 'ot' }[nokta(kx, kz)?.dip] ?? 'kum',
  };
  if (gercek() && !TAKIM_FIZ[secim.takim]) { z.kurCA = kurCA(); z.yemCA = yemCA(); }
  const pimle = (x, y, zz, ek) => Object.assign(z, { pim: pimYer.set(x, y, zz) }, ek);
  // Misinanın boyu tek yerde tutulur: sarmadıkça kısalmaz, bırakmadıkça uzamaz; fazlası aşağı sarkar, güverteye yığılır.
  if (hal === 'hazir') { z.gergin = Infinity; z.topla = o.elSar ?? 0; } // takım eldeyken yalnız kol boyu değiştirir
  else if (hal === 'tuttun') z.gergin = Infinity;
  else if (hal === 'suzul') z.acik = true;
  else if (hal === 'ucus') pimle(yem.x, yem.y, yem.z, { hizli: true, acik: true });
  else if (hal === 'bekle' || hal === 'vurdu') {
    z.ucYuk = ((o.ucTik ?? 0) * 9 + (hal === 'vurdu' ? vurusBukumu(b, o.t) * 9 : o.dalis * 8)) * guc + (hal === 'bekle' && fizikli() && D.y < 0 ? (o.topla ?? 0) * kursun * 6 : 0);
    if (fizikli()) {
      z.acik = o.acik; z.inis = o.acik && !o.dipte ? inisKat(g) : 1; if (!sade() && hal === 'bekle') z.gergin = Math.max(0.25, kalamaKg() * 9.81, (o.topla ?? 0) > 0 ? 12 + kursun * 40 : 0); /* sararken makara avuçla tutulur: gevşek kalamada da takım yukarı gelir */ if (hal === 'bekle' && klipste()) z.gergin = Infinity; /* klips ipi tutar, kalama dönmez */ if (hal === 'bekle') { z.topla = o.topla ?? 0; z.verme = o.verme ?? 0; } z.enUzun = Math.min(olta.uc.y + d0 + 8, ipM());
      if (o.takili) { o.takYer ??= [D.x, D.y, D.z]; pimle(...o.takYer, { acik: false, topla: (g.r2 ?? 0) * 0.5 }); } else o.takYer = null;
    } else if (secim.takim === 'samandira') { pimle(samandiraYer.x, samandiraYer.y, samandiraYer.z, { gergin: Infinity, boy: o.hatBoy, acik: o.acik }); z.ucYuk *= 0.4; }
    else pimle(yem.x, o.takili && o.takNe && o.takYer ? o.takYer[1] : -Math.max(0.02, o.derin), yem.z, { gergin: o.takili ? 6 + (g.r2 + sinirla(g.egim, 0, 60) / 60) * 10 : Infinity, boy: o.takili ? null : o.hatBoy, acik: o.acik && !o.takili, topla: o.takili ? (g.r2 ?? 0) * 0.5 : 0 });
  } else if (hal === 'cekim' && b) {
    const bos = (o.bos ?? 0) > 0.05, G = sinirla(o.gerilim, 0, 1.1);
    const gerN = (1.2 + 14 * Math.pow(G, 0.8) + (o.vurdu > 0 ? 4 : 0)) * guc * (o.yonCek ?? 1) * (1 + 0.7 * sinirla(-g.egim / 35, 0, 1));
    const yukK = Math.min(27 * guc, 0.3 + 3.4 * Math.pow(KG(b), 0.95) * (0.4 + 1.1 * G) * (o.yonCek ?? 1)); // hafif balıkta kamış az, ağır balıkta çok eğilir
    z.yuk = o.zip >= 0 ? 0 : sinirla(1 - (o.bos ?? 0) / 0.5, 0, 1) * yukK; // balığın kamışa bindirdiği yük: kilosu ve çekişi kadar
    if (gercek()) z.yuk *= 1 + 0.18 * o.dinc * Math.sin(b.faz * 0.5) * (o.faz === 'yorgun' ? 0.5 : 1); // kuyruk vuruşu kamışın ucuna işler
    pimle(b.x, b.y, b.z, { ucta: true, gergin: bos ? 0.12 : Math.min(Math.max(gerN, yukK), yukK * 1.3 + 0.5 + (o.vurdu > 0 ? 2.5 : 0)), boy: o.ipUz == null ? null : o.ipUz - kostekBoy, topla: bos ? 0 : 3 });
  } else if (hal === 'kaldir' && b) {
    const yuk = o.yol === 'kepce' ? 2 : o.iceride && g.egim < 8 ? 0.8 : Math.min(30 * guc, (yem.y > 0.05 ? b.kilo * 9.81 : b.kilo * 4) + 1.2);
    if (o.yol !== 'el' && o.yol !== 'kepce' && !o.iceride) z.yuk = yuk * 0.95; // havadaki balığın ağırlığı kamışa biner
    const boy = o.yol === 'el' ? o.ipBoy : o.ipUz, cek = Math.max(0, olta.uc.distanceTo(yem) - (boy ?? 99)); // uç fazla uzaklaşırsa ip uzamaz, kamış bükülür
    pimle(yem.x, yem.y, yem.z, { ucta: true, gergin: Math.min(60, yuk + cek * 90), boy: boy == null ? null : boy - kostekBoy, topla: boy == null ? 3 : 0 });
  } else if (hal === 'guverte' && b) pimle(yem.x, yem.y, yem.z, { ucta: true, gergin: 6, boy: o.boyG == null ? null : o.boyG - kostekBoy });
  return z;
}
// demirsiz tekne akıntı ve rüzgârla sürüklenir; sudaki takım yerinde kalır
// teknedekilerin ve tutulan balığın ağırlığı: hepsi bir bordaya toplanırsa tekne o yana hafif yatar
const yukT = [0, 0];
function tekneYuku() {
  yukT[0] = yukT[1] = 0;
  const kat = sefer.bagli ? 0.5 : 1, ekle = (x, z, kg, ust) => { if (Math.abs(x) < 3.3 && Math.abs(z) < 9.6) { yukT[0] += x * kg * kat * (ust ? 1.25 : 1); yukT[1] += z * kg * kat; } };
  if (dumen) ekle(0, DUMEN.goz, 78); else ekle(konum.x, konum.z, 78, konum.kat > 0);
  { const k = dunya.insanlar.kaptan.yer; if (k) ekle(k.x, k.z, 32); } // az sayılır ki oyuncunun ağırlığı duyulsun
  if (oda.acik) for (const k of oda.kisiler) { const d = k.id === oda.kimlik ? null : oda.durumu(k.id); if (d && Number.isFinite(d.x + d.z)) ekle(d.x, d.z, 78, d.ka > 0); }
  if (yukT[2] !== para.liste.length) { yukT[2] = para.liste.length; yukT[3] = Math.min(300, para.liste.reduce((a, f) => a + (f.kg || 0), 0)); }
  const kt = kutumBen(); ekle(kt.x * 0.08, kt.z, yukT[3] || 0);
  return yukT;
}
function surukle(dt) {
  if (zincir.tutuyor || dumen || !oda.yonetir || sefer.bagli || sefer.suruyor) return;
  if (!gemiHiz) tekneOynat((akintiGucu() * 0.22 + ruzgar.g * 0.06) * dt, 0, 0);
}
let gemiHiz = 0, donHizi = 0;
// tekne dünyada yer/yön değiştirir; engele ya da mera sınırına giriyorsa false
function tekneOynat(dX, dZ, dh, zorla) {
  const t = balik.tekne, yeni = { x: t.x + dX, z: t.z + dZ, h: t.h + dh };
  if (!zorla) {
    const pay = dunya.carpma(yeni), sahaDisi = (p) => (sefer?.yol ? Math.hypot(p.x, p.z) - 885 : yolDisi(secim.mera, p.x, p.z, true)), dis = sahaDisi(yeni);
    if ((pay > 0 && pay > dunya.carpma(t)) || (dis > 0 && dis > sahaDisi(t))) return false;
  }
  const f = balik.kaydir(dX, dZ, dh); dunya.kaydir(t); olta.hat.kaydir(f);
  if (o.hal === 'bekle' || o.hal === 'vurdu') [yem.x, yem.z] = f(yem.x, yem.z);
  return true;
}

let bekL = null, bekAk = 0, sarMesafe = 0, bosMesafe = 0, izSayac = 0, sesSar = 0, sesKos = 0;
const huy = () => bicim(secim.makine); let gicirYol = 0;
const makinem = S.makineSesi(false), makineYon = new THREE.Vector3();
function makineSes() { // ses makinenin durduğu yerden gelir
  const y = makineYon.copy(olta.makineYer).sub(kamera.position), m = y.length(); y.applyQuaternion(kamera.quaternion.clone().invert());
  makinem.ver({ dis: huy().dis, ton: huy().ton, sar: sesSar, kos: sesKos > 0.08 ? sesKos : 0, guc: o.gerilim ?? 0, m, pan: y.x / Math.max(0.6, m) * 0.5 });
  sesSar = sesKos = 0;
}
function sar(hiz, dt) {
  if ((sarilanM += hiz * dt) > 1) { yiprat('makine', 0.004 * sarilanM, EK.bakimDus(sarilanM, kaliteSi('makine'))); sarilanM = 0; }
  { const h = para.parca('makine', secim.makine); // kuru makine arada tutar: kol takılır, sonra bırakır
    if (hiz > 0.3 && zaman > tutukBit + 1 && Math.random() < EK.tutukluk(h.b, h.d) * dt) { tutukBit = zaman + rastgele(0.25, 0.8); S.tutuk(); titret([1, 0.2, 0.05], [0, 0.9, 0.05, 0.09]); if (zaman - tutukSoz > 60) { tutukSoz = zaman; bildir('Makine tutukluk yaptı: yağı bitmiş. İskelede yıkat, yağlat.', 3.5); } } }
  olta.sar(hiz * dt);
  sarMesafe += hiz * dt;
  sesSar = Math.max(sesSar, hiz, 0.35);
  if (sarMesafe > 0.13 / huy().dis) { sarMesafe = 0; titret([0, 0.22 * huy().puruz, 0.025]); }
  if (secim.makine === 'eski' && (gicirYol += hiz * dt) > turCmSimdi() / 100) { gicirYol = 0; S.kolGicir(); }
}
function bosalt(hiz, dt, telAcik, dondu) { // tel açıkken makara dönmez, misina sessizce akar
  if (!dondu) olta.bosalt(hiz * dt);
  bosMesafe += hiz * dt;
  if (!telAcik) { sesKos = Math.max(sesKos, hiz); kalamaAn = zaman; }
  if (bosMesafe > 0.07 / (telAcik ? 1 : huy().dis)) { bosMesafe = 0; if (telAcik) S.akis(); titret([0.2, 0.65, 0.03]); }
}
let suzMesafe = 0;
function suzul(hiz, dt) { // serbest iniş: makaradan akan misina
  olta.bosalt(hiz * dt);
  if ((suzMesafe += hiz * dt) > 0.6) { // misina halkalardan akarken elde belli belirsiz bir hışırtı: ağır kurşun biraz daha belirgin
    suzMesafe = rastgele(-0.12, 0.12); S.akis(); const s = (0.018 + 0.05 * Math.min(1, secim.kursun / 300)) * (dipli() ? 1 : 0.5) * rastgele(0.75, 1.1);
    titret([0, s, 0.05], [0, s * 0.6, 0.05, 0.09]);
  }
}

function at(guc) {
  let m = Math.min(ipM() * 0.85, 1e3, (7 + guc * 30) * kamis().atis * kamisUyumu() * (0.85 + 0.15 * makine().boy) * huy().savur * (dipli() ? 0.85 + secim.kursun / 500 : 1));
  if (klipsM()) { // klipsli ip kamış ucundan en çok o kadar uzağa gider
    const u = bakisYonu(), p = olta.uc, r = klipsM() * 0.985 - 0.35, ic = u.x * p.x + u.z * p.z, kok = r * r - p.y * p.y - (p.x * p.x + p.z * p.z - ic * ic), en = kok > 0 ? ic + Math.sqrt(kok) : 0;
    if (en < m) { m = en; if (tekneIci(u.x * m, u.z * m) || m < 1) return bildir(`Misina ${metreYaz(klipsM())} boyunda klipsli, atışa yetmez. Teli açarken basılı tut, klipsten çıksın.`, 4); }
  }
  if (guc > 0.85 && !sahte() && yemli && yemDayan() < 1 && Math.random() < 0.35) yemEksil(0.12, 0.2); // sert savrulan yumuşak yem parçalanır
  if (sefer.bagli) { const u = bakisYonu(); while (m > 4 && rihtim(u.x * m, u.z * m)) m -= 2; if (rihtim(u.x * m, u.z * m)) { o.dolum = 0; o.tepe = 0; return bildir('Orası rıhtım. Açık suya dön.', 2.5); } }
  gec('ucus', { agUst: false, takNe: '', takMuaf: 0, bas: yem.clone(), son: bakisYonu().multiplyScalar(m), sure: 0.7 + guc * 0.8, tepe: 0, dolum: 0, dipT: null });
  titret([0.3, 0.9, 0.12], [0.1, 0.35, 0.5, 0.12]); S.savurma(guc, sinirla(1.9 / kamis().boy, 0.7, 1.25) * (kamis().dipMm < 9 ? 1.25 : 1));
}

function birak() {
  const b = o.balik; isirik = null;
  if (b) {
    if (o.yak?.hal !== 'gel') balik.birak(b, yem.x, yem.z); else balik.birak(b);
    if (b.y > -0.3) b.y = -0.3;
    if (tekneIci(b.x, b.z)) cepheKisit(b, cepheSec(b.x, b.z), 0.4);
    if (b.model) { igneSok(b.model); b.model.visible = false; b.model.rotation.order = 'XYZ'; b.model.rotation.set(0, 0, 0); }
  }
  o.balik = null; o.yak = null;
}
// yemlemenin vuruşa katkısı: koku balığı toplar, iğne atılan yemin içindeyse kapışan balık onu da kapar
const yemHizi = () => balik.bereket(yem.x, yem.z) * 0.8 + balik.yemBasi(yem.x, yem.z, yemDerinligi()) * 0.9;
const yemDerinligi = () => (secim.takim === 'samandira' ? Math.min(secim.derinlik, dipDerin(yem.x, yem.z) - 0.2) : o.derin ?? 0.5);
// Bir basış bir diş (%1); basılı tutunca hızlanarak döner. Adım ayarlardan 5 ya da 10 yapılabilir.
let kalTut = 0, kalSay = 0, kalSes = 0;
function kalamaDegis(y) {
  if (sade()) return bildir('Kolay oyunda kalamayı oyun ayarlar.', 1.4);
  const adim = ayar.kalAdim ?? 1, once = Math.round(kalamaAyari * 100);
  const yeni = sinirla(adim > 1 ? (y > 0 ? Math.floor(once / adim) + 1 : Math.ceil(once / adim) - 1) * adim : once + y, 0, 100);
  kalamaAyari = yeni / 100;
  if (yeni !== once && zaman - kalSes > 0.055) { kalSes = zaman; S.disli(kalamaAyari); titret([0.05, 0.25, 0.02]); }
  bildir(`Kalama %${yeni} · ${kalamaKg().toFixed(1).replace('.', ',')} kg · ${yeni >= 88 ? 'çok sıkı: iri balık koparır' : yeni >= 65 ? 'sıkı' : yeni >= 40 ? 'orta' : yeni >= 5 ? 'gevşek: balık misina alır' : 'boşta: kurşun bile misina çeker'}`, 1.4);
}
function kalamaBasili(dt, yon) {
  if (!yon) { kalTut = kalSay = 0; return; }
  if ((kalTut += dt) < 0.4) return;
  kalSay += dt * (kalTut > 1.4 ? 30 : 12) / (ayar.kalAdim ?? 1);
  while (kalSay >= 1) { kalSay--; kalamaDegis(yon); }
}
function yeniBekleme(ek = {}) { const dipTakimi = dipli(); gec('bekle', { P: null, ilgi: 0, sabir: rastgele(3, 7), balik: null, hatBoy: null, dalis: 0, gerilim: 0, derin: secim.takim === 'samandira' ? 0.5 : 0.1, bos: 0, sicratma: 0, uyarildi: false, dizi: null, egimOnce: null, birakBekle: dikeyAt(), harami: null, haramiTik: 0, acik: dipTakimi, L: null, yandan: false, ip: 0.1, bosluk: dipTakimi ? 0.01 : 0.03, dipte: false, takili: false, asil: 0, tik: 0, suruk: 0, dipSes: 0, egimOnce: null, ...ek }); }
let kacMesaj = '';
// en zayıf halka kopar: köstek zayıfsa yalnız iğne gider; ip kopsa takım, kurşun ve üstündeki metreler de gider
const zayifHalka = () => (kostek().kg <= misina().kg * (ipMi() ? 1 : 1.1) ? 'kostek' : 'ip');
function kopusKaybi(halka) {
  if (deneme?.takimsiz) return '';
  if (halka !== 'ip') return sahte() ? ' Köstekten koptu, ip sağlam.' : ` Köstekten koptu: ${saglam() > 1 ? `bir pala gitti, ${saglam() - 1} iğnen duruyor` : 'iğne gitti'}, ip sağlam.`;
  const disarda = Math.max(2, D.L || 2), giden = Math.min(ipM() - 1, Math.max(1, Math.round(disarda * rastgele(0.08, 0.6)))), sarili = ipM(), kalan = para.ipKes(secim.misina, para.ipM(secim.misina) - sarili + giden);
  return ` İp ${giden} m yukarıdan koptu: takım${kursunlu() ? `, ${secim.kursun} g kurşun` : ''} gitti.${kursunlu() ? kursunGitti() : ''} Makarada ${kalan} m kaldı${kalan < 60 ? ', yeni ip sardır' : ''}.`;
}
function kursunGitti() { // kurşun çantadan düşer; o ağırlık bittiyse en yakını takılır
  const g = secim.kursun; para.stokKullan('kursun', g); if (para.stok('kursun', g)) return '';
  const b = KURSUNLAR.filter((k) => para.stok('kursun', k) > 0).sort((x, y) => Math.abs(x - g) - Math.abs(y - g))[0];
  if (b) secim.kursun = b; else para.stokYaz('kursun', g, 2); secimSakla();
  return b ? ` ${g} g kurşunun bitti, ${b} g taktın.` : ' Kurşunun bitti, kaptan 2 tane verdi.';
}
// takımda başka balık varken asıl balık iğneyi attı: dövüş kalanla sürer
function siradaki(mesaj, halka) {
  const eski = o.balik, b = katar.sirada(), havada = o.hal === 'kaldir', boy = o.ipUz, y = o.yol === 'el' ? o.ipBoy : null;
  { const pi = sahte() ? 0 : isirilan(); yemYuttu(eski); if (halka === 'igne') palaGitti(1, pi); } balik.korkut(eski, 20); birak();
  o.balik = b; b.mesgul = true; if (b.model) b.model.rotation.set(0, 0, 0); b.x = yem.x; b.z = yem.z; b.y = Math.min(b.y, -0.2);
  if (havada) gec('cekim', { dik: 0.3, secT: 0, cikT: 0, kepce: false });
  Object.assign(o, { p: null, kepceT: null, yardim: null, gevsek: 0, asiri: 0, ipUz: y ?? boy, dinc: sinirla((o.dinc ?? 0.5) + 0.25, 0.4, 1), yer: 'kose' }); fazSec('kos'); b.kac = 0;
  bildir(`${mesaj.split(/[.!]/)[0]}. Ama takımda ${['bir', 'iki', 'üç', 'dört', 'beş'][katar.n] ?? katar.n + 1} balık daha var, sarmayı bırakma!`, 4);
}
function kacti(mesaj, halka) {
  if (['cekim', 'kaldir'].includes(o.hal) && katar.n && !/kop|kes[ti]|dolan|bitti/i.test(mesaj)) return siradaki(mesaj, halka);
  if (o.hal === 'cekim') hatirla.kacan(o.balik, secim.mera);
  kacMesaj = mesaj; const kopus = /kop|kes[ti]|dolan|bitti/i.test(mesaj), hl = kopus ? halka ?? zayifHalka() : halka, hepsi = kopus && hl === 'ip', pi = sahte() ? 0 : isirilan();
  if (kopus) mesaj += kopusKaybi(hl); else if (hl === 'igne' && saglam() > 1) mesaj += ` ${saglam() - 1} iğnen duruyor.`; if (sahte() && /kop|kes|dolan|bitti/i.test(mesaj) && para.yemKullan(secim.yem)) mesaj += ` ${yemAdi()} denizde kaldı.`; yemYuttu(o.balik, hepsi || (kopus && saglam() < 2)); if (hepsi) palaGitti(saglam()); else if (kopus || hl === 'igne') palaGitti(1, pi); if (o.balik) balik.korkut(o.balik, rastgele(120, 240));
  const koptu = /kop|kes[ti]|dolan|bitti/i.test(kacMesaj), denizde = o.hal === 'cekim' && !koptu, b = o.balik, d = Math.max(0.3, o.dik ?? 0.3), ipKalan = o.ipUz;
  birak();
  if (denizde && b) { yem.set(b.x, 0, b.z); yeniBekleme({ derin: d, ip: d, acik: false, yandan: dipli(), gerilim: 0, hatBoy: dipli() || ipKalan == null ? null : ipKalan }); } // iğne boş kaldı ama misina hâlâ dışarıda: sarmak oyuncunun işi
  else { if (koptu) olta.hat.sifirla(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false, donSon: o.hal === 'kaldir' ? bakis.yaw : null }); }
  bildir(mesaj, mesaj.length > 90 ? 7 : 4.5); }

// balığın yeme ilgisi: tür iştahı × derinlik uyumu × takımdan çekinmemesi
// karnı boş balık hemen atlar (1,6), yarı tok olan nazlanır, doymuş olan neredeyse hiç bakmaz
const aclik = (b) => 1.6 * (1 - sinirla(b.tok ?? 0.3, 0, 1)) ** 1.35, cokAc = (b) => (b.tok ?? 0.3) < 0.13;
const CANLI = ['yengec', 'kurt', 'mamun', 'cimcim', 'sulunez']; // kıpırdayan yem çeker
// yıpranan yem: iri balık parçaya bakmaz, ufak balık yine de gelir. Üçlü takımda boş iğne ayrıca eksiltir
function yemEtki(kilo) {
  const n = doluIgne(); if (!n) return 0.4;
  const k = ig.reduce((t, x) => t + x, 0) / n;
  return (0.5 + 0.5 * n / ig.length) * (kilo < 0.15 ? 0.75 + 0.25 * k : k >= 0.5 ? 0.55 + 0.45 * k : 0.775 * (k / 0.5) ** 1.2);
}
function istah(b) {
  // seçici balık ancak toparlanmış merada yer; karnı doyan ya da ürken sürü yeme bakmaz
  const ob = b.obek, puan = balik.yakinYer(b.x, b.z)?.p.puan ?? 0;
  const toplandi = !ob || ob.asama < 3 ? 1 : nokta(b.x, b.z)?.ciftlik ? 0.85 : ob.asama === 3 ? sinirla((puan - 1.3) / 1.2, 0.45, 1) : sinirla((puan - 2.2) / 1, 0.15, 1);
  const hevesli = ob ? toplandi * aclik(b) * (ob.kork > 0 ? 0.08 : 1) : 1;
  // yamaçta dip balığı yemi kendi dibinden bilir: derinlik farkı yerine dipten yükseklik farkı da sayılır
  const yd = yemDerinligi(), fark = Math.abs(-b.y - yd), dipten = Math.abs((dipDerin(b.x, b.z) + b.y) - (dipDerin(yem.x, yem.z) - yd));
  const uyum = Math.exp(-((Math.min(fark, dipten + fark * 0.3) / Math.max(2.8, b.atilgan || 0, dipDerin(yem.x, yem.z) * 0.11)) ** 2)); // balık katından uzak yeme gelmez
  const agirKursun = kursunlu() && secim.takim !== 'surgulu' && kursunOrani(dipDerin(yem.x, yem.z)) > 2.5 ? 1 - 0.3 * b.urkek : 1; // ağır kurşunu sezen kuşkulanır
  return hevesli * mevsimEtki(b.id) * (b.yem[igneK()] ?? 0) * (0.01 + uyum) * (1 - kostek().urkme * b.urkek) * (sahte() ? 1 : 1 - cengel().urk * b.urkek) * cesitIstah(cesit(), b.urkek, akintiGucu()) * agirKursun * boyEtki(b) * (sahte() ? 1 : yemEtki(b.kilo) * tazeEtki(igneTaze()) * (igne && CANLI.includes(igne.k) && igne.s > 85 ? 1.1 : 1)) * (1 + balik.cekiyor(yem.x, yem.z, b.id));
}
// tür bu yeme bu derinlikte ne kadar bakar (0-1)
function yemCeker(id) { const t = TURLER[id]; if (t.kat && dipli()) return (t.yem[igneK()] ?? 0) * Math.exp(-((Math.max(0, Math.abs((t.kat[0] + t.kat[1]) / 2 - (dipDerin(yem.x, yem.z) - yemDerinligi())) - t.kat[1] / 3) / (2 + t.atilgan)) ** 2)); const oran = dipli() ? 1 : yemDerinligi() / dipDerin(yem.x, yem.z); return (TURLER[id].yem[igneK()] ?? 0) * Math.exp(-(((TURLER[id].derin - oran) / 0.25) ** 2)); }
// Yem inerken orta sudaki sürüden (kopez, kolyoz, istavrit, izmarit) biri önünü kesebilir. Hafif kurşun ağır iner, çok kapılır; ağır kurşun sürüyü delip geçer
function inerkenKap(dt) {
  if ((o.kapT = (o.kapT ?? 0.6) - dt) > 0) return;
  o.kapT = 0.35; const yd = yemDerinligi(); if (!o.kapan || yd < 1) o.kapan = new Set(); const bakan = o.kapan, r = kursunOrani(dipDerin(yem.x, yem.z));
  const b = balik.liste.find((f) => f.atilgan && f.obek && !bakan.has(f.obek) && !f.mesgul && !f.kac && -f.y > yd + 0.4 && -f.y < yd + 2.8 && Math.hypot(f.x - yem.x, f.z - yem.z) < 3.5);
  if (!b) return;
  bakan.add(b.obek); // her sürü bir inişte bir kez dener
  if (Math.random() > Math.min(0.6, istah(b) * 0.7 * sinirla(1.6 - 0.6 * r, 0.35, 1.3))) return;
  balik.tut(b); o.balik = b; o.dizi = null; o.yak = { hal: 'kap', t: 0, bak: 0.3, yon: 1 };
}
// üst üste aynı tür gelince sıra yavaşça öbürlerine kayar; kolyoz, istavrit, palamut gibi sürüyle vuranda bu kural yok
const sonVuran = [], SURUCU = ['kolyoz', 'istavrit', 'palamut', 'lufer', 'tombik'];
const bikma = (id) => (SURUCU.includes(id) ? 1 : 1 / (1 + 0.3 * sonVuran.reduce((t, x) => t + (x === id), 0)));
let ortaSn = 60;
const turSay = (m) => Math.round(m / (turCmSimdi() / 100)); // bu kadar misina kolun kaç turu eder
const turSoz = (d) => { const u = Math.max(0, dipDerin(yem.x, yem.z) - d), n = turSay(u); return `Bulucuda ${d} metrede sürü var. Dipten ${n} tur (${metreYaz(Math.round(u * 10) / 10)}) sar.`; };
function balikGelsin(dt, cek) {
  if (o.dipte && !o.balik && dipli() && (ortaSn -= dt) < 0) { const d = Math.round(ortaBalik()); ortaSn = d ? 420 : 4; if (d) bildir(gercek() ? turSoz(d) : `Bulucuda ${d} metrede sürü var, dipte değil. Kurşunu o kata kaldır.`, 5); }
  if (o.balik || !yemHazir() || dolas.kim) return; // dolaşmış oltaya balık gelmez
  const kaynama = balik.kaynamaya(yem.x, yem.z);
  let hiz = (0.82 + yemHizi() + kaynama * 1.6) * (kira.t.bereket > 1 && vakitAdi() === 'gece' ? kira.t.bereket : 1); // yemsiz yerde balık yeme geç rastlar
  if (secim.takim === 'spin') hiz = cek > 0.2 && cek < 0.85 ? 0.8 + kaynama * 3 : cek ? 0.3 : 0; // sahte yem: sabit sarınca saldırır
  if (secim.takim === 'atcek') hiz = o.sicratma > 0 ? 1.4 + kaynama * 3 : 0.15; // at-çek: zıplatıp düşürürken vurur
  if (secim.takim === 'capari') hiz = o.sicratma > 0 ? 1.8 + kaynama * 3 : 0.2; // çapari: kaldırıp indirdikçe vurur
  if (secim.takim === 'uclu') hiz *= 1.35;
  if (secim.takim === 'yayli') hiz = hiz * 1.35 + (hamur.dolu ? 0.2 : 0); // yaydaki hamur dipte koku yapar, boş yay çağırmaz
  if (secim.takim === 'yaylitek' && hamur.dolu) hiz += 0.14;
  hiz *= cesit().hiz ?? 1;
  if (!sahte()) hiz *= oynat.kat; // yemi arada kıpırdatmak çeker, sürekli oynatmak kaçırır
  if (kursunlu() && o.acik && !o.dipte) return inerkenKap(dt); // düşen yeme dipteki balık bakmaz; orta sudaki sürü önünü kesebilir
  if (gercek()) { avsiz += dt; hiz *= TUR.TEMPO * (1 + 1.2 * TUR.sansEk(avsiz / 60)); }
  o.ilgi += dt * hiz * sevKat('vurus') * saatEtki() * (1 + (0.15 + giysiEtki().yagmur) * hava.yagmur) * (vakitAdi() === 'gece' ? 1 : 1 + giysiEtki().gunduz); // gün ağarırken ve akşamüstü daha canlı
  if (o.ilgi < o.sabir) return;
  const adaylar = balik.liste.filter((b) => !b.mesgul && !b.kac && Math.hypot(b.x - yem.x, b.z - yem.z) < 18 && istah(b) > 0.06);
  if (!adaylar.length) {
    o.ilgi = o.sabir * 0.5;
    if (!o.dipte && dipli()) return;
    balik.cagir(yem.x, yem.z, yemCeker);
    if (++o.bos >= 10) bildir('Bu derinlikte bu yeme bakan yok. Yemle de toplansın, ya da yemi, derinliği, yeri değiştir.', 5);
    return;
  }
  const kalabalik = new Map(); for (const x of adaylar) kalabalik.set(x.obek, (kalabalik.get(x.obek) ?? 0) + 1); // otuzluk sürü ağır basar ama yanındaki üç sargozu hepten gizlemez
  const b = agirlikliSec(adaylar, (x) => istah(x) * bikma(x.id) / kalabalik.get(x.obek) ** 0.65 / (1 + Math.hypot(x.x - yem.x, x.z - yem.z) * 0.3));
  if (Math.random() > 0.5 * (1 - (b.tok ?? 0.3)) + istah(b) * 1.6) { o.ilgi = o.sabir * 0.4; return; } // yemi görür ama yüz vermez
  if (o.bos >= 2) bildir('', 0);
  o.bos = 0; sonVuran.push(b.id); if (sonVuran.length > 4) sonVuran.shift();
  balik.tut(b);
  o.balik = b;
  o.dizi = null; o.yak = null;
}
// balık yeme yanaşır, çevresinde bir tur atıp bakar; içine sinmezse çeker gider. Yemi ağzına almaya hazırsa true
// yemi ağzına alırken son yarım metreyi süzülerek gelir; vuruşta birden yemin yerine sıçramaz
function agzaGel(b, dt, hiz) {
  const k = Math.min(1, dt * hiz);
  b.x += (yem.x - b.x) * k; b.z += (yem.z - b.z) * k; b.y += (-sinirla(yemDerinligi(), 0.1, dipDerin(yem.x, yem.z)) - b.y) * k;
}
function yanas(b, hizli, dt) {
  const y = (o.yak ??= { hal: 'gel', t: 0, bak: cokAc(b) ? rastgele(0.1, 0.5) : rastgele(1, 3) * (0.7 + (b.tok ?? 0.3)) * (OYALAN[b.id] ?? 1), yon: Math.random() < 0.5 ? 1 : -1 }), L = b.olcek;
  const H = huyBul(b), dip = dipDerin(yem.x, yem.z), hd = sinirla(yemDerinligi(), 0.4, dip - 0.1), dy = Math.abs(-b.y - hd), d = Math.hypot(b.x - yem.x, b.z - yem.z);
  y.t += dt;
  balik.derinGit(b, -hd, dt, y.hal === 'kap' ? 3 : hizli ? 0.8 : 0.28);
  const vazgec = () => { balik.birak(b); o.balik = null; o.yak = null; o.ilgi = 0; o.dizi = null; };
  const kacar = () => Math.random() < (b.kilo < 0.15 ? 0.05 + oynat.fazla * 0.3 : oynat.fazla * 0.45 + (oynat.cazip ? 0.55 : 1) * sinirla(0.1 + 0.3 * b.urkek + 0.25 * kostek().urkme * b.urkek + 0.4 * ((b.tok ?? 0.3) - 0.2) - 0.12 * balik.bereket(yem.x, yem.z), 0.05, 0.36));
  if (!o.dizi && y.t > 60) return vazgec(), false;
  if (o.acik && !o.dipte && kursunlu() && -b.y < hd - 5) return vazgec(), false; // yem geçip gitti
  if (y.hal === 'kap') {
    if (!o.acik || o.dipte) { y.hal = 'gel'; y.t = 0; return false; }
    balik.yuzdur(b, yem.x, yem.z, sinirla(8 * L + d * 0.5, 1.8, 3.6), dt);
    if (d > 1.1 || dy > 1.1) return false;
    agzaGel(b, dt, 7); if (!o.dizi) { o.dizi = []; o.sira = 0.12; sonVuran.push(b.id); if (sonVuran.length > 4) sonVuran.shift(); bildir('Yem inerken kaptı! Kaldır.', 1.8); }
    return true;
  }
  if (hizli) {
    if (d <= 1.2 && dy <= 0.8) { agzaGel(b, dt, 5); return true; }
    balik.yuzdur(b, yem.x, yem.z, sinirla(4.5 * L + d * 0.2, 0.9, 3.6), dt); return false;
  }
  if (y.hal === 'gel') {
    balik.yuzdur(b, yem.x, yem.z, (d > 3 ? Math.max(0.55, 2.4 * L) : Math.max(0.22, 1.3 * L)) * (cokAc(b) ? 1.35 : 1) * H.gel, dt);
    if (d < 1 && dy < 0.8) { y.hal = b.vurus === 'kapma' || b.vurus === 'saldiri' ? 'al' : 'bak'; y.t = 0; if (y.hal === 'bak' && Math.random() < H.dal) { if (kacar()) return vazgec(), false; y.hal = 'al'; y.dogru = true; } } // kimi dolanmadan atılır
    return false;
  }
  if (y.hal === 'bak') {
    const a = Math.atan2(b.z - yem.z, b.x - yem.x) + y.yon * 0.7, r = 0.35 + L * 0.8;
    balik.yuzdur(b, yem.x + Math.cos(a) * r, yem.z + Math.sin(a) * r, Math.max(0.12, 0.6 * L), dt);
    if (y.t > y.bak * (oynat.cazip ? 1.25 : 1)) {
      if (oynat.kimildi && y.t < y.bak * 2) return false; // oynayan yeme bakar ama ağzına almaz; durulunca atlar
      if (kacar()) return vazgec(), false;
      y.hal = 'al'; y.t = 0;
    }
    return false;
  }
  if (d > 0.45 || dy > 0.6) { balik.yuzdur(b, yem.x, yem.z, Math.max(0.2, 1.1 * L) * (y.dogru ? 1.6 : 1), dt); return false; }
  b.hiz *= Math.max(0, 1 - dt * 3); agzaGel(b, dt, 2.5);
  return true;
}

// ---------- vuruş biçimleri ----------
// [tür, güç, önceki bekleme]; tik: çok ince tıkırtı, tak: belirgin vuruş, emme: yumuşak çekiş
// ağır çekişte uç: iri balıkta yavaşça döner ve orada kalır, ufakta yalnız pır pır eder
function vurusBukumu(b, t) {
  const k = sinirla(b?.kilo ?? 0.5, 0.05, 1.5);
  return egri(o.sonB, t, k);
}
// takımın tıkırtıyı ele iletme gücü
const hassasiyet = () => kamis().hassas * kamisUyumu() * misina().hassas * makine().hassas * kursunHissi(dipDerin(yem.x, yem.z))
  * (secim.takim === 'samandira' ? 0.85 : dikeyAt() ? 1.1 : 1);
function olay([tur, guc]) {
  const h = guc * hassasiyet() * (1 - Math.min(0.6, o.bosluk * 3)), hissedilir = h >= 0.22; // boş misinada, ağır kurşunda tıkırtı ele gelmez
  if (hissedilir) { o.tik = tur === 'tik' ? 0.07 : 0.14; o.tikGuc = Math.min(1, h); }
  const iri = sinirla(0.3 + (o.balik?.kilo ?? 0.5), 0.4, 1.15); // ufak balık ucu yalnız titretir
  o.dalis = (secim.takim === 'samandira' || hissedilir ? guc * 0.6 : guc * 0.15) * iri; // şamandıra her kıpırtıyı gösterir
  if (secim.takim === 'samandira') su(0.04);
  if (!hissedilir) return;
  if (tur === 'tik' && o.balik && !o.balik.haberli) { o.balik.haberli = true; bildir(huyBul(o.balik).soz ?? 'Uçta ufak tıkırtı… bekle, ağır çekiş gelince tasmala.', 2.5); }
  if (tur !== 'tik' && o.balik && !o.balik.haberli && huyBul(o.balik).soz) { o.balik.haberli = true; bildir(huyBul(o.balik).soz, 2.5); }
  if (tur === 'tak') o.takAn = zaman;
  const s = Math.min(1, h); // ele gelen kuvvet takıma göre değişir
  if (tur === 'emme') titret([0.3 * s, 0.1, 0.35]);
  else titret([tur === 'tak' ? s : 0, 0.1 + s * 0.6, tur === 'tak' ? 0.07 : 0.03]);
  S.tik();
}
const PENCERE = { cupra: 1, emme: 1.4, sargoz: 0.9, karagoz: 0.85, kucuk: 0.75, ince: 1.1, agir: 1, kapma: 1.2, saldiri: 1.2 };
const kendiTakilir = (b) => b.vurus === 'kapma' || b.vurus === 'saldiri' || secim.takim === 'spin' || secim.takim === 'capari';
const igneSigmaz = (b) => gercek() ? !sahte() && Math.random() > TUR.igneGirer(TUR.igneOran(b.id, b.uzunluk, cengel())) + 0.35 * TUR.sansEk(avsiz / 60) : !sahte() && b.kilo < cengel().az && Math.random() < sinirla(1.15 - b.kilo / cengel().az, 0.3, 0.92);
let sigmazAn = -99;
// yoklaya yoklaya yemi bitirdi: balığın işi kalmaz, gider. İğnenin çıplak kaldığı ancak çekince görülür
function yemBitti(b) { balik.birak(b); o.balik = null; o.yak = null; o.ilgi = 0; o.dizi = null; isirik = null; if (zaman - sigmazAn > 25) { sigmazAn = zaman; bildir('Tırtıklama kesildi. Yem bitmiş olabilir, çekip bak.', 3.5); } }
function sonVurus() {
  if (igneSigmaz(o.balik)) { // yalnız yemi çekiştirir, gider
    const b = o.balik; o.tik = 0.05; o.tikGuc = 0.12; titret([0, 0.2, 0.03]); S.tik(); yemEksil(gercek() ? rastgele(0.12, 0.28) : rastgele(0.2, 0.4)); balik.birak(b); o.balik = null; o.yak = null; o.ilgi = 0; o.dizi = null; isirik = null;
    if (zaman - sigmazAn > 25) { sigmazAn = zaman; bildir(gercek() ? 'Ufak balık yemi tırtıklıyor, iğne ağzına sığmıyor. Küçük iğne tak ya da irisini bekle.' : 'Ufak balık yemi tırtıklıyor, iğne ağzına sığmıyor.', 3); }
    return;
  }
  gec('vurdu');
  o.sonB = sonSec(huyBul(o.balik));
  if (secim.takim === 'samandira') su(0.6);
  const g = sinirla(0.6 + o.balik.kilo * 0.5, 0.62, 1); S.uyari(); titret(...VURUS_TIT[o.sonB].map(([a, c, s, d]) => [a * g, c * g, s, d]));
  if (SON_SOZ[o.sonB]) bildir(SON_SOZ[o.sonB], 1.8);
}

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
const zorlukAc = () => { const z = zorlukTablo(), e = yemek.etki(); return e ? { ...z, guc: z.guc * e.guc, pencere: z.pencere * e.pencere, dinc: z.dinc * e.dinc } : z; }, zorluk = () => enerji.etki(zorlukAc()); // açlık ve fazla tokluk eli ağırlaştırır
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
  if (o.yardim && !oda.durumu(o.yardim)) o.yardim = null; // arkadaş ayrıldıysa kepçe bende
  if (!o.yardim && ustte()) { o.kepceT = null; return; }
  bakHedef = -sinirla(Math.atan2(1.95 + guverteY() - GUVERTE, Math.hypot(yem.x - konum.x, yem.z - konum.z)) + 0.05, 0.4, ustte() ? 1.15 : 0.85); // göz kepçeyle balıkta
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
  b.mesgul = 'elde'; bakHedef = yol === 'el' ? -0.35 : -0.72; S.savurma(0.6); su(0.8); titret([0.7, 0.5, 0.2]);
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
  bakHedef = sinirla(Math.atan2(p.y - GOZ, Math.max(1, Math.hypot(dx, dz))), -0.6, 0.2);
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
    kepceYer.set(b.x, b.y - 0.06, b.z); bakHedef = sinirla(Math.atan2(b.y - 1.8 - guverteY() + GUVERTE, Math.max(0.8, Math.hypot(b.x - konum.x, b.z - konum.z))), -0.85, -0.1); }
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
  const b = o.balik; avsiz = 0; o.disariT = zaman - (o.hava ?? 0);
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
  if (b.baba) baba.tutuldu(secim.mera, b);
  yarisma.balik(b.id, kilolar); gorev.olay('balik', { t: b.id, kg: b.kilo, n: kilolar.length, gece: vakitAdi() === 'gece' });
  { const cayli = gorev.cay > 0; if (cayli) gorev.cay--; const s = para.ogren(y.puan * (cayli ? 1.2 : 1) * (mangal.tokYe() ? 1.25 : 1)); if (s) setTimeout(() => { S.para(); bildir(`Seviye ${s}: ${unvan(s)}! Kaptan ${tl(odul(s))} harçlık verdi. Mağazada yeni ürünler olabilir.`, 6); kaptanDe2('seviye', 5, { ara: 1, gec: 2 }); }, 3500); }
  hatirla.tutulan(b, igneK(), y.ilkKez || y.turRekor);
  if (y.ilkKez || y.turRekor) gunlukYaz(b.id, { kg: b.kilo, cm: b.uzunluk, s: oyunSaati(), h: hava.sis > 0.4 ? 'sisli' : hava.yagmur > 0.2 ? 'yağmurlu' : hava.bulut > 0.55 ? 'bulutlu' : 'açık', mera: secim.mera, yem: igneK(), z: Date.now() });
  o.ilkKez = y.ilkKez; o.yeniRekor = y.yeniRekor; o.puan = y.puan;
  b.mesgul = 'elde'; bakHedef = -0.72;
  gec('guverte', { gerilim: 0, cirp: 0.25, zip: -1, kal: 0, boyG: (o.yol === 'el' ? o.ipBoy : ustte() ? null : o.ipUz) ?? null });
}

// Takımda birden çok balık varsa kart sırayla gelir: her biri için ayrı karar verilir. Hepsi zaten buzluktadır, yarıda kalsa da kaybolmaz
function kartBitti(b) {
  balik.yenile(b); o.balik = null; const e = o.sira?.shift();
  if (!e) return gec('hazir', { tepe: 0, dolum: 0 });
  Object.assign(o, { balik: balik.goster(e.id, e.kilo, e.boy, e.ad), kasa: e.kasa ?? null, ilkKez: false, yeniRekor: false, puan: 0, sirada: (o.sirada ?? 1) + 1 });
  o.balik.gosteri = false; birakSor = 0; birakIste = false; olculuyor = false; S.cirpinti(0.12, 0); gec('tuttun', { gerilim: 0 });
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
    kalamaAyari = 0.7;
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
  const esik = sinirla(kalamaAyari * 1.07 * (0.6 + 0.4 * makine().drag), 0.04, 1.25);
  const kayma = Math.max(0, ham - esik), gerili = f !== 'tasma' && f !== 'zipla' && o.bos <= 0.05 && !((o.ipAra ?? 0) < -0.2); // ip sarkarken kalama dönmez
  o.kaySure = o.kayiyor ? (o.kaySure ?? 0) + dt : 0;
  o.kayiyor = gerili && ham > esik + (o.kayiyor ? (o.kaySure < 0.3 ? -0.2 : -0.05) : huy().kalk); // duran disk kayan diskten zor kalkar
  const hedef = ham - kayma * (0.8 - 0.5 * sinirla((kalamaAyari - 0.72) / 0.16, 0, 1)); // sert kalama yükü yutmaz
  // ip esnemez: yük anında biner, boşalınca anında düşer. Misina ikisini de yumuşatır
  const gHedef = o.bos > (ipMi() ? 0.05 : 0.25) ? 0.03 : hedef;
  o.gerilim += (gHedef - o.gerilim) * Math.min(1, dt * (gHedef < o.gerilim ? (ipMi() ? 18 : 5) : (ipMi() ? 6 : 3)));

  let disari = { tasma: 0.4, kos: 2.3, salla: 0.4, dal: dik ? 0.3 : 1.1, zipla: 0.3, kaya: dik && cek ? 0.1 : 1.1, kafes: karsi > 0.3 && cek ? 0.2 : 1.4, yorgun: 0 }[f] * kuvvet * (1 - cek * 0.3) * nefes * nefes;
  disari *= gelir ? 0 : 0.6 * Math.pow(cekme, 1.4);
  if (o.kayiyor || !gerili) disari += Math.max(0, kayma - 0.03) * 4.5;
  if (o.kayiyor && kayma > 0 && !gelir && (f === 'kos' || f === 'dal')) disari = Math.max(disari, sinirla(0.3 + KG(b) * 0.8, 0.3, 0.8) * nefes); // gevşek kalamada küçük balık da misina alır
  const iceri = cek * Math.max({ tasma: 0, kos: 0.35, salla: 0.6, dal: dik ? 0.6 : 0.2, zipla: 0.3, kaya: dik ? 1.3 : 0.3, kafes: karsi > 0.3 ? 1.2 : 0.3, yorgun: dik ? 2.1 : 1.6 }[f], f === 'tasma' ? 0 : 1.6 * (1 - Math.min(1, cekme))) * (1 + 0.3 * Math.max(0, karsi)) * sinirla(0.2 + kalamaAyari * 1.6, 0.25, 1) * sarGucu() * giysiEtki().sar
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
  izSayac -= dt;
  if (izSayac < 0) {
    if (b.y > -1.5) dunya.halkaEkle(b.x, b.z, f === 'kos' ? 1.2 : 0.7, 1.4);
    else dunya.halkaEkle(b.x, b.z, 0.3, 0.9);
    izSayac = f === 'kos' || f === 'salla' ? 0.2 : 0.5;
  }

  if (sade()) o.gerilim = Math.min(o.gerilim, 0.9); // kolay oyunda misina kopmaz
  const G = sinirla(o.gerilim, 0, 1);
  if (f !== 'tasma') { const kr = ekipYuk(KG(b) * (0.6 + 0.35 * b.guc) * (0.25 + 0.9 * G) * (gelir ? 0.3 : 1), dt, o.kayiyor && cek > 0.3); if (kr) return parcaKirildi(kr); }
  o.asiri = G > 0.93 ? o.asiri + dt : Math.max(0, o.asiri - dt * 0.6);
  if (o.asiri > 0.5 && !o.kalUyari && kalamaAyari > 0.5) { o.kalUyari = true; bildir('Balık çok yükleniyor: kalamayı gevşet, ip kopacak!', 2.5); }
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
const demirde = () => o.hal === 'hazir' && !dumen && !sefer.bagli && !sefer.suruyor && !yuksekte() && !karada(konum.x, konum.z) && onumde(IRGAT.x, IRGAT.z, 1.5, 9);
const dumende = () => !yuksekte() && !karada(konum.x, konum.z) && Math.hypot(konum.x, konum.z - DUMEN.goz) < 1.3;
const konsolda = () => !sefer.suruyor && !yuksekte() && (dumen || !karada(konum.x, konum.z) && kamarada(konum.x, konum.z) || dumende());
let kapiYani = false, demirYani = false, dumenYani = false, irgatSes = 0, demirBen = false;
function demirVer(v, k) { demirli = v; tekneEl = zaman; oda.olay({ ne: 'demir', v, k: k ? 1 : 0 }); }
function irgatAdimi(dt, g) {
  if (g.demir) {
    if (sefer.bagli) { if (konsolda()) kapiVer(!kara.kapali); else if (!karada(konum.x, konum.z)) bildir('Kapı düğmesi kamarada.', 2.5); }
    else if (demirde() || konsolda()) irgatDugme();
    else if (!sefer.suruyor) bildir('Demir düğmesi kamarada, dümenin yanında.', 2.5);
  }
  // iskeleden gelen kapalı kapıda kalmaz: yaklaşınca açılır
  if (kara.kapali && (!sefer.bagli || karada(konum.x, konum.z) && Math.hypot(konum.x - 4.2, konum.z - 2.5) < 2)) sefer.bagli ? kapiVer(false) : (kara.kapali = false);
  if (dumen && demirli && !sefer.bagli && !sefer.suruyor && Math.abs(gazKolu) > 0.05) izin.demirCek(); // sürerken biri demir atmışsa ırgat çeker
  { const a = demirde() || !sefer.bagli && !dumen && konsolda(), b = !dumen && dumende(), c = sefer.bagli && !sefer.kalkiyor && !dumen && konsolda(); if (c !== kapiYani) document.body.classList.toggle('kapida', kapiYani = c); if (a !== demirYani) document.body.classList.toggle('demirde', demirYani = a); if (b !== dumenYani) document.body.classList.toggle('dumende', dumenYani = b); }
  const ne = capaAdim(dt, demirli && !sefer.bagli, dipDerin(0.26, -9.24)), uz = Math.hypot(konum.x - IRGAT.x, konum.z - IRGAT.z), yakin = 1 / (1 + uz * 0.35);
  if (zincir.h && (irgatSes -= dt) < 0) { irgatSes = zincir.h > 0 ? 0.1 : 0.15; S.irgat(yakin, zincir.h < 0); if (demirBen && uz < 1.8) titret([0.22, 0.1, 0.08]); }
  if (ne === 'su') { dunya.sicrat(0.26, -9.24, 0.5); S.sicrama(0.4 * yakin, 0); }
  if (ne === 'dip' || ne === 'yerinde') { if (demirBen) bildir(ne === 'dip' ? 'Demir tuttu. Tekne ağır ağır başını akıntıya verir.' : 'Demir yukarıda: tekne akıntı ve rüzgârla sürüklenir.', 3); demirBen = false; }
}
function irgatDugme() {
    if (sefer.bagli || sefer.suruyor) return; if (balikta()) return bildir('Önce balığı al.', 2);
    if (!demirli && Math.abs(gemiHiz) > 1.2) return bildir('Önce yavaşla, sonra demir at.', 2.5);
    demirVer(!demirli); demirBen = true; S.secim(); bildir(demirli ? 'Irgat demiri bırakıyor.' : 'Irgat demiri çekiyor.', 2.5);
}
// iskele kapısı: bağlanınca kendiliğinden açılır, kamaradan kapatılıp açılabilir; herkeste birlikte
function kapiVer(v, herkese = true, ad = '') {
  if (!sefer.bagli || sefer.kalkiyor || v === kara.kapali) return; kara.kapali = v; S.secim(); if (herkese && oda.acik) oda.olay({ ne: 'sefer', t: 'kapi', v: v ? 1 : 0 });
  bildir((ad ? ad + ' kapıyı ' : 'Kapı ') + (v ? (ad ? 'kapattı.' : 'kapanıyor.') : (ad ? 'açtı.' : 'açılıyor.')), 2.5);
}
let demirle = null;
const misinaSuda = () => ['suzul', 'bekle', 'vurdu', 'cekim'].includes(o.hal) || oda.acik && oda.kisiler.some((k) => k.id !== oda.kimlik && oda.durumu(k.id)?.suda);
function demirAdimi(dt) {
  demirle ??= demirleKur({ tekne: balik.tekne, oynat: tekneOynat, guc: () => akintiGucu() + ruzgar.g * 0.7, oltada: misinaSuda });
  demirle.adim(dt, demirli && zincir.tutuyor && !sefer.bagli && !sefer.suruyor && !gemiHiz, oda.yonetir);
}
let dayali = 0; // önü kapalıyken gaza basılan süre
function tekneSur(dt, g) {
  // gerçek sürüş: ileri/geri gaz, dümen yalnız tekne yol alırken döndürür, durmak zaman alır
  const [x, y] = g.git, surus = dumen && o.hal === 'hazir';
  const has = ayar.gazHas ?? 1, kivrak = 1 - 0.3 * Math.min(1, Math.abs(gemiHiz) / EN_HIZ); // hassasiyet: çubuğun başındaki gaz ve teknenin gaza uyma çabukluğu
  const kol_ = surus && Math.abs(y) > 0.12 ? Math.sign(-y) * Math.min(1, (Math.abs(y) - 0.12) / 0.83) : 0;
  gazKolu += sinirla(kol_ - gazKolu, -dt * (gazKolu > 0 ? 1.1 : 0.6), dt * (gazKolu < 0 ? 1.1 : 0.42 * has)); if (!surus) gazKolu = 0;
  const gaz = Math.abs(gazKolu) > 0.01 ? Math.sign(gazKolu) * Math.abs(gazKolu) ** (1.5 / has) : 0, kirma = surus && Math.abs(x) > 0.1 ? sinirla(x, -1, 1) : 0;
  S.motor(motorSes = sefer.suruyor ? 0.15 + Math.min(1.4, Math.abs(gemiHiz) / 8 + Math.abs(gemi.a) * 0.3) : dumen ? 0.15 + Math.abs(gazKolu) * 0.5 + Math.min(1, Math.abs(gemiHiz) / EN_HIZ) * 0.8 : oda.surucu || sefer.suruyor || Math.abs(gemiHiz) > 0.5 ? 0.15 + Math.min(1.4, Math.abs(gemiHiz) / 8) : izin.motor ? 0.13 : 0);
  if (sefer.bagli) { if (kol_ && !sefer.kalkiyor) sefer.kalk(); if (oda.yonetir) gemiHiz = donHizi = 0; return; }
  if (sefer.suruyor) return; // kaptan sürüyor
  if (!oda.yonetir) return; // hız ve yer dümendekinden gelir
  gemiHiz = gemiSur(gemiHiz, gaz, dt, { has, guc: kira.t.hiz * (hasar?.guc ?? 1), tut: zincir.tutuyor || zincir.s > 0.4 && !!gaz, bos: !dumen }); // ağır gövde: hız birikir, gaz kesilince süzülür; demir toplanmadan yol alınmaz
  // ağır tekne dümene gecikerek uyar, dümen bırakılınca biraz daha savrulur; keskin dönüş yolu keser
  donHizi += (-kirma * 0.38 * kivrak * sinirla((gemiHiz + Math.max(0, gaz) * 0.9) / 2.5, -1, 1) - donHizi) * Math.min(1, dt * 1.4); // gaz verince pervane suyu dümeni besler: tekne yavaşken de döner
  gemiHiz *= 1 - Math.min(0.5, Math.abs(donHizi) * 0.5 * dt);
  if (!gemiHiz && Math.abs(donHizi) < 0.004) { donHizi = 0; return; }
  const dh = donHizi * dt, [dX, dZ] = don(0, -gemiHiz * dt, balik.tekne.h + dh);
  if (tekneOynat(dX, dZ, dh) || dh && tekneOynat(dX, dZ, 0)) { dayali = Math.max(0, dayali - dt * 0.5); return; }
  if (Math.abs(gaz) > 0.2 && (dayali += dt * 2) > 5) { dayali = 0; bildir(gaz > 0 ? 'Önün kapalı. Önce geri al, sonra dümeni kır.' : 'Arkan kapalı, ileri git.', 3); }
  const deger = Math.abs(gemiHiz), sert = Math.min(1, deger / 4), yer = dunya.carpmaYeri({ x: balik.tekne.x + dX, z: balik.tekne.z + dZ, h: balik.tekne.h + dh });
  if (yer.pay <= 0) { gemiHiz *= Math.max(0, 1 - dt * 3); donHizi *= 0.9; if (deger > 1 && zaman - sinirSoz > 6) { sinirSoz = zaman; bildir('Avlağın sınırı. Dümeni geri kır.', 2.5); } return; } // çarpma değil, su bitti // yavaş değince usturmaça yumuşatır, hızlı gelince çarpar
  gemiHiz = deger > 1 ? -gemiHiz * 0.15 : 0; donHizi *= 0.3; gemi.a = 0;
  if (deger > 0.3 && deger <= 1) { S.carpma(0.1); titret([0.15, 0.1, 0.12]); }
  if (deger > 1) { S.carpma(sert); titret([sert, sert, 0.3]); if (!hasarYaz(yer, sert)) bildir('Çarptın! Geri al, sonra dümeni kır.', 2); }
}
let sinirSoz = -9;
// çarpan öder: parası yetmezse kaptan üstünü tamamlar, borç yazılmaz
function hasarYaz(yer, sert) {
  if (!hasar?.carp(yer, sert, zaman, { s: Math.round(sert * 100) / 100 })) return false;
  const f = Math.min(hasarTl(sert), Math.floor(para.tl)); if (f > 0) para.harca(f);
  bildir(`${sert > 0.7 ? 'Sert çarptın, borda göçtü!' : 'Çarptın, borda çizildi!'} Tekne %${Math.round(hasar.d)}. ${f > 0 ? `Kaptan tamir için ${tl(f)} aldı.` : 'Paran yok, tamir kaptandan.'}`, 4.5); return true;
}

function guncelle(dt, g) {
  o.t += dt; if (o.hal !== 'bekle') o.hizli = false; if (hizliSinif !== !!o.hizli) document.body.classList.toggle('hizlisar', hizliSinif = !!o.hizli);
  o.sariyor = false; // yalnız o karede sarılıyorsa makara döner
  o.tasma = Math.max(0, o.tasma - dt * 1.3);
  let sagTetik = tetik.bos(), solTetik = tetik.bos(), isik = [0, 90, 255], sol = 0, sag = 0;
  if (dumen && !oda.dumendeyim) { dumen = false; bildir(`Dümene ${oda.surucu || 'başkası'} senden önce geçti.`, 3); }
  if (dumenIste) { dumenIste = false; if (!dumen) g.dumen = true; }
  if (yemAc && seciciAcik && g.dumen) { yemAc = false; g.dumen = g.egil = false; S.secim(); } // ◯ önce yem kutusunu kapatır; dümen ve eğilme bakışı görmez
  if (g.egil && !(seciciAcik && g.egil !== 2) && !menuAcik && !arayuzAcik() && !yemleme.acik && performance.now() - geriAn.t > 400 && (g.egil === 2 || (!dumen && !dumende()))) { if (g.egil !== 2) g.dumen = false; egilCevir(); }
  egilGuncelle(dt);
  if (g.dumen && !dumen && karada(konum.x, konum.z)) { g.dumen = false; bildir('Önce tekneye bin.', 2); }
  if (g.dumen && !yemleme.acik && !dumen && o.hal === 'hazir' && oda.surucu) { g.dumen = false; bildir(`Dümende ${oda.surucu} var. Bırakınca geçebilirsin.`, 3); }
  if (g.dumen && !dumen && yuksekte()) { g.dumen = false; bildir(`Dümen kamarada, önce güverteye ${konum.kat < 0 ? 'çık' : 'in'}.`, 2.5); }
  if (g.dumen && !dumen && o.hal === 'hazir' && !yemleme.acik && !arayuzAcik() && !dumende()) { g.dumen = false; bildir('Dümen kamarada, önüne geç.', 2.5); }
  if (g.dumen && !dumen && !yemleme.acik && o.hal === 'hazir' && !izin.iste()) { g.dumen = false; S.secim(); } // önce kaptandan izin
  if (g.dumen && !yemleme.acik && (o.hal === 'hazir' || dumen)) { sandalye.kalk(); sandalye.birak(); dumen = !dumen; if (dumen) { oda.dumenAl(); sefer.iptal(); izin.gecti(); } else oda.dumenBirak(); if (dumen) { bakis.yaw = 0; bakis.pitch = -0.17; basYaw = 0; } S.secim(); bildir(dumen ? 'Dümendesin: sol çubuk / WASD ile gez, ◯ / T ile oltaya dön.' : 'Dümeni bıraktın.', 3.5); }
  tekneSur(dt, g);
  surukle(dt); irgatAdimi(dt, g); demirAdimi(dt);
  if (kovam.elde && (dumen || o.hal !== 'hazir')) kovam.birak(true);
  if (o.hal !== 'hazir') elVer(false); else if (dumen) elVer(true);
  const yemlenir = !menuAcik && !dumen && !(sefer.bagli && karada(konum.x, konum.z)) && !['cekim', 'kaldir', 'guverte', 'tuttun', 'vurdu'].includes(o.hal), oltaSuda = o.hal === 'bekle' || o.hal === 'vurdu';
  if (yemleme.acik) klavye.delete('bas:Enter');
  if (yemleme.acik && klavye.has('bas:Escape')) g.dumen = true;
  yemleme.guncelle(dt, g, { olur: yemlenir, iptal: g.menu, x: oltaSuda ? yem.x : konum.x, z: oltaSuda ? yem.z : konum.z, suda: oltaSuda, hiz: gemiHiz, ok: ['hazir', 'bekle'].includes(o.hal) && !dumen });

  { const onc = seciciAcik; const goz = o.hal === 'hazir' && kutuyaBakiyor(); if (yemAc && (o.hal !== 'hazir' || !goz && zaman > yemAcT || klavye.has('bas:Escape') || g.dumen)) { yemAc = false; g.dumen = g.egil = false; } seciciAcik = goz && yemAc;
    if (seciciAcik && !onc && !sahte() && !para.yem(secim.yem)) { const k = yemDizi()[0]; if (para.yem(k) > 0) { secim.yem = k; secimSakla(); } } } // biten yem seçili gelmez
  if (!igne && yemli && !sahte() && (ig.length !== kanca() || (eksik() && ig[ig.length - 1] > 0))) { ig = Array(kanca()).fill(1); ig.fill(0, saglam()); igHesap(); }
  if (igne) { igne.s = Math.max(0, igne.s - (YEM_KAYIP[igne.k] ?? 4) * dt / SAAT_SN * (oltaSuda ? 3 : 1)); // suda yem çabuk solar
    if (oltaSuda && !sahte() && yemli && igne.k === 'hamur') { for (let i = 0; i < ig.length; i++) if (ig[i] > 0) ig[i] = Math.max(0, ig[i] - dt / SAAT_SN); igHesap(); } // hamur suda ağır ağır dağılır
    else if (oltaSuda && !sahte() && yemli) { const h = dt / (1500 * yemDayan()); for (let i = 0; i < ig.length; i++) if (ig[i] > 0) ig[i] = Math.max(0, ig[i] - h); igHesap(); } // tuzlu su her yemi yumuşatır
    if (o.hal === 'hazir' && !menuAcik && !sahte() && ig.length !== kanca()) { // takım değişti: artan yem kutuya döner, yeni iğneler boş gelir
      const fazla = ig.slice(kanca()).filter((x) => x > 0.8).length; if (fazla) para.yemEkle(igne.k, fazla, igne.boy, igne.s);
      ig = Array.from({ length: kanca() }, (_, i) => (i < kanca() - eksik() ? ig[i] ?? 0 : 0)); isirik = null; if (yemli) igHesap();
    }
    if (o.hal === 'hazir' && !seciciAcik && !menuAcik && !sahte() && yemli) {
      if (!TAKIMLAR[secim.takim].yem.includes(igne.k)) { igneGeri(); yemGitti(true); }
      else if (igne.k === secim.yem) yemUyari = ''; else if (yemUyari !== secim.yem) { yemUyari = secim.yem; bildir(`İğnede hâlâ ${yemAdi(igne.k).toLocaleLowerCase('tr')} var. Değiştirmek için kutundan tak.`, 3.5); }
    } }
  if (!seciciAcik && !(o.hal === 'tuttun' && !klavye.has('KeyE') && !klavye.has('KeyQ') && (g.yan || g.kalTut))) { if (g.kalama) kalamaDegis(Math.sign(g.kalama)); kalamaBasili(dt, g.kalTut); } // elde balık varken sağ/sol tartıyı çevirir, kalamaya dokunmaz

  switch (o.hal) {
    case 'hazir': {
      sagTetik = direnc(60, 90);
      yem.set(D.x, D.y, D.z);
      elBak(dt);
      if (g.r2 > 0.08 && mangal.yanik && mangalYakin()) { mangal.ufle(0.35 + g.r2 * 0.5, true); g.r2 = 0; sagTetik = direnc(20, 60); } // mangal başında sarma tuşu yelpazedir
      const bosta0 = !menuAcik && !dumen && !elBos && !seciciAcik && (!yuksekte() || ustAvda()) && !(sefer.bagli && karada(konum.x, konum.z));
      if (bosta0) { if (eldeSar(dt, g)) g.r2 = 0; } else { o.elSar = 0; o.otoSar = false; }
      if (o.elSar) sagTetik = direnc(20, 60);
      // takım suya girdiyse av sürer: misina elde ne kadarsa o kadar sarkar
      if (bosta0 && !o.elSar && durT > 0.3 && fizikli() && o.t > 0.5 && D.y < -0.35 && !tekneIci(D.x, D.z) && (!sefer.bagli || limanAv() && !rihtim(D.x, D.z)) && !sefer.donuyor && !sefer.suruyor && !sefer.gidecek) { yeniBekleme({ acik: false, yandan: true, derin: -D.y, ip: -D.y, bosluk: 0.003, birakBekle: false }); break; }
      if (dumen) { o.donSon = null; if (g.onay && sefer.yanasir) sefer.yanas(); break; }
      if (g.ust && !menuAcik && !yemleme.acik && !seciciAcik && !hal.acik) { oltaKoy(g.ust < 0); g.ust = 0; } // al bırak her yerde, her yolculukta çalışır
      if (sefer.bagli && karada(konum.x, konum.z)) { // rıhtım: tezgâh, buz, dükkânlar
        if (kol.bagli && g.onay && !klavye.has('bas:Enter') && arkadasaBakar() && nesneKullan(g)) { g.onay = false; break; }
        o.dolum = 0; o.tepe = 0; const y = hal.yakin();
        if (g.onay && atmde()) { g.onay = false; klavye.delete('bas:Enter'); telefon.ac('atm'); break; }
        if (g.onay && !y && !hal.acik && esnaf.yakin(...kiyiya(konum.x, konum.z))) { g.onay = false; klavye.delete('bas:Enter'); esnafDe(esnaf.de(esnaf.yakin(...kiyiya(konum.x, konum.z)), 'konus') ?? { ad: esnaf.kisi(esnaf.yakin(...kiyiya(konum.x, konum.z))).ad, soz: '' }); }
        if (g.onay && y && !hal.acik) { g.onay = false; klavye.delete('bas:Enter'); if (y === 'sat') hal.ac(y); else if (y === 'magaza' || y === 'market') hal.ac('al'); else if (y === 'kedi') { if (para.liste.length) hal.ac('kasa'); else { dunya.kiyi?.pati.sev(); if (Math.random() < 0.5) S.havla(1); else S.miyavla(1); bildir('Seni kokladılar. Balığın olunca getir.', 3); } } }
        break;
      }
      govdeDon(o.denizYaw, dt); // balıktan sonra yüzümüz yine denize döner
      if (seciciAcik) { o.dolum = 0; o.tepe = 0; yemSec(g); break; }
      if (g.onay && nesne() === 'hamur') { g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; hamurSik(); break; }
      if (g.onay && nesne() === 'yem') { g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; yemKutuAc(); break; }
      if (kol.bagli && g.onay && !klavye.has('bas:Enter') && nesneKullan(g)) { g.onay = false; if (g.demir) { irgatAdimi(0, g); g.demir = false; } break; }
      if (sefer.bagli && !limanAv() || sefer.donuyor || sefer.suruyor || sefer.gidecek) { // yolda olta atılmaz; iskelede yalnız küpeşteden
        o.dolum = 0; o.tepe = 0;
        if (sefer.bagli && g.onay && !sefer.kalkiyor && acilir()) { g.onay = false; sefer.kalk(); } else if (g.onay || g.tel > 0 || g.r2 > 0.6) bildir(sefer.kalkiyor ? 'Halatlar çözülüyor.' : sefer.bagli ? (yemHazir() ? 'Limanda da avlanabilirsin: küpeşteye geç, açık suya dön.' : 'Limanda da avlanabilirsin: önce iğneye yem tak.') : sefer.donuyor ? 'Dönüyoruz, av bitti.' : 'Meraya varınca atarsın.', 2.5);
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
      if (elBos) { // elinde olta yok: atmaya kalkınca çantadan çıkarır
        o.dolum = 0; o.tepe = 0; if (g.tel > 0 || g.onay || g.r2 > 0.6 || klavye.has('bas:Enter')) { klavye.delete('bas:Enter'); oltaKoy(false); } break;
      }
      if (zaman - elAn < 0.45) { o.dolum = 0; o.tepe = 0; break; }
      if (o.otoSar && !sade() && (klavye.has('bas:Enter') || g.onay)) { o.otoSar = false; g.onay = false; klavye.delete('bas:Enter'); o.dolum = 0; break; } // ikinci basış durdurur; kolay oyunda durdurmaz: üst üste dokunan hiç atamıyordu
      // sarkan takım tekne içindeyse salmak işe yaramaz: önce kendiliğinden toplanır, sonra dışarı salınır
      if (o.salBekle && (elBos || dumen)) o.salBekle = false;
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
        if (zaman - (o.dikeyDe ?? -99) > 6 && (klavye.has('bas:Enter') || (g.r2 > 0.6 && g.asagi > ayar.atisEsik))) { o.dikeyDe = zaman; bildir('Bu takım savrulmaz: kamışı tekneden dışarı uzat, L2 ile bırak.', 4); }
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
        if (!tekneIci(yem.x, yem.z)) { if (yem.y <= dalgaY(yem.x, yem.z, zaman)) { suyaDegdi(); break; } }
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
        yem.y = 0; su(dipli() ? 0.7 : 0.45); titret([0.35, 0.4, 0.1]);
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

      izSayac -= dt;
      if ((cek || yan) && izSayac < 0 && o.derin < 1.5) { dunya.halkaEkle(yem.x, yem.z, 0.5, 1.2); izSayac = 0.25; }
      o.dalis = Math.max(0, o.dalis - dt * 1.6);
      const cekis = vurdumu(g);
      if (cekis) o.tasma = 0.8;
      if (t.startsWith('yayli') && o.dipte) { const h = hamur.dagil(dt); if (h) { balik.sizdir(yem.x, yem.z, o.derin, h.koku, h.m); if (h.bitti) bildir(sade() ? 'Yaydaki hamur dağıldı. Çekip yeniden atınca yay dolar.' : 'Yaydaki hamur dağıldı. Çekince hamur kovasından yeniden sık.', 4); } }
      if (!o.takili) balikGelsin(dt, cek);
      if (!o.takili && !o.balik && !sahte() && yemli) haramiYokla(dt);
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
            if (Math.random() < (!o.dizi.length || zaman - (o.takAn ?? -9) < 0.8 ? 1 - zorluk().tutmaz * 0.8 : b.vurus === 'cupra' ? 0.08 : 0.15)) { /* belirgin vuruşun hemen ardından kaldıran da yakalar */ gec('vurdu', { derin: o.derin }); tasmala(0.6); break; }
            if (Math.random() < zorluk().urker) { balik.korkut(b, 20); birak(); o.ilgi = 0; o.dizi = null; kaptanDe2('erken', 7, { ara: 7, olas: 0.6 }); bildir(b.vurus === 'cupra' ? 'Erken vurdun! Çupra önce ezer; kamış ucu çekilip kalınca vur.' : 'Erken vurdun, ürktü kaçtı. Sert çekişi bekle.', 4); }
            else { o.sira = 1.2; bildir('Boşa vurdun! Sert çekişi bekle.'); }
          } else if (o.sira < 0) {
            if (o.dizi.length) { if (!hizli) yemEksil(rastgele(0.03, 0.08) * sinirla(0.6 + b.kilo * 0.6, 0.6, 2) * (b.vurus === 'cupra' ? 1.6 : 1) * (gercek() ? 1.5 * TUR.yemKopar(b.id) : 1), gercek() ? 0 : 0.12); /* yoklarken ucundan koparır: iri ağız çok, çupra ezerek daha çok */ olay(o.dizi.shift()); o.sira = o.dizi[0]?.[2] ?? rastgele(0.3, 0.9); if (gercek() && !hizli && !sahte() && isirik != null && !(ig[isirik] > 0)) yemBitti(b); }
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
      izSayac -= dt;
      if (secim.takim === 'samandira' && izSayac < 0) { dunya.halkaEkle(yem.x, yem.z, 0.9, 1); izSayac = 0.2; }
      if (g.tel) telAyarla(g.tel > 0);
      if (o.acik) bosalt(0.8, dt, true); // balık tel açıkken misinayı alıp gider
      if (vurdumu(g)) { o.vurT ??= o.t; o.vurTepe = Math.max(o.vurTepe ?? 0, g.yukari); }
      else if (kol.bagli && g.yukari > ayar.cekEsik * 0.7) { o.vurBos = zaman; o.vurTepe = Math.max(o.vurTepe ?? 0, g.yukari); }
      if (o.vurBos && o.vurT == null) { if (zaman - r2An < 0.6) o.vurT = o.t; else if (zaman - o.vurBos > 0.35) { if (yumusakOlur()) o.yumusak = true; else { bildir('R2 sıkılmadı, misina elden kaydı. Kolu kaldırırken R2’yi de sık.', 2); o.vurTepe = 0; } o.vurBos = 0; } } // R2 geç geldiyse de sayılır; hiç gelmediyse iğne daha zayıf oturur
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
      if (G > 0.85 && (zaman * 5) % 1 < 0.3) sol = 0.55 + 0.45 * tk;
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
      if (o.t > 0.8 && g.onay) { bakHedef = -0.17; gec('tuttun', { gerilim: 0 }); }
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
        asiIp.position.set(b.x - a.y * b.olcek * Math.cos(b.aci), b.y + a.x * b.olcek, b.z + a.y * b.olcek * Math.sin(b.aci));
      }
      if (b.cirpinma > 0.9) titret([0.3, 0, 0.05]);
      govdeDon(o.denizYaw, dt);
      yem.set(olta.uc.x, olta.uc.y - 0.55, olta.uc.z);
      if (o.t > 0.6 && g.yemle) fotoIste = true;
      if (o.t > 0.3 && (g.yan || klavye.has('bas:ArrowRight') || klavye.has('bas:ArrowLeft'))) { klavye.delete('bas:ArrowRight'); klavye.delete('bas:ArrowLeft'); olcDegis(); g.yan = g.kalama = 0; }
      if (o.t > 1 && (g.menu || birakIste) && o.kasa) { // iki kez sorulur, yanlışlıkla gitmez
        birakIste = false; g.menu = false;
        if (birakSor <= zaman) { birakSor = zaman + 3; S.secim(); }
        else { birakSor = 0; para.cikar(o.kasa.no); igneSok(b.model); denizeBirak([o.kasa]);
          const yasadi = !gercek() || Math.random() < TUR.yasar(b.igneYer ?? o.yer, zaman - (o.disariT ?? zaman), KG(b));
          { const kc = kucuk(o.kasa) ? 6 : 0, sv = kc && para.ogren(kc); bildir(kc ? `${tamAd(o.kasa)} denize bırakıldı. Boyu küçüktü, doğru yaptın: +${kc} puan.${sv ? ` Seviye ${sv}: ${unvan(sv)}!` : ''}` : `${tamAd(o.kasa)} denize bırakıldı.${!gercek() ? '' : yasadi ? ' Bir an durdu, sonra dibe daldı.' : (b.igneYer ?? o.yer) === 'yutmus' ? ' İğneyi yutmuştu, yüzemedi.' : ' Suyun dışında çok kaldı, yüzemedi.'}`, 4); } kaptanDe2('sal', 3, { gec: 1.2, ara: 5, olas: 0.7 }); if (b.baba) baba.birakildi(secim.mera, b); kartBitti(b); break; }
      }
      birakIste = false;
      if (o.t > 1 && g.onay) { birakSor = 0; igneSok(b.model); const kf = TURLER[b.id].kafadan; if (!b.gosteri && !TURLER[b.id].yenmez) (kf ? kir.murek : kir.kan)(konum.x - Math.sign(konum.x || 1) * 0.35, konum.z - 0.3, 0.09); if (!kf && !b.gosteri && !TURLER[b.id].yenmez) kir.pul(konum.x - Math.sign(konum.x || 1) * 0.35, konum.z - 0.3, 3 + b.kilo * 6 | 0); if (o.kasa && !b.gosteri) tezgah.balik(b.id, b.kilo); kartBitti(b); }
      break;
    }
  }

  if (!balikta() && ['gel', 'denetim'].includes(sahil?.hal)) isik = zaman % 1 < 0.5 ? [0, 0, 255] : [0, 0, 20]; // sahil güvenlik yakında: kol mavi çakar
  if (kol.veri?.pil <= 1 && !kol.veri.dolar && !pilDedi) { pilDedi = true; bildir('Kolun şarjı bitmek üzere, kabloya tak.', 5); }
  if (zaman - kopAn < 0.6) sagTetik = tetik.bos();
  const [ds, dg] = darbeOku();
  Object.assign(kol.cikis, {
    solMotor: Math.min(1, Math.max(sol, ds) * ayar.titresim), sagMotor: Math.min(1, Math.max(sag, dg) * ayar.titresim),
    sag: sagTetik, sol: solTetik, isik: (kol.telSurek?.(Math.max(sol, sag * 0.6) * ayar.titresim), isik.map(Math.round)),
    led: o.hal === 'cekim' ? Math.max(1, Math.min(5, Math.ceil((o.gerilim ?? 0) * 5))) : 0, // beş küçük ışık: misinanın gerginliği
    mikIsik: oda.acik && oda.konus.mikHal() === 'kapali' ? 1 : 0,
  });
  kol.gonder();
}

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
  if (!tahtaAlan || zaman > tahtaOlc) { tahtaOlc = zaman + 0.4; const k = $('kart').getBoundingClientRect(), dik = innerWidth < innerHeight; tahtaAlan = dik ? [0.02, 0.98, 1 - Math.max(0.12, k.top / innerHeight)] : [0.02, k.left / innerWidth - 0.015, 0]; }
  tahta.koy(b, kamera, tahtaAlan, ENAZ_CM[b.id] ?? 0, zaman);
}
const yazHtml = (id, h) => { if (hazirHtml[id] !== h) $(id).innerHTML = hazirHtml[id] = h; };
const acikMi = (id) => { const n = $(id); return !!n && !n.hidden; };
let hudSn = 0, hudNo = 0, hudHal = '', telTus = null, nesneTus = null;
function hud(dt) {
  ogretici.guncelle(dt);
  // tam ekran bir pencere açıksa göstergeler ve telefon düğmeleri çekilir
  document.body.classList.toggle('perde', menuAcik || o.hal === 'tuttun' || pencereAcik());
  const evre = dumen ? 'dumen' : yemleme.nisan ? 'nisan' : seciciAcik ? 'yem' : o.hal;
  if (document.body.dataset.hal !== evre) document.body.dataset.hal = evre;
  document.body.classList.toggle('baskat', !dumen && yuksekte()); // başka kattayken yemleme ve dümen düğmesi gizlenir
  yardim.bak(); dolas.bak(dt); const kg = menuAcik || arayuzAcik() ? '' : dolas.kim ? 'coz' + dolas.dost : yardim.kim ? 'yardim' : sandalye.gosterge, kx = (kg === 'otur' || kg === 'oturk') && nesne() === 'sandalye' ? (kol.bagli ? '✕' : 'X') : '';
  if (koltukYazi.dataset.d !== kg + kol.bagli + kx) { koltukYazi.dataset.d = kg + kol.bagli + kx; document.body.dataset.koltuk = kg; const t = kol.bagli ? 'R3' : 'G'; koltukYazi.hidden = !kg || dokunda(); const kd = document.querySelector('#dokun .koltuk'); if (kd) kd.lastChild.textContent = { kalk: 'Kalk', kova: 'Buzluğu al', kovab: 'Bırak', yardim: 'Kepçe tut', coz0: 'Tut, çöz', coz1: 'Tut, çöz' }[kg] ?? 'Otur'; koltukYazi.innerHTML = { otur: `${tusCiz(kx || t)} otur <i>${kx ? tusCiz(t) + ' ' : ''}basılı tut: çek</i>`, kalk: `${tusCiz(kol.bagli ? '◯' : t)} kalk`, tut: 'Yürü, sandalye gelsin <i>bırakınca kalır</i>', oturk: `${tusCiz(kx || t)} otur <i>${kx ? tusCiz(t) + ' ' : ''}basılı tut: buzluğu al</i>`, kova: `${tusCiz(t)} buzluğu al`, kovab: `${tusCiz(t)} buzluğu bırak`, coz0: `${tusCiz(t)} basılı tut, birlikte çözün`, coz1: `${tusCiz(t)} basılı tut <i>arkadaşın tutuyor</i>`, yardim: `${tusCiz(t)} kepçeyi tut <i>${yardim.ad.replace(/[<>&]/g, '')}</i>` }[kg] ?? ''; }
  const atTus = document.querySelector('#dokun .at');
  if (atTus) {
    let yazi = o.hal === 'kaldir' && o.yol === 'el' ? 'TEKNEYE AL' : o.hal === 'cekim' && o.kepce && o.dinc <= 0.4 ? (ustte() ? 'KALDIR' : 'KEPÇE') : o.hal === 'guverte' ? 'TUT' : seciciAcik || (o.hal === 'hazir' && !yemHazir()) ? 'YEM TAK' : dikeyAt() ? 'BIRAK' : 'AT';
    const iskelede = o.hal === 'hazir' && !dumen && sefer.bagli && !limanAv(), hy = hal.yakin(); if (iskelede && !seciciAcik) yazi = atmde() ? 'BANKA' : hy === 'sat' ? 'SAT' : hy === 'magaza' ? 'DÜKKÂN' : hy === 'market' ? 'MARKET' : hy === 'kedi' ? 'BESLE' : karada(konum.x, konum.z) || yuksekte() || !acilir() ? '' : 'AÇIL'; else if (o.hal === 'hazir' && !dumen && yuksekte() && !(ustAvda() && yemHazir())) yazi = ''; else if (dumen && sefer.yanasir) yazi = 'YANAŞ';
    if (atTus.lastChild.textContent !== yazi) { atTus.lastChild.textContent = yazi; const s = atTus.querySelector('.sim'); if (s) s.outerHTML = simge(AT_SIMGE[yazi] ?? 'igne'); }
    atTus.classList.toggle('parla', yazi === 'KEPÇE' || yazi === 'KALDIR' || yazi === 'TEKNEYE AL');
    atTus.classList.toggle('yok', o.hal === 'cekim' ? yazi !== 'KEPÇE' && yazi !== 'KALDIR' : o.hal === 'kaldir' ? yazi !== 'TEKNEYE AL' : !yazi || !['hazir', 'guverte'].includes(o.hal) || (dumen && yazi !== 'YANAŞ'));
  }
  if (telTus ??= document.querySelector('#dokun .tel')) {
    const ac = !!o.acik && o.hal !== 'hazir', y = ac ? 'Teli kapat' : 'Teli aç';
    if (telTus.lastChild.textContent !== y) { telTus.lastChild.textContent = y; telTus.classList.toggle('acik', ac); telTus.setAttribute('aria-pressed', ac); }
    telTus.classList.toggle('yok', o.hal === 'hazir' && atTus?.lastChild.textContent !== 'AT');
  }
  const kl = !kol.bagli;
  let baslik = '', alt = '';
  if (o.hal === 'hazir') {
    baslik = seciciAcik ? 'Yem seç' : yemHazir() ? 'Oltayı at' : 'Yem tak';
    alt = kl ? 'Sol tık: basılı tut, bırak · V: Oltayı bırak'
      : 'R2: tut, savur · L2: dibe bırak · ↓: Oltayı bırak';
    if (dikeyAt()) { baslik = secim.takim === 'capari' ? 'Çapariyi bırak' : 'Yemi dibe bırak'; alt = kl ? 'B: küpeşteden bırak' : 'L2: küpeşteden bırak'; }
    if (dumen) { baslik = `${Math.round(Math.abs(gemiHiz) * 1.944)} knot`; alt = kl ? 'T: bırak' : '◯: bırak'; }
    if (balik.kaynama) alt += ' · Martıların altında balık kaynıyor!';
    if (seciciAcik) alt = '';
    else if (!yemHazir() && !dumen) { baslik = 'Yem tak'; alt = !masada() ? 'Orta masadaki yem kutuna git' : kl ? 'Enter: yem kutusu' : '✕: yem kutusu'; }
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
      const dd = dipDerin(yem.x, yem.z);
      baslik = `${o.derin.toFixed(0)} / ${dd.toFixed(0)} m` + (gercek() && !o.takili && !dipG && !o.acik && dipli() && turSay(dd - o.derin) > 0 ? ` · Dipten ${turSay(dd - o.derin)} tur yukarıda` : '') + (o.takili ? ' · TAKILDI' : dipG ? ' · Dipte' : o.acik ? ' · İniyor' : '') + (klipsM() && (o.acik || klipste()) ? ` · Klips ${metreYaz(klipsM())}` : '');
  } else if (o.hal === 'vurdu') { baslik = 'TASMALA!'; alt = kl ? '↑ tuşu' : yumusakOlur() ? 'Kolu yukarı kaldır' : 'R2’yi sıkıp kolu sertçe kaldır'; }
  else if (o.hal === 'cekim') {
    if (o.kepceT != null) { baslik = 'Yüzeyde tut…'; alt = 'Misinayı gergin tut, kepçe altından giriyor'; }
    else if (o.kepce && o.dinc <= 0.4) {
      baslik = ustte() ? 'Balık aşağıda: kepçe buradan yetişmez' : 'Balık yanında: kepçe mi, kaldırmak mı?';
      const agir = o.balik.kilo > Math.min(misina().kg, kostek().kg) * 0.25, zayif = o.yer === 'dudak';
      alt = ustte() ? (dokunda() ? 'KALDIR: kamışla al' : `${kl ? 'Enter' : '✕'}: kamışla kaldır`) + (oda.acik && oda.kisiler.length > 1 ? ' · aşağıdaki kepçe uzatabilir' : '') : dokunda() ? 'KEPÇE: kepçeyle al · kamışı kaldır: elle al' : `${kl ? 'Sol tık / Enter' : '✕'}: KEPÇE · ${kl ? 'Sağ tık / ↑' : o.kaldirHazir ? 'kamışı yukarı çek' : 'kamışı indir, sonra yukarı çek'}: KALDIR${agir ? '' : ' · SAR: sudan çıkar'}`;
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
  if (dolas.kim && oltamSuda()) { baslik = 'Oltalar dolaştı'; alt = `${dolas.ad} ile birlikte çözün ya da oltanı topla`; }
  document.body.classList.toggle('sade', sade()); document.body.classList.toggle('kiyi', sefer.bagli && karada(konum.x, konum.z)); // iskelede av göstergeleri gizli
  if (dokunda()) { // telefonda kısa ipucu: düğmenin adı zaten düğmede yazıyor
    if (dumen) alt = 'Çubukla sür';
    else if (seciciAcik) alt = '';
    else if (o.hal === 'hazir') alt = !yemHazir() ? (masada() ? '' : 'Orta masadaki yem kutuna yürü') : dikeyAt() ? (sade() ? '' : 'Tel aç: dibe bırak') : 'Basılı tut, güç dolunca bırak';
    else if (o.hal === 'bekle') alt = dolas.kim ? 'Birlikte çözün ya da topla' : o.takili ? 'Kamışı yukarı çekip silkele' : 'Balık vurunca kamışı hızla yukarı çek';
    else if (o.hal === 'vurdu') alt = 'Kamışı hızla yukarı çek!';
    else if (o.hal === 'guverte') alt = '';
    else if (o.hal === 'cekim' && o.kepceT == null) { if (o.kepce && o.dinc <= 0.4) { baslik = 'Balık yanında'; alt = ustte() ? 'KALDIR: kamışla al' : 'KEPÇE ya da kamışı kaldır'; } else if (sade() && !gerDurum) alt = 'Kamışı kaldır, indirirken SAR'; }
    else if (o.hal === 'kaldir' && o.yol === 'el' && !o.iceride) alt = 'SAR ile kısalt, TEKNEYE AL’a bas';
  }
  if (o.hal === 'hazir' && !dumen && ((yuksekte() && !(ustAvda() && yemHazir()) && !(elBos && ustte())) || oltalik)) baslik = alt = '';
  else if (o.hal === 'hazir' && elBos && !dumen && !seciciAcik) { baslik = 'Elin boş'; alt = dokunda() ? 'Oltayı al düğmesine bas' : (kl ? 'R' : '↑') + ': Oltayı al'; }
  if (o.hal === 'hazir' && !seciciAcik && !yemleme.nisan) { // iskele ve yol
    const x = dokunda() ? '' : kl ? 'X: ' : '✕: ', kr = sefer.bagli && karada(konum.x, konum.z), y = hal.yakin();
    const kaptanYaz = (x) => { baslik = kaptanUyuyor() ? 'Osman Kaptan uyuyor' : 'Osman Kaptan'; alt = x ? (kl ? 'X: ' : '✕: ') + (temas.bekler('kaptan') ? 'Cevap ver' : kaptanUyuyor() ? 'Uyandır' : 'Konuş, yaz') : 'Dokun: konuş, yaz'; };
    if (kaptanaBakar()) kaptanYaz(x);
    else if (arkadasaBakar()) { baslik = arkadasaBakar().ad; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'selamlaş, paylaş'; }
    else if (dumen) { if (sefer.yanasir) { baslik = 'İskeleye geldik'; alt = x + 'yanaş'; } else if (sefer.bagli) alt = sefer.kalkiyor ? 'Kalkıyoruz' : 'Gaz ver: kalk'; else if (sefer.yol) alt = `${sefer.yol.ad} yolu, oku izle · ${sureYaz(sefer.yol.kalan / 9 + 5)}`; }
    else if (kr && atmde()) { baslik = 'Bankamatik'; alt = x + 'para yatır, çek'; }
    else if (kr) { baslik = y === 'sat' ? 'Balık sat' : y === 'magaza' ? 'Yem ve av dükkânı' : y === 'market' ? 'Çarşı Market' : y === 'kedi' ? 'Kedi ve köpek' : esnaf.yakin(...kiyiya(konum.x, konum.z)) ? esnaf.kisi(esnaf.yakin(...kiyiya(konum.x, konum.z))).ad : 'İskele'; alt = y === 'kedi' ? x + (para.liste.length ? 'balık ver' : 'sev') : y === 'sat' || y === 'magaza' || y === 'market' ? x + 'aç' : esnaf.yakin(...kiyiya(konum.x, konum.z)) ? x + 'konuş' : para.liste.length ? 'Tezgâha git, sat' : 'Tekneye bin'; }
    else if (oltalikta() && !demirde()) { baslik = 'Oltan burada'; alt = dokunda() ? 'Dokun, al' : (kl ? 'X' : '✕') + ': al'; }
    else if (demirde()) { baslik = zincir.h > 0 ? 'Demir iniyor' : zincir.h < 0 ? 'Demir çekiliyor' : demirli ? 'Demir dipte' : 'Demir yukarıda'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (demirli ? 'çek' : 'bırak'); }
    else if (!sefer.kalkiyor && sofrada()) { const y = sofra.yazi(sofrada()); baslik = y[0]; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1]; }
    else if (!sefer.kalkiyor && balikMasasinda()) { baslik = 'Balık masası'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (para.liste.length ? `${para.liste.length} balığın` : 'balıklarına bak'); }
    else if (!sefer.kalkiyor && kovada()) { baslik = para.buz > 0 ? 'Buzluk: buzlu' : para.su > 0 ? 'Buzluk: sulu' : 'Buzluk: kuru'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (para.buz <= 0 && para.torba ? 'buz koy' : para.buz <= 0 && para.su <= 0 ? 'su ya da buz koy' : 'aç'); }
    else if (!sefer.kalkiyor && cantada()) { baslik = 'Malzeme çantan'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'takımını değiştir'; }
    else if (!sefer.kalkiyor && nesne() === 'hamur') { baslik = 'Hamur kovası'; alt = !yayli() ? 'Yaylı kurşun içindir' : (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (hamur.d > 0.9 ? 'çeşidi değiştir (' + hamur.ad.toLocaleLowerCase('tr') + ')' : `yaya sık (${yuzde(hamur.d)} dolu)`); }
    else if (!sefer.kalkiyor && nesne() === 'yem') { baslik = 'Yem kutun'; alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'aç'; }
    else if (salon.yazi()) { const y = salon.yazi(); baslik = y[0]; alt = y[1] && (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1]; }
    else if (mescitte(konum)) { baslik = 'Mescit'; alt = 'Kıble ' + kibleYonu(balik.tekne.h, bakis.yaw); }
    else if (!sefer.kalkiyor && mangalYakin()) { const y = mangal.yazi(); baslik = y[0]; alt = [y[1] && (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + y[1], y[2] && !dokunda() && `${kl ? 'Boşluk: ' : 'R2: '}${y[2]}`].filter(Boolean).join(' · ') || 'Bekle'; if (kol.bagli && kol.veri?.dokY !== undefined && mangal.evre === 'soguk') alt += ' · Yüzeyde ileri kaydır: çakmak'; }
    else if (!sefer.kalkiyor && dolapYakin()) { baslik = 'Buzdolabı'; alt = x ? (kl ? 'X: aç' : '✕: aç') : 'Dokun, aç'; }
    else if (!sefer.kalkiyor && tabelada()) { baslik = 'Namaz vakitleri: ' + sehirAdi(); alt = (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + 'şehri değiştir'; }
    else if (!sefer.kalkiyor && yayinYakin()) { const r = yayinYakin() === 'r'; baslik = r ? 'Radyo' : 'Televizyon'; const ne = r ? 'radyo kanalı seç' : 'kumandayı al'; alt = x ? (kl ? 'X: ' : '✕: ') + ne : 'Dokun, ' + ne; }
    else if (sefer.bagli && !limanAv()) { baslik = sefer.kalkiyor ? 'Kalkıyoruz' : 'Tekne bağlı'; alt = sefer.kalkiyor ? '' : acilir() ? x + 'denize açıl' : 'Küpeştede açık suya dön: olta at · Dümene geç: denize açıl'; }
    else if (sefer.donuyor) { baslik = 'İskeleye dönüyoruz'; alt = Math.round(sefer.uzak) + ' m'; }
    else if (sefer.yol && !dumen) { const y = sefer.yol; baslik = y.ad + ' yolunda'; alt = sureYaz(y.kalan / Math.max(6, gemiHiz) + 5); }
    else if (sefer.rota) { const h = sefer.hedef ?? [0, 0]; baslik = sefer.hedef ? 'Kaptan götürüyor' : 'Meraya gidiyoruz'; alt = Math.round(Math.hypot(balik.tekne.x - h[0], balik.tekne.z - h[1])) + ' m'; }
    else if (sefer.gidecek) { baslik = 'Oltalar toplanıyor'; alt = 'Sonra kaptan götürecek'; }
    else if (kaptanYakin()) kaptanYaz(x);
    else if (dumende() && bakis.pitch > -0.8 && Math.cos(bakis.yaw) > 0.7) { baslik = 'Dümen'; alt = oda.surucu ? oda.surucu + ' sürüyor' : izin.durum === 'demir' ? 'Irgat demiri çekiyor' : izin.durum === 'anahtar' ? 'Kaptan motoru çalıştırıyor' : (x ? (kl ? 'X: ' : '✕: ') : 'Dokun, ') + (izin.motor || sefer.suruyor ? 'geç' : 'kaptandan iste') + (x && kl && !oda.surucu && konsolda() ? ` · N: ${demirli ? 'demiri çek' : 'demir at'}` : ''); }
  }
  if (yemleme.nisan) { baslik = 'Yem at'; alt = `Basılı tut: halka uzar · bırak: at${dokunda() ? '' : ` · ${kl ? 'Esc' : '◯'}: vazgeç`}`; }
  if (menuAcik) baslik = alt = '';
  yazHtml('baslik', tusla(basHarf(telefonca(baslik))).replace(/^Kamışı (kaldır|indir)$/, (_, a) => kamisOk(a === 'kaldır')));
  yazHtml('alt', tusla(basHarf(telefonca(alt))));
  if (nesneTus ??= document.querySelector('#dokun .nesneTus')) { // telefon: baktığın eşyanın tek düğmesi
    const y = alt.startsWith('Dokun, ') && !arayuzAcik() && !yemleme.acik ? basHarf(alt.slice(7).split(' · ')[0]).replace(/^\p{Ll}/u, (h) => h.toLocaleUpperCase('tr')) : '';
    if (nesneTus.lastChild.textContent !== y) { nesneTus.lastChild.textContent = y; nesneTus.classList.toggle('yok', !y); document.body.classList.toggle('nesnede', !!y); }
  }
  $('durumKart').hidden = !baslik; $('durumKart').classList.toggle('dokunur', dokunda() && alt.startsWith('Dokun, '));
  const torba = yemleme.torba;
  skorCiz({ kova: yemleme.hak, torba: torba && Math.round(torba.kalan / torba.miktar * 100), siram: oda.siram });
  const yer = nokta()?.ad;
  const kursunYazi = kursunlu() ? `${secim.kursun} g (ideal ~${idealKursun(dipDerin(o.hal === 'bekle' ? yem.x : 0, o.hal === 'bekle' ? yem.z : 0))}) · ` : '';
  $('yemPanel').hidden = !seciciAcik || menuAcik;
  if (!$('yemPanel').hidden) {
    const h = yemDizi().map((k) => `<div class="yemKart${k === secim.yem ? ' secili' : ''}" data-yem="${k}"${para.yem(k) ? '' : ' style="opacity:.45"'}>${simge(k)}${yemAdi(k)}<b> ${para.yem(k) || 'yok'}</b></div>`).join('');
    if (h !== yemHtml) { $('yemListe').innerHTML = yemHtml = h; $('yemListe').querySelector('.secili')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    const sevenler = [...Object.keys(mera().balik), 'loligo'].filter((k) => TURLER[k].yem[secim.yem] >= 0.5).map((k) => TURLER[k].ad).join(', ');
    $('yemBoy').hidden = sahte(); if (!sahte()) yazHtml('yemBoy', para.yemBoy(secim.yem).map(([n, s], i) => `<button data-boy="${i}" class="${i === secim.yemBoy ? 'on' : ''}${n ? '' : ' yok'}">${YEM_BOY[i]}<small>${n ? `${n} · %${Math.round(s)}` : 'yok'}</small></button>`).join(''));
    yazdir('yemNot', (sevenler ? 'Seveni: ' + sevenler : 'Bu merada seveni az') + (dokunda() ? '' : ` · ←→ yem, ${kl ? 'R V' : '↑↓'} boy, ${kl ? 'Enter' : '✕'} tak`));
  }
  const igneYem = !['hazir', 'guverte', 'tuttun'].includes(o.hal) ? yemAdi(igneK()) : yemHazir() ? `${yemAdi(igneK())} · ${para.yem(igneK())}` + (!sahte() && (yemKalan < 0.85 || kanca() > 1) ? ' ' + igneAd() + (yemKalan < 0.85 ? ' ' + yuzde(yemKalan) : '') : igneTaze() < 50 ? ` (${tazeAd(igneTaze())})` : '') : 'İğne boş';
  {
    const ideal = kursunlu() ? idealKursun(dipDerin(o.hal === 'bekle' ? yem.x : 0, o.hal === 'bekle' ? yem.z : 0)) : 0, oran = secim.kursun / (ideal || 1);
    ekran.guncelle({ hal: halBar(), enerji, suYem: suYemi(), dh: denizAn(), h: balik.tekne.h, bak: balik.tekne.h + bakis.yaw, dumen, kiyi: sefer.bagli && karada(konum.x, konum.z), yem: igneK(), yemAd: yemAdi(igneK()), yemSay: sahte() ? 0 : para.yem(igneK()), bos: igneYem === 'İğne boş', kursun: ideal && secim.kursun, ideal, demir: demirli, kutuda: masada(), uygun: !ideal || (oran > 0.7 && oran < 1.6), hiz: Math.abs(gemiHiz) * 1.944, derin: dipDerin(), hedef: sefer.hedef ? Math.hypot(balik.tekne.x - sefer.hedef[0], balik.tekne.z - sefer.hedef[1]) : null, kol: kol.bagli });
    ayrinti.guncelle();
  }
  if (!acilis?.acik && (bildirimSure -= dt) < 0) yazdir('bildirim', '');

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
    yazHtml('kartFoto', dg(dokunda() ? 'Foto' : 'Fotoğraf', 'F', '▢')); yazHtml('kartOlc', dg(dokunda() ? (olculuyor ? 'Elde' : 'Ölç') : olculuyor ? 'Elde göster' : 'Metrede ölç', '→', '→')); yazHtml('kartBirak', dg(birakSor > zaman ? 'Emin misin?' : dokunda() ? 'Bırak' : 'Denize bırak', 'Tab', '△')); yazHtml('kartDevam', dg(tur.yenmez ? 'Denize bırak' : 'Buzluğa koy', 'Enter', '✕'));
    $('kartBirak').hidden = !o.kasa; $('kartBirak').classList.toggle('sor', birakSor > zaman);
  }

  const dolu = o.hal === 'hazir' && o.dolum > 0 && klavye.has('Enter');
  $('guc').hidden = !dolu;
  if (dolu) $('gucDolu').style.width = (1 - Math.abs((o.dolum * 0.8) % 2 - 1)) * 100 + '%';

  $('mucadele').hidden = o.hal !== 'cekim';
  if (o.hal === 'cekim') {
    const G = sinirla(o.gerilim, 0, 1);
    $('ibre').style.left = G * 100 + '%';
    $('dinc').style.width = o.dinc * 100 + '%';
    yazdir('mesafe', `Misina ${(o.ipYaz ?? Math.hypot(yem.x, yem.z, o.derin)).toFixed(1).replace('.', ',')} m · derinlik ${o.derin.toFixed(0)} m${sade() ? '' : ` · kalama ${yuzde(kalamaAyari)}${dokunda() ? '' : ` (${kl ? 'Q/E' : 'yön ← →'})`}`}`);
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
  yazdir('ham', hamAcik && v ? `jiroskop ${v.gx.toFixed(0)} ${v.gy.toFixed(0)} ${v.gz.toFixed(0)} · ivme ${v.ax.toFixed(2)} ${v.ay.toFixed(2)} ${v.az.toFixed(2)} · eğim ${egim.toFixed(0)} yatış ${yatis.toFixed(0)}` : '');
}

// ---------- kol bağlantısı ----------
async function baglan(sor) {
  try {
    if (!(await kol.baglan(sor))) return;
    $('durum').textContent = 'DualSense bağlı (' + (kol.bluetooth ? 'Bluetooth' : 'USB') + ')';
    $('baglan').hidden = true; return true;
  } catch (e) { $('durum').textContent = telKol.engel() || e.message; return e; }
}
$('baglan').onclick = () => { S.sesAc(); baglan(true); $('baglan').blur(); };
baglan(false);
navigator.hid?.addEventListener('connect', () => { if (!kol.aygit?.opened) baglan(false); }); // izin verilmiş kol yeniden açılınca kendiliğinden bağlanır
navigator.hid?.addEventListener('disconnect', (e) => {
  if (e.device !== kol.aygit) return;
  kol.aygit = null; kol.veri = null;
  $('durum').textContent = 'Kol bağlantısı koptu';
  $('baglan').hidden = false;
});
addEventListener('pagehide', () => kol.sustur());

// ---------- döngü ----------
meraKur();
let once = performance.now(), zaman = 0, kare = 0, olcum = once;
let isSure = 0, yavasNeden = ''; // kare başına işlemcide geçen süre: yavaşlığın sebebini ayırır
let kisSay = 0, kisBek = 0, azKare = false, dusuk = 0, uyardi = false;
let isinSon = once + 8000; // kademe değişince programlar derlenir: o birkaç saniyenin yavaşlığı cihazın hızı sayılmaz
function akicilik(simdi) {
  if (simdi < isinSon) { olcum = simdi; kare = isSure = 0; return; }
  if (simdi - olcum > 5000) { olcum = simdi; kare = isSure = 0; return; } // sekme arkadaydı
  if (++kare < 2 || simdi - olcum < 2000) return;
  const fps = kare * 1000 / (simdi - olcum);
  if (fps < 4) { kare = isSure = 0; olcum = simdi; return; } // pencere örtülü ya da arkada: cihaz yavaş değil, tarayıcı çizdirmiyor
  const isMs = isSure / kare, sinirK = Math.min(60, cizSinir || 60); isSure = 0;
  yavasNeden = fps > sinirK * 0.8 ? '' : isMs > 600 / fps ? 'işlemci yetişmiyor' : 'ekran kartı yetişmiyor';
  kare = 0; olcum = simdi;
  azKare = fps < 50;
  cizici.domElement.dataset.fps = fps.toFixed(0) + ' @' + olcek.toFixed(2);
  $('kareSay').hidden = !grafik.kare;
  if (grafik.kare) $('kareSay').textContent = `${fps.toFixed(0)} kare · ${grafik.ozelMi ? 'Özel' : grafik.d.ad} · ${cizici.domElement.width}×${cizici.domElement.height}${yavasNeden && ` · ${yavasNeden}`}`;
  // oyuncu seçmediyse ve uzun süre çok takılırsa Çok düşük'e iner; seçtiyse yalnız bir kez haber verir. Balıkla uğraşırken dokunmaz
  // önce çözünürlük geçici olarak iner, rahatlayınca geri çıkar
  if (ayar.otoCoz !== 0 && !menuAcik) {
    const hedef = Math.min(60, cizSinir || 60);
    kisSay = fps < hedef * 0.75 ? Math.max(1, kisSay + 1) : fps > hedef * 0.93 ? Math.min(-1, kisSay - 1) : Math.min(0, kisSay + 2);
    if (kisSay >= 3 && grafik.kis > 0.7) { grafik.kis = grafik.kis > 0.9 ? 0.85 : 0.7; kisSay = 0; kisBek = simdi + 60000; boyutla(); return; }
    if (kisSay <= -15 && grafik.kis < 1 && simdi > kisBek) { grafik.kis = grafik.kis < 0.8 ? 0.85 : 1; kisSay = 0; boyutla(); return; }
    if (grafik.kis > 0.7 && fps < hedef * 0.75) return;
  }
  if (uyardi || menuAcik || grafik.seviye === 1 || ['vurdu', 'cekim', 'kaldir', 'guverte'].includes(o.hal)) { dusuk = 0; return; }
  dusuk = fps < Math.min(grafik.secili ? 25 : dokunur() ? 45 : 34, (cizSinir || 60) * 0.8) ? dusuk + 1 : 0;
  if (dusuk < 4) return;
  dusuk = 0; uyardi = true;
  if (grafik.secili) { bildir(`Oyun takılıyor: ${yavasNeden || 'bilgisayar yoğun'}. ${yavasNeden.startsWith('ekran') ? 'Ayarlar > Görüntü\'den çözünürlüğü ya da kaliteyi düşürebilirsin.' : 'Açık başka programları kapat ya da Ayarlar > Görüntü\'den bir kademe düşür.'}`, 6); return; }
  uyardi = false; grafik.oto = Math.max(1, grafik.seviye - (fps < 25 ? 3 : fps < 35 ? 2 : 1)); grafik.olcum = OLCUM; grafik.otoGpu = grafik.gpu; grafik.sakla();
  grafikUygula(grafik.oto, true, true); bildir(`Oyun takılıyordu, grafik kalitesi ${grafik.d.ad} yapıldı. Ayarlar > Görüntü'den değiştirebilirsin.`, 4);
}
const AT_SIMGE = { SAT: 'balik', BUZ: 'kova', 'DÜKKÂN': 'makara', 'GİYİM': 'canta', BESLE: 'sardalya', KAHVE: 'kupa', 'AÇIL': 'dumen', 'YANAŞ': 'capa', 'KEPÇE': 'kepce', 'TEKNEYE AL': 'kaldir', TUT: 'balik', 'YEM TAK': 'kurt' };
function grafikUygula(n, modelDe = true, yumusak = false) {
  if (yumusak) grafik.tutar(); else grafik.tut = null;
  isinSon = performance.now() + 8000; grafik.seviye = n; grafik.yenile(); islakYok.v = !!grafik.d.sinir && dokunur();
  boyutla(); dunya.grafikUygula();
  if (modelDe && dunya.insanlar.yenile()) oda.yenile();
}
// "Bana uygun olanı bul": tekneye bakan ağır sahneyi kısa süre çizip bu bilgisayarın rahat kaldırdığı seviyeyi bulur
let olcuyor = false; // ölçerken oyun çizimi durur, hesap sürer
async function grafikOlc(oto = false) {
  if (olcuyor) return {};
  olcuyor = true;
  try { return await (oto ? otoOlc() : grafikOlc2()); } finally { olcuyor = false; olcum = performance.now(); kare = dusuk = 0; }
}
function olcucu() {
  const gl = cizici.getContext(), nk = new Uint8Array(4), bekle = () => new Promise((r) => setTimeout(r, 30));
  const bak = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.05, 6000); bak.position.set(0, GOZ, 4.5); bak.rotation.set(-0.15, 0, 0);
  return async (n) => {
    grafikUygula(n, false);
    const say = (k) => { const t = performance.now(); for (let i = 0; i < k; i++) { dunya.guncelle(0, zaman); cizici.render(sahne, bak); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, nk); } return (performance.now() - t) / k; };
    say(1); if (say(1) > 90) return 999; // çok yavaş: uzatmadan geç
    say(4); await bekle(); // ilk kareler gölge ve gölgelendirici hazırlığıyla yavaştır, sayılmaz
    const l = [];
    for (let i = 0; i < 4; i++) { l.push(say(4)); await bekle(); }
    return Math.min(...l);
  };
}
// 20 kademede en çok 5 ölçüm: aralığı ikiye böler. pay: teknede dört kişi, balık ve ısınma için bırakılan boşluk
async function kademeBul(ilk, ust, sinir) {
  const sure = olcucu(), ms = {}; let alt = 1, en = ust, n = Math.min(ilk, ust);
  while (alt <= en) { ms[n] = await sure(n); if (ms[n] <= sinir(n)) { alt = n + 1; } else en = n - 1; n = (alt + en + 1) >> 1; }
  return [Math.max(1, alt - 1), ms];
}
const msSinir = (pay) => (n) => 1000 / (SEVIYELER[n].sinir || 60) * pay; // 30 kare sınırlı kademe 33 ms'e kadar olur
const dokunur = () => document.body.classList.contains('dokun');
const sinirda = (n, ms, sinir) => (n > 1 && ms[n] > sinir(n) * 0.8 ? n - 1 : n); // sınırdaki cihaz bir alt kademede kalır
async function otoOlc() {
  // telefon ve tablet ısınınca yavaşlar, işlemcisi de zayıftır: daha geniş pay. Belleği az cihaz üst kademelere hiç çıkmaz
  const dokunan = dokunur(), bellek = navigator.deviceMemory ?? 8, sinir = msSinir(dokunan ? 0.5 : 0.6);
  const [bulunan, ms] = await kademeBul(dokunan ? 6 : 8, !dokunan ? EN_COK : bellek <= 2 ? 5 : bellek <= 4 ? 9 : 14, sinir);
  let n = sinirda(bulunan, ms, sinir);
  if (grafik.oto && grafik.otoGpu === grafik.gpu) n = Math.min(n, grafik.oto + (grafik.olcum < 3 ? 3 : 2)); // eski sürümde çizim hatası yüzünden inmiş olabilir. Daha önce takılıp inmişse birden yükselmez
  if (grafik.secili) n = grafik.secili; // ölçerken oyuncu seçtiyse onunki geçerli
  else { grafik.oto = n; grafik.otoGpu = grafik.gpu; grafik.olcum = OLCUM; grafik.sakla(); }
  grafik.kis = 1; grafikUygula(n); once = performance.now();
  return ms;
}
async function grafikOlc2() {
  const eski = grafik.seviye;
  grafik.coz = 0; grafik.kis = 1; grafik.ozelSil();
  const sinir = msSinir(dokunur() ? 0.55 : 0.75), [bulunan, ms] = await kademeBul(dokunur() ? 8 : 12, EN_COK, sinir), n = sinirda(bulunan, ms, sinir);
  grafik.secili = n; grafik.sakla(); grafik.seviye = eski; grafikUygula(n);
  once = performance.now();
  return ms;
}
async function ilkOlcum() {
  if (grafik.yazilim) bildir('Tarayıcı ekran kartını kullanmıyor, oyun çok kasar. Chrome > Ayarlar > Sistem > "Grafik hızlandırmayı kullan" seçeneğini aç, sonra Chrome\'u yeniden başlat.', 20);
  if (grafik.otoGerek && !document.hidden) await otoDene(); else otoDene();
}
let acilis = null;
const baglanti = baglantiKur({ bulut, bildir: (m, s) => bildir(m, s), odada: () => oda?.acik });
async function otoDene() {
  if (!grafik.otoGerek) return;
  if (document.hidden || olcuyor || o.hal !== 'hazir') { setTimeout(otoDene, 3000); return; }
  await grafikOlc(true);
  if (!grafik.secili) bildir(`Grafik cihazına göre ayarlandı: ${grafik.d.ad}. Ayarlar > Görüntü'den değiştirebilirsin.`, 5);
  ayarPen?.ciz();
}
// ---------- güncelleme ve kaldığın yerden devam ----------
let meraBekle = null; // balıktayken gelen mera değişikliği, balık alınınca uygulanır
let ayarPen = null; // ayarlar penceresi, oda kurulduktan sonra dolar
// oda kaydı silinmeden önce saklansın diye odadan önce dinler
const devamYaz = () => devamSakla({ olta: elBos ? 0 : 1, hak: 16, kayit: 1, kat: konum.kat || 0, x: konum.x, z: konum.z, yaw: bakis.yaw, pitch: bakis.pitch, dumen: dumen && (!oda.acik || oda.kisiler.length < 2) ? 1 : 0, bindi: oda.acik, tek: !oda.acik && $('oda').hidden, tekne: [balik.tekne.x, balik.tekne.z, balik.tekne.h], demirli, bagli: sefer.bagli, rota: oda.acik && oda.kisiler.length > 1 ? '' : sefer.rota, yore: sefer.yore });
addEventListener('pagehide', devamYaz);
setInterval(() => { if (meraBekle && !balikta()) { meraBekle = null; oda.meraYakala(); } turBak(); }, 500);
// tür değişince balıklar yeni kurala göre yeniden dizilir; oltasında balık olan önce onu alır
function turBak() { if (gercek() === (ayar.tur === 1) || balikta() || o.hal === 'ucus') return; const y = balik.yerler; meraKur(); balik.yerlerAl(y); oltaTopla(); avsiz = 0; bildir(gercek() ? 'Oyun türü: Gerçek. Süreler, boylar ve kaçışlar denizdeki gibi.' : 'Oyun türü: Keyif.', 4); }
const guncel = guncelleKur({ mesgul: () => balikta() || olcuyor || o.hal === 'ucus', hazirlan: () => { devamYaz(); removeEventListener('pagehide', devamYaz); oda.yenilemeyeHazirlan(); }, degisti: () => ayarPen?.ciz(), kol: () => kol.bagli });
// ---------- çok oyunculu oda ----------
let saat = null;
const oda = odaKur({
  sozSoyle: (id) => sozSoyle(id), bindi: (sessiz) => acilis?.biniyor(sessiz), internet: (v) => baglanti.haber(v), bekleyenBalik: () => bulut.sirada, dumende: () => dumen, mesgul: () => balikta() || o.hal === 'ucus',
  saat: () => saat,
  sesDegisti: () => ayarPen?.ciz(), ayarlarAc: () => ayarlarAc(true), yeniSurum: () => guncel.haber(),
  sahne, bildir, tekne: dunya.tekne,
  secenekler: () => ({
    mera: Object.entries(MERALAR).map(([k, m]) => [k, m.ad]),
    akinti: AKINTI.map((a, i) => [i, a]), ruzgar: RUZGAR.map((a, i) => [i, a]), zorluk: ZORLUK.map((a, i) => [i, a]), gok: GOK.map((a, i) => [i, a]), tur: TUR.TUR_AD.map((a, i) => [i, a]),
  }),
  ayarlar: () => ({ mera: secim.mera, akinti: ayar.akinti ?? 0, ruzgar: ayar.ruzgar ?? 4, zorluk: ayar.zorluk, gok: ayar.gok ?? 0, tur: ayar.tur ?? 0, sev0: sevTemiz(ayar.sev0), sev1: sevTemiz(ayar.sev1) }),
  uygula: (a) => {
    const n = (v, son) => sinirla(Math.round(Number(v)) || 0, 0, son);
    Object.assign(ayar, { akinti: n(a.akinti, AKINTI.length - 1), ruzgar: n(a.ruzgar, RUZGAR.length - 1), zorluk: n(a.zorluk, 2), gok: n(a.gok, GOK.length - 1), tur: n(a.tur, 1), sev0: sevTemiz(a.sev0), sev1: sevTemiz(a.sev1) });
    if (Object.hasOwn(MERALAR, a.mera) && a.mera !== secim.mera) {
      if (balikta()) { if (meraBekle !== a.mera) bildir(`Tekne ${MERALAR[a.mera].ad} merasına geçiyor. Balığını al, sonra sen de geçersin.`, 5); meraBekle = a.mera; return; }
      meraBekle = null; bakilan = a.mera;
      secim.mera = a.mera; meraKur(); if (bekleyenYerler?.mera === a.mera) balik.yerlerAl(bekleyenYerler.yerler); bekleyenYerler = null; birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false });
      gemiHiz = 0; tekneHedef = null; if (!sefer?.bagli) yoreyeGir(sefer?.yol?.girdi ? sefer.girisYeri() : { x: 0, z: 0, h: 0 });
    }
    if (menuAcik && menuTur === 'av') menuCiz();
  },
  otur: (yer) => {
    const kiyi = sefer?.bagli && yer, [x, z] = kiyi ? KARA_YER(Math.max(0, YERLER.indexOf(yer))) : yer ?? YERLER[Math.max(0, oda.yerim ?? 0)];
    sandalye.kalk(); sandalye.birak();
    Object.assign(konum, { x, z, kat: 0 });
    bakis.yaw = kiyi ? (kara.ters ? Math.PI : 0) : x < 0 ? Math.PI / 2 : -Math.PI / 2; basYaw = 0;
    if (dumen) { dumen = false; oda.dumenBirak(); }
    if (!['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal)) { birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false }); }
  },
  durumAl: () => {
    const u = olta.uc, suda = ['suzul', 'bekle', 'vurdu', 'cekim'].includes(o.hal);
    return {
      kd: diyalog.acik ? 1 : 0,
      x: dumen ? 0 : konum.x, z: dumen ? DUMEN.goz : konum.z, yaw: bakis.yaw, uc: [u.x, u.y, u.z], yem: suda && D.su ? D.giris : [yem.x, Math.min(0, yem.y), yem.z], suda,
      kg: kayit.ozet().bugunKg, adet: kayit.ozet().bugunAdet, ea: para.liste.length, ek: Math.round(para.toplamKg() * 10) / 10, elde: o.hal === 'tuttun' && o.balik ? `${o.balik.ad} ${o.balik.kilo.toFixed(2)} kg!` : '',
      mk: zaman - kalamaAn < 0.25 ? 2 : o.sariyor ? 1 : 0, ...gorunen(suda),
    };
  },
  bagli: () => sefer.bagli,
  kaptanAl: () => (oda.acik && kaptanBende() ? dunya.insanlar?.kaptan.haber() : null),
  tekneAl: () => [balik.tekne.x, balik.tekne.z, Math.atan2(Math.sin(balik.tekne.h), Math.cos(balik.tekne.h)), gemiHiz, demirli],
  tekneUygula: (x, z, h, hiz, dem, bag) => { sefer.tekneHaberi(bag); if (zaman - tekneEl < 1.5) return; tekneHedef = { x, z, h }; gemiHiz = hiz; demirli = dem; },
  sandalyeAlindi: (no) => sandalye.cakisti(no), tus: () => (kol.bagli ? 'kol' : ''),
  muzikGeldi: (id, v) => yayin.muzik.al(id, v),
  olanlar: () => [['k', meraHaber()], ['k', sandalye.hepsi()], ['k', sefer.haber()], ['k', izin.haber()], ['k', kira.haber()], ['k', hasar.haber()], ['k', yayin.haber()], ['k', yayin.usbHaber()], ['k', mangal.haber()], ...(sofra.say ? [['k', sofra.haber()]] : []), ['k', sus.haber()], ...yemleme.torbalar()],
  olayGeldi: (kim, y, ad) => {
    if (y.ne === 'mera') return y.mera && y.mera !== secim.mera ? void (bekleyenYerler = y) : balik.yerlerAl(y.yerler);
    if (y.ne === 'bk') return balik.ortak.geldi(kim, y);
    if (y.ne === 'san') return sandalye.geldi(y.l);
    if (y.ne === 'kepceTut') return yardim.geldi(kim, y, ad);
    if (y.ne === 'dolas' || y.ne === 'cozul') return dolas.geldi(kim, y, ad);
    if (y.ne === 'kovam') return void (Array.isArray(y.b) && dostKova.set(kim, { b: y.b.slice(0, 6).filter((f) => Array.isArray(f) && Object.hasOwn(TURLER, f[0]) && Number.isFinite(f[1])).map(([t, c]) => [t, Math.max(3, Math.min(200, c))]), d: Math.max(0, Math.min(1, +y.d || 0)), ...(Number.isFinite(y.k) ? { k: Math.max(0, Math.min(200, y.k)), z: y.z ? 1 : 0 } : {}), q: kutuOku(y.q) }));
    if (y.ne === 'sefer') return y.t === 'cift' ? undefined /* eski sürümün ikinci demiri: yok sayılır */ : y.t === 'kira' ? kira.geldi(y, ad) : y.t === 'izin' ? izin.geldi(y, ad) : y.t === 'sahil' ? sahil.geldi(y, ad) : y.t === 'uyku' ? void (y.c ? y.i === 'cay' && oda.acik && kaptanBende() && dunya.insanlar.kaptan.dene('cay', zaman) : kaptaniUyandir('', false)) : y.t === 'kapi' ? kapiVer(!!y.v, false, ad ?? 'Biri') : y.t === 'hasar' ? hasar.geldi(y, ad) : y.t === 'yayin' ? yayin.geldi(y, ad ?? 'Biri') : y.t === 'usb' ? yayin.usbGeldi(y) : y.t === 'mangal' ? mangal.geldi(y, ad ?? 'Biri') : y.t === 'sofra' ? sofra.geldi(y, ad ?? 'Biri') : y.t === 'asci' ? asci.geldi(y) : y.t === 'el' ? oda.isaretVer(kim, y.i) : y.t === 'yaris' ? yarisma.geldi(kim, y, ad) : y.t === 'mezat' ? mezatHaber(y, ad ?? 'Biri') : y.t === 'sus' ? sus.geldi(y, ad ?? 'Biri') : y.t === 'yem' ? yemPay.geldi(kim, y, ad) : sefer.geldi(kim, y, ad);
    if (y.ne === 'kaptan') { const l = (Array.isArray(y.s) ? y.s : []).filter((i) => typeof i === 'string' && metin(i)).slice(0, 3); if (l.length && !(balikta() && savasSozu(l[0]))) { bekleyenSoz = { l, an: zaman, kes: !!y.k && !balikta(), ad: savasSozu(l[0]) ? ad : '' }; bekleyenSozIzle(); } return; }
    if (y.ne === 'temas') { const s = temas.disaridan(y, bakis.yaw, ad ?? 'Biri'); return s ? bildir(s, 2) : undefined; }
    if (y.ne === 'mico') return; // 339 ve öncesinin yardımcısı
    if (y.ne === 'demir') { demirli = !!y.v; tekneEl = zaman; return bildir(`${y.k ? 'Kaptan' : ad ?? 'Biri'} ${demirli ? 'demir attı.' : 'demiri aldı, tekne sürükleniyor.'}`, 3); }
    if (y.ne === 'oyun') return salon.geldi(kim, y, ad);
    if (y.ne !== 'liman') return yemleme.disaridan(kim, y);
    yemleme.doldur(); // eski sürümden "limana dön": tekne yerinde kalır, kova dolar
  },
});
// teknenin yerini hesaplayan kişiden saniyede 10 kez alırız: aradaki kareleri yumuşat
// arkadaşların göreceği takım: hal, gerilim, renkler, yemin gerçek yeri, balık ve kepçe
function gorunen(suda) {
  const y = (x) => Math.round(x * 100) / 100, b = o.balik, f = b?.model, r = f?.rotation;
  const h = dumen ? 6 : { bekle: 1, vurdu: 1, suzul: 1, cekim: 2, kaldir: 3, guverte: 4, tuttun: 5 }[o.hal] ?? 0, kn = kepceNerede();
  const gorunur = f && (h >= 3 && h < 6 || (h === 2 && b.y > -2.2)), n = h === 2 || h === 3 ? [yem.x, yem.y, yem.z] : suda && D.su ? D.giris : [D.x, D.y, D.z];
  return {
    h, ge: Math.round(sinirla(o.gerilim || 0, 0, 1) * 20) / 20, mr: ipRengi(misina(), olta.hat.f?.L ?? 0), kr: kamis().blank, kk: secim.kamis, mn: secim.makine, mi: secim.misina, sm: secim.takim === 'samandira' ? 1 : 0, ye: n.map(y),
    bo: h === 0 && oltaGizli() ? 1 : 0, ol: oltalik ? [y(oltalik.x), y(oltalik.z), oltalik.yon] : 0, b: gorunur ? [b.id, y(b.olcek), y(b.x), y(b.y), y(b.z), y(b.aci), y(h === 5 ? 0 : r.x), y(h === 5 ? Math.PI / 2 : r.z)] : 0, ...(gorunur && (h === 5 ? o.sira?.length : katar.n) ? { be: h === 5 ? o.sira.map((e) => [e.id, y(e.boy / 100), y(b.x), y(b.y), y(b.z), 0, 0, y(Math.PI / 2)]) : katar.liste.filter((e) => e.model).map((e) => [e.id, y(e.olcek), y(e.x), y(e.y), y(e.z), y(e.aci), y(e.model.rotation.x), y(e.model.rotation.z)]) } : {}), kp: kn ? [y(kn.x), y(kn.y), y(kn.z)] : 0, kh: kepcelik() ? 1 : 0, ky: kn && o.yardim || 0, cz: dolas.kim ? (dolas.tut ? 2 : 1) : 0, sn: sandalye.durum(), kv: kovam.durum(), ka: konum.kat || 0, eg: egil.ac ? 1 : 0, yt: salon.yatak,
  };
}
balik.ortak.bagla({ kimlik: oda.kimlik, uyeler: () => oda.balikcilar, yolla: (y) => oda.olay(y), durum: (id) => oda.durumu(id) }, Object.keys(TURLER));
// iki kişi aynı anda aynı balığa yem uzattıysa odaya önce binen alır; oltadaki balık bırakılmaz
balik.cakisma = (b, kim) => { const l = oda.balikcilar.map((k) => k.id); if (o.balik !== b || o.hal !== 'bekle' || l.indexOf(kim) > l.indexOf(oda.kimlik)) return false; o.balik = null; o.yak = null; o.ilgi = 0; o.dizi = null; return true; };
let tekneHedef = null, tekneEl = -10; // tekneEl: demire ya da limana en son dokunulan an; o sırada yolda olan eski haber sayılmaz
function tekneIzle(dt) {
  if (oda.yonetir) tekneHedef = null;
  if (!tekneHedef) return;
  const t = balik.tekne, { x, z, h } = tekneHedef;
  const k = !acilis?.acik && Math.hypot(x - t.x, z - t.z) < 15 ? Math.min(1, dt * 8) : 1;
  const dX = (x - t.x) * k, dZ = (z - t.z) * k, dh = Math.atan2(Math.sin(h - t.h), Math.cos(h - t.h)) * k;
  if (Math.abs(dX) + Math.abs(dZ) + Math.abs(dh) < 1e-4) return;
  // yavaş sürüklenmede takım suda yerinde kalır (yöneticideki gibi); tekne yol alırken takım ve balık tekneyle gelir
  const yavas = k < 1 && Math.hypot(dX, dZ) < 1.2 * dt, b = yavas ? null : o.balik, sakli = b && { x: b.x, z: b.z, aci: b.aci, hedef: b.hedef };
  const f = balik.kaydir(dX, dZ, dh); dunya.kaydir(t);
  if (yavas) { olta.hat.kaydir(f); if (o.hal === 'bekle' || o.hal === 'vurdu') [yem.x, yem.z] = f(yem.x, yem.z); }
  if (b) Object.assign(b, sakli);
}
kira = kiraKur({ gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, uygula: (t) => { dunya.tekneBoya(t); hasar?.ciz(); } });
hasar = hasarKur({ tekne: dunya.tekne, gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, tekneNe: () => kira.k, yonetir: () => oda.yonetir, bagli: () => !!sefer?.bagli, ses: (g) => S.carpma(g) }); hasar.ciz(); kira.baslat(); setTimeout(kira.baslat, 9000);
sefer = seferKur({
  hizK: () => kira.t.hiz * hasar.guc, carpti: (dX, dZ, dh, v) => { const yer = dunya.carpmaYeri({ x: balik.tekne.x + dX, z: balik.tekne.z + dZ, h: balik.tekne.h + dh }), sert = Math.min(1, v / 4); if (yer.pay > 0 && hasar.carp(yer, sert, zaman, { s: sert, o: 1 })) { S.carpma(sert); bildir(`Kaptan tekneyi çarptı. Tekne %${Math.round(hasar.d)}`, 3); } },
  oda: () => oda, balik, dunya, konum, bakis, bildir, S, mera: () => secim.mera, oynat: tekneOynat, kol: () => kol.bagli,
  hiz: (v, d) => { if (v !== undefined) { gemiHiz = v; donHizi = d ?? 0; } return gemiHiz; },
  dumende: () => dumen, dumenBirak: () => { if (dumen) { dumen = false; oda.dumenBirak(); } }, demir: (v) => { demirli = v; tekneEl = zaman; },
  // açıkta, pusun içinde yeni yörenin suyuna girilir; oltada balık varsa beklenir
  meraDegis: (id, yer) => {
    if (balikta() || pusS < 0.93) return false;
    const v = gemiHiz; secim.mera = bakilan = id; secimSakla(); meraKur(); yoreyeGir(yer()); gemiHiz = v; if (menuAcik && menuTur === 'av') menuCiz(); oda.yay(); return true;
  },
  dumenci: () => { const k = dunya.insanlar.kaptan; return !!dumen || !!oda.surucu || (k.is === 'dumen' && k.isT >= 0.7); },
  oltaBos: () => o.hal === 'hazir', oltaTopla, kaptan: (id) => { if (kural.sor(id) && kaptanSes.soyle(id, true)) kural.soylendi(id); },
  otur: (yer) => { const n = Math.max(0, oda.yerim ?? 0); sandalye.kalk(); sandalye.birak(); [konum.x, konum.z] = yer ? [yer[0] - (n % 3) * 0.5, yer[1] + Math.floor(n / 3) * 0.6] : YERLER[n]; },
  ayaga: () => { sandalye.kalk(); sandalye.birak(); },
  degisti: () => { if (['suzul', 'bekle', 'vurdu', 'ucus'].includes(o.hal)) oltaTopla(); if (sefer?.bagli) { yemleme.mera(); if (dumen) { dumen = false; oda.dumenBirak(); } } else if (oda.acik && oda.yonetir) oda.olay(meraHaber()); if (menuAcik && menuTur === 'av') menuCiz(); },
});
const sahil = sahilKur({ oda: () => oda, balik, dunya, bakis, bildir, S, mera: () => secim.mera, sefer: () => sefer, dumende: () => dumen, para, titret, cezaGel: () => { if (o.hal === 'hazir' && !dumen && !menuAcik && !arayuzAcik() && !onay.acik) telefon.ac('ceza'); }, oltaBos: () => o.hal === 'hazir', oltaTopla,
  de: (l, h = true) => { if (kaptanDuyulur(3)) kaptanDe(l, h); else if (h && oda.acik) oda.olay({ ne: 'kaptan', s: l }); }, uyuyor: () => kaptanUyuyor(), uygun: () => !menuAcik && !diyalog.acik && !hal.acik,
  herkesBos: () => o.hal === 'hazir' && (!oda.acik || oda.kisiler.every((k) => { const d = k.id === oda.kimlik ? null : oda._.durumlar.get(k.id); return !d || d.h === 0 || d.h === 6; })), tus: () => (dokunda() ? '' : kol.bagli ? 'Create' : 'K') });
const izin = izinKur({
  oda: () => oda, bagli: () => sefer.bagli, yolda: () => sefer.suruyor || !!sefer.gidecek, demirli: () => demirli, yukarida: () => zincir.asagi === false && !zincir.h, hiz: () => gemiHiz,
  demir: (v) => { demirVer(v, true); demirBen = false; bildir(v ? 'Irgat demiri bırakıyor.' : 'Irgat demiri çekiyor.', 2.5); }, kaptan: () => dunya.insanlar.kaptan, dumende: () => dumen, birak: () => { if (dumen) { dumen = false; oda.dumenBirak(); } },
  de: (l) => { if (kaptanDuyulur(3)) kaptanDe(l); }, bildir, mars: () => S.mars(), sustur: () => S.motorSus(),
});
const gorev = gorevKur({ bildir: (m, s) => bildir(m, s), S }), gezi = geziKur({ bildir: (m, s) => bildir(m, s), S, seviye: (s) => bildir(`Seviye ${s}: ${unvan(s)}!`, 5) });
const baba = babaKur({ bildir: (m, s) => bildir(m, s), S, seviye: (s) => bildir(`Seviye ${s}: ${unvan(s)}!`, 5), koy: (n) => balik.babaKoy(n), kaldir: (n) => balik.babaAl(n) });
if (deneme) { deneme.gorev = gorev; deneme.gezi = gezi; deneme.baba = baba; }
// kovadaki balığı eline alıp göstermek: tutulmuş balıkla aynı kart, arkadaşlar da elinde görür
function kovadanGoster(f) {
  if (o.hal !== 'hazir') return 'Önce oltanı topla.';
  if (dumen || sefer.suruyor || sefer.kalkiyor) return 'Yolda balık çıkarılmaz.';
  if (karada(konum.x, konum.z) && !para.posette(f.no) && !(kovam.yakin && para.yerler()[para.liste.indexOf(f)] === 'kova')) return 'Bu balık teknede, buzlukta.';
  if (kovam.elde) kovam.birak(true);
  const b = balik.goster(f.t, f.kg, Math.round(boyCm(f.t, f.kg)), tamAd(f));
  Object.assign(o, { balik: b, kasa: f, ilkKez: false, yeniRekor: false, puan: 0, sira: [], takimda: 1 }); birakSor = 0; birakIste = false; bakHedef = -0.17; S.cirpinti(0.12, 0); gec('tuttun', { gerilim: 0 });
}
const posetOlur = () => (karada(konum.x, konum.z) && !kovam.yakin ? 'Buzluğun yanında değil. Önce tekneye geç.' : '');
hal = halKur({ kovaYakin: () => kovam.yakin, goster: kovadanGoster, posetOlur, haber: (y) => { if (oda.acik) oda.olay({ ne: 'sefer', t: 'mezat', ...y }); }, gezi, baba, esnaf, takimAc: () => menuAc(true), esya: () => [
  { k: 'kova', s: 'kova', ad: 'Yemleme kovası', deger: kovaKg(yemleme.hak), not: 'İskelede yemci doldurur', oran: yemleme.hak / yemleme.dolu },
  { k: 'kamis', s: 'olta', ad: 'Kamış', deger: kamis().ad, not: EK.halAdi(para.parca('kamis', secim.kamis).d) + ' · değiştirmek için seç', oran: para.parca('kamis', secim.kamis).d / 100, takim: true },
  { k: 'makine', s: 'olta', ad: 'Makine', deger: makine().ad, not: `${EK.halAdi(para.parca('makine', secim.makine).d)} · ${EK.bakimAdi(para.parca('makine', secim.makine).b)}`, oran: para.parca('makine', secim.makine).d / 100, takim: true },
  { k: 'misina', s: 'olta', ad: 'Misina', deger: misina().ad, not: `Makarada ${ipM()} m sarılı`, oran: Math.min(1, ipM() / 300), takim: true },
  { k: 'igne', s: 'igne', ad: 'İğne', deger: cengel().ad, not: `Çantanda ${para.stok('igne', secim.igne)} iğne, ${para.stok('kostek', secim.kostek)} köstek`, takim: true },
], nedenTakilmaz: () => (o.hal === 'hazir' ? CANTA_UZAK : 'Olta sudayken değişmez, önce topla.'), konum, bakis, bildir, S, kol: () => kol.bagli, dokun: () => dokunda(), yemYap: (n, tur) => (tur ? yemleme.ekle(n, tur) : yemleme.dograndi(n)), yemYer: () => yemleme.yer, yemStok: () => para.kova, hasar, birak: denizeBirak, besle: (kim, l) => { dunya.kiyi?.pati.besle(kim, l); S.carpma(0.04); gorev.olay('pati'); if (kim === 'kedi') { S.miyavla(1); kaptanDe2('kedi', 4, { gec: 1.2, ara: 8 }); } else S.havla(1); }, gorev, takili: (t) => secim[t], tak: takTak, bagli: () => sefer.bagli, sefer: () => sefer, kira });
function mezatHaber(y, ad) { const a = TURLER[y.b]?.ad.replace(/ \(.*/, '').toLocaleLowerCase('tr'), kg = +y.kg, t = Math.round(+y.tl); if (a && kg > 0 && kg < 400 && t > 0 && t < 1e7) { bildir(`${ad} mezatta ${kg.toFixed(2).replace('.', ',')} kg ${a} sattı: ${t.toLocaleString('tr')} TL`, 5); S.para(); } }
const birakFare = () => document.exitPointerLock?.();
const harita = haritaKur({ bilgi: () => ({ meraId: secim.mera, mera: mera(), tekne: balik.tekne, carpma: dunya.carpma, engel: dunya.engel, filo: dunya.filo.liste, hedef: sefer.hedef, bagli: sefer.bagli, yol: sefer.yol, hiz: 11 * kira.t.hiz, aranan: secim.hedef }), yogunluk: (gen) => balik.yogunluk(gen), gecenler: () => balik.gecenler(), git: (x, z) => kaptanaGoster(x, z), gec: yoreyeGit, S, kol: () => kol.bagli });
function yoreyeGit(m) {
  const ne = sefer.gec(m); if (ne) return void (karada(konum.x, konum.z) ? bildir('Önce tekneye bin, dümeni kaptana bırak.', 3) : kaptanDe(ne));
  bildir(`Yolumuz ${yoreAd(m)}, yaklaşık ${sureYaz(yolSuresi(secim.mera, m, 11 * kira.t.hiz))}.`, 4.5);
}
let pusS = 0;
function haritaAc() { if (harita.acik) return harita.kapat(); if (menuAcik || arayuzAcik() && !diyalog.acik) return; if (balikta()) return bildir('Önce balığı al.', 2); diyalog.kapat(); birakFare(); S.secim(); harita.ac(); }
// kaptan gösterilen yere götürür; götüremezse nedenini söyler
function kaptanaGoster(x, z) {
  const ne = yerDenetle({ meraId: secim.mera, tekne: balik.tekne, carpma: dunya.carpma }, x, z) || sefer.gotur(x, z), id = ne || (o.hal === 'hazir' ? 'git' + (1 + Math.floor(Math.random() * 3)) : 'gitTopla');
  kaptanDe(id); return id;
}
// uyandırma: herkesin ekranında birlikte uyanır. ne: '' (sessiz), 'uysic' (biri tosladı)
let uyanSoz = 0;
const kaptanUyuyor = () => !!dunya.insanlar?.kaptan?.uyuyor;
// arkadaşın ekranında söylenen söz burada da söylenir; kaptan o an konuşuyorsa lafı bitince
let bekleyenSoz = null;
function bekleyenSozIzle() {
  const b = bekleyenSoz; if (!b) return; if (zaman - b.an > 6 || diyalog.acik || ayar.kaptan === 0 || !kural.duyar(b.l[0])) { bekleyenSoz = null; return; }
  if (!kaptanSes.soyle(b.l, b.kes)) return; bekleyenSoz = null; kural.cevap(b.l[0]); tepki.duydu(); bildir((b.ad ? `Kaptan, ${b.ad} için: ` : 'Kaptan: ') + metin(b.l[0]), 4.5);
}
const sozYay = (id, kes) => { if (oda.acik) oda.olay({ ne: 'kaptan', s: [id], ...(kes ? { k: 1 } : {}) }); };
// kaptanı odada tek kişi yürütür: onunla konuşan, yoksa en eski kişi. Herkes aynı kişiyi bulur, o giderse sıradaki kaldığı yerden sürdürür
if (deneme) deneme.sozHal = () => ({ b: bekleyenSoz, d: diyalog.acik, k: ayar.kaptan, uy: kaptanUyuyor(), kon: kaptanSes.konusuyor, yak: kaptanDuyulur(3) });
let kapLider = null, kapLiderT = 0, kapKonus = false;
function kaptanLider() {
  if (!oda.acik) return null; const kd = diyalog.acik; if (kd === kapKonus && zaman - kapLiderT < 0.25 && zaman >= kapLiderT) return kapLider; kapKonus = kd; kapLiderT = zaman;
  const l = oda.kisiler.filter((k) => k.id === oda.kimlik || (k.s >= Math.min(419, SURUM.no) && !k.yenile && !k.gizli)), konusan = l.filter((k) => (k.id === oda.kimlik ? kd : oda.durumu(k.id)?.kd)); return kapLider = (konusan[0] ?? l[0])?.id ?? null;
}
function kaptanIzi() { const l = kaptanLider(); if (!l || l === oda.kimlik) return null; const k = oda.kaptanHali(l); return k && performance.now() - k.an < 6000 ? k : null; } // haber kesilirse kendi kaptanım sürer
const kaptanBende = () => !kaptanIzi();
// kaptanın baktığı kişi: konuştuğu, yoksa balıkla uğraşan, yoksa en yakındaki. Herkesin ekranında aynı kişi
function kaptanKisi(k) {
  k.ben = null; if (!oda.acik || diyalog.acik) return; const y = dunya.insanlar.kaptan.yer; let en = null, p = 1e9;
  const bak = (x, z, yaw, h, ben) => { const u = Math.hypot(x - y.x, z - y.z) - (h === 2 || h === 3 ? 100 : 0); if (u < p) { p = u; en = { x, z, yaw, h, ben }; } };
  if (k.oyuncu && !dumen) bak(konum.x, konum.z, bakis.yaw, { cekim: 2, kaldir: 3, guverte: 4, tuttun: 5 }[o.hal] ?? (o.hal === 'hazir' ? 0 : 1), true);
  for (const s of oda.kisiler) { const d = s.id !== oda.kimlik && oda.durumu(s.id); if (d && d.h !== 6 && !d.ka && Math.abs(d.x) < 3.3) bak(d.x, d.z, d.yaw, d.h, false); }
  if (!en || en.ben) return; k.ben = k.oyuncu && !dumen ? konum : null; k.oyuncu = { x: en.x, z: en.z }; k.bakis = en.yaw; k.oltada = en.h > 0; k.cekim = en.h === 2 || en.h === 3; k.sevinc = en.h === 4 || en.h === 5;
}
function kaptaniUyandir(ne = '', herkese = true) { const k = dunya.insanlar?.kaptan; if (!k) return; const u = k.uyuyor; k.uyan(zaman); if (herkese && oda.acik) oda.olay({ ne: 'sefer', t: 'uyku' }); if (u && ne) kaptanDe(ne + (1 + uyanSoz++ % (ne === 'uyan' ? 5 : 3)), herkese); }
const kaptanDe = (l, herkese = true) => { l = [].concat(l); if (!kaptanDuyulur(3)) return bildir('Kaptan teknede, buradan duymaz.', 3); if (kaptanUyuyor()) kaptaniUyandir('', herkese); kural.cevap(l[0]); kaptanSes.soyle(l, true); if (herkese && oda.acik) oda.olay({ ne: 'kaptan', s: l }); if (!diyalog.acik) bildir('Kaptan: ' + metin(l[0]), 4.5); };
if (deneme) { deneme.kaptanSes = kaptanSes; }
const temas = temasKur({ uykulu: () => kaptanUyuyor(), uyar: (ad, sert) => ad === 'kaptan' && kaptanUyuyor() && (kaptaniUyandir('uysic'), true), konum, bosMu, kisiler: () => [['kaptan', dunya.insanlar?.kaptan]], de: (ad, id) => kaptanDe(id), konusur: () => ayar.kaptan !== 0 && !balikta() && !diyalog.acik && !menuAcik && !kaptanSes.konusuyor, dalga: () => deniz.g > 0.62 && !sefer.bagli, vur: (g) => { S.omuz(g); titret([0.12 + g * 0.5, 0.1 + g * 0.35, 0.05 + g * 0.07]); }, gonder: (y) => { if (oda.acik) oda.olay(y); }, digerleri: () => oyuncular, dur: () => { kosu = false; } });
const diyalog = diyalogKur({ kol: () => kol.bagli, S, bilgi: () => ({ demirli, zincir: zincir.h, meraId: secim.mera, mera: mera(), tekne: balik.tekne, carpma: dunya.carpma, sefer, dumen, surucu: oda.surucu, oltada: o.hal !== 'hazir', yagmur: hava.yagmur, bulut: hava.bulut }), de: (l, h) => { if (diyalog.uzak) kural.cevap([].concat(l)[0]); else kaptanDe(l); }, haritaAc, goster: kaptanaGoster, isaret: (n) => isaretYeri({ meraId: secim.mera, tekne: balik.tekne, carpma: dunya.carpma }, n), ses: kaptanSes, cay: () => dunya.insanlar.kaptan.dene('cay', zaman), izin: () => izin.iste(false), pisir: () => asci.sec(), bildir: (s) => etkinlik.bildirim(s),
  durum: () => durumTopla({ mera: mera(), tekne: balik.tekne, hal: o.hal, yem: igneK(), taze: igneTaze(), takili: yemHazir(), yemSay: para.yem(secim.yem), bekle: seslenen.bekle, kova: para.liste, vakit: vakitAdi(), yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, enerji: enerji.v, kisi: oda.acik ? oda.kisiler.length : 1, yol: sefer.bagli ? 'iskelede bağlı' : sefer.suruyor || sefer.gidecek ? 'yolda' : dumen || oda.surucu ? 'dümende oyuncu var' : demirli ? 'demirde' : 'akıntıyla sürükleniyor' }) });
// sesli hazır sözler: sesin herkese gider; kaptan da duyar, yeri geldiyse karşılık verir
const SOZ_CEVAP = { rastgele: ['eyv1', 'eyv7', 'eyv2'], kolay: ['eyv3', 'eyv4'], selam: ['selam2', 'selam3', 'selam4', 'selam5'], cay: ['m_cay', 'm_cay2', 'm_cay3'], yok: ['m_gelmiyor', 'm_gelmiyor2', 'm_gelmiyor3'], sagol: ['m_tesekkur', 'm_tesekkur2', 'm_tesekkur3'], gul: ['m_gul'], hadi: ['eyv2'], tamam: ['eyv2'] };
let sozAn = -9;
let isaretAn = -9;
function elIsareti(i) { if (zaman - isaretAn < 1.5) return; isaretAn = zaman; oda.olay({ ne: 'sefer', t: 'el', i }); titret([0, 0.25, 0.05]); bildir(ISARET_AD[i] + '.', 1.4); }
async function sozSoyle(id, { sessizKaptan = false } = {}) {
  const yazi = sozYazi(id); if (!yazi || zaman - sozAn < 1) return; sozAn = zaman;
  if (!oda.acik || !oda.sohbet.soyle(yazi, id)) bildir('Sen: ' + yazi, 2.5); const sure = await sozCal(id, kilik.kod);
  const l = SOZ_CEVAP[id]; if (!l || sessizKaptan || ayar.kaptan === 0 || !kaptanDuyulur(2)) return;
  setTimeout(() => { if (kaptanSes.konusuyor || diyalog.acik || !kaptanDuyulur(2)) return; const s = l.filter(kural.taze); if (id === 'cay') { if (kaptanBende()) dunya.insanlar.kaptan.dene('cay', zaman); else oda.olay({ ne: 'sefer', t: 'uyku', c: 1, i: 'cay' }); } if (s.length || id === 'yok') kaptanDe((s.length ? s : l)[Math.floor(Math.random() * (s.length || l.length))]); }, sure * 1000 + 350);
}
// söz önerisi: iri balık, kepçe, kaçan balık. Kabul edilmezse söylenmez
let otoAn = -99, otoEski = null, otoBekle = null;
function otoSoz(dt) {
  const e = otoEski, y = { hal: o.hal, kepce: o.kepceT > 0 }; otoEski = y; if (!e || ayar.sesOto === 0) return void (otoBekle = null);
  const de = (id, gec) => { otoBekle = { id, an: zaman + gec }; };
  if (e.hal !== 'cekim' && y.hal === 'cekim') { const k = o.balik?.kilo ?? 0; if (k > 2) de(k > 4 ? 'iri' : 'guzel', 6); else if (k > 0.5 && Math.random() < 0.4) de('vurdu', 2.8); }
  if (y.kepce && !e.kepce && oda.kisiler.length > 1) de('kepce', 0.1); if (e.hal === 'cekim' && y.hal === 'hazir') de('kacti', 2.6);
  if (!otoBekle || zaman < otoBekle.an) return; if (kaptanSes.konusuyor && zaman < otoBekle.an + 4) return;
  const id = otoBekle.id; otoBekle = null; if (id !== 'kacti' && o.hal !== 'cekim' || zaman - otoAn < 12) return; otoAn = zaman; sozOneri.sun(id, sozYazi(id));
}
const sozOneri = sozOneriKur({ kol: () => kol.bagli, kabul: (id) => sozSoyle(id, { sessizKaptan: true }) });
let createTut = false;
// uzun süre hiç dokunmayan tekneden iner; önce sorulur, herhangi bir tuş yeter. Tuttuğu balıklar durur
const bosluk = boslukKur({ kol, teknede: () => oda.acik && !olcuyor, uzakta: () => oda.uzakta, konusan: () => oda.konus.mik.acik && oda.konus.konusuyor(null), ses: () => S.uyari(),
  indir: (dk) => oda.indir(`${dk} dakika hiç dokunmadın, kaptan seni kıyıya bıraktı. Balıkların duruyor; istediğin zaman yeniden bin.`) });
const sozPen = sozPenceresi({ kol: () => kol.bagli, S, soyle: sozSoyle });
// teyp, televizyon, YouTube
// kıyıdaysam: tekneye uzaklığım, teknede kimse kaldı mı, haberi verecek olan ben miyim
const kiyiDurum = () => {
  if (!sefer.bagli || !karada(konum.x, konum.z)) return null; let hepsi = true, ilk = true;
  if (oda.acik) for (const k of oda.kisiler) { if (k.id === oda.kimlik) continue; const d = oda.durumu(k.id); if (!d || d.ka || !karada(d.x, d.z)) hepsi = false; if (k.id < oda.kimlik) ilk = false; }
  return { m: Math.hypot(Math.max(0, Math.abs(konum.x) - 2.9), Math.max(0, konum.z - 10.3, -10.5 - konum.z)), hepsi, ilk };
};
const etkinlik = etkinlikKur({ durum: () => ({ mera: secim.mera, yer: !oda.acik && !$('oda').hidden ? 'giris' : sefer.bagli && karada(konum.x, konum.z) ? 'kiyi' : 'tekne', im: [konum.x, konum.z, bakis.yaw, bakis.pitch].map((x) => x.toFixed(2)).join() + o.hal, tl: para.tl, telefon: dokunda() }) });
dugmeSay = etkinlik.bas;
addEventListener('keydown', (e) => { if (e.isTrusted && !e.repeat && e.code && !tuslarPencerede()) dugmeSay('K:' + e.code.slice(0, 14)); });
addEventListener('pointerdown', (e) => { const d = e.target.closest?.('#dokun button, #menuAc, #ayarlarAc'); if (d) dugmeSay('D:' + (d.classList.contains('nesneTus') ? 'baktığını kullan' : (d.id || d.textContent).trim().slice(0, 14))); }, true);
const yayin = yayinKur({ tekne: dunya.tekne, oda: () => oda, gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, ayar, sakla, S, kol: () => kol.bagli, dokun: () => dokunda(), seviye: () => grafik.kat,
  olay: (n, k) => { if (n === 'r') kaptanDe2('radyo1', 0, { gec: 4, ara: 20, olas: 0.55 }); else if (n === 't') kaptanDe2(k.startsWith('spor') ? 'mac1' : 'tv1', 0, { gec: 5, ara: 20, olas: k.startsWith('spor') || k === 'haber' ? 0.9 : 0.2 }); } });
const yunus = yunusKur({ sahne, dalgaY: dunya.dalgaY ?? dalgaY, sicrat: dunya.sicrat, sesi: (g, x, z) => S.sicrama(g / (1 + Math.hypot(x - konum.x, z - konum.z) / 9), sinirla(Math.sin(Math.atan2(x - konum.x, -(z - konum.z)) + bakis.yaw), -0.85, 0.85)),
  uygun: () => !sefer.bagli && dunya.vakit() !== 'gece' && hava.yagmur < 0.2 && sefer.uzak > 130 && dipDerin() > 14 && dipDerin(12, 0) > 6 && dipDerin(-12, 0) > 6, geldi: (yon) => { if (!kaptanDe2('yunus', ['yunus' + (yon > 0 ? 1 : 2), 'yunus3', 'yunus4'], { gec: 3, ara: 6 })) bildir('Yunuslar!', 3); } });
const gokDeniz = gokDenizKur({ sahne, gok: dunya.gok, gunes: dunya.gunes, dalgaY, genislik, cak: dunya.cak, sicrat: dunya.sicrat, ses: (g, p, s) => S.gokGurle(g, p, s), seviye: () => grafik.kat, bildir, yuva: () => ['didim', 'bodrum'].includes(secim.mera) && dunya.vakit() !== 'gece' && ruzgar.g < 0.5 && hava.yagmur < 0.1 && dipDerin() < 22, // güneyin kumsal önleri, sakin ve sığ su
  sakin: () => !sefer.bagli && sefer.uzak > 60 && Math.abs(gemiHiz) < 1.2 && dipDerin() > 4 });
dunya.isilBagla(gokDeniz.isilti); dunya.isitBagla(() => [...insanOrnek(), ...suruOrnek(), ...balikOrnek(TURLER.cipura), ...balikOrnek(TURLER.loligo), new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(document.createElement('canvas')), transparent: true, depthWrite: false }))]);
// bulut ve yağmur
const hava = deneme ? (deneme.hava = {}) : {}; Object.assign(hava, { bulut: 0, yagmur: 0, sis: 0, once: 0, dene: null, kapali: 0 });
const icerideyim = () => konum.kat === -1 || !konum.kat && kamarada(konum.x, konum.z);
const yagis = havaKur({ sahne, cizici, tekne: dunya.tekne, ustler: [dunya.tekne, dunya.kiyi.kok], seviye: () => grafik.kat, damla: (x, z) => { if (!yakin({ x, z })) dunya.halkaEkle(x, z, 0.16, 0.5); } });
const tente = tenteKur({ tekne: dunya.tekne, mangal: MANGAL_YER, ses: () => S.tenteCevir() });
function havaAdimi(dt) {
  const h = ayar.hava === 0 ? { bulut: 0, yagmur: 0, sis: 0 } : hava.dene ?? havaBak(oyunAn()), a = acilis?.acik ? 1 : Math.min(1, dt * 0.35);
  hava.bulut += (h.bulut - hava.bulut) * a; hava.yagmur += (h.yagmur - hava.yagmur) * a; hava.sis += ((h.sis ?? 0) - hava.sis) * (a < 1 ? a * 0.3 : 1); dunya.havaVer(hava); { const p = sefer?.pus ?? 0; pusS += (p - pusS) * Math.min(1, dt * 1.6); if (Math.abs(p - pusS) < 0.003) pusS = p; dunya.pusVer(pusS); }
  if (hava.sis > 0.45 && !hava.sisDedi) { hava.sisDedi = true; bildir('Sis çöktü, kıyı görünmüyor. Radara bak ya da limana dön.', 6); } else if (hava.sis < 0.1) hava.sisDedi = false;
  const islak = hava.yagmur > (hava.islak ? 0.05 : 0.3); if (islak !== !!hava.islak) { hava.islak = islak; oda.yagmurda(islak); dunya.insanlar.yagmurda(islak); }
  const g = dunya.vakit() === 'gece' ? 0.4 : 1, ic = icerideyim();
  yagis.guncelle(dt, hava.yagmur, ruzgar.g, kamera.position, g); if (tente.guncelle(dt, { yagmur: hava.yagmur, islak: islakU.islak.value, ruz: ruzgar.g, yakin: konum.kat !== -1, isik: g })) yagis.tazele(); S.yagmur(hava.yagmur, ic || dumen, !ic && !konum.kat && tenteVar(konum.x, konum.z)); S.altKatta(konum.kat === -1);
  if (hava.once < 0.3 && hava.yagmur >= 0.3) kaptanDe2('lodos1', 0, { gec: 3, ara: 6 }); else if (hava.once < 0.3 && hava.bulut > 0.6 && hava.kapali < 0.6 && !hava.yagmur) kaptanDe2('bak3', 0, { gec: 4, ara: 20, olas: 0.6 });
  hava.once = hava.yagmur; hava.kapali = hava.bulut;
  murekkep.guncelle(dt, suY); yemIsaret(dt, balik.yemliYerler(), suY);
  gokDeniz.guncelle(dt, zaman, { gece: dunya.vakit() === 'gece', bulut: hava.bulut, yagmur: hava.yagmur, hiz: gemiHiz, kamera, bakis: bakis.yaw, noktalar: ['bekle', 'vurdu', 'cekim'].includes(o.hal) ? [yem] : [] });
}
const ogretici = ogreticiKur({
  durum: () => ({ hal: o.hal, yem: yemHazir(), secici: seciciAcik, masada: masada(), masa: (() => { const k = kutum(); return [k.x, k.z]; })(), x: konum.x, z: konum.z, bak: bakis.yaw, kat: konum.kat || 0, kamara: kamarada(konum.x, konum.z) && !yuksekte(), dumen, demirli, bagli: sefer.bagli && !sefer.suruyor, dukkan: hal.acik ? hal.yakin() : '', otur: !!sandalye.oturuyor, yemli: yemleme.yer, kovaPen: yemleme.acik, kepce: !!o.kepce && o.dinc <= 0.4, yayin: !!yayin.durum.k, anahtar: !!izin.gorev || izin.takili, takili: izin.takili }),
  mod: () => (kol.bagli ? (kol.yalin ? 'y' : 'p') : dokunda() ? 't' : 'k'), kimlik: () => kayit.id, S, engel: () => o.hal === 'tuttun',
  hazirMi: () => acilis && !acilis.acik && $('oda').hidden,
  yeniMi: () => kayit.ozet().adet === 0 && !para.liste.length,
});
document.addEventListener('ogretici', () => ogretici.ac());
const sus = susKur({ uygula: (l) => dunya.sus(l), oda: () => oda, bildir, S });
const atmde = () => { if (!sefer.bagli || !karada(konum.x, konum.z)) return false; const [x, z] = kiyiya(konum.x, konum.z); return Math.abs(x - BANKAMATIK[0]) < 1 && z > BANKAMATIK[1] - 2.3 && z < BANKAMATIK[1]; };
const telefon = telefonKur({ S, bildir, arkadas: () => yemPay.arkadaslar(), gonder: (k, n, borc) => yemPay.gonder(k, n, borc, () => telefon.ciz()) });
const yemPay = yemPaylasKur({ para, oda: () => oda, bildir, S, bagliMi: () => oda.acik, kolVar: () => kol.bagli, elYap: (i) => { isaretAn = -9; elIsareti(i); }, caySoyle: () => { if (kaptanUyuyor()) kaptaniUyandir(); if (kaptanBende()) dunya.insanlar.kaptan.dene('cay', zaman); else oda.olay({ ne: 'sefer', t: 'uyku', c: 1, i: 'cay' }); } });
const poset = posetKur({ tekne: dunya.tekne, konum, bakis, kovam, yerim: () => oda.yerim ?? 0 }), kasa3d = kasaKur(dunya.tekne), oltaliklar = oltalikKur(dunya.tekne);
// kovadaki balıklar odaya yalnız değişince ya da biri gelince gider
// kapak hep kapalı durur; üstüne eğilince ya da içine balık konunca açılır
let kutuAcT = 0, kutuSay = 0; const dostAcik = (id, k) => { const p = dunya.malzeme.kova(id)?.position; return !!p && kasa3d.dolu(k) && bakis.pitch < -0.3 && !konum.kat && Math.hypot(p.x - konum.x, p.z - konum.z) < 1.3; };
const dostKova = new Map(); let kovaOz = '', kovaBek = 0;
function kovaPaylas() {
  const l = oda.balikcilar.filter((k) => k.id !== oda.kimlik), var_ = new Set(l.map((k) => k.id)); for (const id of dostKova.keys()) if (!var_.has(id)) dostKova.delete(id);
  kasa3d.dostlar(l.filter((k) => dostKova.has(k.id)).map((k) => ({ id: k.id, yer: k.yer, ...dostKova.get(k.id), ...(dunya.malzeme.kapakAcik(k.id) ? null : { b: [] }), kv: oda.durumu(k.id)?.kv ?? null })), dunya.malzeme.kova);
  if (!l.length) { kovaOz = ''; return; }
  if (zaman < kovaBek) return; const y = kasa3d.ozet(), oz = JSON.stringify(y) + [...var_].sort(); if (oz === kovaOz) return;
  kovaOz = oz; kovaBek = zaman + 3 + Math.random() * 2; oda.olay(y);
}
const enerji = enerjiKur({ para, bildir, kolay: sade });
const yemek = yemekKur({ tekne: dunya.tekne, bildir, S, masaya: (k) => sofra.koyY(k), paylas: () => (oda.acik && oda.kisiler.length > 1 ? () => yemPay.ac('ye') : null) });
const kovada = () => o.hal === 'hazir' && !dumen && !yuksekte() && kovam.bakar;
// namaz tabelasına bakıyor (donat.js: x -0.92, kamara arka duvarı)
const tabelada = () => { const x = -0.92 - konum.x, z = -3.09 - konum.z, u = Math.hypot(x, z); return o.hal === 'hazir' && !dumen && !konum.kat && !karada(konum.x, konum.z) && z < 0 && u < 2.2 && (-Math.sin(bakis.yaw) * x - Math.cos(bakis.yaw) * z) / u > 0.96 && Math.abs(bakis.pitch) < 0.5 && ayar.namazSehir !== 0; };
const dolapYakin = () => o.hal === 'hazir' && !dumen && !yuksekte() && yemek.yakin(konum, bakis.yaw);
function dolapAc() { if (menuAcik || balikta() || (!yemek.acik && arayuzAcik())) return; birakFare(); yemek.ac(); }
const salon = salonKur({ tekne: dunya.tekne, konum, bakis, kamera, S, bildir, titret, oda, klavye, dokunda, kolX: () => (kol.bagli ? kolCevir(kol.veri) : null), mesgul: () => menuAcik || dumen || o.hal !== 'hazir', tv: () => yayin, seviye: () => grafik.kat, enerji: () => enerji, telNisan: { get var() { return dokunda() && telKol.var && !kol.bagli; }, get acik() { return telKol.nisan; }, ac: (v) => telKol.nisanAc(v), sec: () => telKol.nisanSec() } }); yayin.oyunAc = () => salon.gir('konsol');
const sofra = sofraKur({ tekne: dunya.tekne, gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, doyur: (kg, iyi, cig) => yemek.balik(kg, iyi, cig), doydu: (q, kg) => mangal.doydu(q, kg), yedir: (k) => yemek.masadan(k), dolaba: (k) => para.yemekKoy(k, 1), benim: () => String(oda.kimlik ?? 'b').slice(0, 8), tok: () => para.tok,
  kutuVar: (no) => no >= 0 && (no === (oda.yerim ?? 0) || (oda.acik && oda.kutular().some((k) => k.yer === no))),
  kaptan: () => { const k = dunya.insanlar?.kaptan; return k && { yer: k.yer, uyuyor: k.uyuyor, mesgul: !!k.durum.gorev || !!k.durum.dumende || !!k.durum.suruyor || !!k.durum.konus || dumen, masada: k.is === 'servis' && k.isT > 1.2, cay: () => k.dene('cay', zaman) }; },
  kaptanDe: () => { bildir('Osman Kaptan bir tabak aldı.', 3); kaptanDe2('sofra', ['sevin1'], { ara: 5 }); } });
const sofrada = () => (o.hal !== 'hazir' || dumen || yuksekte() || karada(konum.x, konum.z) || (konum.kat ?? 0) !== 0 ? null : sofra.bak(konum, bakis.yaw, bakis.pitch, GOZ));
const mangal = mangalKur({ tekne: dunya.tekne, servis: (l, q) => sofra.kur(l, q), servisGeldi: (y, ad) => sofra.geldi(y, ad), gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, liste: () => para.liste, cikar: (no) => para.cikar(no), seviye: () => grafik.kat, doyur: (kg, iyi, cig) => yemek.balik(kg, iyi, cig),
  tusAd: () => (dokunda() ? 'Yelpazele düğmesini basılı tut' : kol.bagli ? 'R2 ile yelpazele' : 'Boşluk ile yelpazele'), mikVar: () => ayar.mik !== 0 && oda.konus.mik.izin === 'granted',
  olay: (n, ben) => { if (n === 'kondu') kaptanDe2('m_yemek', ['m_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'], { ara: 5 }); } });
const skorbord = skorbordKur(dunya.tekne), tezgah = tezgahKur({ tekne: dunya.tekne, konum });
const yarisma = yarismaKur({ gunluk: () => [[kayit.kisa || oda.adim || 'Sen', kayit.ozet().bugunKg, 1], ...(oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik && !k.yenile).map((k) => [k.ad || 'Arkadaşın', oda.durumu(k.id)?.kg ?? 0, 0]) : [])], gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, hazir: () => !sefer.bagli && !menuAcik, digerleri: () => (oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik && !k.yenile).map((k) => ({ id: k.id, ad: k.ad || 'Arkadaşın' })) : []) });
let atesBasi = false;
const asci = asciKur({ mangal, bildir, de: (l) => kaptanDe([l]), gonder: (y) => { if (oda.acik) oda.olay(y); },
  kaptan: () => { const k = dunya.insanlar?.kaptan; return k && { uyuyor: k.uyuyor, mesgul: dumen || !!k.durum.gorev || !!k.durum.suruyor || !!k.durum.surucu, basinda: k.is === 'mangal' && k.isT > 0.8 }; } });
const mangalYakin = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && mangal.yakin(konum, bakis.yaw);
function mangalAc() { if (menuAcik || balikta() || (!mangal.acik && arayuzAcik())) return; if (mangal.evre === 'bos') birakFare(); mangal.kullan(); }
function yayinAc(s) { if (yayin.acik) return yayin.kapat(); if (menuAcik || arayuzAcik() || balikta()) return; birakFare(); S.secim(); yayin.ac(s); }
let yayinHal = '';
const yayinYakin = () => (o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) ? yayin.yakin(konum, bakis.yaw) : null);
function sozAc() { if (sozPen.acik) return sozPen.kapat(); if (menuAcik || arayuzAcik() || balikta()) return; birakFare(); S.secim(); sozPen.ac(); }
function kaptanlaKonus() { if (diyalog.acik) return diyalog.dinle(); if (menuAcik || arayuzAcik()) return; if (balikta()) return void kaptanDe('balikta', false); kaptanaAc(); }
// uzaktaysa telsizden yazışılır; sohbetteki Kaptan düğmesi de buraya gelir
function kaptanaAc(yazarak = false) { const uzak = !kaptanDuyulur(3); birakFare(); S.secim(); const on = uzak ? null : temas.acilis('kaptan'); if (!uzak && kaptanUyuyor()) kaptaniUyandir(); diyalog.ac({ on, uzak, yazarak }); }
oda.sohbet.kaptanla(() => { if (menuAcik || diyalog.acik) return; if (balikta()) return bildir('Önce balığı al.', 2); oda.sohbet.ac(false); kaptanaAc(true); });
// yanımızda durup yüzüne bakınca konuşma tuşu görünür
function kaptanYakin() { return kisiYakin(kaptanUyuyor() ? dunya.insanlar.kaptan.durum.oturak : dunya.insanlar.kaptan.yer); }
// doğrudan kaptana bakılıyorsa çevredeki masa, dolap, dümen araya girmez
function kaptanaBakar() { return !karada(konum.x, konum.z) && !balikta() && bakis.pitch > -0.6 && kisiYakin(kaptanUyuyor() ? dunya.insanlar.kaptan.durum.oturak : dunya.insanlar.kaptan.yer, 0.3); }
// yüzüne baktığın arkadaş: X, ✕ ya da dokunuş onun kutusunu açar. Tezgâh, dükkân ve bankamatik önünde araya girmez
function arkadasaBakar() {
  if (!oda?.acik || o.hal !== 'hazir' || menuAcik || seciciAcik || bakis.pitch < -0.45 || (sefer?.bagli && karada(konum.x, konum.z) && (hal.yakin() || atmde()))) return null;
  let en = null, eu = 2.3; for (const s of oda.kisiler) { const d = s.id !== oda.kimlik && oda.durumu(s.id); if (!d || d.h === 6 || (d.ka || 0) !== (konum.kat || 0)) continue; const u = Math.hypot(d.x - konum.x, d.z - konum.z); if (u < eu && kisiYakin(d, 0.28)) { en = s; eu = u; } }
  return en;
}
function kisiYakin(k, dar) { if (diyalog?.acik || dumen || o.hal !== 'hazir' || yuksekte() || !k) return false; const dx = k.x - konum.x, dz = k.z - konum.z, u = Math.hypot(dx, dz); if (u > 2.7 || u < 0.2) return false; const a = Math.atan2(-dx, -dz) - bakis.yaw; return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < (dar ? Math.atan2(dar, u) : Math.max(0.42, Math.atan2(0.5, u))); }
sonarTikla(haritaAc);
$('orta').addEventListener('click', () => { if (!dokunda()) return; if (arkadasaBakar()) nesneKullan({}); else if (salon.yazi()) salon.tus(); else if (sofrada()) nesneKullan({}); else if (demirde()) klavye.add('bas:KeyN'); else if (nesne() !== 'dumen' && nesneKullan({})); else if (o.hal === 'hazir' && dumende()) klavye.add('bas:KeyT'); });
para.baslat(); giyimBaslat(); setInterval(takimDenetle, 1500);
demirli = true; sefer.yerles(); [konum.x, konum.z] = KARA_YER(0); bakis.yaw = kara.ters ? Math.PI : 0;
saat = saatKur({ oda: () => oda, bildir, degisti: (v) => dunya.vakitSec(v), kol: () => kol.bagli });
dunya.otusBagla((p, telas) => {
  const dx = p.x - kamera.position.x, dz = p.z - kamera.position.z, m = Math.hypot(dx, dz) || 1, y = kamera.rotation.order === 'YXZ' ? kamera.rotation.y : bakis.yaw;
  S.martiOt(Math.hypot(m, p.y), sinirla((dx * Math.cos(y) - dz * Math.sin(y)) / m, -1, 1) * 0.8, telas);
});
ceviri.pencere = () => menuAcik || arayuzAcik(); tusAta.kur(() => kol.bagli);
ayarPen = ayarlarKur({
  oda: () => oda, guncel: () => guncel, grafik, SEVIYELER, grafikUygula, grafikOlc, olcuyor: () => olcuyor, kaliteSec, cozListe, boyutla, isikVer, saat: () => saat, S, titret, klavyeAc,
  boyut: () => `${cizici.domElement.width}×${cizici.domElement.height}`,
  kisiDegis: () => { kayit.cik(); menudenGeldi = false; ayarlarAc(false); if (oda.acik) oda.in(); oda.girisAc(); },
  tusYardimi: (v) => { if (v !== undefined) tusCevir(v); return tusAcik; },
  oynanis: oynanisAyar, oynanisYay: () => { sakla(); oda.yay(); },
  sandalyeDiz: () => sandalye.duzelt(),
  kolBagla: () => { S.sesAc(); return baglan(true); },
  tusAta: () => tusAta.ac(), sehirSec: (f) => sehirSec.ac(f),
  kolAyari: () => { menudenGeldi = false; ayarlarAc(false); ayarBaslat(); },
  kapandi: () => { menuAcik = false; menuTur = 'av'; if (menudenGeldi) menuAc(true); },
});
pencereKur({
  menu: () => menuAc(false), kova: () => yemleme.kapat(), ayar: ayarKapat, ayarlar: () => ayarlarAc(false),
  oda: () => oda.kapat(), sohbet: () => oda.sohbet.ac(false), yonetim: () => oda.uyelik.panel(false), avKaydi: () => avKaydiAc(false),
  halPen: () => hal.kapat(), haritaPen: () => harita.kapat(), diyalog: () => diyalog.kapat(), sozPen: () => sozPen.kapat(), yayinPen: () => yayin.kapat(),
  ayrinti: () => ayrinti.kapat(), mangalPen: () => mangal.kapat(), yemPen: () => yemPay.kapat(), susPen: () => sus.kapat(), ogrPen: () => ogretici.kapat(), dolapPen: () => yemek.kapat(), masaPen: () => salon.masaKapat(), yarisPen: () => yarisma.kapat(), saatPen: () => saat.kapat(),
}, (id) => id !== 'oda' || oda.kapanir);
// yenilemeden dönüş: kova, tuttukların, yerin ve oda sürer
const devam = devamAl();
if (devam) {
  const s = (v, a, b, y = 0) => (Number.isFinite(v) ? sinirla(v, a, b) : y);
  if (!devam.kayit) kayit.oturumDevral(s(devam.adet, 0, 9999), s(devam.toplam, 0, 9999));
  if (devam.tekne && devam.bagli === false) sefer.baslat(false);
  if (devam.olta !== 0) elBos = false; // sayfa yenilenince olta kaldığı yerde
  if (devam.x !== undefined && (devam.bagli !== undefined || !sefer.bagli)) { konum.x = s(devam.x, -32, 32); konum.z = s(devam.z, -45, 45); konum.kat = devam.kat === 1 || devam.kat === -1 ? devam.kat : 0; if (!basilir(konum.x, konum.z, konum.kat)) { konum.x = 0; konum.z = 4.5; konum.kat = 0; } } bakis.yaw = s(devam.yaw, -1000, 1000); if (Number.isFinite(devam.pitch)) bakis.pitch = s(devam.pitch, -1.2, 1.2);
  if (devam.tekne && !sefer.bagli) { tekneOynat(s(devam.tekne[0], -900, 900) - balik.tekne.x, s(devam.tekne[1], -900, 900) - balik.tekne.z, s(devam.tekne[2], -99, 99) - balik.tekne.h, true); demirli = devam.demirli !== false; if (devam.dumen && !konum.kat && dumende()) { dumen = true; izin.gecti(); } if (devam.rota || (dumen && devam.yore)) sefer._.rotaVer(devam.rota, null, sefer.yoreMi(devam.yore)); } // kendin sürerken yenileyince de dümendesin
  if (devam.bindi) { oda.kapat(); oda.bin({ sessiz: true, konumKoru: true }); } else if (devam.tek && oda.girisTamam) oda.kapat();
}
const samandiraYer = V(), altYer = V();
const yakin = (p) => p.z > BAS - 0.3 && p.z < KIC + 0.3 && Math.abs(p.x) < genislik(sinirZ(p.z)) + 0.3;
let capa = null;
// Hesap ve çizim ayrı yürür: kol, misina, balık, titreşim ve tetik ekran yavaşlasa da saniyede en az 50 kez işler.
// Ekran yetişiyorsa her çizimde bir hesap adımı atılır; çizim gecikirse araya hesap adımları girer.
let ekBalik = null, samGorunur = false, samYatma = 0, sonG = null;
let yatis_ = 0.3; // iskelede bağlı tekne az sallanır
let basEgik = 0, oltaGor = true;
const hesapAdimi = (dt) => {
  zaman += dt;
  const yaw0 = bakis.yaw, pitch0 = bakis.pitch, g = sonG = salon.girdi(girdiOku(dt), dt, yaw0, pitch0, !menuAcik && !arayuzAcik());
  if (g.dumen && arayuzAcik()) geriAn.t = performance.now();
  temas.guncelle(dt, bakis.yaw, !dumen && !konum.kat && !sandalye.oturuyor && !karada(konum.x, konum.z));
  const sorulu = onay.acik || tusAta.acik || sehirSec.acik || telefon.acik; if (onay.acik) onay.gir(g, klavye); else if (tusAta.acik) tusAta.gir(g); else if (sehirSec.acik) sehirSec.gir(g); else if (telefon.acik) telefon.gir(g); else { if (kol.bagli && harita.acik) harita.kolla(kol.veri, dt); kolArayuz(g, dt, kol.bagli); }
  if (menuDon && !menuAcik && !arayuzAcik()) { const d = menuDon; menuDon = null; if (d.acildi && performance.now() - geriAn.t < 400 && !balikta()) { if (d.ana) ayrintiAc('Menü'); else menuAc(true); if (menuAcik && !d.ana) { menuCanta = d.canta; menuSira = Math.max(0, menuSatirlari().findIndex((m) => m[0] === d.ad)); menuDuzeyVer(1); } g.dumen = false; klavye.delete('bas:Escape'); } } // menüden açılan pencere geri tuşuyla kapandı: menüde kalınan yere dönülür
  else if (menuDon) menuDon.acildi = true;
  ruzgarYuru(dt);
  const sl = dunya.sallan(dt, zaman, (ayar.sallanti ?? 1) * kira.t.sal * (yatis_ += ((sefer.bagli ? 0.3 : 1) - yatis_) * Math.min(1, dt)), tekneYuku());
  const goz = dumen ? { x: 0, z: DUMEN.goz } : { x: konum.x + sandalye.kay[0], z: konum.z + sandalye.kay[1] }; // dümende öndeki konsolun başında
  if (ustte() && UST_AV.includes(o.hal)) { const d = -ustYan() * Math.PI / 2, f = Math.atan2(Math.sin(bakis.yaw - d), Math.cos(bakis.yaw - d)); if (Math.abs(f) > 1.1) bakis.yaw -= f - Math.sign(f) * 1.1; } // misina korkuluğun dışında kalsın
  // göz tekneyle birlikte oynar; insan gövdesi yatmanın çoğunu dengeler
  const gozY = GOZ - sandalye.boy * 0.5 - egil.b * 0.6;
  if (konum.kat && !katta(konum.x, konum.z, konum.kat)) konum.kat = 0; // yeri başka yoldan değişti (iskele, sandalye)
  const [ek, sal] = zemin(goz.x, goz.z, dumen ? 0 : konum.kat);
  kamera.position.set(goz.x - (gozY * 0.5 + ek) * sl.rz * sal, gozY + ek + dunya.guverteY(goz.x, goz.z) * sal, goz.z + (gozY * 0.5 + ek) * sl.rx * sal);
  dunya.golgeYer(...(sefer.bagli && karada(goz.x, goz.z) ? [goz.x, goz.z] : [0, 0]));
  // kamış aşağı indikçe baş da hafifçe eğilir: ucun suya değdiği görülür. Kamış düzelince bakış eski yerine döner
  const egik = !oltaGor ? 0 : sinirla((-g.egim - 10) / 25, 0, 1);
  basEgik += (egik * Math.max(0, bakis.pitch + 0.62) - basEgik) * Math.min(1, dt * 5);
  { const c = Math.cos(bakis.yaw), s = Math.sin(bakis.yaw); kamera.rotation.set(bakis.pitch - basEgik + (sl.rx * c + sl.rz * -s) * 0.4 * sal, bakis.yaw, (sl.rz * c + sl.rx * s) * 0.4 * sal); }
  if (Math.abs(temas.kam.p) + Math.abs(temas.kam.r) > 1e-5) { kamera.rotation.x += temas.kam.p; kamera.rotation.z += temas.kam.r; }
  salon.adim(dt); if (salon.aktif) salon.kameraKoy();
  if (sorulu) { /* önce soru yanıtlansın */ }
  else if (ayarAcik()) ayarGuncelle(dt);
  else if (menuAcik) {
    if (menuTur === 'ayar') { if (!arayuzAcik()) ayarPen.gir(g, dt, klavye, g.yanTut); g.ust = g.yan = 0; g.onay = false; }
    const kn = menuTur === 'av' ? kumeNo(menuSatirlari()[menuSira][0]) : 0;
    if (menuTur !== 'av') { /* aşağıda */ }
    else if (menuDuzey === 0) { if (g.ust) kumeyeGec(kn - Math.sign(g.ust)); } // bölümler: yalnız yukarı aşağı; içine ✕ ile girilir
    else {
      const mera = menuSatirlari()[menuSira][0] === 'Mera', git = (dx, dy) => { const l = [...$('menuSatirlar').querySelectorAll('.satir')], n = komsu(l, l.findIndex((e) => e.classList.contains('secili')), dx, dy); if (n < 0) return false; menuSira = Number(l[n].dataset.s ?? l[n].dataset.is); S.secim(); menuCiz(); return true; };
      if (g.ust && menuDuzey === 1) git(0, -Math.sign(g.ust));
      else if (g.yan && (menuDuzey === 2 || mera)) menuDegis(menuSira, g.yan); // kapalı alan sağ solla değişmez, yandakine geçilir
      else if (g.yan && !git(Math.sign(g.yan), 0) && g.yan < 0) menuDuzeyVer(0);
    }
    if (menuTur === 'ayar' || !menuAcik) { /* yukarıda işlendi */ }
    else if ((g.yemle || klavye.has('bas:KeyK'))) kilavuzAc();
    else if (g.r1 || g.l1 || klavye.has('bas:KeyE') || klavye.has('bas:KeyQ')) { menuDuzey = Math.min(menuDuzey, 1); kumeyeGec(kumeNo(menuSatirlari()[menuSira][0]) + (g.r1 || klavye.has('bas:KeyE') ? 1 : -1)); }
    else if (g.menu) menuAc(false);
    else if (g.onay) {
      const iki = menuSatirlari()[menuSira];
      if (menuDuzey === 0) menuDuzeyVer(1);
      else if (menuDuzey === 2) menuDuzeyVer(1);
      else if (!iki[4] && iki[0] !== 'Mera') menuDuzeyVer(2);
      else { const s = menuSatirlari()[menuSira], canta = menuCanta; menuDegis(menuSira, 1); if (s[4]) menuDon = { ad: s[0], canta, acildi: arayuzAcik() }; }
    } else if (g.dumen || klavye.has('bas:Escape')) { if (menuDuzey) menuDuzeyVer(menuDuzey - 1); else menuAc(false); }
    const [ds, dg] = darbeOku();
    // tetik sertliği seçerken R2'de denenebilsin
    Object.assign(kol.cikis, { solMotor: Math.min(1, ds * ayar.titresim), sagMotor: Math.min(1, dg * ayar.titresim), sag: direnc(20, 180), sol: tetik.bos() });
    kol.gonder();
  } else if (g.menu && !yemleme.acik && !['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal)) menuAc(true);
  else guncelle(dt, g);

  const yuzer = secim.takim === 'samandira';
  samandiraYer.copy(yem);
  let yatma = 0;
  const suda1 = o.hal === 'bekle' || o.hal === 'vurdu';
  if (o.hal === 'bekle') { samandiraYer.y = dalgaY(yem.x, yem.z, zaman) - o.dalis * 0.3; yatma = Math.sin(zaman * 1.7) * 0.1 + o.dalis * 1.4; }
  const fz = fizikli();
  if (suda1 && fz) { const q = D.su ? D.giris : [D.x, 0, D.z]; samandiraYer.set(q[0], dalgaY(q[0], q[2], zaman), q[2]); } // misinanın suya girdiği yer
  // tekne takımın üstüne gelirse takım bordanın dışında kalır
  if (suda1 && !fz && yakin(yem)) { cepheKisit(yem, cepheSec(yem.x, yem.z), 0.35); samandiraYer.x = yem.x; samandiraYer.z = yem.z; }
  if (o.hal === 'cekim' && D.su) samandiraYer.set(D.giris[0], dalgaY(yem.x, yem.z, zaman), D.giris[2]);
  if (o.hal === 'vurdu' && !fz) { samandiraYer.y = -0.14 + Math.sin(zaman * 22) * 0.06; yatma = Math.sin(zaman * 17) * 0.7; }
  const cizimHal = o.hal === 'kaldir' ? 'cekim' : o.hal === 'guverte' ? 'tuttun' : o.hal;
  makineSes(); eldeAdim(dt);
  olta.guncelle({ elde, tutucu: tutucudan, kalkHiz: o.hal === 'cekim' && o.faz === 'tasma' ? 26 * (0.6 + 0.4 * (o.vurGuc ?? 1)) / (1 + o.balik.kilo * 0.3) * sinirla(1.15 - (o.ipAra ?? 0) * 0.5, 0.15, 1) : o.hal === 'cekim' && o.ipUz != null ? 4.2 / (1 + o.balik.kilo * 0.12) * sinirla(1 - (o.ipAra ?? 0) * 3, 0, 1) + Math.max(0, -(o.ipAra ?? 0)) * 12 : null,
    acik: o.acik, klips: !!klipsM(), ipMi: ipMi(), fiz: fizikIste(g), yuzer: yuzer && suda1, suY: dalgaY(yem.x, yem.z, zaman),
    havada: ['hazir', 'ucus', 'suzul'].includes(o.hal), kursunGor: o.hal === 'kaldir' && dipli() && D.y > 0,
    kamera, yaw: bakis.yaw, egim: g.egim, yan: g.kamisYan, canli: g.canli, hal: cizimHal, gerilim: o.gerilim, sariyor: o.sariyor, tasma: o.tasma,
    takim: secim.takim, cesit: cesitNo(), yemTur: igneK(), yemli: yemHazir(), yemKalan: igGor(), hamurKalan: hamur.d, igneB: sahte() ? 1 : cengel().boy, kursunG: secim.kursun, yemBoy: igneBoy(), kamisSecimi: KAMISLAR[secim.kamis], makineSecimi: MAKINELER[secim.makine], misina: misina(), ipM: ipM(), turM: gercek() ? turCmSimdi() / 100 : undefined,
    savurma: o.hal === 'hazir' && !dikeyAt() && !dumen && (g.r2 > 0.6 || (klavye.has('Enter') && o.dolum > 0)),
  }, dt, zaman);
  kamisTemas(dt); kursunSes(); kamisSu(dt);
  { // sıkı değilse ağır kurşun ya da sert silkeleme makaradan misina çeker
    const L = D.L, bak = o.hal === 'bekle' && fz && !o.acik && !o.takili && !o.verme && !g.kaldir;
    if (bak && bekL != null) { bekAk += (Math.max(0, (L - bekL) / Math.max(dt, 0.001)) - bekAk) * Math.min(1, dt * 14); if (bekAk > 0.12) { bosalt(bekAk, dt); o.ip = Math.max(o.ip, o.derin); } } else bekAk = 0;
    bekL = bak ? L : null; }
  samGorunur = yuzer && !['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal); samYatma = yatma;
  otoYurur = sefer.otoYuru(dt); sefer.guncelle(dt); sahil.guncelle(dt); hal.guncelle(dt, Math.abs(gemiHiz) > 0.4, etkinlik.oynuyor);
  tekneIzle(dt);
  { const b = o.balik; // kaldırırken sudan güverteye geçiş yumuşak
    if (ekBalik && ekBalik !== b) ekBalik.ekY = undefined;
    ekBalik = b;
    if (b) { const hedef = o.hal === 'guverte' || (o.hal === 'kaldir' && tekneIci(b.x, b.z)) ? dunya.guverteY(b.x, b.z) : 0; b.ekY = ['kaldir', 'guverte'].includes(o.hal) ? (b.ekY ?? 0) + (hedef - (b.ekY ?? 0)) * Math.min(1, dt * 7) : o.hal === 'tuttun' ? 0 : undefined; } }
  katar.yurut(o.balik, o.hal, dt);
  balik.guncelle(dt, { akis: akintiGucu() * 0.35, kolay: !gercek() && (sade() || ayar.zorluk === 0), gurultu: Math.min(1, (Math.abs(gemiHiz) / 3 + (dumen ? 0.3 : 0)) * kira.t.ses) });
  denizIzle(dt);
  gSu.guncelle(dt, { deniz: deniz.g, hiz: gemiHiz, yan: dalgaY(3.2, -6.5, zaman) > dalgaY(-3.2, -6.5, zaman) ? 1 : -1, yagmur: hava.yagmur, ortu: yagis.ortulu, bagli: sefer.bagli });
  kir.guncelle(dt, zaman, konum, () => kaptanUyan(['pis1', 'yika1', 'yika3'][Math.floor(Math.random() * 3)])); if ((ezanSn -= dt) < 0) { ezanSn = 2; ezan(); } tepkiIzle(dt);
  for (const k of klavye) if (k.startsWith('bas:') || k.startsWith('birak:')) klavye.delete(k);
};
// yeni mera keşfi, geçen tekneler: selam, korna, pancar motoru
// iskelede kaptanın sözleri, kedi ile köpeğin sesi
let kiyidaydi = false, bagliydi = true, patiSes = 15;
// kıyıdayken teknenin bağlanış yönü değişirse (odaya giriş) sen rıhtımdaki yerinde kalırsın
let kiyiTers = null, kiyiYer = null;
function eksenIzle(k, kx, kz) {
  if (kiyiTers !== kara.ters && kiyiTers !== null && kiyiYer && sefer.bagli) { [konum.x, konum.z] = kiyiya(...kiyiYer); bakis.yaw += Math.PI; kiyiTers = kara.ters; return; }
  kiyiTers = kara.ters; kiyiYer = k ? [kx, kz] : null;
}
function limanIzle(dt) {
  const k = sefer.bagli && karada(konum.x, konum.z), pt = dunya.kiyi?.pati, [kx, kz] = kiyiya(konum.x, konum.z), kyaw = bakis.yaw + (kara.ters ? Math.PI : 0); eksenIzle(k, kx, kz); if (pt) { // hayvanlar kendilerine en yakın kişiye bakar; herkesin ekranında aynı kişi
    const l = k ? [{ x: kx, z: kz, balik: para.liste.length > 0 }] : []; if (oda.acik && sefer.bagli) for (const s of oda.kisiler) { const d = s.id !== oda.kimlik && oda.durumu(s.id); if (d && karada(d.x, d.z)) { const [x, z] = kiyiya(d.x, d.z); l.push({ x, z, balik: (d.kg ?? 0) > 0 }); } }
    const u = (o) => Math.min(...Object.values(pt.h).map((h) => Math.hypot(o.x - h.g.position.x, o.z - h.g.position.z))); pt.oyuncu(l.sort((a, b) => u(a) - u(b))[0] ?? null);
  }
  // kaptan tekne bağlanınca, sen daha güvertedeyken söyler; iskelede söz esnafındır
  if (sefer.bagli && !bagliydi && zaman > 20 && para.liste.length) kaptanDe2('liman', 4, { gec: 2, ara: 5 }); bagliydi = sefer.bagli;
  if (k && !kiyidaydi) esnaf.yeniGelis(); kiyidaydi = k; if (k && !menuAcik && !arayuzAcik() && bildirimSure <= 0) { const s = esnaf.gec(dt, kx, kz, GECER); if (s) esnafDe(s); }
  if (!k || !pt) return;
  if ((patiSes -= dt) < 0) { patiSes = 14 + Math.random() * 26; const kp = Math.random() < 0.55, p = (kp ? pt.h.kopek : pt.h.kedi).g.position, dx = p.x - kx, dz = p.z - kz, m = Math.hypot(dx, dz), pan = sinirla((dx * Math.cos(kyaw) - dz * Math.sin(kyaw)) / (m || 1), -0.8, 0.8); if (m < 30) kp ? S.havla(m, pan) : S.miyavla(m, pan); }
}
let izSaat = 0, gecenDendi = 0, pat = 0, selamAn = -99; const selamlar = new Map();
function denizIzle(dt) {
  yarisma.guncelle(); skorbord.guncelle(yarisma, konum.kat === -1 || karada(konum.x, konum.z) || kamarada(konum.x, konum.z)); sofra.guncelle(); tezgah.guncelle(dt, sofra.say); asci.guncelle(dt); yemek.guncelle(dt, konum); enerji.guncelle(dt, { uyku: !!salon.yatak, balik: o.hal === 'cekim' && o.balik ? KG(o.balik) : 0, gerilim: o.gerilim ?? 0, sariyor: o.sariyor, oturuyor: sandalye.oturuyor || dumen || !!salon.aktif, olta: !['hazir', 'tuttun', 'guverte'].includes(o.hal), kosu: kosuT > 0, dalga: ruzgar.g }); kira.guncelle(dt); hasar.guncelle(dt); limanIzle(dt); otoSoz(dt); yunus.guncelle(zaman); if (o.hal === 'vurdu' && yayinHal !== 'vurdu' && yayin.yuksek) kaptanDe2('radyo2', 0, { ara: 6, olas: 0.5 }); yayinHal = o.hal; { const by = mangal.yanik && mangalYakin(); if (by !== atesBasi) document.body.classList.toggle('ates', atesBasi = by); const u = ufleme(by, oda.konus.mik.izin === 'granted', dt); if (u > 0.05) mangal.ufle(u); } mangal.guncelle(zaman, konum, Math.abs(gemiHiz) > 1.5); yayin.guncelle(zaman, konum, !oda.acik && !$('oda')?.hidden, kiyiDurum());
  const [b, m] = dunya.filo.yakin(); let pan = 0;
  if (b && m < 160) {
    const [lx, lz] = yerele(balik.tekne, b.x, b.z); pan = sinirla(Math.sin(Math.atan2(lx - konum.x, -(lz - konum.z)) + bakis.yaw), -0.85, 0.85);
    if (b.tip !== 'yelken' && (pat -= dt) < 0) { const hizli = b.v > 0.6; pat = (b.boy > 15 ? 0.13 : 0.19) * (hizli ? 1 : 2.1) * (0.94 + Math.random() * 0.12); if (hizli || b.boy < 12) S.pancar(m, pan, b.boy > 15 ? 1.5 : 1); }
  }
  baba.guncelle(dt, { mera: secim.mera, x: balik.tekne.x, z: balik.tekne.z, vakit: vakitAdi(), oltadaki: balikta() || o.hal === 'tuttun' ? o.balik : null, mesgul: balikta() || menuAcik || arayuzAcik() || diyalog.acik || harita.acik || sefer.bagli, obekler: balik.obekler });
  gezi.guncelle(dt, { mera: secim.mera, x: balik.tekne.x, z: balik.tekne.z, mesgul: balikta() || menuAcik || arayuzAcik() || diyalog.acik || harita.acik || sefer.bagli, gorulen: () => ({ flamingo: !!dunya.flamingo, caretta: !!gokDeniz.kaplumba?.visible, yunus: !!yunus.suru?.some((y) => y.visible), kusak: gokDeniz.kusakVar }) });
  if ((izSaat -= dt) > 0) return; izSaat = 0.5;
  if (!sefer.bagli && gemiHiz < 0.5) for (const g of balik.gecenler()) if (g.oyalanir && g.no !== gecenDendi && Math.hypot(g.x - balik.tekne.x, g.z - balik.tekne.z) < 40 && kaptanDe2('g' + g.id, 2)) gecenDendi = g.no;
  const n = kesfet(secim.mera, mera(), balik.tekne.x, balik.tekne.z);
  if (n) { gorev.olay('kesif'); S.para(); bildir(`Yeni mera keşfettin: ${n.ad} · ${n.derin} m`, 5); const s = para.ogren(60); if (s) setTimeout(() => bildir(`Seviye ${s}: ${unvan(s)}!`, 5), 5200); }
  if (!b || b.el || m > (b.boy > 40 ? 420 : 65) || zaman - selamAn < 45 || zaman - (selamlar.get(b.ad) ?? -9e9) < 900 || balikta()) return;
  selamAn = zaman; selamlar.set(b.ad, zaman); selamla(b, m, pan); if (b.tip === 'sahil') return; if (ayar.kaptan !== 0 && laf && !kaptanUyuyor() && m < 80 || b.boy > 40 && Math.random() < 0.5) { setTimeout(() => laf.at(b), b.boy > 40 ? 6500 : 5200); return; }
  if (b.tip === 'yelken') kaptanDe2('yelken', 3, { gec: 2, ara: 60 }); else { const k = b.boy < 40 && Math.random() < 0.35; kaptanDe2(k ? 'korna' : 'tekne', k ? 3 : 5, { gec: 2, ara: 60 }); }
}
// önce düdük, sonra bizimki karşılık verir, ardından kaptanlar laf atışır
const tekneYeri = (b) => { const [lx, lz] = yerele(balik.tekne, b.x, b.z); return [Math.hypot(lx - konum.x, lz - konum.z), sinirla(Math.sin(Math.atan2(lx - konum.x, -(lz - konum.z)) + bakis.yaw), -0.85, 0.85)]; };
function selamla(b, m, pan) { S.korna(m, pan, duduk(b.tip, b.boy)); if (b.boy < 40) { bildir(`${b.ad} selam verdi.`, 3); setTimeout(() => S.korna(4, 0, 'taka'), 2900); } }
const laf = lafKur({ yaz: (ad, s) => bildir(`${ad}: ${s}`, 4.5), konusuyor: () => kaptanSes.konusuyor, yer: tekneYeri, uygun: () => !balikta() && !menuAcik && !arayuzAcik() && !diyalog.acik && !harita.acik && !sefer.bagli,
  kaptan: (id) => { if (!kaptanBende()) return true; /* bizimkinin sözü yürütenden gelir */ if (!kural.sor(id) || !kaptanSes.soyle(id)) return false; kural.soylendi(id); sozYay(id); bildir('Kaptan: ' + metin(id), 4.5); return true; } });
// kaptan olanı biteni izler: tepkileri tepki.js'te
const tepki = tepkiKur({ taze: kural.taze, soyle: (id, kes) => {
  if (menuAcik || diyalog.acik || harita.acik || !kural.sor(id) || (ortakSoz(id) && !kaptanBende()) || !kaptanSes.soyle(id, kes)) return false; kural.soylendi(id); sozYay(id, kes);
  if (bildirimSure < 0.6) bildir('Kaptan: ' + metin(id), 3.2); return true;
} });
function kaptanDe2(ad, n, s) { return ayar.kaptan !== 0 && tepki.de(ad, n, s); }
const esDurum = () => { let esCek = false, esAldi = false; if (oda.acik) for (const k of oda.kisiler) { if (k.id === oda.kimlik) continue; const h = oda._.durumlar.get(k.id)?.h; if (h === 2) esCek = true; else if (h === 4) esAldi = true; } return { esCek, esAldi }; };
function tepkiIzle(dt) {
  const b = o.balik, m = kacMesaj; if (o.hal !== 'hazir') kacMesaj = '';
  tepki.guncelle(dt, { hal: o.hal, kilo: b?.kilo ?? 0, tur: b?.id ?? '', iriSinir: Math.max(1.2, Math.min(4, guc4().kg * 0.35)), gerilim: o.gerilim ?? 0, bos: o.bos ?? 0, kepce: o.kepceT != null && o.kepceT > 0, kafa: o.faz === 'kafa' || (o.hal === 'cekim' && b?.huy === 'kafaci' && o.faz && o.faz !== 'yorgun' && o.faz !== 'zipla'),
    kacti: !!m, kop: /kop|kes|dolan|bitti/i.test(m), zorlandi: /Misina koptu! /.test(m), zayif: (o.igne ?? 1) < 0.5, rekor: !!o.yeniRekor && !o.ilkKez, kos: o.faz === 'kos', yorgun: o.faz === 'yorgun', yuzde: !!b && b.y > -1.6, yokluyor: o.hal === 'bekle' && !!o.dizi,
    kova: para.liste.length, yemSay: sahte() ? 99 : para.yem(secim.yem), kisi: oda.acik ? oda.kisiler.length : 0, ...esDurum(), yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, dipte: dipli(), icerde: icerideyim(), yol: Math.abs(gemiHiz) > 0.8, yayin: yayin.durum.oynuyor, takili: !!o.takili, yemli: o.hal === 'bekle' || yemHazir(), elBos, kosuyor: kosuT > 0, oturuyor: sandalye.oturuyor, dumen, kiyi: sefer.bagli || karada(konum.x, konum.z), menu: menuAcik || arayuzAcik(), duyar: kaptanDuyulur(3) });
  hatira.guncelle(dt, { hal: o.hal, mera: secim.mera, yem: secim.yem, kisi: oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik).length : 0, enerji: enerji.v, uygun: !sahte() && !sefer.bagli && !karada(konum.x, konum.z) });
  seslenen.guncelle(dt, { hal: o.hal, yem: secim.yem, yemSay: sahte() ? 99 : para.yem(secim.yem), taze: igneTaze(), takili: yemHazir(), kova: para.liste.length, yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, enerji: enerji.v, vakit: vakitAdi(), icerde: icerideyim(), uygun: !sefer.bagli && !karada(konum.x, konum.z) });
  if (kaptanSes.konusuyor && kural.kesilsin()) kaptanSes.sus();
  kosuT = Math.max(0, kosuT - dt);
}
// kendi işini yaparken ettiği laf havaya ve denize uysun
const hatira = hatiraKur({ soyle: (id) => ayar.kaptan !== 0 && kaptanSoyle(id) });
const seslenen = hitapKur({ soyle: (id) => ayar.kaptan !== 0 && kaptanSoyle(id) });
const kaptanUyan = (id) => {
  if (kaptanUyuyor()) return false;
  if (id === 'bak3' && hava.bulut < 0.45 || id === 'bak4' && (ruzgar.g > 0.4 || hava.yagmur > 0.05) || id === 'bak2' && (hava.yagmur > 0.2 || dunya.vakit() === 'gece') || id === 'bak5' && ruzgar.g < 0.4 || id === 'bak1' && dunya.vakit() === 'gece') id = ruzgar.g > 0.4 ? 'bak5' : hava.bulut > 0.45 ? 'bak3' : hava.yagmur > 0.05 ? 'bak3' : 'bak4';
  if (id === 'sohbet7' && hava.bulut < 0.45) id = 'sohbet2'; if (id === 'sohbet4' && (sefer.suruyor || o.hal !== 'bekle')) id = 'sohbet3';
  if (!kural.taze(id)) { const k = id.replace(/\d+$/, ''), l = k === 'bak' || k === 'sohbet' ? [] : [1, 2, 3, 4, 5].map((n) => k + n).filter((x) => metin(x) && kural.taze(x)); id = l[Math.floor(Math.random() * l.length)]; if (!id) return false; } // hepsi söylendiyse susar
  return kaptanSoyle(id);
};
// gerçek saatle vakit girince: yazı, sonra uygunsa kaptanın sözü
let ezanSn = 5; const ezan = ezanIzle((ad, sehir) => { bildir(`${ad} vakti girdi · ${sehir}`, 6); setTimeout(() => kaptanSoyle(Math.random() < 0.5 ? 'ezan1' : 'ezan2'), 7000); });
// arkadaşın balığı yorulup bordaya geldiyse, yanındaki boştaki kişi kepçeyi tutar (R3 / G)
const YARDIM_YAKIN = 2.8;
const yardim = {
  kim: null, ad: '', eski: false, yut: false, takip: null,
  bak() {
    this.kim = null;
    if (this.takip) { const d = oda.durumu(this.takip.id); // birlikte alınan balık güverteye kondu mu?
      if (!d || zaman - this.takip.an > 14) this.takip = null;
      else if (d.b && (d.h === 4 || d.h === 5)) { S.para(); titret([0.4, 0.3, 0.1]); bildir(`${this.takip.ad} ile birlikte aldınız: ${TURLER[d.b[0]].ad}!`, 3.5); this.takip = null; } }
    if (!oda.acik || dumen || menuAcik || kovam.elde || konum.kat || karada(konum.x, konum.z) || !['hazir', 'bekle', 'suzul'].includes(o.hal)) return;
    let en = YARDIM_YAKIN;
    for (const k of oda.kisiler) { const d = k.id === oda.kimlik ? null : oda.durumu(k.id), u = d?.kh ? Math.hypot(d.x - konum.x, d.z - konum.z) : 99; if (u < en) { en = u; this.kim = k.id; this.ad = k.ad; } }
  },
  tut() { oda.olay({ ne: 'kepceTut', k: this.kim }); this.takip = { id: this.kim, ad: this.ad, an: zaman }; S.savurma(0.2); titret([0.2, 0.3, 0.08]); bildir(`Kepçe sende: ${this.ad} balığı getiriyor.`, 2.2); },
  geldi(kim, y, ad) { // balığın sahibi: arkadaşım kepçeyi uzattı
    const d = oda.durumu(kim); if (y.k !== oda.kimlik || !kepcelik() || !d || d.ka || Math.hypot(d.x - konum.x, d.z - konum.z) > YARDIM_YAKIN + 1.5) return;
    o.yardim = kim; o.kepceT = 0; o.kepceKac = 0; S.savurma(0.2); titret([0.2, 0.3, 0.08]); bildir(`${ad ?? 'Arkadaşın'} kepçeyi tuttu: misinayı gergin tut.`, 2);
  },
};
// iki misina suyun üstünde uzun süre çapraz durursa dolaşır: ikisi birlikte tuşu tutunca ya da biri oltasını toplayınca açılır
const oltamSuda = () => ['suzul', 'bekle', 'vurdu'].includes(o.hal);
const capraz = (a, b, c, d) => { // a-b ile c-d doğru parçaları (x, z) kesişiyor mu; uçların dibi sayılmaz
  const rx = b[0] - a[0], rz = b[1] - a[1], sx = d[0] - c[0], sz = d[1] - c[1], p = rx * sz - rz * sx; if (Math.hypot(rx, rz) < 0.8 || Math.hypot(sx, sz) < 0.8 || Math.abs(p) < 1e-3) return false;
  const t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / p, u = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / p; return t > 0.12 && t < 0.98 && u > 0.12 && u < 0.98;
};
const DOLAS_SURE = 8, COZ_SURE = 1.6;
const dolas = {
  kim: null, ad: '', tut: false, dost: 0, coz: 0, ayri: 0, ara: 60, adim: 0, uyari: 0, sayac: new Map(),
  basla(kim, ad) { this.kim = kim; this.ad = String(ad ?? 'Arkadaşın').replace(/[<>&]/g, ''); this.coz = this.ayri = this.dost = 0; this.sayac.clear(); S.uyari(); titret([0.3, 0.3, 0.12]); bildir(`Oltan ${this.ad} ile dolaştı.`, 3); },
  bitir(m) { this.kim = null; this.tut = false; this.dost = 0; this.ara = 300; if (m) { S.secim(); bildir(m, 2.5); } },
  geldi(kim, y, ad) {
    if (y.k !== oda.kimlik) return;
    if (y.ne === 'cozul') { if (this.kim === kim) this.bitir('Oltalar çözüldü, eline sağlık.'); }
    else if (!this.kim && oltamSuda()) this.basla(kim, ad);
  },
  bak(dt) {
    if (this.kim) {
      const d = oda.acik ? oda.durumu(this.kim) : null; this.dost = d?.cz === 2 ? 1 : 0;
      if (!oltamSuda()) return this.bitir('');
      this.ayri = d && d.suda && d.h === 1 && d.cz ? 0 : this.ayri + dt; if (this.ayri > 2.5) return this.bitir('Oltan kurtuldu.');
      if (this.tut && this.dost && (this.coz += dt) > COZ_SURE) { oda.olay({ ne: 'cozul', k: this.kim }); this.bitir('Oltalar çözüldü, eline sağlık.'); }
      return;
    }
    this.ara -= dt; this.uyari -= dt; if ((this.adim += dt) < 0.25) return; const gec = Math.min(1, this.adim); this.adim = 0;
    if (!oda.acik || sefer.bagli || !oltamSuda() || Math.abs(gemiHiz) > 0.5) return void this.sayac.clear();
    const y = D.su ? D.giris : [D.x, D.y, D.z], a = [olta.uc.x, olta.uc.z], b = [y[0], y[2]];
    for (const k of oda.kisiler) {
      const d = k.id === oda.kimlik ? null : oda.durumu(k.id); if (!d?.suda || !d.ye || d.cz == null || d.cz) { this.sayac.delete(k.id); continue; }
      const c = capraz(a, b, [d.uc[0], d.uc[2]], [d.ye[0], d.ye[2]]);
      if (d.h === 2) { if (c && this.uyari < 0) { this.uyari = 45; bildir(`${k.ad} balık çekiyor, misinası senin oltanın üstünde: topla ya da kenara al.`, 3.5); } continue; }
      const s = Math.max(0, (this.sayac.get(k.id) ?? 0) + (c ? gec : -gec)); this.sayac.set(k.id, s);
      if (s > DOLAS_SURE && this.ara < 0 && oda.kimlik < k.id) { oda.olay({ ne: 'dolas', k: k.id }); return this.basla(k.id, k.ad); }
    }
  },
};
// limanda bağlıyken de avlanılır: yemli oltayla küpeştede, açık suya dönükken
const rihtim = (x, z) => { const [a, b] = kiyiya(x, z); return b > 15.8 || (a > 2.95 && a < 5.6 && b > -8.2); }; // iskele ve rıhtım: olta buraya düşmez
const limanAv = () => { if (!sefer.bagli || sefer.kalkiyor || elBos || oltalik || !yemHazir() || karada(konum.x, konum.z)) return false; if (yuksekte()) return ustAvda() && !rihtim(konum.x + ustYan() * 3, konum.z);
  if (kamarada(konum.x, konum.z)) return false; const u = bakisYonu(), x = konum.x + u.x * 1.7, z = konum.z + u.z * 1.7; return !tekneIci(x, z) && ![1.7, 3, 5, 7].some((m) => rihtim(konum.x + u.x * m, konum.z + u.z * m)); };
const acilir = () => konsolda() || !yemHazir(); // elinde yemli olta varken tek basış tekneyi kaldırmaz: dümene geçilir ya da menüden açılınır
const kepcelik = () => o.hal === 'cekim' && !!o.kepce && o.dinc <= 0.4 && o.kepceT == null;
// eldeki ve küpeştedeki kamışlar yerden adam boyuna kadar: içlerinden geçilmez
const kamisIzi = (x, z, uc) => { const u = uc[1] > 2.05 ? Math.max(0.12, 0.95 / (uc[1] - 1.1)) : 1; return [x, z, x + (uc[0] - x) * Math.min(1, u), z + (uc[2] - z) * Math.min(1, u)]; };
function guverteKamislari() {
  const l = []; if (oltalik) l.push([oltalik.x - oltalik.yon * 0.12, oltalik.z, oltalik.x + oltalik.yon * 0.6, oltalik.z]); else if (!dumen && !elBos && !yuksekte() && !konum.kat && !karada(konum.x, konum.z)) l.push(kamisIzi(konum.x, konum.z, [olta.uc.x, olta.uc.y, olta.uc.z]));
  for (const k of oda.kisiler) { const d = k.id === oda.kimlik ? null : oda.durumu(k.id); if (!d) continue; if (d.ol) l.push([d.ol[0] - d.ol[2] * 0.12, d.ol[1], d.ol[0] + d.ol[2] * 0.6, d.ol[1]]); else if (!d.bo && !d.ka && d.uc && Number.isFinite(d.x) && !karada(d.x, d.z)) l.push(kamisIzi(d.x, d.z, d.uc)); }
  return l;
}
let tahliyeSn = 0; const kepceEl = V(), kaptanSoyle = (id) => { if (kaptanUyuyor() || bildirimSure > 0 || menuAcik || diyalog.acik || harita.acik || !kural.sor(id) || (ortakSoz(id) && !kaptanBende()) || !kaptanSes.soyle(id)) return false; kural.soylendi(id); sozYay(id); bildir('Kaptan: ' + metin(id), 4.5); return true; };
// kepçe önce suyun üstünde uzanır, balığın önünden dalar, altına girip çemberi yüzeye çıkarır
function kepceNerede() {
  if (o.hal === 'kaldir') return o.yol === 'kepce' ? kepceYer : null;
  if (o.hal !== 'cekim' || o.kepceT == null) return null;
  const p = Math.min(1, o.kepceT / KEPCE_SURE), s = Math.min(1, p / 0.75), geri = 1.1 * (1 - s * s * (3 - 2 * s));
  const dx = konum.x - yem.x, dz = konum.z - yem.z, u = Math.hypot(dx, dz) || 1;
  return kepceYer.set(yem.x + dx / u * geri, p < 0.5 ? 0.4 - p * 1.5 : -0.35 + (p - 0.5) * 0.64, yem.z + dz / u * geri);
}
const ciz = (dt) => {
  const g = sonG;
  if (!g) return;
  { const y = o.yardim && oda.durumu(o.yardim), e = y || { x: konum.x, z: konum.z, yaw: bakis.yaw }; kepce.goster(kepceNerede(), o.balik ? sinirla(0.7 + o.balik.olcek * 0.6, 0.8, 1.7) : 1, kepceSap(e.x, e.z, e.yaw, kepceEl).setY(1.1 + (!y && ustte() ? UST.ek : 0))); }
  olta.goster(true);
  olta.ciz(grafik.d.ipKalin, cizici.getPixelRatio());
  olta.samandiraKoy(samandiraYer, samGorunur, samYatma);
  oltaliklar.diz([...(oltalik ? [{ id: 'ben', ...oltalik, renk: kamis().blank, ad: oda.adim || kayit.kisa || 'Oltam' }] : []), ...oda.kisiler.flatMap((k) => { const d = k.id === oda.kimlik ? null : oda.durumu(k.id); return d?.ol ? [{ id: k.id, x: d.ol[0], z: d.ol[1], yon: d.ol[2], renk: d.kr, ad: k.ad }] : []; })]);
  olta.goster(oltaGor = elde > 0 && !yayin.bakiyor && !salon.aktif);

  nisan.visible = !menuAcik && !dumen && !dikeyAt() && o.hal === 'hazir' && (g.r2 > 0.6 || (klavye.has('Enter') && o.dolum > 0));
  if (nisan.visible) { nisan.position.copy(bakisYonu()).multiplyScalar(18).setY(0.08); nisan.scale.setScalar(1.4 + Math.sin(zaman * 6) * 0.15); }

  oda.kare(dt, grafik.d.insanKare);
  { const k = dunya.insanlar.kaptan.durum; k.agiz = kaptanSes.acik; k.suruyor = sefer.suruyor || sefer.kalkiyor; k.dumende = dumen; k.surucu = oda.surucu; izin.guncelle(dt); k.gorev = izin.gorev; k.asci = asci.acik; k.takili = izin.takili || k.suruyor || !!oda.surucu; k.oyuncu = !dumen && yuksekte() ? null : konum; k.bakis = bakis.yaw; k.oltada = o.hal !== 'hazir'; k.konus = diyalog.acik; k.sesli = kaptanSes.konusuyor; k.cekim = o.hal === 'cekim' || o.hal === 'kaldir'; k.sevinc = o.hal === 'guverte' || o.hal === 'tuttun'; k.soyle = kaptanUyan; k.izle = kaptanIzi(); kaptanKisi(k); bekleyenSozIzle();
    k.gece = dunya.vakit() === 'gece'; k.uykusuz = k.suruyor || dumen || !!oda.surucu || !!k.gorev || sefer.yanasiyor || deniz.g > 0.6 || hava.yagmur > 0.12 || hasar.d < 45; k.horla = (y) => S.horul?.(Math.hypot(y.x - konum.x, y.z - konum.z), panYer(y.x, y.z)); k.oltalar = guverteKamislari();
    k.yagmur = hava.yagmur > 0.15; k.pis = kir.kirlilik() > 2.5; if ((tahliyeSn -= dt) < 0) { tahliyeSn = 1.2; const s = hava.yagmur > 0.15 || deniz.g > 0.8 ? null : gSu.birikinti(); if (s) gSu.sil(s.x, s.z); } }
  dunya.insanlar.odada(oda.acik); dunya.insanlar.izle(konum, o.hal === 'cekim' || o.hal === 'kaldir', o.hal === 'guverte' && o.t < 3.5);
  tuslarGoster();
  havaAdimi(dt); dunya.altGoster(dumen ? { x: 0, z: -5, kat: 0 } : konum, balik.tekne.h); dunya.guncelle(dt, zaman, akintiGucu(), demirli || sefer.bagli); dunya.konsol(zaman, { mera: mera(), yer: balik.tekne, hiz: gemiHiz, motor: motorSes, gaz: dumen ? gazKolu : Math.max(-1, Math.min(1, gemiHiz / EN_HIZ)), demir: demirli, yakin: dumen || konum.kat === 0 && konum.z < -1.5 });
  kutuT = (kutuT + 1) % 12; if (!kutuT) { dunya.yemKutusu.sahip(oda.yerim ?? 0, oda.adim || kayit.kisa || 'Yem kutum', konum.x < kutumBen().x ? -1 : 1); { const l = oda.kutular(); dunya.yemKutusu.digerleri(l); MASA.sira = 1 + l.reduce((a, k) => Math.max(a, k.yer), oda.yerim ?? 0); }
    const no = oda.yerim ?? 0; kovaPaylas(); dunya.malzeme.diz([{ id: 'ben', ad: oda.adim || kayit.kisa || 'Çantam', yer: no, kv: kovam.gorunen(), sirtta: karada(konum.x, konum.z), acik: (menuAcik && menuCanta) || (o.hal === 'hazir' && !elBos && cantaUzak() < 1.1 && cantada()) }, ...oda.cantalar()]); }
  kovam.guncelle(dt, sefer.bagli); poset.guncelle(dt); dunya.malzeme.guncelle(dt, (id) => (id === 'ben' ? kovam.elYeri() : oda.kovaEli(id)), kovam.gorunen()); kasa3d.tasi(dunya.malzeme.kova('ben')); dunya.malzeme.ic('ben', kasa3d.ic); { if (kovam.bakar) kutuAcT = Math.max(kutuAcT, zaman + 0.7); if (para.liste.length !== kutuSay) { if (para.liste.length > kutuSay && kutuSay >= 0) kutuAcT = zaman + 2.5; kutuSay = para.liste.length; } const v = !kovam.elde && zaman < kutuAcT; dunya.malzeme.kutu('ben', para.kutular, v, dt); kasa3d.goster(v || dunya.malzeme.kapakAcik('ben')); }
  for (const [id, k] of dostKova) { dunya.malzeme.ic(id, kasa3d.dostIc(k)); dunya.malzeme.kutu(id, k.q, dostAcik(id, k), dt); }
  kasa3d.canlan(dt, (k) => { const u = Math.hypot(konum.x - k.x, konum.z - k.z); if (u < 5 && !karada(konum.x, konum.z)) S.cirpinti(0.16 * (1 - u / 5), sinirla(Math.sin(Math.atan2(k.x - konum.x, konum.z - k.z) + bakis.yaw), -1, 1)); });
  dunya.yemKutusu.goster({ liste: TAKIMLAR[secim.takim].yem, stok: (k) => (YEM_PAKET[k]?.sahte ? para.yem(k) : para.yemBoy(k)), secili: seciciAcik ? secim.yem : null, boy: secim.yemBoy, t: zaman, dt, bosIgne: !yemHazir(), acik: seciciAcik });
  const suda = o.hal === 'bekle' || o.hal === 'vurdu' || o.hal === 'cekim';
  if (!suda) capa = null; else capa ??= { x: yem.x, z: yem.z };
  if (capa && Math.hypot(yem.x - capa.x, yem.z - capa.z) > 11) capa = { x: yem.x, z: yem.z };
  const cihazSira = grafik.d.sinir ? (cihazNo = (cihazNo + 1) % 3) : 0; // kare sınırlı kademede radar ve sonar saniyede on kez tazelenir
  if (ayar.gCihaz !== 0 && (!grafik.d.sinir || cihazSira === 1)) yankiCiz({ cekim: o.hal === 'cekim', isaret: ayar.bulucu === 3, su: kesir(denizAn().su), konum, suda, t: zaman, mera: mera(), balik, yaw: bakis.yaw, yem, merkez: capa ?? atisNoktasi(), yemDerin: o.hal === 'cekim' ? o.derin : suda ? yemDerinligi() : null, tekne: balik.tekne });
  if (cihazSira === 0) radarCiz({ acik: ayar.radar !== 0 && !menuAcik, konum, yaw: bakis.yaw, balik, yem, suda, resimli: ayar.bulucu === 3, fov: 2 * Math.atan(Math.tan(kamera.fov * Math.PI / 360) * kamera.aspect), meraId: secim.mera, mera: mera(), dumen, yolda: sefer.suruyor, hedef: sefer.hedef, filo: dunya.filo.liste, iskele: iskelePozu(secim.mera) });
  { const kp = dunya.insanlar.kaptan.yer, bx = dumen ? 0 : konum.x, bz = dumen ? DUMEN.goz : konum.z; kaptanSes.guncelle(() => ({ x: kp.x, z: kp.z, yaw: kp.yaw, kam: kamarada(kp.x, kp.z) })); kulakVer({ x: bx, z: bz, yaw: bakis.yaw, pitch: bakis.pitch, kam: !dumen && konum.kat === -1 ? 2 : kamarada(bx, bz) }); }
  hudSn += dt; if (grafik.kat > 3 || !['hazir', 'bekle'].includes(o.hal) || (hudNo ^= 1) || o.hal !== hudHal) { hud(hudSn); hudSn = 0; hudHal = o.hal; } // hafif ayarda yazılar iki karede bir tazelenir
  if (deneme?.kamera) { kamera.position.set(...deneme.kamera[0]); kamera.lookAt(...deneme.kamera[1]); }
  tahtaKoy(); balik.ekranaKoy(kamera); yayin.ekranaKoy(kamera);
  dunya.toplu.guncelle(dt); cizici.render(sahne, kamera); golgelik.isle();
  if (fotoIste) fotoAl();
  if ((dokuSn -= dt) < 0) { dokuSn = 0.7; if (['hazir', 'bekle'].includes(o.hal) && !acilis?.acik) dokuSn = dokuHazirla(yakinTurler(), cizici) ? 0.2 : 6; }
};
let dokuSn = 1, sesIndi = false;
// perde kalkmadan: bu yerin balık desenleri, kovadaki balıklar ve dünya bütünüyle hazırlanır; oyun sonradan parça beklemez
async function sonHazirlik(ms) {
  const son = performance.now() + ms, bekle = (n) => new Promise((r) => setTimeout(r, n));
  const desen = (async () => { while (performance.now() < son && dokuHazirla(yakinTurler(), cizici)) await bekle(12); while (performance.now() < son && desenBitir()) await bekle(0); })();
  await Promise.all([desen, dunya.hepsiniHazirla(ms)]);
}
const yakinTurler = () => { const m = new Map(); for (const b of balik.liste) { const u = Math.hypot(b.x, b.z); if (u < (m.get(b.id) ?? 1e9)) m.set(b.id, u); } return [...m].sort((a, b) => a[1] - b[1]).slice(0, 14).map((x) => x[0]); }; // en yakındaki türden başlar
const pil = pilKur({ ayar, menu: () => menuAcik, imza: () => [bakis.yaw, bakis.pitch, konum.x, konum.z, (sonG?.egim ?? 0) / 20, (sonG?.kamisYan ?? 0) / 20, sonG?.r2 ?? 0, sonG?.l2 ?? 0],
  mesgul: () => !['hazir', 'bekle'].includes(o.hal) || o.tik > 0 || !!dumen || Math.abs(gemiHiz) > 0.3 });
let cizSinir = 0;
let kareSayisi = 0, sonCiz = 0, cizVakti = 0, sonCizZaman = 0, durdu = false;
let cihazNo = 0;
// zayıf bilgisayar: hesap sürenin çoğunu yiyorsa çizime sıra kalmaz; o zaman bilgisayar da telefonun uzun adımına geçer, rahatlayınca döner
let hesapPay = 0, yavas = false;
const hafifMi = () => cizSinir > 0 && cizSinir <= 40 && (yavas || dokunur()); // kare sınırlı telefon: her çizime bir hesap (misina kendi içinde yine ince adımla yürür)
function ilerlet(simdi) {
  // yavaş telefonda geciken kare daha çok hesap, o da daha geç kare demekti: adım uzar, çok gecikince oyun hızlanmaya çalışmaz
  const hafif = hafifMi(), ara = Math.min(simdi - once, hafif ? 140 : 250); // uzun donmada oyun ileri sıçramasın
  if (ara < 5) return;
  once = simdi;
  for (let i = 0, n = Math.ceil(ara / (hafif ? 36 : 20)); i < n; i++) hesapAdimi(ara / n / 1000);
  hesapPay += ((performance.now() - simdi) / ara - hesapPay) * Math.min(1, ara / 2000);
  if (yavas ? hesapPay < 0.15 : hesapPay > 0.6) yavas = !yavas;
}
// Çizim döngüsünde çıkan tek bir hata oyunu dondurmasın: kare atlanır. Üst üste sürerse oyuncuya yenileme önerilir.
let hataSay = 0;
const koru = (is) => { try { is(); hataSay = 0; } catch (e) { if (hataSay++ < 3) console.error(e); if (hataSay === 90) window.oyunHata?.('Oyunda bir sorun oldu. Yenileyince kaldığın yerden devam edersin.'); } };
const kareAdimi = (simdi) => koru(() => kare1(simdi));
const kare1 = (simdi) => {
  const isBas = performance.now();
  const sinir = pil.sinir(grafik.d.sinir, simdi); if (sinir !== cizSinir) { cizSinir = sinir; olcum = simdi; kare = isSure = 0; }
  // çizime yalnız çizimin kendi saati karar verir. Hesabın saatine (once) bakılırsa geciken karede aşağıdaki yedek döngü araya girer, çizim hep atlanır
  const cizme = sinir && simdi < cizVakti - 4;
  if (!cizme || (hafifMi() ? simdi - once >= 30 : !pil.acik || simdi - once >= 13)) ilerlet(simdi); // hızlı ekranlı telefonda çizimsiz karede hesap da saniyede 60'ı geçmez
  if (cizme) return;
  sonCiz = simdi; cizVakti = sinir ? Math.max(cizVakti + 1000 / sinir, simdi) : simdi; // kareler düzensiz gelse de ortalama sınırı tutar
  if (olcuyor || !acilis || acilis.bosta) return; // perde arkasında modeller inerken çizim yapılmaz: yükleme hızlanır
  akicilik(simdi);
  ciz(sinirla(zaman - sonCizZaman, 0, 0.1)); sonCizZaman = zaman; kareSayisi++; isSure += performance.now() - isBas;
};
// çizim gecikince devreye girer (zayıf bilgisayarda ancak 200 ms gecikince: sık girerse çizime sıra bırakmıyor. Telefonda ölçüldü, fark etmedi); gizli sekmede ve çizim tümden durunca oyun bekler
setInterval(() => {
  const simdi = performance.now();
  if (durdu) return;
  if (document.hidden || simdi - sonCiz > 1500) { once = simdi; return; }
  if (simdi - once > (hafifMi() ? (dokunur() ? 60 : 200) : pil.acik && cizSinir ? 45 : azKare ? 13 : 20)) try { ilerlet(simdi); } catch (e) { if (hataSay < 3) console.error(e); }
}, 4);
cizici.setAnimationLoop(kareAdimi);
// ekran kartı bağlantısı düşerse (telefonda uygulama değiştirince olur) 4 sn içinde dönmezse yenileme önerilir
let kayip = 0;
cizici.domElement.addEventListener('webglcontextlost', () => { clearTimeout(kayip); kayip = setTimeout(() => window.oyunHata?.('Görüntü durdu. Yenileyince kaldığın yerden devam edersin.'), 4000); });
cizici.domElement.addEventListener('webglcontextrestored', () => { clearTimeout(kayip); if (!acilis.acik) window.oyunAcildi?.(); });
acilis = acilisKur({ oda, modeller: () => Promise.all([dunya.model, dunya.insanlar.hazir, dunya.kiyi.hazir, dunya.gokHazir]).then(() => kira.baslat()), olcum: ilkOlcum, olcuyor: () => olcuyor, kareler: () => kareSayisi, derle: () => dunya.binerken(), son: sonHazirlik, giriste: () => !$('oda').hidden && !$('oda').classList.contains('icerde'), saatBak: () => saat.tahminBak(), sakin: (v) => dunya.anlik(v), bitti: () => { klavye.clear(); if (!sesIndi && !navigator.connection?.saveData && ayar.sesKaptan !== 0) { sesIndi = true; setTimeout(() => kaptanSes.indir(['ger', 'bos', 'kacis', 'kacti', 'takil', 'yemsiz', 'dok', 'kop', 'kafa', 'iri', 'agir', 'rast', 'yarim', 'gene', 'al'].flatMap((k) => [k, ...Array.from({ length: 8 }, (_, i) => k + (i + 1))])), 20000); } } });
acilis.basla(!!devam?.bindi);
// yalnız yerel denemede: dışarıdan bakış ve durum okuma
const ayrinti = ayrintiKur({ uyarilar: (git) => { ekran.yol.gordum(); return ekran.yol.uyarilar(git); }, hasar: () => hasar, dh: denizAn, kol: () => kol.bagli, rozet: () => { const r = document.querySelector('#ayarlarAc .guncRozet'); return !!r && !r.hidden; }, mevsim() {
  const idler = Object.entries(mera().balik).sort((a, b) => b[1] - a[1]).map(([k]) => k), l = bolOlan(idler), giden = cekilen(idler), gece = vakitAdi() === 'gece';
  return [[l.length ? 'iyi' : 'orta', `${AYLAR[buAy() - 1]}: ${l.length ? l.join(', ') + ' zamanı' : 'bu merada mevsim durgun'}`, `Mevsimindeki balık çoğalır, daha hevesli vurur.${giden.length ? ` ${giden.join(', ').replace(/^./, (h) => h.toLocaleUpperCase('tr'))} bu sularda seyrek.` : ''}`],
    ...(gece ? [['iyi', ayIsigi() > 0.6 ? 'Gece: ay parlak' : 'Gece: ay karanlık', 'Gececi balıklar yer, gündüzcüler az vurur. Karanlıkta levrek, karagöz, lüfer cesurdur.']] : []), ...(hava.sis > 0.4 ? [['orta', 'Sis var', 'Kıyı görünmez, radara bakarak git.']] : [])];
}, oyun() {
  const d = dipDerin(), ideal = kursunlu() ? idealKursun(d) : 0, oran = secim.kursun / (ideal || 1), m = mera(), n = nokta(), top = Object.values(m.balik).reduce((a, b) => a + b, 0) || 1;
  return { h: balik.tekne.h, kursun: ideal && secim.kursun, ideal: Math.round(ideal / 10) * 10, uygun: oran > 0.7 && oran < 1.6, demir: demirli,
    takim: [['Kamış', kamis().ad], ['Makine', makine().ad], ['Misina', misina().ad], ['Köstek', kostek().ad], ...(sahte() ? [] : [['İğne', cengel().ad]]), ['Takım', TAKIMLAR[secim.takim].ad], ...(cesit().ad ? [['Bağlanış', cesit().ad]] : []), ['Yem', yemHazir() || !sahte() ? yemAdi() : 'İğne boş', sahte() ? '' : para.yem(secim.yem) + ' adet'], ...(ideal ? [['Kurşun', secim.kursun + ' g', 'en iyisi ' + Math.round(ideal / 10) * 10 + ' g']] : []), ['Kalama', yuzde(kalamaAyari)]],
    seven: Object.keys(m.balik).filter((k) => TURLER[k].yem[secim.yem] >= 0.5).map((k) => TURLER[k].ad).join(', '),
    yer: [['Mera', m.ad.split(' ·')[0]], ['Nokta', n?.ad ?? 'Açık su'], ['Derinlik', Math.round(d) + ' m'], ['Dip', DIP_AD[n?.dip ?? 'kum']], ['Tekne', demirli ? 'Demirde' : sefer.bagli ? 'İskelede' : 'Serbest'], ...(sefer.hedef ? [['Hedefe', Math.round(Math.hypot(balik.tekne.x - sefer.hedef[0], balik.tekne.z - sefer.hedef[1])) + ' m']] : [])],
    meraBalik: Object.entries(m.balik).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => [TURLER[k].ad, v / top > 0.18 ? 'bol' : v / top > 0.08 ? 'var' : 'az']) };
}, ana: anaMenu, dizin: araDizin, dokunda, don: () => { menuDon = { ana: true, acildi: arayuzAcik() }; }, ac: { menu: () => menuAc(true), harita: haritaAc, envanter: () => hal.ac('kasa'), saat: () => $('saatAc').click() } });
const ekranBos = () => !menuAcik && !arayuzAcik() && !balikta();
const ekran = ekranKur({ ayrinti: ayrintiAc, gos: { konum, bakis, tekne: dunya.tekne, hazir: ekranBos, cantada: cantaElde, dur: () => dumen || karada(konum.x, konum.z), yer: { canta: () => ({ ...cantam(), y: 0.7 }), kutu: () => { const k = kutum(); return { x: k.x, z: k.z, y: 1 }; }, dolap: () => ({ x: -0.655, z: -3.65, y: 1.1 }) }, ac: { ayrinti: ayrintiAc, takim: () => { if (ekranBos()) menuAc(true); }, kova: () => { if (ekranBos()) hal.ac('kasa'); }, telefon: () => { if (ekranBos()) telefon.ac('ceza'); } } } });
if (deneme) Object.assign(deneme, { kaptanDe, nesne, hamur, enerji, zorluk, sofra, tezgah, asci, salon, sahil, pil, sinirNe: () => cizSinir, gSu, yagis, tente, islakU, hasar, hal, tekneOynat, dumenYap: (v) => (dumen = v), sus, ogretici, katar, oynat, capa: zincir, demirle: () => demirle, izin, demirde, dumende, demirli: () => demirli, gemiHizi: (v) => (v === undefined ? gemiHiz : (gemiHiz = v)), yayin, yardim, dolas, kovam, dostKova, kasa3d, palaDurum: () => [igGor(), eksik(), yemli], yemTakT: yemTak, kactiT: (m, h) => kacti(m, h), laf, selamla, yemek, zorluk, yemPay, para, secim, sozOneri, bosluk, ayrinti, kira, yarisma, mangal, gokDeniz, yayin, yunus, denizIzle, diyalog, konsolda, kapiVer, irgatDugme, kara, harita, kaptanSes, kural, tepki, kaptanDuyulur, kaptanYakin, kaptanlaKonus, sefer, hal, meraKur, para, oda, oyunSaat: saat, S, sandalye, gorunen, ayarPen, guncel, ayar, tekneDurum: () => ({ demirli, gemiHiz, dumen, ...balik.tekne }), yemHazir, yemDerinligi, yemTak, ig: (l) => { if (l) { ig = l; yemli = true; isirik = null; igHesap(); } return { ig, yemKalan, yemli, igne }; }, yemEksil, yemYuttu, kare: kareAdimi, ilerlet, ciz, grafik, grafikUygula, grafikOlc, kol, hesapAdimi, kalama: (v) => (v == null ? kalamaAyari : (kalamaAyari = v)), sesDeger: () => ({ sesKos, sesSar, bekAk }), durdur: (d) => (durdu = !!d, cizici.setAnimationLoop(d ? null : kareAdimi)), saat: () => once, kir, yemleme, birak, gec, istah, o, bakis, konum, yem, dunya, balik, olta, sahne, cizici, secim, klavye, at, tasmala, kaldir, menuAc, D, elVer, oltaKoy, oltaDurum: () => ({ oltalik, elBos }) });
