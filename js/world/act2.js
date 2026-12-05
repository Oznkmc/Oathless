// II. Perde: dallanan yollar, nehir, Vellmere kasabası haritası ve karoları
// ================== II. PERDE: DALLANAN YOLLAR ==================
const RX0 = roadX((SH - 299));
// Vellmere: surlarla çevrili, bitişik evlerden oluşan toplu bir kasaba.
//  # sur  . kaldırım  , çimen  * çiçek  t ağaç  l fener  b bank  f çeşme  m tezgâh
//  r/q/R/h çatı (mor/yeşil/pembe/han)  w duvar  o pencere  d/D kapı
const TOWN = { x: Math.round(RX0) - 37, y: (SH - 345), map: [
  '########..##############',
  '#rrrrr,..,qqqqq,RRRRRR,#',
  '#rrrrr,..,qqqqq,RRRRRR,#',
  '#wodow,..,owdwo,wowdow,#',
  '#l.......l........l....#',
  '#......................#',
  '#hhhhhhh..**f**..mm.mm.#',
  '#hhhhhhh.......*.......#',
  '#wowDowo.....b.....b....',
  '#l......................',
  '#......................#',
  '#qqqq,RRRR,..,rrrrr,qqq#',
  '#qqqq,RRRR,..,rrrrr,qqq#',
  '#owdo,wdow,..,owdwo,odo#',
  '#,t,*,,*,,,..,,*,,t,,*,#',
  '########################',
] };
const TW = 24, TH = 16;
const townChar = (tx, ty) => (tx >= TOWN.x && tx < TOWN.x + TW && ty >= TOWN.y && ty < TOWN.y + TH) ? TOWN.map[ty - TOWN.y][tx - TOWN.x] : null;
const townEdgeDist = (tx, ty) => Math.hypot(Math.max(TOWN.x - tx, 0, tx - (TOWN.x + TW)), Math.max(TOWN.y - ty, 0, ty - (TOWN.y + TH)));
const OVL = { x: RX0 + 21, y: (SH - 336) };   // Seyir Tepesi (karo)
const RIVER = [(SH - 422), (SH - 420)];             // yıkık köprünün altından geçen nehir
const ROADS2 = [
  // ana yol: kuzeye, Taş Köprü'ye
  { w: 1.4, pts: [[roadX((SH - 283)), (SH - 283)], [roadX((SH - 291)), (SH - 291)], [RX0, (SH - 299)], [RX0 + 1.5, (SH - 308)], [RX0 + 1, (SH - 317)], [RX0 - 1, (SH - 328)],
                  [RX0 + 1, (SH - 345)], [RX0 + 3, (SH - 362)], [RX0 + 2, (SH - 380)], [RX0, (SH - 400)], [RX0 + 1, (SH - 419)]] },
  // batı kolu: Vellmere'nin doğu kapısına
  { w: 1.0, pts: [[RX0 - 1, (SH - 328)], [RX0 - 6, (SH - 332)], [RX0 - 11, (SH - 335.5)], [TOWN.x + 24, (SH - 336)]] },
  // kasabanın kuzey kapısından ana yola dönen patika
  { w: 1.0, pts: [[TOWN.x + 9, TOWN.y - 0.2], [TOWN.x + 9, (SH - 348)], [TOWN.x + 13, (SH - 357)], [RX0 - 6, (SH - 369)], [RX0 + 2, (SH - 380)]] },
  // doğu patikası: Seyir Tepesi
  { w: 0.9, pts: [[RX0 + 1, (SH - 317)], [RX0 + 7, (SH - 321)], [RX0 + 14, (SH - 327)], [RX0 + 19, (SH - 333)], [OVL.x, OVL.y + 1]] },
];
function spline(pts, step) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < step; s++) {
      const t = s / step, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const SEGS = [];
for (const r of ROADS2) {
  const p = spline(r.pts, 6);
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, ay] = p[i], [bx, by] = p[i + 1];
    SEGS.push({ ax, ay, bx, by, w: r.w, x0: Math.min(ax, bx), x1: Math.max(ax, bx), y0: Math.min(ay, by), y1: Math.max(ay, by) });
  }
}
function segDist(s, x, y) {
  const dx = s.bx - s.ax, dy = s.by - s.ay, l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((x - s.ax) * dx + (y - s.ay) * dy) / l)) : 0;
  return Math.hypot(x - s.ax - dx * t, y - s.ay - dy * t);
}
function roadDist2(x, y) {
  let m = 99;
  for (const s of SEGS) {
    if (x < s.x0 - 12 || x > s.x1 + 12 || y < s.y0 - 12 || y > s.y1 + 12) continue;
    const d = segDist(s, x, y); if (d < m) m = d;
  }
  return m;
}
// yol dokusunu 128px'lik parçalar hâlinde bir kez çizip saklıyoruz
const CHUNK = 128, chunkCache = new Map();
function roadChunk(kx, ky, sea = 0) {
  const key = (kx * 100000 + ky) * 4 + sea, RC = R_SEA[sea].map(hexRgb), GC = hexRgb((G_SEA[sea] || G_BASE)[0]);
  let c = chunkCache.get(key);
  if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = CHUNK;
  const g = c.getContext('2d'), img = g.createImageData(CHUNK, CHUNK), d = img.data, x0 = kx * CHUNK, y0 = ky * CHUNK;
  const segs = SEGS.filter(s => (s.x1 + 2) * T > x0 && (s.x0 - 2) * T < x0 + CHUNK && (s.y1 + 2) * T > y0 && (s.y0 - 2) * T < y0 + CHUNK);
  if (segs.length) for (let py = 0; py < CHUNK; py++) for (let px = 0; px < CHUNK; px++) {
    const wx = (x0 + px + 0.5) / T, wy = (y0 + py + 0.5) / T;
    if (wy > (SH - 285) || townChar(Math.floor(wx), Math.floor(wy)) || (wy >= RIVER[0] && wy < RIVER[1] + 1)) continue;
    let m = 99;
    for (const s of segs) { const dd = segDist(s, wx, wy) - s.w; if (dd < m) m = dd; }
    m += (vnoise(wx * 0.7, wy * 0.7) - 0.5) * 0.5;                     // kenarlar dümdüz değil
    if (m >= 0) continue;
    const h = hash2(x0 + px, y0 + py);
    let col = m > -0.13 ? RC[0] : RC[1];
    if (m < -0.25 && h > 0.96) col = RC[4]; else if (m < -0.25 && h > 0.92) col = RC[3];
    if (m < -0.45 && vnoise(wx * 0.35 + 40, wy * 0.35) > 0.72 && h > 0.3) col = GC;   // ortası otlanmış yerler
    const i = (py * CHUNK + px) * 4; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  chunkCache.set(key, c);
  return c;
}

// --- kasaba karoları ---
// 20 kaldırım, 21 mor çatı, 22 duvar, 23 pencereli duvar, 24 kapı, 25 sur, 26 yeşil çatı, 27 pembe çatı, 28 han çatısı, 29 çeşme, 30 tezgâh
const TOWN_T = { ',': -1, '*': 4, 't': 9, '.': 20, 'l': 20, 'b': 20, '#': 25, 'r': 21, 'q': 26, 'R': 27, 'h': 28, 'w': 22, 'o': 23, 'd': 24, 'D': 24, 'f': 29, 'm': 30 };
const isBld = v => v >= 21 && v <= 28 && v !== 25;
function cobble(px) {
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const row = y >> 2, off = (row % 2) * 2, sx = (x + off) % 4, sy = y % 4;
    const id = hash2(((x + off) >> 2) + row * 7, row);
    let c = id > 0.66 ? '#6e5f8f' : id > 0.33 ? '#64557f' : '#5a4c75';
    if (sx === 3 || sy === 3) c = '#3e3256'; else if (sx === 0 && sy === 0) c = '#8a7aa8';
    px(x, y, c);
  }
}
TILE[20] = mk(T, T, cobble);
const roofTile = (base, dark, light) => mk(T, T, px => {
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++)
    px(x, y, y % 4 === 3 ? dark : (x + (y >> 2) * 2) % 4 === 0 ? dark : y % 4 === 0 ? light : base);
});
TILE[21] = roofTile('#5a2a8c', '#43206e', '#6e3aa6');
TILE[26] = roofTile('#2f7a70', '#225a53', '#3f978b');
TILE[27] = roofTile('#a83a6a', '#7e2a50', '#c4557f');
TILE[28] = roofTile('#6b4a3a', '#4f3529', '#86604c');
const wallTile = kind => mk(T, T, px => {
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    let c = '#b8a3d9';
    if (y % 5 === 0) c = '#a893c9';
    if (y === 0) c = '#6b4a5a';
    if (y === 15) c = '#1a0f2e';
    px(x, y, c);
  }
  if (kind === 'win') for (let y = 4; y < 11; y++) for (let x = 4; x < 12; x++)
    px(x, y, (x === 4 || x === 11 || y === 4 || y === 10) ? '#3a2240' : (x === 7 || y === 7) ? '#6b4a5a' : (x === 5 && y === 5) ? '#fff1a8' : '#ffcf6b');
  if (kind === 'door') {
    for (let y = 4; y < 15; y++) for (let x = 4; x < 12; x++)
      px(x, y, (x === 4 || x === 11 || y === 4) ? '#1a0f2e' : (x % 2 ? '#4a2a3a' : '#3a2030'));
    px(9, 10, '#ffe14f');
  }
});
TILE[22] = wallTile(''); TILE[23] = wallTile('win'); TILE[24] = wallTile('door');
TILE[25] = mk(T, T, px => {
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const row = Math.floor(y / 5), sx = (x + (row % 2) * 4) % 8;
    let c = hash2((x + (row % 2) * 4) >> 3, row + 40) > 0.5 ? '#7d6e9e' : '#73648f';
    if (y % 5 === 4 || sx === 7) c = '#4a3d66'; else if (y % 5 === 0) c = '#a294c4';
    px(x, y, c);
  }
});
TILE[29] = mk(T, T, px => {
  cobble(px);
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const d = Math.hypot(x - 7.5, (y - 8) * 1.2);
    if (d < 7.5) px(x, y, d > 6.2 ? '#1a0f2e' : d > 5 ? '#a294c4' : (hash2(x, y + 50) > 0.85 ? '#8d7ce0' : '#3a2a85'));
  }
  for (let y = 4; y < 9; y++) px(7, y, '#e9d9ff'); px(8, 4, '#e9d9ff');
});
TILE[30] = mk(T, T, px => {
  cobble(px);
  for (let y = 9; y < 15; y++) for (let x = 1; x < 15; x++) px(x, y, y === 9 ? '#86604c' : y === 14 ? '#1a0f2e' : '#6b4a3a');
  for (let y = 1; y < 8; y++) for (let x = 0; x < 16; x++) px(x, y, y === 1 ? '#1a0f2e' : (Math.floor(x / 3) % 2 ? '#f3eaff' : '#ff7ac0'));
  for (let x = 0; x < 16; x += 3) px(x + 1, 8, '#ff7ac0');
  for (const [x, c] of [[3, '#ff3d6e'], [5, '#ffe14f'], [8, '#8fd4a0'], [11, '#ff3d6e'], [13, '#c58cff']]) { px(x, 10, c); px(x + 1, 10, c); px(x, 11, c); }
});
// kasabadaki fenerler ve banklar haritadan okunur
const TOWN_OBJ = [];
TOWN.map.forEach((row, r) => [...row].forEach((c, k) => {
  if (c === 'l') TOWN_OBJ.push({ kind: 'lantern', x: (TOWN.x + k + 0.5) * T, y: (TOWN.y + r + 1) * T - 3 });
  if (c === 'b') TOWN_OBJ.push({ kind: 'bench', x: (TOWN.x + k + 0.5) * T, y: (TOWN.y + r + 1) * T - 4 });
}));
const FOUNTAIN = { x: (TOWN.x + 12.5) * T, y: (TOWN.y + 6.5) * T };
const BENCH = { x: (OVL.x - 1) * T, y: (OVL.y - 1) * T };     // Seyir Tepesi'ndeki bank
const EASEL = { x: (OVL.x + 2.2) * T, y: (OVL.y - 0.6) * T };
const BRIDGE = { x: (RX0 + 1) * T, y: RIVER[0] * T };
const SIGNS = [
  { x: (RX0 + 3.4) * T, y: (SH - 315) * T, lines: [['TABELA', '→ Seyir Tepesi        ↑ Kuzey Yolu        ↓ Sessiz Dağlar']] },
  { x: (RX0 - 3.4) * T, y: (SH - 326) * T, lines: [['TABELA', '← Vellmere Kasabası        ↑ Taş Köprü']] },
  { x: (RX0 + 3.4) * T, y: (SH - 416) * T, lines: [['TABELA', 'TAŞ KÖPRÜ — Köprü yıkılmıştır. Geçmeye çalışmayın!'],
    ['', 'Nehir köprünün enkazını çoktan alıp götürmüş. Şimdilik buradan öteye geçemem.'],
    ['', 'Acelem yok. Belki kasabada birileri başka bir yol biliyordur.']] },
];

function tileAct2(tx, ty) {
  const r = hash2(tx, ty), grass = (hash2(tx + 3, ty + 7) * 4) | 0;
  const c = townChar(tx, ty);
  if (c) { const v = TOWN_T[c]; return v === -1 ? grass : v; }
  if (ty >= RIVER[0] && ty <= RIVER[1]) return 7;
  if (inClear(tx, ty)) return grass;
  const near = Math.min(roadDist2(tx + 0.5, ty + 0.5), Math.hypot(tx + 0.5 - OVL.x, ty + 0.5 - OVL.y) - 4, townEdgeDist(tx + 0.5, ty + 0.5) - 1);
  if (near < 3.2) return near > 1.8 && r > 0.82 ? 4 : grass;          // yol kenarları ve açıklıklar
  if (near > 8 + vnoise(tx * 0.2, ty * 0.2) * 3) return 9;          // yolların arasındaki orman
  const n = vnoise(tx * 0.085 + 300, ty * 0.085 + 300);
  if (near > 5 && n < 0.24) return 7;
  if (near > 5 && n < 0.29) return 6;
  const f = vnoise(tx * 0.11 + 50, ty * 0.11 + 50);
  if ((f > 0.6 && r > 0.45) || r > 0.96) return 9;
  if (r > 0.945) return 8;
  if (r > 0.86) return 4;                                             // dağların ardı daha çiçekli
  if (r > 0.845) return 5;
  return grass;
}
