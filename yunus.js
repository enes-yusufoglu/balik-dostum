// Yunuslar: ara sıra küçük bir sürü tekneye eşlik eder. Zamanı saatten çıkar, teknedeki herkes aynı anda aynı yerde görür.
import * as THREE from 'three';
const ARA = 75 * 60e3, SURE = 48; // 75 dakikada bir şans, yarısında gelir; 48 sn eşlik
const rast = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function govde() { // boyuna halkalardan gövde, sırt yüzgeci, yan yüzgeçler, yatay kuyruk; 2,2 m, burun -z
  const P = [], R = [], I = [], K = [[-1.12, 0.012, -0.03], [-1.06, 0.035, -0.035], [-0.94, 0.05, -0.03], [-0.9, 0.09, -0.005], [-0.78, 0.15, 0.01], [-0.55, 0.205, 0], [-0.2, 0.24, 0], [0.15, 0.225, 0.005], [0.5, 0.16, 0.02], [0.78, 0.09, 0.035], [0.98, 0.045, 0.04], [1.06, 0.02, 0.04]], N = 12;
  const sirt = new THREE.Color('#364654'), yan = new THREE.Color('#74899a'), karin = new THREE.Color('#e4e8ea'), c = new THREE.Color();
  for (const [z, r, y] of K) for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, u = Math.cos(a); P.push(Math.sin(a) * r * 0.86, y + u * r, z); c.copy(u > 0.25 ? sirt : u > -0.35 ? yan : karin); if (u > 0 && u <= 0.4) c.lerp(yan, 0.4); R.push(c.r, c.g, c.b); }
  for (let k = 0; k < K.length - 1; k++) for (let i = 0; i < N; i++) { const a = k * (N + 1) + i, b = a + N + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const kanat = (l) => { const o = P.length / 3; for (const [x, y, z] of l) { P.push(x, y, z); R.push(sirt.r, sirt.g, sirt.b); } for (let i = 1; i < l.length - 1; i++) I.push(o, o + i, o + i + 1, o, o + i + 1, o + i); };
  kanat([[0, 0.2, -0.12], [0, 0.34, 0.06], [0, 0.45, 0.24], [0, 0.36, 0.22], [0, 0.2, 0.26]]);
  for (const s of [-1, 1]) { kanat([[s * 0.17, -0.08, -0.5], [s * 0.34, -0.2, -0.32], [s * 0.42, -0.27, -0.16], [s * 0.18, -0.12, -0.28]]); kanat([[0, 0.04, 0.96], [s * 0.14, 0.04, 1.0], [s * 0.31, 0.04, 1.2], [s * 0.12, 0.04, 1.13], [0, 0.04, 1.1]]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(R, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export function yunusKur({ sahne, dalgaY, sicrat, sesi, uygun, geldi }) {
  let suru = null, dilim = -1, deneme = 0;
  const kur = () => { const g = govde(), m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.05, side: THREE.DoubleSide }); suru = Array.from({ length: 5 }, (_, i) => { const y = new THREE.Mesh(g, m); y.scale.setScalar(i === 4 ? 0.68 : 0.95 + rast(i + 3) * 0.2); y.castShadow = true; y.visible = false; y.ust = false; sahne.add(y); return y; }); };
  return {
    cagir() { deneme = Date.now(); }, get suru() { return suru; },
    guncelle(t) {
      const simdi = Date.now(), d = Math.floor(simdi / ARA), bas = deneme || d * ARA + (0.1 + rast(d) * 0.7) * ARA, s = (simdi - bas) / 1000, no = deneme ? 7 : d;
      const var_ = s > 0 && s < SURE && (deneme || rast(d + 0.5) < 0.5) && uygun();
      if (!var_) { if (suru?.[0].parent && suru.some((y) => y.visible)) for (const y of suru) y.visible = false; if (deneme && s > SURE) deneme = 0; return; }
      if (!suru) kur(); const yon = rast(no + 0.2) < 0.5 ? -1 : 1, adet = 2 + Math.floor(rast(no + 0.7) * 3);
      if (dilim !== bas) { dilim = bas; geldi?.(yon); }
      suru.forEach((y, i) => { // arkadan yetişir, bordadan geçer, önden uzaklaşır
        if (i >= adet && !(i === 4 && adet > 3)) { y.visible = false; return; }
        const p = s / SURE, uz = 7.5 + Math.abs(p - 0.5) ** 2 * 90 + i * 1.7, z = 46 - 92 * p + Math.sin(p * 9 + i) * 2 - i * 1.3, x = yon * uz, dev = 3.1, f = (s / dev + i * 0.27 + rast(i) * 0.2) % 1; // f: bir dalıp çıkma
        const h = Math.sin(f * Math.PI * 2), guc = i === 4 ? 0.55 : 0.85, yuk = h > 0 ? h * guc : h * 0.9, su = dalgaY(x, z, t), egim = Math.cos(f * Math.PI * 2);
        y.visible = yuk > -0.55; y.position.set(x, su + yuk - 0.05, z); y.rotation.set(egim * 0.62 * (h > 0 ? 1 : 0.7), yon * (p - 0.5) * 0.3, Math.sin(s * 2 + i) * 0.08, 'YXZ');
        const ust = h > 0; if (ust !== y.ust) { y.ust = ust; sicrat(x, z + (ust ? -0.7 : -0.9), ust ? 0.45 : 0.9); if (!ust || i === 0) sesi(ust ? 0.25 : 0.6, x, z); }
      });
    },
  };
}
