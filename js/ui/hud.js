// Ekran bilgileri (HUD), günlük, diyalog kutusu
// sıradaki yer işaretleri (I. Perde yolu); hedef değil, yön
const LANDMARKS = () => [{ n: 'Brynmoor köyü', y: VY * T }, { n: 'eski gözcü kulesi', y: fireY(1) }, { n: 'Sessiz Dağlar\'ın eteği', y: fireY(2) }, { n: 'dağ geçidi', y: fireY(3) }];
function goal() {
  if (bossSpawned && !bossDead) return { label: 'Komutanın Gölgesi yolu kesiyor' };
  if (camp.morning && clock < 16 * 60) return { x: campX(), y: campY(), label: 'Çadırı topla (C), sonra yola çık' };
  if (camp.at) return { x: campX(), y: campY(), label: camp.slept ? 'Kamp' : !camp.fire ? 'Kamp: ateş yak (' + fireNeed() + ' dal)' : 'Kamp: ye, sonra uyu' };
  if (CH[ch].inn) {
    const m = NPCS.find(n => n.id === 'meryem'), met = flags.fr && flags.fr.meryem;
    return { x: m.x, y: m.y, label: isNight() ? 'Gece oldu: hana git ya da kamp kur' : clock >= 17 * 60 ? 'Akşam yaklaşıyor: han ya da kamp' : met ? 'Kasabayı ve yolları gez' : 'Vellmere\'de bir han bul (acele yok)' };
  }
  if (clock >= 17 * 60 && !inSettlement()) return { label: isNight() ? 'Karanlık çöktü: C ile kamp kur!' : 'Akşam yaklaşıyor: C ile kamp kur' };
  if (!passOpen() && ch === 3) return { label: 'Geçit kapalı: buz ' + PASS_DAY + '. günde erir' };
  const lm = LANDMARKS().find(l => l.y < P.y - 3 * T);
  return lm ? { x: roadPx(lm.y), y: lm.y, label: 'Kuzeye · ' + lm.n } : { label: 'Kuzeye, Aelwyn\'e doğru' };
}
function drawUI() {
  if (state === 'title') {
    ctx.fillStyle = 'rgba(14,5,34,0.62)'; ctx.fillRect(0, 10, W, 146);
    ctx.fillStyle = '#9b5de5'; ctx.fillRect(0, 10, W, 1); ctx.fillRect(0, 155, W, 1);
    text('OATHLESS', W / 2 + 1, 18, '#ff4fa3', 'center', 20);
    text('Valkar ordusundan kaçan şövalye Alden\'in yolculuğu', W / 2, 42, '#c9b3f0', 'center', 7);
    if (mConfirm) {
      text('Şu anki yolculuğun (' + saveLabel(save) + ') silinmez:', W / 2, 58, '#ffcf6b', 'center', 7);
      text('Kayıtlar menüsünden "Eski Yolculuğu Geri Getir" ile dönebilirsin.', W / 2, 70, '#f3eaff', 'center', 7);
    } else if (mSub) { /* kayıtlar menüsü */ }
    else if (save) text('Kayıt: ' + saveLabel(save), W / 2, 51, '#9b88cf', 'center', 7);
    else if (saveIssue === 'broken') text('Kaydın okunamadı ama silinmedi. Kayıtlar > Günlük Yedekler', W / 2, 51, '#ffcf6b', 'center', 7);
    drawMenuList();
    if (!mSub && !menuMsgOn()) text(SEASONS[curSea()], W / 2, 144, ['#ffcf6b', '#e0783a', '#e2def6', '#8fd4a0'][curSea()], 'center', 7);
    text('W/S: seç · ENTER: onayla · fareyle de seçebilirsin', W / 2, 166, '#c9b3f0', 'center', 7);
    if (mHelp) drawHelp();
    return;
  }
  if (curSea() === 2) {             // karın üstünde yazılar okunsun
    ctx.fillStyle = 'rgba(14,5,34,0.45)'; ctx.fillRect(0, 0, 98, 60); ctx.fillRect(W / 2 - 36, 0, 72, 23); ctx.fillRect(W - 156, 0, 156, 24);
  }
  // kalpler, seviye, xp
  for (let i = 0; i < P.maxHp; i++) ctx.drawImage(i < P.hp ? HEART : HEART_E, 6 + i * 9, 6);
  text('Sv ' + P.lvl + (P.pts ? ' · ' + P.pts + ' puan (B)' : ''), 6, 15, '#ffe14f', 'left', 7);
  ctx.fillStyle = '#3d2a5c'; ctx.fillRect(28, 18, 40, 3);
  ctx.fillStyle = '#ffe14f'; ctx.fillRect(28, 18, Math.round(40 * P.xp / P.need), 3);
  if (P.dashCd > 0) { ctx.fillStyle = '#c58cff'; ctx.fillRect(28, 22, Math.round(40 * (1 - P.dashCd / P.dashMax)), 1); }
  // bölüm & hedef
  text(dayN() + '. gün · ' + CH[ch].place, W - 6, 5, '#c9b3f0', 'right', 7);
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
  if (cardT > 0 && state === 'play' && cardInfo) {      // gün / yer kartı
    ctx.globalAlpha = Math.min(1, cardT, (4 - cardT) * 2);
    if (cardInfo.a) text(cardInfo.a, W / 2, 30, '#c9b3f0', 'center', 8);
    text(cardInfo.t, W / 2, 42, '#ffe14f', 'center', 16);
    if (cardInfo.s) text(cardInfo.s, W / 2, 62, '#f3eaff', 'center', 9);
    ctx.globalAlpha = 1;
  }
  if (state === 'dialog') drawDialog();
  if (state === 'levelup') {
    ctx.fillStyle = 'rgba(14,5,34,0.8)'; ctx.fillRect(0, 0, W, H);
    text(pendingLv > 0 ? 'SEVİYE ATLADIN!  Sv ' + P.lvl : 'BECERİLER  ·  Sv ' + P.lvl, W / 2, 22, '#ffe14f', 'center', 12);
    text('Beceri puanı: ' + P.pts + (pendingLv > 0 ? '  (+' + pendingLv + ')' : '') + '   ·   sonraki seviye: ' + P.xp + '/' + P.need + ' XP', W / 2, 40, '#c9b3f0', 'center', 7);
    UPG.forEach((u, i) => {
      const y = 54 + i * 24, max = !u.can(), ok = !max && P.pts >= u.cost;
      ctx.fillStyle = '#2a1245'; ctx.fillRect(40, y, W - 80, 20);
      ctx.fillStyle = ok ? '#ffe14f' : '#5a4a7a'; ctx.fillRect(40, y, 2, 20);
      text((i + 1) + '  ' + u.name, 48, y + 2, ok ? '#f3eaff' : '#8a7aa8', 'left', 8);
      text(u.desc + '  ·  ' + u.have(), 60, y + 11, '#9b88cf', 'left', 7);
      text(max ? 'TAMAM' : u.cost + ' puan', W - 46, y + 6, max ? '#8fd4a0' : ok ? '#ffe14f' : '#8a7aa8', 'right', 7);
    });
    text('1-4: beceri al  ·  ENTER / ESC: puanı biriktir  ·  B: beceriler', W / 2, 160, '#ffe14f', 'center', 7);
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
