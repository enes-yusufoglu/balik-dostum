import './yatay.js';
import './tuval.js'; // ilk sırada: bütün tuvallerden önce
import { ceviri, kolCevir } from './tusceviri.js'; // tuşu herkesten önce çevirir
import { onay } from './onay.js'; // tuş dinleyicisi öbürlerinden önce kurulsun
import { tusAta } from './tusata.js';
import { sehirSec } from './sehirsec.js';
import { telefonKur } from './telefon.js';
import { BANKAMATIK } from './banka.js';
import * as THREE from 'three';
import { kol, tetik } from './dualsense.js';
import { dunyaKur, dalgaY, ruzgar, martiYap } from './dunya.js';
import { kirKur } from './kir.js';
import { guverteSuKur } from './guvertesu.js';
import { murekkepKur } from './murekkep.js';
import { suY, deniz } from './deniz.js';
import { isaretKur } from './isaret.js';
import { ISARET_AD } from './elisaret.js';
import './kamiskol.js';
import { yemlemeKur, kovaKg } from './yemleme.js';
import { balikDunyasi, agirlikliSec, balikModeli, balikOrnek, dokuHazirla } from './balik.js';
import { insanOrnek } from './tekneler.js';
import { suruOrnek } from './baliksuru.js';
import './tetikyuk.js';
import { oltaKur } from './olta.js';
import './kamisbicim.js';
import { bicim } from './makinebicim.js';
import { telKol } from './telkol.js';
import { jiroKartKur } from './jirokart.js';
import './koltanit.js';
import { ayar, sakla, ayarAcik, ayarBaslat, ayarKapat, ayarGuncelle } from './ayar.js';
import { MERALAR, TAKIMLAR, YEMLER, TURLER, KAMISLAR, kamisUygun, ipRengi, kapali, turCm, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, KURSUNLAR, YEM_BOY, noktaBul, derinlikAl, OYALAN } from './turler.js';
import { boyAdi } from './bilgi.js';
import './balikcizim.js';
import { yankiCiz, ortaBalik } from './bulucu.js';
import { kesir } from './denizhava.js';
import { ekranKur } from './ekran.js';
import { ayrintiKur } from './ayrinti.js';
import * as S from './ses.js';
import { sahilKur } from './sahil.js';
import * as EK from './ekipman.js';
import { takimGucu, yukOrani } from './takim.js';
import { igneSok, kepceKur } from './inis.js';
import { katarKur } from './katar.js';
import * as TUR from './tur.js';
import { kat as sevKat, sevTemiz } from './seviye.js'; // tek tek seviye ayarı
const gercek = TUR.gercek; // oyun türü: Gerçek hesapları tur.js'te
import { oynatmaKur } from './oynat.js';
import './tahta.js';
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
import './foto.js';
import { saatKur, vakitAdi, saatIstahi, oyunGunu, oyunAn } from './saat.js';
import { havaKur, havaBak } from './hava.js';
import { U as islakU, kuru as islakYok } from './islak.js';
import { tenteKur, tenteVar } from './tente.js';
import { skorbordKur } from './skorbord.js';
import { tezgahKur } from './tezgah.js';
import { hamurKur } from './hamur.js';
import { YER as MANGAL_YER } from './mangal.js';
import { sofraKur } from './sofra.js';
import { asciKur } from './asci.js';
import { kolArayuz, arayuzAcik, klavyeAc } from './kolarayuz.js';
import { geriAn, pencereKur, tuslarPencerede } from './pencere.js';
import './sandalye.js';
import { oltalikKur } from './oltalik.js';
import './kova.js';
import { salonKur } from './salon.js';
import { UST, ustKenar, BALIK_MASASI, CANTA_YERI, KUTU_YERI, YEM_DOLABI, HAMUR_KOVASI, tekneIci, DUMEN, GOZ, MASA, kamarada, BAS, KIC, genislik, basilir, karada, zemin, YERLER, bosMu, oyuncular, kattaMi, katta, kara, kiyiya } from './tekne.js';
import { yolDisi, UZAK, iskelePozu } from './iskele.js';
import { yolSuresi, sureYaz, kisaAd as yoreAd } from './yolculuk.js';
import { kiraKur } from './kiralik.js';
import { hasarKur } from './hasar.js';
import { yayinKur } from './yayin.js';
import { mangalKur } from './mangal.js';
import { ufleme } from './ufle.js';
import { yemekKur, tokRenk, tokAd } from './yemek.js';
import { enerjiKur } from './enerji.js';
import { hatiraKur, hatirla } from './hatira.js';
import { hitapKur } from './hitap.js';
import { durumTopla } from './canlikaptan.js';
import { yemPaylasKur } from './yempaylas.js';
import { susKur } from './teknesus.js';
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
import './avgunlugu.js';
import { para, tamAd, deger, kucuk, tl, yemAvuc, CUVAL, boyCm, TOK } from './para.js';
import { YEM_PAKET, tazeEtki, tazeAd, unvan, odul } from './ilerleme.js';
import { gorevKur } from './gorev.js';
import { geziKur } from './gezi.js';
import { babaKur } from './baba.js';
import './oneri.js';
import { cesitId, cesitBilgi, cesitIstah } from './cesit.js';
import './magaza.js';
import { don, dunyaya, yerele } from './yon.js';
import { EN_HIZ } from './gemi.js';
import { capa as zincir } from './capa.js';
import './demirle.js';
import { izinKur } from './kaptanizin.js';
import { grafik, EN_COK, OLCUM, TABAN, kaliteAdi, kareSiniri } from './grafik.js';
import { pilKur } from './pil.js';
import { golgelikKur } from './golgelik.js';
import { hizliMatris } from './matris.js';
import { cizim } from './simge.js';
import { tusla } from './tus.js';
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
import { avKaydiAc } from './avkaydi.js';
import './skor.js';
import { ogreticiKur } from './ogretici.js';
import './mescit.js';
import { hudKur } from './hud.js';
import { mucadeleKur } from './mucadele.js';
import { girdiKur } from './girdi.js';
import { avMenuKur } from './avmenu.js';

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
  olcek = Math.min(devicePixelRatio, grafik.coz ? devicePixelRatio * grafik.coz / 100 : Math.sqrt(grafik.d.mp * 1e6 / Math.max(1, innerWidth * innerHeight))) * grafik.kis;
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
const onumde = (x, z, menzil, egik) => { const dx = x - konum.x, dz = z - konum.z, m = Math.hypot(dx, dz); const dk = dokunda(); return m < menzil + (dk ? 0.25 : 0) && bakis.pitch < (dk ? Math.max(egik, -0.2) : egik) && (m < 0.35 || (dx * -Math.sin(bakis.yaw) + dz * -Math.cos(bakis.yaw)) / m > (dk ? 0.76 : 0.85)); };
const cantada = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && onumde(cantam().x, cantam().z, 1.6, -0.35);
const hamurda = () => { if (o.hal !== 'hazir' || dumen || yuksekte() || konum.kat || karada(konum.x, konum.z) || bakis.pitch > -0.3) return false; const dx = HAMUR_KOVASI[0] - konum.x, dz = HAMUR_KOVASI[1] - konum.z, s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), on = -dx * s - dz * c; return on > 0 && on < 1.5 && Math.abs(dx * c - dz * s) < (dokunda() ? 0.32 : 0.21); };
const balikMasasinda = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && onumde(BALIK_MASASI[0], BALIK_MASASI[1], 1.4, -0.3);
const cantaElde = () => karada(konum.x, konum.z) || (!yuksekte() && cantaUzak() < 1.7);
const CANTA_UZAK = 'Takım malzeme çantandan değişir. Çantan küpeştenin dibinde, üstünde adın yazıyor: yanına git.';
const cantaAc = () => { S.sesAc(); menuAc(true); if (!AVMENU.menuAcik) return; AVMENU.menuCanta = true; kumeyeGec(1); };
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
const rafSoyle = () => bildir('Elinde başkası yok. İskeledeki av dükkânında satılır.', 3);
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
let kolSade = false; // telefonda kol bağlıyken varsayılan zorluk bilgisayardaki gibidir; olta sudayken değişmez
const sade = () => ayar.sade ?? (TELEFON && !kolSade);
// kamış bir yere çarptı ya da yaslandı: hafif dokunuş yalnız duyulur, sert vuruş ve bastırarak yürümek kamışı yıpratır
let kamisVurT = -9, kamisZor = 0, kamisSoz = -99;
function kamisTemas(dt) {
  const c = olta.carpan, v = c.vurus; c.vurus = 0; c.kapali = ayar.oltaCarp === 0;
  if (GIRDI.elBos || oltaGizli() || !['hazir', 'bekle'].includes(o.hal)) { kamisZor = 0; return; }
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
  if (GIRDI.elBos || kovam.elde || dumen) return l;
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
// ---------- menü: avmenu.js ----------
const AVMENU = avMenuKur({
  dondur, secim, yoreyeGit, benimSira, cesit, cesitNo, sinirla, sahte, idealKursun, dipDerin, kursunlu, sonTakim, sonTakimKur, mera, kamis, benim,
  rafSoyle, makine, misina, kostek, cengel, ZORLUK, AKINTI, sade, akintiGucu, nokta, bildir, ipM, grafikUygula, deneme, TAKIM_ALAN, secimSakla, $,
  guc4, gercek, cantaElde, CANTA_UZAK, yemTak, kamera, cizici, sahne, boyutla, get kira() { return kira; }, get oda() { return oda; },
  get hal() { return hal; }, get yem() { return yem; }, get uyardi() { return uyardi; }, set uyardi(v) { uyardi = v; },
  get dokunda() { return dokunda; }, get huy() { return huy; }, get o() { return o; }, get ayarPen() { return ayarPen; },
  get telefon() { return telefon; }, get ayrintiAc() { return ayrintiAc; }, get seciciAcik() { return seciciAcik; },
  get bakHedef() { return bakHedef; }, set bakHedef(v) { bakHedef = v; }, get tahta() { return tahta; }, get asiIp() { return asiIp; },
  get tahtaKoy() { return tahtaKoy; }, get tus() { return tus; }, oltaTopla,
});
const {
  menuCiz, menuAc, kumeyeGec, menuBitir, balikta, kilavuzAc, ayarlarAc, menuSatirlari, MENU, KUME, kumeNo, startBas, RUZGAR, GOK, kaliteSec,
  oynanisAyar, menuDuzeyVer, ruzgarYuru, menuDegis, fotoAl,
} = AVMENU;

// ---------- girdi: girdi.js ----------
const GIRDI = girdiKur({
  cizici, dikeyAt, bildir, $, akintiGucu, secim, menuBitir, balikta, menuAc, haritaAc, yemAdi, cuvalYem, cuvalAl, kilavuzAc, mera, kaptanlaKonus,
  yayinAc, ayarlarAc, menuSatirlari, menuCiz, MENU, KUME, kumeNo, koy, sade, yuksekte, sinirla, titret, ustAvda, ustYan, masada, masaUzak, ustte, olta,
  dunya, kaptanaBakar, arkadasaBakar, balikMasasinda, cantada, hamurda, kutuyaBakiyor, kaptanYakin, yemHazir, cantaAc, hamurSik, yemTak, yemKutuAc,
  mangalAc, dolapAc, sonTakim, sonTakimKur, startBas, sozAc, elIsareti, klipsTut, sozSoyle, get salon() { return salon; },
  get seciciAcik() { return seciciAcik; }, get o() { return o; }, get dumen() { return dumen; }, get hava() { return hava; },
  get ayrinti() { return ayrinti; }, get menuAcik() { return AVMENU.menuAcik; }, get menuTur() { return AVMENU.menuTur; }, get oda() { return oda; },
  get hal() { return hal; }, get birakFare() { return birakFare; }, get yarisma() { return yarisma; }, get sefer() { return sefer; },
  get irgatDugme() { return irgatDugme; }, get kapiVer() { return kapiVer; }, get yayin() { return yayin; }, get sus() { return sus; },
  get yemPay() { return yemPay; }, get telefon() { return telefon; }, get ogretici() { return ogretici; },
  get bakilan() { return AVMENU.bakilan; }, set bakilan(v) { AVMENU.bakilan = v; }, get menuSira() { return AVMENU.menuSira; }, set menuSira(v) { AVMENU.menuSira = v; },
  get menuDuzey() { return AVMENU.menuDuzey; }, set menuDuzey(v) { AVMENU.menuDuzey = v; }, get ayarPen() { return ayarPen; }, get zaman() { return zaman; },
  get temas() { return temas; }, get mangal() { return mangal; }, get mangalYakin() { return mangalYakin; }, get yemleme() { return yemleme; },
  get demirde() { return demirde; }, get sofrada() { return sofrada; }, get kovada() { return kovada; }, get dolapYakin() { return dolapYakin; },
  get tabelada() { return tabelada; }, get yayinYakin() { return yayinYakin; }, get dumende() { return dumende; }, get limanAv() { return limanAv; },
  get acilir() { return acilir; }, get sofra() { return sofra; }, get bakHedef() { return bakHedef; }, set bakHedef(v) { bakHedef = v; },
  get acilis() { return acilis; }, get createTut() { return createTut; }, set createTut(v) { createTut = v; }, get guncel() { return guncel; },
  get bosluk() { return bosluk; }, get sahil() { return sahil; }, get saat() { return saat; }, get sozOneri() { return sozOneri; },
  get yardim() { return yardim; }, get dolas() { return dolas; }, get diyalog() { return diyalog; },
});
const {
  elVer, konum, bakis, klavye, oltaGizli, dokunda, kovam, ayrintiAc, tus, sandalye, egilCevir, egilGuncelle, elBak, oltaKoy, nesneKullan, nesne,
  vurdumu, koltukYazi, gerilimUyari, oltalikta, denizAn, egil, tusCevir, girdiOku, UST_AV, eldeAdim, tuslarGoster, anaMenu, araDizin,
} = GIRDI;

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
const telefonca = (m) => (kol.yalin && !dokunda() ? DUZ_YAZI.reduce((y, [a, b]) => y.replace(a, b), String(m)) : dokunda() ? m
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
// Takımın suya girdiği TEK yer: atış da, yandan bırakma da, suya sallanma da buradan geçer. 0,24'ten sonra beyaz köpük çıkar; takımda çıkmaz (dene:kopuk)
function takimSuya(x, z, v) {
  kursunSuT = zaman; const g = Math.max(8, secim.kursun);
  if (v > 1.2) dunya.sicrat(x, z, sinirla(v * Math.cbrt(g / 100) * 0.018, 0.02, 0.2)); else dunya.halkaEkle(x, z, 0.25, 0.9);
  S.suGir(v, g, panYer(x, z), uzakM(x, z));
}
const kursunSuda = () => takimSuya(D.x, D.z, D.hiz);
// kurşun neye, ne hızla vurduysa sesi o; suya sallanınca da
function kursunSes() {
  const v = D.vurus; D.vurus = 0;
  if (GIRDI.elBos || oltaGizli() || dumen) { kursunUst = 0; return; }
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
  if (GIRDI.elBos || oltaGizli() || v > 40) { u.ic = false; return; }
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
  sahne, dunya, balik, kir, suDok: (x, z) => gSu.dok(x, z, 1.4, 8), paylas: (y) => oda.olay(y), kutu: $('kova'), bildir, S, titret, konum, mera, bakisYonu, kamera, dipDerin,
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
  if (!telAcik) { sesKos = Math.max(sesKos, hiz); GIRDI.kalamaAn = zaman; }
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
  if (gercek()) { MUCADELE.avsiz += dt; hiz *= TUR.TEMPO * (1 + 1.2 * TUR.sansEk(MUCADELE.avsiz / 60)); }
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
const igneSigmaz = (b) => gercek() ? !sahte() && Math.random() > TUR.igneGirer(TUR.igneOran(b.id, b.uzunluk, cengel())) + 0.35 * TUR.sansEk(MUCADELE.avsiz / 60) : !sahte() && b.kilo < cengel().az && Math.random() < sinirla(1.15 - b.kilo / cengel().az, 0.3, 0.92);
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

// ---------- mücadele: mucadele.js ----------
const MUCADELE = mucadeleKur({
  gercek, sahte, cengel, o, nokta, rastgele, su, TIT, kamis, kacti, titret, sinirla, konum, PENCERE, ipMi, yem, cesit, secim, kendiTakilir, kursunlu,
  yeniBekleme, bildir, yemYuttu, birak, igneKorelt, gec, V, olta, dipli, D, deneme, sade, katar, kanca, doluIgne, balik, KG, ustte, GUVERTE, TELEFON,
  misina, kostek, sandalye, bakis, ASKI_BOY, sar, makine, sonTik, klavye, dunya, murekkep, pan, kir, ekipYuk, parcaKirildi, isirilan, yemGitti,
  palaGitti, saglam, igneK, mera, kaptanDe2, sarGucu, dipDerin, bosalt, yukO, huy, ipYiprat, yuzeyCirpin, guc4, boslukKat, ipM, yuksekte, onumde,
  balikta, tekneOynat, akintiGucu, egilCevir, egilGuncelle, surukle, kovam, elVer, kutuyaBakiyor, yemDizi, secimSakla, eksik, igHesap, yemDayan,
  igneGeri, yemAdi, kalamaDegis, kalamaBasili, direnc, elBak, ustAvda, eldeSar, fizikli, oltaKoy, arkadasaBakar, nesneKullan, esnaf, esnafDe, yemSec,
  nesne, hamurSik, yemKutuAc, yemHazir, masada, yemTak, masayaGit, yayli, dikeyAt, uzunMu, kutuyaDon, yandanBirak, at, suzul, suyaDegdi, takimSuya, telAyarla,
  ciftTak, klipsM, klipsDur, CIFT_YER, yiprat, CIFT_KAL, hizliSar, duzSar, kursunYuku, askiNoktasi, batmaHizi, klipste, dipTuru, dipVur, oynat,
  kursunOrani, akintiHizi, disaKay, idealKursun, vurdumu, hamur, balikGelsin, haramiYokla, tetikTitre, yanas, cokAc, yemEksil, olay, yemBitti,
  sonVurus, yemBak, agzaGel, kamera, denizeBirak, darbeOku, get yemek() { return yemek; }, get enerji() { return enerji; }, get oda() { return oda; },
  get bakHedef() { return bakHedef; }, set bakHedef(v) { bakHedef = v; }, get zaman() { return zaman; }, get baba() { return baba; },
  get yarisma() { return yarisma; }, get gorev() { return gorev; }, get mangal() { return mangal; }, get hava() { return hava; },
  get birakSor() { return AVMENU.birakSor; }, set birakSor(v) { AVMENU.birakSor = v; }, get birakIste() { return AVMENU.birakIste; }, set birakIste(v) { AVMENU.birakIste = v; },
  get HUD() { return HUD; }, get kalamaAyari() { return kalamaAyari; }, set kalamaAyari(v) { kalamaAyari = v; },
  get izSayac() { return izSayac; }, set izSayac(v) { izSayac = v; }, get dumen() { return dumen; }, set dumen(v) { dumen = v; },
  get sefer() { return sefer; }, get demirli() { return GIRDI.demirli; }, set demirli(v) { GIRDI.demirli = v; },
  get tekneEl() { return tekneEl; }, set tekneEl(v) { tekneEl = v; }, get izin() { return izin; },
  get gemiHiz() { return gemiHiz; }, set gemiHiz(v) { gemiHiz = v; }, get donHizi() { return donHizi; }, set donHizi(v) { donHizi = v; },
  get kira() { return kira; }, get hasar() { return hasar; }, get dumenIste() { return GIRDI.dumenIste; }, set dumenIste(v) { GIRDI.dumenIste = v; },
  get yemAc() { return yemAc; }, set yemAc(v) { yemAc = v; }, get seciciAcik() { return seciciAcik; }, set seciciAcik(v) { seciciAcik = v; },
  get menuAcik() { return AVMENU.menuAcik; }, get yemleme() { return yemleme; }, get basYaw() { return GIRDI.basYaw; }, set basYaw(v) { GIRDI.basYaw = v; },
  get yemAcT() { return yemAcT; }, get igne() { return igne; }, get yemli() { return yemli; }, get ig() { return ig; }, set ig(v) { ig = v; },
  get isirik() { return isirik; }, set isirik(v) { isirik = v; }, get yemUyari() { return yemUyari; }, set yemUyari(v) { yemUyari = v; },
  get mangalYakin() { return mangalYakin; }, get elBos() { return GIRDI.elBos; }, get durT() { return GIRDI.durT; }, get limanAv() { return limanAv; },
  get rihtim() { return rihtim; }, get hal() { return hal; }, get atmde() { return atmde; }, get telefon() { return telefon; },
  get acilir() { return acilir; }, get elAn() { return GIRDI.elAn; }, get r2An() { return GIRDI.r2An; }, get asiIp() { return asiIp; },
  get fotoIste() { return AVMENU.fotoIste; }, set fotoIste(v) { AVMENU.fotoIste = v; }, get olcDegis() { return olcDegis; }, get tezgah() { return tezgah; },
  get sahil() { return sahil; }, get pilDedi() { return GIRDI.pilDedi; }, set pilDedi(v) { GIRDI.pilDedi = v; }, get kopAn() { return kopAn; },
});
const {
  igneGoster, irgatDugme, kapiVer, demirde, dumende, cepheKisit, cepheSec, fazSec, yumusakOlur, AD, NE, konsolda, demirVer, sinirZ, guncelle, kepceYer,
  KEPCE_SURE, zorluk, tasmala, kaldir,
} = MUCADELE;

// ---------- ekran: hud.js ----------
const HUD = hudKur({
  telefonca, $, V, sahne, o, kamera, yuksekte, sandalye, nesne, koltukYazi, dokunda, ustte, yemHazir, dikeyAt, konum, ustAvda, secim, balik, masada,
  dipDerin, yem, klipste, gercek, dipli, turSay, klipsM, metreYaz, yumusakOlur, misina, kostek, gerilimUyari, AD, NE, sade, kaptanaBakar,
  arkadasaBakar, esnaf, oltalikta, demirde, balikMasasinda, cantada, yayli, hamur, yuzde, bakis, kaptanYakin, dumende, konsolda, basHarf, nokta,
  kursunlu, idealKursun, yemDizi, yemAdi, mera, sahte, igneK, kanca, igneAd, igneTaze, halBar, suYemi, denizAn, klavye, sinirla,
  get zaman() { return zaman; }, get ogretici() { return ogretici; }, get menuAcik() { return AVMENU.menuAcik; }, get dumen() { return dumen; },
  get yemleme() { return yemleme; }, get seciciAcik() { return seciciAcik; }, get yardim() { return yardim; }, get dolas() { return dolas; },
  get sefer() { return sefer; }, get limanAv() { return limanAv; }, get hal() { return hal; }, get atmde() { return atmde; },
  get acilir() { return acilir; }, get AT_SIMGE() { return AT_SIMGE; }, get gemiHiz() { return gemiHiz; }, get oda() { return oda; },
  get oltamSuda() { return oltamSuda; }, get gerDurum() { return GIRDI.gerDurum; }, get elBos() { return GIRDI.elBos; }, get oltalik() { return GIRDI.oltalik; },
  get kaptanUyuyor() { return kaptanUyuyor; }, get temas() { return temas; }, get demirli() { return GIRDI.demirli; }, get sofrada() { return sofrada; },
  get sofra() { return sofra; }, get kovada() { return kovada; }, get salon() { return salon; }, get mangalYakin() { return mangalYakin; },
  get mangal() { return mangal; }, get dolapYakin() { return dolapYakin; }, get tabelada() { return tabelada; },
  get yayinYakin() { return yayinYakin; }, get izin() { return izin; }, get yemHtml() { return yemHtml; }, set yemHtml(v) { yemHtml = v; },
  get yemKalan() { return yemKalan; }, get ekran() { return ekran; }, get enerji() { return enerji; }, get ayrinti() { return ayrinti; },
  get acilis() { return acilis; }, get bildirimSure() { return bildirimSure; }, set bildirimSure(v) { bildirimSure = v; },
  get birakSor() { return AVMENU.birakSor; }, get kalamaAyari() { return kalamaAyari; }, get hamAcik() { return GIRDI.hamAcik; }, get egim() { return GIRDI.egim; },
  get yatis() { return GIRDI.yatis; },
});
const {
  tahta, asiIp, tahtaKoy, olcDegis, hud,
} = HUD;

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
let kisFps = 0, hizli = 0, cikis = -1e9, tavan = EN_COK; // kisFps: çözünürlük inmeden önceki hız; tavan: denenip takılınan kalite
let hafifSay = 0, inme = null, elleme = -1e9; // inme: kalite inmeden önceki hali; elleme: düşürmek hıza yaramadı, bu ana kadar görüntüye dokunulmaz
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
  if (grafik.kare) $('kareSay').textContent = `${fps.toFixed(0)} kare · ${grafik.ozelMi ? 'Özel' : 'kalite ' + grafik.seviye}${grafik.hafif ? ' · hafif' : ''} · ${cizici.domElement.width}×${cizici.domElement.height}${yavasNeden && ` · ${yavasNeden}`}`;
  // oyuncu seçmediyse ve uzun süre çok takılırsa Çok düşük'e iner; seçtiyse yalnız bir kez haber verir. Balıkla uğraşırken dokunmaz
  // önce çözünürlük geçici olarak iner, rahatlayınca geri çıkar
  const mesgul = AVMENU.menuAcik || ['vurdu', 'cekim', 'kaldir', 'guverte'].includes(o.hal);
  // kaliteyi ölçüm seçti, ekran kartı ona yetiyor: takılınca ilk iş işlemciyi rahatlatmak (30 kare, uzaktaki küçük parça yok), görüntü bozulmaz
  if (!grafik.secili && !grafik.hafif && !mesgul) {
    hafifSay = fps < Math.min(36, sinirK * 0.8) ? hafifSay + 1 : 0;
    if (hafifSay >= 3) { hafifSay = kisSay = dusuk = 0; cikis = simdi; grafik.hafif = true; grafik.kis = 1; grafik.sakla(); grafikUygula(grafik.seviye, false, true); return; }
  }
  if (ayar.otoCoz !== 0 && !AVMENU.menuAcik && simdi > elleme) {
    const hedef = Math.min(60, cizSinir || 60);
    kisSay = fps < hedef * 0.75 ? Math.max(1, kisSay + 1) : fps > hedef * 0.93 ? Math.min(-1, kisSay - 1) : Math.min(0, kisSay + 2);
    if (kisSay >= 3 && grafik.kis > 0.7) { if (grafik.kis === 1) kisFps = fps; grafik.kis = grafik.kis > 0.9 ? 0.85 : 0.7; kisSay = 0; kisBek = simdi + 60000; boyutla(); return; }
    if (kisSay <= -15 && grafik.kis < 1 && simdi > kisBek) { grafik.kis = grafik.kis < 0.8 ? 0.85 : 1; kisSay = 0; boyutla(); return; }
    if (grafik.kis > 0.7 && fps < hedef * 0.75) return;
  }
  // rahat gidiyorsa ölçülen kaliteye adım adım geri çıkar; çıkınca takılırsa bu açılışta orayı bir daha denemez
  const rahat = !grafik.secili && !grafik.ozelMi && grafik.kis === 1 && !AVMENU.menuAcik && (cizSinir || 60) >= (grafik.d.sinir || 60) && fps > sinirK * 0.93;
  hizli = rahat ? hizli + 1 : 0;
  if (hizli >= 20 && simdi - cikis > 60000 && o.hal === 'hazir') {
    const hedefK = Math.min(tavan, grafik.olculen || grafik.seviye);
    if (grafik.hafif && isMs < 9) { hizli = 0; cikis = simdi; grafik.hafif = false; grafik.sakla(); grafikUygula(grafik.seviye, false, true); return; }
    if (!grafik.hafif && grafik.seviye < hedefK) { hizli = 0; cikis = simdi; grafik.oto = Math.min(hedefK, grafik.seviye + 5); grafik.sakla(); grafikUygula(grafik.oto, true, true); return; }
  }
  if (uyardi || mesgul || simdi < elleme) { dusuk = 0; return; }
  dusuk = fps < Math.min(grafik.secili ? 25 : dokunur() ? 36 : 34, (cizSinir || 60) * 0.8) ? dusuk + 1 : 0;
  if (dusuk < 4) return;
  dusuk = 0; uyardi = true;
  if (grafik.secili) { bildir(`Oyun takılıyor: ${yavasNeden || 'bilgisayar yoğun'}. ${yavasNeden.startsWith('ekran') ? 'Ayarlar > Görüntü\'den çözünürlüğü ya da kaliteyi düşürebilirsin.' : 'Açık başka programları kapat ya da Ayarlar > Görüntü\'den bir kademe düşür.'}`, 6); return; }
  uyardi = false; if (simdi - cikis < 90000) tavan = Math.max(TABAN, grafik.seviye - 5);
  // çözünürlük yarıya indiği halde hız artmadıysa suç ekran kartında değildir: kaliteyi düşürmek görüntüyü bozar, hızı artırmaz
  const kartDar = kisFps ? fps > kisFps * 1.12 : !yavasNeden.startsWith('işlemci'); kisFps = 0;
  // düşürmek hızı artırmadıysa geri alınır, üç dakika bir daha denenmez
  if (inme && simdi - inme.an > 40000) inme = null; // eski düşüş: sebep artık başka olabilir
  if (inme ? fps < inme.fps * 1.12 : !kartDar) {
    elleme = simdi + 180000; grafik.kis = 1; if (inme) grafik.oto = inme.seviye; inme = null; grafik.sakla(); grafikUygula(grafik.oto || grafik.seviye, false, true); return;
  }
  if (grafik.seviye <= TABAN) { uyardi = true; return; }
  inme = { seviye: grafik.seviye, fps, an: simdi }; grafik.oto = Math.max(TABAN, grafik.seviye - (fps < 25 ? 15 : fps < 32 ? 10 : 5)); grafik.olcum = OLCUM; grafik.otoGpu = grafik.gpu; grafik.sakla();
  grafikUygula(grafik.oto, true, true); bildir(`Oyun takılıyordu, grafik kalitesi ${grafik.oto} yapıldı. Rahatlayınca kendiliğinden yükselir.`, 4);
}
const AT_SIMGE = { 'OLTAYI AL': 'makara', SAT: 'balik', BUZ: 'kova', 'DÜKKÂN': 'makara', 'GİYİM': 'canta', BESLE: 'sardalya', KAHVE: 'kupa', 'AÇIL': 'dumen', 'YANAŞ': 'capa', 'KEPÇE': 'kepce', 'TEKNEYE AL': 'kaldir', TUT: 'balik', 'YEM TAK': 'kurt' };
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
const olcumNotu = {}; // kalite: [kare süresi, işlemcinin payı]
function olcucu() {
  const gl = cizici.getContext(), nk = new Uint8Array(4), bekle = () => new Promise((r) => setTimeout(r, 30));
  const bak = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.05, 6000); bak.position.set(0, GOZ, 4.5); bak.rotation.set(-0.15, 0, 0);
  let isindi = false;
  return async (n) => {
    grafikUygula(n * 5, false);
    // kalite yalnız ekran kartının yükünü değiştirir: işlemcinin payı düşülür. Yoksa işlemcisi yavaş telefonda hiçbir kademe sığmaz, kalite dibe iner, oyun da hızlanmaz
    let isl = 0;
    const say = (k) => { isl = 0; const t = performance.now(); for (let i = 0; i < k; i++) { const a = performance.now(); dunya.guncelle(0, zaman); cizici.render(sahne, bak); isl += performance.now() - a; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, nk); } return (performance.now() - t) / k; };
    const kart = (k) => { const s = say(k); olcumNotu[n * 5] = [+s.toFixed(1), +(isl / k).toFixed(1)]; return s - isl / k * 0.8; };
    // telefonun ekran kartı boşta düşük hızda durur, ilk karelerde program da derlenir: önce ısıtılır, yoksa olduğundan yavaş görünür
    if (!isindi) { isindi = true; for (const t = performance.now(); performance.now() - t < 900;) { say(1); await bekle(); } }
    say(1); if (say(1) > 90) { await bekle(); await bekle(); if (say(2) > 90) return 999; } // çok yavaş: uzatmadan geç
    say(4); await bekle(); // ilk kareler gölge ve gölgelendirici hazırlığıyla yavaştır, sayılmaz
    const l = [];
    for (let i = 0; i < 4; i++) { l.push(kart(4)); await bekle(); }
    return Math.min(...l);
  };
}
// 1–100 kalite 5'er basamakla ölçülür (n = 1–20), en çok 5 ölçüm: aralığı ikiye böler. pay: teknede dört kişi, balık ve ısınma için bırakılan boşluk
async function kademeBul(ilk, ust, sinir) {
  const sure = olcucu(), ms = {}; let alt = 1, en = ust, n = Math.min(ilk, ust);
  while (alt <= en) { ms[n] = await sure(n); if (ms[n] <= sinir(n)) { alt = n + 1; } else en = n - 1; n = (alt + en + 1) >> 1; }
  return [Math.max(1, alt - 1), ms];
}
const msSinir = (pay) => (n) => 1000 / (kareSiniri(n * 5) || 60) * pay; // 30 kare sınırlı kademe 33 ms'e kadar olur
const dokunur = () => document.body.classList.contains('dokun');
const sinirda = (n, ms, sinir) => (n > 1 && ms[n] > sinir(n) * 0.8 ? n - 1 : n); // sınırdaki cihaz bir alt kademede kalır
async function otoOlc() {
  // telefon ve tablet ısınınca yavaşlar, işlemcisi de zayıftır: daha geniş pay. Belleği az cihaz üst kademelere hiç çıkmaz
  const dokunan = dokunur(), bellek = navigator.deviceMemory ?? 8, sinir = msSinir(dokunan ? 0.5 : 0.6);
  const [bulunan, ms] = await kademeBul(dokunan ? 6 : 8, !dokunan ? 20 : bellek <= 2 ? 5 : bellek <= 4 ? 9 : 14, sinir);
  let n = Math.max(TABAN, sinirda(bulunan, ms, sinir) * 5);
  if (grafik.secili) n = grafik.secili; // ölçerken oyuncu seçtiyse onunki geçerli
  else { grafik.oto = grafik.olculen = n; grafik.hafif = false; grafik.otoGpu = grafik.gpu; grafik.olcum = OLCUM; grafik.sakla(); }
  grafik.kis = 1; grafikUygula(n); once = performance.now();
  return ms;
}
async function grafikOlc2() {
  const eski = grafik.seviye;
  grafik.coz = 0; grafik.kis = 1; grafik.ozelSil();
  const sinir = msSinir(dokunur() ? 0.55 : 0.75), [bulunan, ms] = await kademeBul(dokunur() ? 8 : 12, 20, sinir), n = Math.max(TABAN, sinirda(bulunan, ms, sinir) * 5);
  grafik.secili = n; grafik.hafif = false; grafik.sakla(); grafik.seviye = eski; grafikUygula(n);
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
  if (!grafik.secili) bildir(`Grafik cihazına göre ayarlandı: ${grafik.seviye} · ${kaliteAdi(grafik.seviye)}. Ayarlar > Görüntü'den değiştirebilirsin.`, 5);
  ayarPen?.ciz();
}
// ---------- güncelleme ve kaldığın yerden devam ----------
let meraBekle = null; // balıktayken gelen mera değişikliği, balık alınınca uygulanır
let ayarPen = null; // ayarlar penceresi, oda kurulduktan sonra dolar
// oda kaydı silinmeden önce saklansın diye odadan önce dinler
const devamYaz = () => devamSakla({ olta: GIRDI.elBos ? 0 : 1, hak: 16, kayit: 1, kat: konum.kat || 0, x: konum.x, z: konum.z, yaw: bakis.yaw, pitch: bakis.pitch, dumen: dumen && (!oda.acik || oda.kisiler.length < 2) ? 1 : 0, bindi: oda.acik, tek: !oda.acik && $('oda').hidden, tekne: [balik.tekne.x, balik.tekne.z, balik.tekne.h], demirli: GIRDI.demirli, bagli: sefer.bagli, rota: oda.acik && oda.kisiler.length > 1 ? '' : sefer.rota, yore: sefer.yore });
addEventListener('pagehide', devamYaz);
setInterval(() => { if (meraBekle && !balikta()) { meraBekle = null; oda.meraYakala(); } turBak(); }, 500);
// tür değişince balıklar yeni kurala göre yeniden dizilir; oltasında balık olan önce onu alır
function turBak() { if (gercek() === (ayar.tur === 1) || balikta() || o.hal === 'ucus') return; const y = balik.yerler; meraKur(); balik.yerlerAl(y); oltaTopla(); MUCADELE.avsiz = 0; bildir(gercek() ? 'Oyun türü: Gerçek. Süreler, boylar ve kaçışlar denizdeki gibi.' : 'Oyun türü: Keyif.', 4); }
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
      meraBekle = null; AVMENU.bakilan = a.mera;
      secim.mera = a.mera; meraKur(); if (bekleyenYerler?.mera === a.mera) balik.yerlerAl(bekleyenYerler.yerler); bekleyenYerler = null; birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false });
      gemiHiz = 0; tekneHedef = null; if (!sefer?.bagli) yoreyeGir(sefer?.yol?.girdi ? sefer.girisYeri() : { x: 0, z: 0, h: 0 });
    }
    if (AVMENU.menuAcik && AVMENU.menuTur === 'av') menuCiz();
  },
  otur: (yer) => {
    const kiyi = sefer?.bagli && yer, [x, z] = kiyi ? KARA_YER(Math.max(0, YERLER.indexOf(yer))) : yer ?? YERLER[Math.max(0, oda.yerim ?? 0)];
    sandalye.kalk(); sandalye.birak();
    Object.assign(konum, { x, z, kat: 0 });
    bakis.yaw = kiyi ? (kara.ters ? Math.PI : 0) : x < 0 ? Math.PI / 2 : -Math.PI / 2; GIRDI.basYaw = 0;
    if (dumen) { dumen = false; oda.dumenBirak(); }
    if (!['cekim', 'kaldir', 'guverte', 'tuttun'].includes(o.hal)) { birak(); gec('hazir', { gerilim: 0, tepe: 0, dolum: 0, acik: false }); }
  },
  durumAl: () => {
    const u = olta.uc, suda = ['suzul', 'bekle', 'vurdu', 'cekim'].includes(o.hal);
    return {
      kd: diyalog.acik ? 1 : 0,
      x: dumen ? 0 : konum.x, z: dumen ? DUMEN.goz : konum.z, yaw: bakis.yaw, uc: [u.x, u.y, u.z], yem: suda && D.su ? D.giris : [yem.x, Math.min(0, yem.y), yem.z], suda,
      kg: kayit.ozet().bugunKg, adet: kayit.ozet().bugunAdet, ea: para.liste.length, ek: Math.round(para.toplamKg() * 10) / 10, elde: o.hal === 'tuttun' && o.balik ? `${o.balik.ad} ${o.balik.kilo.toFixed(2)} kg!` : '',
      mk: zaman - GIRDI.kalamaAn < 0.25 ? 2 : o.sariyor ? 1 : 0, ...gorunen(suda),
    };
  },
  bagli: () => sefer.bagli,
  kaptanAl: () => (oda.acik && kaptanBende() ? dunya.insanlar?.kaptan.haber() : null),
  tekneAl: () => [balik.tekne.x, balik.tekne.z, Math.atan2(Math.sin(balik.tekne.h), Math.cos(balik.tekne.h)), gemiHiz, GIRDI.demirli],
  tekneUygula: (x, z, h, hiz, dem, bag) => { sefer.tekneHaberi(bag); if (zaman - tekneEl < 1.5) return; tekneHedef = { x, z, h }; gemiHiz = hiz; GIRDI.demirli = dem; },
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
    if (y.ne === 'demir') { GIRDI.demirli = !!y.v; tekneEl = zaman; return bildir(`${y.k ? 'Kaptan' : ad ?? 'Biri'} ${GIRDI.demirli ? 'demir attı.' : 'demiri aldı, tekne sürükleniyor.'}`, 3); }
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
    bo: h === 0 && oltaGizli() ? 1 : 0, ol: GIRDI.oltalik ? [y(GIRDI.oltalik.x), y(GIRDI.oltalik.z), GIRDI.oltalik.yon] : 0, b: gorunur ? [b.id, y(b.olcek), y(b.x), y(b.y), y(b.z), y(b.aci), y(h === 5 ? 0 : r.x), y(h === 5 ? Math.PI / 2 : r.z)] : 0, ...(gorunur && (h === 5 ? o.sira?.length : katar.n) ? { be: h === 5 ? o.sira.map((e) => [e.id, y(e.boy / 100), y(b.x), y(b.y), y(b.z), 0, 0, y(Math.PI / 2)]) : katar.liste.filter((e) => e.model).map((e) => [e.id, y(e.olcek), y(e.x), y(e.y), y(e.z), y(e.aci), y(e.model.rotation.x), y(e.model.rotation.z)]) } : {}), kp: kn ? [y(kn.x), y(kn.y), y(kn.z)] : 0, kh: kepcelik() ? 1 : 0, ky: kn && o.yardim || 0, cz: dolas.kim ? (dolas.tut ? 2 : 1) : 0, sn: sandalye.durum(), kv: kovam.durum(), ka: konum.kat || 0, eg: egil.ac ? 1 : 0, yt: salon.yatak,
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
  dumende: () => dumen, dumenBirak: () => { if (dumen) { dumen = false; oda.dumenBirak(); } }, demir: (v) => { GIRDI.demirli = v; tekneEl = zaman; },
  // açıkta, pusun içinde yeni yörenin suyuna girilir; oltada balık varsa beklenir
  meraDegis: (id, yer) => {
    if (balikta() || pusS < 0.93) return false;
    const v = gemiHiz; secim.mera = AVMENU.bakilan = id; secimSakla(); meraKur(); yoreyeGir(yer()); gemiHiz = v; if (AVMENU.menuAcik && AVMENU.menuTur === 'av') menuCiz(); oda.yay(); return true;
  },
  dumenci: () => { const k = dunya.insanlar.kaptan; return !!dumen || !!oda.surucu || (k.is === 'dumen' && k.isT >= 0.7); },
  oltaBos: () => o.hal === 'hazir', oltaTopla, kaptan: (id) => { if (kural.sor(id) && kaptanSes.soyle(id, true)) kural.soylendi(id); },
  otur: (yer) => { const n = Math.max(0, oda.yerim ?? 0); sandalye.kalk(); sandalye.birak(); [konum.x, konum.z] = yer ? [yer[0] - (n % 3) * 0.5, yer[1] + Math.floor(n / 3) * 0.6] : YERLER[n]; },
  ayaga: () => { sandalye.kalk(); sandalye.birak(); },
  degisti: () => { if (['suzul', 'bekle', 'vurdu', 'ucus'].includes(o.hal)) oltaTopla(); if (sefer?.bagli) { yemleme.mera(); if (dumen) { dumen = false; oda.dumenBirak(); } } else if (oda.acik && oda.yonetir) oda.olay(meraHaber()); if (AVMENU.menuAcik && AVMENU.menuTur === 'av') menuCiz(); },
});
const sahil = sahilKur({ oda: () => oda, balik, dunya, bakis, bildir, S, mera: () => secim.mera, sefer: () => sefer, dumende: () => dumen, para, titret, cezaGel: () => { if (o.hal === 'hazir' && !dumen && !AVMENU.menuAcik && !arayuzAcik() && !onay.acik) telefon.ac('ceza'); }, oltaBos: () => o.hal === 'hazir', oltaTopla,
  de: (l, h = true) => { if (kaptanDuyulur(3)) kaptanDe(l, h); else if (h && oda.acik) oda.olay({ ne: 'kaptan', s: l }); }, uyuyor: () => kaptanUyuyor(), uygun: () => !AVMENU.menuAcik && !diyalog.acik && !hal.acik,
  herkesBos: () => o.hal === 'hazir' && (!oda.acik || oda.kisiler.every((k) => { const d = k.id === oda.kimlik ? null : oda._.durumlar.get(k.id); return !d || d.h === 0 || d.h === 6; })), tus: () => (dokunda() ? '' : kol.bagli ? 'Create' : 'K') });
const izin = izinKur({
  oda: () => oda, bagli: () => sefer.bagli, yolda: () => sefer.suruyor || !!sefer.gidecek, demirli: () => GIRDI.demirli, yukarida: () => zincir.asagi === false && !zincir.h, hiz: () => gemiHiz,
  demir: (v) => { demirVer(v, true); MUCADELE.demirBen = false; bildir(v ? 'Irgat demiri bırakıyor.' : 'Irgat demiri çekiyor.', 2.5); }, kaptan: () => dunya.insanlar.kaptan, dumende: () => dumen, birak: () => { if (dumen) { dumen = false; oda.dumenBirak(); } },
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
  Object.assign(o, { balik: b, kasa: f, ilkKez: false, yeniRekor: false, puan: 0, sira: [], takimda: 1 }); AVMENU.birakSor = 0; AVMENU.birakIste = false; bakHedef = -0.17; S.cirpinti(0.12, 0); gec('tuttun', { gerilim: 0 });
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
function haritaAc() { if (harita.acik) return harita.kapat(); if (AVMENU.menuAcik || arayuzAcik() && !diyalog.acik) return; if (balikta()) return bildir('Önce balığı al.', 2); diyalog.kapat(); birakFare(); S.secim(); harita.ac(); }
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
const temas = temasKur({ uykulu: () => kaptanUyuyor(), uyar: (ad, sert) => ad === 'kaptan' && kaptanUyuyor() && (kaptaniUyandir('uysic'), true), konum, bosMu, kisiler: () => [['kaptan', dunya.insanlar?.kaptan]], de: (ad, id) => kaptanDe(id), konusur: () => ayar.kaptan !== 0 && !balikta() && !diyalog.acik && !AVMENU.menuAcik && !kaptanSes.konusuyor, dalga: () => deniz.g > 0.62 && !sefer.bagli, vur: (g) => { S.omuz(g); titret([0.12 + g * 0.5, 0.1 + g * 0.35, 0.05 + g * 0.07]); }, gonder: (y) => { if (oda.acik) oda.olay(y); }, digerleri: () => oyuncular, dur: () => { GIRDI.kosu = false; } });
const diyalog = diyalogKur({ kol: () => kol.bagli, S, bilgi: () => ({ demirli: GIRDI.demirli, zincir: zincir.h, meraId: secim.mera, mera: mera(), tekne: balik.tekne, carpma: dunya.carpma, sefer, dumen, surucu: oda.surucu, oltada: o.hal !== 'hazir', yagmur: hava.yagmur, bulut: hava.bulut }), de: (l, h) => { if (diyalog.uzak) kural.cevap([].concat(l)[0]); else kaptanDe(l); }, haritaAc, goster: kaptanaGoster, isaret: (n) => isaretYeri({ meraId: secim.mera, tekne: balik.tekne, carpma: dunya.carpma }, n), ses: kaptanSes, cay: () => dunya.insanlar.kaptan.dene('cay', zaman), izin: () => izin.iste(false), pisir: () => asci.sec(), bildir: (s) => etkinlik.bildirim(s),
  durum: () => durumTopla({ mera: mera(), tekne: balik.tekne, hal: o.hal, yem: igneK(), taze: igneTaze(), takili: yemHazir(), yemSay: para.yem(secim.yem), bekle: seslenen.bekle, kova: para.liste, vakit: vakitAdi(), yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, enerji: enerji.v, kisi: oda.acik ? oda.kisiler.length : 1, yol: sefer.bagli ? 'iskelede bağlı' : sefer.suruyor || sefer.gidecek ? 'yolda' : dumen || oda.surucu ? 'dümende oyuncu var' : GIRDI.demirli ? 'demirde' : 'akıntıyla sürükleniyor' }) });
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
GIRDI.dugmeSay = etkinlik.bas;
addEventListener('keydown', (e) => { if (e.isTrusted && !e.repeat && e.code && !tuslarPencerede()) GIRDI.dugmeSay('K:' + e.code.slice(0, 14)); });
addEventListener('pointerdown', (e) => { const d = e.target.closest?.('#dokun button, #menuAc, #ayarlarAc'); if (d) GIRDI.dugmeSay('D:' + (d.classList.contains('nesneTus') ? 'baktığını kullan' : (d.id || d.textContent).trim().slice(0, 14))); }, true);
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
  durum: () => ({ hal: o.hal, yem: yemHazir(), secici: seciciAcik, masada: masada(), masa: (() => { const k = kutum(); return [k.x, k.z]; })(), x: konum.x, z: konum.z, bak: bakis.yaw, kat: konum.kat || 0, kamara: kamarada(konum.x, konum.z) && !yuksekte(), dumen, demirli: GIRDI.demirli, bagli: sefer.bagli && !sefer.suruyor, dukkan: hal.acik ? hal.yakin() : '', otur: !!sandalye.oturuyor, yemli: yemleme.yer, kovaPen: yemleme.acik, kepce: !!o.kepce && o.dinc <= 0.4, yayin: !!yayin.durum.k, anahtar: !!izin.gorev || izin.takili, takili: izin.takili }),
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
const tabelada = () => { const x = -0.92 - konum.x, z = -3.09 - konum.z, u = Math.hypot(x, z); return o.hal === 'hazir' && !dumen && !konum.kat && !karada(konum.x, konum.z) && z < 0 && u < 2.2 && (-Math.sin(bakis.yaw) * x - Math.cos(bakis.yaw) * z) / u > (dokunda() ? 0.9 : 0.96) && Math.abs(bakis.pitch) < 0.5 && ayar.namazSehir !== 0; };
const dolapYakin = () => o.hal === 'hazir' && !dumen && !yuksekte() && yemek.yakin(konum, bakis.yaw);
function dolapAc() { if (AVMENU.menuAcik || balikta() || (!yemek.acik && arayuzAcik())) return; birakFare(); yemek.ac(); }
const salon = salonKur({ tekne: dunya.tekne, konum, bakis, kamera, S, bildir, titret, oda, klavye, dokunda, kolX: () => (kol.bagli ? kolCevir(kol.veri) : null), mesgul: () => AVMENU.menuAcik || dumen || o.hal !== 'hazir', tv: () => yayin, seviye: () => grafik.kat, enerji: () => enerji, telNisan: { get var() { return dokunda() && telKol.var && !kol.bagli; }, get acik() { return telKol.nisan; }, ac: (v) => telKol.nisanAc(v), sec: () => telKol.nisanSec() } }); yayin.oyunAc = () => salon.gir('konsol');
const sofra = sofraKur({ tekne: dunya.tekne, gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, doyur: (kg, iyi, cig) => yemek.balik(kg, iyi, cig), doydu: (q, kg) => mangal.doydu(q, kg), yedir: (k) => yemek.masadan(k), dolaba: (k) => para.yemekKoy(k, 1), benim: () => String(oda.kimlik ?? 'b').slice(0, 8), tok: () => para.tok,
  kutuVar: (no) => no >= 0 && (no === (oda.yerim ?? 0) || (oda.acik && oda.kutular().some((k) => k.yer === no))),
  kaptan: () => { const k = dunya.insanlar?.kaptan; return k && { yer: k.yer, uyuyor: k.uyuyor, mesgul: !!k.durum.gorev || !!k.durum.dumende || !!k.durum.suruyor || !!k.durum.konus || dumen, masada: k.is === 'servis' && k.isT > 1.2, cay: () => k.dene('cay', zaman) }; },
  kaptanDe: () => { bildir('Osman Kaptan bir tabak aldı.', 3); kaptanDe2('sofra', ['sevin1'], { ara: 5 }); } });
const sofrada = () => (o.hal !== 'hazir' || dumen || yuksekte() || karada(konum.x, konum.z) || (konum.kat ?? 0) !== 0 ? null : sofra.bak(konum, bakis.yaw, bakis.pitch, GOZ));
const mangal = mangalKur({ tekne: dunya.tekne, servis: (l, q) => sofra.kur(l, q), servisGeldi: (y, ad) => sofra.geldi(y, ad), gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, liste: () => para.liste, cikar: (no) => para.cikar(no), seviye: () => grafik.kat, doyur: (kg, iyi, cig) => yemek.balik(kg, iyi, cig),
  tusAd: () => (dokunda() ? 'Yelpazele düğmesini basılı tut' : kol.bagli ? 'R2 ile yelpazele' : 'Boşluk ile yelpazele'), mikVar: () => ayar.mik !== 0 && oda.konus.mik.izin === 'granted',
  olay: (n, ben) => { if (n === 'kondu') kaptanDe2('m_yemek', ['m_yemek', 'm_yemek3', 'm_yemek4', 'm_yemek5'], { ara: 5 }); } });
const skorbord = skorbordKur(dunya.tekne), tezgah = tezgahKur({ tekne: dunya.tekne, konum });
const yarisma = yarismaKur({ gunluk: () => [[kayit.kisa || oda.adim || 'Sen', kayit.ozet().bugunKg, 1], ...(oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik && !k.yenile).map((k) => [k.ad || 'Arkadaşın', oda.durumu(k.id)?.kg ?? 0, 0]) : [])], gonder: (y) => { if (oda.acik) oda.olay(y); }, bildir, S, hazir: () => !sefer.bagli && !AVMENU.menuAcik, digerleri: () => (oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik && !k.yenile).map((k) => ({ id: k.id, ad: k.ad || 'Arkadaşın' })) : []) });
let atesBasi = false;
const asci = asciKur({ mangal, bildir, de: (l) => kaptanDe([l]), gonder: (y) => { if (oda.acik) oda.olay(y); },
  kaptan: () => { const k = dunya.insanlar?.kaptan; return k && { uyuyor: k.uyuyor, mesgul: dumen || !!k.durum.gorev || !!k.durum.suruyor || !!k.durum.surucu, basinda: k.is === 'mangal' && k.isT > 0.8 }; } });
const mangalYakin = () => o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) && mangal.yakin(konum, bakis.yaw);
function mangalAc() { if (AVMENU.menuAcik || balikta() || (!mangal.acik && arayuzAcik())) return; if (mangal.evre === 'bos') birakFare(); mangal.kullan(); }
function yayinAc(s) { if (yayin.acik) return yayin.kapat(); if (AVMENU.menuAcik || arayuzAcik() || balikta()) return; birakFare(); S.secim(); yayin.ac(s); }
let yayinHal = '';
const yayinYakin = () => (o.hal === 'hazir' && !dumen && !yuksekte() && !karada(konum.x, konum.z) ? yayin.yakin(konum, bakis.yaw) : null);
function sozAc() { if (sozPen.acik) return sozPen.kapat(); if (AVMENU.menuAcik || arayuzAcik() || balikta()) return; birakFare(); S.secim(); sozPen.ac(); }
function kaptanlaKonus() { if (diyalog.acik) return diyalog.dinle(); if (AVMENU.menuAcik || arayuzAcik()) return; if (balikta()) return void kaptanDe('balikta', false); kaptanaAc(); }
// uzaktaysa telsizden yazışılır; sohbetteki Kaptan düğmesi de buraya gelir
function kaptanaAc(yazarak = false) { const uzak = !kaptanDuyulur(3); birakFare(); S.secim(); const on = uzak ? null : temas.acilis('kaptan'); if (!uzak && kaptanUyuyor()) kaptaniUyandir(); diyalog.ac({ on, uzak, yazarak }); }
oda.sohbet.kaptanla(() => { if (AVMENU.menuAcik || diyalog.acik) return; if (balikta()) return bildir('Önce balığı al.', 2); oda.sohbet.ac(false); kaptanaAc(true); });
// yanımızda durup yüzüne bakınca konuşma tuşu görünür
function kaptanYakin() { return kisiYakin(kaptanUyuyor() ? dunya.insanlar.kaptan.durum.oturak : dunya.insanlar.kaptan.yer); }
// doğrudan kaptana bakılıyorsa çevredeki masa, dolap, dümen araya girmez
function kaptanaBakar() { return !karada(konum.x, konum.z) && !balikta() && bakis.pitch > -0.6 && kisiYakin(kaptanUyuyor() ? dunya.insanlar.kaptan.durum.oturak : dunya.insanlar.kaptan.yer, dokunda() && bakis.pitch > -0.35 ? 0.5 : 0.3); } // parmakla nişan kaba olur: telefonda pay geniştir
// yüzüne baktığın arkadaş: X, ✕ ya da dokunuş onun kutusunu açar. Tezgâh, dükkân ve bankamatik önünde araya girmez
function arkadasaBakar() {
  if (!oda?.acik || o.hal !== 'hazir' || AVMENU.menuAcik || seciciAcik || bakis.pitch < -0.45 || (sefer?.bagli && karada(konum.x, konum.z) && (hal.yakin() || atmde()))) return null;
  let en = null, eu = 2.3; for (const s of oda.kisiler) { const d = s.id !== oda.kimlik && oda.durumu(s.id); if (!d || d.h === 6 || (d.ka || 0) !== (konum.kat || 0)) continue; const u = Math.hypot(d.x - konum.x, d.z - konum.z); if (u < eu && kisiYakin(d, dokunda() ? 0.45 : 0.28)) { en = s; eu = u; } }
  return en;
}
function kisiYakin(k, dar) { if (diyalog?.acik || dumen || o.hal !== 'hazir' || yuksekte() || !k) return false; const dx = k.x - konum.x, dz = k.z - konum.z, u = Math.hypot(dx, dz); if (u > 2.7 || u < 0.2) return false; const a = Math.atan2(-dx, -dz) - bakis.yaw; return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < (dar ? Math.atan2(dar, u) : Math.max(0.42, Math.atan2(0.5, u))); }
sonarTikla(haritaAc);
$('orta').addEventListener('click', () => { if (!dokunda()) return; if (kaptanaBakar() || arkadasaBakar()) nesneKullan({}); else if (sefer.bagli && karada(konum.x, konum.z)) klavye.add('bas:KeyX'); else if (salon.yazi()) salon.tus(); else if (sofrada()) nesneKullan({}); else if (demirde()) klavye.add('bas:KeyN'); else if (nesne() !== 'dumen' && nesneKullan({})); else if (o.hal === 'hazir' && dumende()) klavye.add('bas:KeyT'); });
para.baslat(); giyimBaslat(); setInterval(takimDenetle, 1500);
GIRDI.demirli = true; sefer.yerles(); [konum.x, konum.z] = KARA_YER(0); bakis.yaw = kara.ters ? Math.PI : 0;
saat = saatKur({ oda: () => oda, bildir, degisti: (v) => dunya.vakitSec(v), kol: () => kol.bagli });
dunya.otusBagla((p, telas) => {
  const dx = p.x - kamera.position.x, dz = p.z - kamera.position.z, m = Math.hypot(dx, dz) || 1, y = kamera.rotation.order === 'YXZ' ? kamera.rotation.y : bakis.yaw;
  S.martiOt(Math.hypot(m, p.y), sinirla((dx * Math.cos(y) - dz * Math.sin(y)) / m, -1, 1) * 0.8, telas);
});
ceviri.pencere = () => AVMENU.menuAcik || arayuzAcik(); tusAta.kur(() => kol.bagli);
ayarPen = ayarlarKur({
  oda: () => oda, guncel: () => guncel, grafik, EN_COK, kaliteAdi, grafikUygula, grafikOlc, olcuyor: () => olcuyor, kaliteSec, boyutla, isikVer, saat: () => saat, S, titret, klavyeAc,
  olcek: () => olcek, boyut: () => `${cizici.domElement.width}×${cizici.domElement.height}`,
  kisiDegis: () => { kayit.cik(); AVMENU.menudenGeldi = false; ayarlarAc(false); if (oda.acik) oda.in(); oda.girisAc(); },
  tusYardimi: (v) => { if (v !== undefined) tusCevir(v); return GIRDI.tusAcik; },
  oynanis: oynanisAyar, oynanisYay: () => { sakla(); oda.yay(); },
  sandalyeDiz: () => sandalye.duzelt(),
  kolBagla: () => { S.sesAc(); return baglan(true); },
  tusAta: () => tusAta.ac(), sehirSec: (f) => sehirSec.ac(f),
  kolAyari: () => { AVMENU.menudenGeldi = false; ayarlarAc(false); ayarBaslat(); },
  kapandi: () => { AVMENU.menuAcik = false; AVMENU.menuTur = 'av'; if (AVMENU.menudenGeldi) menuAc(true); },
});
jiroKartKur({ kolBagla: () => { S.sesAc(); return baglan(true); }, mesgul: () => AVMENU.menuAcik || arayuzAcik() || o.hal === 'cekim' || o.hal === 'tuttun' });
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
  if (devam.olta !== 0) GIRDI.elBos = false; // sayfa yenilenince olta kaldığı yerde
  if (devam.x !== undefined && (devam.bagli !== undefined || !sefer.bagli)) { konum.x = s(devam.x, -32, 32); konum.z = s(devam.z, -45, 45); konum.kat = devam.kat === 1 || devam.kat === -1 ? devam.kat : 0; if (!basilir(konum.x, konum.z, konum.kat)) { konum.x = 0; konum.z = 4.5; konum.kat = 0; } } bakis.yaw = s(devam.yaw, -1000, 1000); if (Number.isFinite(devam.pitch)) bakis.pitch = s(devam.pitch, -1.2, 1.2);
  if (devam.tekne && !sefer.bagli) { tekneOynat(s(devam.tekne[0], -900, 900) - balik.tekne.x, s(devam.tekne[1], -900, 900) - balik.tekne.z, s(devam.tekne[2], -99, 99) - balik.tekne.h, true); GIRDI.demirli = devam.demirli !== false; if (devam.dumen && !konum.kat && dumende()) { dumen = true; izin.gecti(); } if (devam.rota || (dumen && devam.yore)) sefer._.rotaVer(devam.rota, null, sefer.yoreMi(devam.yore)); } // kendin sürerken yenileyince de dümendesin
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
  const yaw0 = bakis.yaw, pitch0 = bakis.pitch, g = sonG = salon.girdi(girdiOku(dt), dt, yaw0, pitch0, !AVMENU.menuAcik && !arayuzAcik());
  if (g.dumen && arayuzAcik()) geriAn.t = performance.now();
  temas.guncelle(dt, bakis.yaw, !dumen && !konum.kat && !sandalye.oturuyor && !karada(konum.x, konum.z));
  const sorulu = onay.acik || tusAta.acik || sehirSec.acik || telefon.acik; if (onay.acik) onay.gir(g, klavye); else if (tusAta.acik) tusAta.gir(g); else if (sehirSec.acik) sehirSec.gir(g); else if (telefon.acik) telefon.gir(g); else { if (kol.bagli && harita.acik) harita.kolla(kol.veri, dt); kolArayuz(g, dt, kol.bagli); }
  if (AVMENU.menuDon && !AVMENU.menuAcik && !arayuzAcik()) { const d = AVMENU.menuDon; AVMENU.menuDon = null; if (d.acildi && performance.now() - geriAn.t < 400 && !balikta()) { if (d.ana) ayrintiAc('Son'); else menuAc(true); if (AVMENU.menuAcik && !d.ana) { AVMENU.menuCanta = d.canta; AVMENU.menuSira = Math.max(0, menuSatirlari().findIndex((m) => m[0] === d.ad)); menuDuzeyVer(1); } g.dumen = false; klavye.delete('bas:Escape'); } } // menüden açılan pencere geri tuşuyla kapandı: menüde kalınan yere dönülür
  else if (AVMENU.menuDon) AVMENU.menuDon.acildi = true;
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
  else if (AVMENU.menuAcik) {
    if (AVMENU.menuTur === 'ayar') { if (!arayuzAcik()) ayarPen.gir(g, dt, klavye, g.yanTut); g.ust = g.yan = 0; g.onay = false; }
    const kn = AVMENU.menuTur === 'av' ? kumeNo(menuSatirlari()[AVMENU.menuSira][0]) : 0;
    if (AVMENU.menuTur !== 'av') { /* aşağıda */ }
    else if (AVMENU.menuDuzey === 0) { if (g.ust) kumeyeGec(kn - Math.sign(g.ust)); } // bölümler: yalnız yukarı aşağı; içine ✕ ile girilir
    else {
      const mera = menuSatirlari()[AVMENU.menuSira][0] === 'Mera', git = (dx, dy) => { const l = [...$('menuSatirlar').querySelectorAll('.satir')], n = komsu(l, l.findIndex((e) => e.classList.contains('secili')), dx, dy); if (n < 0) return false; AVMENU.menuSira = Number(l[n].dataset.s ?? l[n].dataset.is); S.secim(); menuCiz(); return true; };
      if (g.ust && AVMENU.menuDuzey === 1) git(0, -Math.sign(g.ust));
      else if (g.yan && (AVMENU.menuDuzey === 2 || mera)) menuDegis(AVMENU.menuSira, g.yan); // kapalı alan sağ solla değişmez, yandakine geçilir
      else if (g.yan && !git(Math.sign(g.yan), 0) && g.yan < 0) menuDuzeyVer(0);
    }
    if (AVMENU.menuTur === 'ayar' || !AVMENU.menuAcik) { /* yukarıda işlendi */ }
    else if ((g.yemle || klavye.has('bas:KeyK'))) kilavuzAc();
    else if (g.r1 || g.l1 || klavye.has('bas:KeyE') || klavye.has('bas:KeyQ')) { AVMENU.menuDuzey = Math.min(AVMENU.menuDuzey, 1); kumeyeGec(kumeNo(menuSatirlari()[AVMENU.menuSira][0]) + (g.r1 || klavye.has('bas:KeyE') ? 1 : -1)); }
    else if (g.menu) menuAc(false);
    else if (g.onay) {
      const iki = menuSatirlari()[AVMENU.menuSira];
      if (AVMENU.menuDuzey === 0) menuDuzeyVer(1);
      else if (AVMENU.menuDuzey === 2) menuDuzeyVer(1);
      else if (!iki[4] && iki[0] !== 'Mera') menuDuzeyVer(2);
      else { const s = menuSatirlari()[AVMENU.menuSira], canta = AVMENU.menuCanta; menuDegis(AVMENU.menuSira, 1); if (s[4]) AVMENU.menuDon = { ad: s[0], canta, acildi: arayuzAcik() }; }
    } else if (g.dumen || klavye.has('bas:Escape')) { if (AVMENU.menuDuzey) menuDuzeyVer(AVMENU.menuDuzey - 1); else menuAc(false); }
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
  olta.guncelle({ elde: GIRDI.elde, tutucu: GIRDI.tutucudan, kalkHiz: o.hal === 'cekim' && o.faz === 'tasma' ? 26 * (0.6 + 0.4 * (o.vurGuc ?? 1)) / (1 + o.balik.kilo * 0.3) * sinirla(1.15 - (o.ipAra ?? 0) * 0.5, 0.15, 1) : o.hal === 'cekim' && o.ipUz != null ? 4.2 / (1 + o.balik.kilo * 0.12) * sinirla(1 - (o.ipAra ?? 0) * 3, 0, 1) + Math.max(0, -(o.ipAra ?? 0)) * 12 : null,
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
  GIRDI.otoYurur = sefer.otoYuru(dt); sefer.guncelle(dt); sahil.guncelle(dt); hal.guncelle(dt, Math.abs(gemiHiz) > 0.4, etkinlik.oynuyor);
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
  if (k && !kiyidaydi) esnaf.yeniGelis(); kiyidaydi = k; if (k && !AVMENU.menuAcik && !arayuzAcik() && bildirimSure <= 0) { const s = esnaf.gec(dt, kx, kz, GECER); if (s) esnafDe(s); }
  if (!k || !pt) return;
  if ((patiSes -= dt) < 0) { patiSes = 14 + Math.random() * 26; const kp = Math.random() < 0.55, p = (kp ? pt.h.kopek : pt.h.kedi).g.position, dx = p.x - kx, dz = p.z - kz, m = Math.hypot(dx, dz), pan = sinirla((dx * Math.cos(kyaw) - dz * Math.sin(kyaw)) / (m || 1), -0.8, 0.8); if (m < 30) kp ? S.havla(m, pan) : S.miyavla(m, pan); }
}
let izSaat = 0, gecenDendi = 0, pat = 0, selamAn = -99; const selamlar = new Map();
function denizIzle(dt) {
  yarisma.guncelle(); skorbord.guncelle(yarisma, konum.kat === -1 || karada(konum.x, konum.z) || kamarada(konum.x, konum.z)); sofra.guncelle(); tezgah.guncelle(dt, sofra.say); asci.guncelle(dt); yemek.guncelle(dt, konum); enerji.guncelle(dt, { uyku: !!salon.yatak, balik: o.hal === 'cekim' && o.balik ? KG(o.balik) : 0, gerilim: o.gerilim ?? 0, sariyor: o.sariyor, oturuyor: sandalye.oturuyor || dumen || !!salon.aktif, olta: !['hazir', 'tuttun', 'guverte'].includes(o.hal), kosu: GIRDI.kosuT > 0, dalga: ruzgar.g }); kira.guncelle(dt); hasar.guncelle(dt); limanIzle(dt); otoSoz(dt); yunus.guncelle(zaman); if (o.hal === 'vurdu' && yayinHal !== 'vurdu' && yayin.yuksek) kaptanDe2('radyo2', 0, { ara: 6, olas: 0.5 }); yayinHal = o.hal; { const by = mangal.yanik && mangalYakin(); if (by !== atesBasi) document.body.classList.toggle('ates', atesBasi = by); const u = ufleme(by, oda.konus.mik.izin === 'granted', dt); if (u > 0.05) mangal.ufle(u); } mangal.guncelle(zaman, konum, Math.abs(gemiHiz) > 1.5); yayin.guncelle(zaman, konum, !oda.acik && !$('oda')?.hidden, kiyiDurum());
  const [b, m] = dunya.filo.yakin(); let pan = 0;
  if (b && m < 160) {
    const [lx, lz] = yerele(balik.tekne, b.x, b.z); pan = sinirla(Math.sin(Math.atan2(lx - konum.x, -(lz - konum.z)) + bakis.yaw), -0.85, 0.85);
    if (b.tip !== 'yelken' && (pat -= dt) < 0) { const hizli = b.v > 0.6; pat = (b.boy > 15 ? 0.13 : 0.19) * (hizli ? 1 : 2.1) * (0.94 + Math.random() * 0.12); if (hizli || b.boy < 12) S.pancar(m, pan, b.boy > 15 ? 1.5 : 1); }
  }
  baba.guncelle(dt, { mera: secim.mera, x: balik.tekne.x, z: balik.tekne.z, vakit: vakitAdi(), oltadaki: balikta() || o.hal === 'tuttun' ? o.balik : null, mesgul: balikta() || AVMENU.menuAcik || arayuzAcik() || diyalog.acik || harita.acik || sefer.bagli, obekler: balik.obekler });
  gezi.guncelle(dt, { mera: secim.mera, x: balik.tekne.x, z: balik.tekne.z, mesgul: balikta() || AVMENU.menuAcik || arayuzAcik() || diyalog.acik || harita.acik || sefer.bagli, gorulen: () => ({ flamingo: !!dunya.flamingo, caretta: !!gokDeniz.kaplumba?.visible, yunus: !!yunus.suru?.some((y) => y.visible), kusak: gokDeniz.kusakVar }) });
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
const laf = lafKur({ yaz: (ad, s) => bildir(`${ad}: ${s}`, 4.5), konusuyor: () => kaptanSes.konusuyor, yer: tekneYeri, uygun: () => !balikta() && !AVMENU.menuAcik && !arayuzAcik() && !diyalog.acik && !harita.acik && !sefer.bagli,
  kaptan: (id) => { if (!kaptanBende()) return true; /* bizimkinin sözü yürütenden gelir */ if (!kural.sor(id) || !kaptanSes.soyle(id)) return false; kural.soylendi(id); sozYay(id); bildir('Kaptan: ' + metin(id), 4.5); return true; } });
// kaptan olanı biteni izler: tepkileri tepki.js'te
const tepki = tepkiKur({ taze: kural.taze, soyle: (id, kes) => {
  if (AVMENU.menuAcik || diyalog.acik || harita.acik || !kural.sor(id) || (ortakSoz(id) && !kaptanBende()) || !kaptanSes.soyle(id, kes)) return false; kural.soylendi(id); sozYay(id, kes);
  if (bildirimSure < 0.6) bildir('Kaptan: ' + metin(id), 3.2); return true;
} });
function kaptanDe2(ad, n, s) { return ayar.kaptan !== 0 && tepki.de(ad, n, s); }
const esDurum = () => { let esCek = false, esAldi = false; if (oda.acik) for (const k of oda.kisiler) { if (k.id === oda.kimlik) continue; const h = oda._.durumlar.get(k.id)?.h; if (h === 2) esCek = true; else if (h === 4) esAldi = true; } return { esCek, esAldi }; };
function tepkiIzle(dt) {
  const b = o.balik, m = kacMesaj; if (o.hal !== 'hazir') kacMesaj = '';
  tepki.guncelle(dt, { hal: o.hal, kilo: b?.kilo ?? 0, tur: b?.id ?? '', iriSinir: Math.max(1.2, Math.min(4, guc4().kg * 0.35)), gerilim: o.gerilim ?? 0, bos: o.bos ?? 0, kepce: o.kepceT != null && o.kepceT > 0, kafa: o.faz === 'kafa' || (o.hal === 'cekim' && b?.huy === 'kafaci' && o.faz && o.faz !== 'yorgun' && o.faz !== 'zipla'),
    kacti: !!m, kop: /kop|kes|dolan|bitti/i.test(m), zorlandi: /Misina koptu! /.test(m), zayif: (o.igne ?? 1) < 0.5, rekor: !!o.yeniRekor && !o.ilkKez, kos: o.faz === 'kos', yorgun: o.faz === 'yorgun', yuzde: !!b && b.y > -1.6, yokluyor: o.hal === 'bekle' && !!o.dizi,
    kova: para.liste.length, yemSay: sahte() ? 99 : para.yem(secim.yem), kisi: oda.acik ? oda.kisiler.length : 0, ...esDurum(), yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, dipte: dipli(), icerde: icerideyim(), yol: Math.abs(gemiHiz) > 0.8, yayin: yayin.durum.oynuyor, takili: !!o.takili, yemli: o.hal === 'bekle' || yemHazir(), elBos: GIRDI.elBos, kosuyor: GIRDI.kosuT > 0, oturuyor: sandalye.oturuyor, dumen, kiyi: sefer.bagli || karada(konum.x, konum.z), menu: AVMENU.menuAcik || arayuzAcik(), duyar: kaptanDuyulur(3) });
  hatira.guncelle(dt, { hal: o.hal, mera: secim.mera, yem: secim.yem, kisi: oda.acik ? oda.kisiler.filter((k) => k.id !== oda.kimlik).length : 0, enerji: enerji.v, uygun: !sahte() && !sefer.bagli && !karada(konum.x, konum.z) });
  seslenen.guncelle(dt, { hal: o.hal, yem: secim.yem, yemSay: sahte() ? 99 : para.yem(secim.yem), taze: igneTaze(), takili: yemHazir(), kova: para.liste.length, yagmur: hava.yagmur, bulut: hava.bulut, ruzgar: ruzgar.g, enerji: enerji.v, vakit: vakitAdi(), icerde: icerideyim(), uygun: !sefer.bagli && !karada(konum.x, konum.z) });
  if (kaptanSes.konusuyor && kural.kesilsin()) kaptanSes.sus();
  GIRDI.kosuT = Math.max(0, GIRDI.kosuT - dt);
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
    if (!oda.acik || dumen || AVMENU.menuAcik || kovam.elde || konum.kat || karada(konum.x, konum.z) || !['hazir', 'bekle', 'suzul'].includes(o.hal)) return;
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
const limanAv = () => { if (!sefer.bagli || sefer.kalkiyor || GIRDI.elBos || GIRDI.oltalik || !yemHazir() || karada(konum.x, konum.z)) return false; if (yuksekte()) return ustAvda() && !rihtim(konum.x + ustYan() * 3, konum.z);
  if (kamarada(konum.x, konum.z)) return false; const u = bakisYonu(), x = konum.x + u.x * 1.7, z = konum.z + u.z * 1.7; return !tekneIci(x, z) && ![1.7, 3, 5, 7].some((m) => rihtim(konum.x + u.x * m, konum.z + u.z * m)); };
const acilir = () => konsolda() || !yemHazir(); // elinde yemli olta varken tek basış tekneyi kaldırmaz: dümene geçilir ya da menüden açılınır
const kepcelik = () => o.hal === 'cekim' && !!o.kepce && o.dinc <= 0.4 && o.kepceT == null;
// eldeki ve küpeştedeki kamışlar yerden adam boyuna kadar: içlerinden geçilmez
const kamisIzi = (x, z, uc) => { const u = uc[1] > 2.05 ? Math.max(0.12, 0.95 / (uc[1] - 1.1)) : 1; return [x, z, x + (uc[0] - x) * Math.min(1, u), z + (uc[2] - z) * Math.min(1, u)]; };
function guverteKamislari() {
  const l = []; if (GIRDI.oltalik) l.push([GIRDI.oltalik.x - GIRDI.oltalik.yon * 0.12, GIRDI.oltalik.z, GIRDI.oltalik.x + GIRDI.oltalik.yon * 0.6, GIRDI.oltalik.z]); else if (!dumen && !GIRDI.elBos && !yuksekte() && !konum.kat && !karada(konum.x, konum.z)) l.push(kamisIzi(konum.x, konum.z, [olta.uc.x, olta.uc.y, olta.uc.z]));
  for (const k of oda.kisiler) { const d = k.id === oda.kimlik ? null : oda.durumu(k.id); if (!d) continue; if (d.ol) l.push([d.ol[0] - d.ol[2] * 0.12, d.ol[1], d.ol[0] + d.ol[2] * 0.6, d.ol[1]]); else if (!d.bo && !d.ka && d.uc && Number.isFinite(d.x) && !karada(d.x, d.z)) l.push(kamisIzi(d.x, d.z, d.uc)); }
  return l;
}
let tahliyeSn = 0; const kepceEl = V(), kaptanSoyle = (id) => { if (kaptanUyuyor() || bildirimSure > 0 || AVMENU.menuAcik || diyalog.acik || harita.acik || !kural.sor(id) || (ortakSoz(id) && !kaptanBende()) || !kaptanSes.soyle(id)) return false; kural.soylendi(id); sozYay(id); bildir('Kaptan: ' + metin(id), 4.5); return true; };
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
  oltaliklar.diz([...(GIRDI.oltalik ? [{ id: 'ben', ...GIRDI.oltalik, renk: kamis().blank, ad: oda.adim || kayit.kisa || 'Oltam' }] : []), ...oda.kisiler.flatMap((k) => { const d = k.id === oda.kimlik ? null : oda.durumu(k.id); return d?.ol ? [{ id: k.id, x: d.ol[0], z: d.ol[1], yon: d.ol[2], renk: d.kr, ad: k.ad }] : []; })]);
  olta.goster(oltaGor = GIRDI.elde > 0 && !yayin.bakiyor && !salon.aktif);

  nisan.visible = !AVMENU.menuAcik && !dumen && !dikeyAt() && o.hal === 'hazir' && (g.r2 > 0.6 || (klavye.has('Enter') && o.dolum > 0));
  if (nisan.visible) { nisan.position.copy(bakisYonu()).multiplyScalar(18).setY(0.08); nisan.scale.setScalar(1.4 + Math.sin(zaman * 6) * 0.15); }

  oda.kare(dt, grafik.d.insanKare);
  { const k = dunya.insanlar.kaptan.durum; k.agiz = kaptanSes.acik; k.suruyor = sefer.suruyor || sefer.kalkiyor; k.dumende = dumen; k.surucu = oda.surucu; izin.guncelle(dt); k.gorev = izin.gorev; k.asci = asci.acik; k.takili = izin.takili || k.suruyor || !!oda.surucu; k.oyuncu = !dumen && yuksekte() ? null : konum; k.bakis = bakis.yaw; k.oltada = o.hal !== 'hazir'; k.konus = diyalog.acik; k.sesli = kaptanSes.konusuyor; k.cekim = o.hal === 'cekim' || o.hal === 'kaldir'; k.sevinc = o.hal === 'guverte' || o.hal === 'tuttun'; k.soyle = kaptanUyan; k.izle = kaptanIzi(); kaptanKisi(k); bekleyenSozIzle();
    k.gece = dunya.vakit() === 'gece'; k.uykusuz = k.suruyor || dumen || !!oda.surucu || !!k.gorev || sefer.yanasiyor || deniz.g > 0.6 || hava.yagmur > 0.12 || hasar.d < 45; k.horla = (y) => S.horul?.(Math.hypot(y.x - konum.x, y.z - konum.z), panYer(y.x, y.z)); k.oltalar = guverteKamislari();
    k.yagmur = hava.yagmur > 0.15; k.pis = kir.kirlilik() > 2.5; if ((tahliyeSn -= dt) < 0) { tahliyeSn = 1.2; const s = hava.yagmur > 0.15 || deniz.g > 0.8 ? null : gSu.birikinti(); if (s) gSu.sil(s.x, s.z); } }
  dunya.insanlar.odada(oda.acik); dunya.insanlar.izle(konum, o.hal === 'cekim' || o.hal === 'kaldir', o.hal === 'guverte' && o.t < 3.5);
  if (o.hal === 'hazir') kolSade = kol.bagli;
  tuslarGoster();
  havaAdimi(dt); dunya.altGoster(dumen ? { x: 0, z: -5, kat: 0 } : konum, balik.tekne.h); dunya.guncelle(dt, zaman, akintiGucu(), GIRDI.demirli || sefer.bagli); dunya.konsol(zaman, { mera: mera(), yer: balik.tekne, hiz: gemiHiz, motor: MUCADELE.motorSes, gaz: dumen ? MUCADELE.gazKolu : Math.max(-1, Math.min(1, gemiHiz / EN_HIZ)), demir: GIRDI.demirli, yakin: dumen || konum.kat === 0 && konum.z < -1.5 });
  kutuT = (kutuT + 1) % 12; if (!kutuT) { dunya.yemKutusu.sahip(oda.yerim ?? 0, oda.adim || kayit.kisa || 'Yem kutum', konum.x < kutumBen().x ? -1 : 1); { const l = oda.kutular(); dunya.yemKutusu.digerleri(l); MASA.sira = 1 + l.reduce((a, k) => Math.max(a, k.yer), oda.yerim ?? 0); }
    const no = oda.yerim ?? 0; kovaPaylas(); dunya.malzeme.diz([{ id: 'ben', ad: oda.adim || kayit.kisa || 'Çantam', yer: no, kv: kovam.gorunen(), sirtta: karada(konum.x, konum.z), acik: (AVMENU.menuAcik && AVMENU.menuCanta) || (o.hal === 'hazir' && !GIRDI.elBos && cantaUzak() < 1.1 && cantada()) }, ...oda.cantalar()]); }
  kovam.guncelle(dt, sefer.bagli); poset.guncelle(dt); dunya.malzeme.guncelle(dt, (id) => (id === 'ben' ? kovam.elYeri() : oda.kovaEli(id)), kovam.gorunen()); kasa3d.tasi(dunya.malzeme.kova('ben')); dunya.malzeme.ic('ben', kasa3d.ic); { if (kovam.bakar) kutuAcT = Math.max(kutuAcT, zaman + 0.7); if (para.liste.length !== kutuSay) { if (para.liste.length > kutuSay && kutuSay >= 0) kutuAcT = zaman + 2.5; kutuSay = para.liste.length; } const v = !kovam.elde && zaman < kutuAcT; dunya.malzeme.kutu('ben', para.kutular, v, dt); kasa3d.goster(v || dunya.malzeme.kapakAcik('ben')); }
  for (const [id, k] of dostKova) { dunya.malzeme.ic(id, kasa3d.dostIc(k)); dunya.malzeme.kutu(id, k.q, dostAcik(id, k), dt); }
  kasa3d.canlan(dt, (k) => { const u = Math.hypot(konum.x - k.x, konum.z - k.z); if (u < 5 && !karada(konum.x, konum.z)) S.cirpinti(0.16 * (1 - u / 5), sinirla(Math.sin(Math.atan2(k.x - konum.x, konum.z - k.z) + bakis.yaw), -1, 1)); });
  dunya.yemKutusu.goster({ liste: TAKIMLAR[secim.takim].yem, stok: (k) => (YEM_PAKET[k]?.sahte ? para.yem(k) : para.yemBoy(k)), secili: seciciAcik ? secim.yem : null, boy: secim.yemBoy, t: zaman, dt, bosIgne: !yemHazir(), acik: seciciAcik });
  const suda = o.hal === 'bekle' || o.hal === 'vurdu' || o.hal === 'cekim';
  if (!suda) capa = null; else capa ??= { x: yem.x, z: yem.z };
  if (capa && Math.hypot(yem.x - capa.x, yem.z - capa.z) > 11) capa = { x: yem.x, z: yem.z };
  const cihazSira = grafik.d.sinir ? (cihazNo = (cihazNo + 1) % (grafik.kat <= 2 ? 4 : 3)) : 0; // kare sınırlı kademede radar ve sonar saniyede on, en hafiflerde yedi kez tazelenir
  if (ayar.gCihaz !== 0 && (!grafik.d.sinir || cihazSira === 1)) yankiCiz({ cekim: o.hal === 'cekim', isaret: ayar.bulucu === 3, su: kesir(denizAn().su), konum, suda, t: zaman, mera: mera(), balik, yaw: bakis.yaw, yem, merkez: capa ?? atisNoktasi(), yemDerin: o.hal === 'cekim' ? o.derin : suda ? yemDerinligi() : null, tekne: balik.tekne });
  if (cihazSira === 0) radarCiz({ acik: ayar.radar !== 0 && !AVMENU.menuAcik, konum, yaw: bakis.yaw, balik, yem, suda, resimli: ayar.bulucu === 3, fov: 2 * Math.atan(Math.tan(kamera.fov * Math.PI / 360) * kamera.aspect), meraId: secim.mera, mera: mera(), dumen, yolda: sefer.suruyor, hedef: sefer.hedef, filo: dunya.filo.liste, iskele: iskelePozu(secim.mera) });
  { const kp = dunya.insanlar.kaptan.yer, bx = dumen ? 0 : konum.x, bz = dumen ? DUMEN.goz : konum.z; kaptanSes.guncelle(() => ({ x: kp.x, z: kp.z, yaw: kp.yaw, kam: kamarada(kp.x, kp.z) })); kulakVer({ x: bx, z: bz, yaw: bakis.yaw, pitch: bakis.pitch, kam: !dumen && konum.kat === -1 ? 2 : kamarada(bx, bz) }); }
  HUD.hudSn += dt; if (grafik.kat > 3 || !['hazir', 'bekle'].includes(o.hal) || (HUD.hudNo ^= 1) || o.hal !== HUD.hudHal) { hud(HUD.hudSn); HUD.hudSn = 0; HUD.hudHal = o.hal; } // hafif ayarda yazılar iki karede bir tazelenir
  if (deneme?.kamera) { kamera.position.set(...deneme.kamera[0]); kamera.lookAt(...deneme.kamera[1]); }
  tahtaKoy(); balik.ekranaKoy(kamera); yayin.ekranaKoy(kamera);
  yemleme.kepceCiz(dt); dunya.toplu.guncelle(dt); cizici.render(sahne, kamera); golgelik.isle();
  if (AVMENU.fotoIste) fotoAl();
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
const pil = pilKur({ ayar, menu: () => AVMENU.menuAcik, imza: () => [bakis.yaw, bakis.pitch, konum.x, konum.z, (sonG?.egim ?? 0) / 20, (sonG?.kamisYan ?? 0) / 20, sonG?.r2 ?? 0, sonG?.l2 ?? 0],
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
// çizim gecikince devreye girer (zayıf bilgisayarda ancak 200 ms gecikince: sık girerse çizime sıra bırakmıyor. Telefonda ölçüldü, fark etmedi); çizim tümden durunca oyun bekler; gizli sekmeyi arkaSaat yürütür
setInterval(() => {
  const simdi = performance.now();
  if (durdu) return;
  if (document.hidden && arkaSaat.acik) return; // hesabı arka saat yürütüyor
  if (document.hidden || simdi - sonCiz > 1500) { once = simdi; return; }
  if (simdi - once > (hafifMi() ? (dokunur() ? 60 : 200) : pil.acik && cizSinir ? 45 : azKare ? 13 : 20)) try { ilerlet(simdi); } catch (e) { if (hataSay < 3) console.error(e); }
}, 4);
// Bilgisayarda oyun ekranda değilken de akar: gizli sekmenin sayaçları yavaşlatılır, işçinin sayacı yavaşlatılmaz. Oltandaki balık seni bekler.
// Telefonda sistem sayfayı zaten durdurur; orada pil yakılmaz, tekneyi ekranı açık olan biri yürütür (oda.js: yoneten)
const arkaSaat = { acik: false, isci: null };
function arkaBak() {
  const v = document.hidden && !dokunur(); if (v === arkaSaat.acik) return;
  if (v && !arkaSaat.isci) try {
    arkaSaat.isci = new Worker(URL.createObjectURL(new Blob(['let t;onmessage=(e)=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(0),e.data)}'], { type: 'text/javascript' })));
    arkaSaat.isci.onmessage = () => {
      const simdi = performance.now(); if (!document.hidden || !arkaSaat.acik) return;
      if (durdu || !acilis || acilis.acik || ['vurdu', 'cekim', 'kaldir'].includes(o.hal)) { once = simdi; return; }
      try { ilerlet(simdi); } catch (e) { if (hataSay++ < 3) console.error(e); }
    };
  } catch { return; }
  arkaSaat.acik = v; once = performance.now(); arkaSaat.isci?.postMessage(v ? 60 : 0);
}
document.addEventListener('visibilitychange', () => { kol.gonder(); arkaBak(); });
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
  return { h: balik.tekne.h, kursun: ideal && secim.kursun, ideal: Math.round(ideal / 10) * 10, uygun: oran > 0.7 && oran < 1.6, demir: GIRDI.demirli,
    takim: [['Kamış', kamis().ad], ['Makine', makine().ad], ['Misina', misina().ad], ['Köstek', kostek().ad], ...(sahte() ? [] : [['İğne', cengel().ad]]), ['Takım', TAKIMLAR[secim.takim].ad], ...(cesit().ad ? [['Bağlanış', cesit().ad]] : []), ['Yem', yemHazir() || !sahte() ? yemAdi() : 'İğne boş', sahte() ? '' : para.yem(secim.yem) + ' adet'], ...(ideal ? [['Kurşun', secim.kursun + ' g', 'en iyisi ' + Math.round(ideal / 10) * 10 + ' g']] : []), ['Kalama', yuzde(kalamaAyari)]],
    seven: Object.keys(m.balik).filter((k) => TURLER[k].yem[secim.yem] >= 0.5).map((k) => TURLER[k].ad).join(', '),
    yer: [['Mera', m.ad.split(' ·')[0]], ['Nokta', n?.ad ?? 'Açık su'], ['Derinlik', Math.round(d) + ' m'], ['Dip', DIP_AD[n?.dip ?? 'kum']], ['Tekne', GIRDI.demirli ? 'Demirde' : sefer.bagli ? 'İskelede' : 'Serbest'], ...(sefer.hedef ? [['Hedefe', Math.round(Math.hypot(balik.tekne.x - sefer.hedef[0], balik.tekne.z - sefer.hedef[1])) + ' m']] : [])],
    meraBalik: Object.entries(m.balik).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => [TURLER[k].ad, v / top > 0.18 ? 'bol' : v / top > 0.08 ? 'var' : 'az']) };
}, ana: anaMenu, dizin: araDizin, kisiler: () => (oda.acik ? oda.kisiler : []), dokunda, don: () => { AVMENU.menuDon = { ana: true, acildi: arayuzAcik() }; }, ac: { menu: () => menuAc(true), harita: haritaAc, saat: () => $('saatAc').click() } });
const ekranBos = () => !AVMENU.menuAcik && !arayuzAcik() && !balikta();
const ekran = ekranKur({ ayrinti: ayrintiAc, gos: { konum, bakis, tekne: dunya.tekne, hazir: ekranBos, cantada: cantaElde, dur: () => dumen || karada(konum.x, konum.z), yer: { canta: () => ({ ...cantam(), y: 0.7 }), kutu: () => { const k = kutum(); return { x: k.x, z: k.z, y: 1 }; }, dolap: () => ({ x: -0.655, z: -3.65, y: 1.1 }) }, ac: { ayrinti: ayrintiAc, takim: () => { if (ekranBos()) menuAc(true); }, kova: () => { if (ekranBos()) hal.yerinde(); }, telefon: () => { if (ekranBos()) telefon.ac('ceza'); } } } });
if (deneme) Object.assign(deneme, { elVer, oltaGizli, olcumNotu, kaptanDe, nesne, hamur, enerji, zorluk, sofra, tezgah, asci, salon, sahil, pil, sinirNe: () => cizSinir, gSu, yagis, tente, islakU, hasar, hal, tekneOynat, dumenYap: (v) => (dumen = v), sus, ogretici, katar, oynat, capa: zincir, demirle: () => MUCADELE.demirle, izin, demirde, dumende, demirli: () => GIRDI.demirli, gemiHizi: (v) => (v === undefined ? gemiHiz : (gemiHiz = v)), yayin, yardim, dolas, kovam, dostKova, kasa3d, palaDurum: () => [igGor(), eksik(), yemli], yemTakT: yemTak, kactiT: (m, h) => kacti(m, h), laf, selamla, yemek, zorluk, yemPay, para, secim, sozOneri, bosluk, ayrinti, kira, yarisma, mangal, gokDeniz, yayin, yunus, denizIzle, diyalog, konsolda, kapiVer, irgatDugme, kara, harita, kaptanSes, kural, tepki, kaptanDuyulur, kaptanYakin, kaptanlaKonus, sefer, hal, meraKur, para, oda, oyunSaat: saat, S, sandalye, gorunen, ayarPen, guncel, ayar, tekneDurum: () => ({ demirli: GIRDI.demirli, gemiHiz, dumen, ...balik.tekne }), yemHazir, yemDerinligi, yemTak, ig: (l) => { if (l) { ig = l; yemli = true; isirik = null; igHesap(); } return { ig, yemKalan, yemli, igne }; }, yemEksil, yemYuttu, kare: kareAdimi, ilerlet, ciz, grafik, grafikUygula, grafikOlc, kol, hesapAdimi, kalama: (v) => (v == null ? kalamaAyari : (kalamaAyari = v)), sesDeger: () => ({ sesKos, sesSar, bekAk }), durdur: (d) => (durdu = !!d, cizici.setAnimationLoop(d ? null : kareAdimi)), saat: () => once, kir, yemleme, birak, gec, istah, o, bakis, konum, yem, dunya, balik, olta, sahne, cizici, secim, klavye, at, tasmala, kaldir, menuAc, D, elVer, oltaKoy, oltaDurum: () => ({ oltalik: GIRDI.oltalik, elBos: GIRDI.elBos }) });
