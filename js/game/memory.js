// Gezginin Defteri — hafıza: görülen yerler, tanınan insanlar, dinlenen hikâyeler, günlük, yürünen yol
// =====================================================================
//  Defter kendiliğinden dolar: oyun her yarım saniyede bir dünyaya bakar ve yeni
//  bir şey olduysa (bir hikâye dinlendi, bir yer görüldü, biri tanındı) not alır.
//  Gün içindeki notlar (flags.jMemo) uyuyunca o günün günlük sayfası olur.
//  Yeni içerik eklerken: yer → PLACES, hikâye → story(ref, kim, başlık) + STORY_LINES.
// =====================================================================

// ---- gün içi notlar ve günlük ----
function memo(t) { const m = flags.jMemo || (flags.jMemo = []); if (!m.includes(t)) m.push(t); }
function jSleep(kind, t) {
  journalScan();                                            // uyumadan önce bugünü son kez gözden geçir
  const n = flags.nights || (flags.nights = {}); n[kind] = (n[kind] || 0) + 1;
  flags.jSleep = t;
}
// her gün başında (startChapter, kayıttan önce) çağrılır: dünün notlarını günlüğe yazar
function journalDayTurn() {
  if (!flags.jDay) {
    flags.jDay = dayN(); flags.jMemo = [];
    if (ch === 0 && dayN() === 1) memo('Ordudan kaçtım. Kuzeye, Sessiz Dağlar\'a doğru yürümeye başladım.');
    return;
  }
  if (flags.jDay === dayN()) return;                       // aynı gün yeniden başladı (bayılma, ölüm)
  const lines = [...(flags.jMemo || []), ...(flags.jSleep ? [flags.jSleep] : [])];
  if (lines.length) (flags.diary || (flags.diary = [])).push({ d: flags.jDay, lines });
  if (flags.diary && flags.diary.length > 400) flags.diary.shift();
  flags.jDay = dayN(); flags.jMemo = []; flags.jSleep = null;
  if (seasonDay(dayN()) === 1 && dayN() > 1) memo(['Yaz', 'Sonbahar', 'Kış', 'İlkbahar'][seasonOf(dayN())] + ' geldi.');
}

// ---- yerler ----
const propAt = id => PROPS.find(o => o.id === id);
const nearPx = (o, r) => o && Math.hypot(P.x - o.x, P.y - o.y) < r;
const PLACES = [
  { id: 'pinar', name: 'Ewan ve Mira\'nın Pınarı', test: () => nearPx(propAt('pinar'), 70), m: 'Bir pınar buldum. Taşa iki isim kazınmıştı.' },
  { id: 'kulube', name: 'Terk Edilmiş Kulübe', test: () => nearPx(propAt('kulube'), 70), m: 'Yol kenarında terk edilmiş bir kulübe gördüm.' },
  { id: 'brynmoor', name: 'Brynmoor Köyü', test: () => inVillagePx(P.x, P.y), m: 'Brynmoor köyüne vardım.' },
  { id: 'sunak', name: 'Askerlerin Sunağı', test: () => nearPx(propAt('sunak'), 80), m: 'Dağ yolunda, askerlerin silahlarını bıraktığı bir taş sunak gördüm.' },
  { id: 'dag', name: 'Sessiz Dağlar Geçidi', test: () => ch === 3 && Math.hypot(P.x - fireX(3), P.y - fireY(3)) < 260, m: 'Sessiz Dağlar\'ın geçidine vardım.' },
  { id: 'ayrim', name: 'Yol Ayrımı', test: () => nearPx(SIGNS[0], 90), m: 'Yolların ayrıldığı yere geldim. İlk kez bir yol bana nereye gideceğimi söylemiyordu.' },
  { id: 'kovan', name: 'Edda\'nın Kovanları', test: () => nearPx(P_EDDA, 90), m: 'Arı kovanlarının yanından geçtim.' },
  { id: 'vellmere', name: 'Vellmere Kasabası', test: () => townEdgeDist(P.x / T, P.y / T) < 0.5, m: 'Vellmere kasabasına girdim.' },
  { id: 'tepe', name: 'Seyir Tepesi', test: () => nearPx(BENCH, 90), m: 'Seyir Tepesi\'ne çıktım. Bütün vadi ayaklarımın altındaydı.' },
  { id: 'kopru', name: 'Yıkık Taş Köprü', test: () => nearPx(SIGNS[2], 100), m: 'Yıkık Taş Köprü\'ye vardım. Nehir köprüyü alıp götürmüş.' },
];

// ---- hikâyeler ----
const ED_T = ['Deniz fenerinin çocuğu', 'Kırlangıç ve tek gözlü Kaptan Orla', 'Sis Adaları\'nda fırtına', 'Ada\'nın ekmeği', 'Herkesin bir denizi vardır'];
const AG_T = ['Mabel ve babası', 'Güneyden gelen aile', 'Saraylar için şarkılar', 'Wren\'in ineği'];
const MA_T = ['Kralın gömleği', 'Saraydan kaçış', 'Dürüst su'];
const EV_STORY = {
  coban: { who: 'ÇOBAN ALDOUS', t: 'Kayıp koyunlar', lines: [['', 'Kurtlardan ürken dört koyununu ormanın kıyısından topladım.'],
    ['ÇOBAN ALDOUS', 'Oğlum Cade de koyunları böyle toplardı. Beş kış önce Valkar\'ın askerleri onu aldı götürdü.'],
    ['ÇOBAN ALDOUS', 'Sen de askersin, değil mi? ...Yok, söyleme. Gözlerin yeterince anlatıyor.']] },
  araba: { who: 'TÜCCAR FENWICK', t: 'Kırık dingil', lines: [['', 'Çukura giren arabasını omuzladım, dingilini dalla sardık.'],
    ['TÜCCAR FENWICK', 'Valkar askerleri güney yolunda kaçak arıyormuş. Bana sorarsan kimseyi görmedim. Ve seni de görmedim.']] },
  ozan: { who: 'OZAN TAMSIN', t: 'Valkar\'ın oğulları', lines: [['', 'Bir ağacın gölgesinde Tamsin\'in şarkısını dinledim.'],
    ['OZAN TAMSIN', '"Valkar\'ın oğulları gitti kuzeye, mor sancak altında... Döndüklerinde kimse tanımadı onları."'],
    ['OZAN TAMSIN', 'Bu şarkıyı yazdığımda kimin için olduğunu bilmiyordum. Şimdi biliyorum galiba.']] },
  corin: { who: 'CORIN', t: 'Çalıların arasındaki çocuk', lines: [['', 'Kuledeki nöbetten kaçmış, Valkar üniformalı genç bir asker. Kılıcına uzanmıştı, korkudan.'],
    ['CORIN', 'Kuledeki kırmızı ışık... O bir işaret. Kaçakları gözlüyorlar. Sen de dikkatli ol.'],
    ['', 'Kuzeye değil, batıya, ormanın içine yürüdü. Belki bir gün yollarımız yine kesişir.']] },
  hild: { who: 'ODUNCU HILD', t: 'Kışa odun', lines: [['', 'Kütükleri onun kulübesine taşıdım. Kılıç taşımaktan daha ağırdı ama nedense daha hafif geldi.'],
    ['ODUNCU HILD', 'Dağ eteğinde geceler buz gibidir. Ateşsiz kalma.']] },
  edda: { who: 'ARICI EDDA', t: 'Arıların ritmi', lines: [['', 'Rüzgârın devirdiği çitini onardım. Arıların vızıltısı ordudaki davullardan güzeldi.'],
    ['ARICI EDDA', 'Arılar kimseye hizmet etmez, biliyor musun? Sadece çiçekten çiçeğe giderler. Bal da kendiliğinden olur.']] },
  brannoc: { who: 'HACI BRANNOC', t: 'Hiç deniz görmemiş adam', lines: [['HACI BRANNOC', 'Yetmiş yaşındayım. Hayatım boyunca hiç deniz görmedim. Ölmeden görmek istiyorum.'],
    ['HACI BRANNOC', 'Gençken hep "sonra" dedim. Önce tarla, sonra çocuklar, sonra torunlar... Sonra bir sabah kalktım ve yürüdüm.']] },
  pinar: { who: 'ALDEN', t: 'Ewan ve Mira, ilk bahar', lines: [['', 'Taşın üstüne biri isimler kazımış: "Ewan ve Mira, ilk bahar." Kim bilir şimdi neredeler.'],
    ['', 'Ordudayken pınar başlarında hep nöbet tutardık. O gün sadece su içtim.']] },
  kulube: { who: 'ELSBETH\'İN MEKTUBU', t: 'Kilitlenmeyen kapı', lines: [['MEKTUP', '"Sevgili Tomas, hasat bitti. Çocuklar her akşam yola bakıyor. Savaş bitince dön. Kapıyı hiç kilitlemiyoruz. — Elsbeth"'],
    ['', 'Kapı gerçekten kilitli değildi. Ama içeride kimse yoktu.']] },
  sunak: { who: 'ALDEN', t: 'Armayı bıraktığım gün', lines: [['', 'Armayı zırhımdan söktüm. On iki yıl göğsümde taşıdığım şey, avucumda ne kadar da küçükmüş.'],
    ['', 'Diğer miğferlerin yanına koydum. Rüzgâr sancak parçalarını dalgalandırdı, sanki biri "tamam" dedi.']] },
};
const EV_MEMO = { coban: 'Çoban Aldous\'un kaçan koyunlarını topladım.', araba: 'Tüccar Fenwick\'in arabasını onardım.',
  ozan: 'Ozan Tamsin\'in şarkısını dinledim.', corin: 'Çalıların arasında kaçak bir genç asker buldum: Corin.',
  hild: 'Oduncu Hild\'e kışlık odun taşıdım.', edda: 'Arıcı Edda\'nın çitini onardım.', brannoc: 'Köprü başında Hacı Brannoc\'la oturdum.',
  pinar: 'Pınardan su içtim.', kulube: 'Terk edilmiş kulübede Elsbeth\'in mektubunu okudum.', sunak: 'Valkar armasını taş sunağa bıraktım.',
  bogurtlen: 'Yol kenarında böğürtlen topladım. Parmaklarım mosmor oldu.' };
// "HANCI ROWENA" → "Hancı Rowena": unvanlar Türkçe küçültülür (I→ı), isimler İngilizce (I→i)
const TR_W = new Set(['HANCI', 'ZARCI', 'ARICI', 'YAŞLI', 'FIRINCI', 'OZAN', 'ODUNCU', 'KÂTİP', 'ÇOBAN', 'HACI', 'ÇAMAŞIRCI', 'SÜTÇÜ',
  'KUZEYLİ', 'MUHTAR', 'DEMİRCİ', 'ŞİFACI', 'KÜÇÜK', 'ÇİFTÇİ', 'DOKUMACI', 'ÇÖMLEKÇİ', 'MANAV', 'RESSAM', 'TÜCCAR', 'GENÇ', 'ASKER', 'MEKTUBU']);
const tc = s => s.split(' ').map(w => { const l = TR_W.has(w) || /[ÇĞİÖŞÜ]/.test(w) ? w.toLocaleLowerCase('tr-TR') : w.toLowerCase();
  return l.charAt(0).toLocaleUpperCase('tr-TR') + l.slice(1); }).join(' ');
function story(ref, who, t) {
  const s = flags.stories || (flags.stories = []);
  if (s.some(x => x.ref === ref)) return;
  s.push({ ref, who, t, d: dayN() });
  toast('Defterine yazıldı: ' + tc(who) + ' (F)', 3);
}
// bir hikâyeyi yeniden okumak için satırları (seçimler çıkarılmış hâlde)
function storyLines(ref) {
  const [k, a, b] = ref.split(':');
  let L = null;
  if (k === 'beat') { const n = NPCS.find(x => x.id === a); L = n && n.beats[+b] && n.beats[+b].lines; }
  else if (k === 'ed') L = EDMUND_SAGA[+a];
  else if (k === 'ag') L = AGNES_STORY[+a];
  else if (k === 'ma') L = MAUDE_STORY[+a];
  else if (k === 'ev') L = EV_STORY[a] && EV_STORY[a].lines;
  else if (k === 'cab') L = CABIN_TALES[+a];
  else if (k === 'past') L = PAST_MEM[+a] && PAST_MEM[+a].lines;
  else if (k === 'elin') { const e = (flags.stories || []).find(x => x.ref === ref); L = elinNewsLines(e ? e.who : 'YOLCU'); }
  else if (k === 'rum') { const e = (flags.stories || []).find(x => x.ref === ref); L = rumorLines(+a, e && e.who); }
  return (L || []).filter(Array.isArray);
}

// ---- yarım saniyede bir dünyaya bak ----
let jT = 0, jLast = null;
function journalTick(dt) {
  if (jLast) { const d = Math.hypot(P.x - jLast.x, P.y - jLast.y); if (d < 30) flags.walk = (flags.walk || 0) + d; }
  jLast = { x: P.x, y: P.y };
  if ((jT -= dt) > 0) return;
  jT = 0.5;
  journalScan();
}
function journalScan() {
  const pl = flags.places || (flags.places = {});
  for (const p of PLACES) if (!pl[p.id] && p.test()) { pl[p.id] = dayN(); memo(p.m); toast('Defterine yazıldı: ' + p.name, 3); }
  const met = flags.met || (flags.met = {});
  for (const n of NPCS) if (n.talkN > 0 && !met[n.id]) met[n.id] = dayN();
  // dostların hikâye parçaları
  const seen = flags.jSeen || (flags.jSeen = {});
  for (const n of NPCS) if (n.beats && flags.fr && flags.fr[n.id]) {
    const done = flags.fr[n.id].beat, was = seen[n.id] || 0;
    for (let k = was; k < done; k++) {
      const b = n.beats[k]; if (!b) continue;
      story('beat:' + n.id + ':' + k, n.name, b.note || 'Bir sohbet');
      if (k === 0) memo(tc(n.name) + ' ile tanıştım.');
    }
    seen[n.id] = done;
  }
  const cnt = (key, n, pre, titles, who, m) => {
    for (let k = seen[key] || 0; k < Math.min(n, titles.length); k++) story(pre + ':' + k, who, titles[k]);
    if ((seen[key] || 0) < n && m) memo(m);
    seen[key] = n;
  };
  cnt('ed', flags.edPart || 0, 'ed', ED_T, 'YAŞLI EDMUND', 'Yaşlı Edmund\'un yanına oturup hikâyesini dinledim.');
  cnt('ag', flags.agnesJobs || 0, 'ag', AG_T, 'SÜTÇÜ AGNES', 'Agnes\'in sütlerini kasabaya dağıttım.');
  cnt('ma', flags.maudeJobs || 0, 'ma', MA_T, 'ÇAMAŞIRCI MAUDE', 'Maude\'a çeşmeden su taşıdım.');
  // yol olayları
  const ev = flags.ev || {};
  for (const id in EV_MEMO) {
    const v = ev[id]; if (!v || v === 'active' || seen['ev_' + id]) continue;
    seen['ev_' + id] = 1; memo(EV_MEMO[id]);
    if (EV_STORY[id]) story('ev:' + id, EV_STORY[id].who, EV_STORY[id].t);
  }
  // küçük anlar
  if ((flags.hobGames || 0) > (seen.hob || 0)) { seen.hob = flags.hobGames; memo('Meyhane bahçesinde Hob\'la zar attım.'); }
  if ((flags.bjornLost || 0) > (seen.bjorn || 0)) { seen.bjorn = flags.bjornLost; memo('Bilek güreşinde Kuzeyli Bjorn\'u yendim!'); }
  if ((flags.sat || 0) > (seen.sat || 0)) { seen.sat = flags.sat; memo('Seyir Tepesi\'ndeki bankta oturup vadiyi seyrettim.'); }
  if (P.drunk > 0.3) memo('Meyhanede kadeh kaldırdım.');
  if (dayFlags.hide && !HIDE) memo('Lira\'yla saklambaç oynadık.');
  if (bossDead) memo('Dağın eteğinde Komutanın Gölgesi\'yle yüzleştim. Gölge dağıldı.');
  const w = wxNow();
  if (w === 'rain') memo('Yağmur yağdı. Pelerinim sırılsıklam oldu.');
  if (w === 'snow') memo('Kar yağdı. Ayak izlerim arkamda uzayıp gitti.');
}
