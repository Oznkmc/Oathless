// Yol dokusu: düzensiz kenarlar, taşlar, çakıllar
// =====================================================================
//  YOL DOKUSU — düzensiz kenarlar, gömülü taşlar, çakıllar, ortası otlanmış yerler,
//  çimenlerin arasında da yer yer kayalar
// =====================================================================
const DECO = new Map();
function decoAt(tx, ty) {
  const key = (tx + 4000) * 10000 + (ty + 5000);
  let d = DECO.get(key);
  if (d) return d;
  d = [];
  const t = tileType(tx, ty);
  if (t <= 4 || t === 6) {
    const onRoad = ty >= ACT_SPLIT ? Math.abs(tx + 0.5 - roadX(ty + 0.5)) < 1.15
                                  : !townChar(tx, ty) && roadDist2(tx + 0.5, ty + 0.5) < 0.85;
    const h1 = hash2(tx * 1.7 + 5, ty * 2.3 + 9), h2 = hash2(tx + 31, ty + 77), h3 = hash2(tx + 13, ty + 51);
    if (onRoad && ty < 3) {
      if (h1 > 0.55) d.push({ k: 'flat', x: tx * T + 2 + h2 * 10, y: ty * T + 3 + h3 * 10, w: 3 + ((h1 * 10) | 0) % 3 });
      if (h2 > 0.5) d.push({ k: 'peb', x: tx * T + h3 * 15, y: ty * T + h1 * 15 });
      if (h3 > 0.75) d.push({ k: 'peb', x: tx * T + h1 * 15, y: ty * T + h2 * 15 });
    } else if (t <= 4) {
      if (h1 > 0.955) d.push({ k: 'rock', x: tx * T + 4 + h2 * 8, y: ty * T + 6 + h3 * 7 });
      else if (h1 > 0.885) d.push({ k: 'peb', x: tx * T + h2 * 15, y: ty * T + h3 * 15 });
    }
  }
  DECO.set(key, d);
  return d;
}
function drawDeco(o, cx, cy, sea) {
  const x = Math.round(o.x - cx), y = Math.round(o.y - cy), RC = R_SEA[sea];
  if (o.k === 'flat') { ctx.fillStyle = RC[0]; ctx.fillRect(x - 1, y - 1, o.w + 2, 4); ctx.fillStyle = RC[3]; ctx.fillRect(x, y, o.w, 2); ctx.fillStyle = RC[4]; ctx.fillRect(x, y, o.w - 1, 1); }
  else if (o.k === 'peb') { ctx.fillStyle = RC[4]; ctx.fillRect(x, y, 2, 1); ctx.fillStyle = RC[0]; ctx.fillRect(x, y + 1, 2, 1); }
  else {
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 3, y - 3, 7, 5);
    ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 2, y - 2, 5, 3);
    ctx.fillStyle = sea === 2 ? '#f4f2ff' : '#a294c4'; ctx.fillRect(x - 2, y - 2, 3, 1);
    ctx.fillStyle = '#5e5080'; ctx.fillRect(x + 1, y, 2, 1);
  }
}
function drawRoadStrip(cx, cy, sea) {
  const RC = R_SEA[sea], GC = G_SEA[sea] || G_BASE;
  for (let sy = 0; sy < H; sy++) {
    const wy = cy + sy, iy = Math.floor(wy);
    if (wy > 3.5 * T || wy < ACT_SPLIT * T) continue;
    const c = Math.round(roadPx(wy) - cx);
    const hw = 19 + Math.round(vnoise(wy * 0.04, 3.3) * 7 + Math.sin(wy * 0.13) * 1.5);
    const l = c - hw - Math.round(vnoise(wy * 0.11, 7.7) * 4), r = c + hw + Math.round(vnoise(wy * 0.11, 11.1) * 4);
    ctx.fillStyle = RC[0]; ctx.fillRect(l, sy, r - l, 1);
    ctx.fillStyle = RC[1]; ctx.fillRect(l + 2, sy, r - l - 4, 1);
    const ro = Math.round((vnoise(wy * 0.07, 20) - 0.5) * 5);            // kıvrılan tekerlek izleri
    ctx.fillStyle = RC[2]; ctx.fillRect(c - 9 + ro, sy, 2, 1); ctx.fillRect(c + 6 + ro, sy, 2, 1);
    const g = vnoise(wy * 0.035, 40);                                    // ortası otlanmış kısımlar
    if (g > 0.66) {
      const gw = Math.round((g - 0.66) * 26);
      ctx.fillStyle = GC[0]; ctx.fillRect(c - gw + ro, sy, gw * 2, 1);
      if (hash2(iy, 77) > 0.55) { ctx.fillStyle = GC[3]; ctx.fillRect(c - gw + ro + ((hash2(iy, 78) * gw * 2) | 0), sy, 1, 1); }
    }
    for (let k = 0; k < 3; k++) if (hash2(iy, k) > 0.7) {
      ctx.fillStyle = k ? RC[3] : RC[4];
      ctx.fillRect(l + 4 + Math.floor(hash2(k + 9, iy) * (r - l - 8)), sy, 1, 1);
    }
  }
}
