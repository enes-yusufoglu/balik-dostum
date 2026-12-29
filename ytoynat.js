// Televizyondaki YouTube: herkes aynı videonun aynı yerini görür. Oynatıcı YouTube'un kendisidir; reklamını, düğmelerini ona bırakırız.
// ortak() -> { s: şu an kaçıncı saniyede olmalı, durdu }, yaz(s, durdu): kumandayı tutan sardı ya da durdurdu, elde(): kumanda bu oyuncuda mı
const KOK = 'https://www.youtube-nocookie.com';
export function ytOynat({ kutu, ortak, yaz, elde, dusuk }) {
  let f = null, hal = -9, sn = 0, snAn = 0, sure = 0, ad = '', kalite = '', canli = false, geldi = false, dinleAn = 0, uyku = false, emirAn = 0, ilerAn = 0, acAn = 0, ses = -1, sesAn = 0, duzAn = 0, duzSay = 0, aday = 0, sessiz = false, kalkAn = 0, bitti = false, reklamAn = 0, odakAn = 0, den = 0, denAn = 0, hata = 0;
  const an = () => performance.now() / 1000, yolla = (o) => f?.contentWindow?.postMessage(JSON.stringify(o), KOK), de = (func, ...args) => yolla({ event: 'command', func, args }), emir = (s) => { emirAn = an() + s; };
  addEventListener('message', (e) => {
    if (!f || e.source !== f.contentWindow || e.origin !== KOK) return;
    let v; try { v = JSON.parse(e.data); } catch { return; }
    const i = v?.info; if (!geldi) { geldi = true; de('addEventListener', 'onError'); } if (v?.event === 'onError') { hata = +i || 1; return; } if (!i || typeof i !== 'object') return; const t = an();
    if (i.duration > 0) sure = i.duration; if (i.videoData) { ad = String(i.videoData.title ?? '').slice(0, 90); canli = !!i.videoData.isLive; } if (i.playbackQuality) kalite = i.playbackQuality;
    if (typeof i.playerState === 'number' && i.playerState !== hal) {
      const o = hal; hal = i.playerState; if (hal === -1) reklamAn = t; // reklam ve ilk yükleme
      if (hal === 0) bitti = true;
      if (hal === 2 && (o === 1 || o === 3) && t > emirAn && elde()) aday = t; // gerçekten durdurdu mu, yoksa sarıyor mu: az bekleyince belli olur
      if (hal === 1) { den = 0; if (!aday && t > emirAn && elde() && ortak().durdu) yaz(i.currentTime ?? sn, false); aday = 0; }
    }
    if (typeof i.currentTime === 'number') {
      const y = i.currentTime, fark = y - (hal === 1 ? sn + (t - snAn) : sn); if (y !== sn) ilerAn = t;
      if (Math.abs(fark) > 2.5 && snAn && (hal === 2 || t - snAn < 1.5) && t > emirAn && t - reklamAn > 3 && !canli && elde()) { yaz(y, hal === 2); duzAn = t; }
      sn = y; snAn = t;
    }
  });
  // hiç dokunulmamış sayfada (kolla oynarken, güncelleme sonrası) tarayıcı sesli videoyu başlatmaz: sessiz başlar, ilk dokunuşta ya da tuşta sesi gelir
  const dokunuldu = () => navigator.userActivation?.hasBeenActive ?? true;
  const sesGetir = () => { if (sessiz && f && geldi) setTimeout(() => { if (!f || !sessiz || !dokunuldu()) return; sessiz = false; de('unMute'); ses = -1; if (!ortak().durdu && !uyku) de('playVideo'); }, 60); };
  for (const e of ['pointerup', 'keyup']) addEventListener(e, sesGetir, true);
  function kapat() { if (kutu.hidden) return; kutu.hidden = true; kutu.replaceChildren(); f = null; }
  function ac(k) {
    const { s, durdu } = ortak(); f = document.createElement('iframe'); f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'YouTube';
    f.src = `${KOK}/embed/${k}?autoplay=${durdu ? 0 : 1}&playsinline=1${dokunuldu() ? '' : '&mute=1'}&rel=0&enablejsapi=1&fs=0&hl=tr&origin=${encodeURIComponent(location.origin)}${s > 4 ? '&start=' + Math.floor(s) : ''}`;
    kutu.classList.toggle('az', dusuk()); kutu.replaceChildren(f); kutu.hidden = false;
    hal = -9; sn = snAn = sure = 0; ad = kalite = ''; canli = geldi = uyku = bitti = false; sessiz = !dokunuldu(); den = hata = 0; denAn = an(); ses = -1; aday = duzSay = 0; acAn = an(); reklamAn = acAn; duzAn = acAn; emir(3);
  }
  // gor: televizyon bu oyuncunun gözü önünde ya da yanı başında mı. Değilse video durur, inmez.
  function kare(gor, duzey) {
    if (!f) return; const t = an();
    if (document.activeElement !== f) odakAn = t; else if (t - odakAn > 0.6) { f.blur(); window.focus(); } // videoya basınca klavye oynatıcıda kalmasın
    if (!geldi) { if (t - dinleAn > 0.5) { dinleAn = t; yolla({ event: 'listening', id: 1, channel: 'widget' }); } }
    if (!gor) { if (!uyku) { uyku = true; aday = 0; emir(1.5); de('pauseVideo'); } return; }
    if (duzey !== ses || (t - acAn < 15 && t - sesAn > 1)) { de('setVolume', duzey); ses = duzey; sesAn = t; }
    const { s, durdu } = ortak();
    if (uyku) { uyku = false; emir(2.5); duzAn = t; kalkAn = t; if (!durdu) { if (!canli) de('seekTo', s + 0.3, true); de('playVideo'); } return; }
    if (aday && hal === 2 && t - aday > 0.45) { aday = 0; return yaz(sn, true); }
    if (durdu) { if (hal === 1 && t > emirAn) { emir(1.5); de('pauseVideo'); de('seekTo', s, true); } else if (hal === 2 && Math.abs(sn - s) > 1.5 && t - duzAn > 3) { duzAn = t; emir(1.5); de('seekTo', s, true); } return; }
    if (hal === 2 && !aday && t > emirAn && t - kalkAn > 2) { kalkAn = t; emir(1.5); if (++den > 3 && !sessiz) { sessiz = true; de('mute'); } de('playVideo'); } // başkası başlattı ya da tarayıcı kendisi durdurdu
    // kapakta kalan video: önce yeniden başlat denir, olmazsa sessiz başlatılır (reklam sürerken de bu hâl görünür, o yüzden aralıklı)
    if ((hal === -1 || hal === 5) && geldi && !hata && t - acAn > 3 && t - denAn > 4) { denAn = t; if (++den > 2 && !sessiz) { sessiz = true; de('mute'); } de('playVideo'); }
    if (hal !== 1 || canli || !sure || t < emirAn || t - ilerAn > 1) return;
    const fark = s - (sn + (t - snAn)); if (Math.abs(fark) < 1) duzSay = 0;
    if (Math.abs(fark) > (duzSay > 3 ? 15 : 2) && t - duzAn > 6 && s < sure - 2) { duzAn = t; duzSay++; emir(2.5); de('seekTo', s + 0.3, true); }
  }
  const git = (s) => { if (!f || !geldi) return; emir(2.5); duzAn = an(); duzSay = 0; de('seekTo', s, true); }; // kumandadan sarma: beklemeden
  return { ac, kapat, kare, git, get bitti() { return bitti; }, get hata() { return hata; }, get durum() { return { hal, sn: snAn ? sn + (hal === 1 ? an() - snAn : 0) : 0, sure, ad, kalite, uyku, geldi, canli, sessiz }; } };
}
