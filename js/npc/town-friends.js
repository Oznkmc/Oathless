// Vellmere dostları ve hayat hikâyeleri (beats)
// =====================================================================
//  II. PERDE: MENEKŞELİ KASABASI — dostluk ve hayat hikâyeleri
//  Her NPC'nin "beats" listesi var: her sohbet bir sonraki parçayı açar,
//  ama sadece o parçanın günü (day = bölüm sırası) geldiyse. Hikâyeler gün gün açılır.
// =====================================================================
const apron = (rows, c) => { for (const i of [8, 9, 10]) rows[i] = rows[i].slice(0, 3) + c.repeat(4) + rows[i].slice(7); return rows; };
Object.assign(NPC_SPR, {
  meryem: spr(apron(npcRows('n', 'f', 'C', 'c'), 'a')),
  ali: spr(apron(npcRows('N', 'F', 'd', 'k'), 'n')),
  zehra: spr(npcRows('k', 'f', 'm', 'M')),
  selim: spr(npcRows('y', 'f', 'b', 'd')),
  lale: spr(npcRows('k', 'f', 'g', 'G', true)),
  yusuf: spr(npcRows('y', 'F', 'H', 's')),
  t1: spr(apron(npcRows('N', 'f', 'h', 'H'), 'a')), t2: spr(npcRows('n', 'F', 'o', 'O')), t3: spr(npcRows('y', 'F', 'N', 'k')),
});
const TX = c => (TOWN.x + c) * T, TY = r => (TOWN.y + r) * T;
const FRIENDS = [
  { id: 'meryem', name: 'HANCI ROWENA', ox: TX(4.5), oy: TY(9) + 12, r: 0,
    wary: { lines: [['HANCI ROWENA', 'Valkar zırhı...'],
        ['HANCI ROWENA', 'Kocamı da böyle bir zırhın içinde götürdüler. Bir daha dönmedi. Sizin sancak bu handan iki kez geçti; ikisinde de kimse para ödemedi.'],
        ['HANCI ROWENA', 'Oda istiyorsan paran peşin. Kılıcın da kapının yanında durur.']],
      warm: { t: 'Ben o ordudan kaçtım. Kimseye zarar vermeye gelmedim.', next: [['HANCI ROWENA', '...Kaçtın mı? Keşke o da kaçabilseydi.'],
        ['HANCI ROWENA', 'Peki. Burada kimse kimseye kim olduğunu sormaz. Ama güven çorbayla kazanılır, sözle değil.']] },
      cold: { t: 'Sadece bir yatak istiyorum.', next: [['HANCI ROWENA', 'Beş sikke. Peşin.']] },
      heard: 'Tobin senden bahsetti. Kaçakmışsın... Otur bakalım, çorba sıcak.' },
    beats: [
      { day: 4, note: 'Kocası askere alınıp dönmemiş. Her yolcunun çorbasına bir kepçe fazla koyuyor.', lines: [
        ['HANCI ROWENA', 'Otur şöyle. İlk gördüğümde sana sert davrandım, biliyorum.'],
        ['HANCI ROWENA', 'O zırhı görünce içim burkuldu. Kocam da böyle bir zırh giyerdi. Bir sonbahar askere aldılar, bir daha dönmedi.'],
        { who: 'HANCI ROWENA', opts: [
          { t: 'Başın sağ olsun.', fr: 1, next: [['HANCI ROWENA', 'Sağ ol. Yıllar geçti... Artık kızgın değilim. Sadece her yolcunun çorbasına bir kepçe fazla koyuyorum.']] },
          { t: 'Ben de babamı o savaşa verdim.', fr: 1, next: [['HANCI ROWENA', 'Demek ikimiz de aynı kralın borcunu ödüyoruz.'],
            ['HANCI ROWENA', 'Burada kimse sana kim olduğunu sormaz. Bir yatak, bir çorba. Gerisi seni ilgilendirir.']] },
        ] }] },
      { day: 4, note: 'Han duvarında, kışı orada geçiren yolcuların boy çizgileri var.', lines: [
        ['HANCI ROWENA', 'Han dediğin bir yuva gibidir. Herkes gelir geçer ama bazıları iz bırakır.'],
        ['HANCI ROWENA', 'Şu duvardaki çiziklere bak. Her biri burada kış geçiren bir yolcunun boyu. En uzunu bir dev gibiydi, en kısası yedi yaşında bir kızdı.'],
        ['HANCI ROWENA', 'Belki bir gün senin boyunu da çizeriz. Tabii kalırsan.']] },
    ],
    idle: ['Çorba ocakta. Acıktığında söyle yeter.', 'Lira yine kuzey kapısında mı? O kız bir gün çekip gidecek, biliyorum.'],
    after: n => say([{ who: n.name, opts: [
      { t: 'Çorba iç, bir oda tut ve uyu (5 sikke)', cond: () => P.gold >= 5, fx: () => sleepAtInn(true) },
      { t: 'Ahırda uyu (bedava)', fx: () => sleepAtInn(false) },
      { t: 'Henüz değil, biraz daha dolaşacağım', next: [['HANCI ROWENA', 'Kasabayı gez, insanlarla tanış. Acele yok, han bir yere kaçmıyor.']] },
    ] }], null, n) },
  { id: 'ali', name: 'ÇÖMLEKÇİ TOBIN', ox: TX(18), oy: TY(7) + 12, r: 0,
    wary: { lines: [['ÇÖMLEKÇİ TOBIN', 'Testi mi lazım, çanak mı?'], ['ÇÖMLEKÇİ TOBIN', '...Dur. O zırhı tanıyorum. Valkar.'],
        ['', '(Tobin çarkı durdurdu. Elini tezgâhın altındaki bir şeye uzattı.)'],
        ['ÇÖMLEKÇİ TOBIN', 'Bir zamanlar karşı saflardaydık seninle. Bu kasabada ne arıyorsun, Valkar?']],
      warm: { t: 'Kaçtım. Artık kimsenin askeri değilim.', next: [['ÇÖMLEKÇİ TOBIN', 'Hm. Gözlerindeki şeyi bir zamanlar aynada görürdüm.'],
        ['', '(Tobin elini tezgâhın altından çekti.)'], ['ÇÖMLEKÇİ TOBIN', 'Yarın yine gel. Bir çay koyarım.']] },
      cold: { t: 'Çanak almaya geldim.', next: [['ÇÖMLEKÇİ TOBIN', 'Bugün satılık çanak yok. Valkar\'a hiç yok.']] },
      heard: 'Rowena seni anlattı. Kaçakmışsın... Otur, çark beklesin.' },
    beats: [
      { day: 4, note: 'Eskiden Gri Sancak\'ın askeriymiş. On iki yıl önce kılıcını nehre atıp yürümüş.', lines: [
        ['ÇÖMLEKÇİ TOBIN', 'Sana bir şey söyleyeyim, Valkar: ben de Gri Sancak\'ın askeriydim.'],
        ['ÇÖMLEKÇİ TOBIN', 'O gün elimi tezgâhın altına attım, çünkü korktum. Ama o savaş benim için çoktan bitti.'],
        { who: 'ÇÖMLEKÇİ TOBIN', opts: [
          { t: 'Sen de mi kaçtın?', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', 'On iki yıl önce. Bir sabah kalktım, kılıcımı nehre attım ve yürüdüm.'],
            ['ÇÖMLEKÇİ TOBIN', 'Kimse peşimden gelmedi. Meğer kimsenin umurunda değilmişim. Bu hem acıttı hem özgürleştirdi.']] },
          { t: 'Özür dilerim.', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', 'Neden? O savaşı sen başlatmadın, ben de başlatmadım.'],
            ['ÇÖMLEKÇİ TOBIN', 'Biz sadece taşıdık. Taşıyanlar hep biz oluruz zaten.']] },
        ] }] },
      { day: 4, note: 'Çamurun affedici olduğunu söylüyor. Elleri artık sadece heyecandan titriyormuş.', lines: [
        ['ÇÖMLEKÇİ TOBIN', 'Çamurun güzel yanı ne, biliyor musun? Yanlış yaparsan ezip baştan başlarsın. Kimse ölmez.'],
        ['ÇÖMLEKÇİ TOBIN', 'İlk yıllar ellerim titrerdi. Gece rüyamda hâlâ borazan duyardım.'],
        ['ÇÖMLEKÇİ TOBIN', 'Şimdi ellerim sadece çark dönerken titriyor. O da heyecandan.'],
        { who: 'ÇÖMLEKÇİ TOBIN', opts: [
          { t: 'Benim ellerim hâlâ titriyor.', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', 'Titresin. Demek ki hâlâ hissediyorsun. Asıl korkulacak şey, titremeyi bıraktığın gündür.']] },
          { t: 'Bana da öğretir misin?', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', 'Ha! Önce yorgunluğunu at. Çamur aceleyi sevmez. Bir gün, belki.']] },
        ] }] },
    ],
    idle: ['Çark dönüyor, dünya dönüyor. İkisi de acele etmiyor.', 'Bu testiyi Rowena için yapıyorum. Söyleme ona, sürpriz.'] },
  { id: 'selim', name: 'KÂTİP CEDRIC', ox: TX(13.5) + 9, oy: TY(9) - 2, r: 0,
    wary: { lines: [['KÂTİP CEDRIC', 'Dur! Ayağını haritama basma!'], ['KÂTİP CEDRIC', '...Valkar zırhı.'],
        ['', '(Cedric yerdeki haritayı hızla katlayıp koynuna soktu.)'],
        ['KÂTİP CEDRIC', 'Bir askere tek bir patika bile göstermem. Haritalar askerlerin elinde ne olur, iyi bilirim.']],
      warm: { t: 'Artık kimseyi bir köye götürmüyorum. Ordudan kaçtım.', next: [['KÂTİP CEDRIC', 'Kaçtın...'],
        ['KÂTİP CEDRIC', 'Peki. Haritamı açmayacağım. Ama seninle konuşabilirim.']] },
      cold: { t: 'Yalnızca yol soruyordum.', next: [['KÂTİP CEDRIC', 'Yolu kendin bul. Askerler hep bulur zaten.']] },
      heard: 'Tobin bir kaçaktan bahsetti. Sen olmalısın... Otur, ama haritaya basma.' },
    beats: [
      { day: 4, note: 'Diyarın yollarını çizen haritacı. Taş Köprü\'nün ötesi haritasında eksik.', lines: [
        ['KÂTİP CEDRIC', 'Haritamı yine yere serdim, kurusun diye. Bu sefer basmazsın, değil mi?'],
        ['KÂTİP CEDRIC', 'Ben Cedric. Bu diyarın neredeyse bütün yollarını ben çizdim.'],
        { who: 'KÂTİP CEDRIC', opts: [
          { t: 'Hangi yol eksik?', fr: 1, next: [['KÂTİP CEDRIC', 'Kuzeydeki Taş Köprü\'nün ötesi. Köprü geçen bahar yıkıldı, kimse geçemedi.'],
            ['KÂTİP CEDRIC', 'Ama nehrin bir yerde sığlaştığını duydum. Belki bir gün birlikte buluruz.']] },
          { t: 'Harita neden önemli?', fr: 1, next: [['KÂTİP CEDRIC', 'Harita yolu göstermez, yolcu. Sadece nerede durduğunu hatırlatır.'],
            ['KÂTİP CEDRIC', 'Nereye gideceğine yine sen karar verirsin.']] },
        ] }] },
      { day: 4, note: 'Eskiden kralın haritacısıymış. Çizdiği bir köy yanınca bütün askerî haritalarını yakmış.', lines: [
        ['KÂTİP CEDRIC', 'Gençken kralın haritacısıydım. Ordular benim çizgilerimi takip ederek köylere yürüdü.'],
        ['KÂTİP CEDRIC', 'Bir gün çizdiğim bir köyün yandığını gördüm. Haritadaki o küçük nokta... içinde insanlar varmış.'],
        ['KÂTİP CEDRIC', 'O gece bütün askerî haritalarımı yaktım. Şimdi sadece patikaları, çeşmeleri, güzel ağaçları çiziyorum.'],
        ['KÂTİP CEDRIC', 'Kimse bir çeşmeyi işgal etmek için yola çıkmaz.']] },
    ],
    idle: ['Vellmere\'nin çeşmesi bu diyarın en eski çeşmesi. Haritama yıldızla işaretledim.', 'Seyir Tepesi\'ne çıktın mı? Ressam Ansel hâlâ oradadır, eminim.'] },
  { id: 'lale', name: 'LIRA', ox: TX(9), oy: TY(4) + 10, r: 30,
    wary: { lines: [['', '(Lira seni görünce surun arkasına saklandı. Sonra yavaşça başını uzattı.)'],
        ['LIRA', 'Annem zırhlı adamlarla konuşma dedi.'], ['LIRA', '...Sen kimsin?']],
      warm: { t: 'Yolcuyum. Korkma, kimseye zarar vermem.', next: [['LIRA', '...Yolcu mu? Gerçek bir yolcu mu?!']] },
      cold: { t: '(Bir şey demeden yürü)', next: [['', '(Lira surun arkasından seni gözleriyle izledi.)']] } },
    beats: [
      { day: 4, note: 'Kasabadan çıkıp dünyayı görmek isteyen meraklı bir kız.', lines: [
        ['LIRA', 'Sen gerçek bir gezgin misin? Dünyanın ucunu gördün mü?'],
        { who: 'LIRA', opts: [
          { t: 'Daha yeni yola çıktım.', fr: 1, next: [['LIRA', 'Ben de bir gün çıkacağım! Annem kasabanın dışı tehlikeli diyor ama burası o kadar küçük ki...'],
            ['LIRA', 'Surların içindeki her taşı ezbere biliyorum.']] },
          { t: 'Bence dünyanın ucu yok.', fr: 1, next: [['LIRA', 'O zaman hiç bitmeyen bir yolculuk mu? Harika!'],
            ['LIRA', 'Bitmeyen bir yolculuk... Bunu defterime yazmalıyım.']] },
        ] }] },
      { day: 4, note: 'Babası tüccarmış, kuzey yolundan gidip dönmemiş. Mavi bir atkı takarmış.', lines: [
        ['LIRA', 'Biliyor musun, her akşam kuzey kapısına gelip bakıyorum. Yol ormana girip kayboluyor.'],
        ['LIRA', 'Babam tüccardı. O yoldan gitti ve... şey, dönmedi. Ama kötü bir şey olduğunu düşünmüyorum!'],
        ['LIRA', 'Bence güzel bir yer buldu ve orada kaldı. Belki bir gün ben de bulurum.'],
        { who: 'LIRA', opts: [
          { t: 'Belki onu yolda görürüm.', fr: 1, next: [['LIRA', 'Gerçekten mi? Adı Rowan. Hep mavi bir atkı takar! ...Takardı.']] },
          { t: '(Sessizce dinle)', fr: 1, next: [['', 'Lira bir süre yolu izledi. Sonra sana gülümsedi, sanki teşekkür eder gibi.']] },
        ] }] },
    ],
    idle: ['Bugün surun üstünde bir kertenkele gördüm. Bence o da kaçmak istiyordu.', 'Annem çağırıyor ama duymamış gibi yapıyorum.'] },
  { id: 'zehra', name: 'MANAV GWEN', ox: TX(21), oy: TY(7) + 12, r: 0,
    beats: [
      { day: 4, note: 'Pazarın neşeli manavı. Askerlerin hiç ödeme yapmadığını söylüyor.', lines: [
        ['MANAV GWEN', 'Taze elmalar, dağ kekiği, şifalı otlar! Gel bak, yol... (Gwen zırhını görünce sesini kıstı.)'],
        ['MANAV GWEN', 'Ne alacaksan söyle, asker. Sepetlere elini sürmeden.'],
        ['MANAV GWEN', 'Askerler hep pazarlık eder, sonunda da hiç ödemezdi. Sen öder misin bakalım?'],
        { who: 'MANAV GWEN', opts: [
          { t: 'Elbette öderim.', fr: 1, next: [['MANAV GWEN', 'Ha! Öyleyse sen artık asker değilsin. Hoş geldin.']] },
          { t: 'Artık asker değilim.', fr: 1, next: [['MANAV GWEN', 'Belli. Askerler böyle yorgun bakmaz, kızgın bakar.']] },
        ] }] },
    ],
    idle: ['Elmalar Kırağı Ovası\'ndan. Mor kırağı onları daha tatlı yapar.', 'Tobin yine Rowena\'ya testi yapıyor, değil mi? Herkes biliyor, bir Rowena bilmiyor.'],
    after: () => openShop('manav') },
  { id: 'yusuf', name: 'RESSAM ANSEL', ox: (OVL.x + 1.2) * T, oy: (OVL.y - 0.2) * T, r: 0,
    wary: { lines: [['RESSAM ANSEL', 'Bir asker. Tepeme kadar da mı geldiniz artık?'],
        ['RESSAM ANSEL', 'Bu tepeden ancak bir manzara alabilirsin. Onu da yanında götüremezsin.']],
      warm: { t: 'Manzara için geldim. Kılıç için değil.', next: [['RESSAM ANSEL', '...Öyleyse otur. Manzara herkesindir.']] },
      cold: { t: '(Sessizce geri dön)', next: [] },
      heard: 'Aşağıda bir kaçaktan söz ediyorlar. Sen olmalısın. Otur, manzara herkesindir.' },
    beats: [
      { day: 4, note: 'Otuz yıldır Seyir Tepesi\'nden aynı vadiyi çiziyor. Hiçbir şeyin aynı olmadığını söylüyor.', lines: [
        ['RESSAM ANSEL', 'Kıpırdama... Şaka şaka, manzarayı kapatmıyorsun.'],
        ['RESSAM ANSEL', 'Otuz yıldır bu vadiyi çiziyorum. Her gün başka bir renkte.'],
        { who: 'RESSAM ANSEL', opts: [
          { t: 'Neden hep aynı yeri çiziyorsun?', fr: 1, next: [['RESSAM ANSEL', 'Aynı yer mi? Dün sis vardı, bugün yok. Dün ben yorgundum, bugün değilim.'],
            ['RESSAM ANSEL', 'Hiçbir şey aynı değil, dostum. Sadece fark etmek için durmak gerekiyor.']] },
          { t: 'Güzel bir resim.', fr: 1, next: [['RESSAM ANSEL', 'Henüz bitmedi. Aslında hiçbir resim bitmez, sadece bir gün bırakılır.']] },
        ] }] },
      { day: 4, note: 'Gençken şöhret istemiş. Büyük şeylerin küçük şeylerden yapıldığını bu tepede anlamış.', lines: [
        ['RESSAM ANSEL', 'Gençken ben de büyük şehirlere gitmek isterdim. Saraylar, meydanlar, şöhret...'],
        ['RESSAM ANSEL', 'Sonra bir gün bu tepeye çıktım ve büyük şeylerin küçük şeylerden yapıldığını anladım.'],
        { who: 'RESSAM ANSEL', opts: [
          { t: 'Ben ordudan kaçtım.', fr: 1, next: [['RESSAM ANSEL', 'Kaçmak mı? Bence sen sadece yön değiştirdin.'],
            ['RESSAM ANSEL', 'Bazen en cesur adım, geri atılan adımdır.']] },
          { t: '(Yanına oturup manzarayı izle)', fr: 1, next: [['', 'Bir süre hiç konuşmadınız. Rüzgâr, fırçanın tuvale değen sesini taşıdı.']] },
        ] }] },
    ],
    idle: ['Şu kuşa bak. Bir yere yetişmeye çalışmıyor, sadece uçuyor.', 'Bugünkü mor biraz daha sıcak. Fark ettin mi?'] },
  // hikâyesi henüz açılmamış kasabalılar (kısa sohbetler)
  { id: 't1', name: 'FIRINCI BARNABY', ox: TX(5), oy: TY(5) + 8, r: 40 },
  { id: 't2', name: 'ÇAMAŞIRCI MAUDE', ox: TX(16), oy: TY(10) + 8, r: 40 },
  { id: 't3', name: 'YAŞLI EDMUND', ox: TX(19.5) + 9, oy: TY(9) - 2, r: 0 },
];
NPCS.push(...FRIENDS);
resetNPCs();
Object.assign(TALK, {
  t1: ['Sabah ezanından önce kalkarım. Ekmek beklemez.', 'Askerler geçerken ekmeklerimi alıp giderdi. Sen farklısın, belli.'],
  t2: ['Çeşmenin suyu buz gibi. Ellerim mosmor, tıpkı bu diyar gibi!', 'Burada herkes bir yerden biraz kaçmış. Kimse kimseye sormaz.'],
  t3: ['Bu bankta oturalı kırk yıl oldu. Dünya hep önümden geçti, ben hep burada kaldım. İkimiz de mutluyuz.',
    'Gençlik koşmakla geçer, ihtiyarlık oturmakla. İkisinin arası yürümektir, evlat.'],
  benchFirst: [
    ['', 'Banka oturdum. Aşağıda vadi uzanıyor; Vellmere\'nin bacalarından ince dumanlar yükseliyor.'],
    ['', 'Ordudayken tepelere sadece düşmanı görmek için çıkardık. Her ağaç bir pusu, her duman bir tehlikeydi.'],
    ['', 'Şimdi... sadece bakıyorum. Hiçbir şey aramadan.'],
    ['', '(İçin rahatladı. Canın tamamen doldu.)'],
  ],
  benchAgain: ['Rüzgâr çimenleri tarıyor. Bir süre hiçbir şey düşünmeden oturdum.',
    'Kuşlar vadinin üstünde daireler çiziyor. Onların da bir yere yetişmesi gerekmiyor.',
    'Güneş biraz daha alçaldı. Zamanın böyle yavaş akabildiğini unutmuşum.'],
});
SHOPS.manav = { title: 'MANAV GWEN', items: [
  { name: 'Taze Elma', desc: 'hemen yenir · +12 tokluk (Y)', price: () => 1, buy: () => give('elma', 1, true) },
  { name: 'Patates', desc: 'ateşte pişer · +25 tokluk', price: () => 1, buy: () => give('patates', 1, true) },
  { name: 'Şifa İksiri', desc: '2 can yeniler · Q ile iç · en fazla 3', price: () => 7, can: () => P.pot < 3,
    no: 'Çantanda yer yok (en fazla 3 iksir).', buy: () => { P.pot++; } },
  { name: 'Yün', desc: 'zanaat: sargı, atkı, kolye', price: () => 2, buy: () => give('yun', 1, true) },
  { name: 'Deri', desc: 'zanaat: çadır yaması', price: () => 4, buy: () => give('deri', 1, true) },
] };
