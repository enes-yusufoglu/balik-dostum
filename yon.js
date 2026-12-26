// Teknenin konumu ve yönü. Oyun tekne koordinatında işler (baş -z); dünya (mera) teknenin altında döner.
// t = { x, z, h }: h = 0 iken baş kuzeye (-z) bakar, h azaldıkça sancağa (sağa) döner.
export const don = (x, z, a) => [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];
export const dunyaya = (t, x, z) => { const [X, Z] = don(x, z, t.h); return [t.x + X, t.z + Z]; };
export const yerele = (t, X, Z) => don(X - t.x, Z - t.z, -t.h);
// tekne (dX, dZ, dh) kadar oynayınca suda duran bir noktanın tekneye göre yeni yeri
export function tasiyici(t, dX, dZ, dh) {
  const [kx, kz] = don(dX, dZ, -(t.h + dh));
  return (x, z) => { const [a, b] = don(x, z, -dh); return [a - kx, b - kz]; };
}
