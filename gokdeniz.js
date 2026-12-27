// Göğün ve denizin sürprizleri: şimşek, kayan yıldız, gökkuşağı, gece yakamozu, caretta.
// Zamanları saatten çıkar: teknedeki herkes aynı anda aynı şeyi görür, odaya haber gitmez.
import * as THREE from 'three';
const rast = (n) => { const s = Math.sin(n * 127.1 + 269.5) * 43758.5453; return s - Math.floor(s); };
const TAU = Math.PI * 2, yon = (a, y, r) => { const c = Math.sqrt(1 - y * y) * r; return new THREE.Vector3(Math.cos(a) * c, y * r, Math.sin(a) * c); };
const ARA = 100 * 60e3, SURE = 55; // caretta: 100 dakikada bir şans, yarısında çıkar, 55 sn

function kabukDoku() { // üstten bakış: ortada beş levha, yanlarda beşer, kenarda çerçeve levhaları
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d'); g.fillStyle = '#c99a5a'; g.fillRect(0, 0, 256, 320);
  const levha = (l) => { const x = l.reduce((s, p) => s + p[0], 0) / l.length, y = l.reduce((s, p) => s + p[1], 0) / l.length, d = g.createRadialGradient(x, y, 2, x, y, 46); d.addColorStop(0, '#7a3d1a'); d.addColorStop(0.6, '#97552a'); d.addColorStop(1, '#6b3417'); g.fillStyle = d; g.beginPath(); l.forEach((p, i) => (i ? g.lineTo : g.moveTo).call(g, x + (p[0] - x) * 0.94, y + (p[1] - y) * 0.94)); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(226,176,104,.35)'; g.lineWidth = 1.4; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + x; g.beginPath(); g.moveTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); g.lineTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); g.stroke(); } };
  for (let i = 0; i < 5; i++) { const y = 28 + i * 53, w = i === 4 ? 22 : 31; levha([[128 - w * 0.6, y], [128 + w * 0.6, y], [128 + w, y + 26], [128 + w * 0.6, y + 53], [128 - w * 0.6, y + 53], [128 - w, y + 26]]);
    for (const s of [-1, 1]) levha([[128 + s * w * 0.6, y], [128 + s * w, y + 26], [128 + s * w * 0.6, y + 53], [128 + s * 92, y + 50 - i * 4], [128 + s * 96, y + 8 - i * 3]]); }
  g.strokeStyle = '#c99a5a'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; g.beginPath(); g.moveTo(128 + Math.cos(a) * 98, 160 + Math.sin(a) * 128); g.lineTo(128 + Math.cos(a) * 128, 160 + Math.sin(a) * 160); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function kaplumba() { // caretta: kabuk, baş, dört yüzgeç; burun -z, boyu 0,95 m
  const g = new THREE.Group(), mal = (renk) => new THREE.MeshStandardMaterial({ color: renk, roughness: 0.55 });
  const k = new THREE.SphereGeometry(1, 22, 14), p = k.attributes.position, r = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { // kalp biçimli kabuk, kemik levhalar
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); k.attributes.uv.setXY(i, 0.5 + x * 0.5, 0.5 - z * 0.5); c.set(y < -0.2 ? '#e8d2a4' : '#ffffff'); c.toArray(r, i * 3);
    p.setXYZ(i, x * 0.34 * (1 - 0.32 * Math.max(0, z)), y * (y > 0 ? 0.19 : 0.09), z * 0.43);
  }
  k.setAttribute('color', new THREE.BufferAttribute(r, 3)); k.computeVertexNormals();
  g.add(new THREE.Mesh(k, new THREE.MeshStandardMaterial({ map: kabukDoku(), vertexColors: true, roughness: 0.38 })));
  const deri = mal('#a8743c'), bas = new THREE.Group(), kafa = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 10), deri), gaga = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mal('#c79a58')), boyun = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.2, 4, 10), deri);
  kafa.scale.set(0.9, 0.82, 1.2); kafa.position.z = -0.16; gaga.position.set(0, -0.02, -0.265); boyun.rotation.x = Math.PI / 2; boyun.position.z = 0; bas.add(kafa, gaga, boyun);
  for (const x of [-1, 1]) { const goz = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshStandardMaterial({ color: '#0b0b0b', roughness: 0.15 })); goz.position.set(x * 0.078, 0.035, -0.215); bas.add(goz); }
  bas.position.set(0, 0.035, -0.4); g.add(bas); const kol = [];
  for (const x of [-1, 1]) for (const on of [1, 0]) {
    const u = on ? 0.48 : 0.22, e = on ? 0.13 : 0.1, geo = new THREE.SphereGeometry(1, 12, 8); geo.scale(u / 2, 0.018, e / 2); geo.translate(x * u / 2, 0, 0);
    const m = new THREE.Mesh(geo, deri); m.position.set(x * (on ? 0.22 : 0.15), 0.015, on ? -0.27 : 0.33); m.rotation.y = x * (on ? -0.55 : -0.8); kol.push({ m, x, on, y: m.rotation.y }); g.add(m);
  }
  g.userData = { bas, kol }; return g;
}

export function gokDenizKur({ sahne, gok, gunes, dalgaY, genislik, cak, sicrat, ses, seviye, bildir, sakin, yuva = () => true }) {
  const dene = {}; // sınama: { simsek, yildiz, kusak, caretta }
  // ---------- şimşek ----------
  const parlak = (renk) => new THREE.MeshBasicMaterial({ color: renk, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const halka = document.createElement('canvas'); halka.width = halka.height = 64; { const c = halka.getContext('2d'), r = c.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }
  const nokta = new THREE.CanvasTexture(halka), dal = new THREE.Mesh(new THREE.BufferGeometry(), parlak(0xdfe8ff)), isima = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), Object.assign(parlak(0x9fb4ff), { map: nokta }));
  dal.visible = isima.visible = false; dal.renderOrder = isima.renderOrder = -1; gok.add(isima, dal); let sNo = -1, sGor = false;
  function dalKur(n) { // kırık çizgi ve iki yan kol, göğün içinde ince şeritler
    const a = rast(n + 0.3) * TAU, P = [], ust = 0.2 + rast(n + 0.4) * 0.14, serit = (a0, y0, y1, en, tohum, sap) => {
      let x = a0; const N = 12, l = []; for (let i = 0; i <= N; i++) { l.push([x, y0 + (y1 - y0) * i / N]); x += (rast(tohum + i * 1.7) - 0.5) * 0.035 + sap; }
      for (let i = 0; i < N; i++) { const [x0, h0] = l[i], [x1, h1] = l[i + 1], w0 = en * (1 - i / N * 0.75), w1 = en * (1 - (i + 1) / N * 0.75), q = [yon(x0 - w0, h0, 3150), yon(x0 + w0, h0, 3150), yon(x1 - w1, h1, 3150), yon(x1 + w1, h1, 3150)]; for (const k of [0, 1, 2, 1, 3, 2]) P.push(q[k].x, q[k].y, q[k].z); } return l; };
    const ana = serit(a, ust, -0.01, 0.0042, n, 0); for (const k of [3, 6]) serit(ana[k][0], ana[k][1], ana[k][1] * 0.35, 0.0024, n + k * 9, (rast(n + k) - 0.5) * 0.04);
    dal.geometry.dispose(); dal.geometry = new THREE.BufferGeometry(); dal.geometry.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    isima.position.copy(yon(a, ust * 0.8, 3100)); isima.lookAt(0, 0, 0); isima.scale.set(2600, 1700, 1); return a;
  }
  function simsek(simdi, yagmur, bakisAci) {
    const DIL = 11e3, n = Math.floor(simdi / DIL), var_ = dene.simsek || (yagmur > 0.55 && rast(n) < 0.42 * yagmur), t = (simdi - (n + 0.15 + rast(n + 0.8) * 0.6) * DIL) / 1000;
    if (!var_ || t < 0 || t > 0.75) { if (sGor) { dal.visible = isima.visible = sGor = false; cak(0); } return; }
    if (sNo !== n) { sNo = n; const a = dalKur(n), uz = 0.25 + rast(n + 0.6) * 0.75; dal.uz = uz; ses(1.15 - uz * 0.85, Math.max(-0.8, Math.min(0.8, Math.sin(a + Math.PI / 2 - gok.rotation.y + bakisAci))), 0.7 + uz * 5.5); }
    const v = Math.max(Math.exp(-t * 9), t > 0.2 ? 0.6 * Math.exp(-(t - 0.2) * 8) : 0) * (1.1 - dal.uz * 0.5); // iki yumuşak parlama: göz yormaz
    dal.visible = t < 0.42; isima.visible = sGor = true; dal.material.opacity = Math.min(1, v * 1.6); isima.material.opacity = v * 0.8; cak(v);
  }
  // ---------- kayan yıldız ----------
  const izG = new THREE.BufferGeometry(); izG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(9), 3)); izG.setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1, 0, 0, 0, 0, 0, 0], 3));
  const iz = new THREE.Mesh(izG, parlak(0xeaf2ff)); iz.material.vertexColors = true; iz.visible = false; iz.frustumCulled = false; iz.renderOrder = -1; gok.add(iz); let yNo = -1, dilek = 0;
  function yildiz(simdi, gece, bulut, kam) {
    const DIL = 210e3, n = Math.floor(simdi / DIL), t = (simdi - (n + 0.1 + rast(n + 0.21) * 0.75) * DIL) / 1100;
    iz.visible = !!(gece && t > 0 && t < 1 && (dene.yildiz || (bulut < 0.45 && rast(n + 0.77) < 0.5))); if (!iz.visible) return;
    const a = rast(n + 0.13) * TAU, y = 0.32 + rast(n + 0.33) * 0.38, da = (rast(n + 0.53) < 0.5 ? -1 : 1) * (0.25 + rast(n + 0.63) * 0.25), yer = (u) => yon(a + da * u, y - 0.2 * u, 3000), b = yer(t), k = yer(Math.max(0, t - 0.45)), en = new THREE.Vector3().subVectors(k, b).cross(b).normalize().multiplyScalar(9);
    izG.attributes.position.array.set([b.x, b.y, b.z, k.x + en.x, k.y + en.y, k.z + en.z, k.x - en.x, k.y - en.y, k.z - en.z]); izG.attributes.position.needsUpdate = true; iz.material.opacity = Math.sin(t * Math.PI) ** 0.6;
    if (yNo !== n) { yNo = n; const v = b.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), gok.rotation.y).normalize(), bak = kam.getWorldDirection(new THREE.Vector3()); if (v.dot(bak) > 0.75 && simdi - dilek > 8 * 60e3) { dilek = simdi; setTimeout(() => bildir('Yıldız kaydı. Bir dilek tut!', 3.5), 900); } }
  }
  // ---------- gökkuşağı: güneşin tam karşısında, 42 derecelik yay ----------
  const kusak = (() => { const N = 90, S = [[43.2, 0, 0, 0], [42.6, 0.75, 0.02, 0.02], [42, 0.8, 0.22, 0], [41.5, 0.6, 0.5, 0], [41, 0.02, 0.5, 0.08], [40.5, 0, 0.16, 0.7], [40, 0.24, 0.03, 0.5], [39.6, 0, 0, 0]], P = [], R = [], I = [];
    for (const [d, r, g, b] of S) for (let i = 0; i <= N; i++) { const f = i / N * TAU, q = d * Math.PI / 180; P.push(Math.sin(q) * Math.cos(f) * 3050, Math.sin(q) * Math.sin(f) * 3050, Math.cos(q) * 3050); R.push(r, g, b); }
    for (let k = 0; k < S.length - 1; k++) for (let i = 0; i < N; i++) { const a = k * (N + 1) + i, b = a + N + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(R, 3)); g.setIndex(I);
    const m = new THREE.Mesh(g, parlak(0xffffff)); m.material.vertexColors = true; m.visible = false; m.frustumCulled = false; m.renderOrder = -1; gok.add(m); return m; })();
  let islak = 0, kusakSoz = 0; const ON = new THREE.Vector3(0, 0, 1);
  function gokKusagi(dt, gece, yagmur, bulut) {
    if (yagmur > 0.25) islak = Math.min(1, islak + dt / 20); else islak = Math.max(0, islak - dt / 150);
    const g = gece ? 0 : dene.kusak ? 1 : Math.min(1, islak * 2) * Math.max(0, 1 - yagmur / 0.35) * Math.max(0, 1 - Math.max(0, bulut - 0.55) * 2.4), op = kusak.material.opacity += (g * 0.42 - kusak.material.opacity) * Math.min(1, dt * 0.3);
    kusak.visible = op > 0.01; if (!kusak.visible) return; kusak.quaternion.setFromUnitVectors(ON, gunes.clone().negate().normalize());
    if (op > 0.18 && Date.now() - kusakSoz > 20 * 60e3) { kusakSoz = Date.now(); bildir('Gökkuşağı çıktı!', 3.5); }
  }
  // ---------- yakamoz: gece suya dokunan her şey parlar ----------
  const N = 420, yp = new Float32Array(N * 3), yr = new Float32Array(N * 3), T = Array.from({ length: N }, () => ({ om: 0, o: 1, x: 0, z: 0, vx: 0, vz: 0, g: 0 })), yg = new THREE.BufferGeometry(); yg.setAttribute('position', new THREE.BufferAttribute(yp, 3)); yg.setAttribute('color', new THREE.BufferAttribute(yr, 3));
  const yak = new THREE.Points(yg, new THREE.PointsMaterial({ size: 0.3, map: nokta, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); yak.visible = false; yak.frustumCulled = false; yak.renderOrder = 2; sahne.add(yak);
  let sira = 0, borc = 0, geceMi = false, canli = 0;
  const dog = (x, z, g, vx = 0, vz = 0, om = 1.6) => { const p = T[sira++ % (seviye() <= 2 ? 170 : N)]; Object.assign(p, { x, z, vx, vz, g, om, o: 0 }); };
  function isilti(x, z, g = 0.5) { if (!geceMi || Math.hypot(x, z) > 45) return; const n = Math.round(6 + Math.min(1.5, g) * 22); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = Math.random(); dog(x + Math.cos(a) * r * 0.25, z + Math.sin(a) * r * 0.25, 0.65 + Math.random() * 0.35, Math.cos(a) * (0.2 + r * 0.5), Math.sin(a) * (0.2 + r * 0.5), 1.1 + Math.random()); } }
  function yakamoz(dt, t, hiz, noktalar) {
    borc += dt * (geceMi && Math.abs(hiz) > 0.4 ? Math.min(150, Math.abs(hiz) * 30) : 0); borc = Math.min(borc, 16);
    while (borc > 1) { borc--; const s = Math.random() < 0.5 ? -1 : 1, z = -8.4 + Math.random() * 15.4, h = Math.abs(hiz), arka = h > 0.6 && Math.random() < 0.55; dog(arka ? (Math.random() - 0.5) * 3.6 : s * (genislik(z) + 0.05 + Math.random() * 0.25), arka ? 7.2 + Math.random() : z, 0.3 + Math.random() * 0.5 + Math.min(0.3, h * 0.06), s * (0.05 + h * 0.07), hiz * 0.9, arka ? 2.6 : 1.1 + Math.random()); }
    if (geceMi) for (const n of noktalar) if (n && Math.random() < dt * 5) dog(n.x + (Math.random() - 0.5) * 0.3, n.z + (Math.random() - 0.5) * 0.3, 0.55, 0, 0, 1.2);
    canli = 0; for (let i = 0; i < N; i++) { const p = T[i]; if (p.o >= 1) { yr[i * 3] = yr[i * 3 + 1] = yr[i * 3 + 2] = 0; continue; } canli++; p.o += dt / p.om; p.x += p.vx * dt; p.z += p.vz * dt; const v = Math.max(0, Math.sin(Math.min(1, p.o) ** 0.6 * Math.PI)) * p.g; yp[i * 3] = p.x; yp[i * 3 + 1] = dalgaY(p.x, p.z, t) + 0.03; yp[i * 3 + 2] = p.z; yr[i * 3] = v * 0.16; yr[i * 3 + 1] = v * 1.1; yr[i * 3 + 2] = v * 1.35; }
    yak.visible = canli > 0; if (canli) yg.attributes.position.needsUpdate = yg.attributes.color.needsUpdate = true;
  }
  // ---------- caretta: nefes almaya çıkar, bakar, dalar ----------
  let kap = null, dilim = -1, cik = 0, nefes = 0;
  function caretta(simdi, t) {
    const d = Math.floor(simdi / ARA), bas = dene.caretta || (d + 0.15 + rast(d + 0.4) * 0.7) * ARA, s = (simdi - bas) / 1000, no = dene.caretta ? 3 : d;
    if (!(s > 0 && s < SURE && (dene.caretta || rast(d + 0.9) < 0.5))) { if (kap?.visible) kap.visible = false; cik = 0; return; }
    if (dilim !== bas) { dilim = bas; cik = sakin() && (dene.caretta || yuva()) ? 1 : 0; if (cik) setTimeout(() => cik && bildir('Caretta! Nefes almaya çıktı.', 4), 3500); }
    if (!cik) return; if (!sakin()) { cik = 0; if (kap) kap.visible = false; return; }
    if (!kap) { kap = kaplumba(); kap.visible = false; sahne.add(kap); }
    const ya = rast(no + 0.2) < 0.5 ? -1 : 1, p = s / SURE, z = 6 - 13 * p, x = ya * (6.2 + Math.sin(p * 5 + no) * 0.9), y = s < 3 ? -1.3 + 1.305 * (s / 3) : s > SURE - 6 ? 0.005 - (s - SURE + 6) / 6 * 1.6 : 0.005 - 0.05 * Math.max(0, Math.sin(s * 0.5)), dal_ = s > SURE - 6 ? (s - SURE + 6) / 6 : 0;
    kap.visible = true; kap.position.set(x, dalgaY(x, z, t) + y, z); kap.rotation.set(-0.06 - dal_ * 0.75 + (s < 3 ? 0.3 * (1 - s / 3) : 0), Math.atan2(-(ya * Math.cos(p * 5 + no) * 4.5), 13) * -1, Math.sin(t * 0.9) * 0.05, 'YXZ');
    const { bas: b, kol } = kap.userData, kaldir = Math.max(0, Math.sin(s * 0.5 + 0.6)); b.rotation.x = kaldir * 0.55 - dal_ * 0.3; b.rotation.y = Math.sin(s * 0.37) * 0.35; b.position.y = 0.035 + kaldir * 0.05;
    for (const k of kol) { const f = t * (k.on ? 1.7 : 1.7) + (k.on ? 0 : 1.2); k.m.rotation.z = k.x * Math.sin(f) * (k.on ? 0.42 : 0.2); k.m.rotation.y = k.y + k.x * Math.cos(f) * (k.on ? 0.35 : 0.15); }
    if (kaldir > 0.97 && t > nefes && !dal_) { nefes = t + 6; sicrat(x, z - 0.5, 0.12); }
  }
  return {
    dene, isilti, get yakamoz() { return canli; }, get kaplumba() { return kap; }, get kusakVar() { return kusak.visible && kusak.material.opacity > 0.2; }, isik: dal,
    guncelle(dt, t, { gece, bulut, yagmur, hiz, kamera, bakis, noktalar = [] }) { const simdi = Date.now(); geceMi = gece; simsek(simdi, yagmur, bakis); yildiz(simdi, gece, bulut, kamera); gokKusagi(dt, gece, yagmur, bulut); yakamoz(dt, t, hiz, noktalar); caretta(simdi, t); },
  };
}
