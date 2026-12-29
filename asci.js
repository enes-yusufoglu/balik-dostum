// Kaptan aşçı: balığı oyuncu seçer; kaptan mangalın başına gider, közü harlar, balığı koyar, çevirir, vaktinde alıp güverte masasına dizer.
// İşi isteyen kişinin oyunu yürütür (mangalın durumu zaten odaya gider), öbürleri yalnız kaptanı mangalın başında görür.
const SURE = 300, GEL = 25; // en çok bu kadar sürer; kaptan başka işe takılırsa bu kadar beklenir (sn)

export function asciKur({ mangal, kaptan, gonder, bildir, de }) {
  let is = '', no = [], t = 0, uzak = 0, an = 0, dostSon = 0, vurdu = 0;
  const bitir = (m) => { is = ''; no = []; gonder({ ne: 'sefer', t: 'asci', d: 0 }); if (m) bildir(m, 3.5); };
  return {
    // kaptan mangalın başında mı durmalı
    get acik() { return !!is || Date.now() < dostSon; }, get is() { return is; },
    neden() { const k = kaptan(); return !k || k.uyuyor ? 'Kaptan uyuyor, önce uyandır.' : k.mesgul ? 'Kaptan dümende, demir atınca pişirir.' : this.acik || mangal.dolu ? 'Mangalda zaten balık var.' : ''; },
    sec() { const n = this.neden(); if (n) { bildir(n, 3); return false; } mangal.sec((l) => { const m = this.neden(); if (m) return bildir(m, 3); no = l; is = 'git'; t = uzak = an = vurdu = 0; gonder({ ne: 'sefer', t: 'asci', d: 1 }); de('eyv4'); bildir('Kaptan mangala geçiyor. Hazır olunca masaya getirir.', 3.5); }); return true; },
    geldi(y) { dostSon = y.d ? Date.now() + 20000 : 0; },
    guncelle(dt) {
      if (!is) return; t += dt; const k = kaptan(), e = mangal.evre;
      if (t - an > 8) { an = t; gonder({ ne: 'sefer', t: 'asci', d: 1 }); }
      if (t > SURE) return void bitir('Kaptanın mangalı yarıda kaldı.');
      if (!k?.basinda) { uzak += dt; if (uzak > GEL) bitir(is === 'git' ? 'Kaptan başka işe geçti, mangal kaldı.' : 'Kaptan mangalı bıraktı, balığa sen bak.'); return; }
      uzak = 0; vurdu -= dt; if (vurdu > 0) return;
      if (is === 'git') {
        if (mangal.dolu) return void bitir('Mangalda başkasının balığı var.');
        if (e === 'soguk') { vurdu = 1.2; return mangal.usta('yak'); }
        if (mangal.isi < 0.8) return mangal.alev < 1 ? mangal.ufle(0.55, true) : undefined;
        is = 'pis'; vurdu = 1; if (!mangal.usta('koy', no)) bitir('Balıklar kutuda yok, kaptan mangalı bıraktı.'); return;
      }
      if (!mangal.dolu) return void bitir(); // biri elle aldı
      if (mangal.isi < 0.6 && mangal.alev < 0.7) mangal.ufle(0.4, true);
      if (e === 'cevir' || e === 'gec') { vurdu = 1; return mangal.usta('cevir'); }
      if (e === 'oldu') { mangal.usta('al'); bitir(); de('m_yemek2'); }
      if (e === 'yandi') { mangal.usta('al'); bitir('Kaptan balığı yaktı.'); }
    },
  };
}
