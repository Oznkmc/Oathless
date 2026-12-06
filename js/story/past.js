// Alden'in geçmişi: babasının anlattığı Aelwyn, ailesi, ordu yılları ve kaçışı.
// - PAST_MEM: bazı sabahlar uyanmadan önce görülen rüyalar (anılar). Gün gün açılır, Defter'e yazılır.
// - RUMORS: krallığın hâlâ insanlara eziyet ettiğine dair, yolda insanlardan duyulan söylentiler.
//
// Kişiler: babası Osric (Alden 10 yaşındayken kralın savaşında öldü), annesi Maren (Alden 15 yaşındayken
// kederden ve hastalıktan öldü), kız kardeşi Elin (10 yaşında saraya zorla götürüldü), ordudaki tek dostu
// Corwin (Alden'i korurken öldü), Valkar'ın hükümdarı Kral Haldor. Aelwyn: babasının masalındaki huzurlu vadi.

const PAST_MEM = [
  { day: 2, t: 'Babamın masalı', lines: [
    ['', 'Gece rüyamda yine o ocak başındaydım. Yedi yaşındayım. Elin babamın kucağında uyuyor, annem yün eğiriyor.'],
    ['BABAM OSRIC', 'Dağların ardında, denizin bittiği yerde Aelwyn diye bir vadi var oğlum. Orada kimse kimsenin ekinini yakmaz.'],
    ['BABAM OSRIC', 'İnsanlar tarlalarını sürer, sürülerini otlatır, akşam olunca kapılarını kilitlemeden uyurlar. Ne savaş var orada, ne kıyım.'],
    ['BABAM OSRIC', 'Bir gün hep birlikte oraya gideceğiz. Söz veriyorum. Bu kötü dünyadan kurtulacağız.'],
    ['', 'Babam bu masalı neredeyse her akşam anlatırdı, hiç bıkmadan, her seferinde yeni bir ayrıntıyla. Annem ise susar, yün eğirmeye devam ederdi.'],
    ['', 'Uyandığımda yüzüm ıslaktı. Babam sözünü tutamadı. Aelwyn\'e ben varacağım. Onun yerine, hepimizin yerine.'],
  ] },
  { day: 3, t: 'Babamın son sabahı', lines: [
    ['', 'Rüyamda on yaşındaydım. Kralın askerleri köyümüze, Dunmore\'a geldi, kapıları tekmeleyerek. Her evden bir erkek alacaklardı.'],
    ['', 'Kral Haldor güneydeki toprakları istiyordu. Daha çok altın, daha çok kale. Kimse nedenini sormadı. Sorana ne olacağını herkes biliyordu.'],
    ['BABAM OSRIC', 'Ağlama Alden. Annene ve kardeşine artık sen bakacaksın. Aelwyn\'i unutma, olur mu?'],
    ['', 'Bir ay sonra bir haberci geldi. Elinde babamın kemeri vardı, o kadar. Kral o savaşta üç kale ve bir altın madeni kazandı.'],
  ] },
  { day: 5, t: 'Annemin elleri', lines: [
    ['', 'Bu gece annemi gördüm. Pencerenin önünde oturmuş, yolu gözlüyordu. Babam öldükten sonra beş yıl boyunca her akşam öyle oturdu.'],
    ['', 'Önce sesi kısıldı, sonra elleri titremeye başladı. Şifacı "kederden" dedi, "buna ot yetmez." Sonra öksürük geldi.'],
    ['ANNEM MAREN', 'Elin\'e iyi bak, Alden. Artık onun hem babası hem annesi sensin.'],
    ['', 'On beş yaşındaydım. Toprağı kendi ellerimle kazdım. Elin ağlamadı bile. Sadece elimi bırakmadı, bütün gece.'],
  ] },
  { day: 7, t: 'Ambarın altında', lines: [
    ['', 'Rüyamda yine ambarın altındaki o dar çukurdaydık. Elin on yaşında, titriyor. Ağzını elimle kapatıyorum.'],
    ['', 'Kralın adamları saraya hizmet edecek kız topluyordu. "Krala hizmet etmek şereftir" diyorlardı. Giden hiçbir kız geri dönmezdi.'],
    ['', 'Günlerce sakladım onu. Geceleri dışarı çıkıp ekmek çaldım, gündüzleri nefesimi tuttum.'],
    ['', 'Sonunda buldular bizi. Elin\'i kollarımdan çekip aldılar. Son gördüğüm şey, arabanın arkasından bana uzanan küçük eliydi.'],
  ] },
  { day: 9, t: 'Ceza', lines: [
    ['', 'Kralın adamlarından kız kaçıran bir çocuğa ceza gerekiyordu. Beni Valkar ordusuna yazdılar. On beş yaşında, elime bir mızrak verip.'],
    ['', '"Kardeşinin saraydaki hâli senin sadakatine bağlı," dedi yüzbaşı. "Kaçarsan onu da unutursun."'],
    ['', 'Yıllarca bu cümleyle yürüdüm. Her emirde, her yürüyüşte. Elin için. Hep Elin için.'],
    ['', 'Ama yıllar boyunca ondan tek bir haber gelmedi. Ne bir mektup, ne bir selam. Sarayda ölen hizmetçileri kimse köylerine bildirmez.'],
    ['', 'Elin\'in de öyle gittiğini düşünüyorum artık. Sessizce, adı bile anılmadan. Bunu kabul etmek, onu bir kez daha kaybetmek gibi.'],
  ] },
  { day: 10, t: 'Annemin Aelwyn\'i', lines: [
    ['', 'Rüyamda annemi gördüm, babam öldükten sonraki bir kış gecesi. Elin uyumuştu, ben uyuyamıyordum.'],
    ['', 'Annem Aelwyn\'i çok az anlatırdı. Babamın masalıydı o; dokunursa bozulacakmış gibi. Ama o gece anlattı.'],
    ['ANNEM MAREN', 'Baban hep tarlaları, sürüleri anlatırdı. Bana bir şey daha söylemişti: Aelwyn\'de kadınlar pencerede kimseyi beklemezmiş.'],
    ['ANNEM MAREN', 'Herkes akşam evine dönermiş. Hepsi bu, oğlum. Bana bu kadarı yeterdi.'],
    ['', 'Sonra sustu ve pencereye döndü. Bir daha hiç anlatmadı. O gece anladım: Aelwyn annem için bir yer değil, babamdı.'],
  ] },
  { day: 12, t: 'Ağlayan aileler', lines: [
    ['', 'Rüyamda yürüdüğümüz köylerin kadınlarını gördüm. Hepsi aynı yüzle bakıyordu bana: annemin yüzüyle.'],
    ['', 'İstemeden öldürdüm. Bu bir bahane değil, biliyorum. Ama kılıcı kaldırdığım her seferinde içimden bir ses "hayır" diyordu.'],
    ['', 'O ses hiçbir zaman kılıçtan hızlı olmadı. Kaç çocuk benim yüzümden pencerede babasını bekledi, annem gibi?'],
    ['', 'Babamı öldüren savaşların askeri oldum. Bunu düşündükçe nefesim daralıyor.'],
  ] },
  { day: 15, t: 'Corwin', lines: [
    ['', 'Corwin\'i gördüm bu gece. Gülüyordu, her zamanki gibi. Ordudaki tek dostum. Elin\'i ve Aelwyn\'i bilen tek kişi.'],
    ['', 'Kuzey sınırında bir baskındı. Ayağım bir köke takıldı, yere düştüm. Bir kılıç tam üstüme iniyordu.'],
    ['CORWIN', 'Kalk Alden! Kalk, daha gideceğin bir vadi var!'],
    ['', 'Kendini önüme attı. Son nefesinde bile gülümsemeye çalıştı. O gün içimdeki asker de onunla birlikte öldü.'],
  ] },
  { day: 18, t: 'Nöbet gecesi', lines: [
    ['', 'Rüyamda o geceye döndüm. Ay bulutların ardında, nöbet ateşi sönmek üzere. Yanımdaki nöbetçi uyuyakalmıştı.'],
    ['', 'Vicdanımla, kederimle artık savaşamıyordum. Ne kral için, ne sancak için. Kulağımda Corwin\'in sesi: "Daha gideceğin bir vadi var."'],
    ['', 'Mızrağımı yere bıraktım. Sonra arkamı döndüm ve yürüdüm. Koşmadım bile. Sabah olana kadar sadece yürüdüm.'],
    ['', 'Babamı, annemi, Elin\'i, Corwin\'i kaybettim. Geriye bir tek babamın vadisi kaldı. Aelwyn var mı, bilmiyorum. Ama ona doğru yürüyorum.'],
  ] },
];

// sabah: sırası gelen bir anı varsa hazırla (günde en çok bir tane)
let pastQueue = null;
function pastMorning() {
  if (dayN() < 2 || flags.pastDay === dayN()) return;
  const seen = flags.past || (flags.past = []);
  const k = PAST_MEM.findIndex((m, i) => !seen.includes(i) && dayN() >= m.day);
  if (k < 0) return;
  seen.push(k); flags.pastDay = dayN();
  story('past:' + k, 'ALDEN', PAST_MEM[k].t);
  memo('Gece rüyamda geçmişi gördüm: ' + PAST_MEM[k].t.toLocaleLowerCase('tr-TR') + '.');
  pastQueue = PAST_MEM[k].lines;
}
function takePast() { const L = pastQueue || []; pastQueue = null; return L; }
function pastTick() { if (pastQueue && state === 'play') say(takePast()); }

// ---- krallıktan haberler ----
const RUMORS = [
  { t: 'Kalkan vergisi', l: ['Duydun mu? Kral Haldor güney köylerine yeni bir vergi koymuş. "Kalkan vergisi" diyorlar.',
                             'Ödeyemeyenin kapısını söküp götürüyorlarmış. Kapısız ev mi olur?'],
    th: 'Bir evi ev yapan şeyi söküp götürmek. Krallık hiç değişmemiş.' },
  { t: 'Yanan değirmenler', l: ['Batıdan gelen bir tüccar anlattı: Valkar askerleri sesini yükselten köylerin değirmenlerini yakıyormuş.',
                                '"Un olmazsa ekmek olmaz, ekmek olmazsa isyan da olmaz" diyorlarmış.'],
    th: 'Belki o askerlerin arasında eski bölüğüm vardır. Belki ben de orada, meşaleyle olurdum.' },
  { t: 'Çocuk askerler', l: ['Kral ordusuna artık on üç yaşındaki çocukları da alıyormuş. Savaş bitmiyor, asker yetmiyor.'],
    th: 'On beş yaşındaydım ben. Mızrağın sapı elime fazla büyüktü.' },
  { t: 'Sarayın kızları', l: ['Saraydan kaçan bir aşçı yamağı geçen ay buradan geçti. Anlattıklarına inanamazsın.',
                              'Sarayda yüzlerce kız çalışıyormuş. Pencereye yaklaşmaları bile yasakmış.'],
    th: 'Elin de o kızlardan biriydi. Yıllarca bir haber bile gelmedi. O pencereye hiç yaklaşamadan öldü belki. Böyle düşünmek, umut etmekten daha az acıtıyor.' },
  { t: 'Kaçakların fiyatı', l: ['Kral kaçak askerlerin başına ödül koymuş. Yirmi altın.',
                                'Dikkatli ol yolcu. Herkes senin gibi iyi niyetli değil.'],
    th: 'Yirmi altın. Bir hayat için ne ucuz. Bir kaçak için ne pahalı.' },
  { t: 'Güneyde kıtlık', l: ['Güney ovasında bu yıl hasat kötü geçmiş ama kral vergiyi bir sikke bile indirmemiş.',
                             'İnsanlar ağaç kabuğu kaynatıp yiyormuş, diyorlar.'],
    th: 'Babam o ovada ekin biçerdi. Ellerinin buğday kokusu hâlâ burnumda.' },
  { t: 'Aelwyn\'in adı', l: ['Aelwyn mi? Hiç duymadım öyle bir yer.',
                             'Ama dedem anlatırdı: dağların ardında, denizin kıyısında kralların giremediği bir vadi varmış. Masal işte.'],
    th: 'Kalbim bir an durdu. Babamın masalı başka birinin dedesinin ağzında. Belki de masal değildi.' },
  { t: 'Gümüş madenleri', l: ['Kral kuzeydeki klanlara savaş açacakmış. Gümüş madenleri yüzünden. Yine.'],
    th: 'Yine. Hep bir maden, hep bir kale. Hep bir kral daha zengin olsun diye bir köy daha ağlasın.' },
  { t: 'Kraliçenin hizmetçisi', l: ['Saraydan gelen bir habere göre kraliçe hizmetçilerinden birini çok seviyormuş.',
                                    'Kuzey köylerinden, sarışın, az konuşan bir kızmış. Adını bilen yok.'],
    th: 'Elin de sarışındı. Elin de az konuşurdu. Hayır. Elin öldü. Sarayda yüzlerce sarışın kız var. Umut etmek, onu bir kez daha kaybetmek olur.' },
  { t: 'Asılan ozan', l: ['Başkentte bir ozanı, kral hakkında şarkı söylediği için meydanda asmışlar.',
                          'Şimdi o şarkıyı herkes gizlice mırıldanıyormuş.'],
    th: 'Bir şarkıyı asamazsın. Belki krallar bunu hiç öğrenemeyecek.' },
  { t: 'Demir Yumruk', l: ['Valkar\'ın kuzey ordusuna yeni bir komutan gelmiş. Demir Yumruk diyorlar.',
                          'Geçtiği köyde tek bir tavuk bile bırakmıyormuş, tek bir genç adam da.'],
    th: 'Ben o dünyadan kaçtım. Ama dünya benimle birlikte kaçmıyor. Hâlâ orada, hâlâ insanları eziyor.' },
  { t: 'Ormandakiler', l: ['Ormanlarda krala karşı saklanan insanlar varmış. Köylüler, kaçaklar, eski askerler.',
                           'Kimse adlarını bilmiyor. Ama geceleri aç köylerin ambarlarına ekmek bırakıyorlarmış.'],
    th: 'Eski askerler. Benim gibi. Ben yürümeyi seçtim, onlar kalmayı. Hangimiz daha haklıyız, bilmiyorum.' },
];
function nextRumor() { const k = flags.rumorN || 0; return k < RUMORS.length ? k : -1; }
function takeRumor(who) {
  const k = nextRumor(); if (k < 0) return -1;
  flags.rumorN = k + 1; dayFlags.rumor = true;
  story('rum:' + k, who, RUMORS[k].t);
  memo(tc(who) + ' krallıktan bir haber anlattı: ' + RUMORS[k].t.toLocaleLowerCase('tr-TR') + '.');
  return k;
}
// ---- Elin yaşıyor: yıllarca ölü sanılan kardeşten ilk haber (70. günden sonra) ----
const ELIN_DAY = 70;
const elinDue = () => dayN() >= ELIN_DAY && !flags.elinAlive;
function elinNewsLines(who) {
  return [
    [who, 'Yolcu, sen kuzeyden, Valkar tarafından geldin, değil mi? Geçen hafta saraydan kaçmış bir hizmetçi kadın buradan geçti.'],
    [who, 'Kraliçenin yanındaki kızları anlattı. Birinin adı Elin\'miş. Dunmore köyünden. Ağabeyi orduya yazılmış diye her gece onun için dua edermiş.'],
    ['', '...'],
    ['', 'Elin. Dunmore. Ağabeyi. Kulaklarım uğulduyor. Adamın söylediği başka hiçbir şeyi duymuyorum.'],
    ['', 'Yıllardır ölü bildiğim kardeşim. Mezarı olmadığı için içimde kazdığım mezarın başında yas tuttuğum kardeşim. Yaşıyor.'],
    ['', 'Ellerim titriyor. Ne yapacağımı bilmiyorum. Bildiğim tek şey şu: Bunu deftere yazmalıyım, sabah bir rüya sanmayayım diye. Elin yaşıyor.'],
  ];
}
function elinNews(who) {
  flags.elinAlive = dayN(); dayFlags.rumor = true;
  story('elin', who, 'Elin yaşıyor');
  memo('Elin yaşıyor. ' + tc(who) + ' anlattı: saraydan kaçan bir hizmetçi onu kraliçenin yanında görmüş.');
  return elinNewsLines(who);
}
// sıradan biriyle konuşurken bazen (günde en çok bir kez) bir söylenti anlatılır
function rumorTalk(n) {
  if (n.beats || n.evTalk || n.id === 'child' || n.talkN < 2 || dayFlags.rumor || dayN() < 2) return false;
  if (elinDue()) { say(elinNews(n.name), null, n); return true; }
  if (Math.random() > 0.35) return false;
  const k = takeRumor(n.name); if (k < 0) return false;
  say([...RUMORS[k].l.map(t => [n.name, t]), ['', RUMORS[k].th]], null, n);
  return true;
}
// handa uyurken aşağıdan duyulan konuşma; yoksa null
function rumorOverheard() {
  if (dayFlags.rumor) return null;
  if (elinDue()) return [['', 'Uyumadan önce bir su içmek için aşağı indim. Ocağın başında oturan bir tüccar beni görünce el etti.'], ...elinNews('HANDAKİ TÜCCAR')];
  if (Math.random() > 0.5) return null;
  const k = takeRumor('HANDAKİ YOLCU'); if (k < 0) return null;
  return [['', 'Uyumadan önce aşağıdan, ocağın başından sesler geldi. İki yolcu alçak sesle konuşuyordu:'],
    ...RUMORS[k].l.map(t => ['YOLCU', t]), ['', RUMORS[k].th]];
}
function rumorLines(k, who) { const R = RUMORS[k]; return R ? [...R.l.map(t => [who || 'YOLCU', t]), ['', R.th]] : null; }
