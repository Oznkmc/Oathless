// Yol olayları, dinlenme yerleri, mesafe taşları, NPC saatleri, koyunlar
// =====================================================================
//  YOL OLAYLARI, DİNLENME YERLERİ, MESAFE TAŞLARI, SAAT DÜZENİ
//  Her günün yolunda isteğe bağlı küçük karşılaşmalar var. Hepsi zaman alır:
//  hepsine durursan akşamı yolda yakalarsın. Seçim senin.
// =====================================================================
const dayStart = i => i === 0 ? 0 : CH[i - 1].end;
const evTy = (i, f) => dayStart(i) + (CH[i].end - dayStart(i)) * f;
const evPos = (i, f, side, d = 4.6) => { const ty = evTy(i, f); return { x: (roadX(ty) + side * d) * T, y: ty * T }; };
const evState = id => (flags.ev || {})[id];
const setEv = (id, v) => { (flags.ev || (flags.ev = {}))[id] = v; };
const hourNow = () => clock / 60;
const fmtH = h => h < 0.75 ? 'yarım saat' : h < 1.25 ? '1 saat' : (Math.round(h * 2) / 2).toString().replace('.5', ' buçuk') + ' saat';
const WALK_TPH = 80;                // ortalama yürüyüş: oyun saatinde ~80 karo

// ---- olay kişileri ----
Object.assign(NPC_SPR, {
  aldous: spr(npcRows('y', 'F', 'n', 'N')), fenwick: spr(npcRows('n', 'f', 'r', 'C')), tamsin: spr(npcRows('p', 'f', 'g', 'G')),
  corin: spr(npcRows('n', 'f', 'c', 'C')), hild: spr(npcRows('N', 'F', 'M', 'N')), edda: spr(npcRows('e', 'f', 'o', 'O')),
  brannoc: spr(npcRows('y', 'F', 'H', 's')),
});
const P_COBAN = evPos(0, 0.55, 1), P_ARABA = evPos(1, 0.18, 1, 3.6), P_OZAN = evPos(1, 0.75, -1),
      P_CORIN = evPos(2, 0.3, 1), P_HILD = evPos(3, 0.25, -1);
const P_EDDA = { x: (RX0 + 11) * T, y: (SH - 320.6) * T }, P_BRAN = { x: (RX0 - 3) * T, y: (SH - 412.5) * T };
const hasReady = () => Object.keys(FOOD).find(k => FOOD[k].eat && has(k));
const EVNPC = [
  { id: 'aldous', name: 'ÇOBAN ALDOUS', day: 0, ox: P_COBAN.x, oy: P_COBAN.y, r: 0, evTalk: talkAldous },
  { id: 'fenwick', name: 'TÜCCAR FENWICK', day: 1, ox: P_ARABA.x + 20, oy: P_ARABA.y + 6, r: 0, evTalk: n => {
    const st = evState('araba');
    if (st === 'done') return say([[n.name, 'Tekerlek tıkır tıkır! Yolun açık olsun, dostum.']]);
    const first = !evState('fenwick_seen'); setEv('fenwick_seen', true);
    say([...(first ? [[n.name, 'Hey, yol... Valkar!'], ['', '(Fenwick kesesini aceleyle arabanın altına itti.)'],
        [n.name, 'Alacak bir şeyim yok, asker. Vergimi de verdim, iki kez. Bir kez sizin kâhyanıza, bir kez de sizin kâhyanızın kâhyasına.'],
        ['ALDEN', 'Vergi toplamıyorum. Artık kimsenin askeri değilim.'],
        [n.name, '...Öyle mi diyorsun? Eh, tekerlek çukurda, seçici olacak hâlim yok.']] : []),
      [n.name, 'Şu lanet tekerlek çukura girdi, dingil çatladı. Tek başıma kaldıramıyorum.'],
      [n.name, 'Yardım edersen karşılıksız bırakmam. Bir dal parçasıyla dingili sararız, çivileri de bende.'],
      { who: n.name, opts: [
        { t: 'Tamir et (1 saat · 2 kuru dal · sende ' + (P.bag.dal || 0) + ')', cond: () => has('dal', 2), fx: () => {
          P.bag.dal -= 2; clock += 60; setEv('araba', 'done'); P.gold += 9; give('peynir', 1); addFriend(n, 1);
          say([['', 'Arabayı omuzladım, Fenwick dingili sardı. Bir saat sonra tekerlek yeniden dönüyordu.'],
            [n.name, 'Valkar askerleri güney yolunda kaçak arıyormuş, duydun mu? Bana sorarsan kimseyi görmedim.'],
            [n.name, 'Ve seni de görmedim. Al şunu: dokuz sikke ve bir kalıp peynir.'], ['', '(+9 sikke · +1 Peynir)']]);
        } },
        { t: 'Kusura bakma, akşama yetişmeliyim', next: [[n.name, 'Eh, herkesin kendi yolu var. Biri gelir elbet.']] },
      ] }], null, n);
  } },
  { id: 'tamsin', name: 'OZAN TAMSIN', day: 1, ox: P_OZAN.x, oy: P_OZAN.y, r: 0, evTalk: n => {
    if (evState('ozan') === 'done') return say([[n.name, 'Şarkı yolda biter, yolcu. Sonra bir başkası başlar.']]);
    say([[n.name, 'Bir yolcu...'], ['', '(Tamsin lavtasını kucağına çekti, gözü zırhımdaydı.)'],
      [n.name, 'Ozanların şarkıları askerleri pek eğlendirmez. Geçen yıl bir köyde lavtamı kırdılar. Beni de mi susturmaya geldin?'],
      ['ALDEN', 'Hayır. O zırhı yalnızca çıkaracak başka bir şeyim olmadığı için giyiyorum.'],
      [n.name, '...Peki. Otur öyleyse. Ben Tamsin. Köy köy dolaşıp şarkı söylerim. Karşılığında bir tas çorba, bir avuç hikâye.'],
      { who: n.name, opts: [
        { t: 'Yanına otur, şarkısını dinle (30 dk)', fr: 1, fx: () => {
          clock += 30; P.stam = 100; setEv('ozan', 'done'); playTune();
          say([['', 'Tamsin lavtasını akort etti ve kısık sesle söylemeye başladı:'],
            [n.name, '"Valkar\'ın oğulları gitti kuzeye, mor sancak altında... Döndüklerinde kimse tanımadı onları."'],
            ['', 'Şarkı bittiğinde ikimiz de bir süre sustuk. Bacaklarımdaki ağırlık gitmişti.'],
            [n.name, 'Bu şarkıyı yazdığımda kimin için olduğunu bilmiyordum. Şimdi biliyorum galiba.'], ['', '(Dinçliğin tamamen doldu)']]);
        } },
        { t: 'Selam verip geç', next: [[n.name, 'Yolun açık olsun! Bir gün şarkıma girersen şaşırma.']] },
      ] }], null, n);
  } },
  { id: 'corin', name: 'GENÇ ASKER', day: 2, ox: P_CORIN.x, oy: P_CORIN.y, r: 0, evTalk: n => {
    const st = evState('corin');
    if (st) return say([[n.name, st === 'fed' ? 'Ekmeğin için... sağ ol. Adım Corin. Unutmayacağım.' : 'Belki sen haklısın. Belki kaçmak da bir yol.']]);
    say([['', 'Çalıların arasında Valkar üniformalı bir genç büzülmüş oturuyor. Beni görünce kılıcına uzandı.'],
      [n.name, 'Yaklaşma! Seni... seni komutan mı gönderdi?'],
      { who: 'ALDEN', opts: [
        { t: 'Ekmeğini paylaş (1 yiyecek)', cond: () => !!hasReady(), fx: () => {
          const k = hasReady(); P.bag[k]--; setEv('corin', 'fed'); clock += 20; n.name = 'CORIN';
          say([['', 'Çantamdan ' + FOOD[k].name.toLowerCase() + ' çıkarıp uzattım. Bir an tereddüt etti, sonra kurt gibi yedi.'],
            ['CORIN', 'Üç gündür bir şey yemedim. Adım Corin. Kuledeki nöbetten kaçtım.'],
            ['CORIN', 'Kuledeki kırmızı ışık... O bir işaret. Kaçakları gözlüyorlar. Sen de dikkatli ol.'],
            ['', 'Corin kuzeye değil, batıya, ormanın içine yürüdü. Belki bir gün yollarımız yine kesişir.']]);
        } },
        { t: '"Korkma. Ben de kaçağım."', fx: () => {
          setEv('corin', 'talked'); clock += 10;
          say([[n.name, '...Sen de mi? Ama o zırh... Demek ki zırhın altında da insan var.'],
            [n.name, 'Kuledeki kırmızı ışıktan uzak dur. Kaçakları gözlüyorlar.']]);
        } },
        { t: 'Görmezden gel ve yürü' },
      ] }], null, n);
  } },
  { id: 'hild', name: 'ODUNCU HILD', day: 3, ox: P_HILD.x, oy: P_HILD.y, r: 0, evTalk: n => {
    if (evState('hild') === 'done') return say([[n.name, 'Dağ eteğinde ateşsiz kalma, duydun mu? Gece taş bile donar.']]);
    const first = !evState('hild_seen'); setEv('hild_seen', true);
    say([...(first ? [['', '(Hild beni görünce baltasını yere bırakmadı.)'],
        [n.name, 'Valkar askerleri geçen kış odunluğumu yakıp ısındılar. Bütün kışı komşunun ahırında geçirdim.'],
        [n.name, 'Ne istiyorsun?'], ['ALDEN', 'Hiçbir şey. Geçip gidiyorum. Ben o ordudan kaçtım.'],
        [n.name, 'Hm. Kaçmış olsan da yakmış olsan da benim için aynı zırh.'], ['', '(Bir süre sustu. Sonra kütüklere baktı.)']] : []),
      [n.name, 'Kış yaklaşıyor, odunluk yarı boş. Şu kütükleri kulübeye taşımam gerek ama sırtım eskisi gibi değil.'],
      { who: n.name, opts: [
        { t: 'Odun taşımasına yardım et (45 dk)', fr: 1, fx: () => {
          clock += 45; setEv('hild', 'done'); give('dal', Math.max(0, Math.min(4, 6 - (P.bag.dal || 0))), true); P.food = Math.min(100, P.food + 20);
          say([['', 'Kütükleri sırtladım. Kılıç taşımaktan daha ağır, ama nedense daha hafif geldi.'],
            [n.name, 'Eline sağlık. Bir Valkar askerinden bunu beklemezdim. Al şu dalları, bir de şu kâseyi bitir: arpa çorbası.'],
            [n.name, 'Dağ eteğinde geceler buz gibidir. Ateşsiz kalma.'], ['', '(Çantan dalla doldu · +20 tokluk)']]);
        } },
        { t: 'Kusura bakma, yolum uzun', next: [[n.name, 'Git hadi. Ama akşam olmadan ateş yak, beni dinle.']] },
      ] }], null, n);
  } },
  { id: 'edda', name: 'ARICI EDDA', day: 4, ox: P_EDDA.x, oy: P_EDDA.y, r: 0, evTalk: n => {
    if (evState('edda') === 'done') return say([[n.name, 'Arılar seni sevdi. Bu kolay olmaz, bilesin.']]);
    const first = !evState('edda_seen'); setEv('edda_seen', true);
    say([...(first ? [[n.name, 'Dur orada! Valkar zırhıyla bir adım daha atarsan kovanı üstüne açarım. Arılarım askerleri hiç sevmez.'],
        ['ALDEN', 'Kılıcımı şu taşın üstüne bırakıyorum. Bak. Ben artık asker değilim.'],
        [n.name, '...Bu zırhla buraya kadar gelen ilk kişi sensin ki kılıcını kendiliğinden bıraktı.']] : []),
      [n.name, 'Dün geceki rüzgâr çiti devirdi. Keçiler kovanlara dadanmadan onarmam lazım.'],
      { who: n.name, opts: [
        { t: 'Çiti onarmaya yardım et (45 dk)', fr: 1, fx: () => {
          clock += 45; setEv('edda', 'done'); give('bal', 2, true);
          say([['', 'Kazıkları yeniden çaktım. Arıların vızıltısı, ordudaki davullardan çok daha güzel bir ritimdi.'],
            [n.name, 'Arılar kimseye hizmet etmez, biliyor musun? Sadece çiçekten çiçeğe giderler. Bal da kendiliğinden olur.'],
            [n.name, 'Al, iki petek bal. Yolda tatlı bir şey lazım olur.'], ['', '(+2 Bal)']]);
        } },
        { t: 'Geçerken selam ver', next: [[n.name, 'Selam yolcu! Seyir Tepesi şuradan yukarı, manzarası güzeldir.']] },
      ] }], null, n);
  } },
  { id: 'brannoc', name: 'HACI BRANNOC', day: 4, ox: P_BRAN.x, oy: P_BRAN.y, r: 0, evTalk: n => {
    if (evState('brannoc') === 'done') return say([[n.name, 'Köprü onarılınca denizi göreceğim. Belki sen de gelirsin.']]);
    const first = !evState('brannoc_seen'); setEv('brannoc_seen', true);
    say([...(first ? [[n.name, 'Bir asker... Yetmiş yaşındayım evlat. Benden alacağın bir şey kalmadı, korkmama da gerek yok.']] : []),
      [n.name, 'Köprü yıkılmış, değil mi? Ben de üç gündür burada bekliyorum. Acelem yok aslında.'],
      { who: n.name, opts: [
        { t: 'Yanına oturup dinlen (30 dk)', fr: 1, fx: () => {
          clock += 30; P.stam = 100; setEv('brannoc', 'done');
          say([[n.name, 'Yetmiş yaşındayım. Hayatım boyunca hiç deniz görmedim. Ölmeden görmek istiyorum.'],
            [n.name, 'Gençken hep "sonra" dedim. Önce tarla, sonra çocuklar, sonra torunlar... Sonra bir sabah kalktım ve yürüdüm.'],
            ['', 'Nehrin sesini dinleyerek bir süre oturduk. (Dinçliğin tamamen doldu)']]);
        } },
        { t: 'İyi yolculuklar dile', next: [[n.name, 'Sana da evlat. Sen de bir şey bekliyorsun gibi... ama ne olduğunu bilmiyorsun.']] },
      ] }], null, n);
  } },
];
function talkAldous(n) {
  const st = evState('coban');
  if (st === 'done') return say([[n.name, 'Koyunlarım tamam, sağ ol. Yolun açık olsun, evlat.']]);
  if (st === 'active') {
    const left = SHEEP.filter(s => s.st !== 'home').length;
    if (left) return say([[n.name, left + ' koyun daha kayıp. Yaklaşınca sesimi duyup dönerler.']]);
    setEv('coban', 'done'); clock += 10; give('peynir', 2, true); addFriend(n, 1);
    return say([[n.name, 'Hepsi burada! Bak şu Bulut\'a, yine en son o geldi.'],
      [n.name, 'Oğlum Cade de koyunları böyle toplardı. Beş kış önce Valkar\'ın askerleri onu aldı götürdü.'],
      [n.name, 'Kaçtığını söylediğinde inanmak istemedim. Ama bir asker koyun toplamaz. ...Gözlerin de yeterince anlatıyor.'],
      [n.name, 'Al, iki kalıp koyun peyniri. Yolda açlık kötüdür.'], ['', '(+2 Peynir)']], null, n);
  }
  if (!evState('coban_seen')) {
    return say([['', '(Yaşlı çoban beni görünce asasını iki eliyle kavradı.)'],
      [n.name, 'Valkar zırhı... Koyunlarımı da mı almaya geldin? Oğlumu aldığınız yetmedi mi?'],
      { who: 'ALDEN', opts: [
        { t: 'Hiçbir şey almaya gelmedim. Ordudan kaçtım.', fx: () => { setEv('coban_seen', true); talkAldous(n); },
          next: [[n.name, '...Kaçtın mı?'], [n.name, 'Kaçanları asarlar, bilirsin. Demek ki ya delisin ya da gerçekten bıkmışsın.']] },
        { t: 'Bir şey demeden yürü', next: [['', '(Çoban, ben uzaklaşana dek asasını indirmedi.)']] },
      ] }], null, n);
  }
  say([[n.name, 'Kurtların uluması koyunlarımı ürküttü, dört tanesi ormanın kıyısına dağıldı.'],
    [n.name, 'Bu bacaklar artık onlara yetişemiyor. Madem asker değilsin...'],
    { who: n.name, opts: [
      { t: 'Koyunları toplamana yardım edeyim', fx: () => { setEv('coban', 'active'); toast('Kaçan koyunlara yaklaş: seni görünce çobana dönerler.', 4); } },
      { t: 'Kusura bakma, yolum uzun', next: [[n.name, 'Anlarım evlat. Akşam olmadan kampına yetiş.']] },
    ] }], null, n);
}
function playTune() {
  if (!MUS || !MUS.on) return;
  const t0 = AC.currentTime + 0.3;
  ['A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4', 'G4', 'A4'].forEach((m, i) => flute(t0 + i * 0.45, midiOf(m), 0.42, 0.06, MUS.master));
}
NPCS.push(...EVNPC);
resetNPCs();
// ---- saat düzeni: insanlar her saatte orada değil ----
const HOURS = { child: [8, 19], v1: [7, 20], v2: [7, 20], smith: [7, 20], lale: [8, 21], zehra: [7, 14], yusuf: [8, 18],
  t1: [6, 16], t2: [8, 17], t3: [9, 20] };
for (const n of NPCS) if (HOURS[n.id]) n.hours = HOURS[n.id];
const present = n => !n.hidden && (!n.hours || (hourNow() >= n.hours[0] && hourNow() < n.hours[1]));
const SHOP_HOURS = { smith: [7, 20], manav: [7, 14], firin: [6, 16], farm: [7, 20] };
const SHOP_CLOSED = { smith: 'Örs soğudu, ocak söndü. Sabah gel, gezgin.', manav: 'Tezgâhı topladım. Pazar sabahları kurulur.',
  firin: 'Ekmekler sabah çıkar, öğleden sonra hepsi biter. Yarın erken gel.', farm: 'Ambarı kilitledim. Sabah gel.' };
// hikâye parçaları da bazen belli saatleri bekler
{
  const F = id => FRIENDS.find(n => n.id === id);
  Object.assign(F('lale').beats[1], { from: 17, wait: 'Akşamüstü kuzey kapısına gel. Sana bir şey anlatacağım... ama sadece gün batarken.' });
  Object.assign(F('ali').beats[1], { from: 13, wait: 'Sabahları çamur hazırlarım, konuşacak vaktim olmaz. Öğleden sonra çarkın başına gel.' });
  const inn = F('meryem'), innAfter = inn.after;
  inn.after = n => clock < 17 * 60
    ? say([[n.name, 'Odalar akşamüstü hazırlanır, yolcu. Hava kararmaya başlayınca gel; çorba da o vakit pişer.']], null, n)
    : innAfter(n);
}
// ---- dinlenme yerleri, mesafe taşları, olay nesneleri ----
const RESTS = [];
for (let i = 0; i < 4; i++) for (let ty = dayStart(i) - 30; ty > CH[i].end + 15; ty -= 48) {
  if (ty > VY - 14 && ty < VY + 11) continue;
  RESTS.push({ kind: 'stump', x: (roadX(ty) + 3.0) * T, y: ty * T });
}
for (const [dx, dy] of [[2.8, 305], [-2.6, 372], [2.9, 398]]) RESTS.push({ kind: 'stump', x: (RX0 + dx) * T, y: (SH - dy) * T });
RESTS.push({ kind: 'well', x: WELL.x, y: WELL.y + 4 });
for (const o of TOWN_OBJ) if (o.kind === 'bench') RESTS.push({ kind: 'bench', x: o.x, y: o.y });
const MILES = [];
for (let i = 0; i < 4; i++) for (const f of [0.03, 0.5]) { const ty = evTy(i, f); MILES.push({ x: (roadX(ty) - 3.2) * T, y: ty * T }); }
const PROPS = [
  { id: 'pinar', ...evPos(0, 0.28, -1), draw: drawSpring, act: actSpring },
  { id: 'kulube', ...evPos(0, 0.8, -1, 5), draw: drawHut, act: actHut },
  { id: 'araba', ...P_ARABA, day: 1, draw: drawCart },
  { id: 'bogurtlen', ...evPos(2, 0.62, -1), draw: drawBushes, act: actBerries },
  { id: 'sunak', ...evPos(3, 0.6, 1), draw: drawAltar, act: actAltar },
  { id: 'kovan', x: P_EDDA.x + 30, y: P_EDDA.y + 4, draw: drawHives },
];
const CLEAR = [...PROPS, ...EVNPC.map(n => ({ x: n.ox, y: n.oy }))].map(o => ({ tx: o.x / T, ty: o.y / T, r: 3.4 }));
const inClear = (tx, ty) => CLEAR.some(c => Math.abs(tx + 0.5 - c.tx) < c.r && Math.abs(ty + 0.5 - c.ty) < c.r * 0.8);

function actSpring() {
  if (!evState('pinar')) {
    setEv('pinar', 1); clock += 20; P.stam = 100;
    say([['', 'Kayaların arasından buz gibi bir pınar akıyor. Avuçlarımla içtim, yüzümü yıkadım.'],
      ['', 'Taşın üstüne biri isimler kazımış: "Ewan ve Mira, ilk bahar." Kim bilir şimdi neredeler.'],
      ['', 'Ordudayken pınar başlarında hep nöbet tutardık; düşman suyu zehirler diye. Bugün sadece su içiyorum.'],
      ['', '(Dinçliğin tamamen doldu. Pınar başlarında, kütüklerde ve banklarda E ile dinlenebilirsin.)']]);
  } else rest('spring');
}
function actHut() {
  if (evState('kulube')) return say([['', 'Kulübenin kapısı rüzgârda gıcırdıyor. İçeride başka bir şey kalmadı.']]);
  say([['', 'Yolun kenarında terk edilmiş bir kulübe. Çatısı yarı çökmüş, kapısı aralık.'],
    { title: 'TERK EDİLMİŞ KULÜBE', opts: [
      { t: 'İçeriye bak (30 dk)', fx: () => {
        setEv('kulube', 1); clock += 30; give('dal', Math.max(0, Math.min(2, 6 - (P.bag.dal || 0))), true);
        say([['', 'İçerisi toz ve örümcek ağı. Ocağın yanında kuru dallar, masada katlanmış bir mektup.'],
          ['MEKTUP', '"Sevgili Tomas, hasat bitti. Çocuklar her akşam yola bakıyor. Savaş bitince dön. Kapıyı hiç kilitlemiyoruz. — Elsbeth"'],
          ['', 'Kapı gerçekten kilitli değildi. Ama içeride kimse yoktu. Mektubu katlayıp yerine koydum.'],
          ['', '(Ocağın yanındaki dalları aldın)']]);
      } },
      { t: 'Rahatsız etme, devam et' },
    ] }]);
}
function actBerries() {
  if (evState('bogurtlen')) return say([['', 'Çalılarda olgun böğürtlen kalmadı. Parmaklarım hâlâ mor.']]);
  say([['', 'Yol kenarında böğürtlen çalıları. Dallar olgun, mor meyveyle dolu.'],
    { title: 'BÖĞÜRTLEN ÇALILIĞI', opts: [
      { t: 'Böğürtlen topla (20 dk)', fx: () => {
        setEv('bogurtlen', 1); clock += 20; give('bogurtlen', 4, true);
        say([['', 'Dikenler ellerimi çizdi ama değdi. Avuç avuç topladım. (+4 Böğürtlen · Y ile yenir)']]);
      } },
      { t: 'Geç' },
    ] }]);
}
function actAltar() {
  if (evState('sunak')) return say([['', 'Sunağın üstünde Valkar arması, diğer miğferlerin arasında duruyor. Orada kalsın.']]);
  say([['', 'Eski bir taş sunak. Üstünde paslı miğferler, kırık kılıçlar, solmuş sancak parçaları var.'],
    ['', 'Benden önce geçen askerler bırakmış. Savaşı burada, dağın eteğinde bırakıp gitmişler.'],
    { title: 'TAŞ SUNAK', opts: [
      { t: 'Göğsündeki Valkar armasını sunağa bırak', fx: () => {
        setEv('sunak', 1); clock += 20; P.stam = 100; P.hp = P.maxHp;
        say([['', 'Armayı zırhımdan söktüm. On iki yıl göğsümde taşıdığım şey, avucumda ne kadar da küçükmüş.'],
          ['', 'Diğer miğferlerin yanına koydum. Rüzgâr sancak parçalarını dalgalandırdı, sanki biri "tamam" dedi.'],
          ['', '(Canın ve dinçliğin tamamen doldu)']]);
      } },
      { t: 'Henüz hazır değilim', next: [['', 'Belki dönüşte. Belki hiç. Arma şimdilik göğsümde kalsın.']] },
    ] }]);
}
function rest(kind) {
  if (P.stam >= 95) { toast('Dinlenmeye ihtiyacım yok, bacaklarım dinç.'); return; }
  clock += 30; P.stam = Math.min(100, P.stam + 55);
  const L = { stump: ['Kütüğe oturup çizmelerimi çıkardım. Ayaklarım derin bir nefes aldı.', 'Bir süre oturup bulutları izledim.'],
    spring: ['Pınardan içip bir süre suyun sesini dinledim.'], well: ['Kuyunun taşına yaslanıp soluklandım.'],
    bench: ['Bankta oturup gelip geçenleri izledim.', 'Kasabanın sesleri arasında gözlerimi bir süre kapadım.'] }[kind];
  toast(L[(Math.random() * L.length) | 0] + ' (+30 dk)', 3);
  sfx(330, 0.3, 'triangle', 220, 0.04); popups.push({ x: P.x, y: P.y - 24, t: 0, text: 'z z' });
}
function readMile() {
  const ty = P.y / T, lines = [];
  const lm = LANDMARKS().find(l => l.y < P.y - 3 * T);
  if (lm) lines.push(['MESAFE TAŞI', tc(lm.n) + ': yaklaşık ' + fmtH((ty - lm.y / T) / WALK_TPH) + ' yürüyüş. Kuzeye.']);
  if (!lines.length) lines.push(['MESAFE TAŞI', 'Taşın üstündeki yazı aşınmış. Sadece kuzeyi gösteren bir ok seçilebiliyor.']);
  lines.push(['', 'Saat şimdi ' + hhmm(clock) + '. Karanlık 20:00\'de çöker.']);
  say(lines);
}
// ---- koyunlar (Çoban Aldous) ----
const SHEEP_S = spr(['..kkkkkk....', '.kyyyyyyk...', 'kyyyyyyyykkk', 'kyyyyyyyykNk', 'kyyyyyyyykkk', '.kyyyyyyk...', '..kN..kN....', '..kk..kk....']);
let SHEEP = [];
function spawnSheep() {
  SHEEP = [];
  if (ch !== 0 || evState('coban') === 'done') return;
  for (const [dx, dy] of [[-80, -50], [75, -70], [-60, 70], [95, 40]]) {
    let x = P_COBAN.x + dx, y = P_COBAN.y + dy;
    for (let k = 0; k < 20 && hitWorld(x, y, 5); k++) { x = P_COBAN.x + dx * rand(0.6, 1.1) + rand(-20, 20); y = P_COBAN.y + dy * rand(0.6, 1.1) + rand(-20, 20); }
    SHEEP.push({ x, y, st: 'lost', t: rand(0, 3), hx: 0, hy: 0 });
  }
}
function updateSheep(dt) {
  if (!SHEEP.length) return;
  const active = evState('coban') === 'active';
  for (const s of SHEEP) {
    s.t += dt;
    if (s.st === 'lost' && active && Math.hypot(P.x - s.x, P.y - s.y) < 22) {
      s.st = 'back'; s.hx = P_COBAN.x + rand(-22, 22); s.hy = P_COBAN.y + rand(6, 18);
      sfx(520, 0.12, 'triangle', 440, 0.04); popups.push({ x: s.x, y: s.y - 14, t: 0, text: 'mee!' });
    }
    if (s.st === 'back') {
      const dx = s.hx - s.x, dy = s.hy - s.y, d = Math.hypot(dx, dy);
      if (d < 2) { s.st = 'home'; if (SHEEP.every(q => q.st === 'home')) toast('Bütün koyunlar döndü. Aldous\'la konuş.', 4); }
      else {
        // ağaçların arasından geçemez; takılırsa bir süre gezginin peşine düşer (o yol açıktır)
        const fol = (s.stuck || 0) > 0.8 && Math.hypot(P.x - s.x, P.y - s.y) > 14;
        const tx = fol ? P.x - s.x : dx, ty = fol ? P.y - s.y : dy, td = Math.hypot(tx, ty) || 1;
        const ox = s.x, oy = s.y;
        moveEnt(s, tx / td * 34 * dt, ty / td * 34 * dt, 4);
        if (Math.hypot(s.x - ox, s.y - oy) < 34 * dt * 0.3) s.stuck = (s.stuck || 0) + dt; else if (!fol) s.stuck = Math.max(0, (s.stuck || 0) - dt * 0.2);
        if (fol && Math.hypot(P.x - s.x, P.y - s.y) < 16) s.stuck = Math.max(0, s.stuck - dt);
      }
    }
  }
}
// ---- çizimler ----
function drawStump(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 5, y - 6, 10, 6);
  ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 4, y - 4, 8, 4);
  ctx.fillStyle = '#b08060'; ctx.fillRect(x - 4, y - 6, 8, 2); ctx.fillStyle = '#86604c'; ctx.fillRect(x - 2, y - 6, 3, 1);
}
function drawMile(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 4, y - 12, 8, 12); ctx.fillRect(x - 3, y - 13, 6, 1);
  ctx.fillStyle = '#8a7aa8'; ctx.fillRect(x - 3, y - 12, 6, 11); ctx.fillStyle = '#a294c4'; ctx.fillRect(x - 3, y - 12, 2, 11);
  ctx.fillStyle = '#4a3d66'; ctx.fillRect(x - 1, y - 10, 2, 1); ctx.fillRect(x - 2, y - 7, 4, 1); ctx.fillRect(x - 1, y - 4, 2, 1);
}
function drawSpring(x, y) {
  x = Math.round(x); y = Math.round(y);
  for (const [dx, dy, w] of [[-11, -9, 7], [4, -11, 8], [-13, -3, 5], [9, -4, 6]]) { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + dx - 1, y + dy - 1, w + 2, 6); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x + dx, y + dy, w, 4); ctx.fillStyle = '#a294c4'; ctx.fillRect(x + dx, y + dy, w, 1); }
  ctx.fillStyle = '#1d1250'; ctx.fillRect(x - 7, y - 5, 15, 5);
  ctx.fillStyle = Math.floor(time * 3) % 2 ? '#8d7ce0' : '#3a2a85'; ctx.fillRect(x - 4, y - 4, 3, 1); ctx.fillRect(x + 2, y - 2, 3, 1);
  ctx.fillStyle = '#bfb3ff'; ctx.fillRect(x, y - 9 + (Math.floor(time * 6) % 3), 1, 3);
}
function drawHut(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 15, y - 22, 30, 22);
  ctx.fillStyle = '#5b4a6a'; ctx.fillRect(x - 14, y - 13, 28, 12);
  ctx.fillStyle = '#4a3d56'; for (let i = -14; i < 14; i += 4) ctx.fillRect(x + i, y - 13, 1, 12);
  ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 15, y - 21, 18, 8); ctx.fillStyle = '#4f3529'; ctx.fillRect(x + 3, y - 18, 11, 5); ctx.fillRect(x - 15, y - 15, 18, 2);
  ctx.fillStyle = '#160a26'; ctx.fillRect(x - 3, y - 10, 6, 9); ctx.fillStyle = '#3a2030'; ctx.fillRect(x + 1, y - 10, 3, 9);
}
function drawCart(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 14, y - 14, 26, 10); ctx.fillStyle = '#86604c'; ctx.fillRect(x - 13, y - 13, 24, 8);
  ctx.fillStyle = '#6b4a3a'; for (let i = -12; i < 10; i += 5) ctx.fillRect(x + i, y - 13, 1, 8);
  ctx.fillStyle = '#e2d6f7'; ctx.fillRect(x - 11, y - 18, 8, 5); ctx.fillStyle = '#c9b3f0'; ctx.fillRect(x - 2, y - 17, 7, 4);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + 6, y - 6, 7, 7); ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x + 7, y - 5, 5, 5); ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + 9, y - 3, 1, 1);
  if (evState('araba') !== 'done') { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 16, y - 2, 8, 3); ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 15, y - 1, 6, 1); }
  else { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 13, y - 6, 7, 7); ctx.fillStyle = '#6b4a3a'; ctx.fillRect(x - 12, y - 5, 5, 5); }
}
function drawBushes(x, y) {
  x = Math.round(x); y = Math.round(y);
  const ripe = !evState('bogurtlen');
  for (const [dx, dy] of [[-9, 0], [0, -3], [9, 1]]) {
    ctx.fillStyle = '#120624'; ctx.fillRect(x + dx - 6, y + dy - 9, 12, 9);
    ctx.fillStyle = '#2e1557'; ctx.fillRect(x + dx - 5, y + dy - 8, 10, 7); ctx.fillStyle = '#4a2380'; ctx.fillRect(x + dx - 4, y + dy - 8, 5, 3);
    if (ripe) { ctx.fillStyle = '#ff3d6e'; ctx.fillRect(x + dx - 3, y + dy - 5, 1, 1); ctx.fillRect(x + dx + 2, y + dy - 3, 1, 1); ctx.fillStyle = '#c94fff'; ctx.fillRect(x + dx, y + dy - 7, 1, 1); }
  }
}
function drawAltar(x, y) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x - 12, y - 9, 24, 9); ctx.fillStyle = '#7d6e9e'; ctx.fillRect(x - 11, y - 8, 22, 7); ctx.fillStyle = '#a294c4'; ctx.fillRect(x - 11, y - 8, 22, 1);
  for (const dx of [-8, -1, 6]) { ctx.fillStyle = '#5e5080'; ctx.fillRect(x + dx, y - 12, 4, 4); ctx.fillStyle = '#8a7aa8'; ctx.fillRect(x + dx, y - 12, 4, 1); }
  ctx.fillStyle = '#3a2240'; ctx.fillRect(x + 10, y - 22, 1, 14); ctx.fillStyle = '#7a2aa0'; ctx.fillRect(x + 11, y - 21, 5, 4);
  if (evState('sunak')) { ctx.fillStyle = '#ffe14f'; ctx.fillRect(x - 4, y - 11, 2, 2); }
}
function drawHives(x, y) {
  x = Math.round(x); y = Math.round(y);
  for (const dx of [-8, 6]) {
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + dx - 5, y - 12, 10, 12);
    ctx.fillStyle = '#ffcf6b'; ctx.fillRect(x + dx - 4, y - 11, 8, 10); ctx.fillStyle = '#c99579'; ctx.fillRect(x + dx - 4, y - 8, 8, 1); ctx.fillRect(x + dx - 4, y - 5, 8, 1);
    ctx.fillStyle = '#1a0f2e'; ctx.fillRect(x + dx - 1, y - 3, 2, 2);
  }
  ctx.fillStyle = '#ffe14f'; for (let k = 0; k < 3; k++) ctx.fillRect(x + Math.round(Math.sin(time * 3 + k * 2) * 12), y - 16 + Math.round(Math.cos(time * 4 + k) * 4), 1, 1);
}
