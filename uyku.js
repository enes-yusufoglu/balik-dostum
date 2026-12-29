// Ranzada uyku: uzanınca göz kapanır, enerji oturmaktan kat kat hızlı dolar; dolunca kendiliğinden uyanılır.
// Salonun oyunları gibi yüklenir (salon.js): kalkma tuşu, kamera ve arkadaşa haber oradan gelir. Kimse kimsenin yatağına yatmaz.
import { YATAK } from './tekne.js';

export function kur({ S, bildir, enerji, kat, kalk }) {
  let sure = 0, aktif = false; const ort = document.createElement('div'); ort.id = 'uykuPerde';
  ort.style.cssText = 'position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 45%,#050a14c0 0,#03060cf2 70%)'; ort.hidden = true; document.body.append(ort);
  const e = () => enerji();
  return {
    basla() { aktif = true; sure = 0; ort.hidden = false; }, birak() { aktif = false; sure = 0; ort.hidden = true; ort.style.opacity = 0; },
    rakipVer() {}, esitle() {}, geldi() {}, durum: () => 0, girdi() {},
    adim(dt) { if (!aktif) return; sure += dt; ort.style.opacity = Math.max(0, Math.min(0.94, (sure - 0.6) / 2.2)).toFixed(2); if (sure > 4 && e().v >= e().tavan - 0.5) { S.basari?.(); bildir(e().tavan < 100 ? 'Uyandın ama karnın aç, tam dinlenemedin. Bir şeyler ye.' : 'Uykunu aldın, dinç uyandın.', 4); kalk(); } },
    goz(v, h) { const y = YATAK.y[kat()]; v.set(YATAK.x, y + 0.24, YATAK.bas - 0.12); h.set(YATAK.x - 0.12, y + 0.34, YATAK.ayak); },
    hud: () => ({ puan: ['', ''], sira: -1, alt: `Uyuyorsun · enerji %${Math.round(e().v)}`, dugme: '', guc: e().v / 100 }),
  };
}
