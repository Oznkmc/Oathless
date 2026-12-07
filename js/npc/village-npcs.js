// Brynmoor köylüleri, görevler, dükkânlar
// ================== KÖY: NPC, GÖREV, DÜKKAN ==================
const COINS = { boss: 20 };   // canavarlardan sikke düşmez; yalnızca bosslar, en fazla 20
function dropCoins(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = rand(30, 70);
    pickups.push({ kind: 'coin', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0 });
  }
}
function spawnNest() {
  for (let i = 0; i < 5; i++) {
    const b = makeEnemy('bat', NEST.x + rand(-18, 18), NEST.y + rand(-14, 14));
    b.nest = true; b.hx = NEST.x; b.hy = NEST.y; enemies.push(b);
  }
}
function questKill() {
  flags.qk = (flags.qk || 0) + 1;
  if (flags.qk >= 5) { flags.q = 'ready'; say([['', 'Yuva temizlendi. Muhtar Oswin\'e dönmeliyim.']]); }
}

const NPCS = [
  { id: 'elder', name: 'MUHTAR OSWIN', ox: WELL.x + 16, oy: WELL.y + 8, r: 0 },
  { id: 'smith', name: 'DEMİRCİ BRAM', ox: HOUSES[1].x - 6, oy: HOUSES[1].y + 12, r: 0 },
  { id: 'healer', name: 'ŞİFACI ELOWEN', ox: HOUSES[2].x + 4, oy: HOUSES[2].y + 12, r: 0 },
  { id: 'child', name: 'KÜÇÜK PIP', ox: roadPx((VY + 1) * T) + 8, oy: (VY + 1) * T, r: 40 },
  { id: 'v1', name: 'ÇİFTÇİ GODRIC', ox: HOUSES[0].x + 10, oy: HOUSES[0].y + 14, r: 26 },
  { id: 'v2', name: 'DOKUMACI ISOLDE', ox: HOUSES[3].x - 8, oy: HOUSES[3].y + 14, r: 26 },
];
function resetNPCs() { for (const n of NPCS) { n.x = n.ox; n.y = n.oy; n.tx = n.x; n.ty = n.y; n.t = rand(0, 3); n.moving = false; n.talkN = n.talkN || 0; } }
resetNPCs();
function nearestNPC() {
  let best = null, bd = 22;
  for (const n of NPCS) { const d = Math.hypot(n.x - P.x, n.y - P.y); if (d < bd) { bd = d; best = n; } }
  return best;
}
function updateNPCs(dt) {
  updateSheep(dt);
  for (const n of NPCS) {
    n.t -= dt; n.moving = false;
    if (!present(n)) continue;
    if (!n.r || Math.hypot(P.x - n.x, P.y - n.y) < 32) continue;   // gezgine yaklaşınca durup bakarlar
    if (n.t <= 0) { n.tx = n.ox + rand(-n.r, n.r); n.ty = n.oy + rand(-n.r / 2, n.r / 2); n.t = rand(2, 5); }
    const dx = n.tx - n.x, dy = n.ty - n.y, d = Math.hypot(dx, dy), sp = n.id === 'child' ? 28 : 14;
    if (d > 2) { n.moving = true; moveEnt(n, dx / d * sp * dt, dy / d * sp * dt, 3); }
  }
}

const TALK = {
  village: [
    ['', 'Bir köy... Bacalardan duman tütüyor.'],
    ['', 'Ordudan kaçtığımı anlarlarsa beni ele verebilirler. Ama erzakım bitmek üzere.'],
    ['', 'Köylülerle konuşmalıyım. (Birine yaklaş ve E tuşuna bas)'],
  ],
  // muhtar seni ancak hâlini anlatırsan dinler; sonrası bkz. elderMeet()
  elderStory: [
    ['ALDEN', 'Babamı kralın savaşı aldı. Annem kederden öldü. Kız kardeşimi saraya hizmete götürdüler; günlerce sakladım, yine de buldular.'],
    ['ALDEN', 'Beni de ceza diye orduya yazdılar. İstemeden çok kişinin canını yaktım. En yakın dostum bir köyü yakmayı reddetti; onu öldürdüler.'],
    ['ALDEN', 'Bir gece nöbetteyken yürüdüm ve bir daha dönmedim. O orduya bir daha girmeyeceğim. Kimse için kılıç çekmeyeceğim.'],
    ['MUHTAR OSWIN', '...'],
    ['MUHTAR OSWIN', 'Bu köyde de oğlunu o savaşa veren aileler var. Hiçbiri geri dönmedi. Belki onlar da kaçmak istemiştir.'],
    ['MUHTAR OSWIN', 'Sana hemen güvenemem. Ama bir şans verebilirim.'],
    ['MUHTAR OSWIN', 'Doğudaki yuvadan gelen yarasalar her gece ambarlarımıza dadanıyor. O yuvayı temizle; köy de seni o zaman tanır.'],
    ['', '(Yeni görev: Köyün doğusundaki yarasa yuvasını temizle)'],
  ],
  elderDone: [
    ['MUHTAR OSWIN', 'Kanat sesleri kesildi! Ambarlarımız kurtuldu.'],
    ['MUHTAR OSWIN', 'Köy seni konuşuyor, gezgin. Artık bir yabancı değilsin. Yine de o zırhı başka köylerde dikkatli taşı.'],
    ['MUHTAR OSWIN', 'Al, bu muska dedemden kalma. Rüzgâr gibi hafif olursun.'],
    ['', '(+25 sikke · Muhtarın Muskası: daha hızlı yürüyüş, daha sık atılma)'],
  ],
  elder: ['Kuzeydeki kuleden uzak dur derdim... ama sen dinlemezsin, değil mi?', 'Bir gün geri dönersen sofrada yerin hazır, gezgin.'],
  smithMeet: [
    ['DEMİRCİ BRAM', 'Asker kılıcı, ha? Aceleyle dövülmüş, ağzı körelmiş.'],
    ['DEMİRCİ BRAM', 'Getir şunu bileyeyim. Tabii bedava değil. Canavarların düşürdüğü sikkeler burada da geçer.'],
  ],
  smith: ['Örs soğumadan gel, gezgin.', 'İyi çelik, iyi kalp ister. Sende ikisi de var gibi.'],
  healerMeet: [
    ['ŞİFACI ELOWEN', 'Yaraların kötü görünüyor. Otur şuraya, merhem süreyim.'],
    ['', '(Canın tamamen doldu)'],
    ['ŞİFACI ELOWEN', 'Yolda lazım olursa iksirlerim var. Küçük bir bedel karşılığında.'],
  ],
  healer: ['Yine mi yaralandın? Gel bakayım... Tamam, iyileştin.'],
  child: ['Gerçek bir şövalye misin? Kaç ejderha kestin?', 'Annem askerlerden uzak dur diyor. Ama sen iyi birine benziyorsun.',
    'Kuledeki kırmızı ışığı ben de gördüm! Geceleri yanıp sönüyor.', 'Büyüyünce ben de kılıç taşıyacağım. Ama kimseyi incitmeyeceğim.'],
  v1: ['Bu yıl hasat kötü geçti ama ambarda biraz erzak kaldı. Yolcuya satacak kadar.', 'Dün yolda bir sümükçük gördüm. Süpürgeyle kovaladım!',
    'Patatesi közde pişir, gezgin. Yolda en çok o doyurur.'],
  v2gift: [['DOKUMACI ISOLDE', 'Yolun daha uzun, belli. Al şu eti; kocam dün avdan getirdi.'],
    ['DOKUMACI ISOLDE', 'Akşam ateşte kızartırsın. Aç karnına yol yürünmez.'], ['', '(+1 Çiğ Et · kamp ateşinde pişirebilirsin)']],
  v2: ['Ordudan kaçanlar buraya arada bir uğrar. Hiçbiri senin kadar kibar değildi.', 'Dağların ardında bambaşka bir diyar varmış. Ben hiç görmedim.'],
};
const pick = (n, arr) => arr[(n.talkN - 1) % arr.length];
// ---- Brynmoor'un güveni ----
// Köy krallığın askerlerinden çok çekmiş: Valkar zırhlı birine önce kapılarını kapatırlar.
// null: muhtarla hiç konuşmadın · 'wary': konuştun ama hâlini anlatmadın · 'test': anlattın, muhtar bir şans verdi · 'trust': yuvayı temizledin
const BRYN = ['elder', 'smith', 'healer', 'child', 'v1', 'v2'];
const brynT = () => flags.bryn || (flags.met_elder ? (flags.q === 'done' ? 'trust' : 'test') : null);
const WARY = {
  smith: ['Valkar zırhı. Sizin ordunun kılıçlarını bilemem; o kılıçlardan biri bu köye döndü bir kere.', 'Muhtarla konuşmadan örsüme yaklaşma, asker.'],
  healer: ['Yaralısın, görüyorum. Ama geçen kış sizinkiler buradan geçerken benim merhemlerimi de aldılar.', 'Önce muhtar Oswin ne diyecek, onu duyayım.'],
  child: [['', '(Çocuk seni görünce koşup bir evin arkasına saklandı.)'], ['KÜÇÜK PIP', 'Annem askerlerle konuşma dedi!']],
  v1: ['Paran varsa erzak satarım. Ama gözüm üstünde, asker.', 'Al ne alacaksan, sonra yoluna git. Bu köy sizden yeterince çekti.'],
  v2: ['Söyle bakalım, arkandan kaç kişi daha geliyor?', 'Muhtara git. Biz artık kimseye kendiliğimizden güvenmiyoruz.'],
  // Vellmere: kasabada birkaç kişi seni tanıyana dek (townWarm)
  t1: ['Ekmek satarım, asker. Ama alıp kaçarsan peşinden koşacak yaşta değilim, unutma.', 'Paranı tezgâha bırak, ekmeğini al.'],
  t2: ['Çamaşırlarımdan uzak dur. Geçen sefer sizinkiler iplerimi bile söküp gitti.', 'Başka çeşmeye git, asker.'],
  t3: ['Bu bankta kırk yıldır oturuyorum. Kaç asker geçti, saymadım. Hiçbiri durup selam vermedi.', 'Sen de geç git, evlat. Herkes öyle yapar.'],
};
const TOWNF = ['t1', 't2', 't3'];
const TEST = {
  smith: 'Muhtar sana bir şans verdi diyorlar. Ben vermedim henüz. Ama paran peşinse kılıcını bilerim.',
  healer: 'İksir satarım. Ama merhemlerimi köyün çocukları için saklıyorum; kusura bakma.',
  child: 'Muhtar dede seni yarasalara yolladı, değil mi? Gerçekten asker değil misin artık?',
  v2: 'Muhtar sana bir şans vermiş. Görelim bakalım.',
};
function waryTalk(n) {
  const w = WARY[n.id];
  if (n.id === 'child') return say([pick(n, w)]);
  say([[n.name, pick(n, w)]], SHOP_OF[n.id] ? () => openShop(SHOP_OF[n.id]) : null);
}
// hâlini anlatma ya da anlatmama
function elderMeet(n) {
  const story = { t: 'Neden kaçtığımı anlatayım.', next: TALK.elderStory, fx: () => {
    flags.bryn = 'test'; flags.met_elder = true; flags.q = 'active'; flags.qk = 0; spawnNest();
    memo('Brynmoor\'un muhtarı Oswin bana önce düşman gibi baktı. Hâlimi anlattım; bir şans verdi.');
  } };
  const refuse = (t, l) => ({ t, next: [[n.name, l]], fx: () => { flags.bryn = 'wary'; } });
  if (!flags.bryn) {
    say([
      [n.name, 'Dur orada. O zırh... Valkar\'ın askerisin.'],
      [n.name, 'İki yaz önce sizinkiler buradan geçti. Ambarlarımızı boşalttılar, değirmencinin oğlunu da yanlarında götürdüler.'],
      [n.name, 'Söyle: Brynmoor\'da ne arıyorsun?'],
      { who: n.name, opts: [
        { t: 'Artık asker değilim. Ordudan kaçtım.', next: [
          [n.name, 'Kaçak mı? Kaçaklar da acıkır. Aç adam da yağmalar.'],
          [n.name, 'Neden kaçtın? Doğruyu söyle.'],
          { who: n.name, opts: [story, refuse('Bu seni ilgilendirmez.', 'O hâlde erzakını Godric\'ten al ve karanlık çökmeden köyümden çık.')] },
        ] },
        refuse('Yalnızca erzak almaya geldim. Kimseye zararım yok.', 'Godric satar. Al ve git. Bu köyde Valkar zırhına kimse güvenmez.'),
      ] },
    ], null, n);
  } else {
    say([
      [n.name, 'Hâlâ buradasın, asker.'],
      { who: n.name, opts: [story, refuse('Gidiyorum.', 'İyi. Yolun açık olsun... köyümüzden uzakta.')] },
    ], null, n);
  }
}
function talk(n) {
  n.talkN++; clock += 5;
  const bt = BRYN.includes(n.id) ? brynT() : TOWNF.includes(n.id) ? (townWarm() ? 'trust' : 'wary') : 'trust';
  if (bt === null || bt === 'wary') return n.id === 'elder' ? elderMeet(n) : waryTalk(n);
  if (!thawed(n)) return talkBody(n);       // Vellmere'de ilk şüpheli karşılaşma
  if (carryTalk(n)) return;
  if (cabinTalk(n)) return;                 // kulübe için malzeme sorulabilir
  if (giftTalk(n)) return;                  // elle yapılmış bir hediye verilebilir
  if (rumorTalk(n)) return;                 // krallıktan bir söylenti
  talkBody(n);
}
function talkBody(n) {
  if (n.evTalk) return n.evTalk(n);
  if (n.beats) return talkFriend(n);
  const F = flags;
  if (n.id === 'elder') {
    if (F.q === 'active') say([[n.name, 'Yuva doğuda, ağaçların dibinde. ' + (5 - (F.qk || 0)) + ' yarasa daha kaldı. Dikkatli ol.']]);
    else if (F.q === 'ready') {
      F.q = 'done'; F.bryn = 'trust';
      say(TALK.elderDone, () => { P.gold += 25; P.dashMax *= 0.8; P.spd *= 1.05; burst(P.x, P.y - 8, '#ffe14f', 20, 70); sfx(784, 0.3, 'triangle', 1568, 0.06); });
    } else say([[n.name, pick(n, TALK.elder)]]);
  } else if (brynT() === 'test' && TEST[n.id]) {          // muhtar şans verdi ama köy henüz ısınmadı
    const shopId = n.id === 'smith' ? 'smith' : n.id === 'healer' ? 'healer' : null;
    say([[n.name, TEST[n.id]]], shopId ? () => openShop(shopId) : null);
  } else if (n.id === 'smith') {
    if (!F.met_smith) { F.met_smith = true; say(TALK.smithMeet, () => openShop('smith')); }
    else say([[n.name, pick(n, TALK.smith)]], () => openShop('smith'));
  } else if (n.id === 'healer') {
    // köy güvendikten sonra bile yaraları günde bir kez, karşılıksız sarar
    const heal = () => { P.hp = P.maxHp; dayFlags.healed = true; sfx(660, 0.25, 'triangle', 990, 0.05); burst(P.x, P.y - 8, '#8fd4a0', 12, 50); };
    if (!F.met_healer) { F.met_healer = true; heal(); say(TALK.healerMeet, () => openShop('healer')); }
    else if (P.hp < P.maxHp && !dayFlags.healed) { heal(); say([[n.name, pick(n, TALK.healer)]], () => openShop('healer')); }
    else say([[n.name, P.hp < P.maxHp ? 'Bugün merhemimden payını aldın. Gerisi iksirle, ya da dinlenerek.' : 'Yaran yok, şükür. İksir lazım mı?']], () => openShop('healer'));
  } else if (n.id === 'v2' && !F.gift_v2) { F.gift_v2 = true; say(TALK.v2gift, () => give('et', 1)); }
  else say([[n.name, pick(n, TALK[n.id])]], SHOP_OF[n.id] ? () => openShop(SHOP_OF[n.id]) : null);
}
const SHOP_OF = { v1: 'farm', t1: 'firin' };

const SHOPS = {
  smith: { title: 'DEMİRCİ BRAM', items: [
    { name: 'Kılıç Bileme', desc: '+1 kılıç hasarı (en fazla ' + MAX_DMG + ')', price: () => 12 + 10 * (flags.buyDmg || 0),
      can: () => P.dmg < MAX_DMG, no: 'Bu kılıç bundan keskin olmaz.',
      buy: () => { P.dmg++; flags.buyDmg = (flags.buyDmg || 0) + 1; } },
    { name: 'Zırh Yaması', desc: '+1 can kalbi (en fazla ' + MAX_HP + ')', price: () => 15 + 10 * (flags.buyHp || 0),
      can: () => P.maxHp < MAX_HP, no: 'Zırhında yamayacak yer kalmadı.',
      buy: () => { P.maxHp++; P.hp++; flags.buyHp = (flags.buyHp || 0) + 1; } },
  ] },
  healer: { title: 'ŞİFACI ELOWEN', items: [
    { name: 'Şifa İksiri', desc: '2 can yeniler · Q ile iç · en fazla 3', price: () => 6,
      can: () => P.pot < 3, no: 'Çantanda yer yok (en fazla 3 iksir).', buy: () => { P.pot++; } },
  ] },
};
SHOPS.farm = { title: 'ÇİFTÇİ GODRIC · ERZAK', items: [
  { name: 'Kuru Ekmek', desc: 'hemen yenir · +18 tokluk (Y)', price: () => 2, buy: () => give('ekmek', 1, true) },
  { name: 'Patates', desc: 'ateşte pişer · +25 tokluk', price: () => 1, buy: () => give('patates', 1, true) },
  { name: 'Peynir', desc: 'hemen yenir · +22 tokluk (Y)', price: () => 3, buy: () => give('peynir', 1, true) },
  { name: 'Yün', desc: 'zanaat: sargı, atkı, kolye', price: () => 2, buy: () => give('yun', 1, true) },
  { name: 'Deri', desc: 'zanaat: çadır yaması', price: () => 4, buy: () => give('deri', 1, true) },
] };
SHOPS.firin = { title: 'FIRINCI BARNABY', items: [
  { name: 'Taze Ekmek', desc: 'hemen yenir · +18 tokluk (Y)', price: () => 2, buy: () => give('ekmek', 1, true) },
] };
function openShop(id) {
  const h = SHOP_HOURS[id];
  if (h && (hourNow() < h[0] || hourNow() >= h[1])) { say([[SHOPS[id].title, SHOP_CLOSED[id] + ' (' + h[0] + ':00-' + h[1] + ':00 arası açık)']]); return; }
  shop = SHOPS[id]; shopMsg = ''; state = 'shop'; }
