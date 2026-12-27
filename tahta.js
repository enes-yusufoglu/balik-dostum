// Ölçüm tahtası: tutulan balık hep aynı 150 cm'lik metrenin üstüne yatırılır, herkes gerçek oranında görünür.
import * as THREE from 'three';

const BOY = 1.58, EN = 0.5, SIFIR = -0.75, UZAK = 0.55; // metre; sıfır çizgisi solda
let doku = null;
function dokuYap() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(2048 * EN / BOY); const g = c.getContext('2d'), k = 2048 / BOY, H = c.height, X = (m) => (m - SIFIR + (SIFIR + BOY / 2)) * k;
  g.fillStyle = '#f3efe2'; g.fillRect(0, 0, 2048, H);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,105,70,${0.02 + Math.random() * 0.03})`; g.fillRect(Math.random() * 2048, Math.random() * H, 60 + Math.random() * 300, 1 + Math.random() * 2); }
  const bant = 0.1 * k; g.fillStyle = '#ffd23f'; g.fillRect(0, H - bant, 2048, bant);
  const x0 = (BOY / 2 + SIFIR) * k; g.fillStyle = '#14303d'; g.fillRect(0, 0, x0 - 3, H);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  for (let i = 0; i <= 150; i++) {
    const x = x0 + i * k / 100, on = i % 10 === 0, bes = i % 5 === 0;
    if (on) { g.fillStyle = 'rgba(20,48,61,.16)'; g.fillRect(x - 1, 0, 2, H - bant); }
    g.fillStyle = '#10222c'; g.fillRect(x - (on ? 2.5 : 1), H - bant, on ? 5 : 2, bant * (on ? 0.42 : bes ? 0.32 : 0.18));
    if (on && i && i < 150) { g.font = `800 ${Math.round(0.052 * k)}px system-ui`; g.fillText(i, x, H - bant * 0.08); }
  }
  g.font = `700 ${Math.round(0.034 * k)}px system-ui`; g.fillText('cm', x0 + 0.025 * k, H - bant * 0.12);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function tahtaKur(sahne) {
  let grup = null, yasal, govde, sinir = null, kim = null;
  const Q = new THREE.Quaternion(), egim = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.05), ters = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), v = new THREE.Vector3(), kutu = new THREE.Box3(), kay = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
  function kur() {
    grup = new THREE.Group(); doku ??= dokuYap();
    const yan = new THREE.MeshLambertMaterial({ color: 0xd9d2bd }), on = new THREE.MeshLambertMaterial({ map: doku, emissive: 0xffffff, emissiveMap: doku, emissiveIntensity: 0.4 });
    govde = new THREE.Mesh(new THREE.BoxGeometry(BOY, EN, 0.02), [yan, yan, yan, yan, on, yan]); govde.position.z = -0.01; govde.receiveShadow = true;
    yasal = new THREE.Mesh(new THREE.PlaneGeometry(0.007, EN), new THREE.MeshBasicMaterial({ color: 0xe0342b })); yasal.position.z = 0.0015;
    grup.add(govde, yasal); sahne.add(grup);
  }
  return {
    // alan: ekranda tahtaya kalan yer [sol, sağ, orta y] (sol-sağ 0-1, y -1…1); enaz: yasal boy (cm)
    koy(b, kamera, alan, enaz, zaman) {
      if (!grup) kur();
      grup.visible = true;
      const m = b.model;
      if (kim !== b) { // modelin kendi ölçüsü bir kez alınır
        kim = b; const p = m.parent; p?.remove(m); m.position.set(0, 0, 0); m.quaternion.identity(); m.scale.setScalar(1); m.updateMatrixWorld(true); kutu.setFromObject(m); sinir = { x0: kutu.min.x, x1: kutu.max.x, y0: kutu.min.y, y1: kutu.max.y, z: Math.min(0.2, (kutu.max.z - kutu.min.z) / 2) }; p?.add(m);
      }
      const ty = Math.tan(kamera.fov * Math.PI / 360), W = 2 * ty * kamera.aspect * UZAK, s = (alan[1] - alan[0]) * W * 0.96 / BOY;
      Q.copy(kamera.quaternion).multiply(egim);
      grup.quaternion.copy(Q); grup.scale.setScalar(s);
      grup.position.set(((alan[0] + alan[1]) / 2 - 0.5) * W, alan[2] * ty * UZAK, -UZAK).applyQuaternion(kamera.quaternion).add(kamera.position);
      yasal.visible = enaz > 0; yasal.position.x = SIFIR + enaz / 100;
      const o = b.uzunluk / 100 / (sinir.x1 - sinir.x0), yari = (sinir.y1 - sinir.y0) / 2 * o, cirp = b.cirpinma > 0.4 ? Math.sin(zaman * 23) * 0.02 * b.cirpinma : 0;
      v.set(SIFIR + sinir.x1 * o, Math.min(0.08, -EN / 2 + 0.115 + yari) - (sinir.y0 + sinir.y1) / 2 * o, sinir.z * o * 0.25 + 0.003 + Math.abs(cirp) * 0.4).multiplyScalar(s).applyQuaternion(Q).add(grup.position);
      m.position.copy(v); m.quaternion.copy(Q).multiply(kay.setFromAxisAngle(Z, cirp)).multiply(ters); m.scale.set(o * s, o * s, o * s * 0.25); // ince yatırılır: kalınlık metredeki okumayı kaydırmaz

    },
    kaldir() { if (!grup?.visible) return; grup.visible = false; if (kim?.model) kim.model.scale.setScalar(kim.olcek); kim = null; },
  };
}
