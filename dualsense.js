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

// Xbox, eski PlayStation ve benzeri kollar: tarayıcının ortak kol arayüzünden okunur. Jiroskop yok, tuş düzeni aynı.
const XBOX = /xbox|xinput|045e|microsoft/i, PS = /054c|dualshock|dualsense|playstation/i;
// tanınmayan kollarda tetik eksenleri boşta da -1 durur: yalnız tuş ve sol çubuk sayılır
const uyanik = (p) => p.buttons.some((b) => b.pressed || b.value > 0.3) || p.axes.slice(0, p.mapping === 'standard' ? 4 : 2).some((x) => Math.abs(x) > 0.45 && Math.abs(x) <= 1);
const SUS = { solX: 0, solY: 0, sagX: 0, sagY: 0, l2: 0, r2: 0, gx: 0, gy: 0, gz: 0, ax: 0, ay: 1, az: 0 };

export const kol = {
  aygit: null,
  duz: null, // jiroskopsuz kol: { no, marka }
  _duzZaman: 0, _duzImza: '',
  // her karede bir: DualSense bağlı değilse öbür kolu okur
  tara() {
    if (this.aygit?.opened) {
      if (this._geldi || performance.now() - this._acildi < 6000) { this.duz = null; if (!this._geldi) this._durt(); return; }
      const a = this.aygit; this.aygit = null; this.sessiz = true; a.oninputreport = null; a.close?.().catch?.(() => {}); // açıldı ama veri gelmedi: temel bağlantıyla sürer
    }
    let p = null;
    try { const l = [...(navigator.getGamepads?.() ?? [])].filter((x) => x?.connected && x.buttons.length > 3 && x.axes.length > 1); p = l.find((x) => x.index === this.duz?.no) ?? l.find(uyanik); } catch { /* izin yok */ }
    if (!p) { if (this.duz) { this.duz = null; this.veri = null; } return; }
    if (this.duz?.no !== p.index) this.duz = { no: p.index, marka: PS.test(p.id) ? 'ps' : 'xbox', ad: PS.test(p.id) ? 'PlayStation kolu' : XBOX.test(p.id) ? 'Xbox kolu' : 'Oyun kolu', id: p.id, yabanci: p.mapping !== 'standard' };
    if (this.tanitiyor) { this.veri = { ...SUS, zaman: performance.now() }; return; } // tuşlar tanıtılırken oyun kıpırdamaz
    const h = this.haritaOku?.(p);
    const b = (i) => !!p.buttons[i]?.pressed, a = (i) => p.axes[i] ?? 0;
    this.veri = {
      solX: a(0), solY: a(1), sagX: a(2), sagY: a(3), l2: p.buttons[6]?.value ?? 0, r2: p.buttons[7]?.value ?? 0,
      carpi: b(0), daire: b(1), kare: b(2), ucgen: b(3), l1: b(4), r1: b(5), create: b(8), options: b(9), l3: b(10), r3: b(11),
      yukariTus: b(12), asagiTus: b(13), solTus: b(14), sagTus: b(15), pad: b(17), mik: false, ...(p.touches?.[0]?.position ? { dokX: (p.touches[0].position[0] + 1) / 2, dokY: (p.touches[0].position[1] + 1) / 2 } : null), // yüzeyi veren tarayıcıda parmağın yeri de okunur
      gx: 0, gy: 0, gz: 0, ax: 0, ay: 1, az: 0, zaman: performance.now(), ...h,
    };
    this.duz.jiro = !!this.hareket?.(this.veri);
  },
  // hareket algılayıcısı olmayan kol: kamış R1 ve sağ çubukla
  get yalin() { return this.aygit?.opened ? !!this.jiroKapali?.() : !!this.duz && !this.duz.jiro; },
  // Bluetooth'ta kol kısa raporda kalabiliyor: veri gelene kadar özellik okunur, bir çıkış raporu yollanır
  _durtAn: 0, _durtNo: 0,
  _durt() {
    const an = performance.now(), a = this.aygit; if (an - this._durtAn < 700 || !a?.opened) return; this._durtAn = an;
    a.receiveFeatureReport([0x05, 0x09, 0x20][this._durtNo++ % 3]).catch(() => {}); this._ilk = true; this._sonGonderilen = ''; this.gonder();
  },
  _geldi: false, _acildi: 0, sessiz: false,
  _duzTitret() {
    const m = navigator.getGamepads?.()[this.duz.no]?.vibrationActuator, c = document.hidden ? { solMotor: 0, sagMotor: 0 } : this.cikis, an = performance.now();
    if (this.telTitret && !this.telTitret(c.solMotor, c.sagMotor, !!m?.playEffect)) return;
    if (!m?.playEffect) return;
    const s = Math.round(c.solMotor * 20) / 20, w = Math.round(c.sagMotor * 20) / 20, imza = s + '/' + w;
    if (imza === this._duzImza && (imza === '0/0' || an - this._duzZaman < 120)) return;
    if (imza !== '0/0' && an - this._duzZaman < 40) return;
    this._duzImza = imza; this._duzZaman = an;
    (imza === '0/0' && m.reset ? m.reset() : m.playEffect('dual-rumble', { duration: 200, strongMagnitude: s, weakMagnitude: w })).catch?.(() => {});
  },
  bluetooth: false,
  veri: null, // son okunan durum
  cikis: { solMotor: 0, sagMotor: 0, sag: [0x05], sol: [0x05], isik: [0, 90, 255], led: 0, mikIsik: 0 }, // led: alttaki beş küçük ışık (0-5 yanar), mikIsik: turuncu mikrofon ışığı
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

  get bagli() { return !!this.aygit?.opened || !!this.duz; },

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
    this.aygit = aygit; this._geldi = this.sessiz = false; this._acildi = performance.now();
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
    this._geldi = true;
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
      dokX: !(b(32) & 0x80) ? (b(33) | (b(34) & 0x0f) << 8) / 1920 : null, // dokunmatik yüzeyde parmak: 0 sol, 1 sağ
      dokY: !(b(32) & 0x80) ? (b(34) >> 4 | b(35) << 4) / 1080 : null, // 0 ileri (üst), 1 geri (alt)
      dok2X: !(b(36) & 0x80) ? (b(37) | (b(38) & 0x0f) << 8) / 1920 : null, // ikinci parmak
      dok2Y: !(b(36) & 0x80) ? (b(38) >> 4 | b(39) << 4) / 1080 : null,
      pil: b(52) & 0x0f, dolar: (b(52) >> 4) > 0, // pil 0-10
      zaman: performance.now(),
    };
    if (this.jiroKapali?.()) Object.assign(this.veri, { gx: 0, gy: 0, gz: 0, ax: 0, ay: 1, az: 0 });
    this._tepe.arti = Math.max(this._tepe.arti, this.veri.gx);
    this._tepe.eksi = Math.min(this._tepe.eksi, this.veri.gx);
  },

  async gonder() {
    if (this.duz) return void this._duzTitret();
    if (!this.aygit?.opened || this._mesgul) return;
    const c = document.hidden ? { ...this.cikis, solMotor: 0, sagMotor: 0, sag: [0x05], sol: [0x05] } : this.cikis; // oyun ekranda değilken kol titremez, tetikler boştur
    const r = new Uint8Array(47);
    r[0] = 0x01 | 0x02 | 0x04 | 0x08; // titreşim + iki tetik
    r[1] = 0x01 | 0x04 | 0x10; // mikrofon ışığı + ışık çubuğu + beş küçük ışık
    r[8] = c.mikIsik ? 1 : 0;
    r[43] = [0, 0x04, 0x0a, 0x15, 0x1b, 0x1f][c.led] ?? 0;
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
    Object.assign(this.cikis, { solMotor: 0, sagMotor: 0, sag: [0x05], sol: [0x05], led: 0 });
    this.gonder();
  },
};

// Tetik efektleri: [mod, parametreler...]
export const tetik = {
  bos: () => [0x05],
  direnc: (baslangic, guc) => [0x01, baslangic, Math.round(guc)],
  titre: (frekans, guc) => [0x06, frekans, Math.round(guc), 10],
};
