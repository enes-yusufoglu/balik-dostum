// Deniz: dünyada duran dalga alanı, teknenin bu dalgadaki salınımı ve arkasında bıraktığı dümen suyu.
// Oyun tekne koordinatında işler; dalga ise dünyaya bağlıdır, tekne dönünce deniz dönmez.
import * as THREE from 'three';
import { BAS, EN, KIC, PLAT, genislikS } from './tekne.js';
import { don } from './yon.js';

const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const yumusak = (a, b, v) => { const x = sinirla((v - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const ruzgar = { g: 0.3 }; // 0 sakin .. 1 sert; oyun.js her karede ayarlar
export const deniz = { g: 0.3 }; // denizin kabarması: rüzgârı dakikalar içinde izler
const yer = { x: 0, z: 0, h: 0 };
export const yerAl = (t) => { yer.x = t.x; yer.z = t.z; yer.h = t.h; };

// [dalga boyu m, yön (derece), sakin denizde genlik, sert denizde eklenen genlik, faz]. Yürüme hızı derin su bağıntısından.
// Yön 90 = doğu: rüzgâr dünyada doğuya eser, deniz de onunla yürür.
const DALGA = [[23, 101, 0.006, 0.2, 0], [13.5, 76, 0.005, 0.13, 1.7], [7.6, 118, 0.004, 0.072, 4.1], [4.7, 55, 0.004, 0.032, 2.6]].map(([boy, a, g0, g1, faz]) => {
  const k = Math.PI * 2 / boy, r = a * Math.PI / 180;
  return { boy, kx: Math.sin(r) * k, kz: Math.cos(r) * k, w: Math.sqrt(9.81 * k), g0, g1, faz };
});
// geçen teknenin dalgası: burnundan iki yana açılan dalga kümesi. Boyu teknenin hızından, yüksekliği büyüklüğünden gelir.
const GEC = []; export const gecU = { a: { value: [new THREE.Vector4(), new THREE.Vector4()] }, b: { value: [new THREE.Vector4(), new THREE.Vector4()] } };
export function gecenDalga(x, z, nx, nz, hiz, A) { // x, z: bizim yerimiz; n: dalganın gidiş yönü
  const k = 9.81 / (hiz * hiz), boy = Math.PI * 2 / k, sg = boy * 0.85 + 2; if (GEC.length > 1) GEC.sort((a, b) => a.A - b.A).shift();
  GEC.push({ x: x - nx * sg * 2, z: z - nz * sg * 2, nx, nz, k, w: Math.sqrt(9.81 * k), sg, boy, A, yas: 0, gor: 0 });
}
function gecYuru(dt) {
  for (let i = GEC.length - 1; i >= 0; i--) { const g = GEC[i], c = g.w / g.k / 2; g.yas += dt; g.x += g.nx * c * dt; g.z += g.nz * c * dt; if (g.yas > g.sg * 5 / c) GEC.splice(i, 1); }
  for (let i = 0; i < 2; i++) { const g = GEC[i]; if (!g) { gecU.a.value[i].w = 0; continue; } g.gor = g.A * Math.min(1, g.yas / 4); g.faz = (-(g.k * (g.nx * g.x + g.nz * g.z)) - g.w * g.yas * 0.5) % (Math.PI * 2); gecU.a.value[i].set(g.nx * g.k, g.nz * g.k, g.faz, g.gor); gecU.b.value[i].set(g.x, g.z, g.sg, g.boy); }
}
const gecY = (X, Z) => { let y = 0; for (const g of GEC) if (g.gor) { const dx = X - g.x, dz = Z - g.z, s = (dx * g.nx + dz * g.nz) / g.sg, c = (dx * -g.nz + dz * g.nx) / 45; y += g.gor * Math.exp(-s * s - c * c) * Math.sin(g.k * (g.nx * X + g.nz * Z) + g.faz); } return y; };
const genlik = (d) => d.g0 + d.g1 * deniz.g;
// dalga takımı: deniz tekdüze gelmez, birkaç büyük dalganın ardından durgunlaşır. Takım, dalganın yarı hızıyla yürür. [kx, kz, w, faz, pay]
const TAKIM = [[0.081, 0.02, 0.198, 0.4, 0.3], [0.05, -0.043, 0.131, 2.2, 0.22]];
const takim = (X, Z, t) => 1 + TAKIM.reduce((y, [a, b, w, f0, p]) => y + p * Math.sin(a * X + b * Z - w * t + f0), 0);
// rüzgâr artınca tepe sivrilir, çukur yayvanlaşır (Stokes ikinci terimi); gölgelendirici aynı hesabı yapar
const SIVRI = [0.12, 0.3];
// kaydırılmamış dalga yüksekliği (tekne koordinatındaki nokta)
function ham(x, z, t, uzak) {
  const [X, Z] = don(x, z, yer.h), sv = SIVRI[0] + SIVRI[1] * deniz.g; let y = 0;
  for (const d of DALGA) { const s = Math.sin(d.kx * (X + yer.x) + d.kz * (Z + yer.z) - d.w * t + d.faz); y += (s + sv * (s * s - 0.5)) * genlik(d) * (uzak == null ? 1 : 1 - yumusak(d.boy * 2.5, d.boy * 7, uzak)); }
  return y * takim(X + yer.x, Z + yer.z, t) + (GEC.length ? gecY(X + yer.x, Z + yer.z) : 0);
}
// bordaya yakın su tekneyle birlikte kalkar; açıldıkça dalga gerçek boyuna çıkar
const kat = (x, z) => {
  const d = Math.hypot(Math.max(0, Math.abs(x) - EN + 0.5), Math.max(0, z - KIC, BAS - z));
  return 0.3 + 0.7 * yumusak(0.2, 5, d) + yumusak(8, 40, d);
};
// gövdenin ve kıç platformunun alt sınırı: kabaran su gövdeye çarpınca yanlara ve alta itilir, güverteye ve platforma binmez
const PAY = { yan: 0.5, plat: -0.03 };
const it = (x, z, h) => {
  if (x * x + z * z > 200) return h;
  const p = 1 - yumusak(0.5, 2.2, Math.hypot(Math.max(0, Math.abs(x) - PLAT.en), Math.max(0, z - PLAT.son, KIC - z))), g = 1 - yumusak(0.4, 3, Math.hypot(Math.max(0, Math.abs(x) - EN), Math.max(0, z - KIC, BAS - z)));
  const s = guverteY(x, z) + PAY.yan + (PAY.plat - PAY.yan) * p; return h > s ? s + (h - s) * (1 - Math.max(p, g)) : h;
};
export const dalgaY = (x, z, t) => it(x, z, ham(x, z, t, Math.hypot(x, z)) * kat(x, z));
export const dalgaEgim = (x, z, t) => { const e = 0.4, y = dalgaY(x, z, t); return [(dalgaY(x + e, z, t) - y) / e, (dalgaY(x, z + e, t) - y) / e]; };

let simdi = 0;
export const suY = (x, z) => dalgaY(x, z, simdi); // şu anki su yüzü

// ---------- teknenin salınımı: baş, kıç ve bordalardaki sudan; ağır gövde gecikerek uyar ----------
export const salinim = { y: 0, rx: 0, rz: 0 }; // yükselme, baş-kıç (artı: baş yukarı), yalpa (artı: sancak yukarı)
const hizlar = { y: 0, rx: 0, rz: 0 }, yay = (ad, hedef, w, s, dt) => { hizlar[ad] += ((hedef - salinim[ad]) * w * w - hizlar[ad] * 2 * s * w) * dt; salinim[ad] += hizlar[ad] * dt; };
let onceHiz = 0, ivme = 0, ilk = true, cabuk = 0;
export const denizCabuk = (sn = 25) => { cabuk = sn; }; // ayar elle değişince deniz dakikalarca beklemeden uyar
// salınım sınırına yaklaştıkça sertleşir: deniz büyüdükçe tekne daha çok yatar ama duvara çarpmış gibi durmaz
const yumus = (v, s) => s * Math.tanh(v / s);
// yuk: teknedekilerin ağırlığı [yan, boy] (kg·m); tekne ağırlığın olduğu yana hafifçe yatar
export function sallan(dt, t, hiz, donus, oran, yuk = [0, 0]) {
  dt = Math.min(dt, 0.05); simdi = t; gecYuru(dt); oran *= 1 + 0.5 * deniz.g; // sert havada gövde dalgayı daha çok duyurur
  if (ilk) { ilk = false; deniz.g = ruzgar.g; }
  cabuk = Math.max(0, cabuk - dt); deniz.g += (ruzgar.g - deniz.g) * (1 - Math.exp(-dt / (cabuk ? 7 : ruzgar.g > deniz.g ? 70 : 110)));
  const yan = don(1, 0, yer.h)[0] ** 2; // 1: ana dalga bordadan, 0: baştan ya da kıçtan geliyor
  const bas = ham(0, -6.5, t), kic = ham(0, KIC - 2, t), sag = ham(EN - 0.9, 0, t), sol = ham(0.9 - EN, 0, t), v = Math.abs(hiz);
  ivme += ((hiz - onceHiz) / Math.max(dt, 1e-3) - ivme) * Math.min(1, dt * 2); onceHiz = hiz;
  // kıç platformu suya yaklaşınca altındaki su onu kaldırır: yolda ve baştan gelen denizde kıç suya gömülmez
  const alt = ham(0, PLAT.son, t) * 0.3 + 0.03 - (guverteY(0, PLAT.son) + 0.05), kal = Math.max(0, alt) * 2.5;
  yay('y', (bas + kic + sag + sol) / 4 * 0.42 * oran + yumusak(1, 6, v) * 0.07 + kal * 0.35, 3, 0.6, dt);
  yay('rx', yumus((bas - kic) / (KIC + 4.5) * (1.15 - 0.4 * yan) * (1 + v * 0.12) * oran + yumusak(1.5, 6, v) * 0.008 + sinirla(ivme * 0.008, -0.014, 0.012), 0.1) - kal * 0.065 + 0.02 * Math.tanh(yuk[1] / 90000 / 0.02), 2.4, 0.4, dt); // baştan gelen dalgada baş kalkar, kıç iner
  yay('rz', yumus((sag - sol) / (2 * EN - 1.8) * (0.3 + 0.45 * yan) * oran, 0.13) + sinirla(-donus * v * 0.028, -0.05, 0.05) - 0.07 * Math.tanh(yuk[0] / 9000 / 0.07), 2, 0.27, dt); // yandan gelen dalgada ağır ağır yalpalar; // dönüşte dışa yatar
  return salinim;
}
// teknenin üstündeki bir noktanın salınımla oynaması
export const guverteY = (x, z) => salinim.y + x * salinim.rz - z * salinim.rx;

// ---------- su yüzeyi: çevresi sık, uzağı seyrek ağ ----------
export function suAgi(sik = 1) { // sik: 1 tam, 0.6 hafif seviye. Teknenin dibi hep aynı sıklıkta, seyrelen yer uzaktır
  const N = Math.round(112 * sik), r = [0]; let a = 0;
  while (a < 2500) { a += Math.max(0.7, a * 0.075 / sik); r.push(Math.min(a, 2500)); }
  const p = [0, 0, 0], idx = [];
  for (let i = 1; i < r.length; i++) for (let j = 0; j < N; j++) { const q = j / N * Math.PI * 2; p.push(Math.cos(q) * r[i], Math.sin(q) * r[i], 0); }
  const no = (i, j) => 1 + (i - 1) * N + j % N;
  for (let j = 0; j < N; j++) idx.push(0, no(1, j), no(1, j + 1));
  for (let i = 1; i < r.length - 1; i++) for (let j = 0; j < N; j++) idx.push(no(i, j), no(i + 1, j), no(i + 1, j + 1), no(i, j), no(i + 1, j + 1), no(i, j + 1));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); return g;
}

// deniz gölgelendiricisinin gürültüsü hazır dokudan okunur: noktada 4 karma hesabı yerine tek okuma
const gurDoku = (() => {
  const N = 256, v = new Uint8Array(N * N * 4), r = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < N * N; i++) v[i * 4] = v[i * 4 + 1] = v[i * 4 + 2] = r(i) * 255, v[i * 4 + 3] = 255;
  const d = new THREE.DataTexture(v, N, N); d.wrapS = d.wrapT = THREE.RepeatWrapping; d.minFilter = d.magFilter = THREE.LinearFilter; d.needsUpdate = true; return d;
})();
const ORTA = new THREE.Color().setRGB(0.5, 0.5, 0);
const f = (n) => (n < 0 ? `(${n.toFixed(5)})` : n.toFixed(5)), IZ = { x0: -48, z0: -28, boy: 96 };
const ORTAK = `
uniform vec3 tkn; uniform float kabar, tekHiz;
vec2 dny(vec2 p){ float c=cos(tkn.z), s=sin(tkn.z); return vec2(p.x*c+p.y*s, -p.x*s+p.y*c)+tkn.xy; }
vec2 yrl(vec2 v){ float c=cos(tkn.z), s=sin(tkn.z); return vec2(v.x*c-v.y*s, v.x*s+v.y*c); }
`;
export const GVD = `float gvd(float z){ float s=clamp((z-${f(BAS + 0.5)})/${f(KIC - BAS - 0.45)},0.,1.); float w=s<.35?${f(EN)}*pow(max(0.,sin(s/.35*1.5708)),.8)+.02:${f(EN + 0.02)}-(s-.35)*.35; float r=clamp((s-.93)/.07,0.,1.); w-=.38*(1.-sqrt(1.-r*r)); float t=min(1.,s/.4), k=max(0.,(s-.6)/.4), d=.68+1.25*t*t*(3.-2.*t)-.35*k*k; return w*pow(d/(d+mix(.9,.14,min(1.,s/.1))),1./(1.7+t*2.3)); }`; // su kesimindeki yarı genişlik; gövdenin içine su da leke de çizilmez
export const suDisi = (x, z) => `if (${z}>${f(BAS + 0.5)} && ${z}<${f(KIC - 0.05)} && abs(${x}) < gvd(${z})-.12) discard;`;
// Water gölgelendiricisine dünya dalgası, köpük, akıntı izi ve dümen suyu ekler
export function suBagla(mat, izDoku) {
  Object.assign(mat.uniforms, { tkn: { value: new THREE.Vector3() }, slm: { value: new THREE.Vector3() }, dz: { value: 0 }, kabar: { value: 0.3 }, tekHiz: { value: 0 }, iz: { value: izDoku }, izGuc: { value: 0 }, kopukIsi: { value: 1 }, lamba: { value: 0 }, hlk: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, hlkN: { value: 0 }, demir: { value: 0 }, akT: { value: 0 }, akG: { value: 0 }, ayr: { value: 1 }, ruz: { value: 0.3 }, gurD: { value: gurDoku }, gecA: gecU.a, gecB: gecU.b });
  const dalgalar = DALGA.map((d) => `{ float a=(${f(d.g0)}+${f(d.g1)}*kabar)*(1.-smoothstep(${f(d.boy * 2.5)},${f(d.boy * 7)},r)); float q=${f(d.kx)}*W.x+${f(d.kz)}*W.y-${f(d.w)}*dz+${f(d.faz)}; float s=sin(q); h+=a*(s+sv*(s*s-.5)); e+=a*cos(q)*(1.+2.*sv*s)*vec2(${f(d.kx)},${f(d.kz)}); }`).join('\n');
  const v0 = mat.vertexShader, f0 = mat.fragmentShader;
  mat.vertexShader = v0
    .replace('void main() {', `${ORTAK} uniform float dz; uniform vec3 slm; uniform vec4 gecA[2], gecB[2]; varying vec3 dlg;\nvoid main() {
      vec3 yp = position; vec2 lp = vec2(position.x, -position.y); float r = length(lp); vec2 W = dny(lp); float h = 0., sv = ${f(SIVRI[0])}+${f(SIVRI[1])}*kabar; vec2 e = vec2(0.);
      ${dalgalar}
      { float tk = 1.${TAKIM.map(([a, b, w, f0, p]) => `+${f(p)}*sin(${f(a)}*W.x+${f(b)}*W.y-${f(w)}*dz+${f(f0)})`).join('')}; h *= tk; e *= tk; }
      for (int i = 0; i < 2; i++) if (gecA[i].w > .0005) { vec2 gd = W-gecB[i].xy, gn2 = normalize(gecA[i].xy); float gs = dot(gd,gn2)/gecB[i].z, gc = dot(gd,vec2(-gn2.y,gn2.x))/45., ga = gecA[i].w*exp(-gs*gs-gc*gc)*(1.-smoothstep(gecB[i].w*2.5,gecB[i].w*7.,r)), gq = dot(gecA[i].xy,W)+gecA[i].z; h += ga*sin(gq); e += ga*cos(gq)*gecA[i].xy; }
      float du = length(vec2(max(0., abs(lp.x)-${f(EN - 0.5)}), max(0., max(lp.y-${f(KIC)}, ${f(BAS)}-lp.y))));
      float kt = .3+.7*smoothstep(.2,5.,du)+smoothstep(8.,40.,du);
      h *= kt; e = yrl(e)*kt;
      // başta yarılan su: hızla kabarır, kıça doğru açılıp söner
      float bv = clamp(tekHiz/6.,0.,1.); bv *= bv; float db = lp.y-(${f(BAS)}+.9);
      h += bv*.26*exp(-pow((abs(lp.x)-.5-max(0.,db)*.42)*1.3,2.))*smoothstep(-1.4,.6,db)*exp(-max(0.,db)*.16);
      // gövdenin iki yanında su çöker, kıçın ardında çukurlaşıp birkaç metre geride kabarır
      h -= bv*.1*exp(-pow(max(0.,abs(lp.x)-${f(EN)})*.7,2.))*smoothstep(${f(BAS + 4)},${f(BAS + 8)},lp.y)*(1.-smoothstep(${f(KIC)},${f(KIC + 2)},lp.y));
      { float ka = lp.y-${f(KIC)}; h += bv*exp(-lp.x*lp.x/7.)*(.2*exp(-pow((ka-5.)/2.2,2.))-.14*exp(-pow((ka-1.6)/1.5,2.))); }
      if (r < 14.2) { // it(): su gövdenin ve platformun altında kalır
        float pl = 1.-smoothstep(.5,2.2,length(vec2(max(0.,abs(lp.x)-${f(PLAT.en)}), max(0.,max(lp.y-${f(PLAT.son)}, ${f(KIC)}-lp.y)))));
        float gv = 1.-smoothstep(.4,3.,length(vec2(max(0.,abs(lp.x)-${f(EN)}), max(0.,max(lp.y-${f(KIC)}, ${f(BAS)}-lp.y)))));
        float sn = slm.x+lp.x*slm.z-lp.y*slm.y+mix(${f(PAY.yan)},${f(PAY.plat)},pl); if (h > sn) h = sn+(h-sn)*(1.-max(pl,gv));
      }
      yp.z += h; dlg = vec3(e, h);`)
    .replace('worldPosition = mirrorCoord.xyzw;', 'worldPosition = modelMatrix * vec4( yp, 1.0 );')
    .replace('vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );', 'vec4 mvPosition = modelViewMatrix * vec4( yp, 1.0 );');
  mat.fragmentShader = f0
    .replace('void main() {', `${ORTAK} varying vec3 dlg; uniform sampler2D iz; uniform float izGuc, akT, akG, ayr, ruz, kopukIsi, lamba, demir; uniform vec4 hlk[12]; uniform int hlkN; uniform vec3 slm;
      uniform sampler2D gurD;
      float gn(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return texture2D(gurD,(i+k+.5)/256.).r; }
      // su kesimindeki gövde yarı genişliği (baş sivri)
      ${GVD}
      // gövdenin o anki kesiti (tekne.js kesitS/kesitZ ile aynı): tekne yatınca, başı kalkınca su kesimi de değişir
      float gvk(float z, float y){
        float s=(z-${f(BAS)})/${f(KIC - BAS)}, a=max(0.,.3-s), b=max(0.,s-.8), u=.8+a*a*8.+b*b*4.; y=min(y,u);
        s -= max(0.,.1-s)*(u-y)*${f(4.5 / (KIC - BAS))}; if (s<=0.) return -9.;
        float t=min(1.,s/.4), k=max(0.,(s-.6)/.4), d=.68+1.25*t*t*(3.-2.*t)-.35*k*k, c=clamp((s-.93)/.07,0.,1.);
        float w=s<.35?${f(EN)}*pow(max(0.,sin(s/.35*1.5708)),.8)+.02:${f(EN + 0.02)}-(s-.35)*.35-.38*(1.-sqrt(1.-c*c));
        return w*pow(clamp((y+d)/(mix(u,.14,min(1.,s/.1))+d),0.,1.),1./(1.7+t*2.3)); }
      void main() {
      vec2 lp = worldPosition.xz; float r = length(lp), gw = 0.; bool boyda = false;
      if (r < 12.) {
        float yl = worldPosition.y-slm.x-lp.x*slm.z+lp.y*slm.y; vec2 gl = vec2(lp.x+yl*slm.z, lp.y-yl*slm.y); // teknenin kendi ekseninde
        boyda = gl.y>${f(BAS - 0.6)} && gl.y<${f(KIC - 0.05)}; gw = boyda ? max(0.,gvk(gl.y, yl)) : gvd(lp.y);
        if (boyda && abs(gl.x) < gw-.06) discard; // teknenin içinde su olmaz
        if (yl > .06 && gl.y > ${f(KIC - 0.1)} && gl.y < ${f(PLAT.son - 0.05)} && abs(gl.x) < ${f(PLAT.en)}) discard; // platformun tahtasına su binmez
      }
      vec2 W = dny(lp);`)
    // çırpıntı: dört boyda dalgacık (4 m, 1,7 m, 70 cm, 30 cm), her biri kendi boyunun gerçek hızıyla rüzgâr yönünde yürür; doku x ekseni rüzgâr yönüdür
    .replace(/vec4 getNoise\( vec2 uv \) \{[^}]*\}/, `uniform float dz;
      vec4 getNoise( vec2 p ) {
        vec4 n = texture2D(normalSampler, vec2(p.x*.978+p.y*.208, p.y*.978-p.x*.208)/41. - vec2(dz*.0610,0.))*.30;
        n += texture2D(normalSampler, p/17. - vec2(dz*.0960,0.))*.28;
        vec4 b = texture2D(normalSampler, vec2(p.x*.906-p.y*.423, p.y*.906+p.x*.423)/7.3 - vec2(dz*.1466,0.));
        vec4 c = texture2D(normalSampler, vec2(p.x*.94+p.y*.342, p.y*.94-p.x*.342)/3.1 - vec2(dz*.2260,0.));
        n += b*.25 + c*.17;
        return n*2. - 1.;
      }`)
    .replace('getNoise( worldPosition.xz * size )', 'getNoise( W )')
    .replace(/vec3 surfaceNormal = normalize\([^;]*;/, `float esinti = .62+.76*gn(W*vec2(.02,.034)+vec2(-dz*.06,0.));
      float serit = gn(vec2(W.x*.03-akT*.03, W.y*.42+gn(W*.05)*2.)); float kaygan = smoothstep(.52,.8,serit)*akG, akI = 0.;
      if (demir*akG > .02 && r < 60.) { // demirli teknenin akıntı altında kalan tarafı: gövde boyunca durgun su, iki kenarında ince kıvrımlar
        vec2 ak = yrl(vec2(1.,0.)); float d = dot(lp,ak), l = abs(ak.x*lp.y-ak.y*lp.x) + (gn(vec2(W.x*.5-akT*.9,W.y*.5))-.5)*1.1, hw = ${f(EN - 0.9)}*abs(ak.y)+${f((KIC - BAS) * 0.35)}*abs(ak.x);
        float bo = smoothstep(0.,2.,d)*(1.-smoothstep(hw*1.5+4.,hw*3.+16.,d)), ke = hw+d*.07;
        kaygan = max(kaygan, bo*(1.-smoothstep(ke-1.6,ke,l))*demir*min(1.,akG*1.4));
        if (ayr > .5) akI = bo*exp(-pow((l-ke)*1.7,2.))*demir*akG*smoothstep(.45,.75,gn(vec2(W.x*1.6-akT*3.2+gn(W*2.)*2.,W.y*8.)));
      }
      float pur = (.5+ruz*2.05-ruz*ruz*.7)*mix(1.,esinti,.7)*(1.-.6*kaygan)*mix(1.,.5,smoothstep(6.,70.,r));
      vec2 nx = yrl(noise.xy)*pur - dlg.xy*1.25;
      vec4 izr = izGuc>.01 ? texture2D(iz, (lp-vec2(${f(IZ.x0)},${f(IZ.z0)}))/${f(IZ.boy)}) : vec4(.5,.5,0.,0.); vec2 izk=abs((lp-vec2(${f(IZ.x0 + IZ.boy / 2)},${f(IZ.z0 + IZ.boy / 2)}))/${f(IZ.boy / 2)});
      float izs = izGuc*(1.-smoothstep(.85,1.,max(izk.x,izk.y)));
      nx = mix(nx + (izr.rg-.5)*2.2*izs, nx*.55, izr.b*izs*.5);
      // suya düşenin halkası: çizgi değil, yüzeyin eğimi. hlk = yer x, yer z, yarıçap, güç
      vec2 hg = vec2(0.);
      if (r < 45.) for (int i = 0; i < 12; i++) {
        if (i >= hlkN) break;
        vec4 q = hlk[i]; vec2 d = lp-q.xy; float en = .05+q.z*.42, m2 = dot(d,d); if (m2 > (q.z+en)*(q.z+en)) continue;
        float m = sqrt(m2)+1e-4, u = (m-q.z)/en, z = max(0.,1.-u*u); hg += d/m*q.w*z*z*cos((m-q.z)*6.283/(.06+q.z*.24));
      }
      nx += hg;
      vec3 surfaceNormal = normalize(vec3(nx.x, noise.z, nx.y));`)
    .replace('vec3 outgoingLight = albedo;', `// köpük: bordada, dümen suyunda ve kırılan dalga tepelerinde
      float kp = 0.;
      if (r < 260.) {
        float k = gn(W*2.6+vec2(dz*.12,0.))*.6+(ayr>.5 ? gn(W*7.3-vec2(0.,dz*.2)) : .5)*.4;
        float gen = clamp(kabar*1.15-.28,0.,1.), tepe = gn(W*vec2(.2,.13)+vec2(-dz*.3,dz*.02));
        kp = smoothstep(.6,.82, tepe*.55+dlg.z*1.5+k*.35-(1.-gen)*.36)*smoothstep(.4,.62,k)*gen*(1.-smoothstep(120.,260.,r))*.85;
        if (kp > .01) { float tel = gn(W*vec2(1.6,7.5)+vec2(gn(W*1.7)*3.,dz*.1))*.6+gn(W*vec2(5.,17.))*.4; kp *= mix(smoothstep(.42,.72,tel), .75, smoothstep(18.,60.,r)); } // tepe köpüğü tel tel dağılır, yakında beyaz leke olmaz
        float dant = ayr>.5 ? abs(gn(W*6.1+vec2(gn(W*2.3)*3.,dz*.15))*2.-1.)*.6+abs(gn(W*13.)*2.-1.)*.4 : .35, ik = gn(W*1.1+3.)*.45+gn(W*4.3)*.55; // köpük deliklidir, eskidikçe parçalanır
        kp = max(kp, smoothstep(.3,.8, izr.b*(.1+ik*1.7))*izs*(.35+.5*izr.b)*mix(1.-smoothstep(.16,.5,dant)*.85, .8, smoothstep(12.,45.,r)));
        float bd = boyda ? abs(lp.x)-gw : length(vec2(max(0.,abs(lp.x)-gw), max(lp.y-${f(KIC - 0.05)}, ${f(BAS + 0.5)}-lp.y)));
        float hz = clamp(tekHiz/5.,0.,1.);
        if (bd < 1.6) { float en=.28+kabar*.22+hz*.75; kp = max(kp, smoothstep(.45,.8,k+(.3-bd/en)*.5+hz*.15)*(1.-smoothstep(en*.3,en,bd))*(.4+kabar*.35+hz*.4)); }
        kp = max(kp, akI*.2);
        kp = max(kp, akG*.09*smoothstep(.42,.52,serit)*(1.-smoothstep(.52,.64,serit))*(1.-smoothstep(20.,70.,r))); // akıntı izi: kesintisiz, yumuşak
      }
      albedo += vec3(.0,.05,.05)*kopukIsi*clamp(dlg.z*2.2,0.,1.)*(1.-smoothstep(40.,160.,r)); // ışık dalga tepesinden süzülür
      if (lamba > .01 && r < 26.) { vec2 lq = vec2(max(0.,abs(lp.x)-1.4), max(0.,abs(lp.y+1.)-4.)); albedo += vec3(.075,.17,.12)*lamba*exp(-dot(lq,lq)/22.)*(.75+dlg.z*.8+.35*gn(W*1.3+vec2(dz*.1,0.))); } // güverte lambası suyu içinden aydınlatır
      // dalganın güneşe bakan yüzü aydınlık, arkası koyu: kabartı uzaktan da okunur
      albedo *= 1.+clamp(dot(-dlg.xy*1.3+(izr.rg-.5)*2.6*izs+hg*.8, normalize(sunDirection.xz)),-.45,.7)*(1.-smoothstep(120.,500.,r));
      vec3 outgoingLight = mix(albedo, vec3(.7,.77,.8)*kopukIsi*clamp(.82+dot(-nx*.5, normalize(sunDirection.xz)),.5,1.12), clamp(kp,0.,1.)*.86);`);
  for (const [ad, s] of [['getNoise( W', mat.fragmentShader], ['vec2 p )', mat.fragmentShader], ['float esinti', mat.fragmentShader], ['float kp', mat.fragmentShader], ['vec4( yp, 1.0 );\n', mat.vertexShader]]) if (!s.includes(ad)) console.warn('deniz: gölgelendirici eşleşmedi', ad);
}

// ---------- dümen suyu ----------
// Baştan açılan V dalga (19,5°), arasında enine dalgalar, kıçta pervane köpüğü. Dünyada bırakılır; tekne dönünce kavisli kalır.
export function izKur(cizici) {
  const N = 72, ENC = 2, hedef = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: false });
  hedef.texture.minFilter = hedef.texture.magFilter = THREE.LinearFilter;
  const sahne = new THREE.Scene(), kam = new THREE.OrthographicCamera(IZ.x0, IZ.x0 + IZ.boy, -IZ.z0, -(IZ.z0 + IZ.boy), 0, 10);
  // kamera yukarıdan bakar: doku x = tekne x, doku y = tekne z
  kam.left = IZ.x0; kam.right = IZ.x0 + IZ.boy; kam.bottom = IZ.z0; kam.top = IZ.z0 + IZ.boy; kam.position.z = 5; kam.updateProjectionMatrix();
  const serit = (parca) => {
    const g = new THREE.BufferGeometry(), idx = [];
    for (const [ad, n] of [['position', 3], ['uv', 2], ['yn', 4]]) g.setAttribute(ad, new THREE.BufferAttribute(new Float32Array((N + 1) * 2 * n), n));
    for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
      vertexShader: 'attribute vec4 yn; varying vec2 u; varying vec4 y; void main(){ u=uv; y=yn; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 u; varying vec4 y; uniform float t; void main(){ float hz=y.z, d=u.y, yas=y.w; vec2 yan=normalize(y.xy), ileri=vec2(yan.y,-yan.x); ${parca} }` }));
    m.frustumCulled = false; sahne.add(m); return g;
  };
  const vg = serit(`
    float k=clamp(14.7/max(hz*hz,.5),.75,3.2), a=abs(u.x), w=.7+d*.36, yn_=u.x*w; float g=clamp(hz/4.5,0.,1.); g*=g;
    float kol=exp(-pow((a-.8)/(.09+.55/w),2.)); float f1=(d*.58+a*w*.82)*k; float son=exp(-d/38.)*(1.-smoothstep(16.,26.,yas))*smoothstep(0.,2.5,d);
    float s1=cos(f1)*kol*.8*g*son, s2=cos(d*9.81/max(hz*hz,2.))*.13*g*son*(1.-smoothstep(.6,.95,a));
    vec2 eg=yan*sign(u.x)*s1*.82-ileri*(s1*.58+s2);
    float kf=min(1.,kol*exp(-d/24.)*g*1.7*(.7+.3*cos(f1))*exp(-yas/3.5)); float al=max(kol,1.-smoothstep(.8,1.,a))*son*(1.-smoothstep(.96,1.,a))*step(.3,hz);
    gl_FragColor=vec4(.5+eg, kf, al*g);`);
  const kg = serit(`
    float a=abs(u.x); float g=clamp(hz/3.,0.,1.); float son=(1.-smoothstep(7.,24.,yas));
    float kf=(1.-smoothstep(.2,1.,a))*g*son*(.3+.75*exp(-yas/2.6)); float al=(1.-smoothstep(.6,1.,a))*g*son;
    gl_FragColor=vec4(.5+yan*sin(u.x*5.)*.05, min(kf,1.), al);`);
  const eskiRenk = new THREE.Color(); let gecmis = [], bosaldi = true, hiz = 0, donus = 0, once = null;
  const yaz = (g, kayitlar, t, zYer, en) => {
    const P = g.attributes.position.array, U = g.attributes.uv.array, Y = g.attributes.yn.array;
    let d = 0, ox = null, oz = 0;
    for (let i = 0; i <= N; i++) {
      const k = kayitlar[Math.min(i, kayitlar.length - 1)], [bx, bz] = don(0, zYer, k.h), X = k.x + bx, Z = k.z + bz;
      if (ox != null) d += Math.hypot(X - ox, Z - oz); ox = X; oz = Z;
      const [cx, cz] = don(X - yer.x, Z - yer.z, -yer.h), [sx, sz] = don(1, 0, k.h - yer.h), w = en(d, t - k.t);
      for (let j = 0; j < 2; j++) {
        const q = i * 2 + j, s = j ? 1 : -1;
        P.set([cx + sx * w * s, cz + sz * w * s, 0], q * 3); U.set([s, d], q * 2); Y.set([sx, sz, k.v, t - k.t], q * 4);
      }
    }
    for (const ad of ['position', 'uv', 'yn']) g.attributes[ad].needsUpdate = true;
  };
  return {
    doku: hedef.texture, get hiz() { return hiz; }, get donus() { return donus; },
    boyut: (n) => { if (hedef.width !== n) hedef.setSize(n, n); },
    sil() { gecmis = []; once = null; hiz = donus = 0; },
    // teknenin yaptığı yol buradan ölçülür: dümende olmayan yolcu da aynı izi görür
    olc(dt, t) {
      if (once) {
        const dx = yer.x - once.x, dz = yer.z - once.z, dh = Math.atan2(Math.sin(yer.h - once.h), Math.cos(yer.h - once.h));
        if (Math.hypot(dx, dz) > 15) this.sil();
        else if (dt > 0) { const [, geri] = don(dx, dz, -yer.h), k = Math.min(1, dt * 4); hiz += (sinirla(-geri / dt, -4, 8) - hiz) * k; donus += (sinirla(dh / dt, -1, 1) - donus) * k; }
      }
      once = { ...yer };
      const s = gecmis[0];
      if (!s || Math.hypot(yer.x - s.x, yer.z - s.z) > 0.75) { if (Math.abs(hiz) > 0.35 || s) gecmis.unshift({ ...yer, t, v: Math.max(0, hiz) }); }
      while (gecmis.length && (gecmis.length > N || t - gecmis.at(-1).t > 26)) gecmis.pop();
    },
    ciz(t) {
      if (gecmis.length < 2) { if (!bosaldi) bosaldi = true; return 0; }
      bosaldi = false;
      const k = [{ ...yer, t, v: Math.max(0, hiz) }, ...gecmis];
      yaz(vg, k, t, BAS + 0.8, (d) => 0.7 + d * 0.36); yaz(kg, k, t, KIC - 0.2, (d, yas) => 1.3 + Math.min(2.6, yas * 0.2));
      const eski = cizici.getRenderTarget(), oto = cizici.autoClear, saydam = cizici.getClearAlpha(); cizici.getClearColor(eskiRenk);
      cizici.setRenderTarget(hedef); cizici.setClearColor(ORTA, 1); cizici.autoClear = false; cizici.clear(); cizici.render(sahne, kam);
      cizici.setRenderTarget(eski); cizici.setClearColor(eskiRenk, saydam); cizici.autoClear = oto;
      return 1;
    },
  };
}

// baştan ve bordadan sıçrayan serpinti: havada damla, suya düşünce söner
export function serpintiKur(sahne) {
  const N = 160, p = new Float32Array(N * 3).fill(-9), v = new Float32Array(N * 3), g = new THREE.BufferGeometry(); let sira = 0, birikim = 0;
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const tuval = document.createElement('canvas'); tuval.width = tuval.height = 32; const c = tuval.getContext('2d'), r = c.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.5, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 32, 32);
  const o = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(tuval), color: 0xe9f3f6, size: 0.1, transparent: true, opacity: 0.75, depthWrite: false })); o.frustumCulled = false; sahne.add(o);
  return (dt, hiz, oran) => {
    const guc = yumusak(2.2, 6, hiz) * (0.5 + deniz.g) * (1 + Math.max(0, -hizlar.rx) * 14);
    birikim = oran ? birikim + guc * oran * 90 * dt : 0;
    for (; birikim > 1; birikim--) {
      const i = (sira = (sira + 1) % N) * 3, yan = Math.random() < 0.5 ? -1 : 1, z = BAS + 0.9 + Math.random() * 2.6, x = yan * (genislikS((z - BAS) / (KIC - BAS)) * 0.8 + 0.05);
      p.set([x, 0.12, z], i); v.set([yan * (0.7 + Math.random() * 1.3) * (0.5 + guc * 0.6), 0.7 + Math.random() * 1.5 * (0.6 + guc * 0.5), hiz * 0.55 + Math.random()], i);
    }
    for (let i = 0; i < N * 3; i += 3) if (p[i + 1] > -1) { v[i + 1] -= 9.8 * dt; p[i] += v[i] * dt; p[i + 1] += v[i + 1] * dt; p[i + 2] += v[i + 2] * dt; if (p[i + 1] < 0) p[i + 1] = -9; }
    g.attributes.position.needsUpdate = true;
  };
}

// suya düşen ya da sudan çıkan şey: ince damla tacı, ortadan yükselen su, kısa ömürlü köpük ve sönen dalga halkaları
export function sicramaKur(sahne) {
  const N = 280, yer = new Float32Array(N * 3).fill(-9), hiz = new Float32Array(N * 3), boy = new Float32Array(N), g = new THREE.BufferGeometry(), renk = new THREE.Color(1, 1, 1);
  g.setAttribute('position', new THREE.BufferAttribute(yer, 3)); g.setAttribute('hiz', new THREE.BufferAttribute(hiz, 3)); g.setAttribute('boy', new THREE.BufferAttribute(boy, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { renk: { value: renk } },
    vertexShader: 'attribute vec3 hiz; attribute float boy; varying float uz; void main(){ vec4 m = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * m; uz = 1. + min(1.6, length(hiz) * .32); gl_PointSize = clamp(boy * uz * projectionMatrix[1][1] * 420. / -m.z, 1., 6.); }',
    fragmentShader: 'uniform vec3 renk; varying float uz; void main(){ vec2 q = (gl_PointCoord - .5) * 2.; q.x *= uz; float r = dot(q,q); if (r > 1.) discard; float kenar = smoothstep(1., .45, r); gl_FragColor = vec4(renk * mix(.3, .95, smoothstep(.45, -.75, q.y + q.x * .4)), kenar * mix(.24, .6, smoothstep(.1, -.8, q.y))); }' });
  const o = new THREE.Points(g, mat); o.frustumCulled = false; o.visible = false; sahne.add(o);
  let sira = 0, canli = 0, zaman = 0, bekleyen = [], izler = [], halkalar = [];
  const at = (x, y, z, vx, vy, vz, b) => { const i = (sira = (sira + 1) % N), j = i * 3; yer[j] = x; yer[j + 1] = y; yer[j + 2] = z; hiz[j] = vx; hiz[j + 1] = vy; hiz[j + 2] = vz; boy[i] = b; canli = 3; };
  // köpük: delikli, düzensiz leke
  const doku = (ciz) => { const t = document.createElement('canvas'); t.width = t.height = 256; const c = t.getContext('2d'), d = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const x = (i % 256 - 127.5) / 127.5, y = ((i >> 8) - 127.5) / 127.5, [a, k] = ciz(Math.hypot(x, y), Math.atan2(y, x), x, y); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = k; d.data[i * 4 + 3] = Math.max(0, Math.min(1, a)) * 255; } c.putImageData(d, 0, 0); return new THREE.CanvasTexture(t); };
  const tohum = Float32Array.from({ length: 4096 }, () => Math.random()), gur = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, w = y - b, U = u * u * (3 - 2 * u), V = w * w * (3 - 2 * w), h = (m, n) => tohum[((n & 63) << 6) | (m & 63)]; return (h(a, b) * (1 - U) + h(a + 1, b) * U) * (1 - V) + (h(a, b + 1) * (1 - U) + h(a + 1, b + 1) * U) * V; };
  const kopukDoku = doku((r, a, x, y) => { // delikli köpük: ince damarlar, kenarı saçaklı
    const e = gur(x * 3 + 9, y * 3 + 9) - 0.5, X = x + e * 0.3, Y = y - e * 0.25, d = 1 - Math.abs(gur(X * 7 + 20, Y * 7 + 20) * 2 - 1), k = 1 - Math.abs(gur(X * 15 + 5, Y * 15 + 40) * 2 - 1), n = d ** 3 * 0.6 + k ** 4 * 0.5 + gur(x * 34, y * 34 + 7) * 0.12;
    return [Math.max(0, n - 0.12 - Math.max(0, r + e * 0.5 - 0.35) * 1.1) * Math.min(1, Math.max(0, 0.97 - r) * 5) * 1.1, 240];
  });
  const duz = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), o2 = { sinir: 12 };
  const iz = (x, z, b, omur, kopuk, bas = 0) => {
    if (!kopuk) { // halka yüzeyin kendi eğimidir (suBagla, hlk); yer kalmadıysa en sönüğünün yerini alır
      const h = { x, z, b, omur, t: -bas, guc: Math.min(0.75, 0.2 + b * 0.35), a: 0 };
      if (halkalar.length < o2.sinir) halkalar.push(h); else { const e = halkalar.reduce((m, q) => (q.t / q.omur > m.t / m.omur ? q : m)); if (e.t / e.omur > 0.45) Object.assign(e, h); }
      return;
    }
    const m = new THREE.Mesh(duz, new THREE.MeshBasicMaterial({ map: kopukDoku, color: renk, transparent: true, depthWrite: false, opacity: 0 }));
    m.rotation.order = 'ZXY'; m.position.set(x, 0.035, z); m.userData.don = Math.random() * 6.3; m.renderOrder = 1; sahne.add(m); izler.push({ m, t: -bas, omur, boy: b, kopuk });
  };
  return {
    renk, halkaVer(u) { u.hlkN.value = halkalar.length; halkalar.forEach((h, i) => u.hlk.value[i].set(h.x, h.z, h.r ?? 0, h.a)); }, set sinir(n) { o2.sinir = n; if (halkalar.length > n) halkalar.length = n; },
    halka(x, z, b, omur = 2) { // giden şeyin ardında halkalar üst üste yığılmasın
      const en = Math.max(0.35, b * 0.55);
      if (!halkalar.some((h) => h.t < 0.75 && Math.hypot(h.x - x, h.z - z) < en)) iz(x, z, b * 1.15, omur * 1.25, false);
    },
    sicrat(x, z, guc) {
      const k = Math.sqrt(guc), r0 = 0.03 + guc * 0.22, y = dalgaY(x, z, zaman);
      for (let i = Math.min(70, 3 + guc * 95); i > 0; i--) { const a = Math.random() * 6.283, c = Math.cos(a), s = Math.sin(a), d = (0.35 + Math.random() * 0.75) * k * 1.5, r = r0 * (0.7 + Math.random() * 0.5); at(x + c * r, y + 0.01, z + s * r, c * d, (0.9 + Math.random() ** 2 * 3.1) * k * 1.25, s * d, 0.0028 + Math.random() ** 3 * (0.004 + guc * 0.009)); }
      if (guc > 0.24) { bekleyen.push([0.13, x, z, k]); iz(x, z, 0.1 + guc * 1.1, 0.9 + guc * 1.6, true); }
      iz(x, z, 0.25 + guc * 2.6, 1.5 + guc * 1.6, false); if (guc > 0.15) iz(x, z, 0.2 + guc * 1.7, 1.6 + guc, false, 0.35);
    },
    kay(f) { for (const h of halkalar) [h.x, h.z] = f(h.x, h.z); for (let j = 0; j < N * 3; j += 3) if (yer[j + 1] > -5) [yer[j], yer[j + 2]] = f(yer[j], yer[j + 2]); for (const { m } of izler) [m.position.x, m.position.z] = f(m.position.x, m.position.z); },
    guncelle(dt, t) {
      zaman = t;
      if (bekleyen.length) bekleyen = bekleyen.filter((b) => { if ((b[0] -= dt) > 0) return true; const [, x, z, k] = b; for (let i = 0; i < 2 + k * 9; i++) at(x + (Math.random() - 0.5) * 0.03, dalgaY(x, z, t), z + (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.35 * k, (1.6 + Math.random() * 2.6) * k, (Math.random() - 0.5) * 0.35 * k, 0.004 + Math.random() ** 2 * 0.009); return false; });
      o.visible = canli > 0;
      if (canli > 0) {
        canli -= dt;
        for (let j = 0; j < N * 3; j += 3) if (yer[j + 1] > -5) { hiz[j + 1] -= 9.8 * dt; const s = 1 - dt * 0.9; hiz[j] *= s; hiz[j + 2] *= s; yer[j] += hiz[j] * dt; yer[j + 1] += hiz[j + 1] * dt; yer[j + 2] += hiz[j + 2] * dt; if (hiz[j + 1] < 0 && yer[j + 1] < dalgaY(yer[j], yer[j + 2], t) - 0.02) yer[j + 1] = -9; }
        for (const a of ['position', 'hiz', 'boy']) g.attributes[a].needsUpdate = true;
      }
      halkalar = halkalar.filter((h) => { h.t += dt; const p = Math.max(0, h.t / h.omur); h.r = 0.04 + h.b * (1 - (1 - p) ** 1.6); h.a = h.guc * Math.min(1, p * 9) * Math.max(0, 1 - p) ** 1.5; return p < 1; });
      izler = izler.filter((h) => {
        h.t += dt; if (h.t < 0) return true;
        const p = h.t / h.omur, q = h.m.position, [ex, ez] = dalgaEgim(q.x, q.z, t);
        if (p >= 1) { h.m.removeFromParent(); h.m.material.dispose(); return false; }
        h.m.scale.setScalar(h.boy * (0.45 + 0.45 * Math.sqrt(p)));
        q.y = dalgaY(q.x, q.z, t) + 0.03; h.m.rotation.set(ez, h.m.userData.don, -ex); // dalganın eğimine yatar
        h.m.material.color.copy(renk); h.m.material.opacity = 0.26 * Math.min(1, p * 9) * (1 - p) ** 2;
        return true;
      });
    },
  };
}
