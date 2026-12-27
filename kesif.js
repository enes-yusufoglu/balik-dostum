// Uzak meralar haritada "?" durur; yanına varınca keşfedilir ve kaptanın defterine yazılır.
const AD = 'balikdostum.kesif';
let bilinen = new Set(); try { bilinen = new Set(JSON.parse(localStorage.getItem(AD)) ?? []); } catch { /* ilk açılış */ }
const no = (mera, n) => mera + ':' + n.ad;
export const gizli = (mera, n) => !!n.uzak && !bilinen.has(no(mera, n));
export const kesifSay = (mera, m) => { const u = m.noktalar.filter((n) => n.uzak); return [u.filter((n) => !gizli(mera, n)).length, u.length]; };
export function kesfet(mera, m, x, z) {
  for (const n of m.noktalar) if (gizli(mera, n) && Math.hypot(x - n.x, z - n.z) < n.r + 14) { bilinen.add(no(mera, n)); try { localStorage.setItem(AD, JSON.stringify([...bilinen])); } catch { /* gizli pencere */ } return n; }
  return null;
}
