// Tur teknesinin ortak ölçüleri (dunya.js, oyun.js, oda.js): baş -z, kıç +z.
export const BAS = -9, KIC = 7, EN = 2.3;

export const genislikS = (s) => (s < 0.35 ? EN * Math.sin((s / 0.35) * Math.PI / 2) ** 0.8 + 0.02 : EN + 0.02 - (s - 0.35) * 0.35);
export const genislik = (z) => genislikS((z - BAS) / (KIC - BAS));
export const tekneIci = (x, z) => z >= BAS && z <= KIC && Math.abs(x) < genislik(z);

// yem masası: güvertenin ortasında, herkes buradan yem alır
// küpeşte üst kotu: burna doğru yükselir (blender/tekne.py ust() ile aynı)
export const kupeste = (z) => 0.8 + Math.max(0, 0.3 - (z - BAS) / (KIC - BAS)) ** 2 * 6;
export const MASA = { z: 0.6, en: 0.7, boy: 1.5 };
export const DUMEN = { z: -5.75, goz: -5.05 };
// kapalı kamara: önde dümen, iskelede mutfak, sancakta oturma; kapısı kıça bakar
export const GOZ = 1.88; // güverte 0,22 + göz 1,66 m
// dar ve önü kavisli: iki yanında 0,75-1 m yürüyüş yolu kalır (model: blender/tekne.py)
export const KAMARA = { on: -6.5, arka: -3.2, en: 1.25, burun: 1, kapi: 0.5 };
export const kamaraYari = (z) => KAMARA.en * Math.max(0, 1 - (1 - Math.max(0, Math.min(1, (z - KAMARA.on) / KAMARA.burun))) ** 2.4) ** (1 / 2.4);
export const kamarada = (x, z) => z > KAMARA.on && z < KAMARA.arka && Math.abs(x) < kamaraYari(z);
// küpeşte boyunca 10 sandalye
export const SANDALYELER = [2, 2.95, 3.9, 4.85, 5.8].flatMap((z) => [-1, 1].map((yon) => [yon * (genislik(z) - 0.45), z]));

// kamaranın iki yanındaki dar geçit ve baş güvertesi
export const basUstu = (z) => z < KAMARA.on;
export const geciste = (x, z) => z < KAMARA.arka && !kamarada(x, z);
// ayakta durulabilir mi: açık güverte, kapı, kamaranın içi, yan geçitler, baş (masa, tezgâh, sedir, dümen, ırgat engel)
export const basilir = (x, z) => {
  const ax = Math.abs(x);
  if (z > KAMARA.arka + 0.2) return z < KIC - 0.3 && ax < genislik(z) - 0.3 && !(ax < MASA.en / 2 + 0.2 && Math.abs(z - MASA.z) < MASA.boy / 2 + 0.2);
  if (z < KAMARA.on - 0.15) return z > -8.3 && ax < genislik(z) - 0.22 && !(ax < 0.42 && z < -7.95);
  if (ax > kamaraYari(z + 0.2) + 0.2) return ax < genislik(z) - 0.2; // yan geçit
  if (z > KAMARA.arka - 0.3) return ax < KAMARA.kapi - 0.1;
  return z > DUMEN.z + 0.45 && ax < kamaraYari(z) - (z < -3.3 && z > -5.3 ? 0.75 : 0.25);
};

// güvertedeki insanlar [x, z, yarıçap]: içlerinden geçilmez, ama yanlarından her zaman uzaklaşılır
export const engeller = [];
const dolu = (x, z, ex, ez) => engeller.some(([a, b, r]) => { const y = Math.hypot(x - a, z - b); return y < r && y < Math.hypot(ex - a, ez - b); });

// bakış yönüne göre yürüyüş; bakış tekne eksenine yakınsa düz gider, çapraz kaymaz
export function adim(konum, yaw, sag, ileri, yol) {
  if (Math.abs(sag) < Math.abs(ileri) * 0.5) sag = 0;
  else if (Math.abs(ileri) < Math.abs(sag) * 0.5) ileri = 0;
  const boy = Math.hypot(sag, ileri);
  if (!boy) return;
  const k = yol / Math.max(1, boy);
  const eksen = Math.round(yaw / (Math.PI / 2)) * (Math.PI / 2), y = Math.abs(yaw - eksen) < 0.3 ? eksen : yaw;
  const s = Math.sin(y), c = Math.cos(y);
  let dx = (c * sag - s * ileri) * k, dz = (-s * sag - c * ileri) * k;
  if (Math.abs(dx) < 1e-9) dx = 0;
  if (Math.abs(dz) < 1e-9) dz = 0;
  const ilk = [konum.x, konum.z], olur = (x, z) => basilir(x, z) && !dolu(x, z, konum.x, konum.z);
  if (olur(konum.x + dx, konum.z + dz)) { konum.x += dx; konum.z += dz; }
  else for (const a of [0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.35]) for (const yon of [1, -1]) { // eğik duvar boyunca kayar
    const ca = Math.cos(a) * Math.cos(a * yon), sa = Math.cos(a) * Math.sin(a * yon), x = konum.x + dx * ca - dz * sa, z = konum.z + dx * sa + dz * ca;
    if (olur(x, z)) { konum.x = x; konum.z = z; return; }
  }
  if (konum.x === ilk[0] && konum.z === ilk[1] && Math.abs(dz) > Math.abs(dx) && konum.z < KAMARA.arka + 1 && Math.abs(konum.x) > (konum.z < KAMARA.on ? 0.05 : 0.6)) { // geçit ağzı: ortasına doğru kaydır
    const z = Math.max(KAMARA.on, Math.min(KAMARA.arka, konum.z + Math.sign(dz) * 0.3)), h = Math.sign(konum.x) * (dz < 0 && konum.z < KAMARA.on + 0.4 ? 0.6 : (kamaraYari(z) + genislik(z)) / 2), x = konum.x + Math.max(-k, Math.min(k, h - konum.x)) * 0.7;
    if (olur(x, konum.z)) konum.x = x;
  }
}
