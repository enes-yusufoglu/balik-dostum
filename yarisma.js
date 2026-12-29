// Av yarışması: her saatin 05'inde ve 35'inde başlar, 20 dakika sürer. Zamanı saatten çıkar, yalnız aynı teknedeki oyuncular yarışır; tek başınayken yarışma olmaz.
import { TURLER } from './turler.js';
import { para, tl, kucuk } from './para.js';
import { kayit } from './kayit.js';
import { hatirla } from './hatira.js';

const DILIM = 30 * 60e3, KAY = 5 * 60e3, SURE = 20 * 60e3;
const rast = (n) => { const s = Math.sin(n * 91.7 + 47.3) * 43758.5453; return s - Math.floor(s); };
const KOLAY = ['isparoz', 'kupes', 'izmarit', 'istavrit', 'karagoz', 'melanur'].filter((t) => TURLER[t]);
const tamAd = (t) => (TURLER[t]?.ad ?? t).replace(/ \(.*/, '').toLocaleLowerCase('tr'), kg = (x) => x.toFixed(x < 10 ? 2 : 1).replace('.', ',') + ' kg';
const IRI = new Set(['levrek', 'sinarit', 'mercan', 'akya', 'lahoz', 'tranca', 'lambuka', 'lufer', 'eskina', 'minekop', 'avci', 'lipsoz']), puanla = (t) => (IRI.has(t) ? 5 : KOLAY.includes(t) || ['hani', 'sarpa', 'zargana'].includes(t) ? 1 : 3);
const HEDEF = [0.15, 0.2, 0.25, 0.3, 0.4], dk = (ms) => `${Math.floor(ms / 60e3)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
const SIRA = ['iri', 'tur', 'ilk', 'puan', 'tek', 'hedef', 'adet', 'boylu', 'kova']; // sırayla döner; art arda iki yarış birbirine benzemez
const ESKI = ['iri', 'adet', 'kova', 'tek']; // 383'e kadarki sürümler dört türü kendi sırasıyla çeviriyordu
const TUR = {
  tur: { ad: 'En çok çeşit', not: 'Her yeni tür bir sayılır, aynı balık ikinci kez sayılmaz.', yaz: (x) => `${x} tür` },
  ilk: { ad: 'İlk 5 balık', not: 'Beş balığı en önce tutan kazanır.', yaz: (x) => (x >= 5 ? `5 balık, ${dk((6 - x) * SURE)}` : `${x} balık`) },
  puan: { ad: 'Balık puanı', not: 'Kolay balık 1, orta 3, zor balık 5 puan.', yaz: (x) => `${x} puan` },
  hedef: { ad: 'Hedef kilo', not: '', yaz: (x) => `${1000 - Math.round(x)} g fark` },
  boylu: { ad: 'Boylu balık', not: 'Yalnız yasal boydaki balık sayılır.', yaz: (x) => `${x} balık` },
  iri: { ad: 'En iri balık', not: 'Tek balığın kilosu sayılır.', tam: 1.9, yaz: kg },
  adet: { ad: 'En çok balık', not: 'Her balık bir sayılır.', tam: 10, yaz: (x) => `${x} balık`, adet: 1 },
  kova: { ad: 'En ağır kova', not: 'Tuttuklarının toplam kilosu sayılır.', tam: 4.6, yaz: kg },
  tek: { ad: 'Tek tür', not: '', tam: 6, yaz: (x) => `${x} balık`, adet: 1 },
};
const ODUL = [[300, 80], [150, 40], [75, 20]];
const madalya = (n) => { const [a, b] = [['#ffd45c', '#b87a08'], ['#e3ebf0', '#7f929d'], ['#e8a26a', '#8c4c1f']][n] ?? ['#35566a', '#24404f']; return `<svg viewBox="0 0 32 32" width="26" height="26"><path d="M9 1h5l3 9h-5zM23 1h-5l-3 9h5z" fill="#d8433b"/><circle cx="16" cy="20" r="10.5" fill="${b}"/><circle cx="16" cy="19.3" r="9.3" fill="${a}"/><text x="16" y="24" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui" fill="#17303d">${n + 1}</text></svg>`; };
export const KUPA = '<svg viewBox="0 0 32 32" width="22" height="22" class="kp"><path d="M7 6H3c0 6 2 9 6 9M25 6h4c0 6-2 9-6 9" fill="none" stroke="#d99a1c" stroke-width="2.4"/><path d="M7 3h18v8c0 6-4 10-9 10S7 17 7 11z" fill="#ffd166"/><path d="M10 5h3v10c-2-1-3-3-3-5z" fill="#fff" opacity=".55"/><path d="M14.500 20h3v5h-3z" fill="#d99a1c"/><rect x="9" y="25" width="14" height="4" rx="1.500" fill="#8a5a2b"/></svg>';

const stil = document.createElement('style');
stil.textContent = `#yarisPul{display:flex;align-items:center;gap:7px;padding:4px 12px 4px 8px;border-radius:12px;border:1px solid var(--cizgi);background:var(--zemin);color:#fff;font:700 14px system-ui;pointer-events:auto;cursor:pointer;font-variant-numeric:tabular-nums;width:max-content;min-height:32px} #yarisPul[hidden]{display:none} #yarisPul small{font:600 12px system-ui;color:#a9c6d3} #yarisPul.az b{color:#ffb35c}
#yarisPen{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:26;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;padding:16px;border-radius:20px;background:#0b2230f5;color:#fff;font:600 15px system-ui;box-shadow:0 12px 40px #000a} #yarisPen[hidden]{display:none}
#yarisPen .bas{display:flex;align-items:center;gap:12px;margin-bottom:10px} #yarisPen .bas .kp{width:44px;height:44px;flex:none} #yarisPen .bas div{flex:1;font-size:19px;font-weight:700} #yarisPen .bas small{display:block;font:500 13px system-ui;color:#a9c6d3;margin-top:2px} #yarisPen .bas time{font:800 22px system-ui;font-variant-numeric:tabular-nums;color:var(--altin)}
#yarisPen ol{list-style:none;margin:0;padding:0;display:grid;gap:4px} #yarisPen li{display:flex;align-items:center;gap:10px;padding:5px 12px 5px 8px;border-radius:12px;background:#12303f;min-height:36px} #yarisPen li span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} #yarisPen li b{font-variant-numeric:tabular-nums} #yarisPen li i{width:26px;text-align:center;font-style:normal;color:#a9c6d3} #yarisPen li.ben{background:#2f5468;box-shadow:0 0 0 2px var(--altin) inset} #yarisPen li.bot span{color:#c6d9e2;font-weight:500}
#yarisPen .raf{display:flex;justify-content:center;gap:18px;margin:12px 0;padding:8px;border-radius:12px;background:#0f2937} #yarisPen .raf span{display:flex;align-items:center;gap:5px;font-weight:800} #yarisPen button{width:100%;min-height:46px;border:0;border-radius:12px;background:var(--altin);color:var(--koyu);font:700 16px system-ui;cursor:pointer;touch-action:manipulation} #yarisPen button:focus-visible{outline:3px solid #fff;outline-offset:1px}
@media (max-height:480px){#yarisPen{width:min(600px,calc(100vw - 24px));padding:10px 14px} #yarisPen ol{grid-template-columns:1fr 1fr} #yarisPen .raf{margin:7px 0;padding:4px} #yarisPen button{min-height:40px}} body.dokun #yarisPul{padding:2px 9px 2px 6px;font-size:13px} body.perde #yarisPul{visibility:hidden}`;
document.head.append(stil);

export function yarismaKur({ gonder, bildir, S, hazir, digerleri, gunluk = () => [] }) {
  const AD = () => 'balikdostum.yaris.' + (kayit.id ?? ''), simdi = () => Date.now() + (api?.kay ?? 0);
  let v = null, sahip = null, uzak = new Map(), acilis = -1, sonSira = 0, sonYolla = 0, sonCiz = 0, gecti = 0, api = null;
  const sakla = () => { try { localStorage.setItem(AD(), JSON.stringify(v)); } catch { /* gizli pencere */ } };
  const al = () => { if (v && sahip === AD()) return v; sahip = AD(); try { v = JSON.parse(localStorage.getItem(sahip)); } catch { v = null; } if (!v || typeof v !== 'object') v = {}; v.no = +v.no || 0; v.s = +v.s || 0; v.m = Array.isArray(v.m) ? [0, 1, 2].map((i) => +v.m[i] || 0) : [0, 0, 0]; return v; };
  const no = (t = simdi()) => Math.floor((t - KAY) / DILIM), bas = (n) => n * DILIM + KAY, acikMi = (t = simdi()) => t - bas(no(t)) < SURE;
  const yaris = (n) => { const k = SIRA[(n % 9 + 9) % 9], h = k === 'hedef' ? HEDEF[Math.floor(rast(n) * HEDEF.length)] : 0, t = k === 'tek' ? KOLAY[Math.floor(rast(n) * KOLAY.length)] : null; return { k, t, h, ...TUR[k], ...(h ? { ad: `Hedef ${h * 1000} gram`, not: `${h * 1000} grama en yakın balık kazanır.` } : {}), ...(t ? { ad: `En çok ${tamAd(t)}`, not: `Yalnız ${tamAd(t)} sayılır.` } : {}) }; };
  function tablo(n = no()) {
    const g = Math.min(1, (simdi() - bas(n)) / SURE), l = [], kim = digerleri(), var_ = new Set(kim.map((x) => x.id));
    for (const [id, u] of uzak) if (u.no === n && (var_.has(id) || g >= 1)) l.push({ ad: u.ad, s: u.s });
    if (g < 1) for (const x of kim) if (uzak.get(x.id)?.no !== n) l.push({ ad: x.ad, s: 0 });
    for (let i = l.length - 1; i >= 0; i--) if (l.some((x, j) => j !== i && x.ad === l[i].ad && (x.s > l[i].s || (x.s === l[i].s && j < i)))) l.splice(i, 1); // yeniden bağlanan iki kez görünmesin
    l.push({ ad: kayit.kisa || 'Sen', s: al().no === n ? v.s : 0, ben: 1 });
    return l.sort((a, b) => b.s - a.s || (a.ben ? -1 : b.ben ? 1 : 0));
  }
  const siram = (l) => (l.find((x) => x.ben).s > 0 ? l.findIndex((x) => x.ben) + 1 : 0);
  function kapanis() { // biten yarışın ödülü, bir kez; oyuna sonradan girilse de verilir
    const y = al(); if (!y.no || y.od === y.no || simdi() < bas(y.no) + SURE + 4000) return;
    const n = y.no, l = tablo(n), s = siram(l); y.od = n; y.son = { n, s, l: l.slice(0, 6).map((x) => [x.ad, x.s, x.ben ? 1 : x.bot ? 2 : 0]) };
    if (l.filter((x) => x.s > 0).length < 2) { sakla(); return; } // rakip yoksa ödül de yok
    if (s) hatirla.yarisma(s);
    if (s && s <= 3) { y.m[s - 1]++; para.kazan(ODUL[s - 1][0]); para.ogren(ODUL[s - 1][1]); setTimeout(() => { S.para(); bildir(`Yarışma bitti: ${s}. oldun! ${tl(ODUL[s - 1][0])} ödül.`, 6); }, 600); }
    else if (s) bildir(`Yarışma bitti: ${s}. oldun. Birinci ${l[0].ad}.`, 5);
    sakla();
  }
  const pul = document.createElement('div'); pul.id = 'yarisPul'; pul.hidden = true; pul.title = 'Av yarışması'; document.getElementById('sol')?.append(pul);
  const pen = Object.assign(document.createElement('div'), { id: 'yarisPen', hidden: true }); document.body.append(pen);
  const sureYaz = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const kac = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  function ciz() {
    const t = simdi(), n = no(t), ac = acikMi(t), y = yaris(ac ? n : n + 1), son = !ac && al().son, l = ac ? tablo(n) : son ? son.l.map(([ad, s, b]) => ({ ad, s, ben: b === 1, bot: b === 2 })) : [], yy = son ? yaris(son.n) : y;
    const satir = l.slice(0, 7).map((x, i) => `<li class="${x.ben ? 'ben' : x.bot ? 'bot' : ''}">${x.s > 0 && i < 3 ? madalya(i) : `<i>${i + 1}</i>`}<span>${kac(String(x.ad))}</span><b>${x.s > 0 ? yy.yaz(x.s) : '–'}</b></li>`).join('');
    const html = `<div class="bas">${KUPA}<div>${ac ? y.ad : 'Sıradaki: ' + y.ad}<small>${!digerleri().length ? 'Yarışma teknedeki oyuncular arasında olur, arkadaşın gelince başlar.' : ac ? y.not : 'Yarım saatte bir, 20 dakika'}</small></div><time>${sureYaz(ac ? bas(n) + SURE - t : bas(n + 1) - t)}</time></div>${son ? `<small style="display:block;margin:0 0 6px;color:#a9c6d3">Son yarışma: ${yy.ad.toLocaleLowerCase('tr')}</small>` : ''}<ol>${satir}</ol><div class="raf" title="Kazandığın madalyalar">${[0, 1, 2].map((i) => `<span>${madalya(i)}${al().m[i]}</span>`).join('')}</div>`;
    let g = pen.querySelector('.ic'); if (!g) { g = document.createElement('div'); g.className = 'ic'; const b = Object.assign(document.createElement('button'), { textContent: 'Kapat', onclick: kapat }); b.dataset.k = 'tamam'; pen.append(g, b); }
    if (g.innerHTML !== html) g.innerHTML = html;
  }
  function kapat() { pen.hidden = true; }
  const ac = () => { if (!pen.hidden) return kapat(); pen.hidden = false; S.secim(); ciz(); };
  pul.onclick = ac;
  const yolla = () => { sonYolla = simdi(); gonder({ ne: 'sefer', t: 'yaris', no: v.no, s: v.s, k: yaris(v.no).k }); };
  api = {
    // teknedeki skorbord: başlık, süre, sıralama
    tabela() {
      const t = simdi(), n = no(t), acik = acikMi(t), tek = !digerleri().length, y = yaris(acik && !tek ? n : n + 1);
      if (acik && !tek) return { ad: y.ad, alt: y.not, not: y.not, kalan: bas(n) + SURE - t, l: tablo(n).slice(0, 8).map((x) => [String(x.ad), x.s > 0 ? y.yaz(x.s) : '', x.ben ? 1 : 0]) };
      return { ad: 'Bugünün sıralaması', alt: tek ? 'Arkadaşın gelince yarış' : 'Sıradaki: ' + y.ad.toLocaleLowerCase('tr'), not: 'Bugün daha balık yok', kalan: bas(n + 1) - t, bos: 1, l: gunluk().sort((a, b) => b[1] - a[1]).slice(0, 8).map(([ad, kg, ben]) => [String(ad), kg > 0 ? kg.toFixed(1).replace('.', ',') + ' kg' : '', ben]) };
    },
    kay: 0, ac, kapat, get acik() { return !pen.hidden; }, tablo, yaris, get kayit() { return al(); },
    balik(t, kilolar) { // tutulan her balıkta
      const n = no(); if (!acikMi() || !digerleri().length) return; const y = yaris(n), a = al(); if (y.t && y.t !== t) return; if (a.no !== n) { kapanis(); a.no = n; a.s = 0; a.l = []; }
      const once = a.s; if (y.k === 'tur') { a.l = Array.isArray(a.l) ? a.l : []; if (!a.l.includes(t)) a.l.push(t); }
      const gecen = (simdi() - bas(n)) / SURE;
      a.s = y.k === 'tur' ? a.l.length : y.k === 'puan' ? a.s + kilolar.length * puanla(t) : y.k === 'boylu' ? a.s + kilolar.filter((kg) => !kucuk({ t, kg })).length : y.k === 'ilk' ? (a.s >= 5 ? a.s : a.s + kilolar.length >= 5 ? 6 - Math.max(0.001, Math.min(1, gecen)) : a.s + kilolar.length) : y.k === 'hedef' ? Math.max(a.s, ...kilolar.map((kg) => Math.max(1, Math.min(999, 1000 - Math.round(Math.abs(kg - y.h) * 1000))))) : y.k === 'iri' ? Math.max(a.s, ...kilolar) : y.k === 'kova' ? +(a.s + kilolar.reduce((x, k) => x + k, 0)).toFixed(3) : a.s + kilolar.length; a.s = +a.s.toFixed(3); sakla(); if (a.s === once) return;
      yolla(); const s = siram(tablo(n)); if (!once || s < sonSira) setTimeout(() => bildir(s === 1 ? 'Yarışmada birinci sıradasın!' : `Yarışmada ${s}. sıradasın.`, 3), 4600); sonSira = s;
    },
    geldi(kim, y, ad) { const n = +y.no, s = +y.s; if (!Number.isInteger(n) || Math.abs(n - no()) > 1 || !(s >= 0) || s > 999) return; if ((y.k ?? ESKI[(n % 4 + 4) % 4]) !== yaris(n).k) return; // eski sürümdeki arkadaş başka tür yarışıyorsa sayısı karışmasın
      uzak.set(kim, { no: n, s, ad: String(ad ?? 'Biri').slice(0, 24) }); if (uzak.size > 40) uzak.delete(uzak.keys().next().value); },
    guncelle() {
      const t = simdi(); if (Math.abs(t - sonCiz) < 500) return; sonCiz = t; const n = no(t), g = hazir(), acik = acikMi(t); if (!kayit.id) { pul.hidden = true; return; }
      kapanis(); const tek = !digerleri().length; pul.hidden = !acik || !g || tek;
      if (acik && !tek) {
        const l = tablo(n), s = siram(l), k = bas(n) + SURE - t, h = `${KUPA}<b>${sureYaz(k)}</b>${s ? `<small>${s}. sıra</small>` : ''}`; if (pul.innerHTML !== h) pul.innerHTML = h; pul.classList.toggle('az', k < 120e3);
        if (g && acilis !== n) { acilis = n; sonSira = s; if (k > 60e3) bildir(`Av yarışması: ${yaris(n).ad.toLocaleLowerCase('tr')}. ${Math.ceil(k / 60e3)} dakika var, rastgele!`, 5); }
        if (s && sonSira && s > sonSira && t - gecti > 30e3) { gecti = t; bildir(`${l[s - 2].ad} yarışmada seni geçti.`, 3.5); } if (s) sonSira = s;
        if (v.no === n && v.s > 0 && Math.abs(t - sonYolla) > 90e3) yolla();
      }
      if (!pen.hidden) ciz();
    },
  };
  return api;
}
