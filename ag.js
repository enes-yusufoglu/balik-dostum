// Oda ağı: tek sabit oda, herkes eşit. Mesajlar herkese açık iki MQTT aktarma sunucusundan (wss) geçer;
// biri düşse öbürü yeter. Odanın kaydı sunucuda durur, kimsenin bilgisayarına bağlı değildir.
const SUNUCULAR = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];

export function agKur({ kok, id, geldi, durum }) {
  const hatlar = SUNUCULAR.map((url, no) => ({ url, no, c: null, bagli: false }));
  let kapali = false, konular = [];
  const yaz = (h, konu, v, kalici) => { if (h.bagli) h.c.publish(kok + konu, v == null ? '' : JSON.stringify(v), { retain: !!kalici }); };

  async function baslat() {
    const yol = 'mqtt@5.10.1/dist/mqtt.esm.js';
    let mqtt = null;
    // internet yoksa gelene kadar denenir; başarısız adres tarayıcıda "olmadı" diye kalabildiğinden her seferinde adres değişir
    for (let i = 0; !mqtt && !kapali; i++) {
      const ek = i ? '?d=' + i : '';
      try { mqtt = (await import('https://cdn.jsdelivr.net/npm/' + yol + ek).catch(() => import('https://unpkg.com/' + yol + ek))).default; } catch { await new Promise((r) => setTimeout(r, Math.min(15000, 2000 * (i + 1)))); }
    }
    for (const h of hatlar) {
      if (kapali) return;
      const c = h.c = mqtt.connect(h.url, {
        connectTimeout: 7000, keepalive: 15, reconnectPeriod: 2000, queueQoSZero: false,
        will: { topic: kok + 'u/' + id, payload: '', retain: true, qos: 0 }, // sekme aniden kapanırsa kaydı sunucu siler
      });
      const kes = () => { if (h.bagli) { h.bagli = false; durum(h.no, false); } };
      c.on('connect', () => { h.bagli = true; if (konular.length) c.subscribe(konular.map((k) => kok + k)); durum(h.no, true); });
      c.on('close', kes); c.on('offline', kes); c.on('error', () => {});
      c.on('message', (konu, m, paket) => {
        let v = null;
        if (m.length) try { v = JSON.parse(m); } catch { return; }
        geldi(konu.slice(kok.length), v, h.no, !!paket.retain);
      });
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
    get bagliHatlar() { return hatlar.filter((h) => h.bagli).map((h) => h.no).join(''); },
    kapat() { kapali = true; for (const h of hatlar) h.c?.end(); },
  };
  return agac;
}
