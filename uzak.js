// Başka oyuncuların takımı: eğilen kamış, makine, sarkan misina, yem ya da şamandıra, tuttuğu balık ve kepçesi.
import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { birlestir } from './birlestir.js';
import { balikModeli } from './balik.js';
import { TURLER, KAMISLAR, MISINALAR, MAKINELER } from './turler.js';
import { gercekMakine, kamisParcalari } from './olta.js';
import { kepceKur } from './inis.js';
import { grafik } from './grafik.js';

const yonM = new THREE.Matrix4();
const V = () => new THREE.Vector3(), YUKARI = new THREE.Vector3(0, 1, 0);
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const HALKA = 22, KENAR = 8, NOKTA = 14, SAP = 0.3; // SAP: elin altında kalan kamış boyu
export const HAL = { hazir: 0, bekle: 1, cekim: 2, kaldir: 3, guverte: 4, tuttun: 5, dumen: 6 };

const kolGeo = [new THREE.CapsuleGeometry(0.0055, 0.03, 2, 5).rotateZ(Math.PI / 2).translate(-0.045, 0, 0), new THREE.CapsuleGeometry(0.0048, 0.05, 2, 5).translate(-0.062, 0.025, 0), new THREE.SphereGeometry(0.016, 10, 8).scale(1.15, 1, 1).translate(-0.085, 0.05, 0)], kolMat = [0xc9ced2, 0x2a2d33, 0xd9a93a].map((color) => new THREE.MeshLambertMaterial({ color })); // sarım kolu ayrı döner
let ortakMakine = null;
export function makineYap() { // bir kez kurulur, herkes aynı ağı kullanır
  if (ortakMakine) return ortakMakine.clone();
  const g = new THREE.Group(), m = (color) => new THREE.MeshLambertMaterial({ color });
  const ekle = (geo, renk, x, y, z, rx = 0, rz = 0) => { const n = new THREE.Mesh(geo, m(renk)); n.position.set(x, y, z); n.rotation.set(rx, 0, rz); g.add(n); };
  ekle(new THREE.CapsuleGeometry(0.011, 0.06, 2, 6), 0x15171a, 0, -0.035, 0);
  ekle(new THREE.SphereGeometry(0.036, 10, 8), 0x2a2d33, 0, -0.085, 0.02);
  ekle(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 12), 0x3fd257, 0, -0.085, -0.045, Math.PI / 2);
  ekle(new THREE.CylinderGeometry(0.041, 0.041, 0.01, 12), 0xd9a93a, 0, -0.085, -0.073, Math.PI / 2);
  birlestir(g);
  ortakMakine = g;
  return g.clone();
}

// ust: tekneyle sallanan küme (kamış, balık, kepçe); sahne: misina
// karşıdaki oyuncunun mücadelesi: gelen durumdan beden diline. Yük, kalama, kamışın yüksekliği, balığın yönü; vuruş, sevinç ve kaçırma anlık
export function avHali() {
  const s = { yuk: 0, kos: 0, pompa: 0, yana: 0, vurus: 0, sevinc: 0, husran: 0 }; let once = -1, sure = 0;
  return (d, x, z, yaw, dt) => {
    const av = d.h === HAL.cekim || d.h === HAL.kaldir, y = (a, b, h) => a + (b - a) * (1 - Math.exp(-dt * h));
    if (av) sure += dt;
    if (d.h !== once) {
      if (d.h === HAL.cekim && once >= 0 && once !== HAL.kaldir) { s.vurus = 1; sure = 0; }
      if (d.h === HAL.tuttun) s.sevinc = 1;
      if (once === HAL.cekim && (d.h === HAL.hazir || d.h === HAL.bekle) && sure > 2) s.husran = 1; // balık kaçtı
      once = d.h;
    }
    s.vurus = Math.max(0, s.vurus - dt * 2.2); s.sevinc = Math.max(0, s.sevinc - dt * 0.6); s.husran = av ? 0 : Math.max(0, s.husran - dt * 0.55);
    s.yuk = y(s.yuk, av ? Math.min(1, d.ge * 1.3) : 0, 7); s.kos = y(s.kos, av && d.mk === 2 ? 1 : 0, 9);
    s.pompa = y(s.pompa, av ? Math.max(-1, Math.min(1, (d.uc[1] - 2.3) / 0.9)) : 0, 6);
    const b = d.ye ?? d.yem, a = Math.atan2(-(b[0] - x), -(b[2] - z)) - yaw;
    s.yana = y(s.yana, av ? Math.max(-0.5, Math.min(0.5, Math.atan2(Math.sin(a), Math.cos(a)) * 0.6)) : 0, 3);
    return s;
  };
}

export function uzakTakim(ust, sahne) {
  const kok = new THREE.Group(); ust.add(kok);
  const geo = new THREE.BufferGeometry(), nk = HALKA * (KENAR + 1), idx = [];
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nk * 3), 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nk * 3), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(nk * 3), 3));
  for (let i = 0; i < HALKA - 1; i++) for (let j = 0; j < KENAR; j++) { const k = i * (KENAR + 1) + j, u = k + KENAR + 1; idx.push(k, k + 1, u, k + 1, u + 1, u); }
  geo.setIndex(idx);
  const kamis = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.2 }));
  const makine = makineYap();
  const kolu = new THREE.Group(); kolu.position.set(0, -0.085, 0.02); kolGeo.forEach((g, i) => kolu.add(new THREE.Mesh(g, kolMat[i]))); makine.add(kolu);
  kok.add(kamis, makine);
  // halkalar: gerçek kamışın sayısı ve boyuyla; ip makineden halkaların dibinden uca gider
  const halkaM = new THREE.MeshLambertMaterial({ color: 0x8b9398 }), hGeo = new THREE.TorusGeometry(1, 0.14, 5, 14).translate(0, -1.35, 0);
  const halkalar = Array.from({ length: 9 }, () => { const h = new THREE.Mesh(hGeo, halkaM); h.frustumCulled = false; kok.add(h); return h; });
  const araGeo = new LineGeometry(), araDizi = new Float32Array(33), araIp = new Line2(araGeo, null); araGeo.setPositions(araDizi); araIp.frustumCulled = false; kok.add(araIp);
  let renkNo = -1, ince = null, inceK = null, yakin = false, sonBak = 0, kameraY = null; // ince: gerçek makine, tutamak ve halkalar
  kamis.onBeforeRender = (r, s, kam) => { kameraY = kam.position; };
  const boya = (hex) => { // sap mantar, gövde kamışın kendi rengi, düğümler koyu
    renkNo = hex; const c = new THREE.Color(hex), sap = new THREE.Color(0x8a6238), koyu = new THREE.Color(0x101214), uc2 = new THREE.Color(inceK?.uc ?? hex), a = geo.attributes.color;
    for (let i = 0; i < HALKA; i++) { const r = yakin ? (i / (HALKA - 1) < 0.17 ? koyu : i / (HALKA - 1) > 0.86 ? uc2 : c) : i < 4 ? (i === 2 ? koyu : sap) : i % 4 === 0 || i === HALKA - 1 ? koyu : c; for (let j = 0; j <= KENAR; j++) a.setXYZ(i * (KENAR + 1) + j, r.r, r.g, r.b); }
    a.needsUpdate = true;
  };
  boya(0xc4dc2c);

  const hatGeo = new LineGeometry(), hatDizi = new Float32Array(NOKTA * 3); hatGeo.setPositions(hatDizi);
  const hatMat = new LineMaterial({ color: 0x3fd257, linewidth: 1.2, transparent: true, opacity: 0.85 });
  araIp.material = hatMat;
  const hat = new Line2(hatGeo, hatMat); hat.visible = false; sahne.add(hat);
  const uc = new THREE.Group(); // havadaki takım: kurşun ve yem; suda şamandıra
  const kursun = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), new THREE.MeshLambertMaterial({ color: 0x5d6469 })); kursun.scale.y = 1.7;
  const yemci = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshLambertMaterial({ color: 0xd9825f })); yemci.position.y = -0.09;
  uc.add(kursun, yemci); sahne.add(uc);
  const samandira = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), new THREE.MeshLambertMaterial({ color: 0xe02d22, emissive: 0x500c08 })); samandira.onBeforeRender = (r, s, kam) => { const b = Math.min(1, Math.max(0.3, kam.position.distanceTo(samandira.position) / 22)); samandira.scale.set(b, b * 1.5, b); samandira.updateMatrixWorld(true); }; sahne.add(samandira); // uzaktan seçilsin diye büyür, yakında gerçek boyunda
  for (const n of [kamis, makine, hat, kursun, yemci, samandira]) n.frustumCulled = false;

  let balik = null, balikId = '', kepce = null, faz = 0; const ekler = []; // ekler: çok iğneli takımdaki öbür balıklar [tür, model]
  const modelSil = (m) => { m.removeFromParent(); m.traverse((n) => { n.geometry?.dispose(); for (const x of [n.material].flat()) x?.dispose(); }); };
  const balikSil = () => { if (!balik) return; balik.removeFromParent(); balik.traverse((n) => { n.geometry?.dispose(); for (const m of [n.material].flat()) m?.dispose(); }); balik = null; balikId = ''; };
  const ucY = V(), sonY = V(), kont = V(), dal = V(), p = V(), q = V(), tg = V(), n1 = V(), n2 = V(), taban = V(), a = V(), b = V(), hedef = V(), kepY = V(), kepEl = V();
  let ilk = true;
  const egri = (t, v) => { const u = 1 - t; return v.set(0, 0, 0).addScaledVector(taban, u * u).addScaledVector(kont, 2 * u * t).addScaledVector(ucY, t * t); };

  return {
    // d: gelen durum; el: kamışı tutan el, solEl: öbür el, yaw: baktığı yön (ust kümesinin koordinatı); t: saat
    guncelle(d, el, solEl, yaw, dt, t, cevir = 0) {
      kolu.rotation.x = cevir;
      const k = Math.min(1, dt * 14), gor = d.h !== HAL.dumen;
      hedef.fromArray(d.uc);
      if (ilk || ucY.distanceTo(hedef) > 3) ucY.copy(hedef); else ucY.lerp(hedef, k);
      hedef.fromArray(d.ye ?? d.yem);
      if (ilk || sonY.distanceTo(hedef) > 12) sonY.copy(hedef); else sonY.lerp(hedef, k);
      ilk = false;
      kok.visible = gor;
      const K = KAMISLAR[d.kk] ?? KAMISLAR.sparrow;
      if (gor && t - sonBak > 0.4 || t < sonBak) { // yakındaki arkadaşın takımı gerçek modeliyle, uzaktaki sade çizilir
        sonBak = t; if (kameraY) a.copy(el).applyMatrix4(ust.matrixWorld);
        const y = !grafik.d.sadeMalzeme && !!kameraY && a.distanceTo(kameraY) < (yakin ? 13 : 11);
        if (y && !ince) { ince = { m: gercekMakine(), p: kamisParcalari() }; kok.add(ince.m.g, ince.p.sapG, ...ince.p.halkalar.map((h) => h.g)); inceK = null; }
        if (y !== yakin) { yakin = y; renkNo = -1; }
        if (ince) { ince.m.g.visible = ince.p.sapG.visible = yakin; if (!yakin) for (const h of ince.p.halkalar) h.g.visible = false; }
        makine.visible = !yakin;
      }
      if (yakin && inceK !== K) { inceK = K; Object.assign(ince, ince.p.kur(K, K.boy + 0.138)); renkNo = -1; }
      if (d.kr !== renkNo) boya(d.kr);

      // kamış: elden uca, yükle misina yönüne eğilen yay
      dal.subVectors(sonY, ucY); const uzak = dal.length() || 1; dal.divideScalar(uzak);
      const yuk = d.h === HAL.cekim || d.h === HAL.kaldir ? 0.12 + d.ge * 0.75 : d.suda ? 0.1 : 0.04;
      p.subVectors(ucY, el); const boy = p.length() || 0.01;
      p.addScaledVector(dal, -yuk * 0.7 * boy).normalize(); // yük kalksa kamışın bakacağı yön
      taban.copy(el).addScaledVector(p, yakin ? -0.138 : -SAP); kont.copy(el).addScaledVector(p, boy * 0.62);
      const dipR = K.dipMm / 2000, ucR = Math.max(0.0013, K.ucMm / 2000);
      const ko = geo.attributes.position, no = geo.attributes.normal;
      for (let i = 0; i < HALKA; i++) {
        const s = i / (HALKA - 1);
        egri(s, q); egri(Math.min(1, s + 0.02), tg); if (s > 0.98) { tg.copy(q); egri(0.97, n1); tg.sub(n1); } else tg.sub(q); tg.normalize();
        n1.crossVectors(tg, YUKARI).normalize(); n2.crossVectors(n1, tg);
        const r = yakin ? ince.cap(s) : i < 4 ? 0.0165 : ucR + (dipR - ucR) * (1 - s);
        for (let j = 0; j <= KENAR; j++) {
          const f = j / KENAR * Math.PI * 2, c = Math.cos(f), sn = Math.sin(f), x = n1.x * c + n2.x * sn, y = n1.y * c + n2.y * sn, z = n1.z * c + n2.z * sn;
          ko.setXYZ(i * (KENAR + 1) + j, q.x + x * r, q.y + y * r, q.z + z * r); no.setXYZ(i * (KENAR + 1) + j, x, y, z);
        }
      }
      ko.needsUpdate = no.needsUpdate = true;
      if (yakin) { // makine kamışın altında, halkalar çubuğun üstünde
        const M = MAKINELER[d.mn] ?? MAKINELER.ares, o = M.boy * 1.12, y = ince.m, yonelt = (n, z) => { tg.copy(z).normalize(); n1.crossVectors(YUKARI, tg).normalize(); n2.crossVectors(tg, n1); n.quaternion.setFromRotationMatrix(yonM.makeBasis(n1, n2, tg)); };
        for (const h of ince.p.halkalar) { h.g.visible = h.acik; if (!h.acik) continue; egri(h.s, h.g.position); yonelt(h.g, egri(Math.min(1, h.s + 0.01), q).sub(egri(Math.min(0.99, h.s), a))); }
        egri(0, ince.p.sapG.position); ince.p.sapG.quaternion.setFromUnitVectors(YUKARI, egri(0.2, q).sub(ince.p.sapG.position).normalize());
        y.giy(M); y.ip.color.setHex(d.mr); y.dolu(0.9, d.mk === 1 ? 14 : 0); yonelt(y.g, p); n2.set(0, -1, 0).applyQuaternion(y.g.quaternion);
        y.g.position.copy(el).addScaledVector(p, 0.1).addScaledVector(n2, 0.092 * o); y.g.scale.setScalar(o);
        y.kol.rotation.x = cevir; y.rotor.rotation.z = cevir * (M.oran ?? 5.2); y.kafa.position.z = Math.sin(cevir * 0.55) * 0.007; y.tel.rotation.x = 0.5;
      }
      const adet = Math.min(9, K.halka), h0 = K.ilkMm / 2000;
      makine.position.copy(el).addScaledVector(p, 0.1); a.set(0, -0.05, 0).applyQuaternion(makine.quaternion).add(makine.position).toArray(araDizi, 0);
      for (let i = 0; i < 9; i++) {
        const h = halkalar[i]; h.visible = !yakin && i < adet;
        if (yakin) { const H = ince.p.halkalar[Math.min(i, ince.adet - 1)]; a.set(0, H.y - (i >= ince.adet - 1 ? 0 : H.r * 0.55), 0).applyQuaternion(H.g.quaternion).add(H.g.position); }
        if (h.visible) {
          const f = i / (adet - 1), s = i === adet - 1 ? 0.995 : 0.42 + 0.58 * (1 - (1 - f) ** 1.35), r = 0.003 + (h0 - 0.003) * (1 - f) ** 2;
          egri(s, q); egri(s - 0.02, n1); tg.subVectors(q, n1).normalize(); n1.crossVectors(tg, YUKARI).normalize(); n2.crossVectors(n1, tg);
          h.position.copy(q); h.scale.setScalar(r); h.quaternion.setFromRotationMatrix(yonM.makeBasis(n1, n2, tg)); a.copy(q).addScaledVector(n2, -r * 1.6);
        }
        a.toArray(araDizi, (i + 1) * 3); if (!h.visible) araDizi[(i + 1) * 3 + 1] += i * 1e-4;
      }
      if (yakin) { const y = ince.m, r = y.rotor.rotation.z + 0.14; a.set(Math.cos(r) * 0.0425, Math.sin(r) * 0.0425, 0.064).multiplyScalar(y.g.scale.x).applyQuaternion(y.g.quaternion).add(y.g.position).toArray(araDizi, 0); }
      ucY.toArray(araDizi, 30); araGeo.setPositions(araDizi);
      makine.position.copy(el).addScaledVector(p, 0.1); makine.lookAt(a.copy(makine.position).sub(p).applyMatrix4(ust.matrixWorld));

      // misina: gerginken düz, gevşekken sarkar; kendi suyuna girdiği yere iner
      const elinde = d.h === HAL.guverte || d.h === HAL.tuttun;
      hat.visible = gor && !elinde;
      if (hat.visible) {
        a.copy(ucY).applyMatrix4(ust.matrixWorld); b.copy(sonY);
        const sark = Math.min(0.9, uzak * 0.1) * (d.h === HAL.cekim || d.h === HAL.kaldir ? Math.max(0, 0.35 - d.ge) : d.suda ? 0.55 : 0);
        for (let i = 0; i < NOKTA; i++) { const s = i / (NOKTA - 1); q.lerpVectors(a, b, s); q.y -= Math.sin(s * Math.PI) * sark; if (d.suda && i < NOKTA - 1) q.y = Math.max(q.y, 0.02); q.toArray(hatDizi, i * 3); }
        hatGeo.setPositions(hatDizi);
      }
      const M = MISINALAR[d.mi]; hatMat.color.setHex(d.mr); hatMat.linewidth = Math.max(1.05, (0.7 + (M?.mm ?? 0.2) * 2) * grafik.d.ipKalin); hatMat.opacity = M?.say ?? 0.85; hatMat.resolution.set(innerWidth, innerHeight);
      uc.visible = gor && d.h === HAL.hazir && !!d.ye; if (uc.visible) uc.position.copy(sonY);
      samandira.visible = gor && d.suda && !!d.sm && d.h !== HAL.cekim; if (samandira.visible) samandira.position.set(sonY.x, sonY.y + 0.03, sonY.z);

      // balık: suda, havada, güvertede ya da elinde
      if (d.b?.[0] !== balikId) { balikSil(); if (d.b) { balikId = d.b[0]; balik = balikModeli(TURLER[balikId]); balik.rotation.order = 'YXZ'; ust.add(balik); balik.position.set(d.b[2], d.b[3], d.b[4]); balik.rotation.set(d.b[6], d.b[5], d.b[7]); } }
      if (balik) {
        const [, olcek, x, y, z, aci, rx, rz] = d.b, r = balik.rotation, don = (s, h) => s + Math.atan2(Math.sin(h - s), Math.cos(h - s)) * k;
        balik.scale.setScalar(olcek);
        if (d.h === HAL.tuttun) { // ağzından tutup kaldırır, yanı karşıya bakar
          const agiz = balik.userData.agiz.x * olcek;
          balik.position.lerp(q.copy(solEl).setY(solEl.y - agiz), Math.min(1, dt * 9));
          r.set(don(r.x, 0), don(r.y, yaw + Math.sin(t * 1.3) * 0.25), don(r.z, Math.PI / 2));
        } else { balik.position.lerp(q.set(x, y, z), k); r.set(don(r.x, rx), don(r.y, aci), don(r.z, rz)); }
        faz += dt * (d.h === HAL.tuttun ? 4 : 11);
        balik.userData.yuz?.(faz, d.h === HAL.tuttun ? 0.35 : 1.1);
      }

      const be = d.b ? d.be ?? [] : [];
      while (ekler.length > be.length) modelSil(ekler.pop()[1]);
      be.forEach((e, i) => {
        if (ekler[i]?.[0] !== e[0]) { if (ekler[i]) modelSil(ekler[i][1]); const m = balikModeli(TURLER[e[0]]); m.rotation.order = 'YXZ'; ust.add(m); m.position.set(e[2], e[3], e[4]); m.rotation.set(e[6], e[5], e[7]); ekler[i] = [e[0], m]; }
        const m = ekler[i][1], r = m.rotation, don = (s, h) => s + Math.atan2(Math.sin(h - s), Math.cos(h - s)) * k; m.scale.setScalar(e[1]);
        if (d.h === HAL.tuttun) { const a = m.userData.agiz.x * e[1]; m.position.lerp(q.copy(solEl).setY(solEl.y - a - 0.1 * (i + 1)), Math.min(1, dt * 9)); r.set(don(r.x, 0), don(r.y, yaw + (i % 2 ? -1 : 1) * 0.9 + Math.sin(t * 1.3 + i) * 0.25), don(r.z, Math.PI / 2 + (i % 2 ? -0.22 : 0.22))); }
        else { m.position.lerp(q.set(e[2], e[3], e[4]), k); r.set(don(r.x, e[6]), don(r.y, e[5]), don(r.z, e[7])); }
        m.userData.yuz?.(faz + i * 1.7, d.h === HAL.tuttun ? 0.35 : 1.1);
      });

      if (d.kp && !kepce) kepce = kepceKur(ust);
      if (kepce) {
        if (d.kp) { hedef.fromArray(d.kp); if (kepY.distanceTo(hedef) > 2.5) kepY.copy(hedef); else kepY.lerp(hedef, k); }
        kepce.goster(d.kp ? kepY : null, d.b ? sinirla(0.7 + d.b[1] * 0.6, 0.8, 1.7) : 1, kepEl.copy(solEl));
      }
    },
    sil() {
      balikSil(); while (ekler.length) modelSil(ekler.pop()[1]); kepce?.sil();
      if (ince) { ince.p.sil(); ince.m.g.traverse((n) => { n.geometry?.dispose(); n.material?.map?.dispose(); n.material?.dispose(); }); }
      for (const n of [kok, hat, uc, samandira]) n.removeFromParent();
      for (const n of [kamis, hat, kursun, yemci, samandira]) { n.geometry.dispose(); n.material.dispose(); }
    },
  };
}
