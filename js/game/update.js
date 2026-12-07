// Her karede oyun güncellemesi: hareket, savaş, toplama
// ================== GÜNCELLEME ==================
function update(dt) {
  time += dt;
  weatherTick(dt);
  if (state === 'mini') { miniUpdate(dt); return; }
  if (state === 'title') { cam.x = roadPx(cam.y) ; cam.y -= 12 * dt; if (cam.y < ACT1_END * T + 100) cam.y = -100; return; }
  if (state === 'dialog') { dlg.ch += dt * 40; return; }
  if (state === 'play' && pendingLv > 0 && !P.dead) { state = 'levelup'; sfx(660, 0.3, 'triangle', 1320, 0.06); return; }
  if (state !== 'play' || paused) return;
  if (freeze > 0) { freeze -= dt; return; }
  shake = Math.max(0, shake - dt); cardT = Math.max(0, cardT - dt); hintT = Math.max(0, hintT - dt);
  if (note) { note.t -= dt; if (note.t <= 0) note = null; }
  if (!P.dead) survivalTick(dt);
  if (state !== 'play') return;
  journalTick(dt);
  pastTick();
  autosaveTick();
  if (P.drunk > 0) P.drunk = Math.max(0, P.drunk - dt * 0.009);
  updateHide(dt);
  if (state !== 'play') return;

  // --- oyuncu ---
  P.inv = Math.max(0, P.inv - dt); P.atkCd = Math.max(0, P.atkCd - dt); P.dashCd = Math.max(0, P.dashCd - dt);
  if (P.atk > 0) P.atk = Math.max(0, P.atk - dt);
  P.kx -= P.kx * Math.min(1, 8 * dt); P.ky -= P.ky * Math.min(1, 8 * dt);
  if (P.dead) {
    P.deadT += dt;
    if (P.deadT > 1.4) state = 'over';
  } else {
    let ix = ((keys.ArrowRight || keys.KeyD) ? 1 : 0) - ((keys.ArrowLeft || keys.KeyA) ? 1 : 0);
    let iy = ((keys.ArrowDown || keys.KeyS) ? 1 : 0) - ((keys.ArrowUp || keys.KeyW) ? 1 : 0);
    P.moving = !!(ix || iy);
    if (P.moving && P.drunk > 1.1) { const wb = Math.sin(time * 2.3) * 0.6; const ox = ix; ix = ix - iy * wb; iy = iy + ox * wb; }   // sarhoş yalpalaması
    if (P.moving) { const l = Math.hypot(ix, iy); ix /= l; iy /= l; if (P.atk <= 0) P.ang = Math.atan2(iy, ix); }
    const sp = P.atk > 0 ? 22 : P.spd * (P.food < 30 ? 0.85 : 1) * (P.stam < 25 ? 0.8 : 1)   // açlık ve yorgunluk yavaşlatır
      * (P.carry ? 0.85 : 1) * (wxNow() === 'snow' ? 0.9 : 1);                                 // yük ve kar da
    let vx = ix * sp, vy = iy * sp;
    if (P.dash > 0) {
      P.dash -= dt; vx = Math.cos(P.ang) * 230; vy = Math.sin(P.ang) * 230;
      parts.push({ x: P.x + rand(-3, 3), y: P.y - rand(2, 12), vx: 0, vy: 0, life: 0.25, col: '#c58cff' });
    }
    moveEnt(P, (vx + P.kx) * dt, (vy + P.ky) * dt, 4);
    if (P.moving) P.anim += dt;
  }
  cam.x += (P.x + Math.cos(P.ang) * 16 - cam.x) * Math.min(1, 4 * dt);
  cam.y += (P.y - 6 + Math.sin(P.ang) * 10 - cam.y) * Math.min(1, 4 * dt);

  // --- dağ geçidi: 18. güne dek buz ve kaya kapalı (geçen kışın kar köprüsü çökmüş) ---
  if (!passOpen() && P.y < PASS_Y()) {
    P.y = PASS_Y();
    if (!dayFlags.passShut) { dayFlags.passShut = true; say(PASS_SHUT); }
  }
  // --- dağ geçidi: Komutanın Gölgesi yenilmeden geçilmez ---
  if (!flags.bossDead && P.y < (ACT_SPLIT + 0.5) * T) {
    P.y = (ACT_SPLIT + 0.5) * T;
    if (!dayFlags.gate) { dayFlags.gate = true; toast('Geçidi bir gölge kesiyor. Önce onunla yüzleşmeliyim.', 3); }
  }
  // --- bulunduğun bölge: ilk kez girince adı görünür, hikâyesi anlatılır ---
  ch = regionAt(P.y);
  const seenR = flags.regSeen || (flags.regSeen = {});
  if (!seenR[ch]) { seenR[ch] = true; cardT = 3.5; cardInfo = { a: '', t: CH[ch].place, s: '' }; if (CH[ch].intro.length) say(CH[ch].intro); }
  // --- boss tetikleyici ---
  if (ch === 3 && !flags.bossDead && !bossSpawned && P.y < (CH[3].end + 14) * T) {
    bossSpawned = true;
    const b = makeEnemy('boss', roadPx(P.y - 70), P.y - 70); enemies.push(b);
    burst(b.x, b.y - 15, '#c9b3f0', 40, 100); shake = 0.4;
    say(BOSS_INTRO);
  }
  // --- köy & kasaba ---
  updateNPCs(dt);
  for (const p of popups) p.t += dt;
  popups = popups.filter(p => p.t < 2);
  if (Math.abs(P.y - FOUNTAIN.y) < 200 && Math.random() < 0.3)
    parts.push({ x: FOUNTAIN.x + rand(-1, 1), y: FOUNTAIN.y - 8, vx: rand(-14, 14), vy: rand(-30, -14), life: 0.45, col: '#bfb3ff' });
  if (!flags.village && !P.dead && inVillagePx(P.x, P.y)) { flags.village = true; say(TALK.village); }

  // --- düşmanlar ---
  const swingActive = P.atk > ATK_T - 0.13;
  for (const e of enemies) {
    const px = e.x, py = e.y;
    updateEnemy(e, dt);
    keepOut(e, px, py);
    if (e.gone) continue;
    if (e.aggro && FIRST_SEEN[e.type] && !flags['seen_' + e.type]) { flags['seen_' + e.type] = true; say(FIRST_SEEN[e.type]); }
    if (swingActive && e.hitBy !== P.swing && inSwing(e.x, e.y - 3, P.reach + e.r)) {
      e.hitBy = P.swing; e.hp -= P.dmg; e.hurt = 0.12; freeze = 0.045; shake = 0.12; e.aggro = true;
      const kb = e.type === 'boss' ? 50 : 180;
      e.kx = Math.cos(P.ang) * kb; e.ky = Math.sin(P.ang) * kb;
      burst(e.x, e.y - e.z - 4, '#f3eaff', 6, 90);
      sfx(160, 0.08, 'square', 80, 0.07);
      if (e.hp <= 0) {
        e.dead = true; gainXp(XP[e.type]);
        const big = e.type === 'boss';
        burst(e.x, e.y - e.z - 4, big ? '#c9b3f0' : e.small ? '#8fd4a0' : '#a46cf0', big ? 60 : 14, big ? 150 : 110);
        sfx(80, 0.25, 'sawtooth', 40, 0.06);
        if (COINS[e.type]) dropCoins(e.x, e.y, COINS[e.type]);      // yalnızca boss sikke düşürür
        if (e.nest && flags.q === 'active') questKill();
        if (big) {
          bossDead = true; flags.bossDead = true; shake = 0.6;
          enemies.forEach(o => { if (o.type === 'bat') { o.dead = true; burst(o.x, o.y - 10, '#a46cf0', 8, 60); } });
          shots = [];
          say(BOSS_OUTRO);
        }
        if (e.type === 'slime' && Math.random() < 0.4 && (P.bag.balcik || 0) < MAT_MAX.balcik) { give('balcik', 1, true); popups.push({ x: e.x, y: e.y - 14, t: 0, text: '+1 balçık' }); }
      }
    }
    if (!e.dead && !P.dead && P.inv <= 0 && P.dash <= 0 && Math.hypot(P.x - e.x, P.y - e.y) < e.r + 4) hurtPlayer(e.x, e.y);
  }
  enemies = enemies.filter(e => !e.dead);

  // --- mermiler ---
  for (const s of shots) {
    s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
    if (swingActive && inSwing(s.x, s.y - 6, P.reach + 2)) { s.life = 0; burst(s.x, s.y - 6, '#ff7ac0', 6, 60); sfx(1200, 0.05, 'square', 600, 0.03); continue; }
    const tt = tileType(Math.floor(s.x / T), Math.floor(s.y / T));
    if ((tt === 9 || tt === 8 || tt >= 21) && solidAt(s.x, s.y)) { s.life = 0; burst(s.x, s.y - 6, '#ff7ac0', 4, 40); continue; }
    if (!P.dead && P.inv <= 0 && P.dash <= 0 && Math.hypot(P.x - s.x, P.y - s.y) < 6) { s.life = 0; hurtPlayer(s.x, s.y); }
  }
  shots = shots.filter(s => s.life > 0);

  // --- kalpler & sikkeler ---
  for (const k of pickups) {
    k.t += dt;
    if (k.vx) { k.x += k.vx * dt; k.y += k.vy * dt; k.vx *= 0.9; k.vy *= 0.9; }
    const d = Math.hypot(k.x - P.x, k.y - P.y);
    if (k.kind === 'coin' && d < 40 && d > 0.5 && k.t > 0.4 && !P.dead) { k.x += (P.x - k.x) / d * 140 * dt; k.y += (P.y - k.y) / d * 140 * dt; }
    if (!P.dead && d < 9 && k.t > 0.3) {
      k.got = true;
      if (MAT_PICK[k.kind]) { if (!pickMat(k)) k.got = false; continue; }
      if (k.kind === 'wood') {
        if ((P.bag.dal || 0) >= 6) { k.got = false; if (!note) toast('Çantada daha fazla dala yer yok (6/6).', 1.5); continue; }
        give('dal', 1, true); sfx(520, 0.06, 'triangle', 380, 0.04);
        popups.push({ x: k.x, y: k.y - 14, t: 0, text: '+1 dal' });
        if (!flags.tip_wood) { flags.tip_wood = true; say(TIPS.wood); }
      } else if (k.kind === 'coin') { P.gold++; sfx(1320, 0.06, 'square', 1760, 0.03); }
      else { P.hp = Math.min(P.maxHp, P.hp + 1); sfx(660, 0.15, 'triangle', 1320, 0.06); burst(k.x, k.y - 4, '#ff3d6e', 8, 50); }
    }
  }
  pickups = pickups.filter(k => !k.got && (k.kind === 'wood' || MAT_PICK[k.kind] || k.t < (k.kind === 'coin' ? 40 : 20)));
  for (const p of parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.92; p.vy *= 0.92; }
  parts = parts.filter(p => p.life > 0);

}
