// Tur teknesinin ortak ölçüleri (dunya.js, oyun.js, oda.js): baş -z, kıç +z.
export const BAS = -9, KIC = 7, EN = 2.3;

export const genislikS = (s) => (s < 0.35 ? EN * Math.sin((s / 0.35) * Math.PI / 2) ** 0.8 + 0.02 : EN + 0.02 - (s - 0.35) * 0.35);
export const genislik = (z) => genislikS((z - BAS) / (KIC - BAS));
export const tekneIci = (x, z) => z >= BAS && z <= KIC && Math.abs(x) < genislik(z);

// yem masası: güvertenin ortasında, herkes buradan yem alır
export const MASA = { z: 0.6, en: 0.7, boy: 1.5 };
export const DUMEN = { z: -6.5, goz: -5.8 };
// kapalı kamara: önde dümen, iskelede mutfak, sancakta oturma; kapısı kıça bakar
export const GOZ = 1.88; // güverte 0,22 + göz 1,66 m
export const KAMARA = { on: -7.2, arka: -3, enOn: 1.2, enArka: 1.75, kapi: 0.55 };
export const kamaraYari = (z) => KAMARA.enOn + (KAMARA.enArka - KAMARA.enOn) * (z - KAMARA.on) / (KAMARA.arka - KAMARA.on);
export const kamarada = (x, z) => z > KAMARA.on && z < KAMARA.arka && Math.abs(x) < kamaraYari(z);
// küpeşte boyunca 10 sandalye
export const SANDALYELER = [2, 2.95, 3.9, 4.85, 5.8].flatMap((z) => [-1, 1].map((yon) => [yon * (genislik(z) - 0.45), z]));

// ayakta durulabilir mi: açık güverte, kapı ve kamaranın içi (masa, tezgâh, sedir, dümen engel)
export const basilir = (x, z) => {
  const ax = Math.abs(x);
  if (z > KAMARA.arka + 0.2) return z < KIC - 0.3 && ax < genislik(z) - 0.3 && !(ax < MASA.en / 2 + 0.2 && Math.abs(z - MASA.z) < MASA.boy / 2 + 0.2);
  if (z > KAMARA.arka - 0.3) return ax < KAMARA.kapi - 0.1;
  return z > DUMEN.z + 0.45 && ax < kamaraYari(z) - (z < -3.5 && z > -5.5 ? 0.75 : 0.25);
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
  const olur = (x, z) => basilir(x, z) && !dolu(x, z, konum.x, konum.z);
  if (olur(konum.x + dx, konum.z + dz)) { konum.x += dx; konum.z += dz; }
  else if (dx && olur(konum.x + dx, konum.z)) konum.x += dx;
  else if (dz && olur(konum.x, konum.z + dz)) konum.z += dz;
}
