// DualSense (WebHID): jiroskop, ivmeölçer, tuşlar, titreşim, uyarlanır tetik, ışık.
const SONY = 0x054c;
const MODELLER = [0x0ce6, 0x0df2]; // DualSense, DualSense Edge

const crcTablo = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(baytlar) {
  let c = 0xffffffff;
  for (const b of baytlar) c = crcTablo[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export const kol = {
  aygit: null,
  bluetooth: false,
  veri: null, // son okunan durum
  cikis: { solMotor: 0, sagMotor: 0, sag: [0x05], sol: [0x05], isik: [0, 90, 255] },
  _sira: 0,
  _sonGonderilen: '',
  _mesgul: false,
  _ilk: true,

  _tepe: { arti: 0, eksi: 0 },
  // son çağrıdan beri görülen en hızlı yukarı/aşağı dönüş
  tepeAl() {
    const t = this._tepe;
    this._tepe = { arti: this.veri?.gx ?? 0, eksi: this.veri?.gx ?? 0 };
    return t;
  },

  get bagli() { return !!this.aygit?.opened; },

  async baglan(sor = true) {
    if (!navigator.hid) throw new Error('Bu tarayıcı WebHID desteklemiyor. Chrome ya da Edge kullan.');
    const uygun = (d) => d.vendorId === SONY && MODELLER.includes(d.productId);
    let aygit = (await navigator.hid.getDevices()).find(uygun);
    if (!aygit && sor) {
      [aygit] = await navigator.hid.requestDevice({
        filters: MODELLER.map((productId) => ({ vendorId: SONY, productId })),
      });
    }
    if (!aygit) return false;
    if (!aygit.opened) await aygit.open();
    this.aygit = aygit;
    this.bluetooth = !aygit.collections.some((c) => c.outputReports?.some((r) => r.reportId === 0x02));
    this._ilk = true;
    this._sonGonderilen = '';
    aygit.oninputreport = (e) => this._oku(e);
    // Bluetooth'ta bu okuma, kolu jiroskoplu tam rapora geçirir.
    try { await aygit.receiveFeatureReport(0x05); } catch {}
    return true;
  },

  _oku({ reportId, data }) {
    let k;
    if (reportId === 0x01 && data.byteLength >= 60) k = 0;
    else if (reportId === 0x31) k = 1;
    else return;
    const b = (i) => data.getUint8(k + i);
    const s = (i) => data.getInt16(k + i, true);
    this.veri = {
      solX: (b(0) - 128) / 128,
      solY: (b(1) - 128) / 128,
      sagX: (b(2) - 128) / 128,
      sagY: (b(3) - 128) / 128,
      l2: b(4) / 255,
      r2: b(5) / 255,
      carpi: !!(b(7) & 0x20),
      kare: !!(b(7) & 0x10),
      daire: !!(b(7) & 0x40),
      ucgen: !!(b(7) & 0x80),
      yukariTus: [7, 0, 1].includes(b(7) & 0x0f),
      sagTus: [1, 2, 3].includes(b(7) & 0x0f),
      asagiTus: [3, 4, 5].includes(b(7) & 0x0f),
      solTus: [5, 6, 7].includes(b(7) & 0x0f),
      options: !!(b(8) & 0x20),
      create: !!(b(8) & 0x10),
      mik: !!(b(9) & 0x04),
      pad: !!(b(9) & 0x02),
      r1: !!(b(8) & 0x02),
      l1: !!(b(8) & 0x01),
      l3: !!(b(8) & 0x40),
      r3: !!(b(8) & 0x80),
      // ham değerler: jiroskop ≈16.4 birim = 1°/sn, ivme 8192 = 1g
      gx: s(15) / 16.4, gy: s(17) / 16.4, gz: s(19) / 16.4,
      ax: s(21) / 8192, ay: s(23) / 8192, az: s(25) / 8192,
      zaman: performance.now(),
    };
    this._tepe.arti = Math.max(this._tepe.arti, this.veri.gx);
    this._tepe.eksi = Math.min(this._tepe.eksi, this.veri.gx);
  },

  async gonder() {
    if (!this.bagli || this._mesgul) return;
    const c = this.cikis;
    const r = new Uint8Array(47);
    r[0] = 0x01 | 0x02 | 0x04 | 0x08; // titreşim + iki tetik
    r[1] = 0x04; // ışık çubuğu
    r[2] = c.sagMotor * 255;
    r[3] = c.solMotor * 255;
    r.set(c.sag, 10);
    r.set(c.sol, 21);
    if (this._ilk) { r[38] = 0x02; r[41] = 0x02; }
    r.set(c.isik, 44);

    const imza = r.join();
    if (imza === this._sonGonderilen) return;
    this._mesgul = true;
    try {
      if (this.bluetooth) {
        const p = new Uint8Array(77);
        p[0] = this._sira << 4;
        this._sira = (this._sira + 1) & 0x0f;
        p[1] = 0x10;
        p.set(r, 2);
        const crc = crc32([0xa2, 0x31, ...p.subarray(0, 73)]);
        new DataView(p.buffer).setUint32(73, crc, true);
        await this.aygit.sendReport(0x31, p);
      } else {
        await this.aygit.sendReport(0x02, r);
      }
      this._sonGonderilen = imza;
      this._ilk = false;
    } catch (e) {
      console.warn('Kola yazılamadı:', e.message);
    } finally {
      this._mesgul = false;
    }
  },

  sustur() {
    Object.assign(this.cikis, { solMotor: 0, sagMotor: 0, sag: [0x05], sol: [0x05] });
    this.gonder();
  },
};

// Tetik efektleri: [mod, parametreler...]
export const tetik = {
  bos: () => [0x05],
  direnc: (baslangic, guc) => [0x01, baslangic, Math.round(guc)],
  titre: (frekans, guc) => [0x06, frekans, Math.round(guc), 10],
};
