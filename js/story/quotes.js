// Oyuna "Devam Et" ile dönüldüğünde Alden'in iç sesi.
// Her biri 2-3 kutuluk küçük bir iç konuşma: yalnızlık, savaş, yol, aidiyetsizlik, hatırlamak.
// Yeni bir tane eklemek için listeye bir dizi daha koy; her satır bir kutu doldurur (~150 harf).
const MUSINGS = [
  ["Yol kimseye ait değil. Ne krala, ne köylüye, ne de bana. Belki de bu yüzden onun üstünde bu kadar rahat nefes alıyorum.",
   "Orduda her adımımın bir sahibi vardı. Nereye yürüyeceğimi, ne zaman uyuyacağımı, kimi öldüreceğimi başkaları söylerdi.",
   "Şimdi ayaklarım kendi kararını veriyor. Bazen yanlış yola sapıyorlar. Ama ilk defa, yanlış yol bile benim yolum."],

  ["Bir kılıcı bırakmak, onu kaldırmaktan daha uzun sürüyor. Kınından çıkmasa bile elim hâlâ kabzayı arıyor.",
   "Bir dal kırılsa irkiliyorum. Biri arkamdan seslense, dönmeden önce omzumu düşürüp ağırlığımı sol ayağıma veriyorum.",
   "Yıllar bedenime bir şeyler yazmış. Belki yol yavaş yavaş siler onları. Belki de hiç silinmez, ben sadece okumayı bırakırım."],

  ["Dün gece ateşin başında yine o köyü düşündüm. Adını hiç öğrenmedim. Sadece çatısı yanan bir değirmeni hatırlıyorum.",
   "Komutan 'temizleyin' demişti. Biz de temizledik. O kelimenin içinde ne kadar çok şey saklanabildiğini o gün öğrendim.",
   "Kaçtığım şey ordu değil aslında. O günün bende bıraktığı adamdan kaçıyorum. Ama o da benimle birlikte yürüyor."],

  ["Her köy bir kapı gibi. Önünden geçiyorum, içerideki sıcaklığı görüyorum, sofradan yükselen buharı, çocukların sesini.",
   "Bazen biri kapıyı aralıyor ve 'gel, bir çorba iç' diyor. Giriyorum, oturuyorum, gülüyorum bile.",
   "Ama sabah olunca ayaklarım yine yolu arıyor. Tam içeri girmiyorum hiçbir yere. Belki de girmeyi bilmiyorum."],

  ["Yalnızlık sessizlik değil. Yalnızlık, kafandaki seslerin artık kimseye söylenmediği için kendi kendine konuşmaya başlamasıdır.",
   "Bugün bir kuşa selam verdim. Sonra bir taşa. Sonra kendime güldüm, sesli sesli, kimse duymasın diye etrafıma bakarak.",
   "Garip. Orduda yüzlerce insanın arasındayken daha yalnızdım. Şimdi bomboş bir yolda, kendime biraz daha yakınım."],

  ["Ateşin başında herkes bir hikâye anlatır. Kimi ejderha görmüştür, kimi bir prensese âşık olmuştur, kimi sadece bir ineği kaybetmiştir.",
   "Ben dinlemeyi seviyorum. Anlattıkları şey önemli değil; anlatırken gözlerinin nasıl parladığı, sesinin nerede titrediği önemli.",
   "Benim hikâyemi kimse sormadı. İyi ki de sormadılar. Henüz nasıl anlatılacağını bilmiyorum. Belki yol bitince öğrenirim."],

  ["Haritalar yolları gösterir, nehirleri, köprüleri, köylerin adlarını. Ama hiçbir harita insana nereye ait olduğunu göstermez.",
   "Babam toprağına aitti. Annem o toprağın üstündeki eve. Ben ise bir sancağa aittim, sonra o sancak yırtıldı içimde.",
   "Şimdi kendimi bir yere iliştirmeye çalışmıyorum. Sadece yürüyorum. Belki ait olmak bir yer değil de bir yürüyüş biçimidir."],

  ["Ölüleri saymayı bıraktım. Bir süre her gece sayardım, sonra sayılar karıştı, sonra yüzler karıştı.",
   "Ama onlar beni saymayı bırakmadı. Bazen bir yabancının gülüşünde biri beliriyor, bazen bir rüzgârın içinden bir ses.",
   "Onları unutmak istemiyorum aslında. Sadece onlarla birlikte yaşamayı öğrenmek istiyorum. Yük gibi değil, yol arkadaşı gibi."],

  ["Kaçmak korkaklık sanılır. Askerken ben de öyle sanırdım. Kaçanları asarlardı, biz de seyrederdik.",
   "Ama bazen kalmak daha büyük bir korkaklıktır. Yanlış olduğunu bildiğin bir yerde, sırf herkes kalıyor diye kalmak.",
   "O gece kamptan çıktığımda dizlerim titriyordu. Hayatımda yaptığım en cesur şey, belki de arkamı dönüp yürümekti."],

  ["Sabah sisi dünyanın henüz karar vermediği saattir. Ağaçlar yarım, yol yarım, ben de yarımım.",
   "Bu saatlerde geçmiş de gelecek de bulanık. Sadece önümdeki birkaç adımı görebiliyorum ve bu bana yetiyor.",
   "Keşke bütün gün böyle olsa. Hiçbir şeyin kesin olmadığı, kimsenin kimseyi yargılamadığı, yumuşak, gri bir sessizlik."],

  ["Zırhım her gün biraz daha hafifliyor. Ya da ben ağır şeyleri taşımayı bırakmayı öğreniyorum.",
   "İlk gün bütün teçhizatımı sırtımda taşıyordum: miğferi, kalkanı, rütbe nişanımı. Nişanı bir derenin içine bıraktım.",
   "Su onu alıp götürürken içimde bir şeyin gevşediğini hissettim. Sanki yıllardır sıkılı duran bir kemer çözülmüştü."],

  ["Ufuk hiç yaklaşmıyor. Ne kadar yürürsem yürüyeyim, hep aynı mesafede, hep aynı sabırla beni bekliyor.",
   "Gençken bunu bir oyun sanırdım, ufkun ardında bir şey olduğunu. Bir hazine, bir son, bir varış.",
   "Şimdi düşünüyorum ki belki mesele ona varmak değildir. Belki ufuk, insanın yürümeyi bırakmaması için oradadır."],

  ["Uzakta, bir tepenin yamacında tek bir pencere yanıyor. Kim bilir kim oturuyor orada, kimi bekliyor.",
   "O ışık bana kimsenin beni beklemediğini hatırlatıyor. Kimse kapıya bakıp 'Alden geç kaldı' demiyor.",
   "Ve yine de güzel. Birinin bir yerde birini beklemesi, dünyada hâlâ iyi bir şeylerin kaldığını gösteriyor. Bu da bana yetiyor."],

  ["Savaş insana nasıl öldürüleceğini öğretir. Nereye vurulacağını, ne zaman geri çekilineceğini, korkunun nasıl yutulacağını.",
   "Ama kimse nasıl yaşanacağını öğretmez. Bir sabaha nasıl uyanılır, bir yabancıyla nasıl konuşulur, nasıl dinlenir.",
   "Bunları yol öğretiyor bana. Yavaş yavaş, sabırla, bir annenin çocuğuna yürümeyi öğretmesi gibi."],

  ["Çocukken annem bir şarkı söylerdi. Hasat zamanı, buğday demetlerini bağlarken. Sözlerini çoktan unuttum.",
   "Ama ezgisi hâlâ adımlarımda. Uzun yürüyüşlerde fark etmeden mırıldanıyorum, ayaklarım onun ritmine uyuyor.",
   "Belki bir gün bir köyde biri o şarkıyı söyler ve sözlerini yeniden duyarım. Belki de bazı şeyler sadece ezgi olarak kalmalı."],

  ["Gece kamp ateşi sönerken düşüncelerim de yavaşça kül oluyor. Önce büyük alevler: pişmanlıklar, öfke, korku.",
   "Sonra küçük, kırmızı közler: bir yüz, bir söz, bir sabah. Onlar uzun süre yanıyor, sıcaklıklarını kaybetmeden.",
   "En sonunda sadece ısı kalıyor. Adı olmayan, şekli olmayan bir sıcaklık. Uyumadan önce ona sarılıyorum."],

  ["Yağmur herkese aynı yağar. Asker, kaçak, köylü, kral fark etmez. Hepimiz aynı damlalarla ıslanırız.",
   "Bugün bir ağacın altında bir çobanla yağmurun dinmesini bekledik. Konuşmadık. Sadece suyun sesini dinledik.",
   "Ayrılırken bana başını salladı, ben de ona. O kadar. Ama sanki birbirimize çok şey anlattık o sessizlikte."],

  ["Kılıcımın ağırlığını biliyorum, kaç okka geldiğini, nerede dengelendiğini. Elim onu gözüm kapalı tanır.",
   "Vicdanımın ağırlığını ise hâlâ tartıyorum. Bazı günler bir tüy kadar hafif, bazı geceler bir dağ kadar ağır.",
   "Belki ikisini aynı anda taşıyamam. Belki bir gün birini bırakmam gerekecek. Hangisini bırakacağımı biliyorum artık."],

  ["Yürümek düşünmektir. Adımlar bir ritim tutturduğunda zihin de açılıyor, düğümler kendi kendine çözülüyor.",
   "Durduğumda ise geçmiş yetişiyor. Bir bankta oturuyorum ve bir anda yıllar önceki bir sesi duyuyorum.",
   "Belki bu yüzden hep yoldayım. Kaçmak için değil; düşüncelerimin bana yetişmeden önce biraz nefes alabilmesi için."],

  ["Yabancı bir köyde bir çocuk bana güldü bugün. Sebepsizce, kocaman, bütün dişlerini göstererek.",
   "Zırhıma, yüzümdeki yaraya bakmadan. Ne olduğumu, nereden geldiğimi sormadan. Sadece güldü ve koşup gitti.",
   "Bütün savaşlardan, bütün zaferlerden daha gerçek bir şeydi o. Akşama kadar o gülüşü cebimde taşıdım."],

  ["Bazı yollar bir yere gitmez. İnsanı sadece bir yerden uzaklaştırır, o kadar. Benimki de belki öyle bir yol.",
   "Ama uzaklaştıkça içimde bir boşluk açılıyor. Eskiden dolu olan, gürültülü olan bir yer şimdi sessiz.",
   "Korkmuyorum o boşluktan artık. Belki oraya yeni şeyler sığar: hikâyeler, yüzler, tanımadığım insanların adları."],

  ["Hatırlamak unutmaktan daha yorucu. Unutmak kolay; bir kadeh, bir uyku, bir yol yeter.",
   "Hatırlamak ise her seferinde o anı yeniden yaşamak demek. Hem iyileri hem kötüleri, aynı keskinlikle.",
   "Ama hatırlamayı seçiyorum. Çünkü unutursam, yaşadıklarım hiç yaşanmamış gibi olur. Ve bazı şeyler yaşanmış olmayı hak ediyor."],

  ["Dağlar sabırlıdır. Binlerce yıldır aynı yerde duruyorlar, rüzgârı, karı, savaşları, kralları seyrediyorlar.",
   "Hiçbir kral onları fethedemedi aslında. Üstüne bayrak diktiler, adını değiştirdiler, ama dağ yine dağ olarak kaldı.",
   "Ben de onlardan öğrenmeye çalışıyorum. Bana ne ad verirlerse versinler, içimde değişmeden kalan bir şey olsun istiyorum."],

  ["Bir yabancıya ekmeğini uzatmak, bir orduya kılıç uzatmaktan daha cesurca. Bunu yolda öğrendim.",
   "Kılıcı uzatırken arkanda bin kişi vardır. Ekmeği uzatırken ise yalnızsın; ya geri çevrilirsen, ya alay edilirsen?",
   "Yine de uzatıyorlar. Bu yolda tanıştığım insanlar, hiç tanımadıkları bir kaçağa sofralarını açtılar. Bunu unutmayacağım."],

  ["Babam Aelwyn'i anlatırken gözleri hep ateşe bakardı. Sanki vadiyi alevlerin arasında görüyormuş gibi.",
   "Orada ekinler kimsenin atına çiğnenmezmiş. Çocuklar asker olmazmış. Kimse bir kralın hırsı için ölmezmiş.",
   "Şimdi düşünüyorum da, belki o vadiyi o da hiç görmedi. Belki bize bir yer değil, bir umut bırakmak istedi. Ben de onu taşıyorum."],

  { when: 'dead', l: [
   "Elin'in eli. Arabanın arkasından bana uzanan o küçük el. Gözlerimi kapadığımda hâlâ görüyorum.",
   "Yıllardır ondan tek bir haber gelmedi. Sarayın duvarları kimsenin sesini dışarı vermez. Öldüğünü biliyorum artık, kabul edemesem de.",
   "Bir mezarı bile yok. O yüzden onu her yere gömüyorum: bir çiçeğin dibine, bir derenin kıyısına, bir şarkının sonuna."] },

  { when: 'dead', l: [
   "Babam Aelwyn'i her akşam anlatırdı. Annem ise çok az. Bir keresinde sadece 'orada kimse kimseyi beklemez' demişti.",
   "Şimdi ikisi de yok. Elin de yok. Masalı bilen bir tek ben kaldım. Bazen bu, taşıyamayacağım kadar ağır geliyor.",
   "Ama birinin o vadiye varması lazım. Babamın sözünü, annemin sessizliğini, Elin'in küçük elini oraya götürmesi lazım."] },

  { when: 'alive', l: [
   "Elin yaşıyor. Bunu her sabah kendime yeniden söylüyorum, gece rüyada duymuş olmayayım diye.",
   "Yıllarca yasını tuttum. Şimdi o yasın nereye gideceğini bilmiyorum. Sevinç bile önce acıtıyormuş insanı.",
   "Ağabeyi için dua edermiş. Ben onu ölü bilirken, o beni yaşatıyormuş. Bunun karşılığını nasıl ödeyeceğim, bilmiyorum."] },

  { when: 'alive', l: [
   "Babam Aelwyn'i anlatırken hep 'hep birlikte' derdi. Hep birlikte gideceğiz. Ben bunu yıllarca unutmuşum.",
   "Elin'i ölü sandığım için yola tek başıma çıktım. Aelwyn'e tek başıma varmayı düşünüyordum.",
   "Şimdi yolun ortasında duruyorum ve bir soru var içimde: Babamın vadisine, kardeşim olmadan varırsam, ona gerçekten varmış olur muyum?"] },

  ["Corwin kötü şarkı söylerdi. Gerçekten çok kötü. Bütün bölük kulaklarını tıkardı, o daha yüksek sesle söylerdi.",
   "Bir keresinde ona Aelwyn'i anlattım. Gülmedi. 'Gideriz,' dedi, 'ikimiz. Ben şarkı söylerim, sen yolu bulursun.'",
   "Şimdi yolu buluyorum, Corwin. Ama şarkıyı kimse söylemiyor. Bazen ben söylüyorum, senin kadar kötü."],

  ["Annem her akşam pencerenin önüne bir mum koyardı. Babam dönerse yolu bulsun diye. Babam hiç dönmedi.",
   "Mum yine de her akşam yandı. Beş yıl boyunca. Annem son nefesini verdiği gece bile.",
   "Uzak bir köyde yanan bir pencere gördüğümde onu hatırlıyorum. Belki biri, bir yerde, hâlâ birini bekliyordur."],

  ["Kral Haldor'u hiç görmedim. Yüzünü bilmiyorum. Ama onun adına yanan köyleri biliyorum, onun adına kazılan mezarları.",
   "Sarayında, altın tabaklarda yemek yerken neyi düşünür acaba? Bir an olsun pencereden dışarı, bizim dünyamıza bakar mı?",
   "Bakmaz. Bakmadığı için kral. Biz baktığımız için hep ağlayanlarız."],

  ["Yolda insanlar krallığı anlatıyor. Yeni vergiler, yanan değirmenler, alınan çocuklar. Ben kaçtım ama krallık hâlâ orada.",
   "Bazen kendimi suçlu hissediyorum. Ben burada, güneşin altında yürürken birileri hâlâ benim taşıdığım mızrağı taşıyor.",
   "Ama bir şeyi öğrendim: Bir insan, dünyanın bütün yükünü sırtlanamaz. Belki önce kendi yükünü taşımayı öğrenmeli."],
];
// { when: 'dead' } Elin'den haber almadan önce, { when: 'alive' } onun yaşadığını duyduktan sonra
let lastMusing = -1;
function randomMusing() {
  const alive = !!flags.elinAlive;
  const pool = MUSINGS.map((m, i) => i).filter(i => !MUSINGS[i].when || (MUSINGS[i].when === 'alive') === alive);
  let i;
  do i = pool[(Math.random() * pool.length) | 0]; while (i === lastMusing && pool.length > 1);
  lastMusing = i;
  return (MUSINGS[i].l || MUSINGS[i]).map(t => ['', t]);
}
