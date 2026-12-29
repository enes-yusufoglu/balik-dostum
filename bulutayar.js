// Balık kaydının buluttaki yeri (Firebase). Boşsa kayıt yalnız cihazda durur.
// anahtar: Firebase'in herkese açık web anahtarıdır, gizli değildir; yetkiyi veri tabanı kuralları (firestore.rules) verir.
export const BULUT = { proje: 'balik-dostum', anahtar: 'AIzaSyD-rzqviFTuhvrmUwX9Xcidkbp3ke1Xdjw' };
// YouTube araması (YouTube Data API v3): yalnız bu siteden çalışan ücretsiz anahtar, günde 100 arama. Boşsa oyunda arama yerine YouTube açılır.
export const YT_ANAHTAR = '';
// Kaptanın yapay zekâ cevapları için ara sunucu (kaptan-sunucu, Vercel). Claude anahtarı yalnız oradadır, burada durmaz. Boşsa özellik hiç görünmez.
export const KAPTAN_SUNUCU = 'https://balik-kaptan.vercel.app/api/kaptan';
