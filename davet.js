// "Seni oyuna bekliyor": teknedeki biri çağırınca oyunu açık olup teknede olmayanlara haber gider. Pencere arkadaysa cihazın bildirimi çıkar.
// Çağrı odanın sunucusunda bir süre durur: oyunu sonradan açan da görür. Oyunu hiç açmamış olana mesajla bağlantı gönderilir.
const OMUR = 2 * 3600000, ARA = 120000, KISI_ARA = 300000, adres = () => location.origin + location.pathname;
const SAAT = (t) => new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
export const bildirimIzni = () => ('Notification' in window ? Notification.permission : 'yok');

// acik(): kişi davet almak istiyor mu. teknede(): binmiş mi. yolla(v): odanın kalıcı kaydına yazar
export function davetKur({ kimlik, acik, teknede, benim, mera, kisi, yolla, bildir, degisti }) {
  let son = null, sonGonderim = 0; const gorulen = new Set(), sonHaber = new Map();
  const metin = (s, n) => (typeof s === 'string' ? s.replace(/[<>&"\p{Cc}]/gu, '').trim().slice(0, n) : '');
  const taze = (d) => d && Date.now() - d.z < OMUR && d.z < Date.now() + 600000;
  const yazi = (d) => `${d.ad} seni oyuna bekliyor${d.m ? ` · ${d.m}` : ''}`;
  async function pencereye(d) {
    if (bildirimIzni() !== 'granted') return;
    const s = { body: `${d.m ? d.m + '. ' : ''}${d.n > 1 ? `Teknede ${d.n} kişi var. ` : ''}Binmek için dokun.`, icon: 'ikon-192.png', badge: 'ikon-192.png', tag: 'davet', renotify: true, lang: 'tr' };
    try { const k = await Promise.race([navigator.serviceWorker?.ready, new Promise((r) => setTimeout(r, 1500))]); if (k) await k.showNotification(`${d.ad} seni oyuna bekliyor`, s); else { const b = new Notification(`${d.ad} seni oyuna bekliyor`, s); b.onclick = () => { focus(); b.close(); }; } } catch { /* bildirim verilemedi: oyun içi yazı yeter */ }
  }
  return {
    // odadan gelen çağrı; iki sunucudan da gelir, bir kez sayılır
    geldi(v) {
      if (!v || v.id === kimlik || !Number.isFinite(v.z)) return;
      const d = { id: String(v.id), z: v.z, ad: metin(v.ad, 16) || 'Arkadaşın', m: metin(v.m, 30), n: Math.max(1, Math.min(10, Math.round(v.n) || 1)) }, no = d.id + d.z;
      if (gorulen.has(no) || !taze(d)) return; gorulen.add(no);
      if (!acik()) return;
      if (!son || d.z > son.z) son = d;
      if (teknede()) return;
      degisti?.();
      if (Date.now() - (sonHaber.get(d.id) ?? 0) < KISI_ARA) return; sonHaber.set(d.id, Date.now());
      if (document.hidden) pencereye(d); else bildir(yazi(d) + '.', 5);
    },
    // giriş ekranındaki satır
    satir: () => (!teknede() && acik() && taze(son) ? `${yazi(son)} · ${SAAT(son.z)}` : ''),
    cagir() {
      if (!teknede()) return 'Önce tekneye bin.';
      const kalan = Math.ceil((ARA - (Date.now() - sonGonderim)) / 1000); if (sonGonderim && kalan > 0) return `Az önce çağırdın, ${kalan} sn sonra yeniden çağırabilirsin.`;
      sonGonderim = Date.now(); yolla({ v: 1, id: kimlik, ad: benim(), z: sonGonderim, m: mera(), n: kisi() });
      return 'Çağrı gitti. Oyunu açık olanlar hemen, sonradan açanlar 2 saat boyunca görür.';
    },
    // WhatsApp ve benzeri: telefonun paylaş penceresi, yoksa metin kopyalanır
    async paylas() {
      const text = `${benim()} seni Balık Dostum’da oyuna bekliyor${mera() ? ` (${mera()})` : ''}. Gel, tekneye bin:`;
      if (navigator.share) try { await navigator.share({ title: 'Balık Dostum', text, url: adres() }); return ''; } catch (e) { if (e.name === 'AbortError') return ''; }
      try { await navigator.clipboard.writeText(`${text} ${adres()}`); return 'Davet yazısı kopyalandı, mesaja yapıştır.'; } catch { return adres(); }
    },
    async izinAl() { try { return await Notification.requestPermission(); } catch { return bildirimIzni(); } },
    get son() { return son; },
  };
}
