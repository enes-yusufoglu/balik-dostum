// 2B tuvaller normal bellekte durur. Telefonda ekran kartı belleği daralınca ya da uygulama değişince karttaki tuvallerin içi boşalıyor,
// onlardan yapılan kaplamalar (güverte, çatı, küpeşte) simsiyah, radar yarım kalıyordu. Normal bellekteki tuval hiç silinmez; kart geri gelince kaplama yeniden yüklenir.
// aynı değer yeniden yazılınca tarayıcı yazı düzenini her karede baştan hesaplıyordu: değişmeyen "gizli" yazılmaz
{ const h = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidden'); if (h?.set && h.configurable) Object.defineProperty(HTMLElement.prototype, 'hidden', { ...h, set(v) { if (h.get.call(this) !== v) h.set.call(this, v); } }); }
const asil = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (tur, ek) { return tur === '2d' ? asil.call(this, tur, { ...ek, willReadFrequently: true }) : asil.call(this, tur, ek); };
