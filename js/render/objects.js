// Çizim yardımcıları ve nesne / karakter çizimleri
// ================== ÇİZİM ==================
function text(s, x, y, col = '#f3eaff', align = 'left', size = 8) {
  ctx.font = `bold ${size}px monospace`; ctx.textAlign = align; ctx.textBaseline = 'top';
  ctx.fillStyle = '#12062a'; ctx.fillText(s, x + 1, y + 1);
  ctx.fillStyle = col; ctx.fillText(s, x, y);
}
function wrap(s, maxW) {
  ctx.font = 'bold 8px monospace';
  const out = []; let cur = '';
  for (const w of s.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur);
  return out;
}
function shadow(x, y, r) {
  ctx.fillStyle = 'rgba(10,3,25,0.5)';
  ctx.fillRect(Math.round(x - r), Math.round(y - 1), r * 2, 2);
  ctx.fillRect(Math.round(x - r + 1), Math.round(y - 2), r * 2 - 2, 4);
}
function glow(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 3; i >= 1; i--) { const rr = r * i / 3; ctx.beginPath(); ctx.arc(Math.round(x), Math.round(y), rr, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
}

function drawCampfire(x, y, lit, target) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#5d5080'; for (const [dx, dy] of [[-7, -1], [6, -1], [-5, 2], [4, 2], [0, 3], [-1, -3]]) ctx.fillRect(x + dx, y + dy, 2, 2);
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x - 5, y - 1, 10, 2); ctx.fillStyle = '#5b3a4a'; ctx.fillRect(x - 3, y - 2, 6, 1);
  if (!lit) return;
  const f = time * 12;
  for (let i = -3; i <= 3; i++) {
    const h = Math.max(1, Math.round((7 - Math.abs(i) * 1.8) + Math.sin(f + i * 2.1) * 1.5));
    ctx.fillStyle = '#c94fff'; ctx.fillRect(x + i, y - 2 - h, 1, h);
    if (Math.abs(i) < 3) { ctx.fillStyle = '#ff7ac0'; ctx.fillRect(x + i, y - 2 - Math.max(1, h - 2), 1, Math.max(1, h - 2)); }
    if (Math.abs(i) < 2) { ctx.fillStyle = '#ffe0f0'; ctx.fillRect(x + i, y - 3, 1, 2); }
  }
  if (target && Math.floor(time * 3) % 2) { ctx.fillStyle = '#ffe14f'; ctx.fillRect(x, y - 16 + Math.round(Math.sin(time * 4)), 1, 3); ctx.fillRect(x - 1, y - 14 + Math.round(Math.sin(time * 4)), 3, 1); }
}
function drawTent(x, y) {           // Valkar'dan kalma, solmuş bir ordu çadırı
  x = Math.round(x); y = Math.round(y);
  for (let r = 0; r < 14; r++) {
    const hw = Math.round(r * 0.85) + 1, yy = y - 14 + r;
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - hw - 1, yy, hw * 2 + 3, 1);
    ctx.fillStyle = r % 4 === 3 ? '#5e4c86' : '#7a68a4'; ctx.fillRect(x - hw, yy, hw, 1);
    ctx.fillStyle = r % 4 === 3 ? '#44356a' : '#56457e'; ctx.fillRect(x, yy, hw + 1, 1);
  }
  ctx.fillStyle = '#160a26'; for (let r = 5; r < 14; r++) { const w = Math.round((r - 5) * 0.45); ctx.fillRect(x - w, y - 14 + r, w * 2 + 1, 1); }
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x, y - 17, 1, 4);
  ctx.fillStyle = '#7a2aa0'; ctx.fillRect(x + 1, y - 17, 3, 2);
}
function drawBranch(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 5, y - 3, 11, 3); ctx.fillRect(x - 1, y - 5, 2, 2);
  ctx.fillStyle = '#8a6248'; ctx.fillRect(x - 4, y - 2, 9, 1); ctx.fillRect(x, y - 4, 1, 2);
  ctx.fillStyle = '#b08060'; ctx.fillRect(x - 4, y - 2, 2, 1);
}
function drawBanner(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x, y - 22, 1, 22);
  ctx.fillStyle = '#7a2aa0'; ctx.fillRect(x + 1, y - 21, 9, 8); ctx.fillRect(x + 1, y - 13, 4, 2); ctx.fillRect(x + 7, y - 13, 3, 3);
  ctx.fillStyle = '#ffe14f'; ctx.fillRect(x + 4, y - 18, 1, 1); ctx.fillRect(x + 6, y - 18, 1, 1); ctx.fillRect(x + 4, y - 17, 3, 1);
  ctx.fillStyle = '#5d5080'; ctx.fillRect(x - 2, y - 1, 5, 2);
}

function drawLantern(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x, y - 12, 1, 12); ctx.fillRect(x - 1, y - 1, 3, 1);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 2, y - 16, 5, 5);
  ctx.fillStyle = Math.sin(time * 9 + x) > 0.8 ? '#fff1a8' : '#ffcf6b'; ctx.fillRect(x - 1, y - 15, 3, 3);
}
function drawBench(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 6, y - 5, 12, 4); ctx.fillRect(x - 5, y - 1, 1, 2); ctx.fillRect(x + 4, y - 1, 1, 2);
  ctx.fillStyle = '#86604c'; ctx.fillRect(x - 5, y - 4, 10, 1); ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 5, y - 3, 10, 1);
}
function drawSign(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x, y - 12, 1, 12);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 6, y - 15, 13, 7);
  ctx.fillStyle = '#86604c'; ctx.fillRect(x - 5, y - 14, 11, 5);
  ctx.fillStyle = '#4f3529'; ctx.fillRect(x - 3, y - 12, 7, 1);
}
function drawEasel(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 3, y - 12, 1, 12); ctx.fillRect(x + 3, y - 12, 1, 12); ctx.fillRect(x, y - 14, 1, 14);
  ctx.fillStyle = '#f3eaff'; ctx.fillRect(x - 4, y - 15, 9, 7);
  ctx.fillStyle = '#9b5de5'; ctx.fillRect(x - 3, y - 11, 7, 2); ctx.fillStyle = '#ffcf6b'; ctx.fillRect(x + 1, y - 14, 2, 2);
  ctx.fillStyle = '#5a2a8c'; ctx.fillRect(x - 3, y - 12, 3, 1);
}
function drawBridge(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#4f3529';
  for (let i = -18; i < 18; i += 4) ctx.fillRect(x + i, y + 40, 3, 8);           // güney ucu
  for (let i = -18; i < 18; i += 4) ctx.fillRect(x + i, y - 4, 3, 7);            // kuzey ucu
  ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 10, y + 30, 3, 6); ctx.fillRect(x + 6, y + 12, 3, 5);   // nehirde sürüklenen kalasler
  ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 20, y + 36, 3, 12); ctx.fillRect(x + 18, y + 36, 3, 12); ctx.fillRect(x - 20, y - 6, 3, 10); ctx.fillRect(x + 18, y - 6, 3, 10);
}
function drawNest(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 11, y - 9, 22, 10);
  ctx.fillStyle = '#5e5080'; ctx.fillRect(x - 10, y - 8, 20, 8);
  ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 9, y - 8, 7, 3); ctx.fillRect(x + 3, y - 7, 6, 2);
  ctx.fillStyle = '#0a0418'; ctx.fillRect(x - 4, y - 5, 8, 5);
  if (flags.q === 'active' && Math.floor(time * 4) % 2) { ctx.fillStyle = '#ff3d6e'; ctx.fillRect(x - 2, y - 3, 1, 1); ctx.fillRect(x + 1, y - 3, 1, 1); }
}
function drawAnvil(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 5, y - 6, 11, 4); ctx.fillRect(x - 2, y - 3, 5, 3);
  ctx.fillStyle = '#5e5080'; ctx.fillRect(x - 4, y - 6, 9, 2);
  if (Math.floor(time * 2) % 2 && Math.random() < 0.3) { ctx.fillStyle = '#ffe14f'; ctx.fillRect(x + rand(-3, 3), y - 8 - rand(0, 3), 1, 1); }
}
function drawNPC(n) {
  const img = NPC_SPR[n.id].n;
  const bob = n.moving && Math.floor(time * 8) % 2 ? -1 : 0;
  const x = Math.round(n.x - img.width / 2), y = Math.round(n.y - img.height + bob);
  if (n.id === 'elder') { ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x + 10, y - 2, 1, img.height + 2); ctx.fillStyle = '#c58cff'; ctx.fillRect(x + 9, y - 3, 3, 2); }
  drawSpr(img, x, y, false);
  if (n.id === 'smith') { const up = Math.floor(time * 2) % 2; ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x + 10, y + 5 + up * 3, 3, 2); ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x + 9, y + 6 + up * 3, 1, 3); }
  if (n.id === 'elder' && state !== 'title' && (!flags.met_elder || flags.q === 'ready'))
    text('!', n.x, y - 12 + Math.round(Math.sin(time * 5)), '#ffe14f', 'center', 9);
}
function drawCoin(x, y, t) {
  const w = Math.floor(t * 6) % 4 === 2 ? 1 : 3;
  x = Math.round(x); y = Math.round(y - 5 + Math.sin(t * 5));
  ctx.fillStyle = '#8a5a00'; ctx.fillRect(x - 1 - (w >> 1), y - 2, w + 2, 5);
  ctx.fillStyle = '#ffe14f'; ctx.fillRect(x - (w >> 1), y - 2, w, 4);
  ctx.fillStyle = '#fff8c0'; ctx.fillRect(x - (w >> 1), y - 2, 1, 1);
}
function drawShop() {
  ctx.fillStyle = 'rgba(14,5,34,0.85)'; ctx.fillRect(0, 0, W, H);
  text(shop.title, W / 2, 22, '#ff4fa3', 'center', 11);
  text('Sikke: ' + P.gold, W / 2, 38, '#ffe14f', 'center', 8);
  const many = shop.items.length > 3, step = many ? 19 : 26, bh = many ? 17 : 22;
  shop.items.forEach((it, i) => {
    const y = (many ? 48 : 54) + i * step, p = it.price(), ok = (!it.can || it.can()) && P.gold >= p;
    ctx.fillStyle = '#2a1245'; ctx.fillRect(50, y, W - 100, bh);
    ctx.fillStyle = ok ? '#ffe14f' : '#5b4a8f'; ctx.fillRect(50, y, 2, bh);
    text((i + 1) + '  ' + it.name, 58, y + (many ? 1 : 3), ok ? '#f3eaff' : '#9b88cf', 'left', many ? 7 : 8);
    text(p + ' sikke', W - 58, y + (many ? 1 : 3), '#ffe14f', 'right', many ? 7 : 8);
    text(it.desc, 70, y + (many ? 9 : 13), '#9b88cf', 'left', 7);
  });
  if (shopMsg) text(shopMsg, W / 2, many ? 148 : 138, '#8fd4a0', 'center', 8);
  text((shop.items.length > 1 ? '1-' + shop.items.length : '1') + ' satın al   ·   E / ESC çık', W / 2, 160, '#c9b3f0', 'center', 7);
}

function drawSlash() {
  const ph = 1 - P.atk / ATK_T, cx = Math.round(P.x), cy = Math.round(P.y - 6);
  const R = P.reach - 4;
  const a0 = P.ang - 1.4, cur = a0 + Math.min(1, ph * 1.6) * 2.8;
  for (let r = 3; r < R - 3; r++) {
    ctx.fillStyle = r < 5 ? '#ffe14f' : '#e8e0ff';
    ctx.fillRect(Math.round(cx + Math.cos(cur) * r), Math.round(cy + Math.sin(cur) * r), 1, 1);
  }
  if (ph > 0.8) return;
  for (let a = a0; a < cur; a += 0.045) {
    const fade = (a - a0) / (cur - a0 + 0.001);
    for (let r = R - 5; r < R + 1; r++) {
      ctx.globalAlpha = 0.3 + 0.7 * fade;
      ctx.fillStyle = r < R - 3 ? '#c58cff' : (fade > 0.6 ? '#ffffff' : '#e8d0ff');
      ctx.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1);
    }
  }
  ctx.globalAlpha = 1;
}
function drawKnight(x, y, ang, anim, moving, flash) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const dir = Math.abs(c) > 0.7 ? 'side' : s > 0 ? 'down' : 'up';
  const f = moving ? Math.floor(anim * 8) % 4 : 0;
  const set = f === 1 ? KN[dir][1] : f === 3 ? KN[dir + '2'] : KN[dir][0];
  const img = flash ? set.w : set.n, flip = dir === 'side' && c < 0;
  const ox = Math.round(x) - 5, oy = Math.round(y) - 14, bob = moving && f % 2 ? -1 : 0;
  const idleSword = () => {
    if (P.atk > 0 && !flash) return;
    if (dir === 'down') { ctx.fillStyle = '#e8e0ff'; ctx.fillRect(ox + 10, oy + 9 + bob, 1, 6); ctx.fillStyle = '#ffe14f'; ctx.fillRect(ox + 9, oy + 8 + bob, 3, 1); }
    else if (dir === 'up') { ctx.fillStyle = '#e8e0ff'; ctx.fillRect(ox - 1, oy + 3 + bob, 1, 6); ctx.fillStyle = '#ffe14f'; ctx.fillRect(ox - 2, oy + 9 + bob, 3, 1); }
    else { const sx = flip ? ox + 1 : ox + 8; ctx.fillStyle = '#e8e0ff'; ctx.fillRect(sx, oy + 2 + bob, 1, 7); ctx.fillStyle = '#ffe14f'; ctx.fillRect(sx - 1, oy + 9 + bob, 3, 1); }
  };
  if (dir === 'up') idleSword();
  if (P.atk > 0 && s < -0.3 && !flash) drawSlash();
  drawSpr(img, ox, oy + bob, flip);
  if (dir !== 'up') idleSword();
  if (P.atk > 0 && s >= -0.3 && !flash) drawSlash();
}
function drawEnemy(e) {
  const flash = e.hurt > 0, flip = P.x < e.x;
  if (e.type === 'slime') {
    const set = e.small ? SLIME_S : SLIME, img = flash ? set.w : set.n;
    const sq = e.z > 0 ? 0.85 : 1 + Math.sin(time * 10 + e.x) * 0.06;
    const w = Math.round(img.width * (2 - sq)), h = Math.round(img.height * sq);
    ctx.save(); ctx.translate(Math.round(e.x - w / 2) + (flip ? w : 0), Math.round(e.y - h - e.z)); if (flip) ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, w, h); ctx.restore();
    return;
  }
  const set = e.type === 'bat' ? (Math.floor(time * 10 + e.t) % 2 ? BAT1 : BAT2) : e.type === 'eye' ? EYE : WRAITH;
  const img = flash ? set.w : set.n, sc = e.type === 'boss' ? 2 : 1;
  if (e.type === 'boss') ctx.globalAlpha = 0.85 + Math.sin(time * 6) * 0.15;
  drawSpr(img, e.x - img.width * sc / 2, e.y - img.height * sc - e.z, flip, sc);
  if (e.type === 'boss') drawSpr(CROWN, e.x - 5, e.y - img.height * sc - e.z - 2, false, 2);
  ctx.globalAlpha = 1;
}
