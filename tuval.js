// 2B tuvaller normal bellekte durur. Telefonda ekran kartı belleği daralınca ya da uygulama değişince karttaki tuvallerin içi boşalıyor,
// onlardan yapılan kaplamalar (güverte, çatı, küpeşte) simsiyah, radar yarım kalıyordu. Normal bellekteki tuval hiç silinmez; kart geri gelince kaplama yeniden yüklenir.
const asil = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (tur, ek) { return tur === '2d' ? asil.call(this, tur, { ...ek, willReadFrequently: true }) : asil.call(this, tur, ek); };
