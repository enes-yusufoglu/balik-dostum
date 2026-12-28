// Düşük görüntü ayarı için donmuş kişi: gerçek insan modeli tek pozda dondurulur, resimleri köşe rengine işlenir, yakın köşeler birleşir.
// Kemik hesabı ve doku yok; bütün kişiler tek çizimde birleşebilir.
import * as THREE from 'three';

const okunan = new WeakMap();
function piksel(tex, boy = 256) { // resmin küçültülmüş, okunabilir hali
  const im = tex?.image; if (!im?.width) return null; let d = okunan.get(im);
  if (!d) { const c = document.createElement('canvas'); c.width = c.height = Math.min(boy, im.width); const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, c.width, c.height); okunan.set(im, d = { b: c.width, v: x.getImageData(0, 0, c.width, c.width).data }); }
  return d;
}
const DOG = new Float32Array(256).map((_, i) => { const s = i / 255; return s < 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
const al = (d, tex, u, v) => { const y = tex.flipY ? 1 - v : v, i = Math.min(d.b - 1, ((u % 1 + 1) % 1) * d.b | 0), j = Math.min(d.b - 1, ((y % 1 + 1) % 1) * d.b | 0); return (j * d.b + i) * 4; };

// kisi: insanYap çıktısı, yeri ve pozu verilmiş; -> konumu işlenmiş, { position, normal, color } taşıyan sırasız ağ
export function dondur(kisi, aralik = 0.022) {
  const P = [], N = [], C = [], v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3(); kisi.g.updateMatrixWorld(true);
  kisi.g.traverse((m) => {
    if (!m.isMesh || !m.visible) return;
    const g = m.geometry, a = g.attributes, say = a.position.count, W = new Float32Array(say * 3), Y = new Float32Array(say * 3), ix = g.index; nm.getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < say; i++) {
      v.fromBufferAttribute(a.position, i); n.fromBufferAttribute(a.normal, i);
      if (m.isSkinnedMesh) { n.multiplyScalar(0.01).add(v); m.applyBoneTransform(i, v); m.applyBoneTransform(i, n); n.sub(v); }
      v.applyMatrix4(m.matrixWorld).toArray(W, i * 3); n.applyMatrix3(nm).normalize().toArray(Y, i * 3);
    }
    const ML = [m.material].flat(), gr = g.groups.length ? g.groups : [{ start: 0, count: ix ? ix.count : say, materialIndex: 0 }];
    for (const { start, count, materialIndex } of gr) {
      const M = ML[materialIndex] ?? ML[0]; if (M.opacity < 0.5) continue;
      const res = M.map && piksel(M.map), e = m.userData.pisir, ten = e?.tenM === M && e.u, ms = ten && piksel(ten.maske.value), goz = e?.gozM === M && new THREE.Color(e.goz), kil = M.userData.killi && a.ken, tenR = new THREE.Color(e?.ten ?? 0xb98262), kume = new Map(), bul = new Int32Array(say).fill(-1), R = new Float32Array(say * 3);
      const kose = (i) => {
        if (bul[i] >= 0) return bul[i];
        const y0 = a.position.getY(i), b = y0 > 1.42 || goz ? aralik * 0.45 : aralik, k = `${Math.round(W[i * 3] / b)},${Math.round(W[i * 3 + 1] / b)},${Math.round(W[i * 3 + 2] / b)}`; let t = kume.get(k);
        if (t === undefined) {
          t = i; kume.set(k, i); let r = M.color.r, gg = M.color.g, bb = M.color.b; const u = a.uv?.getX(i), w = a.uv?.getY(i);
          if (res && a.uv) { const q = al(res, M.map, u, w); r *= DOG[res.v[q]]; gg *= DOG[res.v[q + 1]]; bb *= DOG[res.v[q + 2]]; }
          if (goz) { const q = Math.hypot(u * 2 - 1, w * 2 - 1); if (q < 0.5 && q > 0.2) { r = goz.r * 0.6; gg = goz.g * 0.6; bb = goz.b * 0.6; } }
          if (M.vertexColors && a.color) { r *= a.color.getX(i); gg *= a.color.getY(i); bb *= a.color.getZ(i); }
          if (ms) { const q = al(ms, ten.maske.value, u, w), l = ten.kil.value, s = ten.sacR.value, o = Math.min(1, DOG[ms.v[q]] * l.x + DOG[ms.v[q + 1]] * l.y + DOG[ms.v[q + 2]] * l.z); r += (s.r - r) * o; gg += (s.g - gg) * o; bb += (s.b - bb) * o; }
          if (kil) { const o = Math.min(1, Math.max(0, (kil.getX(i) - 0.1) * 1.7)); const y = (1 - o) * 0.4; r += 0.012 + (tenR.r * 0.6 - r) * y; gg += 0.011 + (tenR.g * 0.6 - gg) * y; bb += 0.01 + (tenR.b * 0.6 - bb) * y; }
          R[i * 3] = r; R[i * 3 + 1] = gg; R[i * 3 + 2] = bb;
        }
        return bul[i] = t;
      };
      for (let j = start; j < start + count; j += 3) {
        const x = kose(ix ? ix.getX(j) : j), y = kose(ix ? ix.getX(j + 1) : j + 1), z = kose(ix ? ix.getX(j + 2) : j + 2); if (x === y || y === z || x === z || (kil && kil.getX(x) + kil.getX(y) + kil.getX(z) < 0.6)) continue; // seyrek kıl çizilmez
        for (const i of [x, y, z]) for (let c = 0; c < 3; c++) { P.push(W[i * 3 + c]); N.push(Y[i * 3 + c]); C.push(R[i * 3 + c]); }
      }
    }
  });
  const g = new THREE.BufferGeometry(); for (const [ad, d] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(ad, new THREE.Float32BufferAttribute(d, 3)); return g;
}
