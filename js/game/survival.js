// Hayatta kalma: saat, tokluk, dinçlik, çanta, kamp, ateş, yemek
// =====================================================================
//  HAYATTA KALMA — saat, tokluk, çanta, çadır, ateş, yemek, gece
//  Her gün 07:00'de başlar. Akşam karanlığı 20:00'de çöker: ondan önce
//  kamp yerinde çadırı kurup ateşi yakmalısın. Gece yolda kalmanın bedeli var.
// =====================================================================
const DARK_H = 20;                  // akşam karanlığı (saat)
const CLOCK_RATE = 2;               // gerçek 1 saniye = 2 oyun dakikası (1 oyun saati = 30 sn; 07:00→20:00 ≈ 6,5 dk)
const FOOD = {
  ekmek:   { name: 'Kuru Ekmek', eat: 18 },
  elma:    { name: 'Elma', eat: 12 },
  peynir:  { name: 'Peynir', eat: 22 },
  bogurtlen: { name: 'Böğürtlen', eat: 8 },
  bal:     { name: 'Bal', eat: 15 },
  mantar:  { name: 'Mantar' },
  patates: { name: 'Patates' },
  et:      { name: 'Çiğ Et' },
  dal:     { name: 'Kuru Dal' },
};
const RECIPES = [
  { name: 'Mantar Çorbası', need: { mantar: 3 }, food: 40, hp: 1,
    line: 'Mantarları kaskımda kaynattım. Biraz toprak tadı var ama sıcacık, içimi ısıttı.' },
  { name: 'Kızarmış Et', need: { et: 1 }, food: 45, hp: 1,
    line: 'Et ateşte cızırdadı. Kokusu ordudaki bayram sofralarını hatırlattı, ama bu sefer kimse emir vermiyor.' },
  { name: 'Közde Patates', need: { patates: 1 }, food: 25,
    line: 'Patatesi közün içine gömdüm. Kabuğu kömür gibi, içi bal gibi.' },
  { name: 'Ekmek Kızartması', need: { ekmek: 1 }, food: 26,
    line: 'Kuru ekmeği ateşte ısıttım. Bayat ekmek bile ateşin yanında taze gibi.' },
];
const TIPS = {
  wood: [['', 'Kuru bir dal. Akşam ateş yakmak için işe yarar.'], ['', '(Ateş için 3 dal gerekir. Çantana en fazla 6 dal sığar.)']],
  shroom: [['', 'Mantar... Çiğ yenmez ama ateşte güzel bir çorba olur.'], ['', '(3 mantarla kamp ateşinde Mantar Çorbası pişirebilirsin.)']],
  tired: [['', 'Bacaklarım kurşun gibi. Saatlerdir durmadan yürüyorum.'],
          ['', '(Yorgunken yavaşlarsın. Yol kenarındaki kütüklerde, pınarlarda ve banklarda E ile dinlen: 30 dk.)']],
  hungry: [['', 'Midem guruldamaya başladı. Aç karnına adımlarım ağırlaşıyor.'], ['', '(Y ile çantandaki yiyeceklerden ye.)']],
  dark: [['', 'Karanlık çöktü. Ağaçların arasından tuhaf sesler geliyor...'],
         ['', 'Gece yolda olmak tehlikeli. Bir an önce çadırımı kurmalıyım. (C)']],
  collapse: [['', 'Gözlerim kapanıyor... Karanlıkta yürümeye devam edecek gücüm kalmadı.'],
             ['', 'Yığıldım. Sabah olduğunda, yolun başındaydım sanki her şey bir rüyaymış gibi.'],
             ['', '(Gün yeniden başlıyor. Bu sefer karanlık çökmeden kamp kur.)']],
};
let clock = 7 * 60, camp = {}, picked = new Set(), dayFlags = {}, nightSpawnT = 0, daySpawnT = 40, hungerT = 0, regenT = 0, note = null;
const hhmm = m => { m = Math.floor(m) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const isNight = () => clock >= DARK_H * 60;
const inSettlement = () => inVillagePx(P.x, P.y) || townEdgeDist(P.x / T, P.y / T) < 3 || nearCabin();
const tentPos = i => ({ x: fireX(i) + 26, y: fireY(i) - 8 });
// bugünkü kamp: C ile yolda kurulan (camp.at) ya da bölüm sonundaki sabit kamp yeri
// kamp her zaman oyuncunun kurduğu yerdedir (camp.at); yoldaki eski ateş taşlarına da kurulabilir
const hasCampSite = () => !!camp.at;
const campX = () => camp.at.x, campY = () => camp.at.y;
const tentP = () => ({ x: camp.at.x + 26, y: camp.at.y - 8 });
const oldFireNear = () => { for (let i = 0; i < 4; i++) if (Math.hypot(P.x - fireX(i), P.y - fireY(i)) < 50) return i; return -1; };
const nearFire = (r = 110) => camp.fire && hasCampSite() && Math.hypot(P.x - campX(), P.y - campY()) < r;
const has = (k, n = 1) => (P.bag[k] || 0) >= n;
const canMake = need => Object.keys(need).every(k => has(k, need[k]));
const needText = need => Object.keys(need).map(k => need[k] + ' ' + FOOD[k].name.toLowerCase()).join(', ');
function toast(text, t = 3) { note = { text, t }; }
function give(k, n = 1, quiet) {
  P.bag[k] = (P.bag[k] || 0) + n;
  if (!quiet) popups.push({ x: P.x, y: P.y - 22, t: 0, text: '+' + n + ' ' + FOOD[k].name });
}
function feed(v, hp) {
  P.food = Math.min(100, P.food + v); if (hp) P.hp = Math.min(P.maxHp, P.hp + hp);
  sfx(392, 0.15, 'triangle', 523, 0.05); burst(P.x, P.y - 8, '#ffcf6b', 10, 40);
}
// gün ışığı: sabah hafif alacakaranlık, 17:00'den sonra kararır, 20:00'de gece
function nightAmt() {
  const h = clock / 60;
  if (h < 8) return (8 - h) * 0.2;
  if (h < 17) return 0;
  if (h < DARK_H) return (h - 17) / (DARK_H - 17) * 0.32;
  return Math.min(0.74, 0.32 + (h - DARK_H) * 0.35);
}
const duskTint = () => { const h = clock / 60; return h < 16.5 ? 0 : h < 19.5 ? (h - 16.5) / 3 : Math.max(0, 1 - (h - 19.5) * 1.5); };

function survivalTick(dt) {
  const gm = dt * CLOCK_RATE;                       // bu karede geçen oyun dakikası
  clock += gm;
  const h = clock / 60, cold = (isNight() || wxNow() === 'snow') && !inSettlement() && !nearFire() && !(P.drunk > 0.5) && !teaOn();
  P.food = Math.max(0, P.food - gm / 60 * (cold ? (has('atki') ? 6 : 8) : 5));
  // dinçlik: yürüdükçe azalır (~3 saat), dururken yavaşça toparlanır
  P.stam = Math.max(0, Math.min(100, P.stam + gm * (P.moving ? -0.55 * (wet() ? 1.25 : 1) : 0.25)));   // yağmurda daha çabuk yorulursun
  if (P.stam < 25 && !flags.tip_tired) { flags.tip_tired = true; say(TIPS.tired); return; }
  // çok aç: saatte 1 can (ama açlık tek başına öldürmez)
  if (P.food < 12) { hungerT += gm; if (hungerT >= 60) { hungerT = 0; if (P.hp > 1) { P.hp--; P.inv = 0.6; burst(P.x, P.y - 7, '#ff3d6e', 6, 50); sfx(120, 0.15, 'square', 70, 0.05); toast('Açlıktan dizlerimin bağı çözülüyor...'); } } }
  else hungerT = 0;
  // tok: yavaşça iyileşir
  if (P.food >= 75 && P.hp < P.maxHp) { regenT += gm; if (regenT >= 90) { regenT = 0; P.hp++; burst(P.x, P.y - 8, '#8fd4a0', 6, 40); } }
  else regenT = 0;
  if (P.food < 30 && !flags.tip_hungry) { flags.tip_hungry = true; say(TIPS.hungry); return; }
  // saat uyarıları
  const inn = CH[ch].inn, ready = camp.tent || camp.slept;
  if (h >= 17 && !dayFlags.w17) { dayFlags.w17 = true; if (!ready) toast(inn ? 'Güneş alçalıyor. Hana dönmeli ya da bir kamp yeri bulmalıyım.' : 'Güneş batıya kaydı. Kamp kuracak bir yer bakmalıyım.', 4); }
  if (h >= 19 && !dayFlags.w19) { dayFlags.w19 = true; if (!ready) toast(inn ? 'Hava kararıyor. Fenerler yanmaya başladı.' : 'Hava kararıyor! Karanlık çökmek üzere.', 4); }
  if (h >= DARK_H && !dayFlags.w20) { dayFlags.w20 = true; if (!ready && !inSettlement()) { say(TIPS.dark); return; } }
  // gece yaratıkları: ateşten ve yerleşimlerden uzakta ortaya çıkar
  if (isNight() && !inSettlement() && !nearFire(170)) {
    nightSpawnT -= gm;
    if (nightSpawnT <= 0 && (dayFlags.ns || 0) < 6) { nightSpawnT = 45; spawnNight(); }
  }
  // gündüz de yollar boş kalmasın: öldürülenlerin yerine zamanla yenileri gelir (ekranın dışında, sakin)
  if (!isNight() && !inSettlement()) {
    daySpawnT -= gm;
    if (daySpawnT <= 0) { daySpawnT = 25; if (enemies.length < spawnTarget() * 0.85) spawnNight(false); }
  }
  if (h >= 25 && !dayFlags.collapsed) {             // gece 01:00: bitkin düşersin
    dayFlags.collapsed = true;
    say(TIPS.collapse, () => { loadFrom(save); startChapter(save.ch, false); });
  }
}
const spawnTarget = () => Object.values(CH[ch].spawn).reduce((a, b) => a + b, 0);
function spawnNight(night = true) {
  const types = Object.keys(CH[ch].spawn);
  for (let tries = 0; tries < 40; tries++) {
    const a = Math.random() * Math.PI * 2, d = rand(170, 230), x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d;
    if (hitWorld(x, y, 6) || safeAt(x, y) || y > 2 * T || y < NORTH * T) continue;
    const e = makeEnemy(types[(Math.random() * types.length) | 0], x, y); e.aggro = night; enemies.push(e);
    if (night) dayFlags.ns = (dayFlags.ns || 0) + 1;
    return;
  }
}
// yol kenarlarına kuru dallar; kamp yerinin çevresine de birkaç tane
function scatterWood(i) {
  for (let n = 0, tries = 0; n < 16 && tries < 400; tries++) {
    let x, y;
    if (CH[i].end !== undefined && i < 4) {
      const ty = rand(CH[i].end + 8, (i === 0 ? 0 : CH[i - 1].end) - 6);
      x = (roadX(ty) + (Math.random() < 0.5 ? -1 : 1) * rand(2.2, 4.6)) * T; y = ty * T;
    } else {
      const sg = SEGS[(Math.random() * SEGS.length) | 0], t = Math.random();
      x = (sg.ax + (sg.bx - sg.ax) * t + rand(-4, 4)) * T; y = (sg.ay + (sg.by - sg.ay) * t + rand(-3, 3)) * T;
      if (y > (SH - 290) * T || townEdgeDist(x / T, y / T) < 2) continue;
    }
    if (hitWorld(x, y, 4) || inVillagePx(x, y)) continue;
    pickups.push({ kind: 'wood', x, y, t: 0 }); n++;
  }
  if (CH[i].end !== undefined) for (let n = 0, tries = 0; n < 4 && tries < 60; tries++) {
    const x = fireX(i) + rand(-70, 70), y = fireY(i) + rand(-60, 40);
    if (hitWorld(x, y, 4) || Math.hypot(x - fireX(i), y - fireY(i)) < 30) continue;
    pickups.push({ kind: 'wood', x, y, t: 0 }); n++;
  }
}
// ---- kamp ----
const fireNeed = () => wet() ? 4 : 3;
// C tuşu: bulunduğun yerde kamp kur (ya da kurulu kampını aç)
function campKey() {
  if (hasCampSite() && Math.hypot(P.x - campX(), P.y - campY()) < 60) return campMenu();
  if (camp.tent) return toast('Çadırım geride kaldı. Önce gidip onu toplamalıyım.', 3);
  if (camp.at) camp = {};                       // çadırsız eski ateş geride kalır
  if (nearCabin()) return toast('Kulübe hemen şurada. Çadıra gerek yok.', 3);
  if (inSettlement()) return toast(CH[ch].inn ? 'Kasabanın içinde çadır kurulmaz. Rowena\'nın hanı var.' : 'Köyün ortasında çadır kurulmaz.', 3);
  if (enemies.some(e => Math.hypot(e.x - P.x, e.y - P.y) < 100)) return toast('Yakında canavar var. Önce güvenli bir yer bulmalıyım.', 3);
  const of = oldFireNear();
  if (of >= 0) { camp.at = { x: fireX(of), y: fireY(of) }; return say([['', 'Yolun kenarında eski bir kamp yeri: taşlar dizilmiş, kül soğumuş. Burası iyi.']], campMenu); }
  const at = [[16, 0], [-44, 0], [0, 22], [0, -22]].map(([dx, dy]) => ({ x: P.x + dx, y: P.y + dy }))
    .find(a => !hitWorld(a.x, a.y, 7) && !hitWorld(a.x + 26, a.y - 8, 11) && !hitWorld(a.x + 14, a.y - 4, 7));
  if (!at) return toast('Burada çadır kuracak düz bir yer yok. Biraz açıklığa çıkayım.', 3);
  say([{ title: 'BURADA KAMP KUR?  ·  ' + hhmm(clock), opts: [
    { t: 'Evet, çadırı burada kur' + (isNight() ? ' (karanlıkta: 1,5 saat)' : ' (45 dk)'), fx: () => { camp.at = at; pitchTent(); } },
    { t: 'Vazgeç' },
  ] }]);
}
function campMenu() {
  if (bossSpawned && !bossDead) { hintT = 2.5; return; }
  const opts = [];
  if (!camp.tent) opts.push({ t: 'Çadırı kur' + (isNight() ? ' (karanlıkta zor: 1,5 saat)' : ' (45 dk)'), fx: pitchTent });
  const need = fireNeed();
  if (!camp.fire) opts.push({ t: 'Ateş yak (' + need + ' kuru dal' + (need > 3 ? ', dallar ıslak' : '') + ' · sende ' + (P.bag.dal || 0) + ')', cond: () => has('dal', need), fx: lightFire });
  else { opts.push({ t: 'Yemek pişir', fx: cookMenu }); opts.push({ t: 'Zanaat (ateş başında bir şeyler yap)', fx: craftMenu }); }
  if (camp.tent) {
    const early = clock >= 5 * 60 && clock < 16 * 60;
    opts.push({ t: 'Çadıra gir ve uyu' + (early ? ' (henüz erken)' : ' (yarın buradan devam)'), cond: () => !early, fx: sleepCamp });
    opts.push({ t: 'Çadırı topla (20 dk)' + (camp.fire ? ' · ateşi söndürürüm' : ''), fx: packTent });
  }
  opts.push({ t: 'Şimdilik değil' });
  say([{ title: 'KAMP YERİ  ·  ' + hhmm(clock), opts }]);
}
function pitchTent() {
  clock += isNight() ? 90 : 45; camp.tent = true; flags.tentAt = { x: camp.at.x, y: camp.at.y };   // çadır toplanana dek orada kalır
  sfx(200, 0.1, 'square', 150, 0.05); burst(tentP().x, tentP().y - 6, '#c9b3f0', 14, 50);
  say([['', isNight() ? 'Karanlıkta kazıkları bulmak bir saatimi aldı ama sonunda çadır ayakta.'
                      : 'Kazıkları çaktım, brandayı gerdim. Ordudan kalan tek iyi şey bu eski çadır.'],
       ...(camp.fire ? [] : [['', '(Şimdi ateş yak: ateş taşlarına E ya da C. ' + fireNeed() + ' kuru dal gerekir.)']])]);
}
function packTent() {
  clock += 20; const tp = tentP(), fire = camp.fire;
  camp = {}; flags.tentAt = null;
  sfx(260, 0.1, 'square', 180, 0.05); burst(tp.x, tp.y - 6, '#c9b3f0', 12, 40);
  say([['', (fire ? 'Ateşi toprakla örttüm. ' : '') + ['Kazıkları söktüm, brandayı katlayıp sırtıma bağladım. Yol yine benim.',
    'Çadırı topladım. Yerde yalnızca ezilmiş otlar kaldı; bir gün sonra onlar da kalmayacak.',
    'Brandayı silkeleyip katladım. Ordudan kalan bu eski çadır, artık evimin tek duvarı.'][(Math.random() * 3) | 0]]]);
}
function lightFire() {
  P.bag.dal -= fireNeed(); clock += (wet() ? 30 : 15); camp.fire = true;
  sfx(300, 0.3, 'sawtooth', 900, 0.04); burst(campX(), campY() - 4, '#ff7ac0', 18, 60);
  say([['', 'Çakmaktaşını birkaç kez çaktım. Önce bir kıvılcım, sonra küçük bir alev... Ateş yandı.'],
       ['', 'Ateşin başında canavarlar yanıma yaklaşmaz. (Yemek pişirmek için yine E.)']]);
}
function cookMenu() {
  const opts = RECIPES.map(r => ({ t: r.name + ' (' + needText(r.need) + ') +' + r.food, cond: () => canMake(r.need), fx: () => cook(r) }));
  opts.push({ t: 'Vazgeç' });
  say([{ title: 'ATEŞ BAŞI  ·  Tokluk ' + Math.round(P.food), opts }]);
}
function cook(r) {
  for (const k in r.need) P.bag[k] -= r.need[k];
  clock += 30; feed(r.food, r.hp);
  say([['', r.line]]);
}
function sleepCamp() {
  const fed = P.food >= 40, warm = !!camp.fire;
  let l;
  if (warm && fed) l = 'Karnım tok, ateş çıtırdıyor. Çadırın içinde gözlerim kendiliğinden kapandı.';
  else if (!warm) l = 'Ateşsiz gece uzun ve soğuktu. Zırhımın içinde titreyerek uyudum.';
  else l = 'Aç yattım. Midemin gurultusu ateşin çıtırtısını bastırdı.';
  const leak = wet() && !has('yama');
  flags.night = { fed, warm, atki: has('atki'), leak }; camp.slept = true;
  if (leak) l += ' Gece boyunca çadırın yırtık köşesinden su damladı.';
  else if (wet()) l += ' Yağmur çadırın üstünde tıkırdadı; yama tuttu, içerisi kupkuru.';
  jSleep('cadir', 'Gece yolun kenarında çadır kurup uyudum. ' + (warm ? (fed ? 'Ateş sıcaktı, karnım toktu.' : 'Ateş yandı ama aç yattım.') : 'Ateşsiz, soğuk bir geceydi.'));
  // yolun gece düşünceleri sırayla, her gece en çok biri (dağların eteğindeki, gölge yenildikten sonra)
  const os = flags.outSeen || (flags.outSeen = {});
  let oi = -1;
  for (let i = 0; i <= Math.min(ch, 3); i++) if (!os[i] && (i !== 3 || flags.bossDead)) { oi = i; break; }
  const outro = oi >= 0 ? (os[oi] = true, CH[oi].outro) : [];
  const wake = { x: camp.at.x - 20, y: camp.at.y + 4 };
  say([['', l], ...outro], () => {
    flags.dayN = dayN() + 1; flags.wakeAt = wake;
    startChapter(ch, false);
    say([['', ['Çadırın brandasından süzülen ışıkla uyandım. Yol beni bekliyor, acelesi yok.',
      'Kuşlar ötüyor. Küllerin arasında hâlâ bir kor parlıyor. Yeni bir gün.',
      'Sabah çiyi çadırı ıslatmış. Kalkıp kemiklerimi esnettim.'][(Math.random() * 3) | 0]]]);
  });
}
function eatMenu() {
  const ready = Object.keys(FOOD).filter(k => FOOD[k].eat && has(k));
  const usable = Object.keys(FOOD).filter(k => FOOD[k].use && has(k));
  if (!ready.length && !usable.length) { toast('Çantamda hazır yiyecek yok. (Mantar, et, patates ateşte pişer.)'); return; }
  const opts = [
    ...ready.map(k => ({ t: FOOD[k].name + ' (' + P.bag[k] + ') +' + FOOD[k].eat, cond: () => P.food < 95, fx: () => { P.bag[k]--; clock += 5; feed(FOOD[k].eat); } })),
    ...usable.map(k => ({ t: FOOD[k].name + ' (' + P.bag[k] + ') · ' + FOOD[k].d.replace(/^Y ile /, ''), fx: FOOD[k].use })),
  ];
  opts.push({ t: 'Vazgeç' });
  say([{ title: 'ÇANTA  ·  Tokluk ' + Math.round(P.food) + (P.food >= 95 ? ' (tok)' : ''), opts }]);
}
function pickShroom(it) {
  picked.add(it.tx + ',' + it.ty); give('mantar', 2); clock += 3;
  sfx(660, 0.08, 'triangle', 880, 0.04); burst(it.x, it.y, '#ff7ac0', 6, 30);
  if (!flags.tip_shroom) { flags.tip_shroom = true; say(TIPS.shroom); }
}
