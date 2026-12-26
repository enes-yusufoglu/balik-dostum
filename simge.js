// Arayüz simgeleri: simge.webp tablosundaki yer (sıra blender/simge.py'deki LISTE ile aynı)
const LISTE = ['igne', 'makara', 'kaldir', 'kepce', 'balik', 'kova', 'dumen', 'capa', 'canta', 'tel', 'kursun', 'samandira', 'kupa', 'pusula', 'kitap', 'kurt', 'mamun', 'karides', 'midye', 'sulunez', 'yengec', 'hamur', 'sardalya', 'kalamar', 'kasik', 'rapala', 'silikon', 'jig', 'tuy', 'disli', 'simit', 'bayrak'];
export const simge = (ad) => { const n = Math.max(0, LISTE.indexOf(ad)); return `<i class="sim" style="--x:${n % 8};--y:${n >> 3}"></i>`; };
// ince çizgili düğme simgeleri
const YOL = {
  mik: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  ses: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  sohbet: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  tam: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  terazi: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
  kalp: '<path d="M12 20S4 14.5 4 9a4.2 4.2 0 0 1 8-1.8A4.2 4.2 0 0 1 20 9c0 5.500-8 11-8 11z" fill="currentColor"/>',
  yasak: '<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>',
  para: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/><path d="M6 9v6M18 9v6"/>',
  kasa: '<path d="M3 10h18l-2 10H5zM7 10c0-3 2-5.500 5-5.500 2.600 0 4.500 1.800 5 4M9 14v3M15 14v3M12 14v3"/>',
  buz: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',
  livar: '<ellipse cx="12" cy="6" rx="7" ry="2.500"/><path d="M5 6l1.500 13c0 1.200 2.500 2 5.500 2s5.500-.8 5.500-2L19 6M6 12c3 2 9 2 12 0M9 8.300l1 12.500M15 8.300l-1 12.500"/>',
  kutu: '<path d="M3 9h18v11H3zM2 5h20v4H2zM9 13h6"/>',
  kova: '<path d="M5 8l2 12h10l2-12M4 8h16M6 8c0-6 12-6 12 0M7 13c3 1.500 7 1.500 10 0"/>',
  gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>',
  capa: '<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10h8M4 13c0 4.500 3.500 7 8 7s8-2.500 8-7M4 13l-1.500 2.500M4 13l2.500 1.500M20 13l1.500 2.500M20 13l-2.500 1.500"/>',
  olta: '<path d="M4 21L16 4c4 0 4 4 3 7v5a2.500 2.500 0 0 1-5 0"/>',
  yukari: '<path d="M12 20V5M6 11l6-6 6 6"/>',
  evet: '<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1.500 2.500 3.500L13 10h5.500c1.500 0 2 1.200 1.700 2.400l-1.600 6C18.300 19.500 17.500 20 16.500 20H7"/>',
  hayir: '<path d="M17 13V4h3v9zM17 13l-4 8c-2 0-3-1.500-2.500-3.500L11 14H5.500c-1.500 0-2-1.200-1.700-2.400l1.600-6C5.700 4.500 6.500 4 7.500 4H17"/>',
  el: '<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14c0 4-2 7-5.500 7-3 0-4.300-1.500-5.500-4l-2-4c-.6-1.300 1-2.300 2-1z"/>',
  balik: '<path d="M3 12c3-5 9-6 13-1l5-4v10l-5-4c-4 5-10 4-13-1z"/><circle cx="7.500" cy="11" r=".8" fill="currentColor"/>',
  canta: '<path d="M3 9h18v11H3zM8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 14h18M12 13v2"/>',
  makara: '<circle cx="12" cy="13" r="6.500"/><circle cx="12" cy="13" r="2"/><path d="M12 11V3M9 3h6M18.500 13H22"/>',
  tel: '<path d="M7 4h10M7 20h10M8 4v16M16 4v16M8 8l8 2M8 12l8 2M8 16l8 2"/>',
  pati: '<g fill="currentColor"><ellipse cx="12" cy="16" rx="4.500" ry="3.800"/><ellipse cx="5.500" cy="11.500" rx="1.700" ry="2.200"/><ellipse cx="9.500" cy="7.500" rx="1.800" ry="2.400"/><ellipse cx="14.500" cy="7.500" rx="1.800" ry="2.400"/><ellipse cx="18.500" cy="11.500" rx="1.700" ry="2.200"/></g>',
  dalga: '<path d="M2 9c3-3 5-3 7 0s4 3 6 0 4-3 7 0M2 16c3-3 5-3 7 0s4 3 6 0 4-3 7 0"/>',
  kisi: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-8 13-8 13 0M16 5a3.300 3.300 0 0 1 0 6.200M18 14.500c2.300.8 3.500 2.700 3.500 5.500"/>',
  dumen: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.800"/><path d="M12 2v8M12 14v8M2 12h8M14 12h8M5 5l5 5M14 14l5 5M19 5l-5 5M10 14l-5 5"/>',
  tekne: '<path d="M2 14h20l-3 6H5zM7 14V8h7v6M14 10h4v4M10 8V4"/>',
  carpi: '<path d="M6 6l12 12M18 6L6 18"/>',
};
export const cizim = (ad) => `<svg class="cizim" viewBox="0 0 24 24" aria-hidden="true">${YOL[ad]}</svg>`;
