// Dart 301, 1-4 kişi ya da eşli: sırayla üçer ok, tam sıfırlayan kazanır, aşan turu yanar. Nişan yavaş ve hep aynı sekizi çizer; basılı tutunca halka daralır, en dar anında bırakılan ok tam nişana gider.
import * as THREE from 'three';
import { SALON } from './tekne.js';
import { parlak } from './salon.js';

const DIZI = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5], TAM = 0.85, BZ = SALON.arka - 0.025;
// tahtadaki yer (metre, sağ ve yukarı artı) -> [puan, yazı]
export function puanla(x, y) {
  const r = Math.hypot(x, y) * 1000; if (r <= 6.35) return [50, 'Tam orta, 50']; if (r <= 15.9) return [25, 'Orta, 25']; if (r > 170) return [0, 'Dışarı'];
  const n = DIZI[Math.floor(((Math.atan2(x, y) / (Math.PI * 2) + 1 + 0.025) % 1) * 20)];
  return r >= 162 ? [n * 2, `Çift ${n}`] : r >= 99 && r <= 107 ? [n * 3, `Üçlü ${n}`] : [n, String(n)];
}
const YER = (n, r) => { const a = DIZI.indexOf(n) / 20 * Math.PI * 2; return [Math.sin(a) * r, Math.cos(a) * r]; };

export function kur({ grup, S, titret, bildir, parca, F, yolla, duyulur, kadro }) {
  const [BX, BY] = SALON.dart;
  { // tahta
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), R = (mm) => mm / 228 * 256; x.translate(256, 256); x.fillStyle = '#15130f'; x.beginPath(); x.arc(0, 0, 256, 0, 7); x.fill();
    for (let i = 0; i < 20; i++) { const a = (i - 0.5) / 20 * Math.PI * 2 - Math.PI / 2, b = a + Math.PI / 10; for (const [d, k] of [[170, 1], [162, 0], [107, 1], [99, 0]]) { x.fillStyle = k ? (i % 2 ? '#1f7a43' : '#b3262a') : (i % 2 ? '#e6d5b0' : '#1b1815'); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R(d), a, b); x.fill(); } }
    x.fillStyle = '#1f7a43'; x.beginPath(); x.arc(0, 0, R(15.9), 0, 7); x.fill(); x.fillStyle = '#b3262a'; x.beginPath(); x.arc(0, 0, R(6.6), 0, 7); x.fill();
    x.strokeStyle = '#b9b9b9'; x.lineWidth = 1; for (const d of [170, 162, 107, 99, 15.9]) { x.beginPath(); x.arc(0, 0, R(d), 0, 7); x.stroke(); } for (let i = 0; i < 20; i++) { const a = (i + 0.5) / 20 * Math.PI * 2; x.beginPath(); x.moveTo(Math.sin(a) * R(16), Math.cos(a) * R(16)); x.lineTo(Math.sin(a) * R(170), Math.cos(a) * R(170)); x.stroke(); }
    x.fillStyle = '#ddd'; x.font = '600 30px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; DIZI.forEach((n, i) => { const a = i / 20 * Math.PI * 2; x.fillText(n, Math.sin(a) * R(199), -Math.cos(a) * R(199)); });
    const d = new THREE.CanvasTexture(c); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4;
    const t = new THREE.Mesh(new THREE.CircleGeometry(0.2255, 48), new THREE.MeshBasicMaterial({ map: d })); t.rotation.y = Math.PI; t.position.set(BX, BY, BZ - 0.012); grup.add(t);
    const p = parca(); p.sil(0.235, 0.235, 0.03, '#2a2320', BX, BY, BZ + 0.004, Math.PI / 2, 0, 40); p.kutu(0.6, 0.006, 0.03, '#d8c9a4', BX, F + 0.004, BZ - 1.905); grup.add(p.ag());
  }
  const okGeo = (() => { // ucu sıfırda, gövdesi geride: saplanınca kuyruğu oyuncuya bakar
    const p = parca(); p.sil(0.0008, 0.0012, 0.03, '#cfd3d6', 0, 0, -0.015, Math.PI / 2, 0, 6); p.sil(0.0034, 0.003, 0.05, '#c9a54a', 0, 0, -0.055, Math.PI / 2, 0, 8); p.sil(0.0018, 0.0022, 0.045, '#26292c', 0, 0, -0.102, Math.PI / 2, 0, 6);
    for (const a of [0, Math.PI / 2]) p.koy(new THREE.BoxGeometry(0.034, 0.0012, 0.036), '#ffffff', 0, 0, -0.138, 0, 0, a); return p.ag().geometry;
  })();
  const mal = ['#ff8f5a', '#7fc4ff', '#8fe08a', '#ffd65c'].map((color) => new THREE.MeshBasicMaterial({ vertexColors: true, color })), oklar = [0, 1, 2].map(() => { const m = new THREE.Mesh(okGeo, mal[0]); m.visible = false; m.scale.setScalar(1.15); grup.add(m); return m; });
  const elde = new THREE.Mesh(okGeo, mal[0]); elde.visible = false; grup.add(elde);
  const cizgi = new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true, side: THREE.DoubleSide }), halka = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 40), cizgi), nok = new THREE.Mesh(new THREE.CircleGeometry(0.0028, 12), cizgi); for (const m of [halka, nok]) { m.renderOrder = 5; m.visible = false; grup.add(m); }

  const kac = () => Math.max(1, kadro().k.length), tk = (i) => (kadro().m === 'es' ? i % 2 : i), iz = []; let jiroT = 0; // eşli oyunda iki koltuk bir hesaba yazar
  let d = yeni(), nis = [0, 0], t = 0, tutT = -1, ucus = null, bekle = 0, botT = 0;
  function yeni() { return { n: 0, g: 0, p: Array(kadro().m === 'es' ? 2 : kac()).fill(301), s: 0, a: 0, b: 301, w: -1 }; }
  const kuyruk = [];
  const temizle = () => oklar.forEach((o) => (o.visible = false));
  const benSira = () => d.w < 0 && d.s === kadro().ben;
  const sekiz = () => { const k = jiroT > 0 ? 0.45 : 1; return [Math.sin(t * 1.9) * 0.0105 * k, Math.sin(t * 3.8) * 0.0065 * k]; }; // jiroskopla nişanda elin kendi titremesi yeter
  const gecSira = () => { d.a = 0; d.s = (d.s + 1) % kac(); d.b = d.p[tk(d.s)] ?? 301; };
  const hata = (s) => (Math.abs(s - TAM) < 0.05 ? 0 : (s - TAM - Math.sign(s - TAM) * 0.05) * 0.14); // erken bırakılan yukarı, geç bırakılan aşağı gider
  function at(x, y, uzak) { // ok yola çıkar; puan saplanınca yazılır
    const o = oklar[d.a]; if (d.a === 0) temizle(); o.material = mal[tk(d.s)]; o.visible = true; ucus = { o, x, y, t: 0 }; tutT = -1; if (duyulur()) S.akis?.();
    if (!uzak) yolla({ t: 'at', n: d.n, x: +x.toFixed(4), y: +y.toFixed(4) });
  }
  function saplandi() {
    const { x, y } = ucus; ucus = null; const [p, ad] = puanla(x, y), h = tk(d.s), kalan = (d.p[h] ?? 301) - p, ben = kadro().ben, bende = d.s === ben; if (duyulur()) { S.dip?.('kum', 1.6); if (p >= 40) S.secim(); } if (bende) titret([0.15, 0.5, 0.05]);
    d.n++; d.a++; if (kalan < 0) { if (duyulur()) bildir(`${ad}. Fazla geldi, tur yandı.`, 2); d.p[h] = d.b; d.a = 3; } else { d.p[h] = kalan; if (duyulur()) bildir(ad, 1.2); }
    if (kalan === 0) { d.w = h; bekle = 1.2; if (ben >= 0) { const bizim = h === tk(ben); if (bizim) { S.basari(); titret([0.4, 0.8, 0.12], [0.8, 1, 0.4, 0.3]); } bildir(bizim ? (kadro().m === 'es' ? 'Kazandınız!' : kac() < 2 ? `Bitti: ${Math.ceil(d.n / 3)} tur` : 'Kazandın!') : `${kadro().ad(d.s)} bitirdi.`, 3); } return; }
    if (d.a >= 3) { d.a = 3; bekle = 1.3; } else bekle = 0.25;
  }
  function botAt() { // ortalama bir oyuncu: çoğunlukla üçlü 20'ye, sonda kalan sayıya nişan alır
    const k = d.p[tk(d.s)], hedef = k === 50 ? [0, 0] : k <= 20 ? YER(k, 0.135) : k <= 40 && k % 2 === 0 ? YER(k / 2, 0.166) : k < 60 ? YER(Math.min(20, k - (k > 40 ? 40 : k - 1)), 0.135) : YER(20, 0.103);
    const e = () => (Math.random() + Math.random() + Math.random() - 1.5) * 0.046; at(hedef[0] + e(), hedef[1] + e());
  }
  return {
    basla() { const g = d.g + 1; d = yeni(); d.g = g; d.s = (g + 1) % kac(); kuyruk.length = 0; ucus = null; tutT = -1; bekle = 0.4; botT = 0; nis = [0, 0]; temizle(); }, birak() { tutT = -1; elde.visible = halka.visible = nok.visible = false; },
    eklendi() { d.p.push(Math.max(...d.p)); d.n++; }, durum: () => ({ ...d, p: [...d.p] }),
    esitle(y, zorla, kurucudan) { if (!Array.isArray(y?.p) || (!zorla && (y.g === d.g ? y.n <= d.n || ucus : !kurucudan)) || !y.p.length) return; const say = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v) || 0)); d = { n: say(y.n, 0, 9999), g: say(y.g, 0, 1e6), p: y.p.slice(0, 4).map((v) => say(v, 0, 301)), s: say(y.s, 0, kac() - 1), a: say(y.a, 0, 3), b: say(y.b, 0, 301), w: say(y.w, -1, 3) }; while (d.p.length < (kadro().m === 'es' ? 2 : kac())) d.p.push(301); ucus = null; bekle = d.a >= 3 ? 1 : 0.3; if (d.a === 0) temizle(); },
    geldi(y) { if (y.t === 'at' && kuyruk.length < 6) kuyruk.push(y); },
    al(y) { if (y.n === d.n && Number.isFinite(y.x) && Number.isFinite(y.y)) { if (d.a >= 3) { gecSira(); bekle = 0; } at(Math.max(-0.4, Math.min(0.4, y.x)), Math.max(-0.4, Math.min(0.4, y.y)), true); } },
    girdi(g, dt) {
      if (kadro().ben < 0) return; if (g.jiro) jiroT = 0.6; else jiroT -= dt;
      if (d.w >= 0) { if (g.bas && bekle <= 0) { this.basla(); yolla({ t: 'basla', d: this.durum() }); } return; }
      nis[0] = Math.max(-0.21, Math.min(0.21, nis[0] + g.dx * 0.42)); nis[1] = Math.max(-0.21, Math.min(0.21, nis[1] + g.dy * 0.42)); iz.push([t, nis[0], nis[1]]); while (iz.length > 1 && t - iz[1][0] > 0.13) iz.shift();
      if (!benSira() || ucus || bekle > 0 || d.a >= 3) { tutT = -1; return; }
      if (g.bas) tutT = 0;
      if (tutT >= 0 && (g.birak || (tutT > 0.12 && g.savur > 240) || tutT > 1.7)) { if (tutT < 0.12) { tutT = -1; return; } if (!g.birak && g.savur > 240) nis = [iz[0][1], iz[0][2]]; const s = sekiz(), h = Math.max(-0.12, Math.min(0.12, hata(tutT))); at(nis[0] + s[0], nis[1] + s[1] - h); }
    },
    adim(dt) {
      t += dt; if (tutT >= 0) tutT += dt; if (kuyruk.length && !ucus) this.al(kuyruk.shift()); if (bekle > 0) bekle -= dt;
      if (ucus) { ucus.t += dt / 0.3; const k = Math.min(1, ucus.t); ucus.o.position.set(BX - 0.14 + (0.14 - ucus.x) * k, BY - 0.08 + (0.08 + ucus.y) * k + Math.sin(k * Math.PI) * 0.05, BZ - 1.375 + 1.357 * k); ucus.o.rotation.set((0.5 - k) * 0.35, 0, k * 5); if (k >= 1) saplandi(); }
      else if (d.w < 0 && d.a >= 3 && bekle <= 0) { gecSira(); temizle(); bekle = 0.2; botT = 0; }
      else if (d.w < 0 && kadro().yonet && kadro().k[d.s] === 'bot' && bekle <= 0 && (botT += dt) > 0.9) { botT = 0; botAt(); }
      const n = benSira() && !ucus && d.a < 3; halka.visible = nok.visible = elde.visible = n;
      if (n) { const [a, b] = sekiz(), r = tutT < 0 ? 0.045 : 0.006 + Math.min(1, Math.abs(tutT - TAM) / TAM) * 0.039; halka.position.set(BX - nis[0] - a, BY + nis[1] + b, BZ - 0.03); nok.position.copy(halka.position); halka.scale.setScalar(r); cizgi.color.set(tutT >= 0 && Math.abs(tutT - TAM) < 0.05 ? '#7dff9a' : '#ffffff'); elde.material = mal[tk(d.s)]; const c = tutT < 0 ? 0 : Math.min(1, tutT / TAM); elde.position.set(BX - 0.08 + nis[0] * -0.4, BY - 0.075 + nis[1] * 0.4, 4.52 - c * 0.06); elde.rotation.set(-0.12 - c * 0.12, -0.12, 0); }
    },
    goz(v, h) { v.set(BX, BY + 0.03, BZ - 0.725); h.set(BX - nis[0] * 0.25, BY + nis[1] * 0.25, BZ); },
    hud: () => { const q = kadro(), es = q.m === 'es', n = es ? 2 : kac(), b = q.ben, k = d.p[tk(b)] ?? 0, son = k === 50 ? 'tam orta' : k <= 20 ? String(k) : k <= 40 && k % 2 === 0 ? `çift ${k / 2}` : k <= 60 && k % 3 === 0 ? `üçlü ${k / 3}` : '';
      return { kutu: Array.from({ length: n }, (_, i) => ({ ad: es ? q.ad(i) + ' + ' + q.ad(i + 2) : q.ad(i), puan: d.p[i] ?? 301 })), sira: d.w >= 0 ? -1 : tk(d.s), guc: -1, dugme: d.w >= 0 ? 'Yeniden' : 'At', alt: b < 0 ? 'Bu oyun bitince sıra sana gelir' : d.w >= 0 ? `${d.w === tk(b) ? (n < 2 ? 'Bitirdin' : es ? 'Kazandınız' : 'Kazandın') : es ? 'Karşı takım kazandı' : q.ad(d.w) + ' kazandı'} · {bas}: yeniden` : d.s === b ? `{tut}, halka daralınca bırak${son ? ' · bitiriş: ' + son : ''}` : q.ad(d.s) + ' atıyor' }; },
    _: { d: () => d, at, nis: () => nis },
  };
}
