// Yaşlı Edmund'un her gün bir parça anlattığı hikâye
// ---- Yaşlı Edmund'un hikâyesi: her gün bir bölüm ----
const EDMUND_SAGA = [
  [['YAŞLI EDMUND', 'Ben denizde doğdum sayılır. Gümüş Kıyı\'da, bir deniz fenerinde. Babam feneri yakardı.'],
   ['YAŞLI EDMUND', 'Her gece kırk iki basamak çıkardı. Bir gece bile atlamadı. "Bir gemi bu ışığa güveniyor olabilir," derdi.'],
   ['YAŞLI EDMUND', 'Çocukken o ışığın bütün dünyayı aydınlattığını sanırdım. Sonra büyüdüm ve dünyanın ne kadar karanlık olduğunu gördüm.']],
  [['YAŞLI EDMUND', 'On altı yaşımda "Kırlangıç" adında bir tüccar gemisine yazıldım. Babam bir şey demedi, sadece elimi sıktı.'],
   ['YAŞLI EDMUND', 'Kaptanımız Orla adında bir kadındı. Tek gözü vardı ve tek bir kuralı: "Denize küsme. Deniz seni sevmek zorunda değil."'],
   ['YAŞLI EDMUND', 'Baharat taşıdık, ipek taşıdık, bir keresinde bir kafes dolusu konuşan kuş taşıdık. Hepsi küfür ediyordu. Kaptan çok severdi onları.']],
  [['YAŞLI EDMUND', 'Sonra Sis Adaları\'nın açığında fırtına bastırdı. Üç gün üç gece... Direk kırıldı, gemi ikiye ayrıldı.'],
   ['YAŞLI EDMUND', 'Ben bir fıçıya sarıldım. İki gün denizde kaldım. Kuşlar bile beni ölü sandı.'],
   ['YAŞLI EDMUND', 'Kıyıya vurduğumda yemin ettim: bir daha denizi görmeyecektim. Ve yürümeye başladım. İçerilere, hep içerilere.'],
   { who: 'YAŞLI EDMUND', opts: [
     { t: '"Ben de savaştan sonra yürümeye başladım."', fr: 1, next: [['YAŞLI EDMUND', 'Biliyorum evlat. Aynı yürüyüş. Bazıları sudan kaçar, bazıları ateşten.']] },
     { t: '(Sessizce dinle)', fr: 1, next: [['', 'Edmund gözlerini kapadı. Sanki hâlâ dalgaların sesini duyuyordu.']] },
   ] }],
  [['YAŞLI EDMUND', 'Vellmere\'ye bir kış günü geldim. Ayaklarım kanıyordu, cebimde tek bir bakır yoktu.'],
   ['YAŞLI EDMUND', 'Fırıncının kızı Ada bana bir somun ekmek uzattı. Para istemedi. Sadece "Yarın da gel," dedi.'],
   ['YAŞLI EDMUND', 'Ertesi gün de gittim. Ondan sonraki gün de. Kırk yıl boyunca her sabah o fırına gittim. Onunla evlendim, evlat.']],
  [['YAŞLI EDMUND', 'Ada üç kış önce gitti. Uykusunda. Gülümsüyordu, bunu biliyorum.'],
   ['YAŞLI EDMUND', 'Bu banka neden oturuyorum biliyor musun? Buradan pazardan gelen yol görünüyor. Ada her sabah o yoldan gelirdi.'],
   { who: 'YAŞLI EDMUND', opts: [
     { t: '"Denizi hiç özlemedin mi?"', fr: 1, next: [['YAŞLI EDMUND', 'Deniz içimde, evlat. Hiç çıkmadı ki. Ada bile kokusunu alırdı saçlarımda.'],
       ['YAŞLI EDMUND', 'Peki ya senin denizin neresi? Herkesin bir denizi vardır. Kaçtığı ama hiç bırakamadığı.']] },
     { t: '"Hikâyen için teşekkür ederim."', fr: 1, next: [['YAŞLI EDMUND', 'Asıl ben teşekkür ederim. Dinleyen olmayınca hikâye ölür. Sen onu yaşattın.']] },
   ] }],
];
function talkEdmund(n) {
  const part = flags.edPart || 0, opts = [];
  if (part < EDMUND_SAGA.length && !dayFlags.edToday) opts.push({ t: 'Yanına otur, hikâyesini dinle (1 saat)', fx: () => {
    dayFlags.edToday = true; flags.edPart = part + 1; clock += 60; P.stam = Math.min(100, P.stam + 30); addFriend(n, 1);
    say(EDMUND_SAGA[part], null, n);
  } });
  opts.push({ t: 'Biraz laflamak', next: [[n.name, TALK.t3[(n.talkN - 1) % TALK.t3.length]]] }, { t: 'Sonra' });
  const head = part === 0 ? 'Otur evlat, otur. Bu bankta oturan herkes bir hikâye dinler. Kural böyle.'
    : part >= EDMUND_SAGA.length ? 'Hikâyem bitti evlat. Ama yine de otur. Sessizlik de bir hikâyedir.'
    : dayFlags.edToday ? 'Bugünlük bu kadar. Yaşlı adamın sesi de yorulur. Yarın devam ederiz.' : 'Nerede kalmıştık? Ha, evet...';
  say([[n.name, head], { who: n.name, opts }], null, n);
}
FR('t2').evTalk = talkMaude;
FR('t3').evTalk = talkEdmund;
