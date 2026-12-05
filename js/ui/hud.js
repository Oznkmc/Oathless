// Ekran bilgileri (HUD), günlük, diyalog kutusu
function goal() {
  if (CH[ch].boss && bossSpawned && !bossDead) return { label: 'Hedef: Komutanın Gölgesi\'ni yen' };
  if (camp.at) return { x: campX(), y: campY(), label: !camp.fire ? 'Kamp: ateş yak (' + fireNeed() + ' dal)' : 'Kamp: ye, sonra uyu' };
  if (CH[ch].inn) {
    const m = NPCS.find(n => n.id === 'meryem'), met = flags.fr && flags.fr.meryem;
    return { x: m.x, y: m.y, label: isNight() ? 'Gece oldu: hana git, uyu' : clock >= 17 * 60 ? 'Karanlık çökmeden hana dön' : met ? 'Kasabayı gez · akşam handa uyu' : 'Vellmere\'de bir han bul (acele yok)' };
  }
  const late = clock >= 17 * 60;
  const label = !camp.tent ? (late ? 'Karanlık yaklaşıyor: C ile kamp kur!' : 'Hedef: kamp yeri')
              : !camp.fire ? 'Kamp: ateş yak (' + fireNeed() + ' dal)' : 'Kamp: ye, sonra uyu';
  return { x: fireX(ch), y: fireY(ch), label };
}
function drawJournal() {
  ctx.fillStyle = 'rgba(14,5,34,0.92)'; ctx.fillRect(0, 0, W, H);
  text('DOSTLAR DEFTERİ', W / 2, 8, '#ff4fa3', 'center', 11);
  const list = NPCS.filter(n => n.beats && flags.fr && flags.fr[n.id]);
  if (!list.length) text('Henüz kimseyi tanımıyorsun. Konuşmak için E.', W / 2, 80, '#c9b3f0', 'center', 8);
  list.slice(0, 6).forEach((n, i) => {
    const s = flags.fr[n.id], y = 26 + i * 23;
    ctx.fillStyle = '#2a1245'; ctx.fillRect(14, y, W - 28, 21);
    text(n.name, 20, y + 2, '#f3eaff', 'left', 7);
    for (let k = 0; k < Math.min(8, s.lv); k++) ctx.drawImage(HEART, 120 + k * 8, y + 2);
    text(wrap(s.note || '', W - 50)[0] || '', 20, y + 11, '#9b88cf', 'left', 7);
  });
  const bag = Object.keys(FOOD).filter(k => P.bag[k]).map(k => FOOD[k].name + ' ' + P.bag[k]).join(' · ');
  text('Çanta: ' + (bag || 'boş') + '  ·  Tokluk ' + Math.round(P.food), W / 2, 158, '#ffcf6b', 'center', 7);
  text('herhangi bir tuş: kapat', W / 2, 168, '#c9b3f0', 'center', 7);
}
function drawUI() {
  if (state === 'title') {
    ctx.fillStyle = 'rgba(14,5,34,0.62)'; ctx.fillRect(0, 10, W, 146);
    ctx.fillStyle = '#9b5de5'; ctx.fillRect(0, 10, W, 1); ctx.fillRect(0, 155, W, 1);
    text('MOR GEZGİN', W / 2 + 1, 18, '#ff4fa3', 'center', 20);
    text('Valkar ordusundan kaçan şövalye Alden\'in yolculuğu', W / 2, 42, '#c9b3f0', 'center', 7);
    if (mConfirm) {
      text('Kayıtlı yolculuğun silinecek:', W / 2, 60, '#ffcf6b', 'center', 8);
      text(CH[save.ch].title + ' · ' + ((save.flags && save.flags.dayN) || 1) + '. gün · Sv ' + save.lvl + '. Emin misin?', W / 2, 72, '#f3eaff', 'center', 7);
    } else if (save) text('Kayıt: ' + CH[save.ch].title + ' · ' + ((save.flags && save.flags.dayN) || 1) + '. gün · Sv ' + save.lvl, W / 2, 54, '#9b88cf', 'center', 7);
    drawMenuList();
    text(SEASONS[curSea()], W / 2, 144, ['#ffcf6b', '#e0783a', '#e2def6', '#8fd4a0'][curSea()], 'center', 7);
    text('W/S: seç · ENTER: onayla · fareyle de seçebilirsin', W / 2, 166, '#c9b3f0', 'center', 7);
    if (mHelp) drawHelp();
    return;
  }
  if (curSea() === 2) {             // karın üstünde yazılar okunsun
    ctx.fillStyle = 'rgba(14,5,34,0.45)'; ctx.fillRect(0, 0, 98, 60); ctx.fillRect(W / 2 - 36, 0, 72, 23); ctx.fillRect(W - 156, 0, 156, 24);
  }
  // kalpler, seviye, xp
  for (let i = 0; i < P.maxHp; i++) ctx.drawImage(i < P.hp ? HEART : HEART_E, 6 + i * 9, 6);
  text('Sv ' + P.lvl, 6, 15, '#ffe14f', 'left', 7);
  ctx.fillStyle = '#3d2a5c'; ctx.fillRect(28, 18, 40, 3);
  ctx.fillStyle = '#ffe14f'; ctx.fillRect(28, 18, Math.round(40 * P.xp / P.need), 3);
  if (P.dashCd > 0) { ctx.fillStyle = '#c58cff'; ctx.fillRect(28, 22, Math.round(40 * (1 - P.dashCd / P.dashMax)), 1); }
  // bölüm & hedef
  text(CH[ch].title + ' · ' + CH[ch].sub, W - 6, 5, '#c9b3f0', 'right', 7);
  const G = goal(), fdx = G.x - P.x, fdy = G.y - P.y;
  text(G.label + (G.x !== undefined ? ' · ' + Math.round(Math.hypot(fdx, fdy) / T) + 'm' : ''), W - 6, 15, '#f3eaff', 'right', 7);
  if (flags.q === 'active') text('Görev: Yarasa yuvası ' + (flags.qk || 0) + '/5', W - 6, 25, '#ffe14f', 'right', 7);
  else if (flags.q === 'ready') text('Görev: Muhtar Oswin\'e dön', W - 6, 25, '#ffe14f', 'right', 7);
  // sikke & iksir
  ctx.fillStyle = '#8a5a00'; ctx.fillRect(6, 27, 5, 5); ctx.fillStyle = '#ffe14f'; ctx.fillRect(7, 27, 3, 4);
  text('' + P.gold, 14, 26, '#ffe14f', 'left', 7);
  if (P.pot > 0) text('İksir ' + P.pot + ' (Q)', 36, 26, '#8fd4a0', 'left', 7);
  // tokluk
  const fc = P.food >= 75 ? '#8fd4a0' : P.food >= 30 ? '#ffcf6b' : '#ff3d6e';
  ctx.fillStyle = '#6b4a3a'; ctx.fillRect(6, 37, 6, 3); ctx.fillStyle = '#c99579'; ctx.fillRect(7, 36, 4, 2);
  ctx.fillStyle = '#3d2a5c'; ctx.fillRect(15, 37, 40, 3);
  if (P.food >= 12 || Math.floor(time * 3) % 2) { ctx.fillStyle = fc; ctx.fillRect(15, 37, Math.round(40 * P.food / 100), 3); }
  text(P.food >= 75 ? 'Tok' : P.food >= 30 ? 'Tokluk' : P.food >= 12 ? 'Aç' : 'Çok aç', 58, 34, fc, 'left', 7);
  const bagTxt = [['dal', 'Dal'], ['mantar', 'Mantar'], ['ekmek', 'Ekmek']].filter(([k]) => P.bag[k]).map(([k, n]) => n + ' ' + P.bag[k]).join(' · ');
  const sc = P.stam >= 50 ? '#8fb8ff' : P.stam >= 25 ? '#c9b3f0' : '#ff7ac0';
  ctx.fillStyle = '#8fb8ff'; ctx.fillRect(7, 44, 2, 4); ctx.fillRect(10, 43, 2, 5);
  ctx.fillStyle = '#3d2a5c'; ctx.fillRect(15, 45, 40, 3);
  ctx.fillStyle = sc; ctx.fillRect(15, 45, Math.round(40 * P.stam / 100), 3);
  text(P.stam >= 50 ? 'Dinç' : P.stam >= 25 ? 'Dinçlik' : 'Yorgun', 58, 42, sc, 'left', 7);
  if (bagTxt) text(bagTxt, 6, 52, '#c9b3f0', 'left', 7);
  // saat
  const hr = clock / 60, night = isNight() || hr < 6;
  if (night) { ctx.fillStyle = '#e9d9ff'; ctx.fillRect(W / 2 - 21, 6, 1, 3); ctx.fillRect(W / 2 - 20, 5, 1, 5); ctx.fillRect(W / 2 - 19, 4, 2, 1); ctx.fillRect(W / 2 - 19, 10, 2, 1); }
  else { ctx.fillStyle = hr >= 17 ? '#ff9a5a' : '#ffe14f'; ctx.fillRect(W / 2 - 20, 5, 5, 5); ctx.fillRect(W / 2 - 21, 6, 7, 3); ctx.fillRect(W / 2 - 19, 4, 3, 7); }
  text(hhmm(clock), W / 2 - 12, 4, night ? '#c9b3f0' : hr >= 17 ? '#ffcf6b' : '#f3eaff', 'left', 8);
  if (wxNow() !== 'clear') drawWxIcon(W / 2 + 18, 5);
  const seaTxt = SEASONS[seasonOf(dayN())] + ' · ' + seasonDay(dayN()) + '. gün';      // sol alt: mevsim ve gün
  ctx.fillStyle = 'rgba(14,5,34,0.45)'; ctx.fillRect(3, H - 13, seaTxt.length * 4 + 8, 11);
  text(seaTxt, 6, H - 12, ['#ffcf6b', '#e0783a', '#e2def6', '#8fd4a0'][seasonOf(dayN())], 'left', 7);
  if (note) { ctx.globalAlpha = Math.min(1, note.t * 2); text(note.text, W / 2, 118, '#ffcf6b', 'center', 8); ctx.globalAlpha = 1; }
  // hedef oku (ekran dışındaysa)
  if (G.x !== undefined && (Math.abs(fdx) > W / 2 - 10 || Math.abs(fdy) > H / 2 - 10)) {
    const a = Math.atan2(fdy, fdx), ax = W / 2 + Math.cos(a) * 70, ay = H / 2 + Math.sin(a) * 62;
    ctx.fillStyle = '#ffe14f';
    for (let i = 0; i < 4; i++) ctx.fillRect(Math.round(ax + Math.cos(a) * i), Math.round(ay + Math.sin(a) * i), 2, 2);
  }
  // boss can barı
  const boss = enemies.find(e => e.type === 'boss');
  if (boss) {
    text('KOMUTANIN GÖLGESİ', W / 2, 152, '#c9b3f0', 'center', 7);
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(W / 2 - 61, 161, 122, 6);
    ctx.fillStyle = '#ff3d6e'; ctx.fillRect(W / 2 - 60, 162, Math.max(0, Math.round(120 * boss.hp / boss.maxHp)), 4);
  }
  if (hintT > 0) text('Önce gölgeyle yüzleşmelisin!', W / 2, 130, '#ff4fa3', 'center', 8);
  // bölüm başlık kartı
  if (cardT > 0 && state === 'play') {
    const a = Math.min(1, cardT, ((CH[ch].act ? 6 : 4) - cardT) * 2);
    ctx.globalAlpha = a;
    if (CH[ch].act) text(CH[ch].act, W / 2, 26, '#c9b3f0', 'center', 8);
    text(CH[ch].title, W / 2, 40, '#ffe14f', 'center', 16);
    text(CH[ch].sub, W / 2, 60, '#f3eaff', 'center', 9);
    text(dayN() + '. gün · ' + SEASONS[seasonOf(dayN())], W / 2, 74, '#c9b3f0', 'center', 7);
    ctx.globalAlpha = 1;
  }
  if (state === 'dialog') drawDialog();
  if (state === 'levelup') {
    ctx.fillStyle = 'rgba(14,5,34,0.8)'; ctx.fillRect(0, 0, W, H);
    text('SEVİYE ATLADIN!  Sv ' + (P.lvl - pendingLv + 1), W / 2, 26, '#ffe14f', 'center', 12);
    text('Kendini nasıl geliştirmek istersin?', W / 2, 44, '#c9b3f0', 'center', 8);
    UPG.forEach((u, i) => {
      const y = 62 + i * 24;
      ctx.fillStyle = '#2a1245'; ctx.fillRect(50, y, W - 100, 20);
      ctx.fillStyle = '#9b5de5'; ctx.fillRect(50, y, 2, 20);
      text((i + 1) + '  ' + u.name, 58, y + 2, '#f3eaff', 'left', 8);
      text(u.desc, 70, y + 11, '#9b88cf', 'left', 7);
    });
    text('1 / 2 / 3 / 4 tuşuna bas', W / 2, 162, '#ffe14f', 'center', 7);
  }
  if (state === 'shop') drawShop();
  if (state === 'journal') drawJournal();
  if (state === 'mini') drawMini();
  if (paused) {
    ctx.fillStyle = 'rgba(14,5,34,0.75)'; ctx.fillRect(0, 0, W, H);
    text('DURAKLATILDI', W / 2, 28, '#ffe14f', 'center', 12);
    drawMenuList();
    text('Ana menüye dönersen son gün başı kaydından devam edersin.', W / 2, 140, '#9b88cf', 'center', 7);
    text('ESC: devam', W / 2, 162, '#c9b3f0', 'center', 7);
    if (mHelp) drawHelp();
  }
  if (state === 'over') {
    ctx.fillStyle = 'rgba(14,5,34,0.7)'; ctx.fillRect(0, 0, W, H);
    text('DÜŞTÜN...', W / 2, 56, '#ff4fa3', 'center', 18);
    text('Ama yol bitmedi.', W / 2, 82, '#c9b3f0', 'center');
    if (Math.floor(time * 2) % 2) text('R: Son kamp ateşinden devam et', W / 2, 104, '#ffe14f', 'center');
  }
  if (state === 'end') {
    ctx.fillStyle = 'rgba(14,5,34,0.85)'; ctx.fillRect(0, 0, W, H);
    const friends = flags.fr ? Object.keys(flags.fr).length : 0;
    text(CH[ch].title + ' SONU', W / 2, 46, '#ffe14f', 'center', 16);
    text(CH[ch].sub, W / 2, 66, '#f3eaff', 'center', 9);
    text('Seviye ' + P.lvl + '  ·  Tanıdığın insanlar: ' + friends, W / 2, 84, '#c9b3f0', 'center');
    text('Yol, gün gün devam edecek...', W / 2, 98, '#c9b3f0', 'center');
    if (Math.floor(time * 2) % 2) text('ENTER: Ana menü', W / 2, 116, '#ffe14f', 'center');
  }
}
function drawDialog() {
  const line = dlg.lines[dlg.i];
  if (!Array.isArray(line)) return drawChoice(line);
  const who = line[0], full = line[1];
  const shown = full.slice(0, Math.floor(dlg.ch));
  const bx = 10, by = H - 56, bw = W - 20, bh = 48;
  ctx.fillStyle = 'rgba(18,6,42,0.94)'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#9b5de5'; ctx.fillRect(bx, by, bw, 1); ctx.fillRect(bx, by + bh - 1, bw, 1); ctx.fillRect(bx, by, 1, bh); ctx.fillRect(bx + bw - 1, by, 1, bh);
  let ty = by + 5;
  if (who) {
    text(who, bx + 7, ty, '#ff4fa3', 'left', 7);
    if (dlg.npc && dlg.npc.name === who && flags.fr && flags.fr[dlg.npc.id]) {
      ctx.font = 'bold 7px monospace'; const hx = bx + 12 + ctx.measureText(who).width;
      for (let k = 0; k < Math.min(8, flags.fr[dlg.npc.id].lv); k++) ctx.drawImage(HEART, hx + k * 8, ty);
    }
    ty += 10;
  }
  for (const l of wrap(shown, bw - 16).slice(0, 4)) { text(l, bx + 7, ty, '#f3eaff', 'left', 8); ty += 10; }
  if (dlg.ch >= full.length && Math.floor(time * 3) % 2) text('▼', bx + bw - 12, by + bh - 11, '#ffe14f', 'left', 7);
}

function drawChoice(line) {
  const bx = 10, bh = 16 + line.opts.length * 11, by = H - 8 - bh, bw = W - 20;
  ctx.fillStyle = 'rgba(18,6,42,0.94)'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#ffe14f'; ctx.fillRect(bx, by, bw, 1); ctx.fillRect(bx, by + bh - 1, bw, 1); ctx.fillRect(bx, by, 1, bh); ctx.fillRect(bx + bw - 1, by, 1, bh);
  text(line.title || (line.who ? 'Ne dersin?' : 'Seç'), bx + 7, by + 4, '#ff4fa3', 'left', 7);
  line.opts.forEach((o, i) => {
    const off = o.cond && !o.cond(), sel = i === dlg.sel;
    text((sel ? '▶ ' : '  ') + (i + 1) + '. ' + o.t, bx + 7, by + 14 + i * 11, off ? '#5b4a8f' : sel ? '#ffe14f' : '#f3eaff', 'left', 8);
  });
}

// ================== DÖNGÜ ==================
