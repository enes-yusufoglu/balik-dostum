// Oda ağı: herkes yalnız kendi odasını dinler, odada herkes eşit. Mesajlar herkese açık iki MQTT aktarma sunucusundan (wss) geçer;
// biri düşse öbürü yeter. Odanın kaydı sunucuda durur, kimsenin bilgisayarına bağlı değildir.
import { baglar } from './onbag.js';

export function agKur({ kok, vasiyet, geldi, durum }) {
  const hatlar = [0, 1].map((no) => ({ no, c: null, bagli: false }));
  let kapali = false, konular = [], aboneAn = 0;
  const yaz = (h, konu, v, kalici) => { if (h.bagli) h.c.publish(kok + konu, v == null ? '' : JSON.stringify(v), { retain: !!kalici }); };

  // başka odaya geçiş: eski odanın dinlemesi ve vasiyeti kalmasın diye bağlantı yeni köke baştan kurulur
  function yonelt(c) { c._resubscribeTopics = {}; if (c.options.will) c.options.will.topic = kok + vasiyet; c.end(false, {}, () => { if (!kapali) c.reconnect(); }); }
  async function baslat() {
    const ilkKok = kok;
    const acik = await baglar;
    for (const h of hatlar) {
      const c = h.c = acik[h.no]; if (kapali) { c.end(); continue; }
      const kes = () => { if (h.bagli) { h.bagli = false; durum(h.no, false); } };
      const baglandi = () => { h.bagli = true; if (konular.length) c.subscribe(konular.map((k) => kok + k), () => { aboneAn ||= Date.now(); }); durum(h.no, true); };
      c.on('connect', baglandi);
      c.on('close', kes); c.on('offline', kes);
      c.on('message', (konu, m, paket) => {
        if (!konu.startsWith(kok)) return; // eski odadan yolda kalmış haber
        let v = null;
        if (m.length) try { v = JSON.parse(m); } catch { return; }
        geldi(konu.slice(kok.length), v, h.no, !!paket.retain);
      });
      if (kok !== ilkKok) yonelt(c); else if (c.connected) baglandi(); // ön bağlantı çoktan kuruldu
    }
  }
  const agac = {
    baslat,
    abone(yeni) {
      const ekle = yeni.filter((k) => !konular.includes(k)), cik = konular.filter((k) => !yeni.includes(k));
      konular = yeni;
      for (const h of hatlar) if (h.bagli) { if (ekle.length) h.c.subscribe(ekle.map((k) => kok + k)); if (cik.length) h.c.unsubscribe(cik.map((k) => kok + k)); }
    },
    kayit: (konu, v, yalniz) => { for (const h of hatlar) if (yalniz == null || h.no === yalniz) yaz(h, konu, v, true); },
    // uyeHatlari: her üyenin bağlı olduğu sunucular ('0', '1', '01'); hepsine tek sunucu yetiyorsa yalnız o kullanılır
    gonder(konu, v, uyeHatlari) {
      const yeten = hatlar.find((h) => h.bagli && uyeHatlari.every((u) => u.includes(h.no)));
      for (const h of yeten ? [yeten] : hatlar) yaz(h, konu, v);
    },
    tasin(yeni) { kok = yeni; aboneAn = 0; for (const h of hatlar) { h.bagli = false; if (h.c) yonelt(h.c); } },
    get aboneAn() { return aboneAn; }, // sunucu aboneliği ilk onayladığında
    get bagliHatlar() { return hatlar.filter((h) => h.bagli).map((h) => h.no).join(''); },
    kapat() { kapali = true; for (const h of hatlar) h.c?.end(); },
  };
  return agac;
}
