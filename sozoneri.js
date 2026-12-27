// Söz önerisi: iri balık vurunca, kaçınca, kepçe gerekince "bunu söyle" diye sorar. Oyuncu kabul etmezse kimse konuşmaz.
import { cizim } from './simge.js';
import { tusCiz } from './tus.js';
import { SURE_ONERI } from './bosluk.js';

export function sozOneriKur({ kol, kabul }) {
  const stil = document.createElement('style');
  stil.textContent = `#sozOneri{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:27;display:flex;align-items:center;gap:9px;max-width:min(400px,92vw);min-height:44px;padding:7px 13px;box-sizing:border-box;border:1px solid #ffd16677;border-radius:22px;background:#0d2635e6;color:#eef6fa;font:600 14px/1.25 system-ui;cursor:pointer;box-shadow:0 5px 18px #0007;overflow:hidden;animation:oneriGel .22s ease-out}
#sozOneri[hidden]{display:none} #sozOneri .cizim{width:19px;height:19px;color:#ffd166;flex:none} #sozOneri i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#ffd166;transform-origin:0 0;animation:oneriSur linear forwards} @keyframes oneriSur{to{transform:scaleX(0)}} @keyframes oneriGel{from{opacity:0}}
:is(#seferOy,#oylama):not([hidden])~#sozOneri{bottom:190px} body.dokun #sozOneri{bottom:auto;top:calc(var(--ust) + 52px)} body.dokun:has(#sozOneri:not([hidden])) #bildirim{margin-top:56px} @media (orientation:portrait){body.dokun #sozOneri{top:auto;bottom:26%;width:max-content} body.dokun:has(#sozOneri:not([hidden])) #bildirim{margin-top:0}} body.perde #sozOneri{display:none}`;
  document.head.append(stil);
  const kutu = Object.assign(document.createElement('button'), { id: 'sozOneri', hidden: true, type: 'button' }); document.body.append(kutu);
  let sozNo = null, son = 0;
  const kapat = () => { sozNo = null; kutu.hidden = true; };
  const onayla = () => { if (!sozNo) return false; const id = sozNo; kapat(); kabul(id); return true; };
  kutu.onclick = () => { kutu.blur(); onayla(); };
  setInterval(() => { if (sozNo && Date.now() > son) kapat(); }, 250);
  return {
    sun(id, yazi) {
      sozNo = id; son = Date.now() + SURE_ONERI * 1000;
      const y = Object.assign(document.createElement('span'), { textContent: `“${yazi}”` }), t = document.createElement('span'), c = document.createElement('i'), s = document.createElement('span');
      s.innerHTML = cizim('sohbet'); s.style.display = 'flex'; c.style.animationDuration = SURE_ONERI + 's';
      t.innerHTML = kol() ? tusCiz('Create') + ' söyle' : document.body.classList.contains('dokun') ? 'dokun, söyle' : tusCiz('U') + ' söyle'; t.style.whiteSpace = 'nowrap';
      kutu.replaceChildren(s, y, t, c); kutu.hidden = false;
    },
    onayla, kapat, get acik() { return !!sozNo; },
  };
}
