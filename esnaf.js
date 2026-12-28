// İskele halkı: herkesin adı, huyu ve kendi işine göre sözü var. Kaptan burada konuşmaz.
// Söz duruma göre seçilir (ilk geliş, boş kasa, hava, para...), söylenen söz o gün geri dönmez; söyleyecek yoksa susar.
const KISILER = {
  sat: { ad: 'Balıkçı Rıfat', renk: '#f2f0e8', harf: 'R' }, magaza: { ad: 'Nermin Abla', renk: '#6f9fd8', harf: 'N' },
  market: { ad: 'Bakkal Hüseyin', renk: '#6fb59f', harf: 'H' },
};

// [koşul, sözler]: ilk uyan satırdan taze bir söz seçilir
const SOZ = {
  sat: {
    gel: [
      [(d) => d.ilk, ['Rıfat ben. Balığı ben alırım, parayı peşin veririm. Göster bakalım.']],
      [(d) => !d.balik, ['Kasa boş. Balık olunca gel, fiyat levhada yazıyor.', 'Eli boş gelene bir şey diyemem. Levhaya bak, neyin para ettiğini gör.', 'Bugün balık az geldi, ne tutsan alırım.']],
      [(d) => d.bayat, ['Bu beklemiş. Solungaca bak, rengi gitmiş. Buna tam fiyat veremem.', 'Buzsuz mu getirdin bunu? Benden buz al, paran cebinde kalsın.']],
      [(d) => d.iri > 3, ['Dur, onu ben kaldırayım. Bunun müşterisi hazır.', 'Bunu lokantacı görmesin, kapışırlar. İstersen mezata çıkar.']],
      [(d) => d.balik >= 10, ['Kasa dolmuş. Dök tezgâha, tek tek tartalım.', 'Maşallah, iyi çalışmışsın. Terazi hazır.']],
      [(d) => d.vakit === 'sabah', ['Sabah balığı bu, daha dik duruyor. Koy teraziye.']],
      [() => true, ['Koy teraziye, bakalım kaç geliyor.', 'Fiyatlar levhada. Pazarlık etme, zaten kurtarmıyor.', 'Çiftlik balığını ayrı koy, onun fiyatı ayrı.', 'Az ama temiz. Alırım.']],
    ],
    satti: [
      [(d) => d.toplam > 2500, ['Para saymaktan elim yoruldu. Hayrını gör.', 'Bu parayla kamışını yenilersin artık.']],
      [(d) => d.toplam < 120, ['Bu kadar ediyor. Yarın daha irisini getirirsin.', 'Az oldu ama siftahtır.']],
      [() => true, ['Say paranı, sonra eksik çıktı deme.', 'Tamamdır. Yarın gene beklerim.', 'Bereket versin.', 'Aldım. Bunlar öğleye kalmaz, gider.']],
    ],
    gecer: [[(d) => d.balik > 0, ['Gel, gel! Balığı güneşte gezdirme!', 'Kasa ağırmış. Buraya getir!']], [() => true, ['Taze bunlar, taze! Sabah denizdeydi!', 'Barbun kaldı, barbun! Son kasa!']]],
  },
  magaza: {
    gel: [
      [(d) => d.ilk, ['Buyur, Nermin ben. Bakmak bedava. Yem de var, kamış da, makine de.']],
      [(d) => d.seviye < 3, ['Başta pahalısına gerek yok. Önce misinanı düzelt, farkını görürsün.', 'Yeni başlayana orta sertlikte kamış öneririm. Hem hisseder hem affeder.']],
      [(d) => d.yem < 1, ['Yemin bitmiş senin. Boş iğneyle çıkılmaz, bir paket al.', 'Yemsiz kalmışsın. Karides her balığa gider, ondan başla.']],
      [(d) => d.vakit === 'gece' || d.vakit === 'batim', ['Akşama kurt götür. Gece barbunla mırmır ona gelir.', 'Karanlıkta sardalya iyi iş görür, kokusu yayılır.']],
      [(d) => d.tl < 300, ['Acele etme, para biriktirince alırsın. Kaçmıyor bunlar.']],
      [(d) => d.tl > 8000, ['Sana arka raftakini göstereyim. Onu herkese çıkarmam.']],
      [() => true, ['Yengeç yeni geldi. Çupra kabuğuna bile bakmaz, kırar yer.', 'Ufak balık yemi çalıyorsa kalamar tak. Serttir, dayanır.', 'Örgü ip hissi verir ama taşta kesilir. Ucuna köstek bağla.', 'Makineyi tatlı suyla yıkıyor musun? Tuz yer onu.', 'Kamışla makineyi birbirine göre seç. Biri zayıfsa öteki işe yaramaz.', 'Balık koparıyorsa suç ipte değil, kalamadadır. Önce onu ayarla.', 'İnce misina daha çok vuruş getirir, daha çok balık da kaçırır.']],
    ],
    aldi: [[(d) => d.fiyat > 4000, ['İyi seçtin. Bunu benim oğlan da kullanıyor.', 'Faturasını sakla, bu makine seni yıllarca götürür.']], [() => true, ['Taktım, oldu. İlk atışta kalamayı bir dene.', 'Hayırlı olsun. Taştan uzak tut.', 'Bozulursa getir, bakarız.']]],
    gecer: [[(d) => d.yem < 4, ['Yemin azalmış. Denizde dükkân yok, haberin olsun.']]],
  },
  market: {
    gel: [
      [(d) => d.ilk, ['Hoş geldin. Hüseyin ben. Denize aç çıkılmaz, al bir şeyler.']],
      [(d) => d.tok < 30, ['Rengin solmuş senin. Önce bir şey ye, sonra denize çık.', 'Açlıktan elin titrer, oltayı tutamazsın.']],
      [(d) => d.vakit === 'gunduz', ['Su almadan çıkma, güneş çarpar.', 'Dolap yeni doldu, hepsi buz gibi.']],
      [(d) => d.vakit === 'gece', ['Gece uzun olur. Yanına yiyecek al.']],
      [() => true, ['Domates bizim bahçeden, ilaç yüzü görmedi.', 'Bakınca para almıyorum, buyur bak.', 'Tekneye mi? Dayanan bir şey vereyim.']],
    ],
    aldi: [[(d) => d.ne, ['Hemen getiriyorum.', 'Hemen vereyim.', 'Buyur, tezgâha koyuyorum.', 'Afiyet olsun, başka?']], [() => true, ['Afiyet olsun.', 'Poşet ister misin? Elinde taşı, daha iyi.', 'Güle güle ye, gene bekleriz.']]],
    cay: [[() => true, ['Buyur, ince belli. Şeker yanında.', 'Demli yaptım, balıkçı böyle içer.', 'Sıcak, dikkat et.']]],
    icecek: [[() => true, ['Buyur, afiyet olsun.', 'Hemen vereyim.']]],
    yemek: [[() => true, ['Sıcak sıcak ye.', 'Doyarsın bununla, afiyet olsun.']]],
  },
};
const AD = 'balik-esnaf';

export function esnafKur({ bilgi, depo = globalThis.localStorage, gunu = () => new Date().toDateString(), rast = Math.random }) {
  let v; try { v = JSON.parse(depo?.getItem(AD)); } catch { /* boş */ }
  if (!v || typeof v !== 'object') v = {}; v.tanis ??= {};
  const sakla = () => { try { depo?.setItem(AD, JSON.stringify(v)); } catch { /* gizli pencere */ } };
  let gecti = {}, ara = 0;
  // ne: gel, aldi, satti, cay, odul, konus, gecer
  function de(kim, ne, ek = {}) {
    const l = SOZ[kim]?.[ne]; if (!l) return null;
    if (v.gun !== gunu()) { v.gun = gunu(); v.dedi = []; }
    const d = { ...bilgi(), ...ek, ilk: !v.tanis[kim] };
    for (const [kosul, sozler] of l) {
      if (!kosul(d)) continue; const t = sozler.filter((s) => !v.dedi.includes(s)); if (!t.length) continue;
      const soz = t[Math.floor(rast() * t.length)]; v.dedi.push(soz); if (ne === 'gel' || ne === 'konus') v.tanis[kim] = 1; sakla();
      return { ...KISILER[kim], kim, soz };
    }
    return null;
  }
  return {
    de, kisi: (k) => KISILER[k] ?? null,
    // tezgâhı olmayanlar: yanlarında durunca konuşulur
    yakin: (x, z) => Object.keys(KISILER).find((k) => Math.hypot(x - KISILER[k].x, z - KISILER[k].z) < 1.9) ?? '',
    // önünden geçerken: herkes seslenmez, seslenen de iskeleye her gelişte bir kez
    gec(dt, x, z, yerler) {
      if ((ara -= dt) > 0) return null; ara = 0.6;
      for (const [k, px, pz, r] of yerler) { if (gecti[k] || Math.hypot(x - px, z - pz) > r) continue; gecti[k] = 1; const s = de(k, 'gecer'); if (s) { ara = 30; return s; } }
      return null;
    },
    yeniGelis() { gecti = {}; ara = 4; },
  };
}
export const GECER = [['sat', 4, 20.6, 5], ['magaza', 14.5, 20.6, 4]];
