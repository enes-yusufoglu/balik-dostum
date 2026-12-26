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
  carpi: '<path d="M6 6l12 12M18 6L6 18"/>',
};
export const cizim = (ad) => `<svg class="cizim" viewBox="0 0 24 24" aria-hidden="true">${YOL[ad]}</svg>`;
