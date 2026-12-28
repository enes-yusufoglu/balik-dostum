// Gemi düdükleri: tekneye göre. Kayıkta tek havalı korna, takada iki sesli, feribotta üç sesli düdük, yük gemisinde göğsü titreten tek uzun ses.
// Kamış gibi titreşen kaynak, boru gövdesinin tınısı, havanın hışırtısı, suyun ve kıyının yankısı; uzaklaştıkça tizi yutulur ve geç duyulur.
const TIP = {
  //       perdeler (Hz)              üfleyişler [başla, sür]   sert: kamış, govde: boru tınısı, hava: hışırtı, kalk: basıncın dolması
  kayik:   { f: [415], u: [[0, 0.35], [0.55, 0.75]], sert: 5, govde: [900, 2100], hava: 0.05, kalk: 0.05, guc: 0.62 },
  yelken:  { f: [466, 470], u: [[0, 0.9]], sert: 6, govde: [1150, 2600], hava: 0.09, kalk: 0.04, guc: 0.5 },
  taka:    { f: [233, 294], u: [[0, 0.55], [0.85, 1.5]], sert: 4, govde: [620, 1500], hava: 0.05, kalk: 0.09, guc: 0.8 },
  feribot: { f: [139, 174.5, 208], u: [[0, 3.2]], sert: 3.2, govde: [420, 1050], hava: 0.045, kalk: 0.2, guc: 1 },
  yuk:     { f: [73.5, 92.5], u: [[0, 4.8]], sert: 3.6, govde: [260, 720], hava: 0.04, kalk: 0.34, guc: 1.25 },
};
export const duduk = (tip, boy = 10) => (tip === 'yelken' ? 'yelken' : tip === 'feribot' ? 'feribot' : boy > 40 ? 'yuk' : boy < 8 ? 'kayik' : 'taka');
// sahil güvenlik sireni: iki ton arasında yükselip alçalır; ayar(m, yan) uzaklığını verir, dur() keser
export function sirenKur(c, cikis) {
  const o = c.createOscillator(), o2 = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), k = c.createGain(), f = c.createBiquadFilter(), p = c.createStereoPanner(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 860; o2.frequency.value = 863; l.type = 'triangle'; l.frequency.value = 0.42; lg.gain.value = 330;
  l.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency); k.gain.value = 0.5; f.type = 'lowpass'; f.frequency.value = 2600; f.Q.value = 0.7; g.gain.value = 0; o.connect(k); o2.connect(k); k.connect(f).connect(p).connect(g).connect(cikis); o.start(); o2.start(); l.start();
  return { ayar(m, yan) { const t = c.currentTime; g.gain.setTargetAtTime(0.1 / (1 + (m / 55) ** 1.35), t, 0.3); f.frequency.setTargetAtTime(Math.max(700, 3000 / (1 + m / 90)), t, 0.4); p.pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, yan)), t, 0.2); }, dur() { const t = c.currentTime; g.gain.setTargetAtTime(0, t, 0.35); for (const x of [o, o2, l]) x.stop(t + 2); o.onended = () => g.disconnect(); } };
}
const yankilar = new WeakMap();
function yankiAl(c) { // açık su: önce boşluk, sonra kıyıdan dönen dağınık ses
  let b = yankilar.get(c); if (b) return b; const n = Math.floor(c.sampleRate * 2.6); b = c.createBuffer(2, n, c.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate, kiyi = t < 0.12 ? 0 : Math.exp(-t * 2.1) + 0.7 * Math.exp(-(((t - 0.62) / 0.09) ** 2)) + 0.35 * Math.exp(-(((t - 1.25) / 0.16) ** 2)); y += ((Math.random() * 2 - 1) - y) * 0.22; d[i] = y * kiyi; } }
  yankilar.set(c, b); return b;
}
export function dudukCal(c, cikis, ad, m = 0, pan = 0, kat = 1) {
  const T = TIP[ad] ?? TIP.taka, t0 = c.currentTime + 0.02 + Math.min(1.3, m / 340), buyuk = ad === 'yuk' || ad === 'feribot', yakin = 1 / (1 + (m / (buyuk ? 190 : 60)) ** 1.25), guc = 0.4 * kat * T.guc * yakin; if (guc < 0.002) return 0;
  const son = Math.max(...T.u.map(([a, b]) => a + b)), top = c.createGain(), hava = c.createBiquadFilter(), p = c.createStereoPanner(), dugum = []; p.pan.value = pan;
  hava.type = 'lowpass'; hava.frequency.value = Math.max(500, 6500 / (1 + m / 70)); hava.Q.value = 0.3; top.gain.value = 0;
  // basınç: dolar, hafif titrer, kesilir
  const zarf = c.createGain(); zarf.gain.setValueAtTime(0, t0); for (const [a, s] of T.u) { zarf.gain.setValueAtTime(0, t0 + a); zarf.gain.linearRampToValueAtTime(0.75, t0 + a + T.kalk); zarf.gain.linearRampToValueAtTime(1, t0 + a + Math.min(s * 0.8, T.kalk * 3)); zarf.gain.setValueAtTime(1, t0 + a + s - 0.02); zarf.gain.setTargetAtTime(0, t0 + a + s, T.kalk * 0.45 + 0.02); }
  const bas = c.createWaveShaper(), e = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; e[i] = Math.tanh(x * T.sert + 0.35) - Math.tanh(0.35); } bas.curve = e; bas.oversample = '2x';
  const kamis = c.createGain(); kamis.gain.value = 0.55 / T.f.length;
  for (const f of T.f) for (const [k, w] of [[1, 1], [1.0035, 0.7], [0.5, buyuk ? 0.35 : 0]]) { if (!w) continue; const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; g.gain.value = w; const F = f * k * (1 + (Math.random() - 0.5) * 0.004);
    o.frequency.setValueAtTime(F * 0.93, t0); for (const [a, s] of T.u) { o.frequency.setValueAtTime(F * 0.93, t0 + a); o.frequency.exponentialRampToValueAtTime(F, t0 + a + T.kalk * 1.6 + 0.03); o.frequency.setValueAtTime(F, t0 + a + s - 0.01); o.frequency.exponentialRampToValueAtTime(F * 0.94, t0 + a + s + T.kalk + 0.05); }
    o.connect(g).connect(kamis); o.start(t0); o.stop(t0 + son + 1.2); dugum.push(o); }
  // hava hışırtısı ve basıncın oynaması
  const n = c.createBufferSource(), nb = c.createBuffer(1, c.sampleRate, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; n.buffer = nb; n.loop = true;
  const nf = c.createBiquadFilter(), ng = c.createGain(); nf.type = 'bandpass'; nf.frequency.value = T.govde[1] * 1.2; nf.Q.value = 0.6; ng.gain.value = T.hava; n.connect(nf).connect(ng).connect(zarf);
  const of = c.createBiquadFilter(), og = c.createGain(); of.type = 'lowpass'; of.frequency.value = 9; og.gain.value = 1.1; n.connect(of).connect(og).connect(kamis.gain); n.start(t0); n.stop(t0 + son + 1.2);
  // boru gövdesi: iki tını tepesi, altta temel
  const alt = c.createBiquadFilter(), ag = c.createGain(); alt.type = 'lowpass'; alt.frequency.value = T.govde[0] * 1.15; alt.Q.value = 0.8; ag.gain.value = 0.75; kamis.connect(bas); bas.connect(alt).connect(ag).connect(zarf);
  for (const [i, f] of T.govde.entries()) { const b = c.createBiquadFilter(), g = c.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 2.2; g.gain.value = i ? 0.34 : 0.7; bas.connect(b).connect(g).connect(zarf); }
  const ys = c.createConvolver(), yg = c.createGain(); ys.buffer = yankiAl(c); yg.gain.value = 0.5 + 0.5 * Math.min(1, m / 150); // uzaktan gelen ses daha çok yankıdır
  zarf.connect(top); zarf.connect(ys).connect(yg).connect(top); top.connect(hava).connect(p).connect(cikis); top.gain.setValueAtTime(guc, c.currentTime);
  dugum[0].onended = () => setTimeout(() => { p.disconnect(); top.disconnect(); ys.disconnect(); }, 2500); return t0 - c.currentTime + son;
}
