// Kalamarın mürekkebi: suda açılıp dağılan koyu bulut. Üç tül havuzu, sönünce çizilmez.
import * as THREE from 'three';
export function murekkepKur(sahne) {
  let doku; const havuz = [];
  const dokuYap = () => {
    const t = document.createElement('canvas'); t.width = t.height = 128; const c = t.getContext('2d');
    for (let i = 0; i < 70; i++) { const a = Math.random() * 7, m = Math.random() * 38, r = 6 + Math.random() * 18, x = 64 + Math.cos(a) * m, y = 64 + Math.sin(a) * m, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
    return new THREE.CanvasTexture(t);
  };
  return {
    sik(x, z) {
      doku ??= dokuYap();
      for (let i = 0; i < 3; i++) {
        let k = havuz.find((n) => !n.m.visible);
        if (!k) { if (havuz.length > 8) return; k = { m: new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: doku, color: 0x0b0710, transparent: true, depthWrite: false, opacity: 0 })) }; k.m.renderOrder = 2; sahne.add(k.m); havuz.push(k); }
        k.t = -i * 0.12; k.x = x + (Math.random() - 0.5) * 0.25; k.z = z + (Math.random() - 0.5) * 0.25; k.en = 0.7 + Math.random() * 0.5; k.m.rotation.y = Math.random() * 7; k.m.visible = true;
      }
    },
    guncelle(dt, suY) {
      for (const k of havuz) { if (!k.m.visible) continue; k.t += dt; const p = Math.max(0, k.t) / 6; if (p >= 1) { k.m.visible = false; continue; }
        k.m.position.set(k.x, suY(k.x, k.z) + 0.05, k.z); k.m.scale.setScalar(0.15 + k.en * (1 - (1 - p) ** 3)); k.m.material.opacity = 0.8 * Math.min(1, p * 12) * (1 - p) ** 1.4; }
    },
  };
}
