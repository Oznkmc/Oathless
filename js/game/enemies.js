// Düşman davranışları
// ================== DÜŞMAN DAVRANIŞI ==================
// İnsanların olduğu yerler güvenlidir: köy, kasaba, kulübe ve her insanın çevresi. Canavarlar oraya giremez.
const SAFE_R = 110;                       // bir insanın çevresindeki güvenli alan (px)
const NEST_R = 75;                        // yarasa yuvası köyün kıyısında: görev sürerken çevresi güvenli değil
function safeAt(x, y) {
  if (flags && flags.q === 'active' && Math.hypot(x - NEST.x, y - NEST.y) < NEST_R) return false;
  if (inVillagePx(x, y) || townEdgeDist(x / T, y / T) < 5) return true;
  if (typeof CABIN !== 'undefined' && Math.hypot(x - CABIN.x, y - CABIN.y) < 90) return true;
  for (const n of NPCS) if (present(n) && Math.abs(n.x - x) < SAFE_R && Math.abs(n.y - y) < SAFE_R && Math.hypot(n.x - x, n.y - y) < SAFE_R) return true;
  return false;
}
// güvenli alana adım atan canavar geri döner, peşini bırakır; içeride kalmışsa sessizce dağılır
function keepOut(e, px, py) {
  if (e.type === 'boss' || !safeAt(e.x, e.y)) return;
  if (!safeAt(px, py)) { e.x = px; e.y = py; e.kx = e.ky = 0; e.aggro = false; e.hx = px; e.hy = py; e.calm = 3; return; }
  e.dead = true; e.gone = true; burst(e.x, e.y - 6, '#a46cf0', 6, 30);
}
function updateEnemy(e, dt) {
  e.hurt = Math.max(0, e.hurt - dt);
  const dx = P.x - e.x, dy = P.y - e.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
  if (e.calm > 0) e.calm -= dt;
  if (!e.aggro && d < AGGRO[e.type] * (torchOn() && e.type !== 'boss' ? 0.55 : 1) && !P.dead && !(e.calm > 0) && !safeAt(P.x, P.y)) e.aggro = true;
  if (e.aggro && safeAt(P.x, P.y) && e.type !== 'boss') { e.aggro = false; e.hx = e.x; e.hy = e.y; e.calm = 2; }
  if (e.aggro && d > 260 && e.type !== 'boss') { e.aggro = false; e.hx = e.x; e.hy = e.y; }
  e.kx -= e.kx * Math.min(1, 6 * dt); e.ky -= e.ky * Math.min(1, 6 * dt);
  // hedef: saldırgansa oyuncu, değilse evinin çevresi
  const ta = e.aggro ? a : Math.atan2(e.hy - e.y + Math.sin(e.t * 0.7) * 20, e.hx - e.x + Math.cos(e.t * 0.5) * 20);

  if (e.type === 'slime') {
    e.t -= dt;
    if (e.hop > 0) {
      e.hop -= dt; e.z = Math.max(0, Math.sin((1 - e.hop / 0.45) * Math.PI) * (e.small ? 5 : 7));
      moveEnt(e, e.vx * dt, e.vy * dt, e.r);
    } else {
      e.z = 0;
      if (e.t <= 0) {
        const ha = (e.aggro ? a : Math.random() * Math.PI * 2) + rand(-0.4, 0.4);
        const s = e.small ? rand(35, 55) : rand(55, 85);
        e.vx = Math.cos(ha) * s; e.vy = Math.sin(ha) * s; e.hop = 0.45;
        e.t = e.small ? rand(1.1, 1.9) : rand(0.5, 1.2);
        if (!e.aggro) e.t += 1;
      }
    }
    moveEnt(e, e.kx * dt, e.ky * dt, e.r);
  } else if (e.type === 'bat') {
    e.t += dt; const wob = Math.sin(e.t * 4) * 0.9, sp = e.aggro ? 50 : 25;
    moveEnt(e, (Math.cos(ta + wob) * sp + e.kx) * dt, (Math.sin(ta + wob) * sp + e.ky) * dt, e.r);   // ormana, duvarlara giremez
    e.z = 10 + Math.sin(e.t * 7) * 2;
  } else if (e.type === 'eye') {
    e.t += dt; e.cd -= dt;
    if (e.aggro) {
      const m = d < 70 ? -1 : d > 110 ? 1 : 0;
      // yavaş süzülür (oyuncudan çok daha yavaş): kaçsa da yakalanır; ormana giremez
      const sp = m < 0 ? 11 : 15;
      moveEnt(e, ((Math.cos(a) * m - Math.sin(a) * 0.4 * e.sd) * sp + e.kx) * dt, ((Math.sin(a) * m + Math.cos(a) * 0.4 * e.sd) * sp + e.ky) * dt, e.r);
      if (e.cd <= 0 && d < 170) {
        shots.push({ x: e.x, y: e.y, vx: Math.cos(a) * 75, vy: Math.sin(a) * 75, life: 3 });
        e.cd = rand(2, 3); sfx(700, 0.12, 'triangle', 350, 0.04);
      }
    } else moveEnt(e, (Math.cos(ta) * 8 + e.kx) * dt, (Math.sin(ta) * 8 + e.ky) * dt, e.r);
    e.z = 8 + Math.sin(e.t * 3) * 2;
  } else if (e.type === 'boss') {
    e.t += dt; e.cd -= dt; e.ring -= dt; e.sum -= dt;
    if (e.cd <= 0 && d < 110) { e.kx = Math.cos(a) * 190; e.ky = Math.sin(a) * 190; e.cd = rand(2.5, 3.5); sfx(120, 0.3, 'sawtooth', 60, 0.06); }
    moveEnt(e, (Math.cos(a) * 22 + e.kx) * dt, (Math.sin(a) * 22 + e.ky) * dt, e.r);   // boss da ormana giremez
    if (e.ring <= 0) {
      for (let k = 0; k < 10; k++) { const ra = k / 10 * Math.PI * 2 + e.t; shots.push({ x: e.x, y: e.y, vx: Math.cos(ra) * 60, vy: Math.sin(ra) * 60, life: 4 }); }
      e.ring = rand(4, 5.5); sfx(300, 0.3, 'triangle', 900, 0.05);
    }
    if (e.sum <= 0 && enemies.filter(b => b.type === 'bat').length < 3) {
      for (let k = 0; k < 2; k++) { const b = makeEnemy('bat', e.x + rand(-20, 20), e.y + rand(-20, 20)); b.aggro = true; enemies.push(b); burst(b.x, b.y - 10, '#a46cf0', 8, 50); }
      e.sum = 9;
    }
    e.z = 4 + Math.sin(e.t * 2) * 2;
  }
}

function hurtPlayer(sx, sy) {
  P.hp--; P.inv = 1.1; shake = 0.25;
  const a = Math.atan2(P.y - sy, P.x - sx); P.kx = Math.cos(a) * 170; P.ky = Math.sin(a) * 170;
  burst(P.x, P.y - 7, '#ff3d6e', 10, 90); sfx(100, 0.2, 'square', 50, 0.08);
  if (P.hp <= 0) { P.dead = true; burst(P.x, P.y - 7, '#e2d6f7', 25, 120); }
}
function inSwing(x, y, reach) {
  const dx = x - P.x, dy = y - (P.y - 5);
  return Math.hypot(dx, dy) < reach && Math.abs(angDiff(Math.atan2(dy, dx), P.ang)) < 1.5;
}
