// Sandalyeler: yanına gelip R3 / G'ye dokununca oturulur, aynı tuşla kalkılır; basılı tutup yürüyünce sürüklenir.
// Yerleri odada ortaktır: elde tutanın durumu saniyede birkaç kez gider, bırakınca son yer bir kez daha bildirilir.
import { EN, KIC, TASINAN, sandalyeler, SANDALYE_YER, tutulan, oturusYeri, yerVar, ustunde, kosesiz, adim, basilir, kamarada, engeller, merdivenOnu, kattaMi } from './tekne.js';

const AD = 'balik-sandalye', ACIK = 0.85; // ACIK: gövde dönmeden iki yana bakılabilen açı
const sar = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const say = (v, a, b) => (Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : null);
const yaz = (s, d) => { if (s?.sabit) return; const x = say(d?.[0], -EN, EN), z = say(d?.[1], -8, KIC + 1), y = say(d?.[2], -1000, 1000); if (s && x !== null && z !== null && y !== null && !merdivenOnu(x, z, 0.25)) Object.assign(s, { x, z, y }); };

export function sandalyeKur({ konum, bakis, oda, bildir, S, titret, mesgul, kova, uyuyan = () => -1 }) {
  let otur = -1, tut = -1, basAn = null, tuttuk = false, hedefY = 0, surt = 0, uyari = 0, boy = 0; // boy: 1 oturmuş göz, 0 ayakta
  const kay = [0, 0]; // otururken, kalkarken göz yerine kayarak gelir
  const gel = (x, z) => { kay[0] += konum.x - x; kay[1] += konum.z - z; konum.x = x; konum.z = z; };
  try { const l = JSON.parse(localStorage.getItem(AD)); if (Array.isArray(l) && l.length === TASINAN) l.forEach((d, i) => yaz(sandalyeler[i], d)); } catch { /* ilk yerler */ }
  const yuv = (s) => [Math.round(s.x * 100) / 100, Math.round(s.z * 100) / 100, Math.round(sar(s.y) * 100) / 100];
  const sakla = () => { try { localStorage.setItem(AD, JSON.stringify(sandalyeler.slice(0, TASINAN).map(yuv))); } catch { /* yer yok */ } };
  const bildirYer = (no) => { if (sandalyeler[no].sabit) return; sakla(); oda()?.olay({ ne: 'san', l: [[no, ...yuv(sandalyeler[no])]] }); };
  // başkası oturuyor ya da taşıyor mu; yalnızken misafirlerin sandalyesi de doludur
  const dolu = (no) => (uyuyan() === no ? 'Osman Kaptan' : null) || (oda()?.sandalyede?.(no) ?? null) || (engeller.some(([a, b, r]) => r === 0.5 && Math.hypot(a - sandalyeler[no].x, b - sandalyeler[no].z) < 0.3) ? 'Misafir' : null);

  // önümüzdeki en yakın sandalye
  function yakin(genis = 9) {
    if (kattaMi(konum) || kamarada(konum.x, konum.z)) return -1;
    let en = -1, puan = 1.25;
    sandalyeler.forEach((s, i) => {
      const dx = s.x - konum.x, dz = s.z - konum.z, u = Math.hypot(dx, dz);
      if (u > 1.05) return;
      const aci = Math.abs(sar(Math.atan2(-dx, -dz) - bakis.yaw)), p = u + aci * 0.22;
      if (aci > genis) return;
      if (p < puan) { puan = p; en = i; }
    });
    return en;
  }

  const uzak = (no) => { if (no < 0) return 9; const s = sandalyeler[no], dx = s.x - konum.x, dz = s.z - konum.z; return Math.hypot(dx, dz) + Math.abs(sar(Math.atan2(-dx, -dz) - bakis.yaw)) * 0.7; };
  function oturt(no) {
    const kim = dolu(no); if (kim) return bildir(kim === 'Misafir' ? 'Bu sandalyede misafir oturuyor.' : `Bu sandalye ${kim} kişisinde.`, 2.5);
    const s = sandalyeler[no];
    const yon = s.sabit ? Math.PI : [s.y, bakis.yaw, s.y + Math.PI / 2, s.y - Math.PI / 2, s.y + Math.PI].find((y) => oturusYeri(no, y)); // dizlere yer olan yön
    if (yon === undefined) return bildir('Burada oturacak yer yok, sandalyeyi biraz çek.', 3);
    Object.assign(s, oturusYeri(no, yon), { y: bakis.yaw + sar(yon - bakis.yaw) });
    otur = no; hedefY = s.y; gel(s.x, s.z);
    S.sandalye?.(0.6); titret([0.35, 0.2, 0.09]); bildirYer(no);
    bildir(oda()?.tus?.() === 'kol' ? 'Oturdun. Oltanı buradan da kullanırsın; ◯ ile kalkarsın.' : 'Oturdun. Oltanı buradan da kullanırsın; G ile kalkarsın.', 3.5);
  }
  function kalk() {
    if (otur < 0) return;
    const s = sandalyeler[otur], ic = s.sabit && s.x > 0 ? -1 : 1; otur = -1; // sabit oturaktan geçidin olduğu yana kalkılır
    if (s.sabit) s.y = Math.PI;
    // sandalyenin önüne basar; orada yer yoksa yanına
    for (const a of [0, 0.7, -0.7, 1.4, -1.4, 2.2, -2.2, Math.PI].map((a) => a * ic)) for (const u of [0.46, 0.56, 0.66]) {
      const x = s.x - Math.sin(s.y + a) * u, z = s.z - Math.cos(s.y + a) * u;
      if (basilir(x, z) && yerVar(x, z, 0.05, sandalyeler.indexOf(s))) { gel(x, z); S.sandalye?.(0.4); return; }
    }
  }
  function tutmayaBasla(no) {
    if (sandalyeler[no].sabit) return bildir('Bu oturak platforma vidalı, çekilmez.', 2);
    const kim = dolu(no); if (kim) return bildir(kim === 'Misafir' ? 'Bu sandalyede misafir oturuyor.' : `Bu sandalye ${kim} kişisinde.`, 2.5);
    tut = tutulan.no = no; tuttuk = true; titret([0.3, 0.3, 0.06]); S.sandalye?.(0.35);
  }
  function birak() { if (tut < 0) return; const no = tut; tut = tutulan.no = -1; bildirYer(no); }

  // sürüklerken: sandalye önümüzde gelir; sığmadığı yerde takılır, biz de onu bırakmadan uzaklaşamayız
  function cek(eski, dt) {
    const s = sandalyeler[tut], k = Math.min(1, dt * 9);
    // hızlı dönünce sandalye çevremizden dolanır, içimizden geçmez
    const su = Math.atan2(konum.x - s.x, konum.z - s.z), aci = su + Math.max(-0.5, Math.min(0.5, sar(bakis.yaw - su)));
    let dx = (konum.x - Math.sin(aci) * 0.6 - s.x) * k, dz = (konum.z - Math.cos(aci) * 0.6 - s.z) * k;
    const hiz = Math.hypot(dx, dz), sinir = 2.2 * dt; if (hiz > sinir) { dx *= sinir / hiz; dz *= sinir / hiz; }
    const once = [s.x, s.z];
    if (yerVar(s.x + dx, s.z + dz, 0.24, tut)) { s.x += dx; s.z += dz; }
    else if (yerVar(s.x + dx, s.z, 0.24, tut)) s.x += dx;
    else if (yerVar(s.x, s.z + dz, 0.24, tut)) s.z += dz;
    s.y += sar(bakis.yaw - s.y) * k;
    const u = Math.hypot(s.x - konum.x, s.z - konum.z), eu = Math.hypot(s.x - eski[0], s.z - eski[1]);
    if ((u > 0.9 && u > eu) || (u < 0.42 && u < eu)) { konum.x = eski[0]; konum.z = eski[1]; }
    const yol = Math.hypot(s.x - once[0], s.z - once[1]);
    if ((surt += yol) > 0.14) { surt = 0; S.sandalye?.(0.18); titret([0, 0.16, 0.04]); }
    if (Math.hypot(s.x - konum.x, s.z - konum.z) > 1.4) birak();
  }

  // sandalye bizim çantamızın ya da kovamızın üstünde kaldıysa en yakın boş yere çekilir; herkes yalnız kendi eşyasını açar
  let acSure = 6;
  function esyaAc() {
    sandalyeler.forEach((s, i) => {
      if (s.sabit || i === otur || i === tut || !ustunde(i) || dolu(i)) return;
      for (let u = 0.06; u < 1.6; u += 0.06) for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, x = s.x + Math.cos(a) * u, z = s.z + Math.sin(a) * u; if (kosesiz(x, z) && yerVar(x, z, 0.24, i)) { s.x = x; s.z = z; bildirYer(i); return; } }
    });
  }

  return {
    get oturuyor() { return otur >= 0; }, get tasiyor() { return tut >= 0; },
    kay, get boy() { return boy; }, // göz yüksekliği geçişi
    get gosterge() { if (kova.elde) return mesgul() ? '' : 'kovab'; if (otur >= 0) return 'kalk'; if (tut >= 0) return 'tut'; if (mesgul()) return ''; const s = yakin(0.95) >= 0, k = kova.puan() < 9; return s ? (k && kova.puan() < uzak(yakin()) ? 'oturk' : 'otur') : k ? 'kova' : ''; },
    kalk, birak, otur() { const no = yakin(); if (otur < 0 && no >= 0) oturt(no); },
    // yürüme: oturan yürümez, sandalye çeken yavaş yürür
    yuru(sag, ileri, dt) {
      if (otur >= 0) { if (Math.hypot(sag, ileri) > 0.5 && (uyari -= dt) < 0) { uyari = 6; bildir(oda()?.tus?.() === 'kol' ? 'Yürümek için ◯ ile kalk.' : 'Yürümek için G ile kalk.', 2); } return; }
      if (tut < 0) return adim(konum, bakis.yaw, sag, ileri, 1.8 * dt);
      const eski = [konum.x, konum.z]; adim(konum, bakis.yaw, sag, ileri, 0.95 * dt); cek(eski, dt);
    },
    guncelle(dt, basili) {
      if ((acSure -= dt) < 0) { acSure = 2; esyaAc(); }
      boy += ((otur >= 0 ? 1 : 0) - boy) * Math.min(1, dt * 5.5); const sonum = Math.exp(-dt * 5.5); kay[0] *= sonum; kay[1] *= sonum;
      if (basili) {
        if (basAn === null) { basAn = 0; tuttuk = false; } else basAn += dt;
        if (basAn > 0.28 && !tuttuk && otur < 0 && !mesgul()) { if (kova.elde) return; const no = yakin(); if (kova.puan() < uzak(no)) kova.al(); else if (no >= 0) tutmayaBasla(no); tuttuk = true; }
      } else if (basAn !== null) {
        basAn = null;
        if (tut >= 0) birak(); else if (kova.elde) { if (!tuttuk) kova.birak(); }
        else if (!tuttuk) { if (otur >= 0) kalk(); else if (mesgul()) bildir('Önce elindeki işi bitir.', 2); else { const no = yakin(); if (no >= 0) oturt(no); else if (kova.puan() < 9) kova.al(); else bildir('Oturmak için bir sandalyenin yanına gel.', 2.5); } }
      }
      if (tut >= 0) cek([konum.x, konum.z], dt);
      if (otur < 0) return;
      const s = sandalyeler[otur];
      // iyice yana bakınca sandalye de o yana döner
      const f = sar(bakis.yaw - hedefY);
      if (Math.abs(f) > ACIK) { const y = hedefY + (Math.abs(f) - ACIK) * Math.sign(f), p = oturusYeri(otur, y); if (p) { hedefY = y; s.hx = p.x; s.hz = p.z; } }
      const k = Math.min(1, dt * 6);
      s.y += (hedefY - s.y) * k; if (s.hx !== undefined) { s.x += (s.hx - s.x) * k; s.z += (s.hz - s.z) * k; }
      konum.x = s.x; konum.z = s.z;
    },
    durum: () => (otur >= 0 || tut >= 0 ? [Math.max(otur, tut), ...yuv(sandalyeler[Math.max(otur, tut)]), otur >= 0 ? 1 : 2] : null),
    hepsi: () => ({ ne: 'san', l: sandalyeler.slice(0, TASINAN).map((s, i) => [i, ...yuv(s)]) }),
    geldi(l) { if (!Array.isArray(l) || l.length > TASINAN) return; // 10 sandalyeli eski sürümün dizilişi buraya uymaz
      for (const d of l.slice(0, sandalyeler.length)) if (Array.isArray(d) && sandalyeler[d[0]] && d[0] !== otur && d[0] !== tut) yaz(sandalyeler[d[0]], d.slice(1)); sakla(); },
    // öbürü bizden önce almışsa bırakırız
    cakisti(no) { if (no === otur) { otur = -1; const s = sandalyeler[no]; konum.x = s.x + Math.sin(s.y) * 0.5; konum.z = s.z + Math.cos(s.y) * 0.5; if (!basilir(konum.x, konum.z)) { konum.x = 0; konum.z = 4.5; } bildir('O sandalyeye başkası oturdu.', 2.5); } if (no === tut) { tut = tutulan.no = -1; } },
    duzelt() { kova.sifirla(); sandalyeler.forEach((s, i) => { if (i !== otur && !dolu(i)) Object.assign(s, SANDALYE_YER[i]); }); sakla(); oda()?.olay({ ne: 'san', l: sandalyeler.slice(0, TASINAN).map((s, i) => [i, ...yuv(s)]) }); bildir('Sandalyeler yerine dizildi.', 2.5); },
  };
}
