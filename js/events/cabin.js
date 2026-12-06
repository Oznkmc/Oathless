// Kayıkçı Wynn'in kulübesi — günler süren, dostların yardımıyla yapılan onarım
// =====================================================================
//  Taş Köprü yapılmadan önce insanları nehrin karşısına Kayıkçı Wynn geçirirmiş.
//  Köprü gelince kimse kayıkçıya ihtiyaç duymamış; kulübe yıllarca çürümüş.
//  Alden onu kendine ev yapmak için değil, yoldan geçenler için onarır.
//  Her gün en fazla bir aşama. Malzemeyi Vellmere'deki dostlar verir.
// =====================================================================
const CABIN = { x: (RX0 - 9) * T, y: (SH - 405.4) * T };
const STONES = { x: (RX0 - 6.5) * T, y: (SH - 418.6) * T };            // nehir kıyısında yassı taşlar
// köprü yolundan kulübeye inen patika
{
  const p = spline([[RX0 + 0.5, SH - 401], [RX0 - 3, SH - 403], [RX0 - 6, SH - 404.6], [RX0 - 8.6, SH - 405.2]], 6);
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, ay] = p[i], [bx, by] = p[i + 1];
    SEGS.push({ ax, ay, bx, by, w: 0.75, x0: Math.min(ax, bx), x1: Math.max(ax, bx), y0: Math.min(ay, by), y1: Math.max(ay, by) });
  }
  CLEAR.push({ tx: CABIN.x / T, ty: CABIN.y / T - 1, r: 4.6 }, { tx: STONES.x / T, ty: STONES.y / T, r: 2.4 });
  SIGNS.push({ x: (RX0 - 1.4) * T, y: (SH - 400.2) * T, lines: [['TABELA', '← Kayıkçının Kulübesi'], ['', 'Tabelanın harfleri silinmeye yüz tutmuş. Biri yıllar önce yazmış.']] });
}
const cab = () => flags.cabin || (flags.cabin = { st: -1 });
const cabinDone = () => cab().st >= CABIN_STEPS.length;
// onarım aşamaları: kimden ne gerekir, kaç saat sürer
const CABIN_STEPS = [
  { name: 'İçeriyi temizle', h: 2, item: null },
  { name: 'Çatıyı onar', h: 3, item: 'kiremit', from: 'ali', where: 'Çömlekçi Tobin kiremit yapabilir.' },
  { name: 'Yeni kapıyı tak', h: 2, item: 'kapı', from: 'bjorn', where: 'Kuzeyli Bjorn\'un çam tahtaları var. Meyhane bahçesinde, öğleden sonra.' },
  { name: 'Ocağı ve bacayı ör', h: 3, item: 'taş', from: 't3', where: 'Yaşlı Edmund ocak örmeyi bilir. Taşları nehir kıyısından toplamalıyım.' },
  { name: 'Yatağı hazırla', h: 1, item: 'battaniye', from: 'meryem', where: 'Rowena\'nın handa fazladan battaniyesi olabilir.' },
];
const CABIN_DONE_T = ['Wynn\'in küreği', 'Tobin\'in kiremitleri', 'Bjorn\'un kapısı', 'Edmund ve Kayıkçı Wynn', 'Gareth\'in battaniyesi', 'Kapı kilitli değil'];
const CABIN_TALES = [
  [['', 'Çürümüş tahtaları, kırık çömlekleri dışarı taşıdım. Köşede, örümcek ağlarının altında eski bir kürek buldum.'],
   ['', 'Kürek sapının üstü çentiklerle dolu. Yüzlerce çentik. Her biri nehrin karşısına geçirilen bir yolcu olmalı.'],
   ['', 'Kapının üstündeki tahtaya biri adını kazımış: WYNN.'],
   ['', 'Burası benim evim değil. Ama yorulmuş biri bir gece başını sokabilsin diye ayağa kaldırabilirim.']],
  [['ÇÖMLEKÇİ TOBIN', 'Al bakalım, otuz kiremit. Fırından yeni çıktı, hâlâ sıcak.'],
   ['', 'Çatıya çıkıp çürük tahtaları söktüm, kiremitleri tek tek dizdim. Akşam yağmur yağsa içerisi kuru kalacak.'],
   ['ÇÖMLEKÇİ TOBIN', 'Birini Rowena\'nın testisinin çamurundan yaptım. Hangisi olduğunu söylemeyeceğim.']],
  [['KUZEYLİ BJORN', 'Kuzey çamı! Bin yıl dayanır. Benim kalbim gibi, ha ha!'],
   ['', 'Bjorn kapıyı tek başına omuzlayıp getirdi. Menteşeleri birlikte taktık.'],
   ['KUZEYLİ BJORN', 'Bir kapı, içeridekini korumak için değil, dışarıdakini davet etmek içindir. Babam öyle derdi.']],
  [['YAŞLI EDMUND', 'Wynn... Vellmere\'ye ilk geldiğim kış beni nehrin karşısına o geçirdi. Ayaklarım kanıyordu, cebimde tek bakır yoktu.'],
   ['YAŞLI EDMUND', '"Parayı boş ver," dedi. "Bir gün sen de birini karşıya geçirirsin." Kırk yıl oldu, hâlâ borçluyum.'],
   ['', 'Edmund\'un dediği gibi taşları kuru dizdim, aralarına kil çektim. Baca dumanı ilk seferde çekti.'],
   ['YAŞLI EDMUND', 'Belki sen ödersin onun borcunu, evlat. Benim yerime.']],
  [['HANCI ROWENA', 'Bu battaniye Gareth\'indi. Yıllardır sandıkta duruyor.'],
   ['HANCI ROWENA', 'Bir yolcuyu ısıtsın. O da bunu isterdi. Hayır, itiraz etme.'],
   ['', 'Battaniyeyi ocağın yanındaki yatağa serdim. Kulübe ilk kez bir ev gibi kokuyordu: duman, çam ve yün.']],
  [['', 'Bıçağımla kapıya yazdım: "YOLCULAR İÇİN. KAPI KİLİTLİ DEĞİL."'],
   ['', 'Elsbeth\'in mektubunu düşündüm. Onlar da kapılarını hiç kilitlememişti.'],
   ['', 'Burası benim evim değil. Yarın yine yola çıkacağım. Ama yorulduğumda dönebileceğim bir yer var artık.'],
   ['', 'Ve benden sonra gelen biri, kim olursa olsun, burada ateşi yanık bulacak.']],
];
// ---- kulübenin kendisi ----
PROPS.push({ id: 'wynn', x: CABIN.x, y: CABIN.y, draw: (x, y) => drawCabin(x, y), act: actCabin },
  { id: 'taslar', x: STONES.x, y: STONES.y, draw: drawStones, act: actStones });
PLACES.push({ id: 'wynn', name: 'Kayıkçının Kulübesi', test: () => nearPx(CABIN, 80), m: 'Nehrin kıyısında, yıkılmaya yüz tutmuş bir kayıkçı kulübesi buldum.' });
function actCabin() {
  const c = cab();
  if (c.st < 0) {
    c.st = 0;
    return say([['', 'Nehrin kıyısında yıkılmaya yüz tutmuş bir kulübe. Çatısı çökmüş, kapısı tek menteşeyle sallanıyor.'],
      ['', 'Bacanın taşları yere saçılmış. Yine de duvarlar sağlam. Biri bunu bir zamanlar özenle yapmış.'],
      ['', 'Taş Köprü yapılmadan önce burada bir kayıkçı yaşarmış, insanları karşıya geçirirmiş. Köprü gelince kimse ona ihtiyaç duymamış.'],
      ['', 'Belki... belki onu yeniden ayağa kaldırabilirim. Kendim için değil. Yoldan geçen yorgun biri için.'],
      ['', '(Kulübe onarımı başladı. Her gün bir iş yapabilirsin. Gezginin Defteri\'nde ilerlemeyi görürsün.)']]);
  }
  if (cabinDone()) return cabinHome();
  const s = CABIN_STEPS[c.st], ready = !s.item || (c.has && c.has[s.item]);
  const opts = [];
  if (ready) opts.push({ t: s.name + ' (' + s.h + ' saat)', cond: () => !dayFlags.cabinWork && clock + s.h * 60 <= 20 * 60 && P.stam >= 25, fx: cabinWork });
  opts.push({ t: 'Kulübeye bakıp yola devam et' });
  const why = !ready ? s.where : dayFlags.cabinWork ? 'Bugün yeterince çalıştım. Yarın devam ederim.'
    : clock + s.h * 60 > 20 * 60 ? 'Bu iş için hava kararmadan yeterli vaktim yok. Yarın sabah gelirim.'
    : P.stam < 25 ? 'Çok yorgunum. Önce biraz dinlenmeliyim.' : 'Sıradaki iş: ' + s.name.toLocaleLowerCase('tr-TR') + '.';
  say([['', 'Wynn\'in kulübesi · ' + c.st + '/' + CABIN_STEPS.length + ' iş bitti. ' + why], { title: 'KAYIKÇININ KULÜBESİ', opts }]);
}
function cabinWork() {
  const c = cab(), s = CABIN_STEPS[c.st], k = c.st;
  clock += s.h * 60; P.stam = Math.max(0, P.stam - 25); P.food = Math.max(0, P.food - 8); dayFlags.cabinWork = true;
  if (s.item) delete c.has[s.item];
  c.st++;
  sfx(260, 0.12, 'square', 180, 0.05); burst(CABIN.x, CABIN.y - 20, '#c9b3f0', 18, 60); shake = 0.15;
  story('cab:' + k, k === 0 ? 'ALDEN' : s.from === 't3' ? 'YAŞLI EDMUND' : NPCS.find(n => n.id === s.from).name, CABIN_DONE_T[k]);
  memo(['Kayıkçının kulübesini temizledim. Kürekte yüzlerce çentik vardı.', 'Kulübenin çatısını Tobin\'in kiremitleriyle onardım.',
    'Bjorn\'la kulübeye yeni bir kapı taktık.', 'Kulübenin ocağını ve bacasını ördüm. Duman ilk seferde çekti.',
    'Rowena\'nın verdiği battaniyeyi kulübedeki yatağa serdim.'][k]);
  const L = cabinTaleLines(k);
  if (cabinDone()) {
    story('cab:5', 'ALDEN', CABIN_DONE_T[5]); memo('Kulübenin kapısına yazdım: "Yolcular için. Kapı kilitli değil."');
    return say([...L, ...CABIN_TALES[5], ['', '(Kulübe tamamlandı. Artık burada uyuyabilir, ocakta yemek pişirebilirsin.)']]);
  }
  say([...L, ['', '(' + c.st + '/' + CABIN_STEPS.length + ' · Sıradaki: ' + CABIN_STEPS[c.st].name.toLocaleLowerCase('tr-TR') + '. ' + (CABIN_STEPS[c.st].where || '') + ')']]);
}
// malzemeyi getiren dostun sözleri yalnızca o aşama bitince anlatılır; hikâye sayfasında da öyle okunur
const cabinTaleLines = k => CABIN_TALES[k];
function cabinHome() {
  const late = clock >= 17 * 60;
  say([{ title: 'WYNN\'İN KULÜBESİ  ·  ' + hhmm(clock), opts: [
    { t: 'Ocakta yemek pişir', fx: cookMenu },
    { t: 'Ocak başında zanaat', fx: craftMenu },
    { t: late ? 'Ocağı yak ve uyu' : 'Uyumak için erken (17:00\'den sonra)', cond: () => late, fx: sleepCabin },
    { t: 'Kapıdaki yazıya bak', next: [['', '"YOLCULAR İÇİN. KAPI KİLİTLİ DEĞİL." Altına başka biri de bir şey kazımış: "Teşekkürler. — T."']] },
    { t: 'Yola devam et' },
  ] }]);
}
function sleepCabin() {
  const fed = P.food >= 40;
  flags.night = { fed, warm: true };
  jSleep('kulube', 'Gece Wynn\'in kulübesinde, ocağın başında, Gareth\'in battaniyesine sarılıp uyudum.');
  const L = ['Ocak çıtırdıyor. Nehrin sesi kulübenin duvarlarından süzülüyor.', 'Kürekteki çentikleri saydım. Bin yüz on dört. Sonra uyuyakaldım.',
    'Battaniye yün ve duman kokuyor. Bir an Rowena\'nın Gareth\'ini düşündüm.'];
  say([['', L[(Math.random() * L.length) | 0]], ...(fed ? [] : [['', 'Midem guruldadı ama ocağın sıcağı her şeyi unutturdu.']])], () => {
    flags.dayN = dayN() + 1; flags.wakeAt = { x: CABIN.x, y: CABIN.y + 14 };
    startChapter(ch, false);
    say([['', ['Pencereden giren ışıkla uyandım. Nehir sabah sisinin altında akıyor.', 'Ocakta hâlâ közler var. Kapıyı kilitlemeden çıktım.',
      'Bir kuş çatıda, Tobin\'in kiremitlerinin üstünde ötüyor.'][(Math.random() * 3) | 0]]]);
  });
}
// ---- nehir taşları ----
function actStones() {
  const c = cab();
  if (c.st !== 3 || !c.told) return say([['', 'Nehrin kıyısında, suyun yıllarca yuvarladığı yassı taşlar. Güzel taşlar.']]);
  if (c.has && c.has['taş']) return say([['', 'Yeterince taşım var. Kulübeye götürmeliyim.']]);
  say([{ title: 'NEHİR KIYISI', opts: [
    { t: 'Ocak için yassı taş topla (1 saat)', fx: () => { clock += 60; P.stam = Math.max(0, P.stam - 10); (c.has || (c.has = {}))['taş'] = 1;
      say([['', 'Soğuk suya girip en yassı, en düzgün taşları seçtim. Edmund\'un dediği gibi: ateşi tutacak taş, suyun yonttuğu taştır.'], ['', '(Taşları aldın. Kulübeye götür.)']]); } },
    { t: 'Sonra' },
  ] }]);
}
// ---- dostlar malzeme verir: konuşunca sohbetten önce kulübe sorulabilir ----
function cabinTalk(n) {
  const c = flags.cabin;
  if (!c || c.st < 0 || cabinDone()) return false;
  const s = CABIN_STEPS[c.st];
  if (!s.item || s.from !== n.id || (c.has && c.has[s.item])) return false;
  const go = (lines, give) => say(lines, give ? () => { give(); } : null, n);
  const chat = { t: 'Sadece sohbet', fx: () => talkBody(n) };
  const ask = (t, fx, cond) => { say([{ who: n.name, opts: [{ t, fx, cond }, chat] }], null, n); return true; };
  const got = item => { (c.has || (c.has = {}))[item] = 1; addFriend(n, 1); };
  if (n.id === 'ali') {
    if (c.kiremit && dayN() >= c.kiremit) return ask('Kiremitler hazır mı?', () => { got('kiremit'); go([[n.name, 'Hazır! Otuz tane, fırından yeni çıktı. Kulübeye ben taşıtırım, sen çatıya çık yeter.'], ['', '(Kiremitler kulübede seni bekliyor.)']]); });
    if (c.kiremit) return ask('Kiremitler ne durumda?', () => go([[n.name, 'Fırında, sabır! Kil acele etmeyi sevmez. Yarın gel.']]));
    return ask('Kayıkçının kulübesi için kiremit yapar mısın? (5 sikke)', () => {
      P.gold -= 5; c.kiremit = dayN() + 1;
      go([[n.name, 'Wynn\'in kulübesi mi? Çocukken o kulübenin önünde balık tutardım...'], [n.name, 'Tamam. Yarına kadar fırından çıkarırım. Parayı da sadece kil için alıyorum, bil.']]);
    }, () => P.gold >= 5);
  }
  if (n.id === 'bjorn') return ask('Kulübe için kapı tahtası lazım (ona bir bira ısmarla: 2 sikke)', () => {
    P.gold -= 2; got('kapı');
    go([[n.name, 'Bira mı? Kapı mı? İkisi de olur! Ha ha!'], [n.name, 'Kuzeyden getirdiğim çam tahtalarım var, ahırda yatıyor. Hemen kulübeye taşırım, sen menteşeleri hazırla.'],
      ['', '(Kapı tahtaları kulübede seni bekleyecek.)']]);
  }, () => P.gold >= 2);
  if (n.id === 't3') {
    if (c.told) return false;
    return ask('Kulübeye ocak örmek istiyorum. Nasıl yapılır?', () => { c.told = true; addFriend(n, 1);
      go([[n.name, 'Ocak mı? Ben bir deniz fenerinde büyüdüm evlat, taşla ateşi bilirim.'], [n.name, 'Nehir taşı topla. Yassı olsun, suyun yonttuğu olsun. Kuru diz, aralarına kil çek. Duman kendi yolunu bulur.'],
        [n.name, 'Hangi kulübe dedin? ...Wynn\'inki mi? Taşları getir, sonra sana bir şey anlatacağım.'], ['', '(Nehir kıyısındaki taşlardan topla, kulübeye götür.)']]); });
  }
  if (n.id === 'meryem') return ask('Kulübe için eski bir battaniyen var mı?', () => { got('battaniye');
    go([[n.name, 'Battaniye mi? Bekle...'], ['', 'Rowena tezgâhın altındaki sandığı açtı. Uzun bir süre içine baktı.'], [n.name, 'Al. Kulübeye bıraktığında anlatırım.'], ['', '(Battaniyeyi aldın.)']]); });
  return false;
}
// kulübe bitince etrafı güvenli: geceleri canavar gelmez
const nearCabin = (r = 110) => cabinDone() && Math.hypot(P.x - CABIN.x, P.y - CABIN.y) < r;
// ---- çizim ----
function drawStones(x, y) {
  x = Math.round(x); y = Math.round(y);
  for (const [dx, dy, w] of [[-8, 0, 6], [-1, -2, 5], [5, 1, 7], [-4, 3, 4], [2, 4, 5]]) {
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + dx - 1, y + dy - 2, w + 2, 4);
    ctx.fillStyle = '#8a82ac'; ctx.fillRect(x + dx, y + dy - 1, w, 2); ctx.fillStyle = '#b8b0d8'; ctx.fillRect(x + dx, y + dy - 1, w - 1, 1);
  }
}
function drawCabin(x, y) {
  const st = cab().st, done = cabinDone(), dark = '#1a0f2e';
  x = Math.round(x); y = Math.round(y);
  // baca
  if (st >= 4) {
    ctx.fillStyle = dark; ctx.fillRect(x + 9, y - 44, 9, 18); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x + 10, y - 43, 7, 16);
    ctx.fillStyle = '#5e5080'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 10 + (i % 2) * 3, y - 41 + i * 4, 4, 1);
    if (done) for (let i = 0; i < 4; i++) {                              // duman
      const t = (time * 0.6 + i * 0.25) % 1, sx = x + 13 + Math.sin(time * 1.3 + i * 2) * 3 + t * 5, sy = y - 46 - t * 20;
      ctx.globalAlpha = 0.5 * (1 - t); ctx.fillStyle = '#c9c3e6'; ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3); ctx.globalAlpha = 1;
    }
  } else { ctx.fillStyle = dark; ctx.fillRect(x + 9, y - 34, 9, 8); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x + 10, y - 33, 3, 7); ctx.fillRect(x + 14, y - 31, 3, 5); }
  // duvarlar (kütük)
  ctx.fillStyle = dark; ctx.fillRect(x - 19, y - 26, 38, 21);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#6b4a3a' : '#7a5646'; ctx.fillRect(x - 18, y - 25 + i * 4, 36, 4); ctx.fillStyle = '#4f3529'; ctx.fillRect(x - 18, y - 22 + i * 4, 36, 1); }
  // taş temel
  ctx.fillStyle = dark; ctx.fillRect(x - 20, y - 6, 40, 6); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 19, y - 5, 38, 4);
  ctx.fillStyle = '#5e5080'; for (let i = -18; i < 18; i += 6) ctx.fillRect(x + i, y - 5, 1, 4);
  // çatı
  for (let r = 0; r < 6; r++) {
    const w = 26 + r * 4, ry = y - 38 + r * 2.4;
    ctx.fillStyle = dark; ctx.fillRect(x - w / 2 - 1, Math.round(ry) - 1, w + 2, 4);
    ctx.fillStyle = st >= 2 ? (r % 2 ? '#a8503e' : '#c0603f') : (r % 2 ? '#4f3529' : '#5b3f30'); ctx.fillRect(x - w / 2, Math.round(ry), w, 3);
  }
  if (st < 2) {                                                          // çökmüş çatı: delikler
    ctx.fillStyle = '#160a26'; ctx.fillRect(x - 10, y - 33, 7, 5); ctx.fillRect(x + 3, y - 30, 9, 4); ctx.fillRect(x - 15, y - 27, 5, 2);
    ctx.fillStyle = '#4f3529'; ctx.fillRect(x - 9, y - 34, 1, 7); ctx.fillRect(x + 6, y - 31, 1, 6);
  }
  // pencere
  const night = isNight() || clock < 6 * 60;
  ctx.fillStyle = dark; ctx.fillRect(x - 15, y - 19, 8, 7);
  ctx.fillStyle = done ? (night || duskTint() > 0.3 ? '#ffcf6b' : '#3a2a85') : '#160a26'; ctx.fillRect(x - 14, y - 18, 6, 5);
  ctx.fillStyle = dark; ctx.fillRect(x - 11, y - 18, 1, 5); ctx.fillRect(x - 14, y - 16, 6, 1);
  if (done) { ctx.fillStyle = '#ff7ac0'; ctx.fillRect(x - 15, y - 12, 2, 1); ctx.fillRect(x - 12, y - 12, 2, 1); ctx.fillStyle = '#ffe14f'; ctx.fillRect(x - 9, y - 12, 2, 1); }
  // kapı
  ctx.fillStyle = '#160a26'; ctx.fillRect(x - 4, y - 18, 9, 13);
  if (st >= 3) {
    ctx.fillStyle = '#a87c60'; ctx.fillRect(x - 3, y - 17, 7, 12); ctx.fillStyle = '#86604c'; ctx.fillRect(x, y - 17, 1, 12);
    ctx.fillStyle = '#ffe14f'; ctx.fillRect(x + 2, y - 11, 1, 1);
    if (done) { ctx.fillStyle = '#e2d6f7'; ctx.fillRect(x - 2, y - 15, 5, 2); }
  } else { ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x + 4, y - 17, 3, 11); ctx.fillStyle = '#4f3529'; ctx.fillRect(x + 6, y - 15, 1, 9); }
  // önündeki enkaz / temizlenince kürek
  if (st < 1) { ctx.fillStyle = '#4f3529'; ctx.fillRect(x - 14, y - 2, 9, 2); ctx.fillRect(x + 6, y - 1, 11, 2); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 3, y, 4, 2); }
  else { ctx.fillStyle = dark; ctx.fillRect(x + 20, y - 24, 3, 22); ctx.fillStyle = '#a87c60'; ctx.fillRect(x + 21, y - 23, 1, 16); ctx.fillRect(x + 20, y - 8, 3, 6); }
}
