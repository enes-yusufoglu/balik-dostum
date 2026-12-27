// İskele halkı: herkesin adı, huyu ve kendi işine göre sözü var. Kaptan burada konuşmaz.
// Söz duruma göre seçilir (ilk geliş, boş kasa, hava, para...), söylenen söz o gün geri dönmez; söyleyecek yoksa susar.
const KISILER = {
  sat: { ad: 'Balıkçı Rıfat', renk: '#f2f0e8', harf: 'R' }, yemci: { ad: 'Yemci Cevdet', renk: '#5fae8b', harf: 'C' }, magaza: { ad: 'Nermin Abla', renk: '#6f9fd8', harf: 'N' }, giyim: { ad: 'Gülay Abla', renk: '#e0897c', harf: 'G' }, kahve: { ad: 'Kahveci Yaşar', renk: '#e8d9a8', harf: 'Y' },
  market: { ad: 'Bakkal Hüseyin', renk: '#6fb59f', harf: 'H' }, agci: { ad: 'Ağcı Recep Dede', renk: '#d98a63', harf: 'R', x: -8.05, z: 19.35 }, dede: { ad: 'Salih Dede', renk: '#d9d2c0', harf: 'S', x: -20.2, z: 22.4 }, tavla: { ad: 'Tavlacılar', renk: '#9db27f', harf: 'T', x: -15, z: 24.1 },
};

// [koşul, sözler]: ilk uyan satırdan taze bir söz seçilir
const SOZ = {
  sat: {
    gel: [
      [(d) => d.ilk, ['Rıfat ben. Balığı ben alırım, parayı peşin veririm. Göster bakalım.']],
      [(d) => !d.balik, ['Kasa boş. Balık olunca gel, fiyat levhada yazıyor.', 'Eli boş gelene bir şey diyemem. Levhaya bak, neyin para ettiğini gör.', 'Bugün balık az geldi, ne tutsan alırım.']],
      [(d) => d.bayat, ['Bu beklemiş. Solungaca bak, rengi gitmiş. Buna tam fiyat veremem.', 'Buzsuz mu getirdin bunu? Yandaki makineden buz al, paran cebinde kalsın.']],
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
  yemci: {
    gel: [
      [(d) => d.ilk, ['Hoş geldin. Cevdet. Ne tutacaksan söyle, yemini ona göre vereyim.']],
      [(d) => d.yem < 1, ['Yemin bitmiş senin. Boş iğneyle çıkılmaz, bir paket al.', 'Yemsiz kalmışsın. Karides her balığa gider, ondan başla.']],
      [(d) => d.tl < 40, ['Paran azsa hamur al. Kefal, kupez onunla da gelir.']],
      [(d) => d.vakit === 'gece' || d.vakit === 'batim', ['Akşama kurt götür. Gece barbunla mırmır ona gelir.', 'Karanlıkta sardalya iyi iş görür, kokusu yayılır.']],
      [(d) => d.ruzgar > 0.55, ['Deniz karışık. Midyeyi iğneye iyi sar, yoksa ilk dalgada düşer.']],
      [() => true, ['Yengeç yeni geldi. Çupra kabuğuna bile bakmaz, kırar yer.', 'Mamunu serinde tut, ölüsüne balık bakmaz.', 'Ufak balık yemi çalıyorsa kalamar tak. Serttir, dayanır.', 'Sülünez var bugün. Çupracılar bitirmeden al.', 'Kutunun kapağını açık bırakma, kurur.']],
    ],
    aldi: [[() => true, ['Gölgede tut.', 'Tamam. Artanı geri getirme, almam.', 'Bol vurgun olsun.', 'Taze taze, bu sabah geldi.']]],
    gecer: [[(d) => d.yem < 4, ['Yemin azalmış. Denizde dükkân yok, haberin olsun.']]],
  },
  magaza: {
    gel: [
      [(d) => d.ilk, ['Buyur, Nermin ben. Bakmak bedava. Kamış da var, makine de, misina da.']],
      [(d) => d.seviye < 3, ['Başta pahalısına gerek yok. Önce misinanı düzelt, farkını görürsün.', 'Yeni başlayana orta sertlikte kamış öneririm. Hem hisseder hem affeder.']],
      [(d) => d.tl < 300, ['Acele etme, para biriktirince alırsın. Kaçmıyor bunlar.']],
      [(d) => d.tl > 8000, ['Sana arka raftakini göstereyim. Onu herkese çıkarmam.']],
      [() => true, ['Örgü ip hissi verir ama taşta kesilir. Ucuna köstek bağla.', 'Makineyi tatlı suyla yıkıyor musun? Tuz yer onu.', 'Kamışla makineyi birbirine göre seç. Biri zayıfsa öteki işe yaramaz.', 'Balık koparıyorsa suç ipte değil, kalamadadır. Önce onu ayarla.', 'İnce misina daha çok vuruş getirir, daha çok balık da kaçırır.']],
    ],
    aldi: [[(d) => d.fiyat > 4000, ['İyi seçtin. Bunu benim oğlan da kullanıyor.', 'Faturasını sakla, bu makine seni yıllarca götürür.']], [() => true, ['Taktım, oldu. İlk atışta kalamayı bir dene.', 'Hayırlı olsun. Taştan uzak tut.', 'Bozulursa getir, bakarız.']]],
  },
  giyim: {
    gel: [
      [(d) => d.ilk, ['Hoş geldin canım! Gülay ben. Dene, yakışmazsa almazsın.']],
      [(d) => d.yagmur > 0.1, ['Bu havada böyle mi çıkıyorsun? Yağmurluklara bir bak.']],
      [(d) => d.vakit === 'gunduz' && d.yagmur < 0.05, ['Güneş yakıyor, şapkasız çıkma. Hasırlar şurada.']],
      [(d) => d.vakit === 'gece', ['Gece deniz üşütür. İçine kalın bir şey al.']],
      [() => true, ['Aynanın karşısına geç, öyle karar ver.', 'Bu renk sana gider bak, demedi deme.', 'Yeni mal geldi, daha kutusundan çıkarmadım hepsini.', 'Kaptan bile benden giyiniyor, bakma öyle durduğuna.']],
    ],
    aldi: [[() => true, ['Ay çok yakıştı! Çıkarma üstünden.', 'Güle güle giy. Sıcak suda yıkama, çeker.', 'Bir de gözlükle dene onu, bambaşka olursun.']]],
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
  },
  kahve: {
    gel: [
      [(d) => d.ilk, ['Hoş geldin, otur şöyle. Yaşar ben. İş arayan önce bana sorar.']],
      [(d) => d.odul, ['Seni bekleyen bir para var. İşi bitirmişsin, haberi geldi.']],
      [(d) => d.yagmur > 0.1, ['Çınarın altına geç, orası ıslanmıyor.']],
      [(d) => d.vakit === 'sabah', ['Erkencisin. Çay yeni demlendi.']],
      [(d) => d.balik >= 8, ['Balık kokusu geldi, dolu dönmüşsün. Tavaya da bir şey ayır.']],
      [() => true, ['Panodaki işlere bak, belki sana göre bir şey vardır.', 'Dün gece burada akya konuştular, sabaha kadar.', 'Tavlaya karışma, dedeler alınıyor.', 'Boş masaya geç, getiriyorum.']],
    ],
    cay: [[() => true, ['Buyur, ince belli. Şeker masada.', 'Demli yaptım, balıkçı böyle içer.', 'Afiyet olsun. Bardağı tekneye götürme.', 'Sıcak, dikkat et.']]],
    icecek: [[() => true, ['Buyur, afiyet olsun.', 'Hemen geliyor, otur sen.', 'Yanına bir de lafımız olsun.']]],
    yemek: [[() => true, ['Sıcak sıcak ye.', 'Ocaktan yeni çıktı, dikkat et.', 'Doyarsın bununla, afiyet olsun.']]],
    odul: [[() => true, ['Al, hakkın. Say istersen.', 'Eline sağlık, memnun kalmışlar.', 'Bitirdin demek. Yenisi panoda.']]],
  },
  agci: { konus: [
    [(d) => d.ilk, ['Recep. Kırk yıldır ağ örerim. Otur demem, yer yok.']],
    [(d) => d.ruzgar > 0.55, ['Bu rüzgârda ağ atılmaz. Oltayla uğraş sen, kuytuya geç.']],
    [(d) => d.balik >= 5, ['Fena değil. Bizim ağa bu kadarı takılmadı bugün.']],
    [() => true, ['Şu delik yunusun işi. Balığı alır, ağı bırakır gider.', 'Düğümü iki kere at. Tek düğüm suda açılır.', 'Dolaşan ipi çekme, gevşet. Kendi çözülür.', 'Gözüm iğneyi görmüyor artık, elim biliyor.']],
  ] },
  dede: { konus: [
    [(d) => d.ilk, ['Sen kimin torunusun? Neyse. Gel, gölge burada.']],
    [(d) => d.vakit === 'sabah', ['Sabah denizi seyretmeye gelirim. Bu saatte kimse konuşmaz, güzel olur.']],
    [() => true, ['Eskiden bu koyda sünger çıkarırlardı. Tüpsüz, taşla inerlerdi.', 'Bacaklar tutsa ben de çıkardım. Benim yerime de at bir olta.', 'Şu burunun arkasında batık var derler. Ben görmedim, dedem görmüş.', 'Köpeğe bakma öyle uyuduğuna, gelen her tekneyi tanır.']],
  ] },
  tavla: { gecer: [[() => true, ['“Zarı tuttun, gördüm!” “Gözün mü görüyor da!”', '“Kapıyı kapatma dedim.” “Kapanmış kapı, geç otur.”', '“Bu el sayılmaz, rüzgâr attı.” “Rüzgâr hep sana mı atıyor?”', '“Şeş beş!” “Üç gündür ilk defa, onu da bağırıyor.”']]] },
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
    yakin: (x, z) => ['agci', 'dede'].find((k) => Math.hypot(x - KISILER[k].x, z - KISILER[k].z) < 1.9) ?? '',
    // önünden geçerken: herkes seslenmez, seslenen de iskeleye her gelişte bir kez
    gec(dt, x, z, yerler) {
      if ((ara -= dt) > 0) return null; ara = 0.6;
      for (const [k, px, pz, r] of yerler) { if (gecti[k] || Math.hypot(x - px, z - pz) > r) continue; gecti[k] = 1; const s = de(k, 'gecer'); if (s) { ara = 30; return s; } }
      return null;
    },
    yeniGelis() { gecti = {}; ara = 4; },
  };
}
export const GECER = [['sat', 4, 20.6, 5], ['yemci', 13, 20.6, 4], ['tavla', KISILER.tavla.x, KISILER.tavla.z, 3.4]];
