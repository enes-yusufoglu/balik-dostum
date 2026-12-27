// İnternet gidince oyun sürer: balık, para ve takım önce cihaza yazılır. Bağlantı gelince bekleyenler hemen buluta gider ve oyuncuya haber verilir.
export function baglantiKur({ bulut, bildir, odada }) {
  let yok = navigator.onLine === false, enCok = 0, geldi = 0;
  const say = () => { if (yok || geldi) enCok = Math.max(enCok, bulut.sirada); };
  function haber(var_) {
    if (var_) { if (yok || enCok) geldi = Date.now(); yok = false; say(); bulut.hemen(); } else { yok = true; geldi = 0; say(); }
  }
  addEventListener('offline', () => { if (!yok && !odada()) bildir('İnternet gitti. Oyuna devam et: tuttukların cihazda saklanır, bağlantı gelince eşitlenir.', 5); haber(false); });
  addEventListener('online', () => haber(true));
  setInterval(say, 3000);
  bulut.dinle(() => {
    if (!geldi) return;
    say();
    if (bulut.tamam && !bulut.sirada) { if (enCok) bildir(`İnternetsizken tuttuğun ${enCok} balık eşitlendi.`, 4); enCok = 0; geldi = 0; }
  });
  return { haber, get yok() { return yok; } };
}
