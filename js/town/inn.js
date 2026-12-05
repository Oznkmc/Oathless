// Handa günlerce kalmak, içkiler
// =====================================================================
//  KASABADA YAŞAMAK — handa gün gün kalmak, meyhane, oyunlar, işler, uzun hikâyeler
// =====================================================================
const FR = id => NPCS.find(n => n.id === id);
const FIRST = { meryem: 'Rowena', t1: 'Barnaby', t3: 'Edmund' };
function wakeInTown() {
  flags.dayN = dayN() + 1; flags.tday = (flags.tday || 1) + 1; flags.wakeAt = 'inn';
  const newSeason = seasonDay(dayN()) === 1;
  startChapter(ch, false);
  const L = { clear: ['Vellmere\'de yeni bir sabah. Fırından taze ekmek kokusu geliyor.', 'Güneş çatıların üstünden yükseliyor. Çeşmenin başında şimdiden kadınlar toplanmış.',
      'Horozlar ötüyor, pazarcılar tezgâh kuruyor. Bugün acelem yok.', 'Pencereden sızan ışık yüzümü ısıttı. Bir gün daha. Sadece bir gün daha.'],
    cloud: ['Gökyüzü kurşuni. Kasaba bugün biraz daha sessiz.'], rain: ['Damlar tıkırdıyor. Bugün yağmur yağacak gibi.'],
    snow: ['Pencereyi açtım: soğuk, beyaz bir sabah. Çocukların sesi şimdiden sokakta.'] }[flags.weather.type];
  const lines = [['', L[(Math.random() * L.length) | 0]]];
  if (flags.hangover) { flags.hangover = false; P.stam = 60; lines.push(['', 'Başım zonkluyor. Dün geceki son kadeh fazlaymış. (Dinçliğin düşük başladı)']); }
  say(newSeason ? [...SEASON_MSG[seasonOf(dayN())], ...lines] : lines);
}
const NIGHT_INN = ['Aşağıdan gülüşmeler, zar sesleri geliyor. Gözlerim kapanırken gülümsüyordum.',
  'Yağmurun çatıdaki sesi beni bir çocuk gibi uyuttu.', 'Bu gece rüyamda borazan duymadım. Sadece çeşmenin sesi vardı.',
  'Battaniye kalın, yastık yumuşak. Ordudaki çadırları düşündüm, sonra düşünmeyi bıraktım.'];
function innMenu(n) {
  const late = clock >= 17 * 60;
  say([{ who: n.name, opts: [
    { t: 'Bir maşrapa bira (2 sikke)', cond: () => P.gold >= 2, fx: () => drink('bira') },
    { t: 'Bir kadeh viski (4 sikke)', cond: () => P.gold >= 4, fx: () => drink('viski') },
    { t: late ? 'Çorba iç, oda tut ve uyu (5 sikke)' : 'Oda tut (odalar 17:00\'de hazır)', cond: () => late && P.gold >= 5, fx: () => sleepAtInn(true) },
    { t: late ? 'Ahırda uyu (bedava)' : 'Ahırda uyu (akşam)', cond: () => late, fx: () => sleepAtInn(false) },
    { t: 'Sadece selam vermeye geldim' },
  ] }], null, n);
}
// ---- içki ----
const DRINK = {
  bira: { p: 2, a: 0.35, f: 6, L: ['Köpüklü, acı ve soğuk. Ordudaki ekşi biradan bin kat iyi.', 'Bjorn masasından bağırdı: "Şerefe, yabancı!" Maşrapamı kaldırdım.',
    'Biranın köpüğü bıyığımda kaldı. Hob kahkahayı bastı.'] },
  viski: { p: 4, a: 0.6, f: 0, L: ['Boğazımı yaktı, sonra midemi ısıttı. Rowena "Kuzey viskisi," dedi, "dağ kadar sert."',
    'Bir yudum aldım ve bir an gözlerim doldu. Viskiden mi, başka bir şeyden mi, bilmiyorum.'] },
};
function drink(kind) {
  const d = DRINK[kind];
  P.gold -= d.p; P.drunk = (P.drunk || 0) + d.a; P.food = Math.min(100, P.food + d.f); clock += 15;
  sfx(300, 0.2, 'triangle', 200, 0.04);
  const lines = [['', d.L[(Math.random() * d.L.length) | 0]]];
  if (P.drunk > 1.6) {
    say([...lines, ['', 'Masa dönüyor... Hayır, ben dönüyorum.'], ['HANCI ROWENA', 'Tamam şövalye, bu gecelik bu kadar. Hadi bakalım, ahıra.'],
      ['', 'Gerisini hatırlamıyorum.']], () => { P.drunk = 0; flags.hangover = true; jSleep('ahir', 'Meyhanede fazla kaçırdım. Ahırda uyanmışım, nasıl gittiğimi hatırlamıyorum.'); flags.night = { fed: P.food >= 40, warm: true }; wakeInTown(); });
    return;
  }
  if (P.drunk > 1.1) lines.push(['', '(Başın dönüyor. Adımların yalpalayacak.)']);
  else if (P.drunk > 0.5) lines.push(['', '(İçin ısındı. Soğuk sana bir süre işlemez.)']);
  say(lines);
}
