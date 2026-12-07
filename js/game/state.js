// Oyun durumu, kayıt, diyalog sistemi, bölüm başlatma, seviye atlama
// ================== DURUM ==================
const keys = {};
let state = 'title', time = 0, shake = 0, freeze = 0, paused = false;
const cam = { x: 0, y: -200 };
let P, enemies = [], parts = [], pickups = [], shots = [], ch = 0, flags = {}, bossSpawned = false, bossDead = false;
let cardT = 0, pendingLv = 0, dlg = null, save = null, hintT = 0, shop = null, shopMsg = '';
const ATK_T = 0.24;
save = store.get();                      // kayıt sistemi: game/saves.js

function freshPlayer() {
  return { x: 0, y: 0, ang: -Math.PI / 2, kx: 0, ky: 0, hp: 3, maxHp: 3, inv: 0, atk: 0, atkCd: 0, swing: 0,
    dash: 0, dashCd: 0, anim: 0, moving: false, dead: false, deadT: 0,
    lvl: 1, xp: 0, need: needFor(1), pts: 0, sk: { agi: 0, reach: 0 }, dmg: 1, spd: 48, dashMax: 0.7, reach: 22, gold: 0, pot: 0,
    food: 60, stam: 100, bag: { ekmek: 2 } };
}
const STAT_KEYS = ['lvl', 'xp', 'need', 'pts', 'sk', 'maxHp', 'dmg', 'spd', 'dashMax', 'reach', 'gold', 'pot', 'food', 'stam'];
function makeSave() {
  const s = { ch, ver: SAVE_VER, flags: JSON.parse(JSON.stringify(flags)), bag: { ...P.bag } };
  for (const k of STAT_KEYS) s[k] = P[k];
  return s;
}
function loadFrom(s) {
  P = freshPlayer();
  for (const k of STAT_KEYS) if (s[k] !== undefined) P[k] = s[k];
  P.bag = { ...(s.bag || { ekmek: 2 }) }; P.sk = { agi: 0, reach: 0, ...(s.sk || {}) };
  P.hp = P.maxHp; flags = JSON.parse(JSON.stringify(s.flags || {}));
}

function burst(x, y, col, n = 10, sp = 80) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = rand(sp * 0.3, sp);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rand(0.25, 0.6), col });
  }
}

// ---- diyalog ----
// Satır biçimi: ['KİM', 'metin']  veya seçim: { who: 'KİM', opts: [{ t, next?, fr?, fx?, cond? }] }
function say(lines, onEnd, npc) { dlg = { lines, i: 0, ch: 0, sel: 0, onEnd, npc: npc || null }; state = 'dialog'; }
function advanceDialog() {
  const l = dlg.lines[dlg.i];
  if (!Array.isArray(l)) return chooseOpt(dlg.sel);
  if (dlg.ch < l[1].length) { dlg.ch = l[1].length; return; }
  nextLine();
}
function nextLine() {
  dlg.i++; dlg.ch = 0; dlg.sel = 0; sfx(440, 0.04, 'square', null, 0.02);
  if (dlg.i >= dlg.lines.length) { const cb = dlg.onEnd; dlg = null; state = 'play'; if (cb) cb(); }
}
function chooseOpt(k) {
  const o = dlg.lines[dlg.i].opts[k];
  if (!o || (o.cond && !o.cond())) { sfx(150, 0.1, 'square', null, 0.04); return; }
  if (o.next) dlg.lines = [...dlg.lines.slice(0, dlg.i + 1), ...o.next, ...dlg.lines.slice(dlg.i + 1)];
  if (o.fr && dlg.npc) addFriend(dlg.npc, o.fr);
  if (o.fx) dlg.onEnd = o.fx;
  nextLine();
}

// ---- yeni gün ----
// (adı tarihî: bölüm yok artık. i yalnızca eski kayıtlarda uyanılacak yeri bulmak için kullanılır.)
let cardInfo = null;
function startChapter(i, showIntro) {
  enemies = []; shots = []; pickups = []; parts = [];
  bossSpawned = false; bossDead = !!flags.bossDead;
  if (flags.wakeAt === 'inn') { const m = NPCS.find(n => n.id === 'meryem'); P.x = m.ox; P.y = m.oy + 14; }
  else if (flags.wakeAt && flags.wakeAt.x !== undefined) { P.x = flags.wakeAt.x; P.y = flags.wakeAt.y; }   // yolda kurulan kamp
  else if (i === 0) { P.y = -8; P.x = roadPx(P.y); }
  else if (CH[i - 1].end !== undefined) { P.x = fireX(i - 1) - 20; P.y = fireY(i - 1) + 4; }
  else { const m = NPCS.find(n => n.id === 'meryem'); P.x = m.ox; P.y = m.oy + 14; }   // handa uyanış
  ch = regionAt(P.y);
  P.ang = -Math.PI / 2; P.kx = P.ky = 0; P.dead = false; P.deadT = 0; P.inv = 0; P.hp = P.maxHp;
  clock = 7 * 60; picked = new Set(); dayFlags = {}; nightSpawnT = 0; note = null;
  if (flags.night) {               // geceyi nasıl geçirdin? sabah ona göre uyanırsın
    const { fed, warm, atki, leak } = flags.night;      // atkı: ateşsiz gece daha az üşütür · leak: yağmurda çadır damladı
    P.food = Math.max(0, P.food - 12); P.stam = (warm ? 100 : atki ? 90 : 75) - (leak ? 15 : 0);
    P.hp = Math.max(1, P.maxHp - (fed ? 0 : 1) - (warm || atki ? 0 : 1));
    flags.night = null;
  }
  if (!flags.dayN) flags.dayN = 1;
  if (CH[ch].inn && !flags.tday) flags.tday = 1;
  if (flags.wxDay !== dayN()) rollWeather();
  P.carry = null; P.drunk = 0; HIDE = null; mg = null; wxAmt = wet() ? 1 : 0;
  for (const n of NPCS) n.hidden = false;
  cam.x = P.x; cam.y = P.y;
  camp = flags.tentAt ? { at: flags.tentAt, tent: true, morning: true } : {};   // kurulu çadır toplanana dek yerinde durur
  resetNPCs();
  for (let r = 0; r < CH.length; r++) { populate(r); scatterWood(r); scatterMats(r); }
  spawnSheep();
  if (flags.q === 'active') { flags.qk = 0; spawnNest(); }
  journalDayTurn();                       // dünün notları günlüğe
  pastMorning();                          // bazı sabahlar geçmişten bir rüya
  save = makeSave(); store.set(save, true);   // sabah kaydı + günlük yedek
  autoH = -1;
  cardT = 4; cardInfo = { a: SEASONS[seasonOf(dayN())], t: dayN() + '. GÜN', s: CH[ch].place };
  state = 'play';
  const opened = !flags.passMsg && !flags.bossDead && dayN() >= PASS_DAY && ch >= 2 ? (flags.passMsg = true, PASS_OPENED) : [];
  const morning = [...takePast(), ...opened, ...(seasonDay(dayN()) === 1 && dayN() > 1 ? SEASON_MSG[seasonOf(dayN())] : [])];
  if (showIntro) say([...morning, ...CH[0].intro]);
  else if (morning.length) pastQueue = morning;      // uyanış konuşmasından sonra gösterilir
}
function populate(i) {
  if (i >= 4) return populate2(i);
  const y0 = (i === 0 ? 0 : CH[i - 1].end) - 12, y1 = CH[i].end + 6;
  for (const type in CH[i].spawn) {
    let n = CH[i].spawn[type];
    for (let tries = 0; n > 0 && tries < 200; tries++) {
      const ty = rand(y1, y0), x = (roadX(ty) + rand(-6, 6)) * T, y = ty * T;
      if (hitWorld(x, y, 6) || (ty > VY - 13 && ty < VY + 10)) continue;   // köyün içine canavar koyma
      if (Math.hypot(x - P.x, y - P.y) < 170 || safeAt(x, y)) continue;      // uyandığın yerin dibine ve insanların yanına koyma
      enemies.push(makeEnemy(type, x, y)); n--;
    }
  }
}
// II. Perde: düşmanlar dallanan yolların kenarına, kasabadan ve tepeden uzağa seyrekçe yerleşir
function populate2(i) {
  for (const type in CH[i].spawn) {
    let n = CH[i].spawn[type];
    for (let tries = 0; n > 0 && tries < 400; tries++) {
      const s = SEGS[(Math.random() * SEGS.length) | 0], t = Math.random();
      const x = (s.ax + (s.bx - s.ax) * t + rand(-5, 5)) * T, y = (s.ay + (s.by - s.ay) * t + rand(-3, 3)) * T;
      if (y > (SH - 300) * T || hitWorld(x, y, 6) || townEdgeDist(x / T, y / T) < 6 || Math.hypot(x / T - OVL.x, y / T - OVL.y) < 10 ||
          Math.hypot(x - P.x, y - P.y) < 220 || safeAt(x, y)) continue;
      enemies.push(makeEnemy(type, x, y)); n--;
    }
  }
}
function endDay() { flags.dayN = dayN() + 1; startChapter(ch, false); }
function makeEnemy(type, x, y) {
  const e = { type, x, y, z: 0, kx: 0, ky: 0, hurt: 0, hitBy: -1, t: rand(0, 6), hx: x, hy: y, aggro: false };
  if (type === 'slime') Object.assign(e, regionAt(y) === 0 ? { hp: 2, r: 5, small: true } : { hp: 3, r: 6 }, { hop: 0, vx: 0, vy: 0, t: rand(0.5, 2) });
  if (type === 'bat') Object.assign(e, { hp: 2, r: 5 });
  if (type === 'eye') Object.assign(e, { hp: 4, r: 5, cd: rand(1, 2), sd: Math.random() < 0.5 ? 1 : -1 });
  if (type === 'boss') Object.assign(e, { hp: 18, maxHp: 18, r: 10, cd: 2, ring: 4, sum: 8, aggro: true });
  e.mhp = e.hp;
  return e;
}
const XP = { slime: 1, bat: 2, eye: 4, boss: 40 };   // ilk seviye için ~30 sümükçük
const AGGRO = { slime: 90, bat: 110, eye: 140, boss: 999 };

function newGame() { P = freshPlayer(); pendingLv = 0; flags = { regSeen: { 0: true } }; startChapter(0, true); }
function continueGame() {
  const s = save; loadFrom(s);
  startChapter(s.dayDone && CH[s.ch + 1] ? s.ch + 1 : s.ch, false);   // eski kayıtlar: bölüm sonunda uyunmuşsa sonraki yerde uyan
  say(randomMusing());                             // Alden'in iç sesinden bir parça
}

// ---- seviye ve beceriler ----
// Her seviye 1 beceri puanı verir; beceriler puanla alınır ve her birinin bir sınırı var.
// Can kalbi pahalıdır: 3 kalple başlanır, en fazla 6 (demircinin zırh yaması da bu sınıra dahil).
const MAX_HP = 6, MAX_DMG = 3;
function needFor(lvl) { return 30 + (lvl - 1) * 10; }
const UPG = [
  { name: 'Dayanıklılık', desc: '+1 can kalbi', cost: 10, have: () => P.maxHp + '/' + MAX_HP + ' kalp', can: () => P.maxHp < MAX_HP,
    f: () => { P.maxHp++; P.hp++; } },
  { name: 'Keskin Kılıç', desc: '+1 kılıç hasarı', cost: 5, have: () => 'hasar ' + P.dmg + '/' + MAX_DMG, can: () => P.dmg < MAX_DMG,
    f: () => { P.dmg++; } },
  { name: 'Çeviklik', desc: 'daha hızlı yürüyüş ve atılma', cost: 3, have: () => P.sk.agi + '/3', can: () => P.sk.agi < 3,
    f: () => { P.spd *= 1.1; P.dashMax *= 0.85; P.sk.agi++; } },
  { name: 'Uzun Kol', desc: 'kılıç menzili artar', cost: 3, have: () => P.sk.reach + '/3', can: () => P.sk.reach < 3,
    f: () => { P.reach += 5; P.sk.reach++; } },
];
function buyUpg(i) {
  const u = UPG[i];
  if (!u || !u.can() || P.pts < u.cost) { sfx(150, 0.1, 'square', null, 0.04); return; }
  P.pts -= u.cost; u.f();
  sfx(523, 0.1, 'triangle', 1046, 0.06); burst(P.x, P.y - 8, '#ffe14f', 16, 70);
}
function gainXp(n) {
  P.xp += n;
  while (P.xp >= P.need) { P.xp -= P.need; P.lvl++; P.need = needFor(P.lvl); P.pts++; pendingLv++; }
}
