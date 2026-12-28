// Teknedeki teyp, televizyon ve YouTube: ne çalacağı teknedeki herkes için ortaktır, sesi herkes kendine göre ayarlar.
// Radyo ve televizyon kanalların kendi açık internet yayınından gelir; oyun yalnız oynatır, hiçbir şey kaydetmez.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { yuvKutu } from './yuvkutu.js';
import { cizim } from './simge.js';
import { yayinKis, cizirti, baglam } from './ses.js';
import { muzikAgi } from './muzikag.js';
import { YT_ANAHTAR } from './bulutayar.js';
import { YTLISTE, YTKANAL } from './ytliste.js';
import { hoparlor } from './uzam.js';
import { geceDolgu } from './kisi.js';
import { ytOynat } from './ytoynat.js';
import { simdi } from './saat.js';
const akis = (ad) => `https://rd-${ad}.medya.trt.com.tr/master_128.m3u8`, tvAkis = (ad) => `https://tv-${ad}.medya.trt.com.tr/master_360.m3u8`, tvBoy = (u, s, tel) => { const b = tel || s <= 3 ? 0 : s >= 8 ? 2 : 1; return u.replace('_360.', ['_360.', '_480.', '_720.'][b]).replace('_360p.', ['_360p.', '_480p.', '_720p.'][b]).replace('_360p500000', b ? '_480p1250000' : '_360p500000'); } /* görüntü cihazın gücüne göre */, stw = (ad) => `https://playerservices.streamtheworld.com/api/livestream-redirect/${ad}_SC`;
export const RADYO = {
  turku: ['TRT Türkü', 'türkü', akis('trtturku'), '#b5532f', 91.4], trtfm: ['TRT FM', 'pop', 'https://trt.radyotvonline.net/trtfm', '#c8322c', 95.6], nagme: ['TRT Nağme', 'sanat müziği', akis('trtnagme'), '#7a4fa0', 101.6],
  radyo1: ['TRT Radyo 1', 'haber, sohbet', 'https://trt.radyotvonline.net/trt1', '#2f6da8', 93.3], powerturk: ['PowerTürk', 'Türkçe pop', 'https://live.powerapp.com.tr/powerturk/mpeg/icecast.audio', '#e0457b', 99.8], joyturk: ['Joy Türk', 'slow', stw('JOY_TURK'), '#3d7f8c', 89],
  super: ['Süper FM', 'Türkçe pop', stw('SUPER_FM'), '#e08a1e', 90.8], alem: ['Alem FM', 'Türkçe pop', 'https://turkmedya.radyotvonline.net/alemfmaac', '#5a8f3a', 89.2], arabesk: ['Radyo Arabesk', 'arabesk', 'https://yayin.radyoarabesk.com.tr:8000/stream', '#8c2f4a', 104],
  turkuradyo: ['Türkü Radyo', 'türkü', 'https://yayin.turkhosted.com/4591/stream', '#9a6a2c', 106.2], izmir: ['Radyo İzmir', 'şehirden', 'https://usa4.fastcast4u.com/proxy/radyoizmirfm?mp=/mp3stream128', '#1f8a8a', 102.4], power: ['Power FM', 'yabancı', 'https://live.powerapp.com.tr/powerfmadver/mpeg/icecast.audio', '#4456c0', 100],
  dkuran: ['Kur’an Radyo', 'Kur’an-ı Kerim', 'https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c14192aa92.smil/mt.m3u8', '#1f7a5a', 97.2], dradyo: ['Diyanet Radyo', 'sohbet, ilahi', 'https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c1171d7d2a.smil/mt.m3u8', '#2f8f6c', 98.4], ilahi: ['Radyo İlahi', 'ilahi', 'https://anadolu.liderhost.com.tr:10994/;', '#8a7a2c', 100.4],
  akra: ['Akra FM', 'sohbet, ilahi', 'https://cdn.akra.media/akracanli2/_definst_/livestream_aac/playlist.m3u8', '#3f6f9a', 107.4], risalet: ['Diyanet Risalet', 'siyer, hadis', 'https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c1520b2626.smil/playlist.m3u8', '#5a8f5c', 95], meal: ['Kur’an Meali', 'Türkçe meal', 'https://anadolu.liderhost.com.tr:10995/;', '#7a6a9a', 93.8],
  radyo3: ['TRT Radyo 3', 'klasik, caz', akis('trtradyo3'), '#4a5f9a', 88.2],
  kral: ['Kral FM', 'arabesk, Türkçe', 'https://dygedge2.radyotvonline.net/kralfm/playlist.m3u8', '#b8862b', 92], kralpop: ['Kral Pop', 'Türkçe pop', 'https://dygedge.radyotvonline.net/kralpop/playlist.m3u8', '#d2473f', 94.7], best: ['Best FM', 'Türkçe pop', 'https://ssldyg.radyotvonline.com/best/bestfm.stream/playlist.m3u8', '#2f74b8', 98.4],
  slowturk: ['SlowTürk', 'slow', 'https://stream.radyotvonline.net/hls/play/slowturk.m3u8', '#7a4a8c', 95.3], metro: ['Metro FM', 'yabancı', stw('METRO_FM'), '#c23a5a', 97.2], virgin: ['Virgin Radio', 'yabancı', stw('VIRGIN_RADIO'), '#b02a2a', 98],
  fenomen: ['Radyo Fenomen', 'yabancı', 'https://live.radyofenomen.com/fenomen/128/icecast.audio', '#e0702a', 100.4], kafa: ['Kafa Radyo', 'sohbet, müzik', 'https://moondigitalmaster.radyotvonline.net/kafaradyo/playlist.m3u8', '#4a6a7a', 94.4], doksan: ['90’lar', '90’lar Türkçe pop', 'https://moondigitalmaster.radyotvonline.net/90lar/playlist.m3u8', '#c25a9a', 89.6],
  pal: ['Pal Nostalji', 'eski Türkçe pop', 'https://moondigitalmaster.radyotvonline.net/palnostalji/playlist.m3u8', '#a0633a', 106], kirkbes: ['Radyo 45lik', '60’lar, 70’ler', 'https://stream.radyo45lik.com:4545/', '#8a5a3a', 90], kiss: ['Kiss Türk', 'Türkçe pop', 'https://kiss.radyotvonline.net/kissturk', '#d85a7a', 102],
  turkuvaz: ['Radyo Turkuvaz', 'Türkçe pop', 'https://trkvz-radyolar.ercdn.net/radyoturkuvaz/playlist.m3u8', '#1fa0a0', 98.2], radyo7: ['Radyo 7', 'türkü, Türkçe', 'https://moondigitaledge.radyotvonline.net/radyo7/playlist.m3u8', '#3a8a4a', 90.6], karadeniz: ['Karadeniz FM', 'Karadeniz', 'https://moondigitaledge.radyotvonline.net/karadenizfm/playlist.m3u8', '#2a7a5a', 91],
  seymen: ['Radyo Seymen', 'Ankara havası', 'https://yayin.radyoseymen.com.tr:1070/stream', '#9a4a2a', 103], trkurdi: ['TRT Kurdî Radyo', 'Kürtçe türkü', 'https://radio-trtradyo6.medya.trt.com.tr/master.m3u8', '#b5832f', 105], yediarabesk: ['Radyo 7 Arabesk', 'arabesk', 'https://moondigitaledge2.radyotvonline.net/radyo7arabesk/playlist.m3u8', '#7a2f3f', 93],
  ntvr: ['NTV Radyo', 'haber, sohbet', 'https://dygedge.radyotvonline.net/ntvradyo/playlist.m3u8', '#1f5a9a', 102.8], tgrtfm: ['TGRT FM', 'haber, müzik', 'https://icecasttgrt.ihlasdigitalassets.com/tgrtfm', '#2a5ab0', 93.1], radyospor: ['Radyospor', 'spor', 'https://moondigitaledge.radyotvonline.net/radyospor/playlist.m3u8', '#2f8f3c', 101],
  asporr: ['A Spor Radyo', 'maç, spor', 'https://trkvz-radyolar.ercdn.net/asporradyo/playlist.m3u8', '#c8322c', 89.4], vavr: ['Vav Radyo', 'sohbet, ilahi', 'https://trkvz-radyolar.ercdn.net/radyovav/playlist.m3u8', '#3a7a6a', 96], lalegulr: ['Lâlegül FM', 'sohbet, ilahi', 'https://icecast.netmedya.net/lalegulfm', '#a03a5a', 88.8],
  marin: ['Marmaris Marin FM', 'deniz, caz, eski', 'https://radio.guventechnology.com:7003//stream/radyomarin', '#2a7ab0', 104.4],
};
export const TV = {
  trt1: ['TRT 1', 'dizi, film', tvAkis('trt1'), '#c8322c'], spor: ['TRT Spor', 'maç, spor', tvAkis('trtspor1'), '#2f8f3c'], haber: ['TRT Haber', 'haber, hava', tvAkis('trthaber'), '#2f6da8'], belgesel: ['TRT Belgesel', 'belgesel', tvAkis('trtbelgesel'), '#a0702a'],
  muzik: ['TRT Müzik', 'müzik', tvAkis('trtmuzik'), '#8a4fa8'], spor2: ['TRT Spor Yıldız', 'spor', tvAkis('trtspor2'), '#3d7f8c'], avaz: ['TRT Avaz', 'Orta Asya', tvAkis('trtavaz'), '#1f8a8a'],
  diyanet: ['Diyanet TV', 'dini program', 'https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3bf95a47e07.smil/playlist.m3u8', '#1f7a5a'], kabe: ['Kâbe canlı', 'Mekke', 'https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8', '#c9a227'], medine: ['Medine canlı', 'Mescid-i Nebevî', 'https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8', '#2e8b57'],
  cocuk: ['TRT Çocuk', 'çizgi film', tvAkis('trtcocuk'), '#f08a24'], dcocuk: ['Diyanet Çocuk', 'çizgi film, değerler', tvAkis('trtdiyanetcocuk'), '#46a5c9'], trt2: ['TRT 2', 'kültür, sinema', tvAkis('trt2'), '#6b6f76'], trtturk: ['TRT Türk', 'gurbet, gezi', tvAkis('trtturk'), '#b03a2e'], world: ['TRT World', 'İngilizce haber', tvAkis('trtworld'), '#28527a'],
  ahaber: ['A Haber', 'haber', 'https://trkvz-live.ercdn.net/ahaberhd/ahaberhd_360p.m3u8', '#c22a2a'], tgrt: ['TGRT Haber', 'haber', 'https://canli.tgrthaber.com/tgrt.m3u8', '#2a5ab0'], yirmidort: ['24 TV', 'haber', 'https://kanal24-live.lg.mncdn.com/kanal24_turkmedya/live_360p500000kbps/index.m3u8', '#d0702a'],
  aspor: ['A Spor', 'maç, spor', 'https://trkvz-live.ercdn.net/asporhd/asporhd_360p.m3u8', '#c8322c'], kanal7: ['Kanal 7', 'dizi, film', 'https://kanal7-live.daioncdn.net/kanal7/kanal7_360p.m3u8', '#2f8f6c'], beyaz: ['Beyaz TV', 'program, haber', 'https://beyaztv-live.daioncdn.net/beyaztv/beyaztv_360p.m3u8', '#8a9aa8'],
  ucaltmis: ['360 TV', 'program, film', 'https://360tv-live.lg.mncdn.com/tv360_turkmedya/live_360p500000kbps/index.m3u8', '#e0a02a'], lalegul: ['Lâlegül TV', 'sohbet', 'https://lbl.netmedya.net/hls/lalegultv.m3u8', '#a03a5a'], mavi: ['Mavi Karadeniz', 'Karadeniz', 'https://live.artidijitalmedya.com/artidijital_mavikaradeniz/mavikaradeniz/playlist.m3u8', '#2a6ab0'],
  ciftci: ['Çiftçi TV', 'tarım, köy', 'https://live.artidijitalmedya.com/artidijital_ciftcitv/ciftcitv/playlist.m3u8', '#5a8f3a'], trtkurdi: ['TRT Kurdî', 'Kürtçe', 'https://tv-trtkurdi.medya.trt.com.tr/master_360.m3u8', '#b5832f'],
};
// Penceredeki kümeler: yeni kanal eklenince buraya da yazılır, yazılmayan kanal son kümede görünür.
export const KUME = { r: [['Türkçe pop', ['trtfm', 'powerturk', 'super', 'kralpop', 'best', 'alem', 'kiss', 'turkuvaz']], ['Türkü, yöre', ['turku', 'radyo7', 'turkuradyo', 'nagme', 'karadeniz', 'seymen', 'trkurdi', 'izmir']], ['Slow, nostalji', ['slowturk', 'joyturk', 'doksan', 'pal', 'kirkbes', 'marin']], ['Arabesk', ['kral', 'arabesk', 'yediarabesk']],
  ['Dini', ['dkuran', 'dradyo', 'akra', 'risalet', 'meal', 'ilahi', 'vavr', 'lalegulr']], ['Haber, spor', ['radyo1', 'ntvr', 'tgrtfm', 'kafa', 'radyospor', 'asporr']], ['Yabancı, caz', ['power', 'metro', 'virgin', 'fenomen', 'radyo3']]],
  t: [['Haber', ['haber', 'ahaber', 'tgrt', 'yirmidort', 'trtturk', 'world']], ['Dizi, film', ['trt1', 'kanal7', 'ucaltmis', 'beyaz', 'trt2']], ['Spor', ['spor', 'aspor', 'spor2']], ['Çocuk', ['cocuk', 'dcocuk']], ['Dini', ['diyanet', 'kabe', 'medine', 'lalegul']], ['Belgesel, müzik', ['belgesel', 'ciftci', 'muzik', 'mavi', 'avaz', 'trtkurdi']]] };
// Pencerenin ilk kümesi: önce oyuncunun en çok açtıkları, sonra herkesin bildikleri.
const BILINEN = { r: ['trtfm', 'kral', 'powerturk', 'turku', 'slowturk', 'super', 'dkuran', 'radyo1', 'best', 'joyturk', 'karadeniz', 'power'], t: ['trt1', 'haber', 'spor', 'ahaber', 'belgesel', 'kanal7', 'cocuk', 'diyanet', 'muzik', 'aspor', 'kabe', 'tgrt'] };
let acilan = {}; try { acilan = JSON.parse(localStorage.getItem('balik-kanal') || '{}') ?? {}; } catch { /* boş başla */ }
const acildi = (h, k) => { acilan[h + k] = (+acilan[h + k] || 0) + 1; try { localStorage.setItem('balik-kanal', JSON.stringify(acilan)); } catch { /* yer yok */ } };
const sikca = (h) => { const t = h === 'r' ? RADYO : TV, l = Object.keys(t).filter((id) => acilan[h + id] > 1).sort((a, b) => acilan[h + b] - acilan[h + a]).slice(0, 4); return [...new Set([...l, ...BILINEN[h]])].slice(0, 12); };
export const TEYP = { x: -0.87, y: 1.32, z: -2.98 }, EKRAN = { x: 0.905, y: 1.66, z: -3.04 };
const ytNo = (s) => { s = String(s).trim(); if (/^[\w-]{11}$/.test(s)) return s; const m = /(?:youtu\.be\/|[?&]v=|\/(?:shorts|live|embed)\/)([\w-]{11})(?![\w-])/.exec(s); return m?.[1] ?? null; };
const gecerli = (v) => v && (v.n === '' || (v.n === 'r' && Object.hasOwn(RADYO, v.k)) || (v.n === 't' && Object.hasOwn(TV, v.k)) || (v.n === 'y' && /^[\w-]{11}$/.test(v.k))) && Number.isFinite(v.b) && Number.isFinite(v.an) && v.an < Date.now() + 120000;

const stil = document.createElement('style');
stil.textContent = `#yayinPen{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:29;width:min(94vw,720px);max-height:calc(100dvh - 28px);overflow:auto;box-sizing:border-box;padding:12px;border-radius:18px;background:#0b2230f5;border:1px solid #ffd16655;box-shadow:0 12px 40px #0009;color:#eef6fa;font:600 14px system-ui}
#yayinPen[hidden],#ytKutu[hidden]{display:none} #yayinPen button{min-height:46px;border:0;padding:5px 11px;font:700 15px system-ui;background:#234355;color:#eef6fa;border-radius:12px;display:flex;gap:9px;align-items:center;text-align:left;cursor:pointer;min-width:0} #yayinPen svg{width:20px;height:20px;flex:none}
#yayinPen .bas{display:flex;gap:7px;margin-bottom:9px} #yayinPen .bas button{flex:1;justify-content:center} #yayinPen .bas button.on{background:var(--altin);color:var(--koyu)} #yayinPen .bas .kapat{flex:0 0 46px;padding:0} #yayinPen .gz{position:absolute;opacity:0;pointer-events:none;width:1px;overflow:hidden}
#yayinPen .sec{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} #yayinPen .sec i{width:10px;height:28px;border-radius:5px;flex:none} #yayinPen .sec span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0} #yayinPen .sec small{display:block;font:500 12px system-ui;opacity:.7;overflow:hidden;text-overflow:ellipsis} #yayinPen .sec .on{box-shadow:0 0 0 2px var(--altin) inset;background:#2f5468}
#yayinPen .kume{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap} #yayinPen .kume button{min-height:32px;padding:3px 12px;font-size:13px;flex:none;border-radius:99px;background:#17303e} #yayinPen .kume button.on{background:#cfe6f2;color:#0b2230} #yayinPen .alt{display:flex;gap:10px;align-items:center;margin-top:10px} #yayinPen .alt .ne{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #yayinPen .alt input{width:130px;height:34px;accent-color:var(--altin)} #yayinPen .yt{display:flex;gap:8px;grid-column:1/-1;flex-wrap:wrap} #yayinPen .yt input{flex:1;min-width:180px;min-height:46px;box-sizing:border-box;border-radius:12px;border:1px solid #ffffff33;background:#081a25;color:#fff;padding:0 12px;font:500 16px system-ui} #yayinPen .yt p{margin:2px 0;width:100%;font-weight:500;opacity:.8}
#yayinPen .kmd{display:none} #yayinPen.tv{left:auto;right:max(12px,env(safe-area-inset-right));transform:none;width:min(96vw,620px);display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr auto;column-gap:12px} #yayinPen.tv[hidden]{display:none} #yayinPen.tv .sec{grid-template-columns:repeat(2,1fr);align-content:start} #yayinPen.tv .bas button{padding:5px 8px}
#yayinPen.tv .kmd{display:flex;flex-direction:column;gap:8px;grid-row:1/4;width:138px;box-sizing:border-box;padding:14px 12px 11px;border-radius:20px 20px 26px 26px;background:linear-gradient(90deg,#060708,#24272a 12%,#15171a 30%,#121416 78%,#2a2d31 93%,#050606);box-shadow:inset 0 1px 0 #ffffff3d,inset 0 -2px 3px #000,0 10px 26px #000b;animation:kmdGel .32s ease-out;overflow:hidden} @keyframes kmdGel{from{transform:translateY(60%) rotate(7deg);opacity:.2}}
#yayinPen.tv.sade,#yayinPen.tv.ev{width:auto;padding:0;background:none;border-color:transparent;box-shadow:none;grid-template-columns:auto;overflow:visible} #yayinPen.tv.sade :is(.bas,.sec,.alt),#yayinPen.tv.ev :is(.bas,.alt){display:none}
#yayinPen .kmd div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 9px} #yayinPen .kmd div.iki{grid-template-columns:1fr 1fr} #yayinPen .kmd button{min-height:26px;padding:0;justify-content:center;border-radius:9px;font:700 13px Arial,system-ui;background:linear-gradient(#53595f,#2b2f33);color:#f4f6f8;box-shadow:inset 0 1px 0 #ffffff38,0 2px 0 #060708,0 3px 4px #000a} #yayinPen .kmd button:active{transform:translateY(2px);box-shadow:inset 0 2px 4px #0009} #yayinPen .kmd .guc{background:linear-gradient(#f04b3f,#a51a12);border-radius:99px;width:38px} #yayinPen .kmd .uc{width:38px;justify-self:end} #yayinPen .kmd .yt1{background:linear-gradient(#fff,#cfd4d8);color:#c4161c;font-size:11.5px;letter-spacing:-.3px} #yayinPen .kmd .lst{background:linear-gradient(#7a8088,#4a5057);font-size:11.5px}
#yayinPen .kmd .halka{position:relative;display:block;width:112px;height:112px;align-self:center;border-radius:50%;background:linear-gradient(#5a6067,#24272b);box-shadow:inset 0 1px 0 #ffffff40,0 0 0 3px #060708,0 4px 6px #000c} #yayinPen .kmd .halka button{position:absolute;background:none;box-shadow:none;width:38px;height:38px;min-height:0;font-size:12px;border-radius:50%} #yayinPen .kmd .h1{left:37px;top:0} #yayinPen .kmd .h2{left:0;top:37px} #yayinPen .kmd .h4{right:0;top:37px} #yayinPen .kmd .h5{left:37px;bottom:0} #yayinPen .kmd .halka .h3{left:32px;top:32px;width:48px;height:48px;background:linear-gradient(#8b9299,#575d64);box-shadow:inset 0 1px 0 #ffffff55,0 0 0 2px #060708;font-size:14px}
#yayinPen .kmd .kck button{font-size:11px;min-height:24px} #yayinPen .kmd div.uc3{grid-template-columns:1fr 28px 1fr;align-items:center;gap:5px} #yayinPen .kmd .sus{min-height:28px;border-radius:50%;font-size:11px} #yayinPen .kmd div.kol{display:flex;flex-direction:column;gap:0;background:linear-gradient(#53595f,#2b2f33);border-radius:14px;align-items:stretch;text-align:center;font:700 9px Arial;color:#c3c9cf;box-shadow:inset 0 1px 0 #ffffff38,0 2px 0 #060708} #yayinPen .kmd .kol button{background:none;box-shadow:none;min-height:32px;font-size:18px} #yayinPen .kmd div.dort{grid-template-columns:repeat(4,1fr);gap:6px} #yayinPen .kmd .rnk{min-height:14px;border-radius:6px} #yayinPen .rnk.k{background:linear-gradient(#e2473c,#9c1f17)} #yayinPen .rnk.y{background:linear-gradient(#3fae58,#1f6f33)} #yayinPen .rnk.s{background:linear-gradient(#f0c93a,#a98612)} #yayinPen .rnk.m{background:linear-gradient(#3f7fd6,#1f4c93)} #yayinPen .kmd>b{display:block;text-align:center;font:800 12px/1 Arial,system-ui;letter-spacing:2px;color:#d5d9dd;padding-top:4px}
#yayinPen.ev .sec{position:fixed;left:0;top:0;width:640px;height:360px;box-sizing:border-box;transform-origin:0 0;background:#0f0f0f;padding:10px 12px 0;display:flex!important;flex-direction:column;gap:8px;overflow:hidden;color:#f1f1f1} #yayinPen .ytbas{display:flex;align-items:center;gap:12px} #yayinPen .ytlogo{display:flex;align-items:center;gap:5px;font:800 17px Arial,system-ui;letter-spacing:-.8px} #yayinPen .ytlogo svg{width:27px;height:20px} #yayinPen .ytbas input{flex:1;min-width:0;height:34px;box-sizing:border-box;border-radius:99px 0 0 99px;border:1px solid #3a3a3a;background:#121212;color:#fff;padding:0 14px;font:500 15px system-ui} #yayinPen .ytbas .ara{min-height:34px;border-radius:0 99px 99px 0;margin-left:-12px;background:#2a2a2a;padding:0 18px;font-size:14px}
#yayinPen.ev .kume{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;flex:none} #yayinPen.ev .kume button{min-height:27px;border-radius:8px;background:#272727;color:#f1f1f1;font-size:13px;padding:2px 11px} #yayinPen.ev .kume button.on{background:#f1f1f1;color:#0f0f0f} #yayinPen.ev .izg{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 10px;grid-auto-rows:max-content;align-content:start;padding:3px 3px 12px;scrollbar-width:none} #yayinPen.sade .kmd .uc,#yayinPen.ev .kmd .uc{visibility:hidden} #yayinPen.ev .izg button{min-height:0;justify-content:flex-start;flex-direction:column;align-items:stretch;background:none;box-shadow:none;padding:0;gap:5px;border-radius:9px;font:600 12.5px/1.25 system-ui} #yayinPen.ev .izg img{flex:none;width:100%;height:auto;aspect-ratio:16/9;border-radius:8px;background:#272727} #yayinPen.ev .izg span{white-space:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;max-height:48px;padding:0 3px 2px} #yayinPen.ev .izg small{display:block;color:#aaa;opacity:1;font-size:11.5px} #yayinPen.ev .izg p{grid-column:1/-1;font-weight:500;opacity:.8;margin:4px 6px 6px} #yayinPen.ev .izg .on img{box-shadow:0 0 0 2px #f03} #yayinPen.ev :is(.imle,.kolodak,button:focus-visible){outline:3px solid #fff!important;outline-offset:0;box-shadow:none!important}
@media (max-height:760px){#yayinPen .kmd .rakam{display:none!important}} @media (max-height:480px){#yayinPen.tv .kmd{width:124px;padding:9px 9px 7px;gap:6px} #yayinPen .kmd .dort{display:none!important} #yayinPen .kmd button{min-height:32px!important} #yayinPen .kmd .halka{width:104px;height:104px} #yayinPen .kmd .halka button{width:36px;height:36px;min-height:0!important} #yayinPen .kmd .h1,#yayinPen .kmd .h5{left:34px} #yayinPen .kmd .h2,#yayinPen .kmd .h4{top:34px} #yayinPen .kmd .halka .h3{left:29px;top:29px;width:46px;height:46px}} @media (max-width:620px){#yayinPen.tv:not(.ev) .sec{grid-template-columns:1fr}}
#yayinPen button:focus-visible{outline:3px solid #fff;outline-offset:1px} body:has(#yayinPen:not([hidden])) :is(#orta,#cihaz,#tuslar){visibility:hidden}
#ytKutu{position:fixed;left:-4000px;top:0;z-index:-1;width:640px;height:360px;overflow:hidden;transform-origin:0 0;background:#000} #ytKutu iframe{display:block;width:640px;height:360px;border:0} #ytKutu.az iframe{width:356px;height:200px;transform:scale(1.8);transform-origin:0 0} #ytKutu.tvde{left:0} body:has(#ytKutu.tvde){background:none} body:has(#yayinPen:not([hidden])) #ytKutu.tvde~canvas{pointer-events:none} body:has(#yayinPen:not([hidden])):has(#ytKutu.tvde){pointer-events:none} :where(body)>:where(*){pointer-events:auto} #yayinPen .sec:has(img){grid-template-columns:repeat(2,1fr)!important} #yayinPen .sec:has(img) small{display:block} #yayinPen .sec img{width:64px;height:36px;object-fit:cover;border-radius:5px;flex:none}
@media (max-width:620px){#yayinPen .sec{grid-template-columns:1fr 1fr}} @media (max-height:520px),(max-width:620px){#yayinPen .kume{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}} @media (max-height:520px){#yayinPen{padding:8px} #yayinPen button{min-height:38px;font-size:13px;padding:2px 9px} #yayinPen .sec{gap:6px} #yayinPen .sec small{display:none} #yayinPen .sec i{height:20px} #yayinPen .alt{margin-top:6px}}`;
document.head.append(stil);

// Safari kanal akışını ses yoluna vermez: orada düz çalar, yalnız uzaklığa göre kısılır
const DUZ = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Safari\//.test(navigator.userAgent) && !/Chrom|Android/.test(navigator.userAgent)) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function yayinKur({ tekne, gonder, bildir, ayar, sakla, S, kol, dokun, seviye, olay, oda }) {
  let n = '', k = '', b = 0, an = 0, ac = '', calan = null, oynuyor = false, izin = '', son = 0, cizAn = 0, uzakAn = 0, tara = 0, hataSay = 0, yeniden = 0, ozNo = -1, ozHata = 0, uz = null, uzYok = 0, uAn = 0, odada = false; const ozL = [], usbda = () => ozNo >= 0 || !!uz; // uz: arkadaşın teybe taktığı USB { kim, ad }
  // oz: takılı USB'nin şarkıları
  // ---------- eşyalar ----------
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; return [c.getContext('2d'), d]; };
  const [rx, rd] = tuval(512, 280), [kx, kd] = tuval(256, 144); const video = document.createElement('video'); video.crossOrigin = 'anonymous'; video.playsInline = true; video.preload = 'none';
  const ses = new Audio(), sesDuz = new Audio(); ses.preload = sesDuz.preload = 'none'; if (!DUZ) ses.crossOrigin = 'anonymous'; const vd = new THREE.Texture(video); vd.colorSpace = THREE.SRGBColorSpace; vd.generateMipmaps = false; vd.minFilter = vd.magFilter = THREE.LinearFilter; vd.isVideoTexture = true; vd.update = () => {}; // kare hızını aşağıda biz veririz
  const boya = (r, p = 0.55, m = 0) => new THREE.MeshStandardMaterial({ color: r, roughness: p, metalness: m }), siyah = boya('#1b1d20', 0.4), ahsap = boya('#7a4a26', 0.7), gumus = boya('#aeb3b8', 0.35, 0.6);
  const kutu = (g, w, h, d, m, x, y, z) => { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); e.position.set(x, y, z); e.castShadow = true; g.add(e); return e; };
  const teyp = new THREE.Group(); teyp.position.set(TEYP.x, TEYP.y, TEYP.z); tekne.add(teyp);
  kutu(teyp, 0.58, 0.022, 0.17, ahsap, 0, -0.011, 0); kutu(teyp, 0.025, 0.1, 0.13, ahsap, -0.2, -0.06, -0.02); kutu(teyp, 0.025, 0.1, 0.13, ahsap, 0.2, -0.06, -0.02);
  const tak = (g, geo, m, x, y, z) => { const e = new THREE.Mesh(geo, m); e.position.set(x, y, z); e.castShadow = true; g.add(e); return e; };
  tak(teyp, yuvKutu(0.47, 0.26, 0.12, 0.03, 0.012), gumus, 0, 0.13, 0); const onYuz = new THREE.MeshStandardMaterial({ map: rd, roughness: 0.5 }); tak(teyp, new THREE.PlaneGeometry(0.436, 0.226), onYuz, 0, 0.13, 0.0605);
  for (const x of [-0.17, 0.17]) tak(teyp, new THREE.CylinderGeometry(0.02, 0.022, 0.008, 16), siyah, x, 0.003, 0);
  for (let i = 0; i < 6; i++) tak(teyp, yuvKutu(0.03, 0.014, 0.022, 0.003, 0.002), siyah, -0.09 + i * 0.036, 0.265, 0.03);
  for (const x of [0.17, 0.205]) tak(teyp, new THREE.CylinderGeometry(0.012, 0.0135, 0.014, 18), siyah, x, 0.265, 0.02);
  tak(teyp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.165, 0.25], [-0.16, 0.295], [-0.13, 0.318], [0, 0.322], [0.13, 0.318], [0.16, 0.295], [0.165, 0.25]].map(([x, y]) => new THREE.Vector3(x, y, -0.02))), 28, 0.0085, 8), siyah, 0, 0, 0);
  // rafta kayıp düşmesin: önü çıtalı, yanları lastikli takozla sıkıştırılmış, üstünden iki kayış
  const birles = (g, l, m) => { const e = new THREE.Mesh(mergeGeometries(l.map(([b, x, y, z]) => { const n = (b.index ? b.toNonIndexed() : b).translate(x, y, z); return n; })), m); e.castShadow = true; g.add(e); return e; }, kt = (w, h, d) => new THREE.BoxGeometry(w, h, d), hl = (r, k) => new THREE.TorusGeometry(r, k, 8, 36), sil = (r, h) => new THREE.CylinderGeometry(r, r * 1.06, h, 20).rotateX(Math.PI / 2);
  birles(teyp, [[kt(0.6, 0.042, 0.013), 0, 0.01, 0.079], [kt(0.022, 0.1, 0.15), -0.262, 0.05, 0], [kt(0.022, 0.1, 0.15), 0.262, 0.05, 0]], ahsap);
  birles(teyp, [[kt(0.014, 0.075, 0.1), -0.243, 0.052, 0], [kt(0.014, 0.075, 0.1), 0.243, 0.052, 0], ...[-0.222, 0.222].flatMap((x) => [[kt(0.017, 0.25, 0.003), x, 0.142, 0.0625], [kt(0.017, 0.003, 0.128), x, 0.2625, 0], [kt(0.017, 0.25, 0.003), x, 0.142, -0.0625]])], boya('#15171a', 0.9));
  // önü: hoparlör çerçeveleri, kaset kapağı, basmalı tuşlar, istasyon düğmesi
  birles(teyp, [[hl(0.063, 0.0045), -0.1465, 0.0993, 0.062], [hl(0.063, 0.0045), 0.1465, 0.0993, 0.062], [kt(0.152, 0.005, 0.007), 0, 0.1605, 0.063], [kt(0.152, 0.005, 0.007), 0, 0.074, 0.063], [kt(0.005, 0.09, 0.007), -0.0755, 0.117, 0.063], [kt(0.005, 0.09, 0.007), 0.0755, 0.117, 0.063], [sil(0.013, 0.014), 0.196, 0.212, 0.066]], gumus);
  birles(teyp, [0, 1, 2, 3, 4, 5].map((i) => [kt(0.021, 0.019, 0.012), -0.0613 + i * 0.0247, 0.0533, 0.065]), siyah);
  const anten = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.004, 0.42, 5), gumus); anten.position.set(0.28, 0.43, -0.03); anten.rotation.z = -0.5; teyp.add(anten);
  const tv = new THREE.Group(); tv.position.set(EKRAN.x, EKRAN.y, EKRAN.z); tv.rotation.x = 0.07; tekne.add(tv);
  tak(tv, yuvKutu(0.67, 0.4, 0.022, 0.012, 0.004), siyah, 0, 0.002, 0.012); tak(tv, yuvKutu(0.5, 0.27, 0.03, 0.03, 0.01), siyah, 0, -0.02, -0.012); tak(tv, yuvKutu(0.12, 0.12, 0.012, 0.012, 0.003), gumus, 0, 0, -0.088); tak(tv, new THREE.CylinderGeometry(0.017, 0.017, 0.07, 14).rotateX(Math.PI / 2), gumus, 0, 0, -0.055); tak(tv, yuvKutu(0.66, 0.006, 0.006, 0.003, 0.002), gumus, 0, -0.1955, 0.021);
  { const [lx, ld] = tuval(256, 48); lx.fillStyle = '#d9dde1'; lx.font = '800 40px Arial, system-ui'; lx.textAlign = 'center'; lx.letterSpacing = '5px'; lx.fillText('TOSHIBA', 130, 38); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.015), new THREE.MeshBasicMaterial({ map: ld, transparent: true, color: '#c4c8cc' })); l.position.set(0, -0.1815, 0.0238); tv.add(l); } const kapali = new THREE.Color('#0a0d10');
  const ekran = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.36), new THREE.MeshBasicMaterial({ color: kapali, toneMapped: false })); ekran.position.set(0, 0.008, 0.0235); tv.add(ekran);
  // kumanda televizyonun solundaki direkte, yuvasında dik durur; televizyonu açmak için oradan alınır
  const YUVA = new THREE.Vector3(0.537, 1.62, -3.146), kum = new THREE.Group(), yuva = new THREE.Group(); yuva.position.copy(YUVA); kum.position.copy(YUVA); tekne.add(yuva, kum);
  birles(yuva, [[kt(0.056, 0.12, 0.004), 0, -0.055, -0.017], [kt(0.056, 0.005, 0.034), 0, -0.114, -0.002], [kt(0.0035, 0.075, 0.034), -0.0265, -0.077, -0.002], [kt(0.0035, 0.075, 0.034), 0.0265, -0.077, -0.002], [kt(0.056, 0.026, 0.0035), 0, -0.102, 0.0145]], boya('#2c3035', 0.6)); birles(yuva, [[sil(0.0035, 0.003), 0, -0.004, -0.0135], [sil(0.0035, 0.003), 0, -0.102, 0.0165]], gumus);
  tak(kum, yuvKutu(0.045, 0.212, 0.013, 0.011, 0.004), boya('#141618', 0.32), 0, 0, 0); tak(kum, yuvKutu(0.038, 0.19, 0.012, 0.009, 0.005), boya('#0e1012', 0.75), 0, 0, -0.004);
  { // tuşlar gövdeden kabarık, üstleri yazılı: harita 184 x 880, bir piksel gövdede 0,24 mm
    const [q, qd] = tuval(184, 880), tus = {}, X = (x) => (x - 92) * 0.000238, Y = (y) => (440 - y) * 0.000238; q.fillStyle = '#17191c'; q.fillRect(0, 0, 184, 880); q.textAlign = 'center'; q.textBaseline = 'middle';
    const tk = (x, y, w, h, renk, yz, yr = '#f3f5f7', px = 24, r = 0.4) => { const g = q.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, renk[0]); g.addColorStop(1, renk[1]); q.fillStyle = '#050607'; q.beginPath(); q.roundRect(x - 2, y - 2, w + 4, h + 5, Math.min(w, h) * r); q.fill(); q.fillStyle = g; q.beginPath(); q.roundRect(x, y, w, h, Math.min(w, h) * r); q.fill(); if (yz) { q.fillStyle = yr; q.font = '700 ' + px + 'px Arial'; q.fillText(yz, x + w / 2, y + h / 2 + 1); } (tus[renk[2]] ??= []).push([yuvKutu(w * 0.000238, h * 0.000238, 0.0032, Math.min(w, h) * r * 0.000238, 0.0008), X(x + w / 2), Y(y + h / 2), 0.0072]); };
    const S = ['#474c52', '#2a2e32', 1], F = ['#6a7077', '#474c52', 1]; tk(14, 26, 42, 36, ['#ec4438', '#a81c14', 1], '⏻', '#fff', 24, 0.5); tk(128, 26, 42, 36, S, '⇥');
    tk(14, 82, 74, 34, ['#ffffff', '#cfd4d8', 1], 'YouTube', '#c4161c', 16, 0.3); tk(96, 82, 74, 34, F, 'LİSTE', '#fff', 17, 0.3);
    for (let i = 0; i < 10; i++) tk(i < 9 ? 14 + (i % 3) * 57 : 71, 136 + (i < 9 ? Math.floor(i / 3) : 3) * 46, 42, 34, S, String((i + 1) % 10)); tk(14, 274, 42, 34, S, 'i', '#fff', 22); tk(128, 274, 42, 34, S, '↺', '#fff', 22);
    q.fillStyle = '#050607'; q.beginPath(); q.arc(92, 402, 74, 0, 7); q.fill(); const g = q.createLinearGradient(0, 330, 0, 474); g.addColorStop(0, '#565c63'); g.addColorStop(1, '#26292d'); q.fillStyle = g; q.beginPath(); q.arc(92, 402, 70, 0, 7); q.fill(); q.fillStyle = '#08090a'; q.beginPath(); q.arc(92, 402, 36, 0, 7); q.fill(); q.fillStyle = '#7b828a'; q.beginPath(); q.arc(92, 402, 32, 0, 7); q.fill(); q.fillStyle = '#fff'; q.font = '700 22px Arial'; q.fillText('OK', 92, 403); q.font = '18px Arial'; q.fillText('▲', 92, 350); q.fillText('▼', 92, 455); q.fillText('◀', 40, 403); q.fillText('▶', 144, 403);
    tk(14, 494, 46, 32, F, 'GERİ', '#fff', 15); tk(69, 494, 46, 32, F, '⌂', '#fff', 22); tk(124, 494, 46, 32, F, 'ÇIK', '#fff', 15);
    tk(18, 548, 46, 112, S, '', '', 0, 0.45); tk(120, 548, 46, 112, S, '', '', 0, 0.45); tk(73, 584, 38, 38, S, '🔇', '#fff', 18, 0.5); q.fillStyle = '#fff'; q.font = '700 28px Arial'; q.fillText('+', 41, 572); q.fillText('−', 41, 640); q.font = '18px Arial'; q.fillText('▲', 143, 572); q.fillText('▼', 143, 640); q.fillStyle = '#aab2b9'; q.font = '700 13px Arial'; q.fillText('SES', 41, 606); q.fillText('KAN', 143, 606);
    [['#e2473c', '#9c1f17'], ['#3fae58', '#1f6f33'], ['#f0c93a', '#a98612'], ['#3f7fd6', '#1f4c93']].forEach((c, i) => tk(14 + i * 41, 686, 33, 20, [...c, 1])); ['⏪', '▶', '⏸', '⏩'].forEach((c, i) => tk(14 + i * 41, 726, 33, 26, S, c, '#dfe3e7', 14)); q.fillStyle = '#d5d9dd'; q.font = '800 24px Arial'; q.fillText('TOSHIBA', 92, 806);
    const uv = (l) => l.map(([g, x, y, z]) => { const n = (g.index ? g.toNonIndexed() : g).translate(x, y, z), p = n.attributes.position, u = n.attributes.uv ?? new THREE.BufferAttribute(new Float32Array(p.count * 2), 2); for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 0.000238 / 184 + 0.5, p.getY(i) / 0.000238 / 880 + 0.5); n.setAttribute('uv', u); return n; });
    const halka = new THREE.CylinderGeometry(70 * 0.000238, 72 * 0.000238, 0.0028, 28).rotateX(Math.PI / 2), ok = new THREE.CylinderGeometry(31 * 0.000238, 32 * 0.000238, 0.004, 22).rotateX(Math.PI / 2), yuz = new THREE.PlaneGeometry(0.0425, 0.2065), m = new THREE.Mesh(mergeGeometries(uv([...tus[1], [halka, 0, Y(402), 0.0072], [ok, 0, Y(402), 0.0076], [yuz, 0, 0, 0.0068]])), new THREE.MeshStandardMaterial({ map: qd, roughness: 0.5 })); m.castShadow = true; kum.add(m); }
  let kumS = 0, kumAn = 0, kumElde = false; const kP = new THREE.Vector3(), kQ = new THREE.Quaternion(), kT = new THREE.Quaternion(), kE = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.7, 0, 0.12));
  function kumandaKoy(kam) { // alırken elime gelir, bırakınca yuvasına döner
    const t = performance.now() / 1000, dt = Math.min(0.05, t - kumAn); kumAn = t; const h = kumElde ? 1 : 0; if (kumS === h) return;
    kumS = h ? Math.min(1, kumS + dt / 0.42) : Math.max(0, kumS - dt / 0.42); const e = kumS * kumS * (3 - 2 * kumS); tekne.updateWorldMatrix(true, false); kam.updateMatrixWorld();
    kP.set(0.2, -0.27, -0.42).applyMatrix4(kam.matrixWorld); tekne.worldToLocal(kP); kum.position.lerpVectors(YUVA, kP, e); kum.position.z += Math.sin(e * Math.PI) * 0.06; kam.getWorldQuaternion(kQ); tekne.getWorldQuaternion(kT); kQ.premultiply(kT.invert()).multiply(kE); kum.quaternion.identity().slerp(kQ, e); kum.visible = kumS < 1;
  }
  // yayının her karesi, yalnız ekran görüş alanındayken ve bir kez yüklenir: görüntü akar, oyuna yük olmaz
  let yeniKare = false, gorAn = -1e9, yakinMi = true, kareSay = 0; const kareli = !!video.requestVideoFrameCallback; // gorAn: ekranın son çizildiği an, aşağıdaki onBeforeRender yazar
  if (kareli) { const bekle = () => video.requestVideoFrameCallback(() => { yeniKare = true; bekle(); }); bekle(); }
  const isik = new THREE.Mesh(new THREE.CircleGeometry(0.004, 8), new THREE.MeshBasicMaterial({ color: '#ff3a2a' })); isik.position.set(0.3, -0.19, 0.0235); tv.add(isik);

  // gece: teybin kadranı ve ekranın ışığı parlar; ekranda kanal adı
  const [ix, isD] = tuval(256, 140), [ax, adD] = tuval(512, 72), [hx, hd] = tuval(64, 64); const on = onYuz; on.emissive = new THREE.Color(1, 0.86, 0.6); on.emissiveMap = isD; on.emissiveIntensity = 0;
  { const g = hx.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#777'); g.addColorStop(1, '#000'); hx.fillStyle = g; hx.fillRect(0, 0, 64, 64); hd.needsUpdate = true; }
  const hale = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.35), new THREE.MeshBasicMaterial({ map: hd, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, toneMapped: false })); hale.position.set(0, 0, 0.05); hale.visible = false; tv.add(hale);
  const yazi = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.045), new THREE.MeshBasicMaterial({ map: adD, transparent: true, toneMapped: false })); yazi.position.set(-0.14, -0.135, 0.026); yazi.visible = false; tv.add(yazi);
  let yaziAn = 0, yaziNe = '', isikAn = 0; const renkO = new THREE.Color('#3a4a66');
  function yaziYaz(s) { if (s === yaziNe) return; yaziNe = s; ax.clearRect(0, 0, 512, 72); if (s) { ax.fillStyle = '#0b1522d0'; ax.fillRect(0, 0, 512, 72); ax.fillStyle = TV[k]?.[3] ?? '#c8322c'; ax.fillRect(0, 0, 12, 72); ax.fillStyle = '#fff'; ax.font = '700 38px system-ui'; ax.fillText(s, 30, 49, 470); } adD.needsUpdate = true; }

  function teypCiz(bar = 0) {
    const x = rx, r = n === 'r' && !usbda() ? RADYO[k] : null, dis = usbda() ? ['USB', ozNo >= 0 ? ozL[ozNo].ad : uz.ad] : n === 'y' && ayar.yayinBende !== 0 ? ['TV', 'YouTube'] : null; const g = x.createLinearGradient(0, 0, 0, 280); g.addColorStop(0, '#d3d7da'); g.addColorStop(1, '#8f969c'); x.fillStyle = g; x.fillRect(0, 0, 512, 280);
    for (const cx of [84, 428]) { x.fillStyle = '#17191c'; x.beginPath(); x.arc(cx, 178, 74, 0, 7); x.fill(); x.fillStyle = '#2b2f34'; x.beginPath(); x.arc(cx, 178, 60 + bar * 3, 0, 7); x.fill(); x.fillStyle = '#0d0f11'; x.beginPath(); x.arc(cx, 178, 22 + bar * 3, 0, 7); x.fill(); x.strokeStyle = '#c9ced2'; x.lineWidth = 3; x.beginPath(); x.arc(cx, 178, 74, 0, 7); x.stroke(); }
    x.fillStyle = r || dis ? '#f6e3a8' : '#5d5a48'; x.fillRect(20, 14, 472, 66); x.fillStyle = '#2a2417'; x.font = '600 15px system-ui'; for (let f = 88; f <= 108; f += 4) x.fillText(f, 40 + (f - 88) * 21, 34); for (let i = 0; i <= 40; i++) x.fillRect(44 + i * 10.5, 40, 1.5, i % 4 ? 6 : 11);
    if (dis) { x.fillStyle = '#2a2417'; x.font = '800 21px system-ui'; x.fillText(dis[0], 40, 72); const g0 = 52 + x.measureText(dis[0]).width; x.font = '700 17px system-ui'; let s = dis[1]; while (s.length > 1 && x.measureText(s).width > 470 - g0) s = s.slice(0, -1); x.fillText(s, g0, 71); }
    if (r) { x.fillStyle = '#d2281e'; x.fillRect(44 + (r[4] - 88) * 21, 18, 4, 58); x.fillStyle = '#2a2417'; x.font = '800 21px system-ui'; const bag = !oynuyor && ac; if (bag) { x.globalAlpha = 0.55; x.fillText(agYok() ? 'İNTERNET YOK' : 'ARANIYOR…', 40, 72); x.globalAlpha = 1; } else x.fillText(r[0].toLocaleUpperCase('tr'), 40, 72); if (!bag) { x.fillStyle = '#1f8a3c'; x.beginPath(); x.arc(476, 65, 6, 0, 7); x.fill(); x.font = '700 12px system-ui'; x.fillText('STEREO', 412, 70); } }
    x.fillStyle = '#23272b'; x.fillRect(170, 104, 172, 104); x.fillStyle = '#d8c7a0'; x.fillRect(186, 118, 140, 74); x.fillStyle = '#b5532f'; x.fillRect(186, 118, 140, 20); x.fillStyle = '#fff'; x.font = '700 13px system-ui'; x.fillText('EGE TÜRKÜLERİ', 200, 133); x.fillStyle = '#23272b'; for (const cx of [224, 288]) { x.beginPath(); x.arc(cx, 164, 13, 0, 7); x.fill(); }
    ix.fillStyle = '#000'; ix.fillRect(0, 0, 256, 140); if (r || dis) ix.drawImage(x.canvas, 20, 14, 472, 66, 10, 7, 236, 33); isD.needsUpdate = true;
    for (let i = 0; i < 6; i++) { x.fillStyle = i === 1 && r ? '#d2281e' : '#3a3f45'; x.fillRect(172 + i * 29, 222, 24, 26); } rd.needsUpdate = true;
  }
  function karla() { // akıllı televizyonun açılışı: yayın gelene kadar marka ve dönen noktalar
    kx.fillStyle = '#05070a'; kx.fillRect(0, 0, 256, 144); kx.fillStyle = '#fff'; kx.textAlign = 'center'; kx.font = '800 25px Arial, system-ui'; kx.letterSpacing = '3px'; kx.fillText('TOSHIBA', 129, 72); const t = Math.floor(performance.now() / 110); for (let i = 0; i < 8; i++) { kx.globalAlpha = 0.15 + 0.85 * (((i - t) % 8 + 8) % 8) / 7; kx.beginPath(); kx.arc(128 + Math.cos(i * Math.PI / 4) * 9, 98 + Math.sin(i * Math.PI / 4) * 9, 1.9, 0, 7); kx.fill(); } kx.globalAlpha = 1; kd.needsUpdate = true;
  }
  const ekranMalz = (map) => { const m = cam; if (m.map === map) return; m.map = map; m.color.copy(map ? new THREE.Color(1, 1, 1) : kapali); m.needsUpdate = true; };
  teypCiz();

  // ---------- çalma ----------
  const yol = new Map(), corsuz = new Set(); // eşyadan çıkan ses yolu; izin vermeyen kanal düz çalar
  const yolu = (e) => { if (DUZ || e === sesDuz) return null; if (!yol.has(e)) yol.set(e, e !== video ? hoparlor(e, TEYP, { alt: 130, ust: 7500, govde: 850, guc: 3.5 }) : hoparlor(video, EKRAN, { alt: 190, ust: 9500, govde: 1500, guc: 2.5 })); return yol.get(e); };
  let duzey = 0, ort = 0.15; // ort: kanalın ortalama gürlüğü; kısık ve bağıran kanallar eşitlenir
  // USB: oyuncunun kendi cihazındaki şarkılar teypten çalar, teknedekiler canlı duyar (muzikag.js). Dosya hiçbir yere gönderilmez.
  const sesOz = new Audio(); let cikis = null, sesPay = null; // cikis: arkadaşlara giden ses; sesPay: Safari'de teypten ayrı çalan eşi
  function cikisKur() { if (cikis) return; const c = baglam(); cikis = c.createMediaStreamDestination(); const y = yolu(sesOz); if (y) y.kaynak.connect(cikis); else { sesPay = new Audio(); c.createMediaElementSource(sesPay).connect(cikis); } }
  const muzik = muzikAgi({ yolla: (id, v) => oda().muzikYolla(id, v), parca: () => (ozNo >= 0 ? cikis?.stream.getAudioTracks()[0] ?? null : null), geldi: uzSes });
  const usbHaber = () => ({ ne: 'sefer', t: 'usb', kim: ozNo >= 0 ? oda().kimlik : uz?.kim ?? '', ad: ozNo >= 0 ? ozL[ozNo].ad : uz?.ad ?? '', an: uAn }), temiz = (s) => String(s).replace(/[<>&]/g, '').slice(0, 80);
  function usbYay() { uAn = Math.max(Date.now(), uAn + 1); gonder(usbHaber()); }
  function uzBirak() { const e = calan; calan = null; oynuyor = false; e.srcObject.getTracks().forEach((x) => x.stop()); e.srcObject = null; const y = yol.get(e); y.kaynak.disconnect(); y.sil(); yol.delete(e); }
  function uzSes(parca) { // arkadaşın teypteki sesi geldi ya da koptu
    if (calan?.srcObject) uzBirak(); if (!parca || !uz) return teypCiz();
    const s = new MediaStream([parca]), e = new Audio(); e.muted = true; e.srcObject = s; e.play().catch(() => {}); // Chrome gelen sesi ancak bir <audio> ögesine de bağlıysa işler
    const y = hoparlor(baglam().createMediaStreamSource(s), TEYP, { alt: 130, ust: 7500, govde: 850, guc: 3.5 }); y.kat = 0; yol.set(e, y); calan = e; oynuyor = true; duzey = 0; teypCiz();
  }
  function usbGeldi(v) {
    if (!v || typeof v.kim !== 'string' || v.kim.length > 60 || typeof v.ad !== 'string' || !Number.isFinite(v.an) || v.an <= uAn || v.an > Date.now() + 120000) return;
    uAn = v.an; const eski = uz?.kim, ben = oda().kimlik;
    if (v.kim === ben) { if (ozNo < 0) { uz = null; usbYay(); } return; } // sayfamı yeniledim: teypteki eski USB'm çıktı
    ozKapat(true); uz = v.kim ? { kim: v.kim, ad: temiz(v.ad) } : null; uzYok = 0;
    if (uz?.kim !== eski) { dur(); cal(); const k = oda().kisiler.find((x) => x.id === uz?.kim); if (k) bildir(`${k.ad} teybe USB taktı: ${uz.ad}`, 3.5); }
    usbTak.visible = usbda(); teypCiz(); ciz(false);
  }
  function usbCek() { if (ozNo >= 0) ozKapat(); else if (uz) { uz = null; usbTak.visible = false; dur(); usbYay(); } } // kim taktıysa taksın, teypteki USB herkes için çıkar
  function usbBak() { // odaya girince, çıkınca ve arkadaş inince
    const a = !!oda().acik, burada = (id) => oda().kisiler.some((x) => x.id === id);
    if (a !== odada) { odada = a; uAn = 0; if (!a && uz) { uz = null; usbTak.visible = false; dur(); cal(); teypCiz(); ciz(false); } else if (a) setTimeout(() => { if (odada && ozNo >= 0) usbYay(); }, 5000); }
    if (uz && a && !burada(uz.kim)) { if (++uzYok > 12) { uz = null; usbTak.visible = false; dur(); cal(); teypCiz(); ciz(false); } } else uzYok = 0;
    muzik.bak(uz && a && ayar.yayinBende !== 0 ? uz.kim : null, burada);
  }
  const usbTak = new THREE.Group(); usbTak.position.set(0.075, 0.03, 0.0575); usbTak.visible = false; teyp.add(usbTak); kutu(usbTak, 0.02, 0.009, 0.045, boya('#2456a8', 0.4), 0, 0, 0.022); const usbIsik = kutu(usbTak, 0.005, 0.0025, 0.005, new THREE.MeshBasicMaterial({ color: '#5ad1ff' }), 0, 0.0055, 0.034); usbIsik.castShadow = false;
  function ozCal(i) { if (!ozL.length) return; if (uz) { uz = null; dur(); } if (ayar.yayinBende === 0) { ayar.yayinBende = 1; sakla(); } dur(); ozNo = (i + ozL.length) % ozL.length; ac = 'usb' + ozNo; calan = sesOz; duzey = 0; sesOz.src = ozL[ozNo].u; const y = yolu(sesOz); if (y) y.kat = 0; sesOz.volume = y ? 1 : 0; usbTak.visible = true; dene(); try { cikisKur(); if (sesPay) { sesPay.src = ozL[ozNo].u; sesPay.play().catch(() => {}); } } catch { /* paylaşılamadı: kendi teybinde çalar */ } if (oda().acik) usbYay(); teypCiz(); ciz(false); }
  function ozKapat(sessiz) { if (ozNo < 0) return; dur(); ozNo = -1; usbTak.visible = false; if (sesPay) kes(sesPay); if (!sessiz && oda().acik) usbYay(); }
  const ozSec = Object.assign(document.createElement('input'), { type: 'file', accept: 'audio/*', multiple: true });
  ozSec.onchange = () => { const ilk = ozL.length; for (const f of ozSec.files) if (ozL.length < 200 && !ozL.some((x) => x.f === f.name + f.size)) ozL.push({ f: f.name + f.size, ad: temiz(f.name.replace(/\.[^.]+$/, '')), u: URL.createObjectURL(f) }); ozSec.value = ''; ozHata = 0; if (ozL.length > ilk) { S.secim(); ozCal(ilk); } };
  // canlı yayını kendisi açamayan tarayıcıda (eski Chrome, Firefox) hazır oynatıcı devreye girer
  const HLS_YOK = !video.canPlayType('application/vnd.apple.mpegurl'); let hlsK = null, hlsN = null;
  const hlsBirak = () => { hlsN?.destroy(); hlsN = null; };
  async function hlsVer(e, u) {
    const a = ac; hlsBirak(); hlsK ??= import('https://cdn.jsdelivr.net/npm/hls.js@1.6.13/dist/hls.light.mjs').then((m) => m.default);
    try { const H = await hlsK; if (ac !== a || calan !== e) return; const h = hlsN = new H({ maxBufferLength: 14, backBufferLength: 10 }); h.on(H.Events.ERROR, (_, d) => { if (d.fatal && hlsN === h) { hlsBirak(); e.dispatchEvent(new Event('error')); } }); h.on(H.Events.MANIFEST_PARSED, () => dene()); h.loadSource(u); h.attachMedia(e); }
    catch { hlsK = null; if (ac === a) e.dispatchEvent(new Event('error')); }
  }
  const kes = (e) => { hlsBirak(); e.pause(); e.removeAttribute('src'); e.load(); };
  function dur() { if (calan?.srcObject) uzBirak(); else if (calan) { kes(calan); calan = null; } oynuyor = false; ytKapat(); ac = ''; }
  function cal() {
    if (usbda()) return; // teypte USB takılı: çıkana kadar o çalar
    const anahtar = n + k; if (ac === anahtar) return; dur(); if (!n || ayar.yayinBende === 0) return; ac = anahtar;
    tvUyu = false; if (n === 't' && ayar.gVideo === 0) { yaziNe = ''; yaziAn = Infinity; return yaziYaz('Görüntü sende kapalı'); }
    if (n === 't' && dokun() && !tvYakin && izin !== anahtar) { tvUyu = true; return; } // telefonda görüntü yalnız televizyonun yanındayken iner
    if (agYok()) { if (n === 't') { yaziNe = ''; yaziAn = Infinity; yaziYaz('İnternet yok'); } return; } // bağlantı gelince kendiliğinden açılır
    if (n === 'y') { ytSon = false; kartCiz(); if (izin === anahtar && ayar.gVideo !== 0) oyn.ac(k); return; } // başkası açtıysa televizyonu görünce başlar
    calan = n === 'r' ? (corsuz.has(k) ? sesDuz : ses) : video; duzey = 0; if (n === 't') { yaziNe = ''; yaziAn = Infinity; yaziYaz(ad() + ' · bağlanıyor'); } const adres = n === 'r' ? RADYO[k][2] : hataSay > 1 ? TV[k][2] : tvBoy(TV[k][2], seviye(), dokun() || azVeri()), hls = HLS_YOK && /\.m3u8/.test(adres); if (!hls) calan.src = adres; const y = yolu(calan); if (y) y.kat = 0; calan.volume = y ? 1 : 0; tara = 0; if (hls) hlsVer(calan, adres); else dene();
  }
  const agYok = () => navigator.onLine === false;
  function agDegisti() { if (!n || usbda()) return; clearTimeout(yeniden); hataSay = atla = 0; ac = ''; cal(); teypCiz(); ciz(false); }
  addEventListener('online', () => setTimeout(agDegisti, 800)); addEventListener('offline', agDegisti);
  const dene = () => calan?.play().catch((e) => { if (e.name === 'NotAllowedError') addEventListener('pointerdown', () => dene(), { once: true }); });
  sesOz.addEventListener('ended', () => { if (ozNo >= 0) ozCal(ozNo + 1); });
  for (const e of [ses, sesDuz, video, sesOz]) {
    e.addEventListener('playing', () => { if (e !== calan) return; oynuyor = true; hataSay = ozHata = 0; atla = 0; if (e === video) { yaziYaz(ad()); yaziAn = son + 5; } else teypCiz(); }); e.addEventListener('waiting', () => { oynuyor = false; });
    e.addEventListener('error', () => { if (e !== calan) return; oynuyor = false; if (e === sesOz) { bildir(`${ozL[ozNo]?.ad ?? 'Şarkı'} açılamadı.`, 3); if (++ozHata < ozL.length) ozCal(ozNo + 1); else { ozKapat(); cal(); teypCiz(); ciz(false); } return; } if (e === ses && !DUZ && !corsuz.has(k)) { corsuz.add(k); ac = ''; return cal(); } if (agYok()) return agDegisti(); if (hataSay++ < 2) { clearTimeout(yeniden); const a = ac; yeniden = setTimeout(() => { if (ac === a) { ac = ''; cal(); } }, 2500); } else { bildir(`${ad()} şu an çekmiyor${sirada() ? ', sıradakine geçiyorum.' : ', başka kanal dene.'}`, 4); } });
  }
  // çekmeyen kanalı seçen oyuncunun teybi kendiliğinden sıradakine geçer
  let atla = 0; function sirada() { if (izin !== n + k || (n !== 'r' && n !== 't') || atla >= 3) return false; const l = KUME[n].flatMap((x) => x[1]), y = l[(l.indexOf(k) + 1) % l.length], nn = n, eski = ac; atla++; setTimeout(() => { if (ac === eski) sec(nn, y); }, 1500); return true; }
  const ad = () => (n === 'r' ? RADYO[k][0] : n === 't' ? TV[k][0] : n === 'y' ? 'YouTube' : 'Kapalı');
  // YouTube kendi oynatıcısıyla televizyonun camında oynar; herkeste aynı yerden gider
  const yt = Object.assign(document.createElement('div'), { id: 'ytKutu', hidden: true }); document.querySelector('canvas').before(yt); let kisik = 1, uzT = null, kiyiUyu = false, hepT = null, binT = null, otoDur = false, ozBekle = false, sesizDe = false, tvYakin = false, tvUyu = false, ytSon = false, gozAn = -1e9, durduS = null;
  // mobil veride ve bağlantı türünü söylemeyen telefonlarda düşük kalite
  const azVeri = () => { const v = ayar.gVideo ?? 2, c = navigator.connection; return v === 1 || (v === 2 && (!!c?.saveData || c?.type === 'cellular' || (dokun() && !c?.type))); };
  const oyn = ytOynat({ kutu: yt, ortak: () => ({ s: durduS ?? Math.max(0, (simdi() - b) / 1000), durdu: durduS != null }), elde: () => kumElde && !p.hidden, dusuk: azVeri, yaz(s, durdu) { b = Math.round(simdi() - s * 1000); durduS = durdu ? Math.round(s * 10) / 10 : null; otoDur = false; an = Math.max(Date.now(), an + 1); gonder(ytHaber()); } });
  const ytHaber = () => ({ ne: 'sefer', t: 'yayin', n, k, b, an, ...(durduS != null && n === 'y' ? { d: durduS, ...(otoDur ? { o: 1 } : {}) } : {}) });
  // video oynamazken camda kapağı durur
  const kapakT = document.createElement('canvas'); kapakT.width = 512; kapakT.height = 288; const kartD = new THREE.CanvasTexture(kapakT); kartD.colorSpace = THREE.SRGBColorSpace; let kartNe = '';
  function kartCiz() {
    const ne = k + (ytSon ? 1 : 0) + (ayar.gVideo === 0 ? 1 : 0); if (ne === kartNe) return; kartNe = ne; const x = kapakT.getContext('2d'), alt_ = ytSon ? 'Video bitti' : ayar.gVideo === 0 ? 'Görüntü sende kapalı' : '';
    const son_ = () => { if (alt_) { x.fillStyle = '#000a'; x.fillRect(0, 0, 512, 288); x.fillStyle = '#fff'; x.font = '600 26px system-ui'; x.textAlign = 'center'; x.fillText(alt_, 256, 154); } else { x.fillStyle = '#f03'; x.beginPath(); x.roundRect(218, 118, 76, 52, 14); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(246, 130); x.lineTo(246, 158); x.lineTo(270, 144); x.fill(); } kartD.needsUpdate = true; };
    x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, 512, 288); son_(); const r = new Image(); r.crossOrigin = 'anonymous'; r.onload = () => { if (kartNe !== ne) return; x.drawImage(r, 0, 0, 512, 288); son_(); }; r.src = `https://i.ytimg.com/vi/${k}/mqdefault.jpg`;
  }
  // Video televizyonun camına oturur: oynatıcı tuvalin arkasında, camın düştüğü yere yatırılır; cam da saydam çizilir, önünden geçen olta, direk, insan videoyu gerçekten örter. Cam görünmüyorsa (önü kapalı, uzak, arkada) sağ üstte küçük kutuya geçer.
  const cam = ekran.material, delik = new THREE.MeshBasicMaterial({ color: 0, opacity: 0, blending: THREE.NoBlending, fog: false, toneMapped: false });
  let camAn = 0, sorgu = null, sorAn = 0; const tm = new THREE.Matrix4(), olc = new THREE.Matrix4().set(0.001, 0, 0, -0.32, 0, -0.001, 0, 0.18, 0, 0, 0, 0, 0, 0, 0, 1), boy = new THREE.Matrix4(), nok = new THREE.Vector4();
  ekran.renderOrder = 1; // camın önü açık mı: ekran, katı parçaların sonunda çizilir ve ekran kartına "bir noktası göründü mü" diye sorulur
  ekran.onBeforeRender = (c, s, kam) => { gorAn = performance.now(); if (n !== 'y' || sorgu || !kam.isPerspectiveCamera || s.overrideMaterial || c.getRenderTarget()) return; const g = c.getContext(); sorgu = { q: g.createQuery(), g, acik: true }; g.beginQuery(g.ANY_SAMPLES_PASSED, sorgu.q); };
  ekran.onAfterRender = () => { if (sorgu?.acik) { sorgu.g.endQuery(sorgu.g.ANY_SAMPLES_PASSED); sorgu.acik = false; } };
  // kumanda elimdeyken televizyona doğru eğilip bakarım: ekran, kumandadan ve listeden kalan yere sığar
  let yak = 0, yakAn = 0, penG = 0, penAn = 0; const yP = new THREE.Vector3(), yQ = new THREE.Quaternion(), yT = new THREE.Quaternion();
  function yaklas(kam) {
    const t = performance.now() / 1000, dt = Math.min(0.05, t - yakAn); yakAn = t; const h = kumElde && !p.hidden ? 1 : 0; if (!h && !yak) return; yak = h ? Math.min(1, yak + dt / 0.45) : Math.max(0, yak - dt / 0.35);
    if (h && t - penAn > 0.2) { penAn = t; const r = p.getBoundingClientRect(); penG = Math.min(0.5, (r.width + 16) / innerWidth); }
    const e = yak * yak * (3 - 2 * yak), ty = Math.tan(kam.fov * Math.PI / 360), tx = ty * kam.aspect, kal = 1 - penG, d = Math.max(0.235 / ty, 0.365 / (tx * kal)); tekne.updateWorldMatrix(true, false);
    yP.set(penG * tx * d, 0.004, d + 0.024).applyEuler(tv.rotation).add(tv.position); tekne.localToWorld(yP); kam.position.lerp(yP, e); tekne.getWorldQuaternion(yT); yQ.setFromEuler(tv.rotation); kam.quaternion.slerp(yT.multiply(yQ), e);
  }
  // YouTube ana sayfası da televizyonun camındadır: aynı dönüşümle ekranın üstüne yatar
  function evKoy(kam) {
    if (!p.classList.contains('ev') || p.hidden) return; const W = innerWidth, H = innerHeight; kam.updateMatrixWorld(); ekran.updateWorldMatrix(true, false);
    tm.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse).multiply(ekran.matrixWorld).multiply(olc); boy.set(W / 2, 0, 0, W / 2, 0, -H / 2, 0, H / 2, 0, 0, 0, 0, 0, 0, 0, 1); tm.premultiply(boy);
    let on = true; for (const [x, y] of [[0, 0], [640, 0], [0, 360], [640, 360]]) if (nok.set(x, y, 0, 1).applyMatrix4(tm).w < 0.05) on = false;
    const w = tm.elements[15]; tm.elements[10] = w; sc.style.transform = on ? `matrix3d(${tm.elements.map((v) => +(v / w).toFixed(7)).join()})` : 'none'; sc.style.opacity = on ? 1 : 0;
  }
  let oyunT = null, oyunAc = null; // televizyondaki oyun konsolu: görüntüsü ve başlatanı (salon.js)
  function ekranaKoy(kam) {
    yaklas(kam); kumandaKoy(kam); evKoy(kam);
    if (n !== 'y' && !yt.classList.contains('tvde')) return; const an = performance.now();
    if (sorgu && !sorgu.acik && sorgu.g.getQueryParameter(sorgu.q, sorgu.g.QUERY_RESULT_AVAILABLE)) { if (sorgu.g.getQueryParameter(sorgu.q, sorgu.g.QUERY_RESULT)) camAn = an; sorgu.g.deleteQuery(sorgu.q); sorgu = null; }
    const W = innerWidth, H = innerHeight; kam.updateMatrixWorld(); ekran.updateWorldMatrix(true, false);
    tm.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse).multiply(ekran.matrixWorld).multiply(olc); boy.set(W / 2, 0, 0, W / 2, 0, -H / 2, 0, H / 2, 0, 0, 0, 0, 0, 0, 0, 1); tm.premultiply(boy);
    let on = true, sol = 1e9, sag = -1e9; for (const [x, y] of [[0, 0], [640, 0], [0, 360], [640, 360]]) { nok.set(x, y, 0, 1).applyMatrix4(tm); if (nok.w < 0.05) { on = false; break; } sol = Math.min(sol, nok.x / nok.w); sag = Math.max(sag, nok.x / nok.w); }
    const gorur = on && an - camAn < 350 && sag - sol > Math.max(36, W * 0.05) * (yt.classList.contains('tvde') ? 0.85 : 1) && sag > 20 && sol < W - 20, tvde = gorur && !yt.hidden && oyn.durum.geldi && !oyn.durum.uyku; if (gorur) gozAn = an;
    if (tvde !== yt.classList.contains('tvde')) { yt.classList.toggle('tvde', tvde); ekran.material = tvde ? delik : cam; if (!tvde) yt.style.transform = ''; }
    tm.elements[10] = 1; // tersi olmayan dönüşümü tarayıcı çizmez
    if (tvde) yt.style.transform = `matrix3d(${tm.elements.map((v) => +v.toFixed(7)).join()})`;
  }
  function ytKapat() { oyn.kapat(); yt.classList.remove('tvde'); ekran.material = cam; yt.style.transform = ''; }
  // arama: sonuçlar çocuklara uygun süzülür, yalnız oyunda açılabilen videolar gelir
  let ytL = [], ytSoz = '', ytDurum = ''; const ytBul = new Map(), coz = (s) => { const a = document.createElement('textarea'); a.innerHTML = String(s); return a.value.slice(0, 90); };
  async function ytAra(w) {
    const a = w.toLocaleLowerCase('tr'); if (ytBul.has(a)) { ytL = ytBul.get(a); ytDurum = ''; return ciz(); }
    ytDurum = 'Aranıyor…'; ciz();
    try {
      const c = await fetch('https://www.googleapis.com/youtube/v3/search?' + new URLSearchParams({ part: 'snippet', type: 'video', maxResults: 8, safeSearch: 'strict', videoEmbeddable: 'true', regionCode: 'TR', relevanceLanguage: 'tr', q: w, key: YT_ANAHTAR }), { signal: AbortSignal.timeout(9000) });
      if (!c.ok) throw c.status; const v = await c.json(); if (w !== ytSoz) return;
      ytL = (v.items ?? []).filter((x) => ytNo(x.id?.videoId ?? '')).map((x) => ({ no: x.id.videoId, ad: coz(x.snippet?.title ?? ''), kanal: coz(x.snippet?.channelTitle ?? '') })); ytBul.set(a, ytL); ytDurum = ytL.length ? '' : 'Uygun video bulunamadı, başka söz dene.';
    } catch (h) { ytL = []; ytDurum = h === 403 || h === 429 ? 'Bugünkü arama hakkı doldu. Bağlantı yapıştırabilirsin.' : 'Aranamadı, internetine bak.'; }
    if (!p.hidden) ciz();
  }
  // hazır liste: seçilmiş kanalların son ve en sevilen videoları (ytliste.js). Yazdıkça süzülür, sayfadan çıkılmaz.
  const duzYazi = (s) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, ''), EK = { Müzik: 'sarki turku klip konser muzik', Balık: 'balik avi olta sazan', Doğa: 'belgesel hayvan doga koy', Bilim: 'bilim uzay teknoloji', Çocuk: 'cizgi film cocuk masal', Spor: 'mac futbol gol ozet spor', Kültür: 'eski nostalji sanat kultur', Yemek: 'yemek tarif mutfak tatli' };
  let liste0 = null, kume = 'Öneri'; const KUMELER = ['Öneri', ...new Set(YTKANAL.map((x) => x[1]))];
  const hazirL = () => liste0 ??= YTLISTE.map(([no, ad, k]) => ({ no, ad, k, kanal: YTKANAL[k][0], ne: YTKANAL[k][1], b: duzYazi(ad), s: duzYazi(ad + ' ' + YTKANAL[k].join(' ')) + ' ' + (EK[YTKANAL[k][1]] ?? '') }));
  function oneri() { const g = Math.floor(Date.now() / 864e5), say = {}; return hazirL().filter((v) => kume === 'Öneri' || v.ne === kume).map((v) => { const i = say[v.k] = (say[v.k] ?? -1) + 1; return [((i * 7 + g * 5 + v.k * 3) % 31) + v.k / 40, v]; }).sort((a, b) => a[0] - b[0]).slice(0, 48).map((x) => x[1]); }
  const BALIKLAR = /cipura|levrek|lufer|cinakop|palamut|istavrit|mercan|sargoz|kefal|karagoz|kalamar|ahtapot|uskumru|kolyos|kofana|torik|akya|lahos|orfoz|mirmir|izmarit|barbun|mezgit|turna|sazan|somon|alabalik|zargana|melanur|sinarit|lambuka|orkinos|olta|takim|kursun|misina|kamis|makine|yem\b|balik/;
  function hazirAra(w) { const l = duzYazi(w).split(/[^a-z0-9]+/).filter((x) => x.length > 1); if (!l.length) return oneri(); return hazirL().map((v) => { let p = 0, n = 0; for (const x of l) if (v.s.includes(x)) { n++; p += (v.b.includes(x) ? 2 : 1) + (new RegExp('(^|[^a-z0-9])' + x).test(v.s) ? 1 : 0); } return [n === l.length ? p + 100 : n > 1 ? p : 0, v]; }).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 48).map((x) => x[1]); }

  function sec(nn, kk) { // bu oyuncu seçti
    usbCek(); izin = nn + kk; if (nn && ayar.yayinBende === 0) { ayar.yayinBende = 1; sakla(); }
    if (nn === n && kk === k && ac) { if (calan || nn === 'y') return; ac = ''; } else { n = nn; k = kk; if (nn === 't') try { localStorage.setItem('balik-tvson', kk); } catch { /* gizli pencere */ } an = Math.max(Date.now(), an + 1); b = nn === 'y' ? Math.round(simdi()) : an; durduS = null; otoDur = false; gonder(ytHaber()); }
    hataSay = 0; cal(); teypCiz(); ciz(false); olay?.(n, k, true); if (nn && agYok()) bildir('İnternet yok. Bağlantı gelince kendiliğinden açılır.', 4); else if (nn === 'y') bildir(ayar.gVideo === 0 ? 'Televizyon görüntüsü sende kapalı. Ayarlar, Ses bölümünden açabilirsin.' : 'YouTube televizyonda açıldı. Reklam çıkarsa ekrandaki “Reklamı geç” düğmesine bas.', 4);
  }

  // ---------- pencere ----------
  const p = Object.assign(document.createElement('div'), { id: 'yayinPen', hidden: true }), bas = document.createElement('div'), sc = document.createElement('div'), alt = document.createElement('div'); bas.className = 'bas'; sc.className = 'sec'; alt.className = 'alt'; const km = document.createElement('div'); km.className = 'kmd'; p.append(km, bas, sc, alt); document.body.append(p);
  let sekme = 'r', nerede = '', usbT = 0, uzB = null; const kumeNo = {}; const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
  const dugme = (ic, is, sinif = '') => { const d = el('button', { className: sinif }); d.innerHTML = ic; d.onclick = () => { d.blur(); is(); }; return d; };
  // ---------- kumanda ----------
  const SIRA = KUME.t.flatMap((x) => x[1]), kanalNo = (id) => SIRA.indexOf(id) + 1; let zapK = '', zapT = 0, no = '', noT = 0, sonSes = 1;
  const osd = (s, sn = 2.5) => { yaziNe = ''; yaziYaz(s); yaziAn = son + sn; };
  const sonKanal = () => { try { const v = localStorage.getItem('balik-tvson'); if (TV[v]) return v; } catch { /* gizli pencere */ } return 'trt1'; };
  function kanalaGec(id, sn = 500) { zapK = id; osd(kanalNo(id) + '  ' + TV[id][0], 4); clearTimeout(zapT); zapT = setTimeout(() => { zapK = ''; acildi('t', id); sec('t', id); }, sn); }
  const zap = (d) => { const s = zapK || (n === 't' ? k : sonKanal()), i = SIRA.indexOf(s); kanalaGec(n === 't' || zapK ? SIRA[(i + d + SIRA.length) % SIRA.length] : s); };
  function rakam(r) { no = (no + r).slice(-2); osd(no + (no.length < 2 ? ' –' : '')); clearTimeout(noT); noT = setTimeout(() => { const id = SIRA[+no - 1]; no = ''; if (id) kanalaGec(id, 0); else osd('Bu numarada kanal yok'); }, no.length > 1 ? 350 : 1300); }
  function sesAyar(d) { const v = ayar.sesYayin ?? 1; ayar.sesYayin = d ? Math.min(1.5, Math.max(0, Math.round((v + d) * 20) / 20)) : v > 0 ? (sonSes = v, 0) : sonSes; sakla(); osd(ayar.sesYayin ? 'Ses ' + Math.round(ayar.sesYayin * 20) : 'Sessiz'); const g = alt.querySelector('input'); if (g) g.value = ayar.sesYayin; }
  const liste = (v) => { p.classList.toggle('sade', !v); if (!v) p.odak = p.querySelector('.kmd .h3'); p.classList.toggle('ev', !!v && nerede === 't' && sekme === 'y'); penAn = 0; if (!p.classList.contains('ev')) sc.style.transform = sc.style.opacity = ''; };
  // kumandanın halkası: ekrandaki listede gezer; yayın açıkken yukarı aşağı kanal, sağ sol ses
  function gez(dx, dy) {
    const l = [...sc.querySelectorAll('button,input')], ev = !p.classList.contains('sade'); if (!ev || !l.length) return dy ? zap(-dy) : sesAyar(dx * 0.1);
    let o = l.find((x) => x.classList.contains('imle')); if (!o) o = l.find((x) => x.classList.contains('on')) ?? l[0]; else { const r = o.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2; let en = null, pu = 1e9; for (const n of l) { if (n === o) continue; const q = n.getBoundingClientRect(), x = q.left + q.width / 2 - ox, y = q.top + q.height / 2 - oy, i = x * dx + y * dy, yan = dy ? Math.max(0, q.left - ox, ox - q.right) : Math.max(0, q.top - oy, oy - q.bottom); if (i < 6 || (dx && yan)) continue; if (i + yan * 0.5 < pu) { pu = i + yan * 0.5; en = n; } } o = en ?? o; }
    for (const x of l) x.classList.toggle('imle', x === o); o.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function tamam() { if (p.classList.contains('sade')) return n === 'y' ? evAc() : liste(true); const o = sc.querySelector('.imle'); if (!o) return gez(0, 1); if (o.tagName === 'INPUT') o.focus(); else o.click(); }
  function evAc() { sekme = 'y'; ytDurum = ''; liste(true); ciz(false); p.odak = sc.querySelector('.izg button'); }
  p.geri = () => { if (!p.classList.contains('ev') || !(ytSoz || kume !== 'Öneri')) return false; geriGit(); return true; };
  const geriGit = () => { if (p.classList.contains('sade') && n === 'y') return evAc(); if (p.classList.contains('ev') && !ytSoz && kume === 'Öneri') return kapat(); if (p.classList.contains('ev') && (ytSoz || kume !== 'Öneri')) { ytSoz = ''; kume = 'Öneri'; ytL = []; ytDurum = ''; return ciz(false); } if (!p.classList.contains('sade') && n) { if (n === 't') sekme = 't'; return liste(false); } kapat(); };
  function kumandaCiz() {
    const t = (yazi, is, sinif = '', baslik = yazi) => { const d = el('button', { className: sinif, textContent: yazi, title: baslik }); d.setAttribute('aria-label', baslik); d.onclick = () => { d.blur(); S.secim(); is(); }; return d; };
    const renk = (r, i, ad) => t('', () => { sekme = 't'; kumeNo.t = 1 + i; liste(true); ciz(false); }, 'rnk ' + r, ad);
    km.replaceChildren(el('div', { className: 'iki' }, t('⏻', () => { if (n === 't' || n === 'y') { sec('', ''); if (sekme === 'y') { sekme = 't'; liste(false); } } else kanalaGec(sonKanal(), 0); ciz(false); }, 'guc', 'Televizyonu aç, kapat'), t('⇥', geriGit, 'uc', 'Önceki sayfa')),
      el('div', { className: 'iki' }, t('YouTube', evAc, 'yt1'), t('LİSTE', () => { const a = p.classList.contains('sade') || sekme !== 't'; sekme = 't'; liste(a); ciz(false); }, 'lst', 'Kanal listesini aç, kapat')),
      el('div', { className: 'rakam' }, ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => t(String(r), () => rakam(r))), el('span'), t('0', () => rakam(0)), el('span')),
      el('div', { className: 'halka' }, t('▲', () => gez(0, -1), 'h1', 'Yukarı'), t('◀', () => gez(-1, 0), 'h2', 'Sola'), t('OK', tamam, 'h3', 'Seç'), t('▶', () => gez(1, 0), 'h4', 'Sağa'), t('▼', () => gez(0, 1), 'h5', 'Aşağı')),
      el('div', { className: 'iki kck' }, t('GERİ', geriGit, '', 'Geri'), t('ÇIK', () => kapat(), '', 'Kumandayı bırak')),
      el('div', { className: 'uc3' }, el('div', { className: 'kol' }, t('+', () => sesAyar(0.1), '', 'Sesi aç'), 'SES', t('−', () => sesAyar(-0.1), '', 'Sesi kıs')), t('🔇', () => sesAyar(0), 'sus', 'Sustur'), el('div', { className: 'kol' }, t('▴', () => zap(1), '', 'Sonraki kanal'), 'KANAL', t('▾', () => zap(-1), '', 'Önceki kanal'))),
      el('div', { className: 'dort' }, renk('k', 0, 'Haber kanalları'), renk('y', 2, 'Spor kanalları'), renk('s', 3, 'Çocuk kanalları'), renk('m', 5, 'Belgesel ve müzik')), el('b', { textContent: 'TOSHIBA' }));
  }
  addEventListener('keydown', (e) => { if (p.hidden || nerede !== 't' || /INPUT|TEXTAREA/.test(document.activeElement?.tagName) && document.activeElement.type !== 'range') return; const r = /^(?:Digit|Numpad)(\d)$/.exec(e.code), is = r ? () => rakam(+r[1]) : { PageUp: () => zap(1), PageDown: () => zap(-1), KeyM: () => sesAyar(0), ArrowUp: () => gez(0, -1), ArrowDown: () => gez(0, 1), ArrowLeft: () => gez(-1, 0), ArrowRight: () => gez(1, 0), Enter: tamam, Backspace: geriGit }[e.code]; if (!is) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat || !r) is(); }, true);
  function ciz(odak = true) {
    const eskiOd = !odak && p.querySelector('.sec .kolodak, .alt .kolodak')?.textContent; // kolla seçince çerçeve seçilenin üstünde kalır
    if (p.hidden) return;
    // radyo yalnız radyodan, televizyon ve YouTube yalnız televizyondan seçilir; uzaktan yalnız ses ve "bende kapat"
    bas.replaceChildren(...(nerede === 'r' ? [['r', 'ses', 'Radyo']] : nerede === 't' ? [['t', 'tv', 'Televizyon'], ['y', 'oynat', 'YouTube'], ['o', 'oyun', 'Oyun']] : [['', 'tv', 'Radyo ve televizyon']]).map(([s, sim, yazi]) => dugme((cizim(sim) ?? '') + `<span>${yazi}</span>`, () => { if (s === 'o') { kapat(); if (n === 't' || n === 'y') sec('', ''); return oyunAc?.(); } sekme = s; S.secim(); if (nerede === 't' && s === 'y') return evAc(); if (s) liste(true); ciz(false); }, s === sekme ? 'on' : '')), dugme(cizim('carpi') + '<span class="gz">Kapat</span>', kapat, 'kapat'));
    if (!nerede) sc.replaceChildren(el('div', { className: 'yt' }, el('p', { textContent: n ? 'Kanalı değiştirmek için kamaraya gir; radyo solda, televizyon sağda.' : 'Kamaraya gir: soldaki radyodan radyo, sağdaki televizyondan televizyon ve YouTube açılır.' })));
    else if (sekme === 'y') {
      const izg = el('div', { className: 'izg' }), kum = el('div', { className: 'kume' }), dok = (l, yakin) => { const bos = !l.length && yakin, bal = bos && BALIKLAR.test(duzYazi(ytSoz)); if (bos) l = hazirL().filter((v) => v.ne === (bal ? 'Balık' : 'Doğa') || (!bal && v.ne === 'Bilim')).sort((x, y) => y.k - x.k).slice(0, 24); izg.replaceChildren(...(bos ? [el('p', { textContent: `“${ytSoz}” için hazır video yok. ${bal ? 'Balık videolarından' : 'Şunlardan'} seçebilir ya da bir video bağlantısı yapıştırabilirsin.` })] : []), ...(l.length ? l.map((v) => { const d = dugme('<img alt="" loading="lazy"><span></span>', () => { S.secim(); sec('y', v.no); liste(false); }, n === 'y' && k === v.no ? 'on' : ''); d.firstChild.src = `https://i.ytimg.com/vi/${v.no}/mqdefault.jpg`; d.lastChild.append(v.ad, el('small', { textContent: v.kanal })); return d; }) : [el('p', { textContent: ytDurum })])); };
      const g = el('input', { type: 'search', placeholder: 'Ara', autocomplete: 'off', enterKeyHint: 'search', maxLength: 200, value: ytSoz }), suz = () => dok(ytL.length ? ytL : ytDurum ? [] : hazirAra(ytSoz), !ytDurum), oku = () => { const w = g.value.trim(), no = ytNo(w); if (!w) { ytSoz = ''; ytL = []; ytDurum = ''; return suz(); } if (no && /[/.]/.test(w)) { ytDurum = ytSoz = ''; g.blur(); sec('y', no); return liste(false); } ytSoz = w; g.blur(); if (YT_ANAHTAR) ytAra(w); else suz(); };
      g.oninput = () => { if (/[/.]\S{8}/.test(g.value)) return; ytSoz = g.value.trim(); ytL = []; ytDurum = ''; suz(); }; g.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') oku(); if (e.key === 'ArrowDown') { g.blur(); gez(0, 1); e.preventDefault(); } if (e.key === 'Escape') kapat(); };
      kum.append(...KUMELER.map((x) => dugme(`<span>${x}</span>`, () => { kume = x; ytSoz = ''; ytL = []; ytDurum = ''; S.secim(); ciz(false); }, x === kume && !ytSoz ? 'on' : '')));
      const kay = sc.querySelector('.izg')?.scrollTop ?? 0; suz(); sc.replaceChildren(el('div', { className: 'ytbas' }, Object.assign(el('b', { className: 'ytlogo' }), { innerHTML: '<svg viewBox="0 0 28 20"><rect width="28" height="20" rx="5.5" fill="#f03"/><path d="M11 5.6v8.8l7.6-4.4z" fill="#fff"/></svg>YouTube' }), g, dugme('<span>Ara</span>', oku, 'ara')), kum, izg); if (!odak && !ytSoz) izg.scrollTop = kay;
    } else { const h = sekme, kl = [['Sık açılan', sikca(h)], ...KUME[h]], kn = kumeNo[h] ?? Math.max(0, n === h ? kl.findIndex((x) => x[1].includes(k)) : 0), t = h === 'r' ? RADYO : TV; sc.replaceChildren(el('div', { className: 'kume' }, ...kl.map(([ad], i) => dugme(`<span>${ad}</span>`, () => { kumeNo[h] = i; S.secim(); ciz(false); }, i === kn ? 'on' : ''))), ...kl[kn][1].map((id) => [id, t[id]]).map(([id, [yazi, tur, , renk]]) => ((s) => dugme(`<i style="background:${renk}"></i><span>${yazi}<small>${s === 't' ? kanalNo(id) + ' · ' : ''}${tur}</small></span>`, () => { S.secim(); acildi(s, id); sec(s, id); if (s === 't') { liste(false); p.odak = km.querySelector('.kol:last-child button'); } }, n === s && k === id ? 'on' : ''))(sekme))); const kd = sc.querySelector('.kume'), ko = kd.querySelector('.on'); if (ko) kd.scrollLeft = ko.offsetLeft - kd.offsetLeft - kd.clientWidth / 2 + ko.offsetWidth / 2; }
    const v = el('input', { type: 'range', min: 0, max: 1.5, step: 0.05, value: ayar.sesYayin ?? 1, title: 'Yayın sesi' }); v.oninput = () => { ayar.sesYayin = +v.value; sakla(); };
    const bende = ayar.yayinBende !== 0; alt.replaceChildren(el('span', { className: 'ne', textContent: ozNo >= 0 ? `Teypte: ${ozL[ozNo].ad}` : uz ? `${oda().kisiler.find((x) => x.id === uz.kim)?.ad ?? 'Arkadaşın'} çalıyor: ${uz.ad}${!bende ? ' (sende kapalı)' : muzik.bagli ? '' : muzik.deneme > 3 ? ' (sana ulaşmıyor)' : ' (bağlanıyor)'}` : n ? `Teknede: ${ad()}${!bende ? ' (sende kapalı)' : agYok() ? ' (internet bekleniyor)' : ''}` : 'Teknede yayın yok' }), v);
    if (ozNo >= 0) alt.append(dugme('<span>Sonraki</span>', () => ozCal(ozNo + 1)), dugme('<span>USB’yi çıkar</span>', () => { ozKapat(); cal(); teypCiz(); ciz(false); }));
    else if (uz) alt.append(dugme(`<span>${bende ? 'Bende kapat' : 'Bende aç'}</span>`, () => { ayar.yayinBende = bende ? 0 : 1; sakla(); if (bende) dur(); teypCiz(); ciz(false); }), dugme('<span>USB’yi çıkar</span>', () => { usbCek(); cal(); teypCiz(); ciz(false); }));
    else if (n) alt.append(dugme(`<span>${bende ? 'Bende kapat' : 'Bende aç'}</span>`, () => { ayar.yayinBende = bende ? 0 : 1; sakla(); if (bende) dur(); else { izin = n + k; ac = ''; cal(); } ciz(false); }), ...(nerede ? [dugme('<span>Herkeste kapat</span>', () => sec('', ''))] : []));
    p.odak = odak ? sc.querySelector('.on') ?? sc.querySelector('button') : (eskiOd && [...p.querySelectorAll('button')].find((b) => b.textContent === eskiOd)) || bas.querySelector('.on');
  }
  const kapat = () => { p.hidden = true; kumElde = false; p.classList.remove('ev'); sc.style.transform = sc.style.opacity = ''; };
  addEventListener('keydown', (e) => { if (!p.hidden && e.code === 'Escape') kapat(); }, true);

  // tekneden inen duymaz: iki buçuk adımda söner. Teknede kimse kalmayınca video ve USB durur, biri binince kaldığı yerden sürer.
  function kiyiBak(t, kiyi, giriste) {
    const uzakta = !!kiyi && kiyi.m > 2.5, sahipsiz = !!kiyi?.hepsi;
    if (!uzakta) { uzT = null; if (kiyiUyu) { kiyiUyu = false; if (!calan) { ac = ''; cal(); } } } else { uzT ??= t; if (t - uzT > 6 && calan && !usbda()) { dur(); kiyiUyu = true; } }
    if (!sahipsiz) { hepT = null; binT ??= t; } else { hepT ??= t; binT = null; } const dursun = sahipsiz && t - hepT > 3;
    if (ozNo < 0) ozBekle = false; else if (dursun && !ozBekle) { ozBekle = true; oynuyor = false; sesOz.pause(); sesPay?.pause(); } else if (ozBekle && !sahipsiz) { ozBekle = false; dene(); sesPay?.play().catch(() => {}); }
    if (n !== 'y' || giriste) return uzakta; const s = Math.max(0, (simdi() - b) / 1000), { sure, canli } = oyn.durum;
    if (dursun && (kiyi.ilk || t - hepT > 5) && durduS == null && !ytSon && !canli && !(sure && s > sure - 2)) { durduS = Math.round(s * 10) / 10; otoDur = true; an = Math.max(Date.now(), an + 1); gonder(ytHaber()); }
    else if (!sahipsiz && otoDur && durduS != null && (!kiyi || kiyi.ilk || t - binT > 2)) { b = Math.round(simdi() - durduS * 1000); durduS = null; otoDur = false; an = Math.max(Date.now(), an + 1); gonder(ytHaber()); }
    return uzakta;
  }
  return {
    oyun: (t) => { oyunT = t; }, set oyunAc(f) { oyunAc = f; },
    ac(s) { if (!p.hidden) return kapat(); if (s === 't' && oyunT) return void bildir('Televizyonda oyun oynanıyor.', 2.5); nerede = s ?? ''; kumElde = nerede === 't'; p.classList.toggle('tv', kumElde); liste(true); if (kumElde) kumandaCiz(); sekme = s === 't' && n === 'y' ? 'y' : nerede; if (sekme === 'y') liste(false); p.hidden = false; ciz(); }, kapat, ekranaKoy, get bakiyor() { return yak > 0.25; }, get acik() { return !p.hidden; }, get durum() { return { n, k, oynuyor, calan: !!calan, gur: calan ? yol.get(calan)?.acik() ?? null : 0 }; }, video, ses, sec, usb: { l: ozL, cal: ozCal, sec: ozSec, get no() { return ozNo; } }, get yuksek() { return !!calan && oynuyor && duzey > 0.3; },
    haber: () => ytHaber(), usbHaber, get yt() { return { ...oyn.durum, d: durduS, son: ytSon, hedef: durduS ?? (simdi() - b) / 1000, az: yt.classList.contains('az') }; }, usbGeldi, muzik,
    geldi(v, kim) { if (!gecerli(v) || v.an <= an) return; if (ozNo >= 0 && v.n && v.an > uAn) ozKapat(); /* eski sürümdeki arkadaş kanal açtı: USB çıkar */ const e = n + k; n = v.n; k = v.k; b = v.b; an = v.an; hataSay = 0; durduS = n === 'y' && Number.isFinite(v.d) && v.d >= 0 ? v.d : null; otoDur = durduS != null && v.o === 1; if (e === n + k) { if (n === 'y' && ytSon) { ac = ''; cal(); ciz(false); } return; } cal(); teypCiz(); ciz(false); if (kim) bildir(n ? `${kim} ${n === 'r' ? 'teypte' : n === 't' ? 'televizyonda' : ''} ${ad()} açtı.${(n === 't' || n === 'y') && dokun() ? ' İzlemek için televizyona yaklaş.' : ''}`.replace('  ', ' ') : `${kim} yayını kapattı.`, 3.5); olay?.(n, k, false); },
    // yer: oyuncunun yeri; baktığı eşya: 'r' teyp, 't' televizyon
    yakin(yer, yaw) { let en = 0.8, kim = null; for (const [s, e] of [['r', TEYP], ['t', EKRAN]]) { const dx = e.x - yer.x, dz = e.z - yer.z, m = Math.hypot(dx, dz); const k = (dx * -Math.sin(yaw) + dz * -Math.cos(yaw)) / m; if (m < 2.2 && yer.z > -2.95 && k > en) { en = k; kim = s; } } return kim; },
    guncelle(t, yer, giriste, kiyi = null) { // giriş ekranında susar; kiyi: { m: tekneye uzaklık, hepsi: herkes kıyıda, ilk }
      if (yeniKare && ekran.material.map === vd) { yeniKare = false; if (yakinMi && performance.now() - gorAn < 150 && (seviye() > 3 || kareSay++ % 2)) vd.needsUpdate = true; }
      if (Math.abs(t - son) < 0.066) return; const adim = Math.min(0.3, Math.abs(t - son)); son = t; const uzakta = kiyiBak(t, kiyi, giriste), kisH = yayinKis(); kisik += (kisH - kisik) * (1 - Math.exp(-adim / (kisH < kisik ? 0.12 : 0.9))); // konuşma başlayınca çabuk kısılır, bitince yavaşça döner
      if (t - usbT > 0.5) { usbT = t; usbBak(); if (uz && !p.hidden && muzik.bagli !== uzB) { uzB = muzik.bagli; ciz(false); } }
      const e = (n === 't' || n === 'y') && !usbda() ? EKRAN : TEYP, m = Math.hypot(yer.x - e.x, yer.z - e.z), v0 = (giriste || uzakta ? 0 : kisik * (kiyi ? 1 - kiyi.m / 2.5 : 1)) * (ayar.sesYayin ?? 1) * 0.5, v = v0 / (1 + (m / 6) ** 1.4), yl = calan && yol.get(calan);
      duzey = calan ? Math.min(1, v * 1.15) : 0;
      if (calan) { if (yl) { if (oynuyor) { yl.acik(); if (yl.rms > 0.004) ort += (yl.rms - ort) * 0.012; } yl.kat = v0 * 1.2 * Math.min(2.4, Math.max(0.55, 0.15 / ort)); } else calan.volume = duzey; if (!usbda() && !oynuyor && ac && hataSay < 3 && t > tara) { tara = t + 0.24; cizirti(v * 0.5); } }
      const gor = yer.z > -3.1 && m < 13;
      // başından ayrılınca video durur ve inmez, dönünce herkesin olduğu yerden sürer
      if (n === 'y' && !usbda() && ac && ayar.yayinBende !== 0) { const ya = !oyunT && !giriste && !uzakta && !yer.kat && (performance.now() - gozAn < 5000 || (m < 3.5 && yer.z > -3.1)); kartCiz(); if (ayar.gVideo === 0) { if (!yt.hidden) ytKapat(); } else if (yt.hidden) { if (ya && !ytSon) oyn.ac(k); } else { oyn.kare(ya, Math.round(v * 100)); if (oyn.durum.sessiz && ya && oyn.durum.hal === 1 && !sesizDe) { sesizDe = true; bildir(dokun() ? 'Videonun sesi için ekrana bir kez dokun.' : 'Videonun sesi için klavyede bir tuşa ya da fareye bir kez bas.', 5); } if (oyn.hata) { bildir('Bu video oyunda açılmıyor. Başka bir video seç.', 4); ytSon = true; ytKapat(); kartCiz(); } else if (oyn.bitti) { ytSon = true; ac = ''; ytKapat(); kartCiz(); } } }
      tvYakin = !giriste && !yer.kat && yer.z > -3.1 && m < (tvYakin ? 8 : 7); if (n === 't' && dokun() && !usbda() && ayar.yayinBende !== 0) { if (tvYakin) { uzakAn = t; if (tvUyu) { ac = ''; cal(); } } else if (calan === video && t - uzakAn > 8) { dur(); tvUyu = true; ac = n + k; } }
      if (n === 't' && ayar.gVideo === 0 && calan === video) { ac = ''; dur(); cal(); }
      if (oyunT) ekranMalz(oyunT); else if (n === 't' && !usbda() && !kiyiUyu && ayar.yayinBende !== 0) { if (oynuyor && calan === video && video.videoWidth) { ekranMalz(vd); yakinMi = gor; if (!kareli && gor && t - cizAn > (seviye() <= 3 ? 0.13 : 0.066)) { cizAn = t; vd.needsUpdate = true; } } else { ekranMalz(kd); if (gor && t - cizAn > 0.09) { cizAn = t; karla(); } } } else ekranMalz(n === 'y' && !usbda() && ayar.yayinBende !== 0 ? kartD : null);
      isik.visible = n !== 't' && n !== 'y' && !oyunT; if ((n === 'r' || usbda()) && oynuyor && gor && m < 5 && seviye() > 3 && t - cizAn > 0.2) { cizAn = t; teypCiz(yl ? Math.min(1, yl.acik() * 1.6) : Math.abs(Math.sin(t * 11)) * (0.4 + Math.random() * 0.6)); } // hoparlör gerçek müzikle titrer
      const gc = Math.min(1, geceDolgu.value / 0.3); on.emissiveIntensity = n === 'r' || n === 'y' || usbda() ? 0.25 + gc * 0.9 : 0; yazi.visible = ekran.material.map !== null && t < yaziAn;
      hale.visible = n === 't' && gc > 0.1 && ekran.material.map !== null && gor;
      if (hale.visible) { if (t - isikAn > 0.2) { isikAn = t; if (ekran.material.map === vd) try { kx.drawImage(video, 0, 0, 2, 2); const d = kx.getImageData(0, 0, 2, 2).data; renkO.setRGB((d[0] + d[4] + d[8] + d[12]) / 1020, (d[1] + d[5] + d[9] + d[13]) / 1020, (d[2] + d[6] + d[10] + d[14]) / 1020); } catch { /* okunamaz */ } } hale.material.color.lerp(renkO, 0.35); hale.material.opacity = gc * 0.5; }
    },
  };
}
