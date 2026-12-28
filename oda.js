// Sürekli açık üç tekne: Aile, İş, Yedek. Kişinin odasını yönetici seçer, herkes yalnız kendi odasını görür. Odada herkes eşit; isteyen biner, isteyen iner.
// Kişi kayıtları ve oda ayarları aktarma sunucusunda durur (ag.js). Herkesin balığı kendi bilgisayarında hesaplanır.
// Sürümler karışık olabilir: bilinmeyen alan ve mesaj yok sayılır, kimse sayfa yenilemeye zorlanmaz.
import * as THREE from 'three';
import { insanYap, havaTipi } from './insan.js';
import { AVUC, cevrimBoyu } from './el.js';
import { gorunum, gorunumTipi, gecerliKod, ilkKod } from './gorunum.js';
import { sozCal } from './sozler.js';
import { avHali, uzakTakim, HAL } from './uzak.js';
import { TURLER, KAMISLAR, MISINALAR, MAKINELER } from './turler.js';
import { bicim } from './makinebicim.js';
import { agKur } from './ag.js';
import { yerel, kimlik, kokYolu, ilkOda, odaAdi, odaDuzelt } from './onbag.js';
import { sirtCanta } from './sirtcanta.js';
import { basamaklar, CANTA_YERI, KUTU_YERI, YERLER, kamarada, karada, oyuncular, sandalyeler } from './tekne.js';
import { karaYuksek } from './iskele.js';
import { konusKur } from './konus.js';
import { makineSesi, uzakOlay } from './ses.js';
import { ayar, sakla } from './ayar.js';
import { SURUM } from './surum.js';
import { simge, cizim } from './simge.js';
import { kayit } from './kayit.js';
import { avKaydiAc } from './avkaydi.js';
import { yonetimKur } from './yonetim.js';
import { girisKur } from './giris.js';
import { sohbetKur, durumTemiz, durumAdi, durumRengi, durumSimge, UZAK, DURUM_BOY } from './sohbet.js';

const AYAR_AD = { mera: 'Mera', akinti: 'Akıntı', ruzgar: 'Rüzgâr', zorluk: 'Zorluk', gok: 'Hava' };
const SESSIZ = 20000, SESSIZ_GIZLI = 75000, SESSIZ_F5 = 15000; // bu kadar haber gelmezse kişi inmiş sayılır (arka plandaki sekme yavaş yazar)

const sayi = (v, enAz = -200, enCok = 200) => (Number.isFinite(v) ? Math.min(enCok, Math.max(enAz, v)) : 0);
const dizi = (a) => [0, 1, 2].map((i) => sayi(a?.[i]));
const metin = (s, n = 12) => String(s ?? '').slice(0, n);
const rastgele = () => Math.random().toString(36).slice(2, 10);
// satılan sayılmaz: yalnız elde duran balık. Eski sürüm bunu göndermez, o zaman bugün tuttuğu yazar
const eldeki = (d) => { const a = d?.ea ?? (+d?.adet || 0), k = d?.ea == null ? +d?.kg || 0 : d.ek; return `<b>${a}</b>${k ? `<small>${k.toFixed(1).replace('.', ',')} kg</small>` : ''}`; };
const temizDurum = (d) => ({
  x: sayi(d?.x, -32, 32), z: sayi(d?.z, -45, 45), yaw: sayi(d?.yaw, -1000, 1000),
  uc: dizi(d?.uc), yem: dizi(d?.yem), suda: !!d?.suda, kg: sayi(d?.kg, 0, 9999), adet: sayi(d?.adet, 0, 9999), ea: d?.ea == null ? null : sayi(d.ea, 0, 999), ek: sayi(d?.ek, 0, 9999), elde: metin(d?.elde, 40), mk: sayi(d?.mk, 0, 2), mik: sayi(d?.mik, 0, 1),
  // eski sürümler bunları göndermez: o zaman kamış ve düz misina çizilir
  h: Math.round(sayi(d?.h ?? (d?.suda ? 1 : 0), 0, 6)), ge: sayi(d?.ge, 0, 1), mr: Math.round(sayi(d?.mr ?? 0x3fd257, 0, 0xffffff)), kr: Math.round(sayi(d?.kr ?? 0xc4dc2c, 0, 0xffffff)), sm: d?.sm ? 1 : 0, bo: d?.bo ? 1 : 0,
  kk: Object.hasOwn(KAMISLAR, d?.kk) ? d.kk : 'sparrow', mi: Object.hasOwn(MISINALAR, d?.mi) ? d.mi : 'winx', mn: Object.hasOwn(MAKINELER, d?.mn) ? d.mn : 'ares',
  ol: Array.isArray(d?.ol) ? [sayi(d.ol[0], -4, 4), sayi(d.ol[1], -9, 9), sayi(d.ol[2]) < 0 ? -1 : 1] : null, ye: Array.isArray(d?.ye) ? dizi(d.ye) : null, kp: Array.isArray(d?.kp) ? dizi(d.kp) : null, kh: d?.kh ? 1 : 0, ky: d?.ky ? metin(d.ky, 60) : '', cz: d?.cz == null ? null : Math.round(sayi(d.cz, 0, 2)), // cz: olta dolaştı 1, çözmek için tutuyor 2, eski sürüm göndermez
  eg: d?.eg ? 1 : 0, ka: d?.ka === 1 ? 1 : d?.ka === -1 ? -1 : 0, // üst katta (1) ya da alt katta (-1)
  // kh: balığı kepçelik; ky: kepçeyi tutan arkadaşı
  // sandalye: [no, x, z, yön, 1 oturuyor | 2 sürüklüyor]
  sn: Array.isArray(d?.sn) && sandalyeler[d.sn[0]] ? [d.sn[0], sayi(d.sn[1], -3.2, 3.2), sayi(d.sn[2], -9, 9), sayi(d.sn[3], -1000, 1000), d.sn[4] === 2 ? 2 : 1] : null,
  // balık kovası: [x, z, yön, 1 elinde]; yoksa çantasının yanında
  kv: Array.isArray(d?.kv) ? [sayi(d.kv[0], -30, 30), sayi(d.kv[1], -12, 45), sayi(d.kv[2], -10, 10), d.kv[3] ? 1 : 0] : null,
  b: Array.isArray(d?.b) && Object.hasOwn(TURLER, d.b[0]) ? [d.b[0], sayi(d.b[1], 0.05, 3), ...dizi(d.b.slice(2, 5)), sayi(d.b[5], -1000, 1000), sayi(d.b[6], -7, 7), sayi(d.b[7], -7, 7)] : null,
});
const temizKayit = (id, v) => ({
  id, ad: metin(v.ad) || 'Balıkçı', yer: Math.round(sayi(v.yer, 0, YERLER.length - 1)), g: sayi(v.g, 0, 1e15), n: metin(v.n), s: sayi(v.s, 0, 1e9),
  h: String(v.h ?? '01').replace(/[^01]/g, ''), dm: sayi(v.dm, 0, 1e15), gizli: !!v.gizli, yenile: v.yenile === 2 ? 2 : !!v.yenile, an: sayi(v.an, 0, 1e15),
  bk: v.bk ? 1 : 0, // ortak balık düzenini bilen sürüm
  gr: gecerliKod(v.gr), // görünüşü (boşsa yerine göre hazır kılık)
  dr: durumTemiz(v.dr), dz: metin(v.dz, DURUM_BOY), pk: metin(v.pk, 100), // kişinin durumu ve özel yazı anahtarı (eski sürümler göndermez)
});
const once = (a, b) => a.g - b.g || (a.id < b.id ? -1 : 1); // önce binen önce gelir


// kepçe sapını tutan sol el (kendi ekranımda gövdem olmadığı için hesaplanır)
export const kepceSap = (x, z, yaw, h) => h.set(x - Math.cos(yaw) * 0.4 - Math.sin(yaw) * 0.25, 1.1, z + Math.sin(yaw) * 0.4 - Math.cos(yaw) * 0.25);
export function odaKur({ sahne, tekne, secenekler, ayarlar, uygula, otur, durumAl, tekneAl, tekneUygula, bagli = () => false, olayGeldi, olanlar, muzikGeldi, sandalyeAlindi, tus, bildir, sesDegisti, ayarlarAc, yeniSurum, saat, sozSoyle, bindi, internet, bekleyenBalik = () => 0, mesgul = () => false, dumende }) {
  let oturum = rastgele(), koptuAn = 0; // her sayfa açılışında ve uzun kopukluktan sonra ayrı
  let ben = null;            // teknedeysem kaydım
  let bekleyen = false, uyari = '', okundu = 0, sira = 0, ayarNo = 0, koptu = false;
  let odam = ilkOda; // şu an dinlenen oda
  const uyeler = new Map();   // id -> { kayit, son: [sunucu başına son haber], sil }
  const durumlar = new Map(), siralar = new Map(), govdeler = new Map(), gorulen = new Set();

  const hepsi = () => [...uyeler.values()].map((u) => u.kayit).concat(ben ?? []).sort(once);
  const digerleri = () => hepsi().filter((k) => k.id !== kimlik);
  const dumenci = () => hepsi().filter((k) => k.dm > 0).sort((a, b) => a.dm - b.dm)[0];
  // teknenin yerini tek kişi hesaplar: dümendeki, yoksa en eski kişi (kimse fark etmez, inince sıradakine geçer)
  const yoneten = () => { const u = hepsi().filter((k) => !k.yenile), y = u.filter((k) => k.s >= Math.min(125, SURUM.no)), l = y.length ? y : u, d = dumenci(); return (d && !d.yenile ? d : null) ?? l.find((k) => !k.gizli) ?? l[0] ?? hepsi()[0]; };
  const yonetir = () => !ben || koptu || yoneten()?.id === kimlik; // kopukken kendi teknemi ben yürütürüm

  const ag = agKur({ kok: kokYolu(ilkOda), vasiyet: 'u/' + kimlik, geldi, durum: agDurum });
  const sesKim = (k) => k.id + '.' + k.n; // sayfasını yenileyenle ses yeniden kurulsun
  const konus = konusKur({
    bildir, degisti: () => sesDegisti?.(),
    sinyal: (kime, veri) => { const [id, n] = kime.split('.'), k = uyeler.get(id)?.kayit; if (ben && k) yolla('m/' + id, { hn: n, veri }, [k]); },
    veriGeldi: (kime, v) => { const [id, n] = kime.split('.'); if (uyeler.get(id)?.kayit.n === n) durumAlindi({ ...v, id, n }); },
  });

  let durumum = ''; try { durumum = durumTemiz(sessionStorage.getItem('balik-durum') ?? ''); } catch { /* gizli pencere */ }
  let durumYazi = ''; try { durumYazi = metin(sessionStorage.getItem('balik-durum-yazi') ?? '', DURUM_BOY); } catch { /* gizli pencere */ } // kendi yazdığı durum
  let durumHal = 0; // durum seçildiğindeki av hali: "başında değilim" deyip olta atınca kendiliğinden kalkar

  // ---------- arayüz ----------
  const stil = document.createElement('style');
  stil.textContent = `
  #oda{position:fixed;inset:0;z-index:30;overflow:auto;color:#eef6fa;font:14.5px system-ui;background:#1b1420;display:grid;grid-template-columns:minmax(300px,372px);grid-template-rows:auto 1fr;align-items:center;gap:22px;padding:max(16px,env(safe-area-inset-top)) max(4vw,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(4vw,env(safe-area-inset-left));box-sizing:border-box}
  #oda::before,#oda::after{content:'';position:fixed;inset:0;z-index:-1} #oda::before{background:url(kapak.webp) 62% 50%/cover no-repeat;transform-origin:62% 55%;animation:kapakYaklas 26s ease-in-out infinite alternate} @keyframes kapakYaklas{to{transform:scale(1.06)}}
  #oda::after{background:linear-gradient(90deg,rgba(14,10,24,.78),rgba(14,10,24,.42) 30%,transparent 56%)}
  #oda.icerde{background:rgba(4,16,26,.72);grid-template-columns:minmax(0,860px);grid-template-rows:none;justify-content:center} #oda.icerde::before,#oda.icerde::after{display:none}
  #oda.icerde .ad{display:none}
  #oda div{text-shadow:none}
  #oda .ad{padding-top:3vh;text-shadow:0 2px 18px rgba(14,8,24,.6);animation:adGel .9s ease-out both} #oda .ad svg{display:block;height:34px;color:#ffd166;margin:0 0 8px -3px} #oda .ad h1{margin:0;font:700 clamp(38px,4.6vw,62px)/.98 "Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Noto Serif",serif;letter-spacing:-.015em;white-space:nowrap} #oda .ad p{margin:12px 0 0;font-size:clamp(12.5px,1vw,15px);font-weight:600;color:#ffe2bd} @keyframes adGel{from{opacity:0;transform:translateY(10px)}}
  #oda .kutu{max-height:100%;overflow:auto;background:rgba(12,20,34,.8);border:1px solid rgba(255,214,160,.2);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.4)}
  #oda.icerde .kutu{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;align-items:start;background:linear-gradient(165deg,#113449,#081c2a)}
  #oda .kol{display:flex;flex-direction:column;gap:8px;min-width:0} #oda .alt{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px} #oda .alt button{flex:1 1 130px}
  #oda h3{margin:0;font-size:14px;color:#a9c6d3}
  #oda input:not([type=range]),#oda select,#oda button{font:inherit;padding:10px 12px;border-radius:12px;border:0;min-width:0;box-sizing:border-box}
  #oda input:not([type=range]){font-size:16px;font-weight:600;background:#eef6fa;color:#10222c}
  #oda select{background:#1b4357;color:#eef6fa;font-weight:600;max-width:62%;padding:8px 10px}
  #oda button{background:#ffd166;color:#10222c;cursor:pointer;font-weight:700}
  #oda button.buyuk{font-size:18px;font-weight:800;padding:13px}
  #oda button.ikinci{background:#24465a;color:#eef6fa}
  #oda button:disabled{opacity:.55;cursor:default}
  #oda .sira{display:flex;gap:8px;align-items:center;justify-content:space-between}
  #oda .ikili{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  #oda .oyuncu{min-height:40px;padding:2px 4px 2px 10px;border-radius:12px;background:rgba(255,255,255,.055)}
  #oda .oyuncu button{padding:8px;color:#8df0ab} #oda .oyuncu button.sus{color:#ff8a80}
  #oda .canli{display:flex;align-items:center;gap:10px;line-height:1.35} #oda .canli .sim{font-size:26px;margin:-6px 0} #oda .canli b{display:block;font-size:16px} #oda .canli small{display:block;color:#a9c6d3}
  #oda .baslik b,#oda .baslik small{display:block} #oda .baslik b{font-size:19px} #oda .baslik small{color:#a9c6d3;line-height:1.4;margin-top:4px} #oda.icerde.form{grid-template-columns:minmax(0,420px)} #oda.icerde.form .kutu{display:flex;align-items:stretch} #oda .kisi{padding:8px 8px 8px 12px;border-radius:12px;background:rgba(255,255,255,.07)} #oda .kisi b,#oda .kisi small{display:block} #oda .kisi small,#oda .aciklama{color:#a9c6d3} #oda .aciklama{font-size:12.5px;line-height:1.4}
  #oda .nokta{display:inline-block;width:9px;height:9px;border-radius:50%;background:#59d98e;margin-right:6px}
  #oda .nokta.yok{background:#e0a03a}
  #oda .oyuncu i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:8px}
  #oda .uyari{color:#ffe8ae;font-weight:600} #oda .ipucu{color:#a9c6d3;font-size:12.5px}
  body.dokun #oda .ipucu{display:none}
  @media (max-aspect-ratio:1/1){#oda{grid-template-columns:minmax(0,440px);justify-content:center;align-items:end} #oda::before{background-image:url(kapak-dik.webp);background-position:50% 20%} #oda::after{background:linear-gradient(rgba(14,10,24,.5),transparent 34%,transparent 58%,rgba(14,10,24,.6))} #oda .ad{padding-top:4vh;text-align:center} #oda .ad svg{margin:0 auto 6px} #oda.icerde{align-content:center} #oda.icerde .kutu{grid-template-columns:1fr}}
  .girIki{display:contents}
  @media (max-height:480px) and (min-aspect-ratio:1/1){#oda{gap:8px} #oda:not(.icerde){grid-template-columns:minmax(280px,340px) minmax(0,1fr);grid-template-rows:1fr;gap:16px} #oda:not(.icerde) .kutu{order:-1} #oda::before{left:16%} #oda::after{background:linear-gradient(90deg,#1b1420 16%,rgba(27,20,32,.55) 34%,transparent 58%)} #oda .ad{align-self:end;justify-self:end;text-align:right;padding-top:0} #oda .ad svg{display:none} #oda .ad h1{font-size:28px} #oda .ad p{margin-top:6px}} @media (max-height:480px){#oda .kutu{padding:12px;gap:8px} #oda.icerde{padding-block:8px} #oda.icerde .kutu{max-height:calc(100vh - 16px)} #oda button.buyuk{padding:11px} #oda .oyuncu{min-height:36px} #oda .girIki{display:flex;gap:8px} #oda .girIki>*{flex:1;min-width:0}}
  #odaListe{background:linear-gradient(160deg,rgba(16,58,82,.86),rgba(8,28,41,.86));border:1px solid rgba(150,205,228,.25);border-radius:14px;padding:7px 10px 8px;font:12.5px/1.25 system-ui;color:#dcebf2;min-width:210px} #odaListe .cizim{width:1.35em;height:1.35em;flex:none} #odaListe .odBas b{white-space:nowrap} #odaListe .odBas{display:flex;align-items:center;gap:7px;font-size:13.5px;padding-bottom:5px;margin-bottom:3px;border-bottom:1px solid #96cde433;color:#fff} #odaListe .odBas>.cizim{color:#ffd166;font-size:15px} #odaListe .odBas span{margin-left:auto;display:flex;gap:4px;align-items:center;font-weight:700;color:#bfe3f2} #odaListe .odBas em{font-size:11px;color:#ffc46b}
  #odaListe .od{display:flex;align-items:center;gap:7px;padding:3px 0;border-radius:9px} #odaListe .od.konusan{background:#8df0ab2e;box-shadow:0 0 0 3px #8df0ab2e} #odaListe .yuz{width:24px;height:24px;flex:none;border-radius:50%;border:2px solid;box-sizing:border-box;display:grid;place-items:center;font:800 11.5px system-ui;color:#fff} #odaListe .dsim{flex:none;font:17px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif} #odaListe .ad{display:grid;min-width:0;max-width:130px} #odaListe .ad>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #odaListe .ad small{font-size:10.5px;color:#a9c6d3} #odaListe .im{display:flex;gap:3px;color:#ffd166} #odaListe .im .kapali{all:unset;color:#ff9a90;position:relative;display:flex} #odaListe .im .kapali::after{content:'';position:absolute;left:50%;top:-1px;bottom:-1px;width:2px;background:#ff9a90;transform:rotate(45deg)} #odaListe .av{margin-left:auto;display:flex;align-items:center;gap:3px;white-space:nowrap} #odaListe .av .cizim{color:#8fd0ff} #odaListe .av b{color:#fff;font-size:13.5px} #odaListe .av small{color:#a9c6d3;font-size:11px} #odaListe{pointer-events:auto;cursor:pointer} #odaListe i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px} #oda .oyuncu small{color:#a9c6d3;font-size:12px} #oda .oyuncu>span:first-child{min-width:0}`;
  document.head.append(stil);
  const perde = document.createElement('div'); perde.id = 'oda';
  const tanitim = document.createElement('div'); tanitim.className = 'ad'; tanitim.innerHTML = '<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2v18a5.500 5.500 0 0 1-11 0l3.600 3.200M12 2a1.600 1.600 0 1 0 .01 0" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 3)"/></svg><h1>Balık Dostum</h1><p>Ege açıklarında arkadaşlarla tekne avı</p>';
  const kutu = document.createElement('div'); kutu.className = 'kutu'; perde.append(tanitim, kutu);
  const liste = document.createElement('div'); liste.id = 'odaListe'; liste.hidden = true; liste.title = 'Teknedekiler ve sohbet (Y)'; liste.onclick = () => sohbet.ac(!sohbet.acik);
  document.body.append(perde); document.getElementById('sol').append(liste);
  for (const olay of ['keydown', 'keyup']) perde.addEventListener(olay, (e) => e.stopPropagation()); // burada yazılanlar oyuna gitmesin

  const el = (etiket, ozellik = {}, ...cocuk) => { const n = Object.assign(document.createElement(etiket), ozellik); n.append(...cocuk); return n; };
  const dugme = (yazi, is, sinif = '', kapali = false) => el('button', { textContent: yazi, onclick: is, className: sinif, disabled: kapali });
  const renk = (yer) => '#' + RENKLER[yer % RENKLER.length].toString(16).padStart(6, '0');
  const hazir = () => ag.bagliHatlar && okundu && (Date.now() - okundu > 1200 || ag.aboneAn > 0 && Date.now() - ag.aboneAn > 600); // teknedekilerin kaydı abonelikle birlikte gelir

  const canli = el('div', { className: 'canli' }), ekle = el('div', { className: 'uyari' });
  function canliYaz() {
    const l = hepsi(), var_ = hazir();
    const govde = el('div', {}, el('b', { textContent: `Osman Kaptan’ın teknesi${kayit.uye ? ` · ${odaAdi(odam)}` : ''}` }),
      el('span', {}, el('i', { className: 'nokta' + (var_ ? '' : ' yok') }), var_ ? `${l.length} / ${YERLER.length} kişi` : navigator.onLine === false ? 'İnternet yok, tek başına açılır' : koptu ? 'Bağlantı yok, yeniden deneniyor…' : 'Bağlanılıyor…'),
      el('small', { textContent: l.length ? l.map((k) => k.ad).join(', ') : var_ ? 'Şu an kimse yok, ilk sen bin.' : '' }));
    canli.innerHTML = simge('dumen'); canli.append(govde);
    ekle.textContent = uyari; ekle.hidden = !uyari;
    odaDugme.textContent = var_ || ben ? `Oda · ${l.length} kişi` : 'Oda';
  }
  const adim = () => kayit.kisa || localStorage.getItem('balik-ad') || 'Balıkçı'; // tekneye yalnız kısa ad gider
  let grSayac = 0;
  gorunum.dinle(() => { if (ben && ben.gr !== gorunum.kod) { ben.gr = gorunum.kod; clearTimeout(grSayac); grSayac = setTimeout(() => ben && duyur(), 600); } }); // ard arda seçimde bir kez gönderilir
  kayit.dinle(() => { if (ben && ben.ad !== adim()) { ben.ad = adim(); duyur(); degisti(); } });
  const girisi = girisKur({ el, dugme, ciz: () => { if (!perde.hidden) giris(); }, kapat: () => { if (ben) perde.hidden = true; else giris(); }, bildir });
  girisi.balik = () => avKaydiAc(); girisi.bin = () => bin();
  const uyelik = yonetimKur({ bildir, degisti: () => girisi.zorunluBak() });
  let odak = '', sonOdak = ''; // istek sürerken kutular kapalıdır, bitince yazılan yere dönülür
  function giris() {
    canliYaz();
    const s = girisi.sayfa(), simdi = kutu.contains(document.activeElement) ? document.activeElement.id : ''; odak = simdi || (girisi.mesgul ? odak : ''); const odakli = simdi || sonOdak;
    sonOdak = girisi.mesgul ? odak : '';
    if (!s && ben) return teknede();
    perde.classList.toggle('icerde', !!ben); perde.classList.toggle('form', !!s);
    if (s) kutu.replaceChildren(...s);
    else kutu.replaceChildren(
      canli, ...girisi.alan(),
      dugme(bekleyen ? 'Biniliyor…' : girisi.mesgul ? 'Bakılıyor…' : 'Tekneye bin', () => girisi.iste(() => bin()), 'buyuk', bekleyen || girisi.mesgul),
      el('div', { className: 'ikili' }, dugme('Tek başıma oyna', () => girisi.iste(() => { bekleyen = false; tek = true; perde.hidden = true; }), 'ikinci', girisi.mesgul), dugme('Ayarlar', () => ayarlarAc(), 'ikinci')),
      konus.izinSatiri, ekle,
      el('small', { className: 'ipucu', textContent: 'Tekne hep açık: istediğin zaman biner, inersin.' }),
    );
    const ilk = kutu.querySelector('#' + (odakli || 'yok')) ?? (s && kutu.querySelector('input')); if (ilk && (simdi || !document.body.classList.contains('dokun'))) ilk.focus();
  }
  // kişinin ses düzeyi: bu bilgisayarda hatırlanır
  function kisiSatiri(k) {
    const s = el('div', { className: 'sira oyuncu' }, el('span', {}, el('i', { style: 'background:' + renk(k.yer) }), k.ad + (k.id === kimlik ? ' (sen)' : ''), ...(k.id !== kimlik && k.dr ? [el('small', { textContent: ` · ${durumSimge(k.dr)} ${durumAdi(k.dr, k.dz)}` })] : [])));
    if (k.id === kimlik) { s.append(sohbet.durumSecimi()); return s; }
    const deger = () => ayar.kisiSes?.[k.id] ?? 1, yaz = (v) => { ayar.kisiSes = { ...ayar.kisiSes, [k.id]: v }; sakla(); konus.kisiSes(sesKim(k), v); };
    const kaydir = el('input', { type: 'range', min: 0, max: 2, step: 0.1, value: deger(), title: 'Ses düzeyi', style: 'width:100px;accent-color:#ffd166', oninput: () => { yaz(+kaydir.value); sesCiz(); } });
    const sus = dugme('', () => { yaz(deger() ? 0 : 1); kaydir.value = deger(); sesCiz(); }, 'ikinci'), sesCiz = () => { sus.className = 'ikinci' + (deger() ? '' : ' sus'); sus.title = deger() ? 'Sustur' : 'Sesini aç'; };
    sus.innerHTML = cizim('ses'); sesCiz();
    s.append(el('span', { className: 'sira' }, kaydir, sus));
    return s;
  }
  function teknede() {
    if (girisi.sayfa()) return giris();
    perde.classList.remove('form');
    const a = ayarlar(), s = secenekler();
    const secimler = Object.keys(AYAR_AD).map((k) => {
      const sec = el('select', { onchange: () => { uygula({ ...ayarlar(), [k]: k === 'mera' ? sec.value : Number(sec.value) }); yay(); } },
        ...s[k].map(([deger, ad]) => el('option', { value: deger, textContent: ad })));
      sec.value = a[k];
      return el('div', { className: 'sira' }, el('span', { textContent: AYAR_AD[k] }), sec);
    });
    canliYaz();
    perde.classList.add('icerde');
    kutu.replaceChildren(
      el('div', { className: 'kol' }, canli, ...hepsi().map(kisiSatiri), konus.izinSatiri, ekle),
      el('div', { className: 'kol' }, el('h3', { textContent: 'Oyun ayarları (herkes değiştirebilir)' }), ...secimler),
      el('div', { className: 'alt' }, dugme('Ava dön', () => { perde.hidden = true; }),
        dugme(`Sohbet${sohbet.okunmamis ? ` (${sohbet.okunmamis})` : ''}`, () => { perde.hidden = true; sohbet.ac(true); }, 'ikinci'),
        dugme('Bağlantıyı kopyala', (e) => { const d = e.target, b = location.origin + location.pathname; navigator.clipboard.writeText(b).then(() => { d.textContent = 'Kopyalandı ✓'; }, () => { d.textContent = b; }); }, 'ikinci'),
        dugme('Ayarlar', () => ayarlarAc(), 'ikinci'),
        dugme('Saat', () => { perde.hidden = true; saat()?.ac(); }, 'ikinci'),
        dugme('Tekneden in', () => { in_(); }, 'ikinci')));
  }
  const ciz = () => (ben ? teknede() : giris());
  let cizT = 0, tek = false; // tek: teknesiz de oynuyor, giriş penceresi kapanabilir
  function degisti() { if (!perde.hidden && ben && !girisi.formda) { clearTimeout(cizT); cizT = setTimeout(() => { if (ben && !perde.hidden && !girisi.formda && !['range', 'select-one'].includes(document.activeElement?.type) && !document.activeElement?.closest?.('.durumlar')) teknede(); else canliYaz(); }, 60); } else canliYaz(); }

  const odaDugme = el('button', { className: 'odaDugme', textContent: 'Oda', onclick: () => { document.exitPointerLock?.(); perde.hidden = false; ciz(); odaDugme.blur(); } });
  document.getElementById('ust').prepend(odaDugme);
  // arkadaşın sesli sözü durduğu yerden gelir; kişi sesi ayarı burada da geçer
  const sozGeldi = (k, id) => { if (ben?.dr === 'mes' || UZAK.includes(ben?.dr)) return; const d = durumlar.get(k.id) ?? { x: YERLER[k.yer]?.[0] ?? 0, z: YERLER[k.yer]?.[1] ?? 0 }; let son = d; sozCal(id, gecerliKod(k.gr), () => { son = durumlar.get(k.id) ?? son; return { x: son.x, z: son.z, yaw: son.yaw, y: son.sn ? 1.25 : 1.62, kam: kamarada(son.x, son.z) }; }, ayar.kisiSes?.[k.id] ?? 1, (a) => { a ? sozAgzi.set(k.id, a) : sozAgzi.delete(k.id); }); };
  const sozAgzi = new Map(); // hazır söz söyleyenlerin ağzı
  const sohbet = sohbetKur({
    sozSoyle: (id) => sozSoyle?.(id),
    kimlik, konus, sesKim, renk, bildir, kisiler: hepsi, benim: () => ben, durumu: (id) => durumlar.get(id),
    odayaYolla: (v) => yolla('o', v), kisiyeYolla: (k, v) => yolla('m/' + k.id, v, [k]),
    durumDegis(dr, dz = '') { if (dr !== undefined) { durumum = durumTemiz(dr); durumYazi = durumum === 'oz' ? metin(dz, DURUM_BOY) : ''; durumHal = durumAl().h; try { sessionStorage.setItem('balik-durum', durumum); sessionStorage.setItem('balik-durum-yazi', durumYazi); } catch { /* gizli pencere */ } } if (ben) { ben.dr = durumum; ben.dz = durumYazi; ben.pk = sohbet.anahtar; duyur(); } },
  });
  odaDugme.after(sohbet.dugme);
  addEventListener('keydown', (e) => { if (e.code === 'KeyO' && !e.repeat && !e.target.closest?.('input')) { if (perde.hidden) odaDugme.click(); else if (ben) perde.hidden = true; } });

  // ---------- ağ ----------
  const yolla = (konu, v, uyelerListe = digerleri()) => { if (ben) ag.gonder(konu, { id: kimlik, n: oturum, s: ++sira, ...v }, uyelerListe.map((k) => k.h)); };
  const duyur = () => { if (ben) { Object.assign(ben, { h: ag.bagliHatlar, an: Date.now(), gizli: document.hidden, s: SURUM.no }); const { id, ...v } = ben; ag.kayit('u/' + kimlik, { v: 1, ...v }); } };

  function agDurum(no, acik) {
    if (acik) {
      okundu ||= Date.now();
      const simdi = Date.now();
      for (const u of uyeler.values()) if (koptu || u.son[no]) u.son[no] = simdi; // kopukken geçen süre kimseye yazılmaz
      if (koptu) {
        // uzun kopukluktan dönen yeni binmiş sayılır: tekne arkadaşların olduğu yerde sürer, kaçırdığı olaylar yeniden gelir
        if (ben && Date.now() - koptuAn > 8000 && digerleri().length) { oturum = rastgele(); sira = 0; Object.assign(ben, { n: oturum, g: Date.now(), dm: 0 }); }
        if (ben) bildir('Odaya yeniden bağlandın.', 2.5);
        internet?.(true);
      }
      koptu = false;
      // önce sunucudaki kayıtlar okunsun, sonra benimki yazılsın
      setTimeout(() => { duyur(); }, 150);
      setTimeout(() => { if (ben && ayarNo && (ayarGorulen[no] ?? 0) < ayarNo) ayarYolla(no); if (ben) saat()?.baglandi(no); }, 2500);
    } else if (!ag.bagliHatlar && okundu && !koptu) { koptu = true; koptuAn = Date.now(); if (ben) bildir('İnternet koptu. Oyuna devam et: tuttukların cihazda saklanır, bağlantı gelince eşitlenir.', 5); internet?.(false); }
    else if (ben) duyur();
    degisti();
  }

  function geldi(konu, v, no, kalici) {
    if (konu.startsWith('u/')) return kayitGeldi(konu.slice(2), v, no, kalici);
    if (konu === 'ayar') return ayarGeldi(v, no);
    if (konu === 'saat') return saat()?.kayitGeldi(v, no);
    if (!ben || !v || v.id === kimlik) return;
    const u = uyeler.get(v.id);
    if (!u || u.kayit.n !== v.n) return;
    u.son[no] = Date.now(); u.sil = 0;
    if (konu === 'd') return durumAlindi(v);
    const anahtar = v.id + v.n + v.s;
    if (gorulen.has(anahtar)) return;
    gorulen.add(anahtar); if (gorulen.size > 400) gorulen.delete(gorulen.values().next().value);
    if (konu === 'm/' + kimlik) { if (v.olanlar) olanT = 1; if (v.olanlar) for (const [kim, y] of v.olanlar.slice(0, 20)) olayGeldi(kim === 'k' ? v.id : kim, y); else if (v.veri?.muz && v.hn === oturum) muzikGeldi?.(v.id, v.veri.muz); else if (v.veri && v.hn === oturum) konus.sinyal(sesKim(u.kayit), v.veri); else if (v.oz) sohbet.ozelGeldi(u.kayit, v.oz); }
    else if (konu === 'o' && v.sa) saat()?.geldi(u.kayit, v.sa);
    else if (konu === 'o' && typeof v.yz === 'string') { if (sohbet.odadan(u.kayit, v.yz, typeof v.hs === 'string') && typeof v.hs === 'string') sozGeldi(u.kayit, v.hs); }
    else if (konu === 'o' && v.y) { if (v.y.ne === 'cik') cikar(v.id); else olayGeldi(v.id, v.y, u.kayit.ad); }
  }

  const yenileSure = (u) => (u.kayit.yenile === 2 ? SESSIZ_F5 : 30000);
  function kayitGeldi(id, v, no, kalici) {
    if (id === kimlik) {
      if (!ben) return;
      if (!v) return void setTimeout(duyur, 100); // eski sekmemin vedası benim kaydımı sildi: yeniden yaz
      if (v.n !== oturum && !v.yenile && v.g > ben.g) { in_(true); uyari = 'Bu cihazda oyunu başka bir sekmede açtın; oda orada sürüyor.'; giris(); document.exitPointerLock?.(); perde.hidden = false; }
      return;
    }
    let u = uyeler.get(id);
    // kaydı silinen: isteyerek inen 'cik' der ve hemen çıkar; burada yalnız bağlantısı kopan ya da sayfasını yenileyen kalır, dönmesi beklenir
    if (!v) { if (u) { u.son[no] = 0; if (!u.son.some((s) => Date.now() - s < 6000)) u.kayit.yenile ||= 2; u.sil = Date.now() + yenileSure(u); } return; }
    const k = temizKayit(id, v), simdi = Date.now();
    // sunucuda kalmış eski kayıt: canlı haber gelene kadar sayılmaz, çok eskiyse silinir
    if (kalici && simdi - k.an > 90000 && !u) { if (simdi - k.an > 36e5) ag.kayit('u/' + id, null, no); return; }
    if (u && (u.kayit.n === k.n ? k.an < u.kayit.an : k.g < u.kayit.g)) return;
    const yeni = !u, eskiYer = u?.kayit.yer;
    if (yeni) uyeler.set(id, u = { kayit: k, son: [0, 0], sil: 0 });
    const sayfaYenilendi = u.kayit.n !== k.n;
    if (sayfaYenilendi) siralar.delete(id);
    u.kayit = k; u.son[no] = simdi; u.sil = 0;
    if (k.s > SURUM.no) yeniSurum?.();
    if (yeni || sayfaYenilendi) {
      if (ben) {
        if (yeni && !kalici && k.g > ben.g) bildir(`${k.ad} tekneye bindi`, 3);
        if (yonetir()) setTimeout(() => { if (ben && uyeler.has(id)) yolla('m/' + id, { olanlar: olanlar() }, [k]); }, 700);
        sonDurum = 0;
      }
    }
    if (eskiYer != null && eskiYer !== k.yer) govdeSil(id);
    yerDenetle(); degisti();
  }
  function cikar(id, sessiz) {
    const u = uyeler.get(id); if (!u) return;
    uyeler.delete(id); durumlar.delete(id); siralar.delete(id);
    if (ben && !sessiz) bildir(`${u.kayit.ad} tekneden indi`, 3);
    degisti();
  }
  // iki kişi aynı anda aynı sandalyeye binerse sonra gelen kayar
  const bosYer = () => YERLER.findIndex((_, i) => !digerleri().some((k) => k.yer === i));
  function yerDenetle() {
    if (!ben) return;
    if (hepsi().findIndex((k) => k.id === kimlik) >= YERLER.length) { in_(); uyari = 'Tekne dolu (10 kişi). Biri inince yeniden dene.'; return giris(); }
    if (digerleri().some((k) => k.yer === ben.yer && once(k, ben) < 0)) { const y = bosYer(); if (y >= 0) { ben.yer = gorunum.yer = y; otur(YERLER[y]); duyur(); } }
    // aynı anda iki kişi dümene geçtiyse ilk geçen kalır
    if (ben.dm && dumenci().id !== kimlik) { ben.dm = 0; duyur(); }
  }

  // ---------- oda ayarı: mera, akıntı, rüzgâr, zorluk; en son değişiklik geçerli ----------
  const ayarGorulen = {};
  let odaAyari = null, sonAyar = '';
  const ayarYolla = (no) => ag.kayit('ayar', { ...ayarlar(), no: ayarNo, kim: ben?.ad ?? '' }, no);
  function yay() {
    if (!ben) return;
    const a = JSON.stringify(ayarlar());
    if (a === sonAyar) return;
    const meraDegisti = odaAyari && odaAyari.mera !== ayarlar().mera;
    sonAyar = a; ayarNo++; odaAyari = { ...ayarlar(), no: ayarNo }; ayarYolla(); degisti();
    if (meraDegisti) yolla('o', { y: olanlar()[0][1] }); // balıkların durduğu yerler herkeste aynı olsun
  }
  function ayarGeldi(v, no) {
    if (!v || !Number.isFinite(v.no)) return;
    ayarGorulen[no] = Math.max(ayarGorulen[no] ?? 0, v.no);
    if (v.no < ayarNo || (v.no === ayarNo && (odaAyari ? JSON.stringify([v.mera, v.akinti, v.ruzgar, v.zorluk, v.gok ?? 0]) <= JSON.stringify([odaAyari.mera, odaAyari.akinti, odaAyari.ruzgar, odaAyari.zorluk, odaAyari.gok ?? 0]) : false))) return;
    const degisen = ben && odaAyari && Object.keys(AYAR_AD).find((k) => v[k] !== undefined && v[k] !== odaAyari[k]);
    odaAyari = v; ayarNo = v.no;
    if (!ben) return;
    odaAyariUygula();
    if (degisen) { const ad = secenekler()[degisen].find(([d]) => d === v[degisen])?.[1]; bildir(`${metin(v.kim) || 'Biri'} değiştirdi: ${AYAR_AD[degisen]} ${ad ?? ''}`, 3); }
    degisti();
  }
  const odaAyariUygula = () => { uygula({ ...ayarlar(), ...Object.fromEntries(Object.keys(AYAR_AD).filter((k) => odaAyari[k] !== undefined).map((k) => [k, k === 'ruzgar' && odaAyari.gok === undefined && odaAyari[k] === 1 ? 4 : odaAyari[k]])) }); /* 300 ve öncesinin varsayılanı 1'di */ sonAyar = JSON.stringify(ayarlar()); };

  // teknede kiloya göre kaçıncıyım (yalnızken null)
  function siram(kg) { if (!ben || !digerleri().length) return null; return { no: 1 + digerleri().filter((k) => (durumlar.get(k.id)?.kg ?? 0) > kg + 0.005).length, kisi: hepsi().length }; }

  // ---------- binmek, inmek ----------
  let binT = 0, binBas = 0, tekneT = 0, olanT = 0; // teknenin yeri ve olanlar bu binişte geldi mi
  for (const a of ['online', 'offline']) addEventListener(a, () => { if (!perde.hidden && !ben) canliYaz(); });
  function bin({ sessiz, konumKoru } = {}) {
    if (ben) return;
    const cevrimdisi = navigator.onLine === false;
    clearTimeout(binT);
    // internet yokken beklenmez: oyun tek başına açılır, bağlantı gelince (balıkla uğraşmıyorken) kendiliğinden tekneye binilir
    if (cevrimdisi && !perde.hidden && girisi.gecer()) { sessiz = konumKoru = tek = true; perde.hidden = true; }
    if (!hazir() || (sessiz && perde.hidden && mesgul())) {
      const ilk = !bekleyen; if (ilk) { binBas = Date.now(); uyari = ''; }
      bekleyen = true;
      // kutular yalnız ilk seferde yeniden çizilir: yoksa düğmeler basılamadan değişir
      if (Date.now() - binBas > (cevrimdisi ? 900 : 12000) && !uyari) { uyari = cevrimdisi ? 'İnternet yok. Tek başına oynayabilirsin: tuttukların cihazda saklanır, internet gelince eşitlenir.' : 'Tekneye bağlanılamadı, denemeye devam ediyorum. Bu ağ engelliyor olabilir: telefonunun internetiyle dene ya da tek başına oyna.'; if (perde.hidden) bildir(cevrimdisi ? 'İnternet yok: tek başına açıldı. Tuttukların saklanır, bağlantı gelince kendiliğinden tekneye binersin.' : 'Tekneye bağlanılamadı, denemeye devam ediyorum.', 6); else giris(); }
      if (ilk && !perde.hidden) giris();
      binT = setTimeout(() => { if (bekleyen) bin({ sessiz, konumKoru }); }, 300); return;
    }
    bekleyen = false; uyari = '';
    if (!girisi.gecer()) { perde.hidden = false; document.exitPointerLock?.(); return giris(); } // hesap yok, durdurulmuş ya da artık kullanıcı adı isteniyor
    if (digerleri().length >= YERLER.length) { uyari = 'Tekne dolu (10 kişi). Biri inince yeniden dene.'; perde.hidden = false; return giris(); }
    tekneT = olanT = 0; bindi?.(sessiz);
    const yer = bosYer();
    ben = { id: kimlik, ad: adim(), yer, g: Date.now(), n: oturum, dm: dumende?.() && !dumenci() ? Date.now() : 0, bk: 1, dr: durumum, dz: durumYazi, pk: sohbet.anahtar, gr: gorunum.kod }; gorunum.yer = yer;
    if (odaAyari) odaAyariUygula(); else yay();
    if (!konumKoru) otur(YERLER[yer]);
    ag.abone(['u/+', 'ayar', 'saat', 'o', 'd', 'm/' + kimlik]);
    duyur(); setTimeout(duyur, 1500);
    perde.hidden = true; liste.hidden = false; sonDurum = 0;
    if (!sessiz) bildir(digerleri().length ? `Tekneye bindin. Teknede ${hepsi().length} kişi var, rastgele!` : 'Tekneye bindin. Arkadaşların gelince burada görünür, rastgele!', 3);
    canliYaz();
  }
  // devir: kayıt başka sekmeye geçti, silinmez
  function in_(devir) {
    if (!ben) return;
    tek = false;
    if (!devir) { yolla('o', { y: { ne: 'cik' } }); ag.kayit('u/' + kimlik, null); }
    ben = null; durumlar.clear(); siralar.clear(); ag.abone(['u/+', 'ayar', 'saat']); liste.hidden = true; giris();
  }
  // yönetici kişiyi başka odaya aldıysa: balıkla uğraşmıyorken eski tekneden iner, yenisine olduğu yerde biner
  let odaT = 0;
  function odayaBak() {
    clearTimeout(odaT); const yeni = odaDuzelt(kayit.oda);
    if (yeni === odam || yenileniyor) return;
    if (ben && mesgul()) { odaT = setTimeout(odayaBak, 1500); return; }
    const binikti = !!ben || bekleyen, acikti = !perde.hidden; clearTimeout(binT); bekleyen = false;
    if (ben) in_();
    for (const id of [...uyeler.keys()]) cikar(id, true);
    odam = yeni; okundu = 0; koptu = false; uyari = ''; oturum = rastgele(); sira = 0; gorulen.clear();
    odaAyari = null; sonAyar = ''; ayarNo = 0; for (const k of Object.keys(ayarGorulen)) delete ayarGorulen[k];
    saat()?.odaDegisti(); sohbet.temizle(); ag.tasin(kokYolu(yeni));
    if (binikti) { bildir(`Odan değişti: ${odaAdi(yeni)} odasına geçiyorsun.`, 5); bin({ sessiz: true, konumKoru: true }); }
    if (acikti) giris(); else canliYaz();
  }
  kayit.dinle(odayaBak); setTimeout(odayaBak, 0);
  // sayfa kapanırken yenileme mi, gerçekten çıkış mı bilinmez: kayıt "yenileniyor" bırakılır, 15 sn'de dönmezse inmiş sayılır
  addEventListener('pagehide', () => { if (yenileniyor) return; if (ben) { ben.yenile = 2; duyur(); } yenileniyor = true; ag.kapat(); });
  addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
  addEventListener('visibilitychange', () => { duyur(); if (!document.hidden) { const t = Date.now(); for (const u of uyeler.values()) u.son = u.son.map((s) => (s ? t : 0)); } }); // uykudan dönünce hemen kimse düşmesin
  // güncelleme için yenilemede kimse "indi" görmez: kayıt işaretli bırakılır, dönünce sürer
  let yenileniyor = false;
  function yenilemeyeHazirlan() { if (!ben) return; ben.yenile = true; duyur(); yenileniyor = true; ag.kapat(); }

  setInterval(duyur, 8000);
  setInterval(() => {
    const t = Date.now();
    if (ag.bagliHatlar) for (const [id, u] of uyeler) {
      const sure = u.kayit.yenile ? yenileSure(u) : u.kayit.gizli ? SESSIZ_GIZLI : SESSIZ;
      if ((u.sil && t > u.sil && !u.son.some((s) => t - s < sure)) || !u.son.some((s) => t - s < sure) && !u.sil) { if (u.kayit.yenile && yonetir()) ag.kayit('u/' + id, null); cikar(id); } // dönmeyenin kaydı silinir, hayalet kalmaz
    }
    if (!perde.hidden && !ben) canliYaz();
  }, 1000);

  // ---------- durum paylaşımı ----------
  function durumAlindi(v) {
    if (!(v.s > (siralar.get(v.id) ?? 0))) return; // iki yoldan gelen aynı ya da geç kalan haber
    siralar.set(v.id, v.s);
    if (v.d) durumlar.set(v.id, temizDurum(v.d));
    const t = v.t;
    if (Array.isArray(t) && ben && yoneten()?.id === v.id && (t[5] ?? ayarNo) === ayarNo) tekneT = 1, tekneUygula(sayi(t[0], -900, 900), sayi(t[1], -900, 900), sayi(t[2], -7, 7), sayi(t[3], -10, 10), !!t[4], !!t[6]);
  }
  const sapYer = new THREE.Vector3(); let listeOz = '', sonDurum = 0, sonSunucu = 0, sonYazi = '', sonTekne = [0, 0, 0];
  const kisalt = (x) => Math.round(x * 100) / 100;
  setInterval(() => {
    if (!ben || !digerleri().length) return;
    const t = Date.now(), d = { ...durumAl(), mik: konus.mik.acik ? 1 : 0 };
    for (const k of ['x', 'z', 'yaw', 'kg']) d[k] = kisalt(d[k]);
    d.uc = d.uc.map(kisalt); d.yem = d.yem.map(kisalt);
    const v = { d };
    if (yonetir()) v.t = [...tekneAl().map((x) => (typeof x === 'number' ? Math.round(x * 1000) / 1000 : x)), ayarNo, bagli() ? 1 : 0];
    const yazi = JSON.stringify([d.x, d.z, d.yaw, d.uc.map((x) => Math.round(x * 20)), d.yem.map((x) => Math.round(x * 10)), d.suda, d.elde, d.mk, d.mik, d.h, d.ge, d.mr, d.kr, d.sm, d.bo, d.b, d.kp, d.kh, d.ky, d.cz, d.sn, d.kv, d.ye.map((x) => Math.round(x * 10)), v.t?.[4]]);
    const oynadi = v.t && Math.abs(v.t[0] - sonTekne[0]) + Math.abs(v.t[1] - sonTekne[1]) + Math.abs(v.t[2] - sonTekne[2]) > 0.004;
    const kalabalik = uyeler.size > 5 ? 140 : 95;
    if (t - sonDurum < (yazi !== sonYazi || (oynadi && ben.dm) ? kalabalik : oynadi ? 200 : 1500)) return;
    sonDurum = t; sonYazi = yazi; if (v.t) sonTekne = v.t;
    // cihazdan cihaza yol açıksa sunucuyu yorma; yine de arada bir oradan da gitsin
    const p = { s: ++sira, ...v }, ulasan = konus.yolla(p);
    if (digerleri().every((k) => ulasan.has(sesKim(k))) && t - sonSunucu < 3000) return;
    sonSunucu = t; ag.gonder('d', { id: kimlik, n: oturum, ...p }, digerleri().map((k) => k.h));
  }, 50);
  setInterval(() => {
    if (!ben) return;
    const benim = durumAl(), dum = dumenci();
    if (UZAK.includes(durumum) && benim.h !== durumHal) { if (benim.h && benim.h !== 6) { sohbet.durumDegis(''); bildir('Olta attın, durumun Müsait oldu.', 2.5); } else durumHal = benim.h; }
    // yalnız görünen bir şey değişince yeniden kurulur
    const oz = JSON.stringify([!!koptu && bekleyenBalik(), dum?.id, hepsi().map((k) => { const d = k.id === kimlik ? { ...benim, mik: konus.mik.acik ? 1 : 0 } : durumlar.get(k.id), s = k.id === kimlik ? null : sesKim(k); return [k.id, k.ad, k.dr, k.dz, !!k.yenile, !!k.gizli, !!(s && konus.ulasmiyor(s)), !!konus.konusuyor(s), d ? [d.elde, !!d.mik, eldeki(d)] : 0]; })]);
    if (oz === listeOz) return; listeOz = oz;
    liste.replaceChildren(el('div', { className: 'odBas', innerHTML: `${cizim('tekne')}<b>Osman Kaptan</b><span>${cizim('kisi')}${hepsi().length}</span>${koptu ? `<em>internet yok${bekleyenBalik() ? ` · ${bekleyenBalik()} balık cihazda` : ''}</em>` : ''}` }), ...hepsi().map((k) => {
      const d = k.id === kimlik ? { ...benim, mik: konus.mik.acik ? 1 : 0 } : durumlar.get(k.id), s = k.id === kimlik ? null : sesKim(k);
      const not = k.yenile ? 'yenileniyor' : k.gizli ? 'başka pencerede' : s && konus.ulasmiyor(s) ? 'sesi ulaşmıyor' : '', alt = [k.dr ? durumAdi(k.dr, k.dz) : '', d?.elde, not].filter(Boolean).join(' · ');
      const yuz = el('span', { className: 'yuz', textContent: [...k.ad.trim()][0]?.toLocaleUpperCase('tr') ?? '?', style: `background:hsl(${[...k.ad].reduce((t, h) => (t * 31 + h.codePointAt(0)) % 360, 7)} 45% 38%);border-color:${durumRengi(k.dr)}` });
      return el('div', { className: 'od' + (konus.konusuyor(s) ? ' konusan' : '') }, yuz, el('span', { className: 'ad' }, el('b', { textContent: k.ad }), ...(alt ? [el('small', { textContent: alt })] : [])), ...(k.dr ? [el('span', { className: 'dsim', title: durumAdi(k.dr, k.dz), textContent: durumSimge(k.dr) })] : []),
        el('span', { className: 'im', innerHTML: (k.id === dum?.id ? cizim('dumen') : '') + (d && !d.mik ? `<i class="kapali">${cizim('mik')}</i>` : '') }), el('span', { className: 'av', innerHTML: `${cizim('balik')}${eldeki(d)}` }));
    }));
  }, 500);

  // ---------- diğer oyuncular ----------
  const malzeme = (color) => new THREE.MeshLambertMaterial({ color });
  const RENKLER = [0xd9573b, 0x2f7fbf, 0x3d9a55, 0xd8a32a, 0x8a55b5, 0x2a9d9d, 0xc2477f, 0x6b7a2a, 0x4a5bd0, 0x8a5a3a];
  function adEtiketi(ad, dr) {
    const c = el('canvas', { width: 256, height: 64 }), k = c.getContext('2d'); if (dr) ad = `${durumSimge(dr)} ${ad}`;
    k.font = "bold 34px system-ui,'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji'"; k.textAlign = 'center'; k.lineWidth = 5; k.strokeStyle = '#08202e'; k.strokeText(ad, 128, 42); k.fillStyle = '#fff'; k.fillText(ad, 128, 42);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
    s.scale.set(0.95, 0.24, 1); return s;
  }
  function govdeKur(o) {
    const g = new THREE.Group(), renk = malzeme(RENKLER[o.yer % RENKLER.length]);
    const kisi = new THREE.Group(), don = new THREE.Group();
    const uzuv = (x, y, boy, mat) => { const k = new THREE.Group(), m = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, boy, 3, 6), mat); m.position.y = -boy / 2 - 0.03; k.position.set(x, y, 0); k.add(m); don.add(k); return k; };
    const pantolon = malzeme(0x26333f);
    const bacaklar = [uzuv(-0.09, 0.66, 0.38, pantolon), uzuv(0.09, 0.66, 0.38, pantolon)];
    const kollar = [uzuv(-0.23, 1.14, 0.34, renk), uzuv(0.23, 1.14, 0.34, renk)];
    kollar.forEach((k) => (k.rotation.x = 0.9)); // eller kamışta
    const beden = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.36, 3, 8), renk); beden.position.y = 0.92;
    const bas = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), malzeme(0xd9a878)); bas.position.y = 1.4;
    const yazi = adEtiketi(o.ad, o.dr); yazi.position.y = 2.2; g.userData.durumYaz = (dr) => { const y = adEtiketi(o.ad, dr); yazi.material.map.dispose(); yazi.material.map = y.material.map; y.material.dispose(); };
    don.add(beden, bas);
    kisi.add(don, yazi);
    // model yüklenince eklemli insan gelir, basit gövde kalkar
    const m = { insan: null };
    m.giy = () => { const ys = m.ys = yagmurda; insanYap(havaTipi(gorunumTipi(o.gr || ilkKod(o.yer)), ys, o.yer)).then((i) => { if (!i) return; if (m.yok || m.ys !== ys) { i.birak(); return; } m.insan?.birak(); m.insan = i; don.clear(); i.g.position.y = 0.2; don.add(i.g); if (m.canta) don.add(m.canta.g); }); };
    m.giy();
    g.add(kisi); (tekne ?? sahne).add(g);
    return Object.assign(m, { g, kisi, don, bacaklar, takim: uzakTakim(g, sahne), av: avHali(), adim: 0, yuru: 0, cevir: 0, hal: 0 });
  }
  // sandalyesi elinde ya da altında olan kişi (adı); iki kişi aynısını aldıysa tekneye önce binen kalır
  const sandalyede = (no) => { for (const [id, d] of durumlar) if (d.sn?.[0] === no && uyeler.has(id)) return uyeler.get(id).kayit.ad; return null; };
  let yagmurda = false, giyAn = 0;
  const elYer = new THREE.Vector3(), solYer = new THREE.Vector3();

  // karşıdakinin makinesi ve oltası bulunduğu yerden duyulur
  function sesler(m, d, b, dt, yuruyor) {
    m.ses ??= makineSesi(true);
    const yon = (x, z) => { const dx = x - b.x, dz = z - b.z, u = Math.hypot(dx, dz), q = Math.max(1, u); return [u, (dx * Math.cos(b.yaw) - dz * Math.sin(b.yaw)) / q, Math.max(0, (dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) / q)]; };
    const [u, pan, arka] = yon(d.x - Math.sin(d.yaw) * 0.35, d.z - Math.cos(d.yaw) * 0.35), perde = kamarada(d.x, d.z) !== kamarada(b.x, b.z) || (d.ka === -1) !== (b.ka === -1);
    m.dalga = (m.dalga ?? 1) + ((m.dalgaH ?? 1) - (m.dalga ?? 1)) * Math.min(1, dt * 5); if ((m.dalgaT = (m.dalgaT ?? 0) - dt) < 0) { m.dalgaT = 0.25 + Math.random() * 0.5; m.dalgaH = 0.6 + Math.random() * 0.9; } // el ve balık hiç aynı hızda gitmez
    m.ses.ver({ dis: bicim(d.mn).dis, ton: bicim(d.mn).ton, sar: d.mk === 1 ? 0.9 * m.dalga : 0, kos: d.mk === 2 ? (0.4 + d.ge) * m.dalga : 0, guc: d.ge, m: u, pan, arka, perde });
    const olay = (t, x, z) => { const [a, p] = yon(x, z); uzakOlay(t, a, p); };
    if (m.sesH !== undefined) {
      if (m.sesH === HAL.hazir && d.h === HAL.bekle) olay('savur', d.x, d.z);
      if (!m.sesSu && d.suda) olay('su', d.yem[0], d.yem[2]);
      if (m.sesH !== HAL.guverte && d.h === HAL.guverte) olay('guverte', d.x, d.z);
    }
    m.sesH = d.h; m.sesSu = d.suda;
    if ((d.h === HAL.cekim || d.h === HAL.kaldir) && d.suda && (m.cirp = (m.cirp ?? 2) - dt) < 0) { m.cirp = 1.6 + Math.random() * 3.5; const y = d.ye ?? d.yem; if (y[1] > -0.3) olay('balik', y[0], y[2]); }
    if (yuruyor && (m.adimT = (m.adimT ?? 0) - dt) < 0) { m.adimT = 0.5; olay('adim', d.x, d.z); }
  }
  const govdeSil = (id) => { const m = govdeler.get(id); if (m) { m.yok = true; m.ses?.sil(); m.insan?.birak(); m.g.removeFromParent(); m.takim.sil(); govdeler.delete(id); } };
  let kareNo = 0;
  function kare(dt, seyrek = 1) {
    for (const id of govdeler.keys()) if (!durumlar.has(id) || !uyeler.has(id) || !ben) govdeSil(id);
    if (!ben) return konus.kare(dt, null);
    const b = durumAl();
    konus.kare(dt, { id: sesKim(ben), x: b.x, z: b.z, yaw: b.yaw, kamarada: b.ka === -1 ? 2 : kamarada(b.x, b.z) },
      digerleri().map((k) => { const d = durumlar.get(k.id) ?? { x: YERLER[k.yer][0], z: YERLER[k.yer][1], mk: 0 }; return { id: sesKim(k), x: d.x, z: d.z, yaw: d.yaw, y: d.sn ? 1.25 : 1.62, mk: d.mk, kamarada: d.ka === -1 ? 2 : kamarada(d.x, d.z), duzey: ayar.kisiSes?.[k.id] ?? 1 }; }));
    kareNo++; oyuncular.length = 0;
    const benimki = b.sn?.[0];
    // balıkla uğraşan biri varsa boştakiler ona bakar; ben uğraşıyorsam bana
    const isli = (d) => [HAL.cekim, HAL.kaldir, HAL.guverte, HAL.tuttun].includes(d.h); let odak = isli(b) ? [null, b] : null;
    if (!odak) for (const e of durumlar) if (isli(e[1]) && uyeler.has(e[0])) { odak = e; break; }
    const aralik = Math.max(seyrek, durumlar.size > 4 ? 2 : 1); let sirada = 0; // kalabalıkta herkesin eklemi her karede hesaplanmaz
    const kepceci = new Set(b.kp && b.ky ? [b.ky] : []); for (const d of durumlar.values()) if (d.kp && d.ky) kepceci.add(d.ky);
    for (const [id, d] of durumlar) {
      const o = uyeler.get(id)?.kayit;
      if (!o) continue;
      let m = govdeler.get(id);
      if (m && (m.ad !== o.ad || m.gr !== o.gr)) { govdeSil(id); m = null; }
      if (!m) { m = govdeKur(o); m.dr = o.dr; m.ad = o.ad; m.gr = o.gr; govdeler.set(id, m); m.kisi.position.set(d.x, 0, d.z); }
      if (m.dr !== o.dr) { m.dr = o.dr; m.g.userData.durumYaz(o.dr); }
      const k = Math.min(1, dt * 10), sn = d.sn;
      if (sn && sn[0] === benimki && once(o, ben) < 0) sandalyeAlindi?.(benimki);
      if (sn && sn[0] !== benimki) { const s = sandalyeler[sn[0]]; s.x += (sn[1] - s.x) * k; s.z += (sn[2] - s.z) * k; s.y += Math.atan2(Math.sin(sn[3] - s.y), Math.cos(sn[3] - s.y)) * k; }
      const oturan = sn?.[4] === 1; if (!oturan && d.ka === (b.ka ?? 0)) oyuncular.push([d.x, d.z, 0.38]);
      // oturan, sandalyenin yönüne bakar; kalçası sırtlığa yakın durur
      const by = oturan ? sn[3] : d.yaw, dy = oturan ? Math.atan2(Math.sin(d.yaw - by), Math.cos(d.yaw - by)) : 0;
      const fx = (d.x - m.kisi.position.x) * k, fz = (d.z - m.kisi.position.z) * k;
      m.kisi.position.x += fx; m.kisi.position.z += fz;
      m.kisi.position.y = karaYuksek(m.kisi.position.x, m.kisi.position.z, d.ka); const kiyida = karada(m.kisi.position.x, m.kisi.position.z);
      const hiz = dt ? Math.hypot(fx, fz) / dt : 0; m.avDt = (m.avDt ?? 0) + dt;
      sesler(m, d, b, dt, hiz > 0.15);
      const bsm = oturan || kiyida ? null : basamaklar(m.kisi.position.x, m.kisi.position.z, d.ka); m.adim += hiz > 0.15 ? (Math.PI * 2 * hiz * dt) / (bsm ? 0.63 : cevrimBoyu(hiz)) : 0; m.hiz = (m.hiz ?? 0) + (hiz - (m.hiz ?? 0)) * Math.min(1, dt * 6); m.cevir += d.mk === 1 ? dt * 11 : 0;
      m.don.rotation.y += Math.atan2(Math.sin(by - m.don.rotation.y), Math.cos(by - m.don.rotation.y)) * k;
      m.yuru += ((hiz > 0.15 ? 1 : 0) - m.yuru) * Math.min(1, dt * 8);
      if ((kareNo + sirada++) % aralik && m.elY) elYer.copy(m.elY);
      else {
        elYer.set(m.kisi.position.x - Math.sin(d.yaw) * 0.25, 1.05, m.kisi.position.z - Math.cos(d.yaw) * 0.25);
        if (m.insan && m.ys !== yagmurda && performance.now() - giyAn > 2000) { giyAn = performance.now(); m.giy(); } // yağmurda sırayla yağmurluk giyerler
        if (m.insan) {
          { const h = kiyida || d.bo ? 1 : 0; m.boV = m.boV == null || oturan ? h : Math.max(0, Math.min(1, m.boV + Math.sign(h - m.boV) * m.avDt / 0.6)); } // 0: olta elde, 1: çantada
          const gecis = m.boV > 0 && m.boV < 1 && !kiyida;
          const durus = kiyida || d.bo || gecis ? 'ayakta' : d.h === HAL.dumen ? 'dumen' : d.h === HAL.tuttun ? 'goster' : kepceci.has(id) || d.kp && !d.ky ? 'kepce' : d.h === HAL.cekim || d.h === HAL.kaldir ? 'cek' : 'olta';
          const av = m.av(d, m.kisi.position.x, m.kisi.position.z, d.yaw, m.avDt), ek = { av }; m.avDt = 0;
          { const c = Math.cos(m.don.rotation.y), s = Math.sin(m.don.rotation.y), yer = (x, z, y, h) => h.set(x * c - z * s, y, x * s + z * c).normalize(); // dünyadan kişinin uzayına
            if (hiz > 0.15) { const v = yer(fx, fz, 0, m.yonV ??= new THREE.Vector3()); ek.yur = { hiz: Math.min(2, m.hiz), x: v.x, z: v.z }; } else ek.yur = m.yurS; m.yurS = ek.yur;
            if (bsm) { const o = m.insan.g.scale.y, px = m.kisi.position.x, pz = m.kisi.position.z; ek.basamak = (x, z) => { const [h, k] = bsm(pz + (z * c - x * s) * o); return [h / o, -k * s / o, k * c / o]; }; ek.basamak.y = m.kisi.position.y / o; if (ek.yur) ek.yur = { ...ek.yur, cb: 0.63 }; if (m.yuru > 0.5 && durus !== 'cek') ek.egil = -0.1; }
            if (m.elY && durus !== 'dumen') { ek.kamis = yer(d.uc[0] - m.elY.x, d.uc[2] - m.elY.z, d.uc[1] - m.elY.y, m.kamV ??= new THREE.Vector3()); if (durus === 'cek') { ek.kamis.y += 0.1 * d.ge; ek.kamis.normalize(); } } }
          if (oturan) ek.don = dy * 0.6 + av.yana * 0.6; else if (sn) ek.tasi = true; else if (d.kv?.[3] && durus === 'ayakta') ek.kova = true;
          if (gecis) { // sağ el oltayı omuz üstünden sırttaki çantaya götürür, oradan alır
            const u = m.boV * m.boV * (3 - 2 * m.boV), a = 0.5 + u * 1.75, G = m.gecis ??= { p: new THREE.Vector3(), r: new THREE.Vector3(), f: new THREE.Vector3(0, 0, -1) };
            G.p.set(0.16 + Math.sin(u * Math.PI) * 0.14, 1.1 + u * 0.42 + Math.sin(u * Math.PI) * 0.08, -0.36 + u * 0.4); G.r.set(0, Math.sin(a), -Math.cos(a)); G.f.set(0, Math.cos(a) * 0.6, Math.sin(a) * -0.8); ek.el = { D: G };
          }
          if (d.eg && !oturan) { ek.com = 1; ek.egil = -0.42; }
          let bak = oturan ? dy * 0.6 : null;
          if (isli(d)) bak = durus === 'cek' ? av.yana * 0.7 : bak;
          else if (odak && odak[0] !== id && !m.yuru) { const a = Math.atan2(-(odak[1].x - m.kisi.position.x), -(odak[1].z - m.kisi.position.z)) - by, q = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(q) < 1.9) bak = q; }
          if (m.kisi.position.y < -0.5) { const f = Math.max(0, Math.min(1.5, (m.insan.g.scale.y * 1.76 - 1.73) / 0.11)); if (f > 0) { ek.cok = f * 1.1; ek.egil = -0.24 * f; } } // alt katta tavan alçak: uzun boylu eğilir
          m.insan.poz(performance.now() / 1000, durus, m.yuru, m.adim, bak, 0, d.mk === 1 ? m.cevir : 0, ek); m.insan.agizAc(Math.max(sozAgzi.get(id)?.acik() ?? 0, konus.acik(sesKim(o))));
          m.g.updateWorldMatrix(true, true);
          m.g.worldToLocal(m.insan.p.elD.localToWorld(elYer.copy(AVUC.D))); // avucun içi
          m.solY = m.g.worldToLocal(m.insan.p.elS.localToWorld((m.solY ?? new THREE.Vector3()).copy(AVUC.S)));
        } else m.bacaklar.forEach((x, i) => (x.rotation.x = hiz > 0.15 ? Math.sin(m.adim + i * Math.PI) * 0.6 : 0));
        m.elY = (m.elY ?? new THREE.Vector3()).copy(elYer);
      }
      canta(m, !oturan && d.h !== HAL.dumen, (kiyida || !!d.bo) && !d.ol && !(m.boV < 1), d.kr, o.ad, o.yer); const sapY = !d.kp || !d.ky ? null : d.ky === kimlik ? kepceSap(b.x, b.z, b.yaw, sapYer) : govdeler.get(d.ky)?.solY;
      let td = kiyida || d.bo ? { ...d, h: HAL.dumen } : d;
      if (m.gecis && m.boV > 0 && m.boV < 1 && !kiyida) { const r = m.gecis.r, y = m.don.rotation.y, c = Math.cos(y), s = Math.sin(y), uc = [elYer.x + (r.x * c + r.z * s) * 2.3, elYer.y + r.y * 2.3, elYer.z + (r.z * c - r.x * s) * 2.3]; td = { ...d, h: HAL.hazir, uc, ye: [uc[0], uc[1] - 0.5, uc[2]] }; }
      m.takim.guncelle(td, elYer, sapY ?? m.solY ?? solYer.set(elYer.x, 1.2, elYer.z), m.don.rotation.y, dt, performance.now() / 1000, m.cevir);
    }
  }

  // sırttaki kişisel çanta: otururken çıkar; olta içindeyken ucu görünür
  function canta(m, v, dolu, renk, ad, no) {
    if (m.canta && (m.canta.renk !== renk || m.canta.ad !== ad || m.canta.no !== no)) { m.canta.birak(); m.canta = null; }
    if (!m.canta) { if (!v) return; m.canta = sirtCanta(no, ad, renk); m.don.add(m.canta.g); }
    m.canta.g.visible = v; m.canta.dolu(dolu);
  }
  ag.abone(['u/+', 'ayar', 'saat']);
  ag.baslat();
  giris();
  kutu.querySelector('#girAd')?.focus();

  return {
    kare, yay, bin, in: in_, yenilemeyeHazirlan, konus,
    get uzakta() { return !!ben && UZAK.includes(durumum); },
    indir(neden) { if (!ben) return; in_(); uyari = neden; giris(); document.exitPointerLock?.(); perde.hidden = false; }, // uzun süre dokunmayan iner; isteyince tek düğmeyle biner
    yagmurda(v) { yagmurda = v; },
    yenile() { for (const id of [...govdeler.keys()]) govdeSil(id); }, // grafik seviyesi değişince gövdeler yeni modelle kurulur
    // yem atma, torba, demir, limana dönüş: bir kez gönderilir, herkes kendi suyunda uygular
    olay: (y) => yolla('o', { y }), saatYolla: (sa) => yolla('o', { sa }), saatKayit: (v, no) => ag.kayit('saat', v, no), sandalyede, tus,
    mikrofon: () => konus.mikDegistir(), sohbet, uyelik,
    girisAc() { girisi.unut(); perde.hidden = false; giris(); }, siram,
    formAc(f) { document.exitPointerLock?.(); perde.hidden = false; girisi.ac(f); }, // 'sifre', 'getir', 'giris'
    get girisTamam() { return girisi.gecer(); },
    kapat() { perde.hidden = true; }, get kapanir() { return !!ben || tek; },
    meraYakala() { if (odaAyari) odaAyariUygula(); },
    get acik() { return !!ben; }, get hazir() { return !!hazir(); }, get tekneAlindi() { return !!(tekneT && olanT); },
    get yonetir() { return yonetir(); }, get haberVar() { return durumlar.size > 0; },
    get kisiler() { return hepsi(); },
    muzikYolla(id, muz) { const k = uyeler.get(id)?.kayit; if (ben && k) yolla('m/' + id, { hn: k.n, veri: { muz } }, [k]); }, // USB şarkısının el sıkışması
    get kimlik() { return kimlik; },
    get balikcilar() { return ben && koptu ? hepsi().filter((k) => k.id === kimlik && k.bk) : ben ? hepsi().filter((k) => k.bk && !k.yenile) : []; }, durumu: (id) => durumlar.get(id),
    get ad() { return adim(); },
    get adim() { return ben?.ad ?? ''; },
    // öbür oyuncuların yem kutuları; sahibi başındayken kapağı açık durur
    // kovasını taşıyanın sağ eli, güverte ekseninde
    kovaEli(id) { const m = govdeler.get(id), k = m?.kisi.position; if (!k) return null; const y = m.don.rotation.y; return [k.x + Math.cos(y) * 0.33 - Math.sin(y) * 0.05, k.y + 0.55, k.z - Math.sin(y) * 0.33 - Math.cos(y) * 0.05, y, 0]; },
    cantalar() { return ben ? digerleri().map((k) => { const d = durumlar.get(k.id), y = CANTA_YERI(k.yer); return { id: k.id, ad: k.ad, yer: k.yer, kv: d?.kv ?? null, sirtta: !!d && karada(d.x, d.z), acik: !!d && d.h === 0 && Math.hypot(d.x - y.x, d.z - y.z) < 0.75 }; }) : []; },
    kutular() { return ben ? digerleri().map((k) => { const d = durumlar.get(k.id), y = KUTU_YERI(k.yer); return { id: k.id, ad: k.ad, yer: k.yer, acik: !!d && d.h === 0 && Math.hypot(d.x - y.x, d.z - y.z) < 1.1 }; }) : []; },
    get yerim() { return ben?.yer ?? 0; },
    get surucu() { const d = dumenci(); return d && d.id !== kimlik ? d.ad : ''; },
    dumenAl() { if (!ben) return true; const d = koptu ? null : dumenci(); if (d && d.id !== kimlik) return false; ben.dm = Date.now(); duyur(); return true; },
    dumenBirak() { if (ben?.dm) { ben.dm = 0; duyur(); } },
    get dumendeyim() { return !ben || ben.dm > 0; },
    _: { uyeler, durumlar, ag, siralar },
  };
}
