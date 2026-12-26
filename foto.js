// Tutulan balığın fotoğrafı: ekrandaki sahneyi balığın çevresinden keser, altına künyesini yazar.
// Telefonda paylaşma penceresi açılır, bilgisayarda resim İndirilenler'e iner.
export function fotoDuzenle(kaynak, kirp, yazi) {
  const EN = 1080, BOY = 1350, t = document.createElement('canvas'); t.width = EN; t.height = BOY;
  const c = t.getContext('2d'), oran = EN / BOY;
  let { x, y, w, h } = kirp;
  if (w / h > oran) { const yeni = h * oran; x += (w - yeni) / 2; w = yeni; } else { const yeni = w / oran; y += (h - yeni) / 2; h = yeni; }
  c.imageSmoothingQuality = 'high';
  c.drawImage(kaynak, x, y, w, h, 0, 0, EN, BOY);
  const g = c.createLinearGradient(0, BOY - 430, 0, BOY); g.addColorStop(0, 'rgba(4,20,32,0)'); g.addColorStop(0.55, 'rgba(4,20,32,.72)'); g.addColorStop(1, 'rgba(4,20,32,.92)');
  c.fillStyle = g; c.fillRect(0, BOY - 430, EN, 430);
  const yaz = (m, yy, font, renk, xx = 60, hiza = 'left') => { c.font = font; c.fillStyle = renk; c.textAlign = hiza; c.fillText(m, xx, yy, EN - 120); };
  yaz(yazi.ad, BOY - 205, '800 92px system-ui, sans-serif', '#ffffff');
  yaz(yazi.olcu, BOY - 128, '700 58px system-ui, sans-serif', '#ffd166');
  yaz(yazi.alt, BOY - 62, '500 34px system-ui, sans-serif', '#cfe3ee');
  if (yazi.rozet) {
    c.font = '800 38px system-ui, sans-serif'; const gen = c.measureText(yazi.rozet).width + 56;
    c.fillStyle = '#ffd166'; c.beginPath(); c.roundRect(EN - gen - 48, 48, gen, 72, 36); c.fill();
    c.fillStyle = '#10222e'; c.textAlign = 'center'; c.fillText(yazi.rozet, EN - 48 - gen / 2, 97);
  }
  yaz('Balık Dostum', 96, '800 40px system-ui, sans-serif', 'rgba(255,255,255,.92)');
  return t;
}

// döndürdüğü: 'paylasildi' | 'indi' | 'vazgecti'
export async function fotoVer(tuval, ad, paylas) {
  const blob = await new Promise((r) => tuval.toBlob(r, 'image/jpeg', 0.92));
  if (!blob) throw new Error('resim yapılamadı');
  const dosya = new File([blob], ad + '.jpg', { type: 'image/jpeg' });
  if (paylas && navigator.canShare?.({ files: [dosya] })) {
    try { await navigator.share({ files: [dosya] }); return 'paylasildi'; } catch (e) { if (e.name === 'AbortError') return 'vazgecti'; }
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: dosya.name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  return 'indi';
}
