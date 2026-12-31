// Menü: mera ve takım menüsü, Ayarlar'ın Oynanış bölümü, balık fotoğrafı
import { MERALAR, TAKIMLAR, YEMLER, YEM_BOY, KURSUNLAR, TURLER, kapali, KAMIS_TUR, KAMISLAR, MAKINELER, MISINALAR, KOSTEKLER, IGNELER, kamisUygun, AKSIYON, turCm } from './turler.js';
import { sureYaz, yolSuresi } from './yolculuk.js';
import { cesitSirasi, CESITLER as BAGLANIS } from './cesit.js';
import { para, tl, CESITLER, kiloFiyati } from './para.js';
import { ayar, sakla, ayarAcik } from './ayar.js';
import { SEVLER, DENIZ_SEV, SEVIYE_AD, sevOku, sevYaz } from './seviye.js';
import * as TUR from './tur.js';
import { balikCiz } from './balikcizim.js';
import { takimOner, baglanisOner, rahatKilo, hedefKilo } from './oneri.js';
import { semaTuval } from './magaza.js';
import { YEM_PAKET } from './ilerleme.js';
import * as EK from './ekipman.js';
import { huyu, kamisBicim, EK_ADI } from './kamisbicim.js';
import { grafik, COZUNURLUK } from './grafik.js';
import { havaSec, ruzgarBak } from './hava.js';
import { oyunAn } from './saat.js';
import { ruzgar } from './dunya.js';
import { denizCabuk } from './deniz.js';
import * as S from './ses.js';
import { onay } from './onay.js';
import { simge } from './simge.js';
import { kayit } from './kayit.js';
import { kolAdi, donusAdi, frenAdi } from './makinebicim.js';
import { kol } from './dualsense.js';
import { tusAta } from './tusata.js';
import { sehirSec } from './sehirsec.js';
import { pencereAcik, pencereGeri } from './pencere.js';
import { fotoDuzenle, fotoVer } from './foto.js';
import { avKaydiEk, avKaydiAc } from './avkaydi.js';

// OY: oyun.js'in verdikleri. OY.ad diye okunanlar oyun sırasında değişir, başta kopyalanmaz
export function avMenuKur(OY) {
const {
  dondur, secim, yoreyeGit, benimSira, cesit, cesitNo, sinirla, sahte, idealKursun, dipDerin, kursunlu, sonTakim, sonTakimKur, mera, kamis, benim,
  rafSoyle, makine, misina, kostek, cengel, ZORLUK, AKINTI, sade, akintiGucu, nokta, bildir, ipM, grafikUygula, deneme, TAKIM_ALAN, secimSakla, $,
  guc4, gercek, cantaElde, CANTA_UZAK, yemTak, kamera, cizici, sahne, boyutla,
} = OY;
const MENU = [ // [ad, değer, değiştir, görünür mü, iş satırı mı, simge]
  ['Mera', () => MERALAR[bakilan].ad, (y) => { bakilan = dondur(Object.keys(MERALAR), bakilan, y); }, null, false, 'pusula'],
  ['Bu meraya git', () => `Yol ${sureYaz(yolSuresi(secim.mera, bakilan, 11 * OY.kira.t.hiz))}${OY.oda.acik && OY.oda.kisiler.length > 1 ? ', bütün tekne gider' : ''}`, () => { const m = bakilan; menuBitir(() => yoreyeGit(m)); }, () => bakilan !== secim.mera, true, 'dumen'],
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
  ['Mağaza', () => `Kamış, makine, ip, yem al · ${tl(para.tl)}`, () => menuBitir(() => OY.hal.ac('al')), null, true, 'canta'],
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
const suHali = () => ({ akinti: akintiGucu(), kaya: nokta(OY.yem.x, OY.yem.z)?.dip === 'kaya' }), cesitUygun = () => baglanisOner(secim.hedef, secim.takim, suHali()) === cesitNo();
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
const kaliteSec = (n) => { grafik.secili = n; grafik.coz = 0; grafik.kis = 1; grafik.ozelSil(); OY.uyardi = false; grafik.sakla(); grafikUygula(n); };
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
const menuUygula = () => { secimSakla(); sakla(); OY.oda.yay(); menuIlk = menuAl(); };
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
  const satirlar = menuSatirlari(), kaymis = $('menuSatirlar').scrollTop; // liste yeniden yazılınca kaydırdığın yerde kalsın
  menuSira = Math.min(menuSira, satirlar.length - 1);
  const kn = kumeNo(satirlar[menuSira][0]); menuYer[KUME[kn][0]] = satirlar[menuSira][0]; $('menu').classList.toggle('ust', menuDuzey === 0);
  const dg = menuDegisti(); $('menuVazgec').hidden = !dg; $('kilavuzAc').hidden = dg; $('menuKapat').textContent = dg ? 'Uygula' : 'Ava dön';
  $('menuIpucu').textContent = OY.dokunda() ? '' : menuDuzey === 0 ? '✕ / Enter: bölüme gir · ○ / Esc: kapat' : menuDuzey === 2 ? 'sağ sol: değiştir · ✕ / Enter: tamam' : satirlar[menuSira][4] ? '✕ / Enter: seç · ○ / Esc: geri' : satirlar[menuSira][0] === 'Mera' ? 'sağ sol: meralara bak · ○ / Esc: geri' : '✕ / Enter: aç, değiştir · ○ / Esc: geri';
  $('menuGrup').innerHTML = KUME.map(([ad, s], i) => menuCanta && i !== 1 && i !== 2 ? '' : `<button data-k="${i}" class="${i === kn ? 'on' : ''}">${simge(s)}${ad}</button>`).join('');
  let kutu = '';
  $('menuSatirlar').innerHTML = satirlar.map(([ad, deger, , , is, s], i) => {
    if (kumeNo(ad) !== kn) return '';
    const orta = `${simge(typeof s === 'function' ? s() : s)}`, [asil, ...ek] = ad === 'Mera' || is ? [deger()] : deger().split(' · '), yazi = `<p><small>${ad}</small><b>${asil}</b>${ek.length ? `<i>${ek.join(' · ')}</i>` : ''}</p>`; // asıl değer büyük, eki altında küçük
    if (is) return `<div class="satir is${i === menuSira ? ' secili' : ''}" data-is="${i}">${orta}<p><b>${ad}</b><small>${deger()}</small></p></div>${ad === 'Önerilen takımı kur' ? oneriHtml() : ''}`;
    if (ad !== 'Mera') { if (i === menuSira && menuDuzey === 2) kutu = menuKutu(ad, i, orta, yazi); return `<div class="satir karo${i === menuSira ? ' secili' : ''}" data-s="${i}">${orta}${yazi}</div>`; }
    return `<div class="satir${i === menuSira ? ' secili' : ''}" data-s="${i}">${orta}<button data-i="${i}" data-y="-1" aria-label="önceki">‹</button>${yazi}<button data-i="${i}" data-y="1" aria-label="sonraki">›</button></div>`;
  }).join('') + kutu + (kn === 0 ? meraHtml() : KUME[kn][0] === 'Donanım' ? kamisHtml() : KUME[kn][0] === 'Olta' ? baglanisHtml() : '');
  $('menuSatirlar').scrollTop = kaymis;
  if (!OY.dokunda()) $('menuSatirlar').querySelector('.secili')?.scrollIntoView({ block: 'nearest' });
  const mb = MERALAR[kn === 0 ? bakilan : secim.mera];
  const sevenler = Object.keys(mb.balik).filter((k) => TURLER[k].yem[secim.yem] >= 0.5).sort((a, b) => TURLER[b].yem[secim.yem] - TURLER[a].yem[secim.yem]).slice(0, 5).map((k) => `${TURLER[k].ad} ~${Math.max(1, Math.round(TURLER[k].derin * mera().derin))} m`);
  const dersi = ders(satirlar[menuSira][0]), sans = `${YEMLER[secim.yem]} ile şansın: ${sevenler.join(', ') || 'bu merada zayıf'}.`; // aynı uzun yazı her sekmede tekrarlanmaz
  $('menuNot').textContent = kn === 0 ? `${mb.not}. ${sans} Defter: ${Object.keys(kayit.ozet().turler).length}/${Object.keys(TURLER).length} tür.` : kn === 1 ? `${dersi ? dersi + ' ' : ''}${sans}` : dersi || `${mb.not}.`;
  if (menuTur === 'av' && OY.o.hal !== 'hazir') $('menuNot').innerHTML = TOPLA();
}
// olta suda kalmışsa takım değişmez: menüden çıkmadan toplanır
const TOPLA = () => '<span class="topla">Olta suda. Takımı değiştirmek için topla. <button data-topla>Oltayı topla</button></span>';
$('menuNot').addEventListener('click', (e) => { if (!e.target.closest('[data-topla]')) return; if (!['suzul', 'bekle', 'vurdu', 'ucus'].includes(OY.o.hal)) return void bildir('Önce balığı al, sonra takımı değiştir.', 2.5); OY.oltaTopla(); S.secim(); menuCiz(); });
// seçili satırın ne işe yaradığı: balıkçılık bilmeyene kısa ders
function ders(ad) {
  const h = guc4(), sinir = ['Kamış', 'Kamış türü', 'Makine', 'İp / misina', 'Köstek', 'İğne'].includes(ad) ? ` Takımın ~${Math.max(1, Math.round(h.kg))} kg balığı taşır; en zayıf halka: ${h.ad}. Daha irisi koparabilir.` : '';
  const k = kamis(), his = k.hassas >= 1.1 ? 'ucu yumuşak, ufak tıkırtıyı bile gösterir' : k.hassas >= 0.9 ? 'orta hassas' : 'sert ve kalın: ufak tıkırtıyı hissettirmez';
  return ({
    'Hedef balık': 'Tutmak istediğin balığı seç, altta ona uyan takımı gör. İri balık sağlam kamış, büyük makine, kalın ip ve köstek ister; en zayıf parça belirler.',
    'Önerilen takımı kur': 'Aşağıdaki takımı olduğu gibi kurar. Kalın takım iri balığı taşır ama ürkek balık daha az vurur.',
    'Kamış türü': `${KAMIS_TUR[k.tur].not}${kamisUygun(k, secim.takim) ? '' : ` Seçili takıma (${TAKIMLAR[secim.takim].ad}) uygun değil: his ve atış düşer.`}`,
    'Kamış': `Atar = kamışın rahat fırlatıp taşıdığı ağırlık (kurşun + yem). Bu kamış: ${k.agirlik[0]}-${k.agirlik[1]} g, ${his}. Kaliteli karbon aynı kurşunda daha az esner, tıkırtıyı daha net verir. Atarın üstü kamışı yorar, altı kamışı köreltir.`,
    'Makine': `Kolun bir turu ${gercek() ? 'dolu makarada ' : ''}${turCm(makine())} cm misina toplar${gercek() ? ', misina dışarıdayken biraz daha az' : ''} (${String(makine().oran).replace('.', ',')}:1). Büyük makine bir turda daha çok sarar ve balığı daha sıkı tutar ama elde ağırdır. Bunun kolu ${kolAdi(OY.huy())}, ${donusAdi(OY.huy())}; freni ${frenAdi(OY.huy())}${OY.huy().kalk >= 0.055 ? ': kalamayı biraz gevşek tut' : ''}. Ağır kurşun ve dibe asılan balık kolu yavaşlatır.`,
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
  if (OY.o.hal !== 'hazir' && TAKIM_SATIR.has(satir[0])) { menuCiz(); S.carpma(0.05); return; }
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
  menuDuzey = 0; if (OY.o.hal === 'hazir') Object.assign(OY.o, { gerilim: 0, tepe: 0, dolum: 0 }); menuCiz(); // olta sudaysa suda kalır
}
// Ayarlar (ayarlar.js): suda takım varken de açılır, atış bozulmaz; menüden gelindiyse menüye döner
function ayarlarAc(acik, bolum, satir) {
  if (!acik) return OY.ayarPen.ac(false);
  if (balikta()) { bildir('Önce balığı al, sonra ayarları aç.', 2.5); return; }
  if (menuAcik && menuTur === 'av' && menuDegisti()) return menuBitir(() => ayarlarAc(true, bolum, satir));
  menudenGeldi = menuAcik && menuTur === 'av'; menuTur = 'ayar'; menuAcik = true;
  $('menu').hidden = true; OY.ayarPen.ac(true, bolum, satir);
}
// kolun Start tuşu: her yerden ana menüyü açar, açık pencereyi kapatır; olta neredeyse orada kalır
function startBas() {
  if (onay.acik || tusAta.acik || sehirSec.acik || OY.telefon.acik) return;
  S.sesAc(); if (ayarAcik()) return;
  if (menuTur === 'ayar') { menudenGeldi = false; return ayarlarAc(false); }
  if (menuAcik) return menuAc(false);
  if (pencereAcik() && $('oda').hidden) return void pencereGeri();
  if ($('oda').hidden) OY.ayrintiAc('Menü'); else ayarlarAc(true);
}
const balikta = () => ['vurdu', 'cekim', 'kaldir', 'guverte', 'tuttun'].includes(OY.o.hal);
$('ayarlarAc').onclick = () => { S.sesAc(); $('ayarlarAc').blur(); if (menuTur === 'ayar') ayarlarAc(false); else menuBitir(() => ayarlarAc(true)); };
$('menuSatirlar').onclick = (e) => {
  if (e.target.id === 'menuKutu' || e.target.dataset.kapa) return menuDuzeyVer(1);
  const d = e.target.closest('button')?.dataset, n = e.target.closest('.satir')?.dataset; if (d || n) menuDuzey = n?.s && menuSatirlari()[n.s][0] === 'Mera' ? 1 : d ? (menuDuzey === 2 && Number(d.i) === menuSira ? 2 : 1) : n.s ? 2 : 1;
  if (d) menuDegis(Number(d.i), Number(d.y)); else if (n?.is) menuDegis(Number(n.is), 1); else if (n?.s) { menuSira = Number(n.s); menuCiz(); }
};
const kumeyeGec = (k) => { if (menuCanta) k = k === 2 || k === 0 ? 2 : 1; k = (k + KUME.length) % KUME.length; const l = menuSatirlari(), y = l.findIndex((m) => m[0] === menuYer[KUME[k][0]] && kumeNo(m[0]) === k); menuSira = y >= 0 ? y : Math.max(0, l.findIndex((m) => kumeNo(m[0]) === k)); S.secim(); menuCiz(); $('menuSatirlar').scrollTop = 0; };
$('menuGrup').onclick = (e) => { const b = e.target.closest('button'); if (b) { menuDuzey = 1; kumeyeGec(Number(b.dataset.k)); } };
$('yemListe').onclick = (e) => { const k = e.target.closest('.yemKart')?.dataset.yem; if (!k || !OY.seciciAcik) return; S.sesAc(); if (k === secim.yem) { OY.bakHedef = -0.17; yemTak(); } else { secim.yem = k; secimSakla(); S.secim(); } };
$('yemBoy').onclick = (e) => { const b = e.target.closest('button'); if (sahte() || !b) return; secim.yemBoy = +b.dataset.boy; secimSakla(); S.secim(); b.blur(); };
// balık fotoğrafı: istek bir sonraki çizimde, sahne ekrandayken alınır
let fotoIste = false;
const flas = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'flas' }));
$('kartFoto').onclick = () => { $('kartFoto').blur(); fotoIste = true; };
function fotoAl() {
  fotoIste = false;
  const b = OY.o.balik; if (OY.o.hal !== 'tuttun' || !b?.model) return;
  const dik = kamera.aspect < 1, eskiOran = cizici.getPixelRatio();
  // fotoğrafta balık misinaya asılı durur, metre görünmez
  OY.tahta.kaldir(); b.model.position.set(b.x, b.y, b.z); b.model.rotation.set(0, b.aci, Math.PI / 2); b.model.scale.setScalar(b.olcek); OY.asiIp.visible = true;
  cizici.setPixelRatio(sinirla(1350 / (innerHeight * (dik ? 0.42 : 1)), 1, 3)); cizici.render(sahne, kamera); OY.tahtaKoy();
  const W = cizici.domElement.width, H = cizici.domElement.height;
  const tuval = fotoDuzenle(cizici.domElement, dik ? { x: 0, y: 0, w: W, h: H * 0.42 } : { x: 0, y: 0, w: W * 0.58, h: H }, {
    ad: b.ad, olcu: `${b.kilo.toFixed(2)} kg · ${b.uzunluk} cm`, rozet: OY.o.yeniRekor ? 'Yeni rekor' : OY.o.ilkKez ? 'İlk kez' : '',
    alt: [kayit.ad, mera().ad, new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' · '),
  });
  cizici.setPixelRatio(eskiOran); boyutla(); cizici.render(sahne, kamera);
  if (deneme) deneme.foto = tuval;
  flas.classList.remove('yan'); void flas.offsetWidth; flas.classList.add('yan'); S.deklansor();
  fotoVer(tuval, `balik-dostum-${b.ad.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g, '-')}-${b.uzunluk}cm`, OY.dokunda())
    .then((n) => { if (n === 'indi') bildir('Fotoğraf İndirilenler klasörüne kaydedildi.', 3); })
    .catch(() => bildir('Fotoğraf kaydedilemedi. Bir daha dene.', 3));
}
let birakSor = 0, birakIste = false; // karttaki "Denize bırak"
$('kartBirak').onclick = () => { $('kartBirak').blur(); birakIste = true; };
$('kartDevam').onclick = () => { $('kartDevam').blur(); OY.tus('keydown', 'Enter'); setTimeout(() => OY.tus('keyup', 'Enter'), 80); };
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

return {
  menuCiz, menuAc, kumeyeGec, menuBitir, balikta, kilavuzAc, ayarlarAc, menuSatirlari, MENU, KUME, kumeNo, startBas, RUZGAR, GOK, kaliteSec, cozListe,
  oynanisAyar, menuDuzeyVer, ruzgarYuru, menuDegis, fotoAl, get menuAcik() { return menuAcik; }, set menuAcik(v) { menuAcik = v; },
  get menuCanta() { return menuCanta; }, set menuCanta(v) { menuCanta = v; }, get menuTur() { return menuTur; }, set menuTur(v) { menuTur = v; },
  get bakilan() { return bakilan; }, set bakilan(v) { bakilan = v; }, get menuSira() { return menuSira; }, set menuSira(v) { menuSira = v; },
  get menuDuzey() { return menuDuzey; }, set menuDuzey(v) { menuDuzey = v; }, get birakSor() { return birakSor; }, set birakSor(v) { birakSor = v; },
  get birakIste() { return birakIste; }, set birakIste(v) { birakIste = v; }, get fotoIste() { return fotoIste; }, set fotoIste(v) { fotoIste = v; },
  get menudenGeldi() { return menudenGeldi; }, set menudenGeldi(v) { menudenGeldi = v; },
  get menuDon() { return menuDon; }, set menuDon(v) { menuDon = v; },
};
}
