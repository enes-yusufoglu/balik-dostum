// Kerem'in (kaptanın yardımcısı) sözleri. Her sözün kaydı ses/y/<anahtar>.mp3 dosyasındadır; metni değişen söz yeniden kaydedilir (../ses-kayit/yardimci.mjs).
const SOZ = {
  //# yis | Brisk and willing, calling across a small boat while working with his hands. Eager to please the captain.
  mdemir1: 'Alıyorum demiri kaptan!', mdemir2: 'Tamam kaptan, demir geliyor!', mdemir3: 'Hemen çekiyorum!',
  mat1: 'Demir gidiyor, zincire dikkat!', mat2: 'Bırakıyorum kaptan!', mtamam1: 'Demir yukarıda, yol serbest!', mtamam2: 'Demir tamam kaptan!',
  mdip1: 'Tuttu! Demir dipte.', mdip2: 'Zincir gerildi, yerimizdeyiz.', mkalk1: 'Halatı çözüyorum, herkes binsin!', mkalk2: 'İskeleyi topluyorum, kenardan çekilin!',
  mbagla1: 'Halat hazır kaptan, yanaş!', mbagla2: 'Bağladım! İskeleyi uzatıyorum.', mbagla3: 'Hoş geldik, basamağa dikkat edin.',
  //# yguverte | Cheerful, slightly out of breath, talking to himself and to the people fishing nearby.
  mkova1: 'Bir kova su çekeyim, güverte serinlesin.', mkova2: 'Çekil biraz, su dökeceğim!', msupur1: 'Kaptan pis güverteyi hiç sevmez.', msupur2: 'Pırıl pırıl oldu, basmaya kıyamazsınız.',
  myika1: 'Yem kırıntıları gene her yerde.', myika2: 'Ben temizlerim, sen balığına bak.', mhalat1: 'Halat dağınık durdu mu ayağa dolanır.', mkontrol1: 'Bağlantılar sağlam mı, bir bakayım.', mkontrol2: 'Şu cıvatayı sıkmazsam akşama gıcırdar.',
  mcayic1: 'Beş dakika mola. Çay soğumasın.', mbak1: 'Kuşlar şu tarafta toplanıyor, altında balık vardır.', mbak2: 'Deniz bugün çok güzel be.', mbak3: 'Şurada bir kıpırtı gördüm sanki.',
  //# ybalik | Young fisherman getting genuinely excited, laughing a little, warm.
  mbalik1: 'Oo, helal olsun! Güzel balık!', mbalik2: 'Aferin be, kovayı getireyim mi?', mbalik3: 'Vay, bunu kaptan da görsün!', miri1: 'Abi bu ne ya! Kocaman!', miri2: 'Kaptan, koş bak, dev gibi!',
  mkacti1: 'Olsun, daha irisi gelir.', mkacti2: 'Tüh! Az kalmıştı.', mkopma1: 'Misina dayanmadı. Kalamayı biraz gevşet.', mcarp1: 'Eyvah! Çarptık! Bir bakayım nesi var.', mcarp2: 'Boya gitti kaptan, iskelede onarırız.',
  mtamir1: 'Tamir bitti, tekne yeni gibi!',
  //# ycevap | Friendly and direct, answering a question face to face, small smile in the voice.
  mselam1: 'Buyur, bir şey mi lazım?', mselam2: 'Efendim?', mselam3: 'Söyle, elim işte ama kulağım sende.', mkolay1: 'Sağ ol, eksik olma.', mkolay2: 'Eyvallah, sana da rastgele.',
  mtemiz1: 'Hemen, kovayı kapıp geliyorum.', mtemiz2: 'Olur, iki dakikada bitiririm.', mdemirvar: 'Demir dipte, tekne yerinde duruyor.', mdemiryok: 'Demir yukarıda, kaptan deyince atarım.', mdemiris: 'Zincirle uğraşıyoruz, az bekle.', mbagli: 'Bağlıyız, halatlar sağlam.',
  mcayiste: 'Çayı kaptan demler, bana elletmez. Söyledim, koyuyor.', mson1: 'Hadi rastgele!', mson2: 'Ben işime döneyim.',
  mipucu1: 'Kurşun dibe değince misinayı gergin tut, vuruşu öyle duyarsın.', mipucu2: 'Balık kafa atarken zorlama, bırak alsın. Yorulunca sararsın.', mipucu3: 'Yem küçüldüyse yenile. Boş iğneye balık gelmez.', mipucu4: 'Vurmuyorsa oltayı hafifçe oynat, yem canlansın.', mipucu5: 'Aynı yerde çok bekleme, kaptana söyle, yer değiştirelim.',
  //# yhikaye | Relaxed storytelling to a friend at the rail, honest, a bit shy about himself, sometimes laughing.
  mnasil1: 'İyiyim, çok şükür. Denizde insan kötü olur mu?', mnasil2: 'Kollarım koptu ama keyfim yerinde.', mnereli1: 'Buralıyım. Evimiz limanın hemen arkasında.', mnereli2: 'Babam da balıkçıydı. Ağların arasında büyüdüm ben.',
  mkaptan1: 'Kaptan bağırır çağırır ama kalbi pamuk gibidir. Sakın ona söyleme.', mkaptan2: 'Osman Kaptan denizin dibini avucunun içi gibi bilir. Her gün bir şey öğreniyorum.', mhayal1: 'Bir gün kendi teknem olacak. Adını bile koydum: Umut.', mhayal2: 'Kaptanlık belgesi için çalışıyorum. Geceleri ders, gündüz halat.',
  mkorku1: 'İlk fırtınada direğe sarılmıştım. Kaptan hâlâ anlatır, güler.', mbuyuk1: 'En büyük balığım altı kiloluk bir levrekti. Elim ayağım titredi vallahi.', msaka1: 'Balığa sormuşlar, neden susuyorsun? Ağzım su dolu demiş.', msaka2: 'Kaptana bir gün, denizde tuz var mı dedim. Bana bütün güverteyi yıkattı.',
};
// kaydı daha yapılmamış sözler: yalnız yazısı çıkar, dosya istenmez
export const kayitsiz = new Set('mdemir1 mdemir2 mdemir3 mat1 mat2 mtamam1 mtamam2 mdip1 mdip2 mkalk1 mkalk2 mbagla1 mbagla2 mbagla3 mselam1 mselam2 mselam3 mkolay1 mkolay2 mtemiz1 mtemiz2 mdemirvar mdemiryok mdemiris mbagli mcayiste mson1 mson2 mipucu1 mipucu2 mipucu3 mipucu4 mipucu5'.split(' '));
export const metin = (id) => SOZ[id] ?? '';
export const kacTane = (ad) => { let n = 0; while (SOZ[ad + (n + 1)]) n++; return n; };
