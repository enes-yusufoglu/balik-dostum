// Balık hali: tartıda satış, ilk saklama ekipmanı, kasa ve ekrandaki cüzdan şeridi
import { para, URUN, YER, tl, tamAd, deger, alisKilo, kiloFiyati, saglikDuzey, SAGLIK_RENK, kucuk, gunlukOran, CESITLER } from './para.js';
import { TURLER } from './turler.js';
import { balikCiz } from './balikcizim.js';
import { cizim } from './simge.js';
import { karada } from './tekne.js';
import { tezgahta, buzda, dukkanda } from './iskele.js';

const stil = document.createElement('style');
stil.textContent = `
#kasa{display:flex;flex-wrap:wrap;gap:6px;pointer-events:auto;max-width:300px}
#kasa button,#kasa span.c{display:flex;align-items:center;gap:5px;min-height:34px;padding:3px 10px 3px 7px;border:1px solid var(--cizgi);border-radius:12px;background:var(--zemin);color:#fff;font:700 14px system-ui;font-variant-numeric:tabular-nums;white-space:nowrap}
#kasa button{cursor:pointer} #kasa svg{width:20px;height:20px;color:var(--altin)} #kasa small{color:#a9c6d3;font-size:12px;font-weight:600} #kasa .ok svg{transition:transform .2s;color:#fff}
#kasa .soguk svg{color:#8fd6ff} #kasa .sicak svg{color:#ffb14a}
body.dokun #kasa .ek{display:none} body.dokun #kasa.genis .ek{display:flex} body.dokun #kasa button,body.dokun #kasa span.c{min-height:32px;font-size:13px}
.saglik{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-variant-numeric:tabular-nums} .saglik svg{width:17px;height:17px;color:var(--r)} .saglik i{display:block;width:56px;height:7px;border-radius:4px;background:#ffffff22;overflow:hidden} .saglik i:after{content:'';display:block;height:100%;width:var(--w);background:var(--r)}
#kartDeger{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 14px;align-items:center;margin-top:6px;font-size:17px} #kartDeger b{color:var(--altin);display:inline-flex;gap:5px;align-items:center} #kartDeger b svg{width:19px;height:19px} #kartDeger small{color:#a9c6d3;font-size:13px}
#halPen{color-scheme:dark;position:fixed;inset:0;z-index:32;display:flex;align-items:center;justify-content:center;background:rgba(4,16,26,.6);color:#eef6fa;font:14px system-ui;text-shadow:none}
#halPen[hidden]{display:none}
#halPen .pen{position:relative;display:flex;flex-direction:column;width:min(860px,95vw);height:min(600px,94vh);height:min(600px,94dvh);background:linear-gradient(165deg,#113449,#081c2a);border:1px solid rgba(150,205,228,.2);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px #000a}
#halPen header,#halPen footer{display:flex;align-items:center;gap:8px;padding:11px 16px;flex-wrap:wrap} #halPen header{border-bottom:1px solid #ffffff18} #halPen footer{border-top:1px solid #ffffff18;justify-content:flex-end} #halPen footer:empty{display:none}
#halPen header>svg{width:28px;height:28px;color:var(--altin)} #halPen header>b{font-size:19px;margin-right:auto} #halPen .cuzdan{display:flex;align-items:center;gap:6px;font-size:18px;font-weight:800;color:var(--altin);margin:0 6px} #halPen .cuzdan svg{width:22px;height:22px}
#halPen button{font:700 14px system-ui;border:0;border-radius:11px;padding:10px 14px;min-height:44px;background:#24465a;color:#eef6fa;cursor:pointer;display:inline-flex;align-items:center;gap:7px} #halPen button svg{width:20px;height:20px}
#halPen button.on,#halPen .buyuk{background:var(--altin);color:#10222c} #halPen button:focus{outline:3px solid #fff;outline-offset:1px} #halPen button[aria-disabled=true]{opacity:.5}
#halPen .ic{flex:1;overflow:auto;padding:14px;display:grid;gap:10px;align-content:start;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
#halPen .fis{overflow:auto} #halPen .bal,#halPen .urun{display:grid;gap:5px;padding:10px 12px;background:#ffffff0f;text-align:left;justify-items:start;align-content:start;scroll-margin:14px} #halPen .bal canvas{width:100%;aspect-ratio:2.4/1}
#halPen .bal .sat{display:flex;gap:6px;justify-content:space-between;width:100%;align-items:center} #halPen .bal b{font-size:15px} #halPen .bal .tl{color:var(--altin);font-size:17px} #halPen .bal small,#halPen .urun small{color:#a9c6d3;font-weight:500} #halPen .bal.yok canvas{filter:grayscale(1) opacity(.55)} #halPen .bal .tl.kotu{color:#ff9d8f;font-size:13.5px}
#halPen .urun>svg{width:46px;height:46px;color:#8fd6ff} #halPen .urun b{font-size:16px} #halPen .urun .tl{color:var(--altin);font-size:17px;font-weight:800}
#halPen .es .cub{width:100%;height:8px;border-radius:4px;background:#ffffff22;overflow:hidden} #halPen .es .cub i{display:block;height:100%;width:var(--w);background:var(--r)} #halPen .es.yok{opacity:.55} #halPen h4{grid-column:1/-1;margin:4px 0 0;font-size:13px;color:#a9c6d3;font-weight:700}
#halPen .bos{grid-column:1/-1;text-align:center;padding:50px 10px;color:#a9c6d3;font-size:16px} #halPen .bos svg{width:60px;height:60px;display:block;margin:0 auto 10px}
#halPen .fis{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(4,16,26,.72)} #halPen .kagit{width:min(330px,88%);max-height:90%;display:flex;flex-direction:column;background:#fbf7ea;color:#2b2a26;padding:16px 18px;border-radius:4px;font:14px ui-monospace,Consolas,monospace;box-shadow:0 14px 40px #000a}
#halPen .kagit *{text-shadow:none} #halPen .kagit h3{margin:0 0 2px;text-align:center;font-size:17px} #halPen .kagit p{margin:0 0 8px;text-align:center;border-bottom:1px dashed #8a8676;padding-bottom:8px} #halPen .kagit ul{list-style:none;margin:0;padding:0;overflow:auto} #halPen .kagit li{display:flex;justify-content:space-between;gap:8px;padding:3px 0} #halPen .kagit li small{color:#6d6858} #halPen .kagit .top{border-top:1px dashed #8a8676;margin:8px 0 12px;padding-top:8px;display:flex;justify-content:space-between;font-size:18px;font-weight:800} #halPen .kagit button{justify-content:center;background:#1f5a45;color:#fff}
@media (max-height:480px){#halPen .pen{height:98dvh} #halPen header,#halPen footer{padding:6px 12px} #halPen .ic{padding:8px}}`;
document.head.append(stil);
const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
export const saglikHTML = (s) => `<span class="saglik" style="--w:${Math.round(s)}%;--r:${SAGLIK_RENK[saglikDuzey(s)]}">${cizim(s < 30 ? 'yasak' : 'kalp')}%${Math.round(s)}<i></i></span>`;
const kgYaz = (kg) => kg.toFixed(kg < 10 ? 2 : 1).replace('.', ',') + '\u00a0kg';

export function halKur({ esya, takimAc, konum, bakis, bildir, S, kol, dokun, yemYap, bagli, sefer }) {
  const pen = el('div', { id: 'halPen', hidden: true }), kutu = el('div', { className: 'pen' }); pen.append(kutu); document.body.append(pen);
  const serit = el('div', { id: 'kasa' }); document.getElementById('sol').prepend(serit);
  let mod = 'kasa', fis = null, seritSon = '', sure = 0, an = 0, genis = 0;
  const yakin = () => (!bagli() || !karada(konum.x, konum.z) ? '' : tezgahta(konum.x, konum.z) ? 'sat' : buzda(konum.x, konum.z) ? 'al' : dukkanda(konum.x, konum.z));
  const satabilir = () => yakin() === 'sat';

  function kapat() { if (fis) { fis = null; return ciz(); } pen.hidden = true; }
  function ac(m = satabilir() ? 'sat' : 'kasa') { if (!pen.hidden) return; document.activeElement?.blur?.(); mod = m; fis = null; pen.hidden = false; S.secim(); ciz(); }
  function sat(nolar) {
    const r = para.sat(nolar); if (!r.fis.length) return bildir('Hal bunu almıyor.', 2.5);
    fis = r; S.para(); ciz();
  }
  function al(u) { const n = para.al(u); if (n) { S.carpma(0.05); return bildir(n + '.', 2.5); } S.para(); bildir(`${URUN[u].ad} artık senin.`, 2.5); ciz(); }
  function cikar(f) {
    if (f.s < 30) { para.cikar(f.no); yemYap(); bildir('Bayat balık kovaya doğrandı.', 2.5); }
    ciz();
  }
  function ciz() {
    if (pen.hidden) return;
    const eski = document.activeElement?.dataset?.k, kay = kutu.querySelector('.ic')?.scrollTop ?? 0, tez = satabilir(), kucukT = dokun() ? '' : kol() ? ' (○)' : ' (Esc)';
    const sek = (m, s, y) => el('button', { className: mod === m ? 'on' : '', innerHTML: cizim(s) + y, onclick: () => { mod = m; S.secim(); ciz(); } });
    const kapatD = el('button', { textContent: 'Kapat' + kucukT, onclick: kapat }); kapatD.dataset.k = 'kapat';
    const bas = el('header', { innerHTML: cizim(tez ? 'terazi' : 'kasa') + `<b>${mod === 'al' ? (yakin() === 'al' ? 'Buz makinesi' : 'Hal dükkânı') : tez ? 'Balık hali' : 'Envanter'}</b>` });
    bas.append(sek(tez ? 'sat' : 'kasa', tez ? 'terazi' : 'kasa', tez ? 'Sat' : `Balıklar ${para.liste.length}`)); if (tez || yakin() === 'al') bas.append(sek('al', 'kutu', 'Al')); bas.append(sek('fiyat', 'para', 'Fiyatlar'), sek('esya', 'livar', 'Eşyalar'));
    bas.append(el('span', { className: 'cuzdan', innerHTML: cizim('para') + tl(para.tl) }), kapatD);
    const ic = el('div', { className: 'ic' }), alt = el('footer');
    if (mod === 'al') for (const [k, u] of Object.entries(URUN)) {
      const var_ = k !== 'buz' && para[k], b = el('button', { className: 'urun', innerHTML: `${cizim(u.simge)}<b>${u.ad}</b><span class="tl">${var_ ? 'Sende var' : tl(u.tl)}</span><small>${u.not}</small>${k === 'buz' && para.kutu ? `<small>Kalan: ${Math.round(para.buz * 10)} dk</small>` : ''}`, onclick: () => al(k) });
      b.setAttribute('aria-disabled', !!var_ || para.tl < u.tl); b.dataset.k = k; ic.append(b);
    } else if (mod === 'fiyat') {
      ic.append(el('h4', { textContent: 'Halin bugünkü alış fiyatı · taze balık, orta boy, kilosu. Bayatladıkça düşer, iri balık daha çok eder.' }));
      for (const f of [...CESITLER].sort((a, b) => kiloFiyati(b) - kiloFiyati(a))) {
        const c = el('canvas', { width: 220, height: 92 }), o = gunlukOran(f.t); balikCiz(c.getContext('2d'), TURLER[f.t], 118, 44, 158, {});
        const b = el('button', { className: 'bal', onclick: () => bildir(`${f.ad}: kilosu ${tl(kiloFiyati(f))}.`, 2.5) }, c, el('b', { textContent: f.ad }), el('div', { className: 'sat', innerHTML: `<b class="tl">${tl(kiloFiyati(f))}<small>/kg</small></b><small>${o > 1.03 ? '▲' : o < 0.97 ? '▼' : ''}</small>` }));
        b.dataset.k = 'f' + f.ad; ic.append(b);
      }
    } else if (mod === 'esya') {
      const yuk = para.yuk(), kart = (k, s, ad, deger, not, oran, renk, yok, is) => {
        const b = el('button', { className: 'urun es' + (yok ? ' yok' : ''), innerHTML: `${cizim(s)}<b>${ad}</b><span class="tl">${deger}</span>${oran == null ? '' : `<span class="cub" style="--w:${Math.round(Math.min(1, oran) * 100)}%;--r:${renk}"><i></i></span>`}<small>${not}</small>`, onclick: is ?? (() => bildir(yok ? 'Balık halinde satılır.' : ad + ' sende.', 2)) });
        b.dataset.k = 'e' + k; ic.append(b);
      };
      const saklama = (k, var_, not) => kart(k, YER[k].simge, YER[k].ad, var_ ? `${kgYaz(yuk[k] ?? 0)} / ${YER[k].kg} kg` : 'Yok', var_ ? not : `Halde ${tl(URUN[k === 'buz' ? 'kutu' : k].tl)}`, var_ ? (yuk[k] ?? 0) / YER[k].kg : null, '#4cc777', !var_);
      ic.append(el('h4', { textContent: 'Balık saklama' }));
      saklama('livar', !!para.livar, 'Balığı canlı tutar, tekne dururken');
      saklama('buz', !!para.kutu, para.buz > 0 ? `Buz: ${Math.ceil(para.buz * 10)} dakika` : 'Buz bitti: halden buz al');
      saklama('kova', true, 'Herkeste var, sığmayan güverteye konur');
      ic.append(el('h4', { textContent: 'Yem ve takım' }));
      for (const e of esya()) kart(e.k, e.s, e.ad, e.deger, e.not, e.oran, '#ffd166', false, e.takim ? () => { kapat(); takimAc(); } : null);
    } else {
      const yer = para.yerler(), sirali = para.liste.map((f, i) => [f, yer[i]]).sort((a, b) => deger(b[0]) - deger(a[0]));
      for (const [f, y] of sirali) {
        const taze = f.s >= 30, c = el('canvas', { width: 300, height: 125 }), o = gunlukOran(f.t); balikCiz(c.getContext('2d'), TURLER[f.t], 162, 60, 215, {});
        const b = el('button', { className: 'bal' + (taze ? '' : ' yok'), onclick: () => (tez ? sat([f.no]) : !taze ? cikar(f) : bildir('Hal rıhtımda, orada satılır.', 2.5)) });
        b.dataset.k = f.no;
        b.append(c, el('div', { className: 'sat', innerHTML: `<b>${tamAd(f)}</b>` }), el('div', { className: 'sat', innerHTML: `<span>${kgYaz(f.kg)}</span>${saglikHTML(f.s)}` }),
          el('div', { className: 'sat', innerHTML: `<b class="tl">${tl(deger(f))}</b><small>${o > 1.03 ? '▲' : o < 0.97 ? '▼' : ''} ${tl(alisKilo(f))}/kg</small>` }));
        if (kucuk(f) || !taze) b.append(el('small', { textContent: !taze ? (tez ? 'Bayat: yemlik fiyatı' : 'Bayat: dokun, yem yap') : 'Boyu küçük: yarı fiyat' }));
        if (!tez) b.append(el('small', { textContent: YER[y].ad })); ic.append(b);
      }
      if (!sirali.length) ic.append(el('div', { className: 'bos', innerHTML: cizim('kasa') + (tez ? 'Satacak balığın yok' : 'Henüz balık yok') }));
      const l = para.liste;
      if (l.length && tez) { const b = el('button', { className: 'buyuk', innerHTML: cizim('para') + `Hepsini sat · ${tl(para.toplamTl())}`, onclick: () => sat(l.map((f) => f.no)) }); b.dataset.k = 'hepsi'; alt.append(b); }
      else if (l.length) alt.append(el('small', { style: 'margin-right:auto', textContent: bagli() ? 'Satmak için rıhtımdaki balık tezgâhına git.' : 'Satmak için iskeleye dön, balık tezgâhına git.' }), el('b', { textContent: `Toplam ${kgYaz(para.toplamKg())} · ${tl(para.toplamTl())}` }));
    }
    kutu.replaceChildren(bas, ic, alt);
    if (fis) {
      const k = el('div', { className: 'kagit', innerHTML: `<h3>BALIK HALİ</h3><p>Satış fişi</p><ul>${fis.fis.map((f) => `<li><span>${f.ad}<br><small>${kgYaz(f.kg)} · %${Math.round(f.s)}</small></span><b>${tl(f.tl)}</b></li>`).join('')}</ul><div class="top"><span>TOPLAM</span><span>${tl(fis.toplam)}</span></div>` });
      const t = el('button', { textContent: 'Tamam', onclick: kapat }); t.dataset.k = 'tamam'; k.append(t);
      for (const b of kutu.querySelectorAll('button')) b.disabled = true;
      kutu.append(el('div', { className: 'fis' }, k)); return t.focus();
    }
    kutu.querySelector('.ic').scrollTop = kay;
    (kutu.querySelector(`[data-k="${eski}"]`) ?? kutu.querySelector('.ic button') ?? kapatD).focus({ preventScroll: true });
  }
  pen.addEventListener('click', (e) => { if (e.target === pen) kapat(); });
  addEventListener('keydown', (e) => { if (pen.hidden) return; if (e.code === 'Escape' || (e.code === 'KeyI' && !e.repeat)) { e.preventDefault(); e.stopImmediatePropagation(); kapat(); } else if (e.code.startsWith('Arrow')) { e.preventDefault(); gez(e.code); } }, true);
  let komsu = null; import('./kolarayuz.js').then((m) => { komsu = m.komsu; });
  function gez(k) { const o = [...pen.querySelectorAll('button')].filter((b) => !b.disabled), a = o.includes(document.activeElement) ? document.activeElement : o[0]; komsu?.(o, a, k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0, k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0)?.focus(); }
  para.dinle(() => { if (!pen.hidden && !fis) ciz(); });

  // sol üstteki şerit: cüzdan, kasa, saklama yeri, buz, iskele oku
  function seritCiz() {
    const y = para.yer(), n = para.liste.length, ok = sefer().ok(), buz = para.kutu && para.buz > 0, D = YER[y];
    const h = `<button data-a="1">${cizim('para')}${tl(para.tl)}</button><button data-a="1">${cizim('kasa')}${n}${n ? `<small>${tl(para.toplamTl())}</small>` : ''}</button>`
      + (n ? `<span class="c ek ${y === 'guverte' ? 'sicak' : 'soguk'}">${cizim(D.simge)}<small>▼ %${String(D.kayip).replace('.', ',')}/sa</small></span>` : '') + (buz ? `<span class="c ek soguk">${cizim('buz')}<small>${Math.ceil(para.buz * 10)} dk</small></span>` : '')
      + (ok ? `<span class="c ok ${ok.kiyiya && !sefer().suruyor ? 'ek' : ''}">${cizim(ok.kiyiya ? 'capa' : 'olta')}<small>${ok.m < 1000 ? Math.round(ok.m / 5) * 5 + ' m' : (ok.m / 1000).toFixed(1) + ' km'}</small><span class="yon" style="display:flex">${cizim('yukari')}</span></span>` : '');
    if (h !== seritSon) { serit.innerHTML = seritSon = h; }
    if (ok) serit.querySelector('.yon').style.transform = `rotate(${(-(ok.aci - bakis.yaw)).toFixed(2)}rad)`;
  }
  serit.addEventListener('click', (e) => { if (e.target.closest('button')) { if (dokun() && !genis) { genis = 1; serit.classList.add('genis'); setTimeout(() => { genis = 0; serit.classList.remove('genis'); }, 6000); } ac(satabilir() ? 'sat' : 'kasa'); } });
  addEventListener('keydown', (e) => { if (e.code === 'KeyI' && !e.repeat && pen.hidden && !e.target.closest?.('input') && !document.body.classList.contains('perde')) ac(satabilir() ? 'sat' : 'kasa'); });

  return {
    ac, kapat, yakin, get acik() { return !pen.hidden; },
    guncelle(dt, yuruyor) {
      sure += dt; if ((an += dt) < 0.25) return; an = 0;
      if (sure >= 1) { para.guncelle(sure, yuruyor); sure = 0; }
      seritCiz();
    },
    // tutulan balığın kartı
    kart: (f) => `${saglikHTML(f.s)}<b>${cizim('para')}${tl(deger(f))}</b><small>${tl(alisKilo(f))}/kg${kucuk(f) ? ' · küçük boy' : ''}</small>${f.t === 'cipura' || f.t === 'levrek' ? `<small>${f.c ? 'kafesten kaçmış' : 'doğal'}</small>` : ''}`,
  };
}
