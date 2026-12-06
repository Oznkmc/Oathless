// Zanaat: yoldan toplanan malzemelerle ateş başında (kamp ateşi ya da kulübenin ocağı) yapılan şeyler.
// Hayatta kalma için değil, yolculuğa ve insanlara hizmet etsin diye: sargı, çay, meşale, atkı, çadır yaması
// ve dostlara verilecek küçük oymalar.

// ---- malzemeler ve yapılan eşyalar (çantada FOOD tablosunu paylaşırlar) ----
Object.assign(FOOD, {
  ot:     { name: 'Şifalı Ot',    d: 'yol kenarında biter · zanaat' },
  tas:    { name: 'Yassı Taş',    d: 'yol kenarında · zanaat' },
  balcik: { name: 'Balçık',       d: 'sümükçüklerden düşer · zanaat' },
  yun:    { name: 'Yün',          d: 'çiftçiden, manavdan · zanaat' },
  deri:   { name: 'Deri',         d: 'çiftçiden, manavdan · zanaat' },
  sargi:  { name: 'Sargı Bezi',   d: 'Y ile kullan · 2 can', use: useSargi },
  cay:    { name: 'Ot Çayı',      d: 'Y ile iç · dinçlik, sıcaklık', use: useCay },
  mesale: { name: 'Meşale',       d: 'Y ile yak · gece 3 saat ışık', use: useMesale },
  atki:   { name: 'Yün Atkı',     d: 'takılı · soğuk daha az yorar' },
  yama:   { name: 'Çadır Yaması', d: 'takılı · yağmurlu gecede çadır damlamaz' },
  kus:    { name: 'Tahta Kuş',    d: 'hediye · birine ver' },
  kolye:  { name: 'Taş Kolye',    d: 'hediye · birine ver' },
});
const MAT_MAX = { ot: 9, tas: 6, balcik: 6, dal: 6 };
const GIFTS = ['kus', 'kolye'];

const CRAFTS = [
  { id: 'sargi',  need: { ot: 2, yun: 1 }, min: 20, line: 'Otları ezip yünün arasına sardım. Ordudaki sıhhiyeci Bran böyle yapardı.' },
  { id: 'cay',    need: { ot: 2 },         min: 15, line: 'Otları kaskımda kaynattım. Buharı yüzüme vurdu, ormanın kokusu çantama doldu.' },
  { id: 'mesale', need: { dal: 1, balcik: 1 }, min: 15, line: 'Dalın ucuna balçığı sıvadım. Balçık kuruyunca yavaş ve uzun yanıyor.' },
  { id: 'atki',   need: { yun: 2 },        min: 60, once: true, line: 'Annem kışları yün örerdi. Ben örmeyi bilmiyorum ama düğüm atmayı biliyorum. Kalın, çirkin, sıcak bir atkı oldu.' },
  { id: 'yama',   need: { deri: 1, yun: 1 }, min: 45, once: true, line: 'Çadırın yırtık köşesine deriyi diktim, kenarlarına yün tıkıştırdım. Artık yağmur içeri giremez.' },
  { id: 'kus',    need: { dal: 2 },        min: 60, line: 'Bıçağımla bir dalı yonttum. Önce bir gövde, sonra kanatlar. Sonunda avucumda küçük bir kuş duruyordu.' },
  { id: 'kolye',  need: { tas: 1, yun: 1 }, min: 45, line: 'Yassı taşı başka bir taşla delene kadar sürttüm. Yünden bir ip ördüm. Basit ama güzel bir kolye.' },
];
const craftNeedText = need => Object.keys(need).map(k => need[k] + ' ' + FOOD[k].name.toLocaleLowerCase('tr-TR')).join(', ');
const hasFire = () => (camp.fire && hasCampSite() && Math.hypot(P.x - campX(), P.y - campY()) < 70) || (typeof nearCabin === 'function' && nearCabin() && cabinDone());

function craftMenu() {
  if (!hasFire()) return toast('Zanaat için bir ateşin başında olmalıyım.', 3);
  const opts = CRAFTS.filter(r => !(r.once && has(r.id))).map(r => ({
    t: FOOD[r.id].name + ' (' + craftNeedText(r.need) + ') · ' + (r.min >= 60 ? r.min / 60 + ' saat' : r.min + ' dk'),
    cond: () => canMake(r.need), fx: () => craft(r) }));
  opts.push({ t: 'Vazgeç' });
  say([{ title: 'ATEŞ BAŞINDA ZANAAT  ·  ' + hhmm(clock), opts }]);
}
function craft(r) {
  for (const k in r.need) P.bag[k] -= r.need[k];
  clock += r.min; give(r.id, 1);
  flags.crafted = (flags.crafted || 0) + 1;
  sfx(523, 0.1, 'triangle', 784, 0.05); burst(P.x, P.y - 8, '#ffcf6b', 10, 40);
  if (!flags['made_' + r.id]) { flags['made_' + r.id] = true; memo('Ateşin başında ilk kez bir ' + FOOD[r.id].name.toLocaleLowerCase('tr-TR') + ' yaptım.'); }
  say([['', r.line], ['', '(' + FOOD[r.id].name + ': ' + FOOD[r.id].d + ')']]);
}

// ---- kullanılan eşyalar ----
function useSargi() {
  if (P.hp >= P.maxHp) return toast('Yaram yok. Sargıyı sonraya saklayayım.', 2);
  P.bag.sargi--; clock += 10; P.hp = Math.min(P.maxHp, P.hp + 2);
  sfx(660, 0.15, 'triangle', 1320, 0.06); burst(P.x, P.y - 8, '#ff3d6e', 8, 40);
  toast('Yarayı sardım. Sızı hafifledi. (+2 can)', 3);
}
function useCay() {
  P.bag.cay--; clock += 10; P.stam = Math.min(100, P.stam + 40); dayFlags.tea = clock + 120;
  sfx(392, 0.15, 'triangle', 523, 0.05);
  toast('Sıcak çay boğazımdan aşağı indi. İçim ısındı. (+40 dinçlik, 2 saat soğuk işlemez)', 4);
}
function useMesale() {
  if (!isNight() && nightAmt() < 0.2) return toast('Gün ışığında meşaleye gerek yok.', 2);
  if (torchOn()) return toast('Meşalem zaten yanıyor.', 2);
  P.bag.mesale--; dayFlags.torch = clock + 180;
  sfx(300, 0.3, 'sawtooth', 900, 0.04); burst(P.x, P.y - 12, '#ffb347', 12, 40);
  toast('Meşaleyi yaktım. Karanlık birkaç adım geri çekildi. (3 saat)', 3);
}
const torchOn = () => dayFlags.torch && clock < dayFlags.torch;
const teaOn = () => dayFlags.tea && clock < dayFlags.tea;

// ---- hediyeler: oymalar insanlara verilir, dostluk artar ----
const GIFT_LINES = {     // kişiye özel teşekkürler (kimlik → hediye → söz)
  lale:   { kus: 'Bir kuş! Kanatları da var! Bunu penceremin önüne koyacağım, her sabah ilk o görecek beni.' },
  meryem: { kolye: 'Gareth de bir keresinde bana taştan bir şey getirmişti. Yıllar oldu... Teşekkür ederim, Alden. Gerçekten.' },
  t3:     { kus: 'Martı mı bu? Değil mi? Olsun, martı sayarım. Fenerin tepesinde böyle kuşlar otururdu, evlat.' },
  agnes:  { kus: 'Wren kuşları severdi. Bunu ahırın kapısına asacağım. Mabel de görsün.' },
  t2:     { kolye: 'Sarayda inci gördüm, altın gördüm. Ama hiçbiri bir yolcunun eliyle delinmiş bir taş kadar dürüst değildi.' },
  bjorn:  { kus: 'Ha! Kuzeyde çocuklara böyle kuşlar oyarız, yolları uzun olsun diye. Şerefine bir bira!' },
  ali:    { kolye: 'Taş mı? Bir çömlekçiye taş getiriyorsun ha? Şaka şaka. Güzel iş. Ellerin bir zanaatkârın elleri.' },
};
const GIFT_DEFAULT = {
  kus: ['Bu... benim için mi? Ne güzel yontmuşsun. Kimse bana böyle bir şey vermemişti.', 'Tahta bir kuş! Rafımın en güzel yeri onun olacak.'],
  kolye: ['Taştan bir kolye... Ellerinle mi yaptın? Hemen takıyorum.', 'Ne kadar zahmet etmişsin. Bunu yolcuların iyiliği diye saklayacağım.'],
};
function giftTalk(n) {
  const held = GIFTS.filter(g => has(g));
  if (!held.length || dayFlags['gift_' + n.id]) return false;
  const last = (flags.gifted || {})[n.id];
  if (last && dayN() - last < 5) return false;           // aynı kişiye sık sık hediye verilmez
  dayFlags['gift_' + n.id] = true;                       // günde bir kez sorulur
  say([{ who: n.name, opts: [
    ...held.map(g => ({ t: FOOD[g].name + ' hediye et', fx: () => giveGift(n, g) })),
    { t: 'Sadece sohbet', fx: () => talkBody(n) },
  ] }], null, n);
  return true;
}
function giveGift(n, g) {
  P.bag[g]--; (flags.gifted || (flags.gifted = {}))[n.id] = dayN();
  const sp = GIFT_LINES[n.id] && GIFT_LINES[n.id][g];
  const line = [n.name, sp || GIFT_DEFAULT[g][(Math.random() * GIFT_DEFAULT[g].length) | 0]];
  addFriend(n, 2);
  memo(tc(n.name) + '\'e kendi ellerimle yaptığım bir ' + FOOD[g].name.toLocaleLowerCase('tr-TR') + ' verdim.');
  say([line, ['', 'Gözleri parladı. Bazen bir hediye, söylenemeyen bir sözün yerini tutar.']], null, n);
}

// ---- yoldaki malzemeler: şifalı otlar ve yassı taşlar (her sabah yeniden) ----
function scatterMats(i) {
  for (const [kind, cnt] of [['herb', 9], ['stone', 4]]) for (let n = 0, tries = 0; n < cnt && tries < 300; tries++) {
    let x, y;
    if (i < 4) {
      const ty = rand(CH[i].end + 8, (i === 0 ? 0 : CH[i - 1].end) - 6);
      x = (roadX(ty) + (Math.random() < 0.5 ? -1 : 1) * rand(2.5, 6)) * T; y = ty * T;
    } else {
      const sg = SEGS[(Math.random() * SEGS.length) | 0], t = Math.random();
      x = (sg.ax + (sg.bx - sg.ax) * t + rand(-5, 5)) * T; y = (sg.ay + (sg.by - sg.ay) * t + rand(-4, 4)) * T;
      if (y > (SH - 290) * T || townEdgeDist(x / T, y / T) < 2) continue;
    }
    if (hitWorld(x, y, 4) || inVillagePx(x, y)) continue;
    pickups.push({ kind, x, y, t: 0 }); n++;
  }
}
const MAT_PICK = { herb: { k: 'ot', txt: '+1 şifalı ot' }, stone: { k: 'tas', txt: '+1 yassı taş' } };
function pickMat(k) {
  const m = MAT_PICK[k.kind];
  if ((P.bag[m.k] || 0) >= MAT_MAX[m.k]) { if (!note) toast('Çantada daha fazla ' + FOOD[m.k].name.toLocaleLowerCase('tr-TR') + ' için yer yok.', 1.5); return false; }
  give(m.k, 1, true); sfx(600, 0.06, 'triangle', 820, 0.04);
  popups.push({ x: k.x, y: k.y - 14, t: 0, text: m.txt });
  if (!flags.tip_mats) { flags.tip_mats = true; say([['', 'Şifalı ot. Annem bunları kurutup tavana asardı.'], ['', '(Malzeme topladın. Kamp ateşinin başında C ya da E → Zanaat: sargı, çay, meşale, atkı, hediyeler.)']]); }
  return true;
}
function drawMat(k) {
  const x = Math.round(k.x), y = Math.round(k.y);
  if (k.kind === 'herb') {
    ctx.fillStyle = '#2f6b3a'; ctx.fillRect(x, y - 5, 1, 5); ctx.fillRect(x - 2, y - 3, 1, 3); ctx.fillRect(x + 2, y - 4, 1, 4);
    ctx.fillStyle = '#7fd48a'; ctx.fillRect(x - 1, y - 6, 3, 1); ctx.fillRect(x - 3, y - 4, 2, 1); ctx.fillRect(x + 2, y - 5, 2, 1);
    ctx.fillStyle = '#f3eaff'; ctx.fillRect(x, y - 7, 1, 1);
  } else {
    ctx.fillStyle = '#4a4560'; ctx.fillRect(x - 3, y - 2, 7, 2);
    ctx.fillStyle = '#9b97b8'; ctx.fillRect(x - 3, y - 3, 6, 2); ctx.fillStyle = '#c9c5e0'; ctx.fillRect(x - 2, y - 3, 3, 1);
  }
}
