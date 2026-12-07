// Dünyayı, gece karanlığını ve hava efektlerini çizmek
function drawWorld(cx, cy) {
  const sea = curSea(), TL = STILE[sea], WA = SWATER[sea], WC = W_SEA[sea];
  ctx.fillStyle = WC[0]; ctx.fillRect(0, 0, W, H);
  const tx0 = Math.floor(cx / T), ty0 = Math.floor(cy / T);
  const drawables = [];
  for (let ty = ty0; ty <= ty0 + Math.ceil(H / T) + 2; ty++) for (let tx = tx0 - 1; tx <= tx0 + Math.ceil(W / T) + 1; tx++) {
    let t = tileType(tx, ty); const px = tx * T - cx, py = ty * T - cy;
    if (t === 5 && picked.size && picked.has(tx + ',' + ty)) t = (hash2(tx + 3, ty + 7) * 4) | 0;
    if (t === 7) {
      ctx.drawImage(WA[(Math.floor(time * 2 + (tx + ty) * 0.3) % 2 + 2) % 2], px, py);
      if (tileType(tx, ty - 1) !== 7) { ctx.fillStyle = WC[3]; ctx.fillRect(px, py, T, 2); ctx.fillStyle = WC[2]; ctx.fillRect(px, py + 2, T, 1); }
    } else ctx.drawImage(TL[t], px, py);
    if (t === 5) {
      ctx.globalAlpha = 0.25 + 0.15 * Math.sin(time * 2 + tx + ty); ctx.fillStyle = '#ff7ac0';
      ctx.fillRect(px + 4, py + 5, 6, 5); ctx.fillRect(px + 8, py + 2, 6, 5); ctx.globalAlpha = 1;
    }
    if (t === 9) drawables.push({ y: ty * T + 14, f: () => ctx.drawImage(STREE[sea], tx * T - 3, ty * T - 13) });
    else if (isBld(t)) {           // bitişik binaların dış hatları
      ctx.fillStyle = '#1a0f2e';
      if (!isBld(tileType(tx, ty - 1))) { ctx.fillRect(px, py, T, 1); if (t !== 22 && t !== 23 && t !== 24) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(px, py + 1, T, 1); ctx.fillStyle = '#1a0f2e'; } }
      if (!isBld(tileType(tx - 1, ty))) ctx.fillRect(px, py, 1, T);
      if (!isBld(tileType(tx + 1, ty))) ctx.fillRect(px + T - 1, py, 1, T);
      if (t >= 22 && t <= 24 && !isBld(tileType(tx, ty + 1))) { ctx.fillStyle = 'rgba(10,3,25,0.45)'; ctx.fillRect(px, py + T, T, 3); }
    } else if (t === 25 && tileType(tx, ty - 1) !== 25) { ctx.fillStyle = '#c4b8e0'; ctx.fillRect(px, py, T, 1); }
  }
  // yol (her ekran satırı için kıvrımlı, düzensiz şerit)
  drawRoadStrip(cx, cy, sea);
  // II. Perde yolları (önceden çizilmiş parçalar)
  if (cy < (SH - 283) * T) {
    for (let ky = Math.floor(cy / CHUNK); ky <= Math.floor((cy + H) / CHUNK); ky++)
      for (let kx = Math.floor(cx / CHUNK); kx <= Math.floor((cx + W) / CHUNK); kx++)
        if (ky * CHUNK < (SH - 283) * T) ctx.drawImage(roadChunk(kx, ky, sea), kx * CHUNK - cx, ky * CHUNK - cy);
  }
  // yollardaki taşlar ve çimenlerin arasındaki kayalar
  for (let ty = ty0; ty <= ty0 + Math.ceil(H / T) + 1; ty++) for (let tx = tx0 - 1; tx <= tx0 + Math.ceil(W / T) + 1; tx++)
    for (const o of decoAt(tx, ty)) drawDeco(o, cx, cy, sea);
  ctx.save(); ctx.translate(-cx, -cy);
  // kamp ateşleri & sancak
  for (let i = 0; i < 4; i++) {                                   // yol kenarındaki eski kamp yerleri
    const fx = fireX(i), fy = fireY(i);
    if (camp.at && camp.at.x === fx && camp.at.y === fy && state !== 'title') continue;   // bu gece burada kamp var
    if (Math.abs(fx - cam.x) > 260 || Math.abs(fy - cam.y) > 200) continue;
    const lit = state === 'title';
    if (lit) glow(fx, fy - 4, 34, '#c94fff', 0.07 + Math.sin(time * 9) * 0.01);
    drawables.push({ y: fy, f: () => drawCampfire(fx, fy, lit, false) });
  }
  if (camp.at && state !== 'title') {                            // yolda kurulan kamp
    const fx = camp.at.x, fy = camp.at.y, tp = tentP();
    if (camp.fire) glow(fx, fy - 4, 34, '#c94fff', 0.07 + Math.sin(time * 9) * 0.01);
    drawables.push({ y: fy, f: () => drawCampfire(fx, fy, camp.fire, false) });
    shadow(tp.x, tp.y, 11); drawables.push({ y: tp.y, f: () => drawTent(tp.x, tp.y) });
  }
  const bx = roadPx(-4 * T) - 34, by = -4 * T;
  drawables.push({ y: by, f: () => drawBanner(bx, by) });
  // köy yapıları
  if (Math.abs(VY * T - cam.y) < 280) {
    for (const h of HOUSES) drawables.push({ y: h.y, f: () => ctx.drawImage(HOUSE, Math.round(h.x - 16), h.y - 30) });
    drawables.push({ y: WELL.y, f: () => ctx.drawImage(WELLS, Math.round(WELL.x - 7), WELL.y - 16) });
    for (const l of LANTERNS) {
      glow(l.x, l.y - 12, 18, '#ffb347', 0.07 + Math.sin(time * 7 + l.x) * 0.01);
      drawables.push({ y: l.y, f: () => drawLantern(l.x, l.y) });
    }
    drawables.push({ y: NEST.y, f: () => drawNest(NEST.x, NEST.y) });
    const an = HOUSES[1];
    drawables.push({ y: an.y + 14, f: () => drawAnvil(an.x + 8, an.y + 14) });
  }
  // II. Perde nesneleri
  if (cam.y < (SH - 280) * T) {
    for (const o of TOWN_OBJ) {
      if (o.kind === 'lantern') { glow(o.x, o.y - 12, 18, '#ffb347', 0.07 + Math.sin(time * 7 + o.x) * 0.01); drawables.push({ y: o.y, f: () => drawLantern(o.x, o.y) }); }
      else drawables.push({ y: o.y, f: () => drawBench(o.x, o.y) });
    }
    for (const s of SIGNS) drawables.push({ y: s.y, f: () => drawSign(s.x, s.y) });
    drawables.push({ y: BENCH.y, f: () => drawBench(BENCH.x, BENCH.y) });
    drawables.push({ y: EASEL.y, f: () => drawEasel(EASEL.x, EASEL.y) });
    drawables.push({ y: BRIDGE.y + 2, f: () => drawBridge(BRIDGE.x, BRIDGE.y) });
  }
  const near = o => Math.abs(o.x - cam.x) < 230 && Math.abs(o.y - cam.y) < 170;
  for (const r of RESTS) if (r.kind === 'stump' && near(r)) drawables.push({ y: r.y, f: () => drawStump(r.x, r.y) });
  for (const m of MILES) if (near(m)) drawables.push({ y: m.y, f: () => drawMile(m.x, m.y) });
  for (const o of PROPS) if (near(o)) drawables.push({ y: o.y, f: () => o.draw(o.x, o.y) });
  if (state !== 'title') for (const sh of SHEEP) if (near(sh)) {
    shadow(sh.x, sh.y, 5);
    drawables.push({ y: sh.y, f: () => drawSpr(SHEEP_S.n, sh.x - 6, sh.y - 8 - (sh.st === 'back' && Math.floor(time * 8) % 2 ? 1 : 0), sh.x > P.x) });
  }
  for (const n of NPCS) if (present(n) && Math.abs(n.x - cam.x) < 220 && Math.abs(n.y - cam.y) < 160) {
    shadow(n.x, n.y, 4); drawables.push({ y: n.y, f: () => drawNPC(n) });
  }
  return drawables;
}

function draw() {
  const sx = shake > 0 ? Math.round(rand(-2, 2)) : 0, sy = shake > 0 ? Math.round(rand(-2, 2)) : 0;
  const cx = Math.floor(cam.x - W / 2) + sx, cy = Math.floor(cam.y - H / 2) + sy;
  const drawables = drawWorld(cx, cy);
  if (state !== 'title') {
    for (const k of pickups) if (k.kind === 'wood' || MAT_PICK[k.kind] || k.t < (k.kind === 'coin' ? 36 : 17) || Math.floor(k.t * 8) % 2) {
      if (k.kind === 'wood') { drawables.push({ y: k.y - 2, f: () => drawBranch(k.x, k.y) }); continue; }
      if (MAT_PICK[k.kind]) { drawables.push({ y: k.y - 1, f: () => drawMat(k) }); continue; }
      shadow(k.x, k.y, k.kind === 'coin' ? 2 : 3);
      if (k.kind === 'coin') drawables.push({ y: k.y, f: () => drawCoin(k.x, k.y, k.t) });
      else drawables.push({ y: k.y, f: () => drawSpr(HEART, k.x - 3, k.y - 9 + Math.sin(k.t * 4) * 1.5, false) });
    }
    for (const e of enemies) { shadow(e.x, e.y, e.r); drawables.push({ y: e.y, f: () => drawEnemy(e) }); }
    const blink = P.inv > 0 && Math.floor(P.inv * 16) % 2 === 0;
    if (!P.dead || P.deadT < 0.6) {
      shadow(P.x, P.y, 5);
      if (!blink || P.dead) drawables.push({ y: P.y, f: () => { drawKnight(P.x, P.y, P.ang, P.anim, P.moving, P.dead); if (P.carry) drawCarry(P.x, P.y); } });
    }
  }
  drawables.sort((a, b) => a.y - b.y);
  for (const d of drawables) d.f();
  // canavar can barı · 1. kademe (yaz): ince, tek parça, düz kırmızı çizgi; yalnızca savaşta görünür
  for (const e of enemies) {
    if (e.type === 'boss' || e.dead || !e.mhp || !(e.aggro || e.hp < e.mhp)) continue;
    const w = 12, x = Math.round(e.x - w / 2), y = Math.round(e.y - e.z - (e.type === 'slime' ? 13 : 15));
    ctx.fillStyle = 'rgba(14,5,34,0.75)'; ctx.fillRect(x - 1, y - 1, w + 2, 3);
    ctx.fillStyle = '#ff3d6e'; ctx.fillRect(x, y, Math.max(1, Math.round(w * Math.max(0, e.hp) / e.mhp)), 1);
  }
  if (state === 'play' && !P.dead) {
    const it = nearestInteract();
    if (it) {
      const ix = Math.round(it.x), ny = Math.round(it.y - 12);
      ctx.fillStyle = '#12062a'; ctx.fillRect(ix - 4, ny - 1, 9, 10);
      ctx.fillStyle = '#ffe14f'; ctx.fillRect(ix - 4, ny + 8, 9, 1);
      text('E', ix + 1, ny, '#ffe14f', 'center', 7);
    }
  }
  for (const p of popups) { ctx.globalAlpha = Math.min(1, 2 - p.t); text(p.text, p.x, p.y - p.t * 10, '#ff7ac0', 'center', 7); }
  ctx.globalAlpha = 1;
  if (state !== 'title') {
    for (const s of shots) {
      const x = Math.round(s.x), y = Math.round(s.y - 6);
      ctx.globalAlpha = 0.4; ctx.fillStyle = '#ff4fa3'; ctx.fillRect(x - 2, y - 2, 5, 5); ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffd0ea'; ctx.fillRect(x - 1, y - 1, 3, 3); ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, 1, 1);
    }
    for (const p of parts) { ctx.fillStyle = p.col; ctx.globalAlpha = Math.min(1, p.life * 3); ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  drawNight(cx, cy);
  drawWeather();
  ctx.drawImage(VIG, 0, 0);
  drawUI();
}
// akşam kızıllığı + gece karanlığı; ateş, fener ve gezginin çevresi aydınlık kalır
const NIGHT = document.createElement('canvas'); NIGHT.width = W; NIGHT.height = H;
const nctx = NIGHT.getContext('2d');
function drawNight(cx, cy) {
  if (state === 'title' || !P) return;
  const tint = duskTint();
  if (tint > 0) { ctx.globalAlpha = tint * 0.17; ctx.fillStyle = '#ff7a4f'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  const a = nightAmt();
  if (a <= 0.01) return;
  nctx.globalCompositeOperation = 'source-over'; nctx.clearRect(0, 0, W, H);
  nctx.fillStyle = 'rgba(8,3,30,' + a.toFixed(3) + ')'; nctx.fillRect(0, 0, W, H);
  nctx.globalCompositeOperation = 'destination-out';
  const light = (x, y, r, s) => {
    const sx = x - cx, sy = y - cy;
    if (sx < -r || sx > W + r || sy < -r || sy > H + r) return;
    const g = nctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    g.addColorStop(0, 'rgba(0,0,0,' + s + ')'); g.addColorStop(0.55, 'rgba(0,0,0,' + (s * 0.6) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
    nctx.fillStyle = g; nctx.fillRect(sx - r, sy - r, r * 2, r * 2);
  };
  if (!P.dead) light(P.x, P.y - 6, torchOn() ? 100 + Math.sin(time * 11) * 3 : 50, torchOn() ? 0.95 : 0.7);
  if (cabinDone()) light(CABIN.x - 11, CABIN.y - 15, 45 + Math.sin(time * 5) * 2, 0.85);   // kulübenin penceresi
  if (camp.fire && hasCampSite()) light(campX(), campY() - 4, 105 + Math.sin(time * 9) * 3, 1);
  if (Math.abs(VY * T - cam.y) < 300) for (const l of LANTERNS) light(l.x, l.y - 12, 48, 0.95);
  if (cam.y < (SH - 280) * T) { for (const o of TOWN_OBJ) if (o.kind === 'lantern') light(o.x, o.y - 12, 48, 0.95); light(FOUNTAIN.x, FOUNTAIN.y, 34, 0.5); }
  ctx.imageSmoothingEnabled = true; ctx.drawImage(NIGHT, 0, 0); ctx.imageSmoothingEnabled = false;   // ışıklar yumuşak kalsın
}
