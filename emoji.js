// Emoji seçici: gruplar, son kullanılanlar, Türkçe arama. Birleşik (ZWJ) emojiler yok: eski sürümler onları parçalar.
const GRUP = [
  ['🕘', 'Son kullanılanlar', ''],
  ['😊', 'Yüzler', '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 🤨 🧐 🤓 😎 🤩 🥳 😏 😒 😞 😔 😟 😕 🙁 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🤗 🤔 🤭 🤫 😶 😐 😑 😬 🙄 😯 😮 😲 🥱 😴 🤤 😪 😵 🤐 🥴 🤢 🤧 😷 🤒 🤕 🤠'],
  ['👍', 'El ve kişi', '👍 👎 👌 ✌️ 🤞 🤟 🤙 👈 👉 👆 👇 ☝️ ✋ 🖐️ 👋 👏 🙌 👐 🤲 🤝 🙏 ✍️ 💪 👊 ✊ 👀 🧠 👶 👦 👧 👨 👩 👴 👵 🙋 🙆 🙅 🤷 🤦 🏃 🚶 🧕 👮 👷'],
  ['🐟', 'Deniz ve hava', '🎣 🐟 🐠 🐡 🦈 🐬 🐳 🐋 🐙 🦑 🦐 🦞 🦀 🐚 🐢 🌊 ⚓ ⛵ 🚤 🛥️ 🚢 🛟 🪝 🧭 🗺️ 🏝️ 🏖️ ☀️ 🌤️ ⛅ ☁️ 🌧️ ⛈️ 🌩️ 🌬️ 💨 🌈 🌅 🌙 ⭐ 🌟 ❄️ 💧 🔥 🐦 🦆 🐈 🐕 🌲 🌸 🌹 🌻 🍀'],
  ['☕', 'Yemek', '☕ 🍵 🧃 🥤 🥛 🍞 🥖 🥨 🧀 🥚 🍳 🥗 🍲 🥘 🍝 🍕 🌯 🥙 🍔 🍟 🍚 🍢 🍽️ 🍅 🥒 🌶️ 🧄 🧅 🌽 🥔 🍋 🍎 🍉 🍇 🍓 🍒 🍑 🍊 🍌 🌰 🍯 🍪 🍩 🍰 🎂 🍫 🍦'],
  ['🏆', 'Eğlence', '🏆 🥇 🥈 🥉 🎉 🎊 🎁 🎈 🎯 🎮 🎲 ⚽ 🏀 🏐 🎵 🎶 🎤 🎧 📻 📺 📷 📱 💻 ⏰ ⌛ 🔦 🔋 🧰 🔧 🔨 🪣 🧊 🎒 🛒 💰 💸 🚗 🚌 ✈️ 🏠 🕌 🚑'],
  ['❤️', 'Simgeler', '❤️ 🧡 💛 💚 💙 💜 🤎 🖤 🤍 💔 💕 💯 ✅ ❌ ⚠️ ❗ ❓ ‼️ ➕ 🔴 🟠 🟡 🟢 🔵 ⬆️ ⬇️ ⬅️ ➡️ 🔔 🔕 🔊 🔇 💤 💬 📌 📍 🆘 ✨ 💥 ♻️ 🇹🇷'],
].map(([s, ad, l]) => [s, ad, l.split(' ').filter(Boolean)]);
const ARA = { gülmek: '😀😃😄😁😆😅😂🤣🤭', gül: '🌹😂', kahkaha: '😂🤣', mutlu: '😊😀😃🥳🤩', üzgün: '😞😔😟😢😭🥺🙁', ağlamak: '😢😭', kızgın: '😠😡😤', öfke: '😠😡😤', aşk: '😍🥰😘❤️💕', kalp: '❤️🧡💛💚💙💜🤎🖤🤍💔💕', öpücük: '😘', şaşkın: '😮😲😳😱🤯', korku: '😱😨😰', düşünmek: '🤔🧐', uyku: '😴🥱💤😪', hasta: '🤒🤕🤢🤧😷', soğuk: '🥶❄️🧊', sıcak: '🥵🔥☀️', havalı: '😎', göz: '👀😉',
  tamam: '👍👌✅', beğen: '👍❤️', evet: '👍✅', hayır: '👎❌🙅', selam: '👋🤝', merhaba: '👋😊', alkış: '👏🙌', bravo: '👏🏆🙌', dua: '🤲🙏', teşekkür: '🙏❤️', güç: '💪👊', şans: '🤞🍀', bekle: '✋⏰⌛', gel: '👉🏃', koş: '🏃', bilmiyorum: '🤷',
  balık: '🐟🐠🐡🎣🦈', olta: '🎣🪝', kanca: '🪝', deniz: '🌊⚓🐚⛵', dalga: '🌊', tekne: '⛵🚤🛥️🚢', gemi: '🚢⛵', çapa: '⚓', demir: '⚓', ahtapot: '🐙', kalamar: '🦑', karides: '🦐', yengeç: '🦀', yunus: '🐬', balina: '🐳🐋', güneş: '☀️🌅🌤️', yağmur: '🌧️⛈️💧', rüzgar: '🌬️💨', bulut: '☁️⛅', gece: '🌙⭐', yıldız: '⭐🌟✨', ateş: '🔥', mangal: '🔥🍢', kedi: '🐈', köpek: '🐕', martı: '🐦', çiçek: '🌸🌹🌻',
  çay: '☕🍵', kahve: '☕', yemek: '🍽️🍲🥘🍳', ekmek: '🍞🥖', simit: '🥨', limon: '🍋', karpuz: '🍉', pasta: '🍰🎂', doğum: '🎂🎉🎈', su: '💧🌊', aç: '🤤🍽️', kupa: '🏆', birinci: '🥇🏆', kutlama: '🎉🎊🥳', hediye: '🎁', müzik: '🎵🎶🎧', oyun: '🎮🎲', telefon: '📱', televizyon: '📺', saat: '⏰⌛', para: '💰💸', buz: '🧊', kova: '🪣', araba: '🚗', ev: '🏠', cami: '🕌', namaz: '🕌🤲', yardım: '🆘🛟', dikkat: '⚠️❗', soru: '❓', türkiye: '🇹🇷', bayrak: '🇹🇷', yüz: '💯', ses: '🔊🔇🎤', polis: '👮', yol: '🧭🗺️📍' };
const TEK = /(?:\p{Extended_Pictographic}[\ufe0f\u{1f3fb}-\u{1f3ff}]*(?:\u200d\p{Extended_Pictographic}[\ufe0f\u{1f3fb}-\u{1f3ff}]*)*|[\u{1f1e6}-\u{1f1ff}]{2})/gu;
// yazı yalnız emojiyse kaç tane olduğu, değilse 0
export function emojiSay(y) { const l = y.match(TEK); return l && !y.replace(TEK, '').trim() ? l.length : 0; }

const YER = 'balik-emoji', SON = 24;
let son = []; try { const l = JSON.parse(localStorage.getItem(YER)); if (Array.isArray(l)) son = l.filter((e) => typeof e === 'string' && emojiSay(e) === 1).slice(0, SON); } catch { /* gizli pencere */ }

export function emojiKur({ yaz, sil }) {
  const el = (e, oz = {}, ...c) => { const n = Object.assign(document.createElement(e), oz); n.append(...c); return n; };
  const basma = (e) => e.preventDefault(); // yazı kutusunun odağı ve telefon klavyesi yerinde kalsın
  let grup = son.length ? 0 : 1;
  const ara = el('input', { type: 'text', placeholder: 'Emoji ara', autocomplete: 'off', maxLength: 20, enterKeyHint: 'search', oninput: () => ciz() });
  const dizi = el('div', { className: 'edizi' }), sekmeler = el('div', { className: 'esek' }, ...GRUP.map(([s, ad], i) => { const b = el('button', { type: 'button', textContent: s, title: ad, ariaLabel: ad, onclick: () => { ara.value = ''; grup = i; ciz(); } }); b.onpointerdown = basma; return b; }));
  const silB = el('button', { type: 'button', className: 'esil', textContent: '⌫', title: 'Son harfi sil', ariaLabel: 'Son harfi sil', onclick: sil }); silB.onpointerdown = basma;
  const kok = el('div', { className: 'emoji', hidden: true }, el('div', { className: 'eust' }, ara, silB), dizi, sekmeler);
  function bul(s) { const l = new Set(); for (const [a, d] of Object.entries(ARA)) if (a.startsWith(s)) for (const e of d.match(TEK)) l.add(e); return [...l]; }
  function ciz() {
    const s = ara.value.trim().toLocaleLowerCase('tr'), l = s ? bul(s) : grup ? GRUP[grup][2] : son;
    [...sekmeler.children].forEach((b, i) => { b.classList.toggle('on', !s && i === grup); b.setAttribute('aria-pressed', !s && i === grup); });
    dizi.replaceChildren(...(l.length ? l.map((e) => { const b = el('button', { type: 'button', textContent: e, onclick: () => sec(e) }); b.onpointerdown = basma; return b; }) : [el('p', { textContent: s ? 'Bulunamadı' : 'Kullandıkların burada durur.' })]));
    dizi.scrollTop = 0;
  }
  function sec(e) {
    if (!yaz(e)) return;
    son = [e, ...son.filter((x) => x !== e)].slice(0, SON); try { localStorage.setItem(YER, JSON.stringify(son)); } catch { /* yer yok */ }
  }
  return { kok, get acik() { return !kok.hidden; },
    ac(v) { if (kok.hidden === !v) return; kok.hidden = !v; if (v) { ara.value = ''; if (!grup && !son.length) grup = 1; ciz(); } },
    sekme(y) { ara.value = ''; grup = (grup + y + GRUP.length) % GRUP.length; ciz(); } };
}
export const EMOJI_STIL = `
  #sohbet .emoji{display:flex;flex-direction:column;gap:6px;height:min(270px,42vh);flex:none;padding:8px;border-radius:14px;background:rgba(0,0,0,.22);box-sizing:border-box;min-height:0} #sohbet .emoji[hidden]{display:none}
  #sohbet .eust{display:flex;gap:6px} #sohbet .eust input{flex:1;padding:7px 11px;font-size:14px;font-weight:500;background:rgba(255,255,255,.12);color:#eef6fa} #sohbet .eust input::placeholder{color:#a9c6d3} #sohbet .esil{width:44px;padding:0;font-size:17px;background:rgba(255,255,255,.1)}
  #sohbet .edizi{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));grid-auto-rows:40px;align-content:start;padding:3px} #sohbet .edizi button{padding:0;border-radius:9px;background:none;font:25px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif;touch-action:manipulation} #sohbet .edizi button:hover{background:rgba(255,255,255,.13)} #sohbet .edizi button:active{transform:scale(1.25)} #sohbet .edizi p{grid-column:1/-1;margin:14px;text-align:center;color:#a9c6d3}
  #sohbet .esek{display:flex;gap:2px;border-top:1px solid rgba(150,205,228,.18);padding-top:5px} #sohbet .esek button{flex:1;height:36px;padding:0;background:none;border-radius:9px;font:19px/1 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif;opacity:.6} #sohbet .esek button.on{opacity:1;background:rgba(255,209,102,.24);box-shadow:inset 0 -3px #ffd166}`;
