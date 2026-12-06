// Dostluk sistemi, han, E ile etkileşim
// --- dostluk ---
let popups = [];
function frState(n) { const f = flags.fr || (flags.fr = {}); return f[n.id] || (f[n.id] = { lv: 0, beat: 0, note: '' }); }
function addFriend(n, v) {
  frState(n).lv += v;
  popups.push({ x: n.x, y: n.y - 26, t: 0, text: '♥ +' + v });
  sfx(784, 0.12, 'triangle', 1175, 0.04);
}
// Vellmere'de de Valkar zırhına önce kapılar kapanır: ilk konuşma şüpheli geçer (n.wary).
// Hâlini anlatırsan buz çözülür; kasabada iki kişi seni tanıyınca diğerleri de duymuş olur (wary.heard).
const thawed = n => { const s = (flags.fr || {})[n.id]; return !n.wary || !!(s && (s.thawed || s.beat > 0)); };
const townWarm = () => FRIENDS.filter(f => { const s = (flags.fr || {})[f.id]; return s && (s.thawed || s.beat > 0); }).length >= 2;
const capName = n => { const w = n.name.split(' ').pop(); return w[0] + w.slice(1).toLowerCase(); };
function waryFriend(n) {
  const s = frState(n), w = n.wary, end = n.after ? () => n.after(n) : null;
  if (w.heard && townWarm()) { s.thawed = true; return say([[n.name, w.heard]], () => talkFriend(n), n); }
  say([...w.lines, { who: 'ALDEN', opts: [
    { t: w.warm.t, next: w.warm.next, fx: () => { s.thawed = true; memo(capName(n) + ' önce benden çekindi; o zırhı görünce herkes çekiniyor. Hâlimi anlattım.'); if (end) end(); } },
    { t: w.cold.t, next: w.cold.next, fx: end },
  ] }], null, n);
}
function talkFriend(n) {
  if (!thawed(n)) return waryFriend(n);
  const s = frState(n), b0 = n.beats[s.beat];
  const b = b0 && (!b0.tday || (flags.tday || 1) >= b0.tday) ? b0 : null;
  let lines;
  if (b && b.day <= ch && (!b.from || clock >= b.from * 60)) { lines = b.lines; s.beat++; if (b.note) s.note = b.note; addFriend(n, 1); }
  else if (b && b.day <= ch && b.wait) lines = [[n.name, b.wait]];
  else lines = [[n.name, n.idle[(n.talkN - 1) % n.idle.length]]];
  say(lines, n.after ? () => n.after(n) : null, n);
}
function sleepAtInn(paid) {
  if (paid) { P.gold -= 5; P.food = Math.min(100, P.food + 50); }
  P.stam = 100;
  P.hp = P.maxHp;
  flags.night = { fed: P.food >= 40, warm: true };
  jSleep(paid ? 'han' : 'ahir', paid ? 'Gece Vellmere Hanı\'nda, çatı katındaki küçük odada uyudum.' : 'Gece hanın ahırında, kuru otların üstünde uyudum.');
  const first = !thawed(NPCS.find(m => m.id === 'meryem'))
    ? [['', paid ? 'Rowena çorbayı önüme tek kelime etmeden bıraktı. Gözü hâlâ zırhımdaydı.' : 'Rowena ahırın kapısını arkamdan sürgüledi. Dışarıdan mı, içeriden mi, bilemedim.']]
    : paid
    ? [['', 'Rowena önüme dumanı tüten bir kâse çorba koydu. "Bir kepçe fazla," dedi göz kırparak.'],
       ['', 'Sonra bana çatı katındaki küçük odayı verdi. Pencereden kasabanın fenerleri görünüyor.']]
    : [['', 'Ahırdaki kuru otun kokusu bana çocukluğumdaki yaz akşamlarını hatırlattı.']];
  const firstNight = !flags.innNights; flags.innNights = (flags.innNights || 0) + 1;
  const night = firstNight ? CH[4].outro : (rumorOverheard() || [['', NIGHT_INN[(Math.random() * NIGHT_INN.length) | 0]]]);
  say([...first, ...night], wakeInTown);
}
function sitBench() {
  P.hp = P.maxHp; clock += 30; P.stam = 100;
  flags.sat = (flags.sat || 0) + 1;
  say(flags.sat === 1 ? TALK.benchFirst : [['', TALK.benchAgain[(flags.sat - 2) % TALK.benchAgain.length]]]);
}
// E ile etkileşilebilen her şey: insanlar, tabelalar, tepedeki bank
function nearestInteract() {
  let best = null, bd = 22;
  const consider = (d, it) => { if (d < bd) { bd = d; best = it; } };
  for (const n of NPCS) if (present(n)) consider(Math.hypot(n.x - P.x, n.y - P.y), { kind: 'npc', o: n, x: n.x, y: n.y - NPC_SPR[n.id].n.height });
  for (const r of RESTS) consider(Math.hypot(r.x - P.x, r.y - P.y) + 2, { kind: 'rest', o: r, x: r.x, y: r.y - 8 });
  for (const m of MILES) consider(Math.hypot(m.x - P.x, m.y - P.y), { kind: 'mile', x: m.x, y: m.y - 13 });
  for (const o of PROPS) if (o.act) consider(Math.hypot(o.x - P.x, o.y - P.y) - 6, { kind: 'prop', o, x: o.x, y: o.y - 14 });
  for (const s of SIGNS) consider(Math.hypot(s.x - P.x, s.y - P.y), { kind: 'sign', o: s, x: s.x, y: s.y - 15 });
  consider(Math.hypot(BENCH.x - P.x, BENCH.y - P.y), { kind: 'bench', o: BENCH, x: BENCH.x, y: BENCH.y - 6 });
  if (P.carry && P.carry.kind === 'kova' && !P.carry.full) consider(Math.hypot(FOUNTAIN.x - P.x, FOUNTAIN.y - P.y) - 14, { kind: 'fill', x: FOUNTAIN.x, y: FOUNTAIN.y - 10 });
  if (!camp.at && oldFireNear() >= 0) { const i = oldFireNear(); consider(Math.hypot(fireX(i) - P.x, fireY(i) - P.y), { kind: 'camp', x: fireX(i), y: fireY(i) - 6 }); }
  if (hasCampSite()) {
    consider(Math.hypot(campX() - P.x, campY() - P.y), { kind: 'camp', x: campX(), y: campY() - 6 });
    if (camp.tent) { const tp = tentP(); consider(Math.hypot(tp.x - P.x, tp.y - P.y), { kind: 'camp', x: tp.x, y: tp.y - 14 }); }
  }
  const ptx = Math.floor(P.x / T), pty = Math.floor((P.y - 4) / T);   // ormandaki mantarlar
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const tx = ptx + dx, ty = pty + dy;
    if (tileType(tx, ty) === 5 && !picked.has(tx + ',' + ty))
      consider(Math.hypot((tx + 0.5) * T - P.x, (ty + 0.7) * T - P.y), { kind: 'shroom', tx, ty, x: (tx + 0.5) * T, y: (ty + 0.4) * T });
  }
  return best;
}
function interact(it) {
  if (it.kind === 'npc') talk(it.o);
  else if (it.kind === 'sign') say(it.o.lines);
  else if (it.kind === 'camp') camp.at ? campMenu() : campKey();
  else if (it.kind === 'shroom') pickShroom(it);
  else if (it.kind === 'rest') rest(it.o.kind);
  else if (it.kind === 'mile') readMile();
  else if (it.kind === 'prop') it.o.act();
  else if (it.kind === 'fill') fillBucket();
  else sitBench();
}
function shopKey(code) {
  if (code === 'Escape' || code === 'KeyE' || code === 'Digit0' || code === 'Enter') { state = 'play'; shop = null; return; }
  const it = shop.items[['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(code)];
  if (!it) return;
  if (it.can && !it.can()) { shopMsg = it.no; return; }
  const p = it.price();
  if (P.gold < p) { shopMsg = 'Yeterli sikken yok.'; sfx(150, 0.1, 'square', null, 0.04); return; }
  P.gold -= p; it.buy(); shopMsg = it.name + ' alındı!';
  sfx(988, 0.08, 'square', 1318, 0.05); burst(P.x, P.y - 8, '#ffe14f', 10, 50);
}
