// Su altı kamerası: misinaya takılan küçük kamera. Ayrı bir sahnede yemi, dibi ve oyundaki gerçek balıkları gösterir;
// ana görüntünün üstüne, ekranın bir köşesine çizilir (ayrı çizim yüzeyi açmaz).
import * as THREE from 'three';
import { balikModeli } from './balik.js';
import { TURLER } from './turler.js';
import { yemSekli } from './yemsekil.js';
import { yerele, dunyaya } from './yon.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const EN_COK = [3, 3, 4, 4, 5, 6, 6, 7, 8, 8], GORUS = 5.5;
const karma = (a, b, c = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x); };
const karis = (a, b, k) => a + (b - a) * k;

function zeminDoku(tur) {
  const n = 512, k = Object.assign(document.createElement('canvas'), { width: n, height: n }), c = k.getContext('2d');
  c.fillStyle = tur === 'kaya' ? '#77766a' : tur === 'ot' ? '#8a8763' : '#b7a883'; c.fillRect(0, 0, n, n);
  for (let i = 0; i < 5200; i++) { const v = karma(i, 1); c.fillStyle = `rgba(${v > 0.5 ? '255,246,220' : '30,28,18'},${0.05 + karma(i, 2) * 0.16})`; const r = 0.6 + karma(i, 3) * (tur === 'kaya' ? 7 : 1.8); c.beginPath(); c.ellipse(karma(i, 4) * n, karma(i, 5) * n, r * 0.7, r * (0.4 + karma(i, 6) * 0.4), karma(i, 7) * 3, 0, 7); c.fill(); }
  if (tur !== 'kaya') for (let i = 0; i < 15; i++) for (const [renk, o] of [['rgba(40,34,20,.24)', 0], ['rgba(255,248,220,.24)', 6]]) { // kum dalgacıkları; kenarda kendine kavuşur
    c.strokeStyle = renk; c.lineWidth = 6; c.beginPath(); for (let x = 0; x <= n; x += 8) { const y = i * n / 15 + o + Math.sin(x / n * Math.PI * 4 + i * 0.7) * 6; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  const t = new THREE.CanvasTexture(k); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const nokta = () => { const k = Object.assign(document.createElement('canvas'), { width: 16, height: 16 }), c = k.getContext('2d'), g = c.createRadialGradient(8, 8, 1, 8, 8, 8); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(0, 0, 16, 16); return new THREE.CanvasTexture(k); };
// uzakta su kararır: arka plan, yukarısı aydınlık bir kubbe
function kubbe() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ust: { value: new THREE.Color() }, orta: { value: new THREE.Color() } },
    vertexShader: 'varying vec3 y;void main(){y=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 y;uniform vec3 ust,orta;void main(){float k=smoothstep(.05,1.,normalize(y).y);gl_FragColor=vec4(mix(orta,ust,k),1.);\n#include <colorspace_fragment>\n}' });
  return new THREE.Mesh(new THREE.SphereGeometry(20, 20, 12), m);
}

export function suAltiKur({ cizici, kutu, seviye }) {
  const s = new THREE.Scene(), kam = new THREE.PerspectiveCamera(58, 1.6, 0.05, 40), sis = s.fog = new THREE.Fog(0x124a5c, 0.6, GORUS + 2);
  const gok = kubbe(); s.add(gok);
  const yari = new THREE.HemisphereLight(0xbfeaf0, 0x3a4a3a, 1.6), gun = new THREE.DirectionalLight(0xd8fbff, 1.4), fener = new THREE.SpotLight(0xeaf6ff, 0, 9, 0.75, 0.7, 1.1); gun.position.set(0.4, 5, 0.6); s.add(yari, gun, gun.target, fener, fener.target);
  // dip: dünyaya bağlı, tekne dönse de yerinde durur
  const dip = new THREE.Group(), DOKU = {}, zemin = new THREE.Mesh(new THREE.PlaneGeometry(26, 26, 40, 40), new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 })); zemin.rotation.x = -Math.PI / 2; dip.add(zemin); s.add(dip);
  let bitki = null, yerAnahtar = '', W = [0, 0];
  const tas = new THREE.MeshStandardMaterial({ color: 0xd8d0b8, roughness: 1, map: zeminDoku('kaya') }), yosun = new THREE.MeshStandardMaterial({ color: 0xa9ba78, roughness: 1, map: tas.map }), pas = new THREE.MeshStandardMaterial({ color: 0x5c4636, roughness: 1, side: THREE.DoubleSide, map: tas.map });
  const erisY = { value: 0 }, eris = new THREE.MeshStandardMaterial({ color: 0x6d9c46, roughness: 0.8, side: THREE.DoubleSide });
  eris.onBeforeCompile = (h) => { h.uniforms.zaman = erisY; h.vertexShader = 'uniform float zaman;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat eg=transformed.y*transformed.y*.45; transformed.x+=sin(zaman*1.1+instanceMatrix[3].x*2.)*eg; transformed.z+=cos(zaman*.8+instanceMatrix[3].z*2.)*eg*.6;\n#endif'); };
  const yaprak = new THREE.PlaneGeometry(0.022, 0.7, 1, 5); yaprak.translate(0, 0.35, 0);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), O = new THREE.Vector3();
  function dipKur(tur, X, Z, batik) {
    const gx = Math.round(X / 6), gz = Math.round(Z / 6), a = [tur, gx, gz, batik ? 1 : 0].join(); if (a === yerAnahtar) return; yerAnahtar = a; W = [gx * 6, gz * 6];
    if (bitki) { dip.remove(bitki); bitki.traverse((n) => { if (n.geometry && n.geometry !== yaprak) n.geometry.dispose(); n.dispose?.(); }); } bitki = new THREE.Group(); dip.add(bitki);
    const d = (DOKU[tur] ??= zeminDoku(tur)); d.repeat.set(9, 9); zemin.material.map = d; zemin.material.needsUpdate = true;
    // zemin hafif engebeli: yükseklik dünya koordinatından gelir, kare değişince kırılmaz
    const p = zemin.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, yuk(W[0] + p.getX(i), W[1] - p.getY(i), tur)); p.needsUpdate = true; zemin.geometry.computeVertexNormals();
    const taslar = new THREE.Group(), n = tur === 'kaya' ? 46 : tur === 'ot' ? 8 : 5, dolu = seviye() > 3 ? 1 : 0.5;
    for (let cx = -5; cx <= 5; cx++) for (let cz = -5; cz <= 5; cz++) { // her 2 m karede kendi tohumundan taş
      const kx = gx * 3 + cx, kz = gz * 3 + cz; if (karma(kx, kz, 3) * 121 > n) continue;
      const r = (tur === 'kaya' ? 0.16 : 0.07) + karma(kx, kz, 4) * (tur === 'kaya' ? 0.5 : 0.14), x = cx * 2 + karma(kx, kz, 5) * 1.6 - 0.8, z = cz * 2 + karma(kx, kz, 6) * 1.6 - 0.8; if (Math.hypot(x, z) < 0.0) continue;
      let g = new THREE.IcosahedronGeometry(r, seviye() > 5 ? 4 : seviye() > 2 ? 3 : 2), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const nx = q.getX(i) / r, ny = q.getY(i) / r, nz = q.getZ(i) / r, u = 0.85 + Math.sin(nx * 3.1 + kx) * 0.13 + Math.sin(ny * 4.3 + kz) * 0.1 + Math.sin(nz * 3.7 + kx * 2) * 0.13 + Math.sin(nx * 11 + nz * 9 + kz) * 0.035; q.setXYZ(i, q.getX(i) * u, q.getY(i) * u * 0.7, q.getZ(i) * u); } { const c = mergeVertices(g.deleteAttribute('normal').deleteAttribute('uv')); c.computeVertexNormals(); const P2 = c.attributes.position, u = new Float32Array(P2.count * 2); for (let i = 0; i < P2.count; i++) { u[i * 2] = (P2.getX(i) + P2.getY(i) * 0.7) * 0.9; u[i * 2 + 1] = (P2.getZ(i) + P2.getY(i) * 0.7) * 0.9; } c.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.dispose(); g = c; }
      const m = new THREE.Mesh(g, karma(kx, kz, 7) < 0.4 ? yosun : tas); m.position.set(x, yuk(W[0] + x, W[1] + z, tur) + r * 0.02, z); taslar.add(m);
    }
    if (batik) { // batık mavnanın bordası ve postaları
      const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.05, 6, 14, Math.PI * (i % 3 === 1 ? 0.62 : 0.9)), pas); t.position.set(i * 0.7 - 2, 0, 0); t.rotation.y = Math.PI / 2; g.add(t); }
      for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(4.4 - i * 0.5, 0.26, 0.05), pas); t.position.set(-0.1 - i * 0.2, 0.3 + i * 0.36, 1.5 - i * i * 0.05); g.add(t); }
      g.position.set(-X + 0, 0, 0); g.position.set(X - W[0] - 2.6, -0.15, Z - W[1] - 4.1); g.rotation.set(0.1, 0.5, 0.12); taslar.add(g);
    }
    { // aynı malzemeli parçalar tek çizim olur
      taslar.updateMatrixWorld(true); const kume = new Map(); taslar.traverse((m) => { if (m.isMesh) { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry; g.applyMatrix4(m.matrixWorld); (kume.get(m.material) ?? kume.set(m.material, []).get(m.material)).push(g); } });
      for (const [mal, l] of kume) { bitki.add(new THREE.Mesh(mergeGeometries(l), mal)); l.forEach((g) => g.dispose()); }
    }
    if (tur !== 'kum') { const say = Math.round((tur === 'ot' ? 900 : 130) * dolu), i = new THREE.InstancedMesh(yaprak, eris, say); for (let k = 0; k < say; k++) { const ob = Math.floor(k / 14), x = (karma(gx * 9 + ob, gz, 11) - 0.5) * 13 + (karma(k, gx, 12) - 0.5) * 0.5, z = (karma(gx, gz * 7 + ob, 13) - 0.5) * 13 + (karma(k, gz, 14) - 0.5) * 0.5, b = 0.45 + karma(k, 2, 15) * 0.8; Q.setFromEuler(E.set((karma(k, 3) - 0.5) * 0.4, karma(k, 4) * 6, (karma(k, 5) - 0.5) * 0.4)); i.setMatrixAt(k, M.compose(V.set(x, yuk(W[0] + x, W[1] + z, tur) - 0.02, z), Q, O.set(1, b, 1))); } i.frustumCulled = false; bitki.add(i); }
  }
  const yuk = (X, Z, tur) => (Math.sin(X * 0.9 + 1.3) * Math.cos(Z * 0.7) + Math.sin(X * 2.3 + Z * 1.7) * 0.35) * (tur === 'kaya' ? 0.14 : 0.05);
  // askıda parçacıklar (deniz karı)
  const KN = 130, kp = new Float32Array(KN * 3), kg = new THREE.BufferGeometry(); for (let i = 0; i < KN * 3; i++) kp[i] = (Math.random() - 0.5) * 5; kg.setAttribute('position', new THREE.BufferAttribute(kp, 3));
  const kar = new THREE.Points(kg, new THREE.PointsMaterial({ color: 0xdff2ee, size: 2, sizeAttenuation: false, map: nokta(), transparent: true, opacity: 0.45, depthWrite: false })); kar.frustumCulled = false; s.add(kar);
  // takım: yem, iğne, köstek, kurşun, misina
  const yemG = new THREE.Group(), igne = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0022, 6, 16, Math.PI * 1.35), new THREE.MeshStandardMaterial({ color: 0xc8d0d4, metalness: 0.9, roughness: 0.25 })), kursun = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), new THREE.MeshStandardMaterial({ color: 0x4d5257, metalness: 0.6, roughness: 0.5 })); kursun.scale.set(0.8, 1.35, 0.8);
  let sekil = null, sekilAd = ''; yemG.add(igne); igne.position.y = 0.012; s.add(yemG, kursun);
  const ipG = new THREE.BufferGeometry(); ipG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9 * 3), 3)); const ip = new THREE.Line(ipG, new THREE.LineBasicMaterial({ color: 0xe8f6f4, transparent: true, opacity: 0.75 })); ip.frustumCulled = false; s.add(ip);

  const depo = {}, elde = new Map(); // oyundaki balık → buradaki model
  const modelVer = (b) => { let m = elde.get(b); if (m) return m; m = (depo[b.id] ??= []).pop() ?? balikModeli(TURLER[b.id]); m.traverse((n) => { if (n.material) n.material.envMapIntensity = 0.5; n.frustumCulled = false; }); m.scale.setScalar(b.olcek); m.rotation.order = 'YXZ'; s.add(m); elde.set(b, m); return m; };
  const modelAl = (b) => { const m = elde.get(b); s.remove(m); elde.delete(b); depo[b.id].push(m); };
  const pen = document.createElement('div'); pen.id = 'suKam'; pen.hidden = true; pen.innerHTML = '<b></b><i></i>'; document.body.append(pen); const [yazi] = pen.children;
  let aci = 0.7, uz = 0.95, dal = 0, hazir = false, yer = null, gorunur = false, sonYazi = '', titre = 0;
  const bak = new THREE.Vector3(), hedef = new THREE.Vector3(), eskiRenk = new THREE.Color();
  const RENK = { gunduz: [0x5fc4cc, 0x17607a], sabah: [0x6fb4b8, 0x1a5568], batim: [0xa88f70, 0x1e4456], gece: [0x07161d, 0x040e14] };

  // d: { acik, dt, t, yem:{x,z}, derin, dipDerin, dipTur, batik, dipte, balik (yemdeki), liste, tekne, yemAd, yemVar, hal, tik, vakit, akis:[x,z] }
  function yerles(d) { // bulucunun altına (dokunmatik) ya da soluna oturur
    const r = kutu.getBoundingClientRect(); if (!r.width) return false; const dok = document.body.classList.contains('dokun');
    const w = dok ? Math.max(150, r.width) : Math.min(400, Math.max(230, r.width * 0.95)), h = w * (dok ? 0.6 : 0.62), x = dok ? r.right - w : r.left - w - 12, y = dok ? r.bottom + 6 : r.bottom - h;
    if (!yer || Math.abs(yer.x - x) + Math.abs(yer.y - y) + Math.abs(yer.w - w) > 0.5) { yer = { x, y, w, h }; Object.assign(pen.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); } return true;
  }
  return {
    get acik() { return gorunur; },
    guncelle(d) {
      gorunur = !!d.acik && yerles(d); if (pen.hidden === gorunur) { pen.hidden = !gorunur; document.body.classList.toggle('sukam', gorunur); } if (!gorunur) { if (elde.size) for (const b of [...elde.keys()]) modelAl(b); return; }
      const { dt, t } = d, tk = d.tekne, dv = d.dipDerin, yh = Math.max(0.06, dv - d.derin), sav = d.hal === 'cekim';
      erisY.value = t;
      const [X, Z] = dunyaya(tk, d.yem.x, d.yem.z); if (yh < 9) dipKur(d.dipTur, X, Z, d.batik); dip.visible = yh < 9 && !!bitki;
      const [lx, lz] = yerele(tk, W[0], W[1]); dip.position.set(lx - d.yem.x, -dv, lz - d.yem.z); dip.rotation.y = -tk.h;
      const zeminY = -dv + (dip.visible ? yuk(X, Z, d.dipTur) : 0), y0 = Math.max(-d.derin, zeminY + 0.05);
      // renkler: derine indikçe koyulaşır; gece ve derinde kameranın ışığı yanar
      const gece = d.vakit === 'gece', [ust, orta] = RENK[d.vakit] ?? RENK.gunduz, k = Math.min(1, d.derin / 55); gok.material.uniforms.ust.value.set(ust).multiplyScalar(1 - k * 0.6); gok.material.uniforms.orta.value.set(orta).multiplyScalar(1.15 - k * 0.6); sis.color.copy(gok.material.uniforms.orta.value);
      yari.intensity = (gece ? 0.3 : 3) * (1 - k * 0.5); gun.intensity = (gece ? 0.05 : 2.2) * (1 - k * 0.7) * (0.85 + Math.sin(t * 1.7) * 0.1 + Math.sin(t * 2.9) * 0.07); fener.intensity = gece ? 4.5 : 3 * k; kar.material.size = Math.max(1.6, cizici.getPixelRatio() * 2.6); gok.position.copy(kam.position);
      // yem ve takım
      titre = Math.max(0, titre - dt * 5); if (d.tik) titre = 1; const b0 = d.balik, uc = b0 && (d.hal === 'vurdu' || sav), sal = Math.sin(t * 0.9) * 0.012;
      if (sekilAd !== d.yemAd) { sekilAd = d.yemAd; if (sekil) yemG.remove(sekil); sekil = yemSekli(d.yemAd); sekil.scale.setScalar(1.25); yemG.add(sekil); } if (sekil) sekil.visible = d.yemVar;
      yemG.visible = !uc; yemG.position.set(sal + Math.sin(t * 47) * titre * 0.012, y0 + 0.03 + Math.sin(t * 39) * titre * 0.01, Math.sin(t * 0.7) * 0.01); yemG.rotation.set(Math.sin(t * 1.3) * 0.12 + titre * Math.sin(t * 50) * 0.3, t * 0.12, Math.sin(t * 0.8) * 0.15);
      const dipli = d.dipte && !sav, kx = d.akis[0], kz = d.akis[1]; if (dipli) kursun.position.set(-kx * 0.34, zeminY + 0.03, -kz * 0.34); else kursun.position.set(0, y0 + (sav ? 0.7 : 0.34), 0);
      // balıklar
      const n = EN_COK[seviye() - 1] ?? 6, yakin = d.liste.filter((b) => b === b0 || (!b.zipla && b.mesgul !== 'elde' && Math.hypot(b.x - d.yem.x, b.z - d.yem.z) < GORUS && Math.abs(-b.y - d.derin) < 3.2)).sort((a, b) => (b === b0) - (a === b0) || Math.hypot(a.x - d.yem.x, a.z - d.yem.z) - Math.hypot(b.x - d.yem.x, b.z - d.yem.z)).slice(0, n);
      for (const b of [...elde.keys()]) if (!yakin.includes(b)) modelAl(b); let yeni = 0;
      for (const b of yakin) {
        if (!elde.has(b) && b !== b0 && yeni++) continue; const m = modelVer(b), L = b.olcek; let x = b.x - d.yem.x, z = b.z - d.yem.z, y = Math.max(b.y, zeminY + L * 0.2), a = b.aci; const c = Math.cos(a), si = Math.sin(a), ag = m.userData.agiz;
        if (b === b0) { // oyunda balığın ortası yeme gelir; burada ağzı yeme değsin
          const yk = Math.max(0, 1 - Math.max(0, Math.hypot(x, z) - 0.1) / (0.5 + L)), ileri = d.tik ? 0.03 : 0.055 * (uc ? 0 : 1); x -= c * (ag.x * L + ileri) * yk; z += si * (ag.x * L + ileri) * yk; y = karis(y, y0 + 0.03 - ag.y * L, yk);
          m.rotation.z += ((uc && !sav ? 0.35 : yk > 0.6 ? -0.22 : 0) + (sav ? 0.35 + Math.sin(t * 9) * 0.12 : 0) - m.rotation.z) * Math.min(1, dt * 5); if (uc && !sav) y += 0.05;
        } else m.rotation.z += (Math.max(-0.5, Math.min(0.5, (b.vy ?? 0) * 0.6)) - m.rotation.z) * Math.min(1, dt * 3);
        m.position.set(x, y, z); m.rotation.y = a; m.visible = true; m.userData.yuz(b.faz, sav && b === b0 ? 1.6 : Math.min(1.2, Math.max(0.35, 0.35 + b.hiz / L * 0.3)));
      }
      // misina: kurşundan yukarı; köstek kurşundan yeme (ya da balığın ağzına)
      { const p = ipG.attributes.position; const ax = yemG.position.x, ay = yemG.position.y + 0.03, az = yemG.position.z; let ux = ax, uy = ay, uz2 = az; if (uc && elde.get(b0)) { const m = elde.get(b0), g = m.userData.agiz.x * b0.olcek; ux = m.position.x + Math.cos(b0.aci) * g; uy = m.position.y + 0.02 + g * Math.sin(m.rotation.z); uz2 = m.position.z - Math.sin(b0.aci) * g; }
        for (let i = 0; i < 9; i++) { if (i < 6) { const q = i / 5; p.setXYZ(i, karis(ux, kursun.position.x, q), karis(uy, kursun.position.y, q) - (dipli && !uc ? Math.sin(q * Math.PI) * 0.03 : 0), karis(uz2, kursun.position.z, q)); } else { const q = (i - 5) / 3; p.setXYZ(i, kursun.position.x - kx * q * 1.6, kursun.position.y + q * 7, kursun.position.z - kz * q * 1.6); } } p.needsUpdate = true; }
      { const a = kg.attributes.position; for (let i = 0; i < KN; i++) { let x = a.getX(i) + kx * dt * 0.12, y = a.getY(i) - dt * 0.03, z = a.getZ(i) + kz * dt * 0.12; if (x > 2.5) x -= 5; if (x < -2.5) x += 5; if (z > 2.5) z -= 5; if (z < -2.5) z += 5; if (y < -2.5) y += 5; a.setXYZ(i, x, y, z); } a.needsUpdate = true; kar.position.set(0, y0 + 0.4, 0); }
      // kamera: yemdeki balığı yandan görecek yana ağır ağır döner
      let ha = aci + dt * 0.03, hu = 0.85; if (b0) { hu = 0.62 + b0.olcek * 1.35; const yan = -b0.aci + Math.PI / 2, f = (((yan - aci) % Math.PI) + Math.PI * 1.5) % Math.PI - Math.PI / 2; ha = aci + Math.max(-0.9, Math.min(0.9, f)) * dt * 0.9; } aci = ha; uz += (hu - uz) * Math.min(1, dt * 1.2);
      const oy = b0 && elde.get(b0) ? elde.get(b0).position : null; hedef.set(oy ? oy.x * 0.5 : 0, y0 + (oy ? (oy.y - y0) * 0.5 + 0.03 : 0.08), oy ? oy.z * 0.5 : 0); if (!hazir || Math.abs(bak.y - hedef.y) > 3) { bak.copy(hedef); hazir = true; } else bak.lerp(hedef, Math.min(1, dt * (sav ? 8 : 3)));
      kam.position.set(bak.x + Math.cos(aci) * uz, Math.max(zeminY + 0.2, bak.y + uz * 0.24 + Math.sin(t * 0.6) * 0.02), bak.z + Math.sin(aci) * uz); kam.lookAt(bak); kam.rotation.z += Math.sin(t * 0.5) * 0.03 + titre * 0.004; kam.updateMatrixWorld();
      fener.position.copy(kam.position); fener.target.position.copy(bak); fener.target.updateMatrixWorld();
      const y = `${d.derin.toFixed(1).replace('.', ',')} m`; if (y !== sonYazi) yazi.textContent = 'SU ALTI · ' + (sonYazi = y);
    },
    ciz(cevre) {
      if (!gorunur || !yer) return; const { x, y, w, h } = { x: yer.x + 4, y: yer.y + 4, w: yer.w - 8, h: yer.h - 8 }, H = cizici.domElement.clientHeight, oto = cizici.autoClear, golge = cizici.shadowMap.autoUpdate; cizici.getClearColor(eskiRenk);
      s.environment = cevre ?? null; s.environmentIntensity = 0.35; if (Math.abs(kam.aspect - w / h) > 0.001) { kam.aspect = w / h; kam.updateProjectionMatrix(); }
      cizici.shadowMap.autoUpdate = false; cizici.autoClear = false; cizici.setScissorTest(true); cizici.setScissor(x, H - y - h, w, h); cizici.setViewport(x, H - y - h, w, h);
      try { cizici.clearDepth(); cizici.render(s, kam); } finally { cizici.setScissorTest(false); cizici.setViewport(0, 0, cizici.domElement.clientWidth, H); cizici.setScissor(0, 0, cizici.domElement.clientWidth, H); cizici.autoClear = oto; cizici.shadowMap.autoUpdate = golge; }
    },
    _: { s, kam, elde, get yer() { return yer; } },
  };
}
const stil = document.createElement('style');
stil.textContent = `#suKam{position:fixed;border-radius:11px;border:5px solid #13242d;outline:1px solid rgba(150,205,228,.4);outline-offset:-1px;box-shadow:0 4px 16px #0006;pointer-events:none;box-sizing:border-box;background:radial-gradient(ellipse at center,#0000 52%,#00131c99 100%);z-index:2} #suKam b{position:absolute;left:7px;top:4px;font:700 12px system-ui;letter-spacing:.4px;color:#eafcff;text-shadow:0 1px 3px #000c} #suKam i{position:absolute;right:7px;top:7px;width:9px;height:9px;border-radius:50%;background:#ff4b3e;animation:suKamYan 1.6s infinite}
@keyframes suKamYan{50%{opacity:.25}} body.perde #suKam,body.kiyi #suKam{visibility:hidden} body.dokun.sukam #radar{visibility:hidden} @media (max-height:520px){#suKam b{font-size:10.5px;left:5px;top:3px} #suKam i{width:7px;height:7px;top:6px}}`;
document.head.append(stil);
