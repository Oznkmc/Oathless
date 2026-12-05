// Dünya: hangi karede hangi karo var, çarpışma
// ================== DÜNYA ==================
const TCACHE = new Map();
function tileType(tx, ty) {
  const k = (tx + 4000) * 10000 + (ty + 5000);
  let v = TCACHE.get(k);
  if (v === undefined) { v = tileTypeRaw(tx, ty); TCACHE.set(k, v); }
  return v;
}
function tileTypeRaw(tx, ty) {
  if (ty > 3 || ty < NORTH) return 9;
  if (ty < ACT_SPLIT) return tileAct2(tx, ty);
  for (const c of CH) if (c.end !== undefined && Math.abs(ty + 0.5 - c.end) < 3.5 && Math.abs(tx + 0.5 - roadX(c.end) - 2.6) < 4.5)
    return (hash2(tx + 3, ty + 7) * 4) | 0;                           // kamp yerindeki açıklık
  if (inClear(tx, ty)) return (hash2(tx + 3, ty + 7) * 4) | 0;        // yol olaylarının açıklıkları
  const ad = Math.abs(tx + 0.5 - roadX(ty + 0.5));
  const r = hash2(tx, ty);
  if (inVillageT(ty, ad)) return ad > 2.6 && r > 0.88 ? 4 : ((hash2(tx + 3, ty + 7) * 4) | 0);
  if (ad < 3.6) return ad > 2.6 && r > 0.9 ? 4 : ((hash2(tx + 3, ty + 7) * 4) | 0);
  if (ad > 10 + vnoise(tx * 0.2, ty * 0.2) * 3) return 9;           // yolun iki yanındaki sık orman
  const n = vnoise(tx * 0.085 + 300, ty * 0.085 + 300);
  if (ad > 5 && n < 0.24) return 7;
  if (ad > 5 && n < 0.29) return 6;
  const f = vnoise(tx * 0.11 + 50, ty * 0.11 + 50);
  if ((f > 0.6 && r > 0.45) || r > 0.96) return 9;
  if (r > 0.945) return 8;
  if (r > 0.9) return 4;
  if (r > 0.885) return 5;
  return (hash2(tx + 3, ty + 7) * 4) | 0;
}
function solidAt(px, py) {
  if (py > (VY - 12) * T && py < (VY + 9) * T) {
    for (const h of HOUSES) if (px > h.x - 15 && px < h.x + 15 && py > h.y - 14 && py < h.y) return true;
    if (Math.abs(px - WELL.x) < 6 && py > WELL.y - 6 && py < WELL.y) return true;
  }
  const tx = Math.floor(px / T), ty = Math.floor(py / T), t = tileType(tx, ty);
  if (t === 7 || (t >= 21 && t <= 30)) return true;
  const lx = px - tx * T, ly = py - ty * T;
  if (t === 9) return lx > 4 && lx < 12 && ly > 7;
  if (t === 8) return lx > 2 && lx < 14 && ly > 4 && ly < 14;
  return false;
}
function hitWorld(x, y, r) { return solidAt(x - r, y - 3) || solidAt(x + r, y - 3) || solidAt(x - r, y) || solidAt(x + r, y); }
function moveEnt(e, dx, dy, r) {
  if (!hitWorld(e.x + dx, e.y, r)) e.x += dx;
  if (!hitWorld(e.x, e.y + dy, r)) e.y += dy;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const VIG = mk(W, H, px => {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const d = Math.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2));
    if ((d - 0.86) * 2.2 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) px(x, y, '#0a0418');
  }
});
