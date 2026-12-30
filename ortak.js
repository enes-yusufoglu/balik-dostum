// Ortak deniz: odadaki herkes aynı sürüleri, aynı balıkları görür.
// Sürüleri tek bilgisayar yürütür (odada en eski, ekranı açık olan), öbürleri onu izler; o çıkınca sıradaki kaldığı yerden sürdürür.
// Balıkların sürü içindeki yeri ortak saatten hesaplanır, bu yüzden tek tek gönderilmez.
const y2 = (x) => Math.round(x * 100) / 100, sayi = (v, a, b) => Math.max(a, Math.min(b, Number.isFinite(v) ? v : 0));

export function ortakKur(ic) {
  let bag = null, turler = [], yakinT = 0, tamT = 0, son = -99, saat = 0, isteT = 0, soruldu = false, bekle = 0, sizinti = null, izle = false, sonMera = '';
  const tutan = new Map(); // "sürü:balık" -> { kim, t }
  const uyeler = () => bag?.uyeler() ?? [];
  const sahip = (u = uyeler()) => (u.find((k) => !k.gizli) ?? u[0])?.id;
  const yalniz = () => uyeler().length < 2;
  const izliyor = () => izle, izleBak = () => { const u = uyeler(); return u.length > 1 && (sahip(u) !== bag.kimlik || (bekle > 0 && u[0].id !== bag.kimlik)); };
  const gonder = (y) => { if (!yalniz()) bag.yolla({ ne: 'bk', m: ic.mera(), ...y }); };
  const kisa = (o) => [o.no, y2(o.X), y2(o.Z), y2(o.yon), y2(o.hiz), (o.hizli ? 1 : 0) + (o.yuksel ? 2 : 0) + (o.canli.length ? 4 : 0), Math.ceil(o.kork), y2(o.tok), o.yer ? ic.yerler().indexOf(o.yer) : -1, o.yok, ic.aclikYaz(o)];
  const yerYaz = () => ic.yerler().map((p) => [p.no, y2(p.X), y2(p.Z), y2(p.koku), y2(p.dip), y2(p.ust), y2(p.puan), p.taban, Math.round(p.yas), y2(p.sans), y2(p.X0), y2(p.Z0), Object.fromEntries(Object.entries(p.tur).filter(([, v]) => v > 0.004).map(([k, v]) => [k, y2(v)]))]);
  const tamYaz = (kime) => ({ t: 't', kime, v: y2(ic.vakit()), y: yerYaz(), kn: ic.kaynayan(), o: ic.obekler().filter((o) => !o.gece).map((o) => [...kisa(o), o.id, o.n0, o.oran, o.sapma, o.asama, y2(o.sans), y2(o.evX), y2(o.evZ), o.baba ? [o.baba.kilo, o.baba.cm] : 0]) });

  function sesle(dt) {
    saat += dt; bekle -= dt; izle = !!bag && izleBak();
    if (ic.mera() !== sonMera) { sonMera = ic.mera(); tamT = Math.min(tamT, 1.5); son = saat; }
    if (!bag || yalniz()) { soruldu = false; tutan.clear(); ic.serbest?.(); return; }
    const u = uyeler();
    if (!soruldu) { soruldu = true; son = saat; tamT = 2; if (u[0].id !== bag.kimlik) { bekle = 5; isteT = 0; izle = true; } }
    if (izliyor()) {
      if ((isteT -= dt) < 0 && (bekle > 0 || saat - son > 7)) { isteT = 2.5; gonder({ t: 'i' }); }
    } else {
      if ((tamT -= dt) < 0) { tamT = 30; yakinT = 1.6; gonder(tamYaz()); }
      else if ((yakinT -= dt) < 0) { yakinT = 1.6; const t = ic.tekne; gonder({ t: 'y', v: y2(ic.vakit()), y: yerYaz(), kn: ic.kaynayan(), o: ic.obekler().filter((o) => !o.gece && (o.canli.length || Math.hypot(o.X - t.x, o.Z - t.z) < 75)).map(kisa) }); }
    }
    if (sizinti && (sizinti.s -= dt) < 0) { const { s, ...y } = sizinti; sizinti = null; gonder({ t: 's', ...y, q: Math.round(y.q * 1e4) / 1e4 }); }
    for (const [k, n] of tutan) { // haber yolda kaybolursa balık arkadaşta takılı kalmasın
      const d = bag.durum(n.kim); n.bos = d && d.h > 0 && d.h < 6 ? 0 : (n.bos ?? 0) + dt; n.sure = d?.h >= 2 ? 0 : (n.sure ?? 0) + dt;
      if (n.bos > 3 || n.sure > 90) { tutan.delete(k); ic.birak(...k.split(':').map(Number)); }
    }
  }
  function uygula(l, tam) {
    const [no, X, Z, yon, hiz, bayrak, kork, tok, yer, yok, ac] = l; let o = ic.bul(no);
    if (o && tam && turler.includes(l[11]) && (o.id !== l[11] || o.n0 !== (sayi(l[12], 1, 30) | 0))) { ic.kaldir(o); o = ic.bul(no); if (o) return no; } // aynı numarada başka tür: arkadaşın listesi geçerli
    if (!o) { if (!tam || !turler.includes(l[11])) return; o = ic.ekle({ no, X: sayi(X, -900, 900), Z: sayi(Z, -900, 900), id: l[11], n0: sayi(l[12], 1, 30) | 0, oran: sayi(l[13], 0, 1), sapma: sayi(l[14], -2, 2), asama: sayi(l[15], 1, 4), sans: sayi(l[16], 0, 1), baba: Array.isArray(l[19]) ? { kilo: sayi(l[19][0], 0.1, 80), cm: sayi(l[19][1], 5, 220) } : undefined }); }
    if (tam) { o.evX = sayi(l[17], -900, 900); o.evZ = sayi(l[18], -900, 900); }
    ic.cek(o, sayi(X, -900, 900), sayi(Z, -900, 900));
    o.yon = sayi(yon, -99, 99); o.hiz = sayi(hiz, 0, 9); o.hizli = !!(bayrak & 1); o.yuksel = bayrak & 2 ? Math.max(o.yuksel, 4) : 0; o.uyanik = !!(bayrak & 4);
    o.kork = sayi(kork, 0, 900); o.tok = sayi(tok, 0, 1); o.yer = ic.yerler()[yer] ?? null;
    ic.eksilt(o, yok | 0); ic.aclikOku(o, ac);
    return no;
  }
  function geldi(kim, y) {
    if (!bag || y.m !== ic.mera()) return;
    const u = uyeler();
    if (y.t === 'i') { if (u.find((k) => k.id !== kim)?.id === bag.kimlik) gonder(tamYaz(kim)); return; }
    if (y.t === 't' || y.t === 'y') {
      const bana = y.kime === bag.kimlik;
      if (y.kime && !bana && kim !== sahip(u)) return;
      if (!bana && (kim !== sahip(u) || bekle > 0 && y.t === 'y')) return;
      if (y.t === 'y' && saat - son > 60 && !ic.obekler().length) return;
      if (!Array.isArray(y.o)) return;
      son = saat; if (bana) bekle = 0;
      ic.saatAl(sayi(y.v, 0, 1e9)); ic.yerAl(y.y);
      const gelen = new Set(y.o.slice(0, 400).map((l) => (Array.isArray(l) ? uygula(l, y.t === 't') : null)));
      if (y.t === 't') for (const o of [...ic.obekler()]) if (!o.gece && !gelen.has(o.no)) ic.kaldir(o);
      if (y.t === 'y' && gelen.has(undefined)) isteT = Math.min(isteT, 0), gonder({ t: 'i' }); // bilmediğim sürü var
      ic.kaynat(y.kn);
      return;
    }
    const f = Array.isArray(y.f) ? y.f : [], anah = f[0] + ':' + f[1];
    if (y.t === 'tut') { if (ic.tut(f[0], f[1], kim) !== false) tutan.set(anah, { kim }); }
    else if (y.t === 'bos') { if (tutan.get(anah)?.kim === kim) tutan.delete(anah); ic.birak(f[0], f[1], y.k); }
    else if (y.t === 'al') { tutan.delete(anah); ic.al(f[0], f[1]); }
    else if (y.t === 'kork') ic.korkut(f[0], f[1], sayi(y.s, 0, 400));
    else if (y.t === 'koku') ic.kokuya(y.o, sayi(y.X, -900, 900), sayi(y.Z, -900, 900));
    else if (y.t === 'yedi') ic.yedi(f[0], f[1], sayi(y.q, 0, 1));
    else if (y.t === 's' && !izliyor()) ic.siz(sayi(y.X, -900, 900), sayi(y.Z, -900, 900), sayi(y.d, 0, 200), String(y.tr), sayi(y.q, 0, 1));
    else if (y.t === 'baba' && Array.isArray(y.b)) ic.baba(y.b);
  }
  return {
    bagla(b, t) { bag = b; turler = t; }, tazele() { tamT = Math.min(tamT, 1.5); }, sesle, geldi, gonder, tam() { if (bag && !yalniz() && !izliyor()) gonder(tamYaz()); }, izliyor, yalniz,
    birik(X, Z, d, tr, q) { sizinti = sizinti ? { ...sizinti, X, Z, d, q: sizinti.q + q } : { X: y2(X), Z: y2(Z), d: y2(d), tr, q, s: 3 }; },
    kimde: (no, i) => tutan.get(no + ':' + i)?.kim, durum: (kim) => bag?.durum(kim),
    sahipten: (kim) => kim === sahip(), get bilgi() { return { sahip: sahip(), izliyor: izliyor(), son: saat - son, bekle, tutan: tutan.size, uye: uyeler().length }; },
  };
}
