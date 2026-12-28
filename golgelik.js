// Ekran kartı programları: bir malzeme ilk kez görününce tarayıcı programın derlenmesini bekler ve oyun donar (olta atarken 0,5–1,5 sn).
// Burada ilk kez görünen malzeme o karede çizilmez, arkada derlenir ve hazır olunca çizilir; oyun hiç beklemez.
// Aynaya (render hedefi) ve ekrana çizim ayrı program ister, o yüzden malzeme başına iki kayıt tutulur.
export function golgelikKur(cizici) {
  const asil = cizici.renderBufferDirect, D = new WeakMap(), sira = [], bekle = [];
  const kosut = !!cizici.getContext().getExtension('KHR_parallel_shader_compile'); // yoksa eski yol: bekleyerek çizer
  let acik = false, iceride = false;
  const yer = (m, h) => { let k = D.get(m); if (!k) D.set(m, (k = [null, null])); return h ? 1 : 0; };
  cizici.renderBufferDirect = function (kamera, sahne, geo, malz, nesne, grup) {
    // gölge çizimi sahnesiz gelir
    if (sahne === null) return asil.call(this, kamera, sahne, geo, malz, nesne, grup);
    const h = cizici.getRenderTarget(), i = yer(malz, h), k = D.get(malz), d = k[i];
    if (d === 1) return asil.call(this, kamera, sahne, geo, malz, nesne, grup);
    if (!acik || !kosut || !sahne?.isScene) { k[i] = 1; return asil.call(this, kamera, sahne, geo, malz, nesne, grup); }
    if (!d) { k[i] = 2; sira.push({ m: malz, i, h, kamera, sahne, nesne }); }
  };
  // kare bittikten sonra: sıradakini derlemeye verir, bitenleri çizime açar
  function isle() {
    if (iceride || (!sira.length && !bekle.length)) return;
    iceride = true;
    const t = performance.now();
    for (let j = bekle.length; j--;) { const b = bekle[j]; if (t > b.son || b.p.isReady()) { D.get(b.m)[b.i] = 1; bekle.splice(j, 1); } }
    const eski = cizici.getRenderTarget();
    while (sira.length && performance.now() - t < 3) {
      const s = sira.shift();
      try {
        cizici.setRenderTarget(s.h);
        cizici.compile({ traverse: (f) => f(Object.create(s.nesne, { material: { value: s.m } })), traverseVisible: () => {} }, s.kamera, s.sahne);
        const p = cizici.properties.get(s.m).currentProgram;
        if (p) bekle.push({ m: s.m, i: s.i, p, son: t + 4000 }); else D.get(s.m)[s.i] = 1;
      } catch { D.get(s.m)[s.i] = 1; }
    }
    cizici.setRenderTarget(eski); iceride = false;
  }
  cizici.bekleyen = () => sira.length + bekle.length; // arka hazırlık (dunya.isit) ekranda beklenen nesneye yol verir
  return { isle, ac(v) { acik = v; }, get kalan() { return sira.length + bekle.length; } };
}
