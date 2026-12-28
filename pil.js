// Pil koruma: oyuncu kıpırdamadan beklerken saniyede daha az kare çizilir. Yalnız çizim seyrelir; hesap, ses ve kolun hissi aynı hızda sürer.
// ayar.pil: 2 otomatik (telefon ya da fişe takılı olmayan bilgisayar), 1 hep açık, 0 kapalı
export function pilKur({ ayar, imza, mesgul, menu }) {
  let bt = null, son = null, an = 0, no = 0, bek = false;
  const dokunuldu = () => { an = performance.now(); bek = false; };
  for (const ad of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) addEventListener(ad, dokunuldu, { passive: true, capture: true });
  navigator.getBattery?.().then((b) => { bt = b; }).catch(() => {});
  const pilde = () => !!bt && !bt.charging;
  const pil = {
    dene: null, // yalnız denemede: { pilde, dolu }
    get pilde() { return pil.dene ? pil.dene.pilde : pilde(); },
    get dolu() { return pil.dene ? pil.dene.dolu : bt?.level ?? 1; },
    get acik() { const s = ayar.pil ?? 2; return s === 1 || s === 2 && (document.body.classList.contains('dokun') && (pil.pilde || !bt) || pil.pilde); },
    get bekliyor() { return bek; },
    // bu karede geçerli çizim sınırı (0 = ekran hızı)
    sinir(temel, simdi) {
      if (++no % 6 === 0) { // saniyede on kez bakılır
        const l = imza(); if (!son || l.some((v, i) => Math.abs(v - son[i]) > (i < 2 ? 0.02 : i < 4 ? 0.06 : 0.12))) { son = l; an = simdi; }
        bek = simdi - an > 10000;
      }
      const en = (n) => (temel ? Math.min(temel, n) : n);
      if (mesgul()) { bek = false; an = simdi; return ayar.pil === 1 ? en(40) : temel; }
      if (!pil.acik) return menu() && simdi - an > 10000 ? en(30) : temel;
      if (ayar.pil === 1) return en(bek ? 20 : 30);
      return bek || menu() || pil.pilde && pil.dolu < 0.2 ? en(30) : temel;
    },
  };
  return pil;
}
