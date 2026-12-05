// Meyhane bahçesi: Zarcı Hob, Kuzeyli Bjorn, Sütçü Agnes; zar ve bilek güreşi
// ---- meyhane bahçesi: zar ve bilek güreşi ----
Object.assign(NPC_SPR, {
  hob: spr(npcRows('n', 'F', 'G', 's')), bjorn: spr(npcRows('e', 'F', 'n', 'N')),
  agnes: spr(apron(npcRows('n', 'f', 'm', 'M'), 'a')),
});
const COW = spr(['.kk...........', 'kffk.kkkkkkkk.', 'kwwkkwwkkwwwwk', 'kwkwwwwkkkwwwk', '.kwwwwwwwwwwwk', '..kwkkwwwwkkwk', '..kwk.kwk.kwk.', '..kk..kk..kk..']);
const TAVS = [{ x: TX(2.6), y: TY(10) + 14 }, { x: TX(7.4), y: TY(10) + 14 }];
const COWP = { x: TX(14.2), y: TY(14) + 12 };
PROPS.push(...TAVS.map(t => ({ id: 'masa', x: t.x, y: t.y, draw: drawTable })), { id: 'inek', x: COWP.x, y: COWP.y, draw: drawCow });
const HOB_IDLE = ['Zar yalan söylemez, evlat. Ama zarı atan söyler.', 'Bir keresinde bir lord\'dan atını kazandım. Ertesi gün atı geri satmak zorunda kaldım, ot fiyatlarını biliyorsun.',
  'Bjorn\'la güreşme, kolunu kırar. Ya da kırmaz. Güzel bahis olurdu.'];
const BJORN_IDLE = ['Kuzeyde, Buz Fiyortlarında doğdum. Orada çocuklar yürümeden önce kürek çeker.', 'Kollarım güçlü ama kalbim yumuşak. Rowena\'ya söyleme.',
  'Sen de asker misin? Kolların öyle söylüyor. Ama gözlerin... gözlerin yorgun.'];
let mg = null;
const NPC_EXTRA = [
  { id: 'hob', name: 'ZARCI HOB', ox: TX(1.6), oy: TY(10) + 12, r: 0, evTalk: n => {
    const first = !flags.metHob; flags.metHob = true;
    const intro = first ? [[n.name, 'Hoş geldin yabancı! Ben Hob. Bu masada iki şey konuşulur: zar ve yalan. Zar daha dürüsttür.'],
      [n.name, 'Kural basit: ikimiz de iki zar atarız, büyük olan kazanır. Berabere kalırsa herkes parasını geri alır.']] : [[n.name, HOB_IDLE[(n.talkN - 1) % HOB_IDLE.length]]];
    say([...intro, { who: n.name, opts: [
      { t: 'Zar at: 1 sikke', cond: () => P.gold >= 1, fx: () => startDice(n, 1) },
      { t: 'Zar at: 3 sikke', cond: () => P.gold >= 3, fx: () => startDice(n, 3) },
      { t: 'Zar at: 5 sikke', cond: () => P.gold >= 5, fx: () => startDice(n, 5) },
      { t: 'Sonra' },
    ] }], null, n);
  } },
  { id: 'bjorn', name: 'KUZEYLİ BJORN', ox: TX(8.6), oy: TY(10) + 12, r: 0, evTalk: n => {
    const first = !flags.metBjorn; flags.metBjorn = true;
    const intro = first ? [[n.name, 'HA! Bir şövalye! Gel, otur. Ben Bjorn, kuzeyin en güçlü kolu.'],
      [n.name, 'Bilek güreşinde beni yenen olmadı... geçen haftadan beri. 3 sikkesine var mısın?']] : [[n.name, BJORN_IDLE[(n.talkN - 1) % BJORN_IDLE.length]]];
    say([...intro, { who: n.name, opts: [
      { t: 'Bilek güreşi (3 sikke bahis · yorar)', cond: () => P.gold >= 3 && P.stam >= 15, fx: () => startArm(n) },
      { t: 'Sonra' },
    ] }], null, n);
  } },
  { id: 'agnes', name: 'SÜTÇÜ AGNES', ox: TX(12.2), oy: TY(14) + 12, r: 0, evTalk: n => talkAgnes(n) },
];
NPCS.push(...NPC_EXTRA);
resetNPCs();
Object.assign(HOURS, { hob: [12, 24], bjorn: [15, 24], agnes: [7, 14] });
for (const n of NPC_EXTRA) n.hours = HOURS[n.id];
function startDice(n, bet) {
  P.gold -= bet; clock += 10;
  mg = { kind: 'dice', n, bet, t: 0, a: [1, 1], b: [1, 1], done: false, msg: '' };
  state = 'mini'; sfx(220, 0.08, 'square', 330, 0.04);
}
function startArm(n) {
  P.gold -= 3; P.stam = Math.max(0, P.stam - 15); clock += 10;
  mg = { kind: 'arm', n, p: 0, t: 0, done: false, msg: '', str: 0.2 + (flags.bjornLost || 0) * 0.03, surge: 1.5, burst: 0 };
  state = 'mini';
}
const d6 = () => 1 + ((Math.random() * 6) | 0);
function miniUpdate(dt) {
  mg.t += dt;
  if (mg.kind === 'dice' && !mg.done) {
    if (Math.floor(mg.t * 14) !== Math.floor((mg.t - dt) * 14)) { mg.a = [d6(), d6()]; mg.b = [d6(), d6()]; sfx(900 + Math.random() * 400, 0.02, 'square', null, 0.02); }
    if (mg.t > 1.4) {
      mg.done = true; mg.a = [d6(), d6()]; mg.b = [d6(), d6()];
      const A = mg.a[0] + mg.a[1], B = mg.b[0] + mg.b[1];
      flags.hobGames = (flags.hobGames || 0) + 1;
      if (flags.hobGames % 3 === 1) addFriend(mg.n, 1);
      if (A > B) { P.gold += mg.bet * 2; mg.msg = 'Kazandın! +' + mg.bet + ' sikke  ·  Hob: "Şeytan yardım etti sana!"'; sfx(784, 0.2, 'triangle', 1175, 0.05); }
      else if (A < B) { mg.msg = 'Kaybettin.  ·  Hob: "Zar bugün benden yana, evlat."'; sfx(200, 0.2, 'square', 120, 0.04); }
      else { P.gold += mg.bet; mg.msg = 'Berabere! Paralar sahiplerine döndü.'; }
    }
  }
  if (mg.kind === 'arm' && !mg.done && mg.t > 1.5) {
    mg.surge -= dt; mg.burst -= dt;
    if (mg.surge <= 0) { mg.surge = rand(1, 2.2); mg.burst = rand(0.3, 0.6); }
    mg.p -= (mg.str + (mg.burst > 0 ? 0.4 : 0)) * dt;
    if (mg.p >= 1 || mg.p <= -1) {
      mg.done = true;
      if (mg.p >= 1) { P.gold += 6; flags.bjornLost = (flags.bjornLost || 0) + 1; addFriend(mg.n, 1); mg.msg = 'Bjorn\'un kolu masaya yapıştı! +3 sikke. Bjorn: "HA! Bir daha!"'; sfx(784, 0.3, 'triangle', 1568, 0.05); shake = 0.2; }
      else { mg.msg = 'Kolun masaya devrildi. Bjorn: "Fena değildin, şövalye. Biraz daha ye!"'; sfx(150, 0.3, 'square', 80, 0.05); }
    }
  }
}
function miniKey(code) {
  const go = code === 'KeyE' || code === 'Enter';   // J/boşluk rövanşı yanlışlıkla başlatmasın
  const quit = code === 'Escape' || code === 'KeyQ';
  if (mg.kind === 'arm' && !mg.done && (code === 'KeyJ' || code === 'Space')) {
    if (mg.t > 1.5) { mg.p += 0.06 * (1 - Math.min(0.5, (P.drunk || 0) * 0.3)) * (P.stam < 25 ? 0.7 : 1); sfx(140 + mg.p * 80, 0.03, 'square', null, 0.02); }
    return;
  }
  if (!mg.done) return;
  if (quit) { state = 'play'; mg = null; return; }
  if (go) {
    if (mg.kind === 'dice') { if (P.gold >= mg.bet) startDice(mg.n, mg.bet); else mg.msg = 'Yeterli sikken yok.'; }
    else { if (P.gold >= 3 && P.stam >= 15) startArm(mg.n); else mg.msg = P.gold < 3 ? 'Yeterli sikken yok.' : 'Kolların titriyor, dinlenmen lazım.'; }
  }
}
function drawDie(x, y, v, col) {
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 1, y - 1, 18, 18); ctx.fillStyle = col; ctx.fillRect(x, y, 16, 16);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, 16, 2);
  const P2 = { 1: [[8, 8]], 2: [[4, 4], [12, 12]], 3: [[4, 4], [8, 8], [12, 12]], 4: [[4, 4], [12, 4], [4, 12], [12, 12]],
    5: [[4, 4], [12, 4], [8, 8], [4, 12], [12, 12]], 6: [[4, 4], [12, 4], [4, 8], [12, 8], [4, 12], [12, 12]] }[v];
  ctx.fillStyle = '#1a0f2e'; for (const [px, py] of P2) ctx.fillRect(x + px - 1, y + py - 1, 2, 2);
}
function drawMini() {
  ctx.fillStyle = 'rgba(14,5,34,0.88)'; ctx.fillRect(0, 0, W, H);
  if (mg.kind === 'dice') {
    text('ZAR · Bahis ' + mg.bet + ' sikke · Kesende ' + P.gold, W / 2, 14, '#ffe14f', 'center', 8);
    text('ZARCI HOB', W / 2, 36, '#ff4fa3', 'center', 7);
    const j = mg.done ? 0 : 2;
    drawDie(W / 2 - 22 + rand(-j, j), 48 + rand(-j, j), mg.b[0], '#e8d0ff'); drawDie(W / 2 + 6 + rand(-j, j), 48 + rand(-j, j), mg.b[1], '#e8d0ff');
    text('ALDEN', W / 2, 82, '#8fd4a0', 'center', 7);
    drawDie(W / 2 - 22 + rand(-j, j), 94 + rand(-j, j), mg.a[0], '#fff1a8'); drawDie(W / 2 + 6 + rand(-j, j), 94 + rand(-j, j), mg.a[1], '#fff1a8');
    if (mg.done) {
      text((mg.b[0] + mg.b[1]) + '', W / 2 + 40, 52, '#f3eaff', 'left', 10); text((mg.a[0] + mg.a[1]) + '', W / 2 + 40, 98, '#f3eaff', 'left', 10);
      for (const l of wrap(mg.msg, W - 40).slice(0, 2)) { text(l, W / 2, 124 + 0, '#ffcf6b', 'center', 8); }
      text('E: aynı bahisle tekrar   ·   ESC: kalk', W / 2, 160, '#c9b3f0', 'center', 7);
    }
  } else {
    text('BİLEK GÜREŞİ · KUZEYLİ BJORN', W / 2, 14, '#ffe14f', 'center', 8);
    const cx = W / 2 + Math.round(mg.p * 70), sh = mg.done ? 0 : Math.round(rand(-1, 1));
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(W / 2 - 92, 74, 184, 14);
    ctx.fillStyle = '#8fd4a0'; ctx.fillRect(W / 2 - 90, 76, cx - (W / 2 - 90), 10);
    ctx.fillStyle = '#ff9a5a'; ctx.fillRect(cx, 76, W / 2 + 90 - cx, 10);
    ctx.fillStyle = '#f3eaff'; ctx.fillRect(cx - 2 + sh, 70, 4, 22);
    text('ALDEN', W / 2 - 90, 94, '#8fd4a0', 'left', 7); text('BJORN', W / 2 + 90, 94, '#ff9a5a', 'right', 7);
    if (!mg.done) {
      if (mg.t < 1.5) text(['3', '2', '1'][Math.min(2, Math.floor(mg.t / 0.5))], W / 2, 40, '#ffe14f', 'center', 16);
      else text('J / BOŞLUK tuşuna hızlı hızlı bas!', W / 2, 44, '#ffe14f', 'center', 8);
      if (mg.burst > 0 && mg.t > 1.5) text('Bjorn yükleniyor!', W / 2, 108, '#ff4fa3', 'center', 8);
    } else {
      for (const l of wrap(mg.msg, W - 40).slice(0, 2)) text(l, W / 2, 116, '#ffcf6b', 'center', 8);
      text('E: rövanş (3 sikke)   ·   ESC: kalk', W / 2, 160, '#c9b3f0', 'center', 7);
    }
  }
}
function drawTable(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 9, y - 9, 18, 7); ctx.fillRect(x - 7, y - 2, 2, 3); ctx.fillRect(x + 5, y - 2, 2, 3);
  ctx.fillStyle = '#86604c'; ctx.fillRect(x - 8, y - 8, 16, 5); ctx.fillStyle = '#a87c60'; ctx.fillRect(x - 8, y - 8, 16, 1);
  ctx.fillStyle = '#e2d6f7'; ctx.fillRect(x - 5, y - 11, 3, 3); ctx.fillStyle = '#ffcf6b'; ctx.fillRect(x - 5, y - 10, 3, 2);
  ctx.fillStyle = '#e2d6f7'; ctx.fillRect(x + 2, y - 11, 3, 3); ctx.fillStyle = '#ffcf6b'; ctx.fillRect(x + 2, y - 10, 3, 2);
}
function drawCow(x, y) {
  drawSpr(COW.n, x - 7, y - 9, Math.sin(time * 0.3) > 0.6);
  if (Math.floor(time / 9) % 4 === 0 && (time % 9) < 1.2) text('möö', x, y - 20, '#f3eaff', 'center', 7);
}
function drawCarry(x, y) {
  const c = P.carry; x = Math.round(x); y = Math.round(y) - 20;
  if (c.kind === 'süt') { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 3, y - 6, 7, 8); ctx.fillStyle = '#c99579'; ctx.fillRect(x - 2, y - 5, 5, 6); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 1, y - 6, 3, 1); }
  else { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 4, y - 5, 9, 7); ctx.fillStyle = '#8a7aa8'; ctx.fillRect(x - 3, y - 4, 7, 5); if (c.full) { ctx.fillStyle = '#8d7ce0'; ctx.fillRect(x - 3, y - 4, 7, 2); } }
}
