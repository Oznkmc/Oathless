// Takvim ve dört mevsim (45'er gün), mevsim renkleri
// =====================================================================
//  TAKVİM & MEVSİMLER — dünya sonsuz; günler sayılır, her mevsim 45 gün sürer.
//  1. gün yazın başlar: Yaz → Sonbahar → Kış → İlkbahar → Yaz ...
// =====================================================================
const SEASON_LEN = 45;
const SEASONS = ['Yaz', 'Sonbahar', 'Kış', 'İlkbahar'];
const dayN = () => (flags && flags.dayN) || 1;
const seasonOf = d => Math.floor((d - 1) / SEASON_LEN) % 4;
const seasonDay = d => (d - 1) % SEASON_LEN + 1;
const curSea = () => state === 'title' ? Math.floor(time / 7) % 4 : seasonOf(dayN());
// renk paletleri: yaz bu dünyanın kendi moru; diğer mevsimler aynı pikselleri yeniden boyar.
// (çiçekler ve mantarlar her mevsim yerinde kalır)
const G_BASE = ['#3e1c66', '#4a2477', '#341656', '#6a3aa0', '#8e5bd0', '#5a2e8c', '#7d5ca8', '#5d3f84', '#6c4b95'];
const G_SEA = [null,
  ['#4b2240', '#5c2b48', '#3b1834', '#9a4a3c', '#d0803e', '#7a3a40', '#9a7088', '#704a68', '#865e78'],   // sonbahar: şarap, pas, kehribar
  ['#c6c0e4', '#e2def6', '#aea6d2', '#9890c4', '#ffffff', '#857db4', '#ded8f2', '#bdb5dc', '#ccc5e6'],   // kış: lavanta karı
  ['#36307a', '#433c8c', '#2c2768', '#4f9a86', '#8fd4a0', '#3f7a72', '#8a78c0', '#6a5aa0', '#7a68b0']];  // ilkbahar: leylak ve nane
const T_BASE = ['#2e1557', '#4a2380', '#6b34a8', '#1f0d3d', '#ff7ac0'];
const T_SEA = [null, ['#5a2030', '#9a3a2a', '#e0783a', '#3a1424', '#ffcf6b'], ['#2c2c58', '#4a4a80', '#eef0ff', '#1e1e44', '#ffffff'],
  ['#2a2a66', '#4a4a9a', '#ff9ad6', '#1e1e4a', '#ffffff']];
const W_BASE = ['#1d1250', '#3a2a85', '#8d7ce0', '#5a3fa0'];
const W_SEA = [W_BASE, ['#20153f', '#40306e', '#a08ac8', '#5e4690'], ['#6a74b8', '#8c96d4', '#e6eaff', '#b8c0ee'],
  ['#1c2a66', '#3a58a8', '#a8dcef', '#4a6ac0']];
const R_SEA = [['#3f2552', '#5b3a6e', '#4c2f60', '#7a5a90', '#8f74a8'], ['#472840', '#6a4058', '#58334c', '#8a6078', '#a07c90'],
  ['#8a82ac', '#a49cc6', '#968eba', '#bfb8dc', '#d4ceec'], ['#3c2f5c', '#58487a', '#48396c', '#786aa0', '#9686bc']];
const zipMap = (a, b) => { const m = {}; if (b) a.forEach((c, i) => { m[c] = b[i]; }); return m; };
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function recolor(src, map) {
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data, M = new Map();
  for (const k in map) { const a = hexRgb(k); M.set((a[0] << 16) | (a[1] << 8) | a[2], hexRgb(map[k])); }
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const b = M.get((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]);
    if (b) { d[i] = b[0]; d[i + 1] = b[1]; d[i + 2] = b[2]; }
  }
  g.putImageData(im, 0, 0);
  return c;
}
const STILE = [], STREE = [], SWATER = [];
for (let s = 0; s < 4; s++) {
  const gm = zipMap(G_BASE, G_SEA[s]), wm = zipMap(W_BASE, W_SEA[s]);
  if (s === 2) gm['#a294c4'] = '#f4f2ff';                         // kayaların üstünde kar
  STILE[s] = TILE.map((c, i) => s === 0 || i > 9 ? c : recolor(c, i === 7 ? wm : gm));
  STREE[s] = s ? recolor(TREE, zipMap(T_BASE, T_SEA[s])) : TREE;
  SWATER[s] = s ? WATER.map(c => recolor(c, wm)) : WATER;
}
const SEASON_MSG = [
  [['', 'Sıcak bir rüzgâr esiyor, ağustos böcekleri ötüyor. Yaz geri geldi.']],
  [['', 'Rüzgâr soğudu, ağaçlar kızıla, bakıra döndü. Sonbahar geldi.'], ['', 'Yağmurlar başlayacak. Kuru dal bulmak zorlaşacak.']],
  [['', 'Gece kar yağmış. Her yer lavanta beyazı. Kış geldi.'], ['', 'Ateşsiz geceler artık çok daha tehlikeli. Erzakımı iyi düşünmeliyim.']],
  [['', 'Karlar eriyor, dallarda pembe tomurcuklar. İlkbahar geldi.'], ['', 'Toprak kokusu... Ordudayken baharı hiç fark etmezdim.']],
];
