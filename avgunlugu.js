// Av günlüğü: her türün en irisinin boyu, saati ve havası (yalnız bu cihazda). Yer, yem ve gün zaten av kaydındadır.
import { kayit } from './kayit.js';
const AD = () => 'balikdostum.gunluk.' + (kayit.id ?? '');
const oku = () => { try { const v = JSON.parse(localStorage.getItem(AD())); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
export function gunlukYaz(t, v) { const l = oku(); l[t] = { ...v, kg: Math.round(v.kg * 1000) / 1000, s: Math.round(v.s * 100) / 100 }; try { localStorage.setItem(AD(), JSON.stringify(l)); } catch { /* yer yok: günlük şart değil */ } }
export const gunlukOku = (t) => { const v = oku()[t]; return v && Number.isFinite(v.kg) && Number.isFinite(v.s) ? { ...v, cm: Number(v.cm) || 0, h: ['açık', 'bulutlu', 'yağmurlu', 'sisli'].includes(v.h) ? v.h : 'açık' } : null; };
