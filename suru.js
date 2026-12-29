// Bir sürüde kaç balık gezer: [en az, en çok]. Oyun da balık sayfası da buradan okur.
export const BICIM = { sarigoz: [4, 10], sivriburun: [2, 6], yabani: [6, 14], tekir: [4, 9], yazili: [2, 4], benekli: [3, 6], trakonya: [1, 2], balon: [1, 3], ahtapotb: [1, 1], loligo: [8, 18], kupes: [20, 30], istavrit: [22, 30], kolyoz: [18, 30], kefal: [10, 22], isparoz: [10, 20], melanur: [14, 26], palamut: [10, 24], lufer: [10, 22], sargoz: [4, 9], karagoz: [4, 10], mirmir: [3, 7], barbun: [5, 12], mercan: [2, 6], levrek: [2, 5], cipura: [3, 8], sinarit: [1, 2], akya: [2, 6], migri: [1, 1], zargana: [10, 20], lidaki: [14, 26], lahoz: [1, 1], iskorpit: [1, 2], lipsoz: [1, 1], hani: [3, 6], eskina: [3, 6], minekop: [3, 7], tranca: [1, 2], kirma: [5, 12], lambuka: [5, 12], avci: [2, 5], iskarmoz: [6, 14], tombik: [18, 28], izmarit: [16, 28], sarpa: [14, 26], kirlangic: [1, 3] };
// kafes dibinde yeme alışmış kalabalık
export const CIFTLIK_SURU = { cipura: [18, 28], levrek: [10, 20], kefal: [14, 26] };
export function suruYazi(id) {
  const [a, u] = BICIM[id] ?? [1, 1], c = CIFTLIK_SURU[id];
  return (u === 1 ? 'Tek gezer' : u <= 3 ? `Tek tük; en çok ${u} balık bir arada` : `Sürüyle, ${a}–${u} balık`) + (c ? ` · çiftlikte ${c[0]}–${c[1]}` : '');
}
