// Arka plan işçisi: balık derisini ve pul kabartmasını oyunun akışını durdurmadan boyar, hazır noktaları geri yollar
import { deri, pulCiz, tuvalAc } from './balikcizim.js';
import { TURLER } from './turler.js';
for (const [kimlik, t] of Object.entries(TURLER)) t.kimlik = kimlik;
onmessage = ({ data: { ad, id, b, bol } }) => {
  try {
    let k = b == null ? deri(TURLER[id]) : pulCiz(b, 1024 / bol);
    if (b == null && bol > 1) { const s = tuvalAc(Math.floor(k.width / bol), Math.floor(k.height / bol)); s.getContext('2d').drawImage(k, 0, 0, s.width, s.height); k = s; }
    const v = k.getContext('2d').getImageData(0, 0, k.width, k.height).data;
    postMessage({ ad, id, b, en: k.width, boy: k.height, v }, [v.buffer]);
  } catch (e) { postMessage({ ad, hata: String(e) }); }
};
