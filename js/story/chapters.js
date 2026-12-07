// Hikâye bölümleri (CH): giriş/kapanış metinleri, düşman sayıları, harita sınırları
// ================== HİKÂYE & BÖLÜMLER ==================
// "end": bölümün bittiği kamp ateşinin karo (tile) y konumu. Yol kuzeye (eksi y) gider.
const CH = [
  { title: '1. BÖLÜM', sub: 'Kaçak', end: -260, spawn: { slime: 22 },
    intro: [
      ['', 'Adım Alden. Çocukken babam bana uzak bir vadiyi anlatırdı: Aelwyn. Savaşın, kıyımın olmadığı; insanların ekip biçtiği, sürülerini huzurla otlattığı bir yer.'],
      ['', 'Her akşam anlatırdı, bir gün hep birlikte oraya gideceğimize inandırırdı beni. Sonra kralın savaşı babamı aldı. Keder annemi aldı.'],
      ['', 'Saray kız kardeşim Elin\'i aldı; ondan bir daha hiç haber alamadım. Beni de ordu aldı. Dün gece nöbetteyken kaçtım. Artık bir kaçağım.'],
      ['', 'Babamın vadisine, Aelwyn\'e varmak istiyorum. Kuzeye, Sessiz Dağlar\'a doğru yürüyorum. Acelem yok; her gün yürüyebildiğim kadar.'],
      ['', '(WASD yürü · E konuş ve topla · Y ye · J saldır · K atıl)'],
      ['', '(Karanlık 20:00\'de çöker. Akşam olunca C ile istediğin yerde çadır kur; ateş için 3 kuru dal topla. F: Gezginin Defteri)'],
    ],
    outro: [
      ['', 'İlk gece. Ateş sıcak, zırhım ağır.'],
      ['', 'Ordudan kaçalı bir gün oldu ama borazan sesleri hâlâ kulaklarımda.'],
      ['', 'Uzaktan kanat sesleri geliyor... Yarın yol daha zorlu olacak.'],
    ] },
  { title: '2. BÖLÜM', sub: 'Kanat Sesleri', end: -560, spawn: { slime: 14, bat: 12 },
    intro: [['', 'Köylüler gece yarasalarının sürüyle avlandığını anlatırdı. Gözümü dört açmalıyım.'],
            ['', 'Haritama göre yolun ortasında Brynmoor diye bir köy olmalı. Erzakım bitmek üzere.'],
            ['', 'Köye varınca erzak almalıyım. Acele etmeden, ama karanlığa da kalmadan.']],
    outro: [
      ['', 'Yolun kenarında eski bir gözcü kulesinin yıkıntılarını gördüm.'],
      ['', 'Kulenin tepesinde kırmızı bir ışık parladı... Sanki biri beni izliyor.'],
    ] },
  { title: '3. BÖLÜM', sub: 'Gözcüler', end: -840, spawn: { slime: 12, bat: 13, eye: 10 },
    intro: [['', 'Gözcüler... Kulede nöbet tutarken ölen askerlerin ruhları olduğu söylenir.']],
    outro: [
      ['', 'Uyuyamadım. Rüyamda eski komutanımı gördüm.'],
      ['KOMUTAN', '"Bir asker ordusundan kaçamaz. Gölgem seni bulacak."'],
      ['', 'Sabah uyandığımda kılıcımın üstünde mor bir kırağı vardı.'],
    ] },
  { title: '4. BÖLÜM', sub: 'Geçmişin Gölgesi', end: -1110, spawn: { slime: 10, bat: 12, eye: 10 }, boss: true,
    intro: [['', 'Sessiz Dağlar\'ın eteklerine geldim. Hava soğudu, kuşlar sustu.']],
    outro: [
      ['', 'Dağların ardında yeni bir diyar beni bekliyor.'],
      ['', 'Yol uzun. Ama artık bir kaçak değilim... Yalnızca bir gezginim.'],
    ] },
  // ---------------- II. PERDE: DAĞLARIN ARDI ----------------
  { title: '5. BÖLÜM', sub: 'Yol Ayrımı', act: 'II. PERDE · DAĞLARIN ARDI', spawn: { slime: 26, bat: 16, eye: 8 }, inn: true,
    intro: [
      ['', 'Gölge dağıldı ama içimdeki yorgunluk geçmedi. Belki de hiçbir zaman tamamen geçmeyecek.'],
      ['', 'Dağların ardında kimse benden bir şey beklemiyor. Ne sancak var, ne emir, ne zafer.'],
      ['', 'İlk kez yol bana nereye gideceğimi söylemiyor. Önümde ayrılan yollar var.'],
      ['', 'Babamın Aelwyn\'i bu dağların ardında mıydı? Belki daha da ötede, denizin bittiği yerde. Yolda birilerine sormalıyım.'],
      ['', 'Acele etmeyeceğim. Bu sefer yürümek için yürüyeceğim.'],
    ],
    outro: [
      ['', 'Gece kasaba sessizleşti. Aşağıdan bulaşık sesleri, uzaklardan bir köpek havlaması geliyor.'],
      ['', 'Ordudaki son gecemden beri ilk kez başımı güvenle bir yastığa koyuyorum.'],
      ['', 'Yarın nereye gideceğimi bilmiyorum. Ve garip bir şekilde, bu beni korkutmuyor.'],
    ] },
];
// Bölüm yok: oyun gün gün ilerler. CH artık haritanın bölgeleri (güneyden kuzeye); ch = oyuncunun bulunduğu bölge.
const PLACE_NAMES = ['Güney Yolu', 'Brynmoor Yolu', 'Gözcü Kuleleri', 'Sessiz Dağlar\'ın Eteği', 'Dağların Ardı'];
CH.forEach((c, i) => { c.place = PLACE_NAMES[i]; });
const ACT1_END = CH[3].end;     // I. Perde'nin son kamp ateşi
const SH = ACT1_END + 295;      // II. Perde haritasının kaydırması (yollar uzadıkça kuzeye itilir)
const ACT_SPLIT = SH - 288;     // bu satırın kuzeyi II. Perde haritası
const NORTH = SH - 426;
const regionAt = y => { const ty = y / T; if (ty < ACT_SPLIT) return 4; for (let i = 0; i < 4; i++) if (ty > CH[i].end) return i; return 3; };             // şimdilik dünyanın kuzey sınırı (yıkık Taş Köprü'nün ötesi)
// Dağ geçidi 18. güne dek kapalı: yaz 20 gün sürsün, yol aceleye gelmesin (docs/HIKAYE.md, Tempo)
const PASS_DAY = 18;
const PASS_Y = () => (CH[3].end + 20) * T;                  // Komutanın Gölgesi'nin çıktığı yerin biraz güneyi
const passOpen = () => !!flags.bossDead || dayN() >= PASS_DAY;
const PASS_SHUT = [
  ['', 'Yol bir kaya ve buz yığınının önünde bitiyor. Geçen kışın kar köprüsü çökmüş; geçidi taşlar kapatmış.'],
  ['', 'Tırmanmayı düşündüm. Buz ayağımın altında inledi. Kendini bilen kimse şimdi buradan geçmez.'],
  ['', 'Güneş her gün biraz daha eritiyor. Birkaç güne açılır. (Geçit ' + PASS_DAY + '. günde açılır)'],
];
const PASS_OPENED = [
  ['', 'Sabah uzaktan bir gürleme duydum. Dağlarda bir şey çözüldü, kocaman bir şey.'],
  ['', 'Geçit açıldı. Artık kuzeye, dağların ardına yol var.'],
];
const FIRST_SEEN = {
  slime: [['', 'Bir sümükçük... Bu diyarın en zayıf canavarı. Ordudaki çaylaklar bile bunlarla alay ederdi.'],
          ['', 'Yine de dikkatsiz olmamalıyım. (J veya BOŞLUK ile saldır)']],
  bat: [['', 'Gece yarasaları! Hızlılar ama kırılganlar.'], ['', '(K veya SHIFT ile atılarak saldırılardan sıyrılabilirsin)']],
  eye: [['', 'Uçan bir göz... Uzaktan ateş ediyor.'], ['', 'Ateş toplarını kılıcımla kesebilirim.']],
};
const BOSS_INTRO = [
  ['KOMUTANIN GÖLGESİ', 'Kaçak! Yeminini unuttun mu?'],
  ['ALDEN', 'Hiçbir şeyi unutmadım. Sadece artık senin için öldürmüyorum.'],
  ['KOMUTANIN GÖLGESİ', 'O hâlde burada, yolun sonunda çürüyeceksin!'],
];
const BOSS_OUTRO = [
  ['', 'Gölge mor bir sise dönüşüp dağıldı.'],
  ['', 'Omuzlarımdan bir yük kalktı. İlk defa... özgür hissediyorum.'],
  ['', 'Kamp ateşine gidip dinlenmeliyim.'],
];
