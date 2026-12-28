// Buzluğumuz (büyük strafor balık kutusu): güvertedeyken eline alınır, istenen yere taşınıp bırakılır. Yeri odada herkese görünür.
import { KAPI, KOVA_YERI, KAMARA, genislik, yerVar, kosesiz, karada, kamarada, zemin, GOZ, merdivenOnu, kattaMi, kiyidaYer } from './tekne.js';

const AD = 'balik-kova', sar = (a) => Math.atan2(Math.sin(a), Math.cos(a)), y2 = (v) => Math.round(v * 100) / 100;
// yan geçit ve iskele kapısı açık kalır
const gecit = (x, z) => (z > KAMARA.on - 0.3 && z < KAMARA.arka + 0.3) || (x > KAPI - 0.6 && Math.abs(z - 2.5) < 0.5) || merdivenOnu(x, z, 0.1);
const uygun = (x, z) => !gecit(x, z) && yerVar(x, z, 0.25) && kosesiz(x, z);
const dik = (a) => Math.round(sar(a) / (Math.PI / 2)) * Math.PI / 2; // kutu küpeşteye paralel durur
const kovaliYer = (k) => k && !karada(k[0], k[1]); // iskelede kalan yer deftere yazılmaz: açılışta tekne denizde olabilir

export function kovaKur({ konum, bakis, oda, bildir, S, titret, musait, eliBosalt }) {
  let mic = null; // Cemil güverteyi silerken kenara alıyorsa kovanın anlık yeri
  let one = 0.58, yer = null, elde = false, sal = 0, salHiz = 0, adim = 0, sonX = 0, sonZ = 0, sonYaw = 0; // yer: [x, z, yön]; yoksa çantanın yanı
  try { const d = JSON.parse(localStorage.getItem(AD)); if (Array.isArray(d) && d.length === 3 && d.every(Number.isFinite) && Math.abs(d[0]) < genislik(d[1]) - 0.25 && !gecit(d[0], d[1])) yer = [d[0], d[1], y2(dik(d[2]))]; } catch { /* ilk yer */ }
  const sakla = () => { try { kovaliYer(yer) ? localStorage.setItem(AD, JSON.stringify(yer)) : localStorage.removeItem(AD); } catch { /* yer yok */ } };
  const nerede = () => { if (mic) return [mic[0], mic[2], mic[3]]; if (yer) return yer; const no = oda()?.yerim ?? 0, k = KOVA_YERI(no); return [k.x, k.z, (no % 2 ? -1 : 1) * Math.PI / 2]; };
  // kovaya bakıyor muyuz: küçük olan daha yakın, bakmıyorsak sonsuz
  function puan() {
    if (elde || mic || !musait() || kattaMi(konum) || kamarada(konum.x, konum.z) || bakis.pitch > -0.3) return Infinity;
    const [x, z] = nerede(), dx = x - konum.x, dz = z - konum.z, u = Math.hypot(dx, dz), a = Math.abs(sar(Math.atan2(-dx, -dz) - bakis.yaw));
    return u > 1.15 || (u > 0.4 && a > 0.7) ? Infinity : u + a * 0.7;
  }
  return {
    get elde() { return elde; }, puan, nerede,
    al() { if (elde || mic || !eliBosalt()) return false; elde = true; sal = 0.25; salHiz = 0; sonX = konum.x; sonZ = konum.z; sonYaw = bakis.yaw; S.sandalye?.(0.3); titret([0.35, 0.25, 0.08]); return true; },
    // önümüzdeki en yakın boş yere; zorla: yer yoksa çantanın yanına döner
    birak(zorla) {
      if (!elde) return true;
      const kara = karada(konum.x, konum.z);
      for (const u of [0.6, 0.7, 0.82, 0.5, 1]) for (const a of [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.6, -1.6]) {
        const x = konum.x - Math.sin(bakis.yaw + a) * u, z = konum.z - Math.cos(bakis.yaw + a) * u;
        if (kara && karada(x, z) ? kiyidaYer(x, z, 0.27) : !kara && !karada(x, z) && uygun(x, z)) { yer = [y2(x), y2(z), y2(dik(bakis.yaw))]; elde = false; sakla(); S.sandalye?.(0.45); titret([0.4, 0.2, 0.07]); return true; }
      }
      if (zorla) { yer = null; elde = false; sakla(); return true; }
      bildir(kamarada(konum.x, konum.z) ? 'Kamara dar. Buzluğu güverteye ya da iskeleye bırak.' : 'Burada buzluğa yer yok, biraz ilerle.', 2.5); return false;
    },
    sifirla() { if (!elde) { yer = null; sakla(); } },
    // elde: iki elle önümüzde, yürüyünce hafif oynar
    guncelle(dt, bagli) {
      if (!elde && yer && !bagli && karada(yer[0], yer[1])) { yer = null; sakla(); bildir('Buzluğun iskelede kalmıştı. Kaptan tekneye aldı.', 3.5); }
      if (!elde) return;
      // önü kapalıysa kova bedene yanaşır, duvarın içine girmez
      { const s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), kapali = (u) => { const x = konum.x - s * u, z = konum.z - c * u; return !karada(konum.x, konum.z) && !gecit(x, z) && !kattaMi(konum) && !kamarada(konum.x, konum.z) && !yerVar(x, z, 0.12); }; const h = [0.58, 0.5, 0.42].find((u) => !kapali(u)) ?? 0.34; one += (h - one) * Math.min(1, dt * 12); }
      const yol = Math.hypot(konum.x - sonX, konum.z - sonZ), don = sar(bakis.yaw - sonYaw); sonX = konum.x; sonZ = konum.z; sonYaw = bakis.yaw; adim += yol * 4.2;
      const it = Math.min(1, yol / Math.max(dt, 0.001) / 1.8); salHiz += (-sal * 34 - salHiz * 3.2 + Math.cos(adim * 2) * it * 2.6 - don * 14) * dt; sal = Math.max(-0.4, Math.min(0.4, sal + salHiz * dt));
    },
    // kovaya uzanabiliyor muyuz: balık poşete buradan alınır
    get yakin() { if (elde) return true; const [x, z] = nerede(); return Math.hypot(x - konum.x, z - konum.z) < 2; },
    // güverte ekseninde [x, y, z, yön, sallanma]
    elYeri() { if (mic) return mic; const s = Math.sin(bakis.yaw), c = Math.cos(bakis.yaw), i = one; return [konum.x - s * i, zemin(konum.x, konum.z)[0] + GOZ - 1.12 + Math.abs(sal) * 0.03, konum.z - c * i, bakis.yaw, sal]; },
    // Cemil'in eli: al() -> tut() -> koy(). Boş yer aranırken silinecek alan yasak(x, z) ile dışarıda bırakılır
    cemil: {
      nerede: () => { if (elde || mic) return null; const [x, z] = nerede(); return karada(x, z) || kattaMi({ x, z, kat: 0 }) ? null : [x, z]; },
      al() { if (elde || mic) return false; const [x, z, r] = nerede(); mic = [x, zemin(x, z)[0], z, r, 0]; return true; },
      tut(x, y, z, r, s) { if (mic) mic = [x, y, z, r, s]; },
      koy(x, z, r) { if (!mic) return; mic = null; yer = [y2(x), y2(z), y2(dik(r))]; sakla(); S.sandalye?.(0.3); },
      bos: (x, z) => uygun(x, z),
    },
    // yalnız kendi ekranımız: Cemil taşırken kova onun elinde görünür, herkese yeni yeri bırakınca gider
    gorunen: () => (mic ? [0, 0, 0, 1] : elde ? [0, 0, 0, 1] : yer ? [...yer, 0] : null),
    durum: () => (elde ? [0, 0, 0, 1] : yer ? [...yer, 0] : null),
  };
}
