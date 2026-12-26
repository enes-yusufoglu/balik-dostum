// Deniz: dünyada duran dalga alanı, teknenin bu dalgadaki salınımı ve arkasında bıraktığı dümen suyu.
// Oyun tekne koordinatında işler; dalga ise dünyaya bağlıdır, tekne dönünce deniz dönmez.
import * as THREE from 'three';
import { BAS, KIC, genislikS } from './tekne.js';
import { don } from './yon.js';

const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const yumusak = (a, b, v) => { const x = sinirla((v - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const ruzgar = { g: 0.3 }; // 0 sakin .. 1 sert; oyun.js her karede ayarlar
export const deniz = { g: 0.3 }; // denizin kabarması: rüzgârı dakikalar içinde izler
const yer = { x: 0, z: 0, h: 0 };
export const yerAl = (t) => { yer.x = t.x; yer.z = t.z; yer.h = t.h; };

// [dalga boyu m, yön (derece), sakin denizde genlik, sert denizde eklenen genlik, faz]. Yürüme hızı derin su bağıntısından.
const DALGA = [[23, 12, 0.03, 0.09, 0], [13.5, -16, 0.014, 0.07, 1.7], [7.6, 34, 0.008, 0.052, 4.1], [4.7, -41, 0.006, 0.026, 2.6]].map(([boy, a, g0, g1, faz]) => {
  const k = Math.PI * 2 / boy, r = a * Math.PI / 180;
  return { boy, kx: Math.sin(r) * k, kz: Math.cos(r) * k, w: Math.sqrt(9.81 * k), g0, g1, faz };
});
const genlik = (d) => d.g0 + d.g1 * deniz.g;
// kaydırılmamış dalga yüksekliği (tekne koordinatındaki nokta)
function ham(x, z, t, uzak) {
  const [X, Z] = don(x, z, yer.h); let y = 0;
  for (const d of DALGA) y += Math.sin(d.kx * (X + yer.x) + d.kz * (Z + yer.z) - d.w * t + d.faz) * genlik(d) * (uzak == null ? 1 : 1 - yumusak(d.boy * 2.5, d.boy * 7, uzak));
  return y;
}
// bordaya yakın su tekneyle birlikte kalkar; açıldıkça dalga gerçek boyuna çıkar
const kat = (x, z) => {
  const d = Math.hypot(Math.max(0, Math.abs(x) - 2.1), Math.max(0, z - KIC, BAS - z));
  return 0.3 + 0.7 * yumusak(0.2, 5, d) + yumusak(8, 40, d);
};
export const dalgaY = (x, z, t) => ham(x, z, t, Math.hypot(x, z)) * kat(x, z);
export const dalgaEgim = (x, z, t) => { const e = 0.4, y = dalgaY(x, z, t); return [(dalgaY(x + e, z, t) - y) / e, (dalgaY(x, z + e, t) - y) / e]; };

let simdi = 0;
export const suY = (x, z) => dalgaY(x, z, simdi); // şu anki su yüzü

// ---------- teknenin salınımı: baş, kıç ve bordalardaki sudan; ağır gövde gecikerek uyar ----------
export const salinim = { y: 0, rx: 0, rz: 0 }; // yükselme, baş-kıç (artı: baş yukarı), yalpa (artı: sancak yukarı)
const hizlar = { y: 0, rx: 0, rz: 0 }, yay = (ad, hedef, w, s, dt) => { hizlar[ad] += ((hedef - salinim[ad]) * w * w - hizlar[ad] * 2 * s * w) * dt; salinim[ad] += hizlar[ad] * dt; };
let onceHiz = 0, ivme = 0;
export function sallan(dt, t, hiz, donus, oran) {
  dt = Math.min(dt, 0.05); simdi = t;
  deniz.g += (ruzgar.g - deniz.g) * (1 - Math.exp(-dt / (ruzgar.g > deniz.g ? 70 : 110)));
  const bas = ham(0, -6.5, t), kic = ham(0, 5, t), sag = ham(1.7, 0, t), sol = ham(-1.7, 0, t), v = Math.abs(hiz);
  ivme += ((hiz - onceHiz) / Math.max(dt, 1e-3) - ivme) * Math.min(1, dt * 2); onceHiz = hiz;
  yay('y', (bas + kic + sag + sol) / 4 * 0.42 * oran + yumusak(1, 6, v) * 0.05, 3, 0.6, dt);
  yay('rx', sinirla((bas - kic) / 11.5 * 0.55 * (1 + v * 0.12) * oran + yumusak(1.5, 6, v) * 0.016 + sinirla(ivme * 0.006, -0.012, 0.014), -0.03, 0.034), 2.4, 0.45, dt);
  yay('rz', sinirla((sag - sol) / 3.4 * 0.55 * oran, -0.05, 0.05) + sinirla(-donus * v * 0.028, -0.05, 0.05), 2.1, 0.4, dt); // dönüşte dışa yatar
  return salinim;
}
// teknenin üstündeki bir noktanın salınımla oynaması
export const guverteY = (x, z) => salinim.y + x * salinim.rz - z * salinim.rx;

// ---------- su yüzeyi: çevresi sık, uzağı seyrek ağ ----------
export function suAgi() {
  const N = 112, r = [0]; let a = 0;
  while (a < 2500) { a += Math.max(0.7, a * 0.075); r.push(Math.min(a, 2500)); }
  const p = [0, 0, 0], idx = [];
  for (let i = 1; i < r.length; i++) for (let j = 0; j < N; j++) { const q = j / N * Math.PI * 2; p.push(Math.cos(q) * r[i], Math.sin(q) * r[i], 0); }
  const no = (i, j) => 1 + (i - 1) * N + j % N;
  for (let j = 0; j < N; j++) idx.push(0, no(1, j), no(1, j + 1));
  for (let i = 1; i < r.length - 1; i++) for (let j = 0; j < N; j++) idx.push(no(i, j), no(i + 1, j), no(i + 1, j + 1), no(i, j), no(i + 1, j + 1), no(i, j + 1));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); return g;
}

const ORTA = new THREE.Color().setRGB(0.5, 0.5, 0);
const f = (n) => (n < 0 ? `(${n.toFixed(5)})` : n.toFixed(5)), IZ = { x0: -48, z0: -28, boy: 96 };
const ORTAK = `
uniform vec3 tkn; uniform float dz, kabar, tekHiz;
vec2 dny(vec2 p){ float c=cos(tkn.z), s=sin(tkn.z); return vec2(p.x*c+p.y*s, -p.x*s+p.y*c)+tkn.xy; }
vec2 yrl(vec2 v){ float c=cos(tkn.z), s=sin(tkn.z); return vec2(v.x*c-v.y*s, v.x*s+v.y*c); }
`;
// Water gölgelendiricisine dünya dalgası, köpük, akıntı izi ve dümen suyu ekler
export function suBagla(mat, izDoku) {
  Object.assign(mat.uniforms, { tkn: { value: new THREE.Vector3() }, dz: { value: 0 }, kabar: { value: 0.3 }, tekHiz: { value: 0 }, iz: { value: izDoku }, izGuc: { value: 0 }, kopukIsi: { value: 1 }, akT: { value: 0 }, akG: { value: 0 }, ayr: { value: 1 }, ruz: { value: 0.3 } });
  const dalgalar = DALGA.map((d) => `{ float a=(${f(d.g0)}+${f(d.g1)}*kabar)*(1.-smoothstep(${f(d.boy * 2.5)},${f(d.boy * 7)},r)); float q=${f(d.kx)}*W.x+${f(d.kz)}*W.y-${f(d.w)}*dz+${f(d.faz)}; h+=a*sin(q); e+=a*cos(q)*vec2(${f(d.kx)},${f(d.kz)}); }`).join('\n');
  const v0 = mat.vertexShader, f0 = mat.fragmentShader;
  mat.vertexShader = v0
    .replace('void main() {', `${ORTAK} varying vec3 dlg;\nvoid main() {
      vec3 yp = position; vec2 lp = vec2(position.x, -position.y); float r = length(lp); vec2 W = dny(lp); float h = 0.; vec2 e = vec2(0.);
      ${dalgalar}
      float du = length(vec2(max(0., abs(lp.x)-2.1), max(0., max(lp.y-${f(KIC)}, ${f(BAS)}-lp.y))));
      float kt = .3+.7*smoothstep(.2,5.,du)+smoothstep(8.,40.,du);
      h *= kt; e = yrl(e)*kt;
      // başta yarılan su: hızla kabarır, kıça doğru açılıp söner
      float bv = clamp(tekHiz/6.,0.,1.); bv *= bv; float db = lp.y-(${f(BAS)}+.9);
      h += bv*.26*exp(-pow((abs(lp.x)-.5-max(0.,db)*.42)*1.3,2.))*smoothstep(-1.4,.6,db)*exp(-max(0.,db)*.16);
      yp.z += h; dlg = vec3(e, h);`)
    .replace('worldPosition = mirrorCoord.xyzw;', 'worldPosition = modelMatrix * vec4( yp, 1.0 );')
    .replace('vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );', 'vec4 mvPosition = modelViewMatrix * vec4( yp, 1.0 );');
  mat.fragmentShader = f0
    .replace('void main() {', `${ORTAK} varying vec3 dlg; uniform sampler2D iz; uniform float izGuc, akT, akG, ayr, ruz, kopukIsi;
      float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float gn(vec2 p){ vec2 i=floor(p),k=fract(p); k=k*k*(3.-2.*k); return mix(mix(hs(i),hs(i+vec2(1,0)),k.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),k.x),k.y); }
      // su kesimindeki gövde yarı genişliği (baş sivri)
      float gvd(float z){ float s=clamp((z-${f(BAS + 0.5)})/${f(KIC - BAS - 0.45)},0.,1.); float w=s<.35?2.3*pow(max(0.,sin(s/.35*1.5708)),.8)+.02:2.32-(s-.35)*.35; return w*pow(.4595,1./(1.7+min(1.,s/.4)*2.3)); }
      void main() {
      vec2 lp = worldPosition.xz; float r = length(lp), gw = gvd(lp.y); bool boyda = lp.y>${f(BAS + 0.5)} && lp.y<${f(KIC - 0.05)};
      if (boyda && abs(lp.x) < gw-.12) discard; // teknenin içinde su olmaz
      vec2 W = dny(lp);`)
    .replace('getNoise( worldPosition.xz * size )', 'getNoise( W * size )')
    .replace(/vec3 surfaceNormal = normalize\([^;]*;/, `float esinti = .62+.76*gn(W*.028+vec2(dz*.02,-dz*.035));
      float serit = gn(vec2(W.x*.03-akT*.03, W.y*.42+gn(W*.05)*2.)); float kaygan = smoothstep(.52,.8,serit)*akG;
      float pur = (.85+ruz*1.0)*mix(1.,esinti,.7)*(1.-.6*kaygan);
      vec2 nx = yrl(noise.xy)*pur - dlg.xy*1.25;
      vec4 izr = izGuc>.01 ? texture2D(iz, (lp-vec2(${f(IZ.x0)},${f(IZ.z0)}))/${f(IZ.boy)}) : vec4(.5,.5,0.,0.); vec2 izk=abs((lp-vec2(${f(IZ.x0 + IZ.boy / 2)},${f(IZ.z0 + IZ.boy / 2)}))/${f(IZ.boy / 2)});
      float izs = izGuc*(1.-smoothstep(.85,1.,max(izk.x,izk.y)));
      nx = mix(nx + (izr.rg-.5)*2.2*izs, nx*.55, izr.b*izs*.5);
      vec3 surfaceNormal = normalize(vec3(nx.x, noise.z, nx.y));`)
    .replace('vec3 outgoingLight = albedo;', `// köpük: bordada, dümen suyunda ve kırılan dalga tepelerinde
      float kp = 0.;
      if (r < 260.) {
        float k = gn(W*2.6+vec2(dz*.12,0.))*.6+(ayr>.5 ? gn(W*7.3-vec2(0.,dz*.2)) : .5)*.4;
        float gen = clamp(kabar*1.15-.28,0.,1.), tepe = gn(W*vec2(.13,.2)+vec2(dz*.05,-dz*.16));
        kp = smoothstep(.62,.8, tepe*.55+dlg.z*.9+k*.35-(1.-gen)*.34)*smoothstep(.4,.62,k)*gen*(1.-smoothstep(120.,260.,r))*.85;
        float dant = ayr>.5 ? abs(gn(W*6.1+vec2(gn(W*2.3)*3.,dz*.15))*2.-1.)*.6+abs(gn(W*13.)*2.-1.)*.4 : .35, ik = gn(W*1.1+3.)*.45+gn(W*4.3)*.55; // köpük deliklidir, eskidikçe parçalanır
        kp = max(kp, smoothstep(.3,.8, izr.b*(.1+ik*1.7))*izs*(.35+.5*izr.b)*mix(1.-smoothstep(.16,.5,dant)*.85, .8, smoothstep(12.,45.,r)));
        float bd = boyda ? abs(lp.x)-gw : length(vec2(max(0.,abs(lp.x)-gw), max(lp.y-${f(KIC - 0.05)}, ${f(BAS + 0.5)}-lp.y)));
        float hz = clamp(tekHiz/5.,0.,1.);
        if (bd < 1.6) { float en=.28+kabar*.22+hz*.75; kp = max(kp, smoothstep(.45,.8,k+(.3-bd/en)*.5+hz*.15)*(1.-smoothstep(en*.3,en,bd))*(.4+kabar*.35+hz*.4)); }
        kp = max(kp, akG*.22*smoothstep(.49,.52,serit)*(1.-smoothstep(.52,.56,serit))*smoothstep(.5,.75,k)*(1.-smoothstep(20.,70.,r)));
      }
      albedo += vec3(.0,.05,.05)*kopukIsi*clamp(dlg.z*2.2,0.,1.)*(1.-smoothstep(40.,160.,r)); // ışık dalga tepesinden süzülür
      // dalganın güneşe bakan yüzü aydınlık, arkası koyu: kabartı uzaktan da okunur
      albedo *= 1.+clamp(dot(-dlg.xy*1.3+(izr.rg-.5)*2.6*izs, normalize(sunDirection.xz)),-.45,.7)*(1.-smoothstep(120.,500.,r));
      vec3 outgoingLight = mix(albedo, vec3(.8,.86,.88)*kopukIsi, clamp(kp,0.,1.));`);
  for (const [ad, s] of [['getNoise( W', mat.fragmentShader], ['float esinti', mat.fragmentShader], ['float kp', mat.fragmentShader], ['vec4( yp, 1.0 );\n', mat.vertexShader]]) if (!s.includes(ad)) console.warn('deniz: gölgelendirici eşleşmedi', ad);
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
      const i = (sira = (sira + 1) % N) * 3, yan = Math.random() < 0.5 ? -1 : 1, z = BAS + 0.9 + Math.random() * 2.6, x = yan * (genislikS((z - BAS) / 16) * 0.8 + 0.05);
      p.set([x, 0.12, z], i); v.set([yan * (0.7 + Math.random() * 1.3) * (0.5 + guc * 0.6), 0.7 + Math.random() * 1.5 * (0.6 + guc * 0.5), hiz * 0.55 + Math.random()], i);
    }
    for (let i = 0; i < N * 3; i += 3) if (p[i + 1] > -1) { v[i + 1] -= 9.8 * dt; p[i] += v[i] * dt; p[i + 1] += v[i + 1] * dt; p[i + 2] += v[i + 2] * dt; if (p[i + 1] < 0) p[i + 1] = -9; }
    g.attributes.position.needsUpdate = true;
  };
}
