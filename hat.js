// Oyun ile olta fiziği (fizik.js) arasındaki köprü: her karede çözücüyü yürütür, düğümleri çizime ve oyuna verir.
// Kamış, misina, kurşun ve köstek hep tek zincirdir; oyunun yönettiği şey (balığın ağzı, şamandıra, havadaki atış)
// zincire "pim" ile, yani hızı sınırlı sert bir yayla bağlanır. Böylece hiçbir şey ışınlanmaz.
import { Olta, IPLER, MALZEME, SEK, kupeste } from './fizik.js';
export { kupeste };

const ADIM = 1 / 240, ELDE = 1 / 120, PARCA = 24, U = Olta.UC, UC_SURE = 0.04;
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));

// Kamış ucunun sertliği: atabildiği en ağır kurşun asılıyken uç, boyunun yaklaşık sekizde biri kadar eğilir (gerçek uç çapı 1-2 mm).
// Dip sertliği değişmez; balıkla uğraşırken kamışın beli aynı kalır.
// Hassas kamışın ucu daha ince ve yumuşaktır: aynı kurşunda daha çok eğilir, kaba kamış az oynar.
export function ucSertligi(boy, sap, uc, enAgir, aksiyon, hassas = 1) {
  const F = (enAgir ?? 100) / 1000 * 9.81, hedef = boy * ({ hizli: 0.11, yavas: 0.15 }[aksiyon] ?? 0.13) * (0.47 + 0.62 * Math.min(1.5, hassas)), N = 40;
  const egilme = (B) => { let s = 0; for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, d = 1 + (Math.pow(B / sap, 0.25) - 1) * t; s += (boy * (1 - t)) ** 2 / (sap * d ** 4); } return F * s * boy / N; };
  let k = 1; while (k > 0.06 && egilme(uc * k) < hedef) k *= 0.93;
  return uc * k;
}

export function hatKur() {
  let f = null, imza = '', sifir = true, serbestT = 9;
  const son = { x: 0, y: 0, z: 0, yon: [0, 0, -1] }, durum = { x: 0, y: 0, z: 0, L: 0.6, T: 0, hiz: 0, giris: [0, 0, 0], su: false, temas: false, vurus: 0, mal: '' }; // vurus: kurşunun sert yere çarpma hızı, okuyan sıfırlar

  function yeni(d, kok, yon) {
    const K = d.kamisSecimi, g = K.guc / 1.3 * [0.86, 1, 1.12][(K.kalite ?? 2) - 1], /* iyi karbon aynı ağırlıkta daha az esner */ b = (K.boy / 1.7) ** 2, D = 105 * g * b; // D: dip sertliği. Hafif yük yalnız ucu, ağır yük bütün kamışı büker
    // uçtan bükülen kamışın dibi sert, ucu yumuşaktır; yavaş kamış boydan boya yay olur. İyi karbon salınımı çabuk söndürür
    const [sapK, ucK] = { hizli: [1.2, 0.75], yavas: [0.72, 1.35] }[K.aksiyon] ?? [1, 1], tur = IPLER[d.ipMi ? 'orgu' : 'misina'];
    const ipVeri = d.misina?.mm ? { ...tur, cap: Math.max(0.16, d.misina.mm) / 1000 } : tur;
    const L = sifir || !f || d.hal === 'hazir' ? d.fiz.aski : f.L; // eldeyken takım değişirse yeni takım uca toplu gelir
    f = new Olta({ kamisBoy: K.boy, EIsap: D * sapK, EIuc: ucSertligi(K.boy, D * sapK, 1.5 * g * b * ucK, K.agirlik?.[1], K.aksiyon, K.hassas), ip: d.ipMi ? 'orgu' : 'misina', ipVeri, ipParca: PARCA, sondur: [2.7, 3.2, 3.9][(K.kalite ?? 2) - 1], kostek: d.fiz.kostek, kursun: d.fiz.kursun, igneKg: d.fiz.igneKg, L,
      el: { x: kok.x, y: kok.y, z: kok.z, yon: [yon.x, yon.y, yon.z] } });
    Object.assign(son, { x: kok.x, y: kok.y, z: kok.z, yon: [yon.x, yon.y, yon.z] });
    sifir = false;
  }
  const uzaklik = (i, p) => Math.hypot(f.x[3 * i] - p.x, f.x[3 * i + 1] - p.y, f.x[3 * i + 2] - p.z);
  // misinayı uçtan hedefe düz çizgi olarak yeniden serer (yalnız gerçek bir kopukluk varsa)
  function ser(p) {
    const x = f.x, a = 3 * U, n = f.IGNE - U;
    for (let i = 1; i <= n; i++) for (let k = 0; k < 3; k++) { x[a + 3 * i + k] = x[a + k] + ([p.x, p.y, p.z][k] - x[a + k]) * i / n; f.v[a + 3 * i + k] = 0; }
    f.L = Math.max(0.35, uzaklik(U, p) - f.s.kostek);
    f._boylar();
  }

  // d.fiz: { kursun, igneKg, kostek, aski, pim: Vector3|null, ucta: pim iğnede mi, hizli, acik, topla, verme, gergin, ucYuk, enUzun, akis:[x,z], ruzgar:[x,z], dip:{x,z,y,ex,ez}, dipTur, boy: bu boyun altına inmez ve pim izin verdikçe hep bu boyda kalır, enKisa }
  // balığın uca vuruşu bir kütlenin çekişidir: iki kademe yumuşar, uç tek karede fırlamaz
  let ucAra = 0;
  function ucYukle(hedef, dt) { const k = 1 - Math.exp(-dt / UC_SURE); ucAra += (hedef - ucAra) * k; f.ucYuk += (ucAra - f.ucYuk) * k; if (f.ucYuk < 1e-3 && !hedef) f.ucYuk = 0; }
  function guncelle(d, kok, yon, dt) {
    const z = d.fiz, im = d.kamisSecimi.ad + '|' + d.misina?.mm + '|' + d.ipMi + '|' + z.kostek;
    if (sifir || im !== imza || Math.hypot(kok.x - son.x, kok.y - son.y, kok.z - son.z) > 3) { sifir ||= !z.pim && im === imza; yeni(d, kok, yon); imza = im; if (z.pim) ser(z.pim); }
    const s = f.s;
    s.kursun = z.kursun; s.kurCA = z.kurCA; s.yemCA = z.yemCA; /* verilmezse yuvarlak kurşun ve sabit yem */ s.igneKg = z.igneKg; s.dip = z.dipTur; s.derinlik = z.dip ? -z.dip.y : 100; f.duzlem = z.dip;
    f.akis = z.akis; f.hava = z.ruzgar; f.acik = z.acik; f.enUzun = z.enUzun ?? Infinity; f.sinirN = z.gergin; ucYukle(z.ucYuk ?? 0, dt); f.verme = z.verme ?? 0; f.inis = z.acik ? z.inis ?? 1 : 1;
    f.hizSinir = z.hizli ? 45 : 25;
    f.yukN += ((z.yuk ?? 0) - f.yukN) * Math.min(1, dt * ((z.yuk ?? 0) > f.yukN ? 12 : 6)); // yük birden yok olmaz: kamış yaylanıp fırlamaz, ağır ağır doğrulur
    const i = z.ucta ? f.IGNE : f.KUR;
    if (z.pim) {
      if (!z.hizli && uzaklik(i, z.pim) > 6) ser(z.pim);
      if (!f.pim || f.pim.i !== i) f.pim = { i, x: f.x[3 * i], y: f.x[3 * i + 1], z: f.x[3 * i + 2], K: 2500 };
    } else f.pim = null;
    f.T0 = f.pim || z.acik || z.kursun < 0.005 ? 0 : Math.min(z.kursun * 3.1, 0.4 * (z.gergin ?? 9)); // takım suda ya da uçta asılıyken misina hep gergin
    f.daya = d.daya ?? null;
    const n = Math.max(1, Math.ceil(dt / (d.hal === 'hazir' && !f.pim && !z.hizli ? ELDE : ADIM) - 1e-6)), h = Math.max(1e-4, dt / n), el = f.el;
    const x0 = son.x, y0 = son.y, z0 = son.z, q0 = son.yon, hizPim = (z.hizli ? 60 : 8) * h;
    let temas = false;
    for (let a = 1; a <= n; a++) {
      const t = a / n; // sap kare içinde kademeli ilerler
      el.x = x0 + (kok.x - x0) * t; el.y = y0 + (kok.y - y0) * t; el.z = z0 + (kok.z - z0) * t;
      const q = [q0[0] + (yon.x - q0[0]) * t, q0[1] + (yon.y - q0[1]) * t, q0[2] + (yon.z - q0[2]) * t], b = Math.hypot(...q) || 1;
      el.yon = [q[0] / b, q[1] / b, q[2] / b];
      if (f.pim) {
        const p = f.pim, dx = z.pim.x - p.x, dy = z.pim.y - p.y, dz = z.pim.z - p.z, u = Math.hypot(dx, dy, dz), k = u > hizPim ? hizPim / u : 1;
        p.x += dx * k; p.y += dy * k; p.z += dz * k;
      }
      f.topla = z.topla ? Math.min(z.topla, Math.max(0, f.L - (z.enKisa ?? 0.3)) / h) : 0;
      if (z.boy != null) { // boyu oyun bilir: fizik ne kısaltır ne uzatır
        const fark = f.L - Math.max(0.3, z.boy), enCok = 0.2 * f.L / PARCA / h;
        f.topla = fark > 0 ? Math.min(4, fark / h, enCok) : 0; f.verme = fark < 0 ? Math.min(6, -fark / h) : 0;
      }
      f.adim(h);
      for (const c of f.temaslar) {
        if (!(c.N > 0.05) || c.c === c.a) continue;
        if (c.c >= f.KUR) temas = true;
        if (-c.vn > Math.max(0.25, durum.vurus) && (c.a === f.KUR ? 1 - c.t : c.c === f.KUR ? c.t : 0) > 0.6) { durum.vurus = -c.vn; durum.mal = MALZEME[c.id % SEK]; }
      }
    }
    son.x = kok.x; son.y = kok.y; son.z = kok.z; son.yon = [yon.x, yon.y, yon.z];
    const k = 3 * f.KUR;
    durum.x = f.x[k]; durum.y = f.x[k + 1]; durum.z = f.x[k + 2]; durum.L = f.L; durum.T = f.T; durum.temas = temas;
    durum.hiz = Math.hypot(f.v[k], f.v[k + 1], f.v[k + 2]);
    // misinanın suya girdiği yer
    durum.su = false; durum.k = f.KUR;
    for (let j = U; j < f.KUR; j++) {
      const a = 3 * j, ya = f.x[a + 1], yb = f.x[a + 4];
      if (ya > 0 && yb <= 0) { const t = ya / (ya - yb); durum.giris = [f.x[a] + (f.x[a + 3] - f.x[a]) * t, 0, f.x[a + 2] + (f.x[a + 5] - f.x[a + 2]) * t]; durum.su = true; durum.k = j + t; break; }
    }
  }

  // yumuşak eğri: düğümlerden geçen Catmull-Rom; i kesirli düğüm numarası, en az/çok uçlar
  function nokta(i, bas, bit, v) {
    const j = sinirla(Math.floor(i), bas, bit - 1), t = i - j, x = f.x;
    const a = 3 * Math.max(bas, j - 1), b = 3 * j, c = b + 3, e = 3 * Math.min(bit, j + 2);
    if (t > 1 || t < 0) return v.set(x[b] + (x[c] - x[b]) * t, x[b + 1] + (x[c + 1] - x[b + 1]) * t, x[b + 2] + (x[c + 2] - x[b + 2]) * t);
    const t2 = t * t, t3 = t2 * t, A = -0.5 * t + t2 - 0.5 * t3, B = 1 - 2.5 * t2 + 1.5 * t3, C = 0.5 * t + 2 * t2 - 1.5 * t3, E = -0.5 * t2 + 0.5 * t3;
    return v.set(x[a] * A + x[b] * B + x[c] * C + x[e] * E, x[a + 1] * A + x[b + 1] * B + x[c + 1] * C + x[e + 1] * E, x[a + 2] * A + x[b + 2] * B + x[c + 2] * C + x[e + 2] * E);
  }

  return {
    durum, guncelle, nokta, UC: U,
    get f() { return f; },
    get KUR() { return f.KUR; }, get IGNE() { return f.IGNE; },
    sifirla() { sifir = true; }, // takım yenilenir (misina koptu, oyun sıfırlandı)
    // tekne dünyada yer değiştirince sudaki düğümler dünyada kalır
    kaydir(fn) {
      if (!f) return;
      for (let i = U + 1; i < f.N; i++) { const a = 3 * i; if (f.x[a + 1] > 0.02) continue; [f.x[a], f.x[a + 2]] = fn(f.x[a], f.x[a + 2]); }
      if (f.pim) [f.pim.x, f.pim.z] = fn(f.pim.x, f.pim.z);
    },
  };
}
