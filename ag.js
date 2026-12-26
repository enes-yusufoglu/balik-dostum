// Oda ağı: mesajlar herkese açık bir MQTT aktarma sunucusundan (wss) geçer, her internette çalışır.
// PeerJS'in kullandığımız kadarıyla aynı arayüz: new Peer(id), on, connect, send, destroy.
const SUNUCULAR = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const KOK = 'egebalik6/';
const rastgele = () => Math.random().toString(36).slice(2, 10);

export function peerKur(mqtt) {
  const olaylar = () => {
    const d = {};
    return { on: (ad, is) => (d[ad] ??= []).push(is), yay: (ad, v) => d[ad]?.forEach((is) => is(v)) };
  };
  const ac = (url, will) => new Promise((ok, hata) => {
    const c = mqtt.connect(url, { connectTimeout: 7000, keepalive: 30, reconnectPeriod: 2000, will });
    const vazgec = setTimeout(() => { c.end(true); hata(new Error('zaman')); }, 8000);
    c.once('connect', () => { clearTimeout(vazgec); ok(c); });
  });
  // konudaki kalıcı "oda açık" kaydını oku
  const kayit = (c, konu, sure) => new Promise((ok) => {
    const al = (k, m) => { if (k === konu && m.length) bitir(String(m)); };
    const bitir = (v) => { clearTimeout(t); c.removeListener('message', al); ok(v); };
    const t = setTimeout(() => bitir(null), sure);
    c.on('message', al);
    c.subscribe(konu);
  });
  const yaz = (c, konu, v) => c.publish(konu, JSON.stringify(v));

  return class Peer {
    constructor(id) {
      Object.assign(this, olaylar(), { id, hatlar: new Map(), destroyed: false, disconnected: false });
      (id ? this.kurucu() : this.misafir()).catch(() => this.yay('error', { type: 'ag' }));
    }

    async kurucu() {
      const kok = KOK + this.id, varlik = kok + '/acik';
      let jeton = sessionStorage.getItem('balik-jeton');
      if (!jeton) sessionStorage.setItem('balik-jeton', jeton = rastgele());
      for (const url of SUNUCULAR) {
        try { this.c = await ac(url, { topic: varlik, payload: '', retain: true, qos: 0 }); break; } catch { /* sıradaki */ }
      }
      if (!this.c) throw new Error('sunucu yok');
      if (this.destroyed) return this.c.end(true);
      const eski = await kayit(this.c, varlik, 1200);
      if (eski && eski !== jeton) { this.c.end(true); return this.yay('error', { type: 'unavailable-id' }); }
      const duyur = () => this.c.publish(varlik, jeton, { retain: true });
      this.kapanis = () => this.c.publish(varlik, '', { retain: true });
      this.c.on('message', (konu, m) => {
        if (!konu.startsWith(kok + '/k/') || !m.length) return;
        const kim = konu.slice(kok.length + 3);
        let v;
        try { v = JSON.parse(m); } catch { return; }
        let h = this.hatlar.get(kim);
        if (v.k === 'baglan') {
          if (!h) { h = this.hat(kim, kok + '/m/' + kim); this.yay('connection', h); }
          return yaz(this.c, h.hedef, { k: 'acik' });
        }
        if (!h) return;
        if (v.k === 'kapa') { this.hatlar.delete(kim); h.yay('close'); } else h.yay('data', v.d);
      });
      this.c.on('connect', duyur);
      this.c.subscribe(kok + '/k/+', () => { duyur(); this.yay('open'); });
    }

    async misafir() { await 0; this.yay('open'); } // dinleyiciler kurulsun diye bir tur bekle

    hat(kim, hedef) {
      const h = Object.assign(olaylar(), { hedef });
      h.send = (d) => this.c && yaz(this.c, h.hedef, { d });
      h.close = () => { if (this.hatlar.delete(kim)) { yaz(this.c, h.hedef, { k: 'kapa' }); h.yay('close'); } };
      this.hatlar.set(kim, h);
      return h;
    }

    // misafir: odayı açan sunucuyu bul, yöneticiyle el sıkış
    connect(hostId) {
      const kok = KOK + hostId, ben = rastgele(), h = this.hat(ben, kok + '/k/' + ben);
      (async () => {
        let ulasti = false;
        for (const url of SUNUCULAR) {
          let c;
          try { c = await ac(url); } catch { continue; }
          ulasti = true;
          if (this.destroyed) return c.end(true);
          if (!(await kayit(c, kok + '/acik', 2500))) { c.end(true); continue; }
          this.c = c;
          let acik = false;
          c.on('message', (konu, m) => {
            if (konu !== kok + '/m/' + ben) return;
            let v;
            try { v = JSON.parse(m); } catch { return; }
            if (v.k === 'acik') { if (!acik) { acik = true; h.yay('open'); } } else if (v.k === 'kapa') { this.hatlar.delete(ben); h.yay('close'); } else h.yay('data', v.d);
          });
          c.subscribe(kok + '/m/' + ben, () => yaz(c, h.hedef, { k: 'baglan' }));
          return;
        }
        this.yay('error', { type: ulasti ? 'peer-unavailable' : 'ag' });
      })();
      return h;
    }

    reconnect() {}

    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      if (!this.c) return;
      for (const h of this.hatlar.values()) yaz(this.c, h.hedef, { k: 'kapa' });
      this.hatlar.clear();
      this.kapanis?.();
      this.c.end();
    }
  };
}
