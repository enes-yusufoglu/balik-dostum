// Uygulama olarak yükleme: servis çalışanı, giriş ekranındaki düğme ve Ayarlar > Oyun satırı.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // açılıştan sonra eksik dosyalar arkada tamamlanır: sonraki açılış cihazdan olur, internetsiz de açılır
  setTimeout(() => navigator.serviceWorker.ready.then((k) => {
    k.active?.postMessage('doldur');
    for (const u of new Set(performance.getEntriesByType('resource').map((r) => r.name).filter((r) => /jsdelivr|unpkg/.test(r)))) fetch(u).catch(() => {}); // kitaplıklar da depoya girsin
  }), 20000);
}

const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), telefon = ios || /Android/.test(ua);
// WhatsApp, Instagram gibi uygulamaların içindeki tarayıcı yükleyemez
const icinde = /FBAN|FBAV|Instagram|WhatsApp|Line\//.test(ua) || /; wv\)/.test(ua);
const dinleyen = new Set(), haber = () => dinleyen.forEach((f) => f());
let istem = null;

export const yukleme = {
  ios, sonuc: '',
  // kurulu uygulamada tarayıcı istem göndermez; tam ekran pencereyi "kurulu" sayma
  kurulu: matchMedia('(display-mode: standalone)').matches || !!navigator.standalone,
  dinle: (f) => dinleyen.add(f),
  get hazir() { return !!istem; },
  get not() {
    if (ios) return 'iPhone ve iPad: oyunu Safari’de aç. Paylaş (yukarı oklu kare) → Ana Ekrana Ekle → Ekle. Simge ana ekrana gelir, tam ekran açılır.';
    if (istem) return 'Oyun telefonuna ya da bilgisayarına uygulama gibi kurulur, tam ekran açılır.';
    if (icinde) return 'Bu pencere uygulama yükleyemez. Bağlantıyı Chrome’da aç.';
    return telefon ? 'Chrome’da sağ üstteki ⋮ → Ana ekrana ekle → Yükle.' : 'Chrome ya da Edge’de adres çubuğunun sağındaki yükle simgesine bas.';
  },
  async yap() {
    if (istem) { const i = istem; istem = null; i.prompt(); const c = await i.userChoice; yukleme.sonuc = c.outcome === 'accepted' ? 'Yükleniyor…' : ''; }
    else if (ios) { try { await navigator.clipboard.writeText(location.origin + location.pathname); yukleme.sonuc = 'Kopyalandı ✓'; } catch { yukleme.sonuc = 'Adresi elle kopyala'; } }
    else yukleme.sonuc = icinde ? 'Chrome’da aç' : telefon ? '⋮ menüsünden' : 'Adres çubuğundan';
    haber(); setTimeout(() => { yukleme.sonuc = ''; haber(); }, 5000);
  },
};
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); istem = e; haber(); });
addEventListener('appinstalled', () => { istem = null; yukleme.kurulu = true; haber(); });

if (!yukleme.kurulu) {
  const stil = document.createElement('style');
  stil.textContent = `
  #yukle{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:31;background:rgba(12,22,42,.8);border:1px solid rgba(170,196,235,.35);color:#fff;font:700 13.5px system-ui;padding:10px 16px;border-radius:12px;white-space:nowrap}
  @media (max-aspect-ratio:1/1){#yukle{left:auto;right:12px;bottom:auto;top:max(12px,env(safe-area-inset-top))}}
  body:not(:has(#oda:not([hidden]))) #yukle{display:none}`;
  document.head.append(stil);
  const d = document.createElement('button'); d.id = 'yukle'; d.textContent = 'Uygulamayı yükle'; document.body.append(d);
  const yaz = () => { d.hidden = yukleme.kurulu || !(istem || ios); }; yaz(); dinleyen.add(yaz);
  d.onclick = () => { if (istem) yukleme.yap(); else d.textContent = 'Paylaş → Ana Ekrana Ekle'; };
}
