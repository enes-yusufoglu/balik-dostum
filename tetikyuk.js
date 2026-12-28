// Tetiğin zorluğu: elde duyulan yük balığın kilosundan, cinsinin gücünden, o anki hareketinden ve misinanın gerginliğinden çıkar.
// 200 gramlık balık tetiği güç bela sertleştirir, 5 kiloluk balık neredeyse kilitler. Sonuç 0-255.
const HAREKET = { tasma: 1, kos: 1.15, salla: 0.95, dal: 1.35, kaya: 1.4, kafes: 1.25, zipla: 0.15, yorgun: 0.5 };
const doy = (x) => 10 + 245 * (1 - Math.exp(-Math.max(0, x) / 2.2));
export const tetikYuku = (kg, guc, G, faz, { gelir = false, nefes = 1 } = {}) => doy(kg * (0.5 + 0.5 * guc) * (0.3 + 0.9 * G) * (HAREKET[faz] ?? 1) * (gelir ? 0.3 : 1) * (0.5 + 0.5 * nefes));
export const kafaYuku = (yuk, vurus) => Math.min(255, yuk + 18 + vurus * 190); // kafa attığı an: cinsine ve kilosuna göre üstüne biner
export const agirlikYuku = (kg, kat = 1) => doy(kg * kat); // havada asılı balık, vuruş anı
