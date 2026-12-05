// Kasabada geçen günlerle açılan yeni hikâye parçaları
// ---- kasabada geçen günlerle açılan yeni hikâye parçaları ----
FR('meryem').beats.push({ day: 4, tday: 2, note: 'Kocası Gareth\'e hâlâ mektup yazıyor. Hiçbirini göndermiyor.', lines: [
  ['HANCI ROWENA', 'Bir şey söyleyeyim mi? Gareth\'e hâlâ mektup yazıyorum. Her ayın ilk günü.'],
  ['HANCI ROWENA', 'Kasaba haberlerini yazarım. Tobin\'in yeni testisini, Lira\'nın yine kaybolduğunu, fırının çatısının aktığını...'],
  { who: 'HANCI ROWENA', opts: [
    { t: '"Nereye gönderiyorsun?"', fr: 1, next: [['HANCI ROWENA', 'Hiçbir yere. Tezgâhın altındaki sandıkta duruyorlar. Belki bir gün biri okur. Belki ben okurum, yaşlanınca.']] },
    { t: '"Bence o mektupları okuyor."', fr: 1, next: [['HANCI ROWENA', '...Sen tuhaf bir şövalyesin, Alden. Ama bu tuhaflığı sevdim.']] },
  ] }] });
FR('ali').beats.push({ day: 4, tday: 3, from: 13, note: 'Rowena için yaptığı testiyi hâlâ veremedi.', lines: [
  ['ÇÖMLEKÇİ TOBIN', 'Bak, bitti. Rowena\'nın testisi. Üstüne menekşe çizdim, onun en sevdiği çiçek.'],
  ['ÇÖMLEKÇİ TOBIN', 'Üç aydır bitmiş aslında. Ama her seferinde bir kusur buluyorum ve tekrar yapıyorum.'],
  { who: 'ÇÖMLEKÇİ TOBIN', opts: [
    { t: '"Kusur testide değil, cesarette."', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', '...Ha. Bir asker bana cesaret dersi veriyor. Hak ettim bunu.'], ['ÇÖMLEKÇİ TOBIN', 'Yarın. Yarın veriyorum. Belki.']] },
    { t: '"İstersen ben götürürüm."', fr: 1, next: [['ÇÖMLEKÇİ TOBIN', 'Olmaz! Yani... sağ ol. Ama bunu ben yapmalıyım. Kendi ellerimle.']] },
  ] }] });
FR('selim').beats.push({ day: 4, tday: 2, note: 'Haritasına Alden\'in anlattığı pınarı ekledi.', lines: [
  ['KÂTİP CEDRIC', 'Sen güneyden geldin, değil mi? Brynmoor yolundan. O yolun haritam eski, yirmi yıllık.'],
  ['KÂTİP CEDRIC', 'Anlat bana: yolda ne gördün? Pınarlar, kulübeler, yollar...'],
  { who: 'ALDEN', opts: [
    { t: 'Pınarı ve taşa kazınmış isimleri anlat', fr: 1, next: [['KÂTİP CEDRIC', '"Ewan ve Mira, ilk bahar"... Ne güzel. Bunu da çiziyorum. Haritada yeri olmalı.'], ['', 'Cedric küçük bir pınar çizdi ve yanına minicik harflerle yazdı: "Alden\'in pınarı".']] },
    { t: 'Terk edilmiş kulübeyi anlat', fr: 1, next: [['KÂTİP CEDRIC', 'Elsbeth ve Tomas... Haritalarda evler hep boş görünür. Oysa her birinin içinde bir mektup vardır.']] },
  ] }] });
FR('lale').beats.push({ day: 4, tday: 3, note: 'Defterine "bitmeyen yolculuk" için resimler çiziyor.', lines: [
  ['LIRA', 'Bak! Defterim! Senin anlattığın "bitmeyen yolculuk" için resimler çizdim.'],
  ['', 'Sayfalarda eğri büğrü dağlar, mor ağaçlar ve kocaman miğferli küçük bir adam var.'],
  { who: 'ALDEN', opts: [
    { t: '"Bu ben miyim?"', fr: 1, next: [['LIRA', 'Tabii ki sensin! Bak, kılıcın bile var. Ama kılıcını kınında çizdim. Çünkü sen kavga etmeyi sevmiyorsun.']] },
    { t: '"Çok güzel olmuş."', fr: 1, next: [['LIRA', 'Gerçekten mi? Babama da gösterecektim... Neyse, sana gösterdim işte!']] },
  ] }] });
FR('zehra').beats.push({ day: 4, tday: 2, note: 'Oğlu asker olmak istiyor. Alden\'den ona savaşı anlatmasını istedi.', lines: [
  ['MANAV GWEN', 'Alden, bir şey isteyeceğim. Oğlum Robin on dört yaşında. Asker olmak istiyor.'],
  ['MANAV GWEN', 'Parlak zırhlar, sancaklar, şarkılar... Kafası onlarla dolu. Bir şövalyeyi dinlerse belki...'],
  { who: 'ALDEN', opts: [
    { t: '"Ona gerçeği anlatırım."', fr: 2, next: [['', 'O akşam Robin\'le pazar yerinin kenarında oturdun. Sancakları değil, çamuru anlattın. Şarkıları değil, sessizliği.'],
      ['MANAV GWEN', 'Robin bütün gece uyumadı. Sabah bana yardım etti, tezgâhı kurdu. Hiç konuşmadı ama... teşekkür ederim.']] },
    { t: '"Bu onun kararı, Gwen."', fr: 1, next: [['MANAV GWEN', 'Biliyorum. Ama bir annenin korkusu da bir karardır.']] },
  ] }] });
FR('yusuf').beats.push({ day: 4, tday: 3, note: 'Alden\'in portresini yaptı. "Yorgun ama yolda" diye isim koydu.', lines: [
  ['RESSAM ANSEL', 'Dur, kıpırdama. Bu sefer gerçekten. Senin resmini yapıyorum.'],
  ['', 'Bir saat oturdun. Ansel hiç konuşmadı, sadece fırçası tuvalde fısıldadı.'],
  ['RESSAM ANSEL', 'İşte. Adını "Yorgun ama yolda" koydum. Beğendin mi?'],
  { who: 'ALDEN', opts: [
    { t: '"Bu adam... huzurlu görünüyor."', fr: 1, next: [['RESSAM ANSEL', 'Öyle mi? Ben sadece gördüğümü çizdim, dostum.']] },
    { t: '"Gözlerimi çok yorgun çizmişsin."', fr: 1, next: [['RESSAM ANSEL', 'Gözlerin yorgun. Ama bak, ayakların yola dönük. İkisi birden doğru.']] },
  ] }] });
