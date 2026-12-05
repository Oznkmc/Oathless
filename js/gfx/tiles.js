// Doğa karoları: çimen, çiçek, mantar, kum, su, kaya, ağaç
// ================== KAROLAR ==================
function mk(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  fn((px, py, col) => { x.fillStyle = col; x.fillRect(px, py, 1, 1); }, x);
  return c;
}
function grassBase(px, seed) {
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const r = hash2(x + seed * 31, y + seed * 17);
    px(x, y, r > 0.86 ? '#4a2477' : r < 0.08 ? '#341656' : '#3e1c66');
  }
}
function tuft(px, x, y) { px(x, y, '#6a3aa0'); px(x, y - 1, '#8e5bd0'); px(x + 2, y, '#6a3aa0'); px(x + 2, y - 1, '#8e5bd0'); px(x + 1, y + 1, '#5a2e8c'); }
// 0-3 çimen, 4 çiçek, 5 mantar, 6 kum, 7 su, 8 kaya, 9 ağaç
const TILE = [];
for (let s = 0; s < 4; s++) TILE.push(mk(T, T, px => {
  grassBase(px, s);
  if (s === 1) { tuft(px, 3, 5); tuft(px, 10, 11); }
  if (s === 2) tuft(px, 7, 8);
}));
TILE.push(mk(T, T, px => { grassBase(px, 5);
  for (const [x, y, c] of [[3, 4, '#ff7ac0'], [11, 6, '#ffe14f'], [6, 11, '#ff7ac0'], [12, 12, '#c58cff']]) {
    px(x, y - 1, c); px(x - 1, y, c); px(x + 1, y, c); px(x, y + 1, c); px(x, y, '#fff1a8'); px(x, y + 2, '#5a2e8c');
  } }));
TILE.push(mk(T, T, px => { grassBase(px, 6); tuft(px, 2, 12);
  for (const [x, y] of [[7, 9], [11, 6]]) {
    px(x, y + 1, '#e9d9ff'); px(x, y + 2, '#e9d9ff');
    for (let i = -2; i <= 2; i++) px(x + i, y, '#ff4fa3');
    for (let i = -1; i <= 1; i++) px(x + i, y - 1, '#ff4fa3');
    px(x - 1, y, '#ffd0ea');
  } }));
TILE.push(mk(T, T, px => { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
  const r = hash2(x + 91, y + 13); px(x, y, r > 0.8 ? '#7d5ca8' : r < 0.1 ? '#5d3f84' : '#6c4b95'); } }));
const WATER = [0, 1].map(f => mk(T, T, px => { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
  let c = '#1d1250';
  if ((y + f * 2) % 6 === 0 && hash2(x >> 2, y + f) > 0.5) c = '#3a2a85';
  if (hash2(x + 7, y + 3 + f) > 0.97) c = '#8d7ce0';
  px(x, y, c); } }));
TILE.push(WATER[0]);
TILE.push(mk(T, T, px => { grassBase(px, 8);
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const d = Math.hypot((x - 8) / 6.5, (y - 9) / 5);
    if (d < 1) px(x, y, d > 0.82 ? '#1a0f2e' : (x - 8) + (y - 9) < -3 ? '#a294c4' : (x + y) % 7 === 0 ? '#5e5080' : '#7d6e9e');
  }
  for (let x = 3; x < 14; x++) px(x, 14, '#2a1245'); }));
TILE.push(TILE[0]);

const TREE = mk(22, 28, px => {
  for (let y = 19; y < 27; y++) for (let x = 9; x < 13; x++) px(x, y, x === 9 ? '#1a0f2e' : x === 12 ? '#24122e' : '#3a2240');
  const circ = [[11, 10, 9.5], [5.5, 14, 5.5], [16.5, 14, 5.5]];
  const inside = (x, y) => circ.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 22; x++) {
    if (!inside(x + 0.5, y + 0.5)) continue;
    const edge = !inside(x - 0.5, y + 0.5) || !inside(x + 1.5, y + 0.5) || !inside(x + 0.5, y - 0.5) || !inside(x + 0.5, y + 1.5);
    const l = (x - 11) * 0.6 + (y - 10), th = (hash2(x, y) * 4) | 0;
    let c = '#2e1557';
    if (l < -6 + th) c = '#4a2380';
    if (l < -10 + th) c = '#6b34a8';
    if (l > 6 - th) c = '#1f0d3d';
    px(x, y, edge ? '#120624' : c);
  }
  px(6, 12, '#ff7ac0'); px(15, 8, '#ff7ac0'); px(12, 15, '#ff7ac0');
});
