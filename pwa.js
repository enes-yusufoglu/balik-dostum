// Uygulama olarak yükleme: servis çalışanı ve lobideki "Uygulamayı yükle" düğmesi.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// kurulu uygulamada tarayıcı istem göndermez; tam ekran pencereyi "kurulu" sayma
const kurulu = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (!kurulu) {
  const stil = document.createElement('style');
  stil.textContent = `
  #yukle{position:fixed;left:50%;transform:translateX(-50%);top:max(8px,env(safe-area-inset-top));z-index:40;background:#38b000;color:#fff;font:700 14px system-ui;padding:9px 16px;border-radius:20px;white-space:nowrap}
  body:not(:has(#oda:not([hidden]))) #yukle{display:none}`;
  document.head.append(stil);
  const d = document.createElement('button'); d.id = 'yukle'; d.textContent = '📲 Uygulamayı yükle'; d.hidden = true;
  document.body.append(d);
  let istem = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); istem = e; d.hidden = false; });
  addEventListener('appinstalled', () => { d.hidden = true; });
  // iPhone'da istem yok: Paylaş menüsünden eklenir
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (ios) d.hidden = false;
  d.onclick = async () => {
    if (istem) { istem.prompt(); await istem.userChoice; istem = null; d.hidden = true; }
    else if (ios) d.textContent = 'Paylaş → Ana Ekrana Ekle';
  };
}
