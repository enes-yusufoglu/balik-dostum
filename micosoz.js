// Kerem'in (kaptanın yardımcısı) sözleri. Her sözün kaydı ses/y/<anahtar>.mp3 dosyasındadır; metni değişen söz yeniden kaydedilir (../ses-kayit/yardimci.mjs).
const SOZ = {
  //# yis | Brisk and willing, calling across a small boat while working with his hands. Eager to please the captain.
  msu1: 'Dalga içeri attı, deliklere süpüreyim de basarken kaymayalım.', msu2: 'Su borda dibinde birikmiş, tahliyeye itiyorum.', msu3: 'Bu güverte boşuna eğimli değil, suyu kendi atar. Ben biraz yardım ediyorum.', msu4: 'Ayağını kaldır, suyu şöyle bir süreyim.',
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
  //# ysaka | A cheerful young deckhand trading jokes with his gruff captain. Quick, cheeky but respectful, a smile in the voice.
  mx1b: 'Yok kaptan, onu sen demledin ya.', mx2a: 'Kaptan, motor gene öksürüyor.', mx2c: 'Ballı süt verelim o zaman.', mx3b: 'Yedi tane biliyorum kaptan.', mx3d: 'Rüzgâr atmıştır kaptan.', mx4a: 'Kaptan, gençken de böyle bağırır mıydın?', mx4c: 'Tamam kaptan, martılar da duydu.', mx5b: 'Fotoğrafını çektin mi kaptan?',
  mx6a: 'Kaptan, kahvede benden bahsetmişsin.', mx6c: 'Vallahi mi? Bunu deftere yazacağım.', mx7b: 'Düz kaptan. Eğri olan bizim tekne.', mx8a: 'Kaptan, balıklar uyur mu?', mx8c: 'Ben uyumuyordum, düşünüyordum.', mx9b: 'Üç, kaptan.', mx10a: 'Kaptan, bir gün çayı ben demlesem?', mx10c: 'Beklerim kaptan, acelem yok.',
  mx11b: 'Nazik davranıyorum kaptan, yaşlı tekne.', mx12b: 'Kaptan, gözler kartal gibi maşallah.', mx13a: 'Bitti kaptan, ayna gibi oldu!', mx13c: 'O senin yansıman kaptan.', mx14b: 'Çalmadım kaptan, vallahi!', mx15a: 'Kaptan, yer mi değiştirsek?', mx15c: 'Sabrım var da karnım acıktı.', mx16b: 'Ben ne yaptım ki?',
  mx17a: 'Kaptan, biraz gaz versek?', mx17c: 'Böyle de güzel, manzara seyrediyoruz.', mx18b: 'Yok kaptan, yol temiz!', mx18d: 'O şamandıra kendisi geldi kaptan.', mx19a: 'Kaptan, şu parlak yıldız hangisi?', mx19c: 'Ben de dilek tutmuştum.', mx20b: 'Yok kaptan, gözlerimi dinlendiriyorum.', mx21a: 'Kaptan, ıslandık iyice!', mx21c: 'Şampuan getirseymişim.',
  mx22a: 'Kaptan, kova doluyor!', mx22c: 'Maşallah! Kırk bir kere.', mx23b: 'Öbür ay kaptan. Soracağın var mı?', mx23d: 'Sol!', mx24a: 'Kaptan, kendi tekneme Umut adını vereceğim.', mx24c: 'Umut bekler, halat beklemez. Anladım.',
  //# ykavga | The deckhand shouts back while working hard in trouble: a collision, big waves, heavy chain. Out of breath, urgent, a little hurt, never rude.
  mx31b: 'Kaptan, bir anda çıktı karşımıza!', mx31d: 'Tamam kaptan, haklısın. Hasara bakıyorum.', mx32b: 'Bağırma kaptan, tampon atıyorum!', mx32d: 'Tamam, bağır. Ama biraz da yavaşla!', mx33a: 'Kaptan, çok hızlıydık!', mx33c: 'Almıyor, çok şükür!', mx34b: 'Attım kaptan, attım!', mx35b: 'Kapattım kaptan! Kovaları da bağladım!', mx35d: 'Tutundum kaptan, tutundum!',
  mx36a: 'Kaptan, dalga büyüyor! Dönelim mi?', mx36c: 'Sen gördün, ben görmek istemiyorum!', mx38b: 'Verdim kaptan! Balık iriydi, ne yapayım!', mx38d: 'Tamam, bir dahakine kalınından.', mx39a: 'Misina gitti kaptan.', mx39c: 'Yok kaptan, denizde yetişiyor.', mx40b: 'Zincir ağır kaptan, ben hafifim!', mx41b: 'Elimde kaptan, kaçmıyor!',
  mx45b: 'Estağfurullah kaptan. Bağırmasan alışamam zaten.', mx46a: 'Kaptan, hâlâ kızgın mısın?', mx46c: 'Ben de korktum. Belli etmedim.', mx47b: 'Bağırdın ya kaptan.',
  //# yyeni | Friendly and direct, chatting with a friend on deck; small smile, sometimes proud, sometimes joking about himself.
  mkova3: 'Bu kovayı bin kere çektim, kolum ondan kalın.', msupur3: 'Süpürge bende, dedikodu sizde.', mhalat2: 'Halatı böyle sararsan bir daha dolaşmaz.', mkontrol3: 'Ses gelmiyorsa her şey yolunda demektir.', mcayic2: 'Kaptanın çayı gibisi yok. Duymasın.', mbak4: 'Şu dalgalar kıyıya kaçıncı gidiyor acaba?', mbak5: 'Karşı kıyının ışığı ne güzel vuruyor.', mbak6: 'Burada dururken bütün yorgunluğum gidiyor.',
  mbalik4: 'Harika! Kaptan görmeden bir daha tut!', mbalik5: 'Bak sen, elin alıştı artık.', mkacti3: 'Dert etme, onu yarın ben tutarım.', mkopma2: 'Gitti takım. Dur, sağlamını bağlarsın şimdi.', mselam4: 'Geldim, dinliyorum.', mselam5: 'Hah, tam mola verecektim. Söyle.', mson3: 'İhtiyacın olursa seslen.',
  mnasil3: 'Gayet iyiyim. Kaptan bugün iki kere bağırdı, demek o da iyi.', mnasil4: 'Uykum var ama deniz uyandırıyor insanı.', mkaptan3: 'Beni ilk gün eve gönderdi. Ertesi sabah kapısındaydım, bir şey diyemedi.', mhayal3: 'Teknemi alınca ilk seni bindireceğim. Söz.', msaka3: 'İki balık karşılaşmış. Biri ne haber demiş, öbürü su gibi demiş.', msaka4: 'Kaptan bana ufka bak dedi. Hâlâ bakıyorum, bitmedi.',
  mipucu6: 'Kıyıya yakınsan ince takım kullan, balık kalın ipi görür.', mipucu7: 'Kuşlar dalıyorsa oltanı oraya at, küçük balık yüzeydedir.',
  //# ytemas | A friend bumps into the young deckhand on a narrow deck: quick surprised laugh or little yelp, light and friendly, sometimes a bit hurt. Short.
  thaf1: 'Pardon, geç sen.', thaf2: 'Hop, buradayım!', thaf3: 'Çekiliyorum, geç.', thaf4: 'Ayağıma basma da!',
  tsert1: 'Ah! Yavaş, denize düşecektim!', tsert2: 'Uf! Güverte ıslak, koşma.', tsert3: 'Omzum! Neyse, yerinde.', tsert4: 'Vay! Kaleye şut mu çekiyorsun?',
  ttek1: 'Bugün üçüncü oldu. Bana bir şey mi demek istiyorsun?', ttek2: 'Yine mi? Üstüme fener mi taksam?', ttek3: 'Tamam, ben bu köşede donup bekliyorum.',
  tdalga1: 'Dalga fena, bir yere tutun!', tdalga2: 'Senlik değil, tekne yatıyor. Tutun!',
  tozur1: 'Önemli değil. Sen iyi misin?', tozur2: 'Olur öyle. Kaptan bana her gün çarpıyor.', tozur3: 'Sağ ol. Geçerken seslen yeter.',
  tsaka1: 'Doğru, iki kişi bir kova, tekne doluyor.', tsaka2: 'Kaptana söyle de tekneyi biraz esnetsin!', tsaka3: 'Ben de zayıfım güya.',
  tkizdi1: 'Gülüyorsun ama sahiden acıdı.', tkizdi2: 'Biraz dikkat etsen, başka bir şey istemem.',
  tters1: 'Peki. Ben de burada çalışıyorum ama.', tters2: 'Tamam, çekilirim. Kırıldım ama.', tters3: 'Bir şey demedim. Kovayı alıp gidiyorum.',
  tkir1: 'Az önceki lafın içimde kaldı.', tkir2: 'Dinliyorum. Ama biraz kırgınım.',
  tbaris1: 'Tamam, unuttum bile. Barıştık.', tbaris2: 'İşte bu. Hadi, balık tutalım.',
};
// kaydı daha yapılmamış sözler: yalnız yazısı çıkar, dosya istenmez
export const kayitsiz = new Set('msu1 msu2 msu3 msu4 thaf1 thaf2 thaf3 thaf4 tsert1 tsert2 tsert3 tsert4 ttek1 ttek2 ttek3 tdalga1 tdalga2 tozur1 tozur2 tozur3 tsaka1 tsaka2 tsaka3 tkizdi1 tkizdi2 tters1 tters2 tters3 tkir1 tkir2 tbaris1 tbaris2 mdemir1 mdemir2 mdemir3 mat1 mat2 mtamam1 mtamam2 mdip1 mdip2 mkalk1 mkalk2 mbagla1 mbagla2 mbagla3 mselam1 mselam2 mselam3 mkolay1 mkolay2 mtemiz1 mtemiz2 mdemirvar mdemiryok mdemiris mbagli mcayiste mson1 mson2 mipucu1 mipucu2 mipucu3 mipucu4 mipucu5 mx1b mx2a mx2c mx3b mx3d mx4a mx4c mx5b mx6a mx6c mx7b mx8a mx8c mx9b mx10a mx10c mx11b mx12b mx13a mx13c mx14b mx15a mx15c mx16b mx17a mx17c mx18b mx18d mx19a mx19c mx20b mx21a mx21c mx22a mx22c mx23b mx23d mx24a mx24c mx31b mx31d mx32b mx32d mx33a mx33c mx34b mx35b mx35d mx36a mx36c mx38b mx38d mx39a mx39c mx40b mx41b mx45b mx46a mx46c mx47b mkova3 msupur3 mhalat2 mkontrol3 mcayic2 mbak4 mbak5 mbak6 mbalik4 mbalik5 mkacti3 mkopma2 mselam4 mselam5 mson3 mnasil3 mnasil4 mkaptan3 mhayal3 msaka3 msaka4 mipucu6 mipucu7'.split(' '));
export const metin = (id) => SOZ[id] ?? '';
export const kacTane = (ad) => { let n = 0; while (SOZ[ad + (n + 1)]) n++; return n; };
