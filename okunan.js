// Güncelleme notları: hangisi okundu, hangisi okunmadı. Yalnız bu cihazda saklanır.
import { GECMIS } from './gecmis.js';
const ANAHTAR = 'balik-okunan', ILK = 110; // bu sayfa 111 ile geldi: öncesi okunmuş sayılır
const oku = () => { try { const v = JSON.parse(localStorage.getItem(ANAHTAR)); return Array.isArray(v) ? v : []; } catch { return []; } };
let okunan = new Set(oku()); const dinleyen = [];
export const okundu = (no) => no <= ILK || okunan.has(no);
export const okunmayan = () => GECMIS.filter((g) => !okundu(g.no)).length;
export const okunmaDinle = (f) => { dinleyen.push(f); f(); };
export const okunmaYaz = () => { for (const f of dinleyen) f(); };
export function isaretle(...no) {
  okunan = new Set([...oku(), ...no]);
  try { localStorage.setItem(ANAHTAR, JSON.stringify([...okunan].slice(-3000))); } catch { /* yer yok: bu oturumda kalır */ }
  okunmaYaz();
}
export const hepsiOkundu = () => isaretle(...GECMIS.filter((g) => !okundu(g.no)).map((g) => g.no));
export const tarih = (an) => new Date(an).toLocaleString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
