// Kasaba işleri: süt ve su taşımak
// ---- işler: süt ve su taşımak ----
const MILK_THANKS = {
  meryem: 'Agnes\'in sütü! Çorbaya bundan katınca tadı başka olur. Sağ ol, Alden.',
  t1: 'Süt geldi mi? Tamam, tatlı çörekler bugün yetişecek. Al, ısırmalık bir parça.',
  t3: 'Ah, sıcak süt... Ada da her sabah bana süt getirirdi. Teşekkür ederim, evlat.',
};
const AGNES_STORY = [
  [['SÜTÇÜ AGNES', 'Mabel\'i babamdan miras aldım. Babam derdi ki: inek de insan gibidir, sabır ister, şarkı ister.'],
   ['SÜTÇÜ AGNES', 'Şimdi bütün kasaba Mabel\'in sütünü içiyor. Babam görse ne kadar gurur duyardı.']],
  [['SÜTÇÜ AGNES', 'Ailem güneyden geldi biliyor musun? Valkar\'ın vergi memurları son koyunumuzu da alınca yürümeye başladık.'],
   ['SÜTÇÜ AGNES', 'Altı yaşındaydım. Babam beni omzunda taşıdı, Mabel\'in annesi de arkamızdan geldi. Vellmere bizi kabul etti.'],
   { who: 'SÜTÇÜ AGNES', opts: [
     { t: '"Valkar çok şey aldı insanlardan."', fr: 1, next: [['SÜTÇÜ AGNES', 'Aldı. Ama her şeyi alamadı. Bak, ben buradayım, Mabel burada. Sen buradasın.']] },
     { t: '(Sessizce dinle)', fr: 1, next: [['', 'Agnes Mabel\'in boynunu okşadı. Bir süre ikiniz de konuşmadınız.']] },
   ] }],
  [['SÜTÇÜ AGNES', 'Sana bir sır vereyim mi? Şarkıcı olmak isterdim. Büyük şehirlerde, saraylarda...'],
   ['SÜTÇÜ AGNES', 'Şimdi her sabah Mabel\'e söylüyorum. Sütü o yüzden tatlıdır, bence.'],
   { who: 'SÜTÇÜ AGNES', opts: [
     { t: '"Bana da bir tane söyler misin?"', fr: 1, fx: () => { playTune(); say([['', 'Agnes kızardı, sonra kısık sesle söylemeye başladı. Mabel bile kulaklarını dikti.'], ['SÜTÇÜ AGNES', 'Kimseye söyleme, tamam mı? Bu bizim sırrımız.']]); } },
     { t: '"Saraylar seni kaybetti."', fr: 1, next: [['SÜTÇÜ AGNES', 'Ha! Saraylar Mabel\'i tanımıyor ki.']] },
   ] }],
  [['SÜTÇÜ AGNES', 'Kız kardeşim Wren... Geçen kış ateşten gitti. Ona söz vermiştim, ikinci bir inek alacaktık.'],
   ['SÜTÇÜ AGNES', 'Sikkeleri şu çömlekte biriktiriyorum. Ödediğin her sikkenin yarısı oraya gidiyor. İneğin adı Wren olacak.'],
   ['', 'Agnes çömleği sallayıp gülümsedi. İçinden tıngırtılar geldi.']],
];
function talkAgnes(n) {
  if (P.carry && P.carry.from === 'agnes') {
    if (P.carry.left.length) return say([[n.name, 'Daha teslim edilecek ' + P.carry.left.length + ' testi var: ' + P.carry.left.map(i => FIRST[i]).join(', ') + '.']], null, n);
    P.carry = null; dayFlags.agnesDone = true; flags.agnesJobs = (flags.agnesJobs || 0) + 1; P.gold += 4; clock += 10; addFriend(n, 1);
    const st = AGNES_STORY[flags.agnesJobs - 1];
    return say([[n.name, 'Hepsini dağıttın mı? Sen bir harikasın! Al, dört sikke.'], ['', '(+4 sikke)'], ...(st || [[n.name, 'Yarın yine gelirsen Mabel çok sevinir.']])], null, n);
  }
  if (dayFlags.agnesDone) return say([[n.name, 'Bugünlük süt bitti. Yarın sabah yine gel, olur mu? Mabel seni bekler.']], null, n);
  const first = !flags.agnesJobs;
  say([...(first ? [[n.name, 'Günaydın yabancı! Şu kollara bak... Bana biraz yardım eder misin?'],
    [n.name, 'Her sabah sütü kasabaya ben dağıtırım ama Mabel bugün huysuz, onu yalnız bırakamam.']]
    : [[n.name, 'Yine sen! Bak, Mabel kuyruğunu sallıyor. Bugün de taşır mısın?']]),
    { who: n.name, opts: [
      { t: 'Sütleri taşı (Rowena, Barnaby, Edmund)', fx: () => { P.carry = { kind: 'süt', from: 'agnes', left: ['meryem', 't1', 't3'] }; toast('Sütleri E ile teslim et. Ellerin dolu: kılıç yok.', 5); } },
      { t: 'Bugün olmaz', next: [[n.name, 'Peki, başka zaman. Sabahları buradayım.']] },
    ] }], null, n);
}
const MAUDE_STORY = [
  [['ÇAMAŞIRCI MAUDE', 'Çamaşır yıkamak dünyanın en eski işi. Kral da yıkanır, dilenci de.'],
   ['ÇAMAŞIRCI MAUDE', 'Ama kralın gömleğini her zaman benim gibi biri yıkar. Bunu unutma, şövalye.']],
  [['ÇAMAŞIRCI MAUDE', 'Gençken Valkar sarayında çamaşırcıydım. Kraliçenin gelinliğini bu ellerle yıkadım.'],
   ['ÇAMAŞIRCI MAUDE', 'Sonra bir gece yanlışlıkla bir şey gördüm. Görmemem gereken bir şey. Ertesi sabah saraydan kaçtım.'],
   { who: 'ÇAMAŞIRCI MAUDE', opts: [
     { t: '"Ne gördün?"', fr: 1, next: [['ÇAMAŞIRCI MAUDE', 'Bazı lekeler sabunla çıkmaz, evlat. Bazı sırlar da dille.']] },
     { t: '"Ben de bir şey gördüm ve kaçtım."', fr: 1, next: [['ÇAMAŞIRCI MAUDE', 'Biliyorum. Gözlerinden belli. Vellmere bizim gibilerle dolu.']] },
   ] }],
  [['ÇAMAŞIRCI MAUDE', 'Burada kimse saray hikâyesi sormaz. O yüzden seviyorum bu kasabayı.'],
   ['ÇAMAŞIRCI MAUDE', 'Her sabah çeşmeye gidip suya ellerimi sokuyorum. Soğuk, dürüst su. Sarayda hiçbir şey bu kadar dürüst değildi.']],
];
function talkMaude(n) {
  const c = P.carry;
  if (c && c.from === 'maude') {
    if (!c.full) return say([[n.name, 'Kova boş, şövalye! Çeşmeden doldur.']], null, n);
    c.full = false; c.n++; clock += 5; sfx(400, 0.15, 'triangle', 300, 0.04);
    if (c.n < 3) return say([[n.name, 'Oh, buz gibi! Bir kova daha lazım. (' + c.n + '/3)']], null, n);
    P.carry = null; dayFlags.maudeDone = true; flags.maudeJobs = (flags.maudeJobs || 0) + 1; P.gold += 3; addFriend(n, 1);
    const st = MAUDE_STORY[flags.maudeJobs - 1];
    return say([[n.name, 'Leğen doldu! Al bakalım, üç sikke.'], ['', '(+3 sikke)'], ...(st || [[n.name, 'Yarın da gel, çamaşır hiç bitmez.']])], null, n);
  }
  if (dayFlags.maudeDone) return say([[n.name, TALK.t2[(n.talkN - 1) % TALK.t2.length]]], null, n);
  say([[n.name, TALK.t2[(n.talkN - 1) % TALK.t2.length]], { who: n.name, opts: [
    { t: 'Çeşmeden su taşı (3 kova)', fx: () => { P.carry = { kind: 'kova', from: 'maude', full: false, n: 0 }; toast('Çeşmeye git, E ile kovayı doldur, sonra Maude\'a getir.', 4); } },
    { t: 'Sonra' },
  ] }], null, n);
}
function carryTalk(n) {
  const c = P.carry;
  if (!c || c.kind !== 'süt' || !c.left.includes(n.id)) return false;
  c.left = c.left.filter(i => i !== n.id); clock += 5; sfx(660, 0.1, 'triangle', 880, 0.04);
  if (n.id === 't1') give('ekmek', 1, true);
  say([[n.name, MILK_THANKS[n.id]], ...(c.left.length ? [] : [['', '(Bütün sütler teslim edildi. Agnes\'e dön.)']])], null, n);
  return true;
}
function fillBucket() { P.carry.full = true; clock += 3; sfx(500, 0.2, 'triangle', 300, 0.04); burst(FOUNTAIN.x, FOUNTAIN.y - 6, '#bfb3ff', 8, 40); toast('Kova doldu. Maude\'a götür.', 2); }
