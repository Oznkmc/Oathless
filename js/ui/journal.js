// Gezginin Defteri — F ile açılan beş sayfalık defter: Yol, Günlük, İnsanlar, Hikâyeler, Çanta
const J_PAGES = ['YOL', 'GÜNLÜK', 'İNSANLAR', 'HİKÂYELER', 'ÇANTA'];
let jPage = 0, jSel = 0, jScroll = 0;
const J_TOP = 36, J_BOT = 156;
const PEOPLE_DESC = {
  elder: 'Brynmoor\'un muhtarı. Köyün derdini omuzlarında taşıyor.', smith: 'Brynmoor\'un demircisi. Örsün başından ayrılmaz.',
  healer: 'Şifacı. Yaralarımı sordu, sormadan sardı.', child: 'Köyün en meraklı çocuğu. Her şeyi sorar.',
  v1: 'Çiftçi. Ambarında erzak satıyor.', v2: 'Dokumacı. Yola çıkarken eline bir parça et tutuşturdu.',
  t1: 'Vellmere\'nin fırıncısı. Ekmekler sabah erkenden çıkar.', t2: 'Çeşmenin başında çamaşır yıkar. Elleri hep mosmor.',
  t3: 'Kırk yıldır aynı bankta oturuyor. Yolu izliyor.', hob: 'Meyhane bahçesinde zar atar. Zarın yalan söylemediğine inanır.',
  bjorn: 'Kuzeyli. Kolları güçlü, kalbi yumuşak.', agnes: 'Sütçü. İneği Mabel\'e her sabah şarkı söyler.',
  aldous: 'Yaşlı bir çoban. Oğlu Cade\'i Valkar askerleri götürmüş.', fenwick: 'Gezgin tüccar. "Seni görmedim," dedi.',
  tamsin: 'Köy köy dolaşan bir ozan. Bir şarkısı benim için yazılmış gibiydi.', corin: 'Kuledeki nöbetten kaçmış genç bir asker.',
  hild: 'Dağ eteğinde yaşayan oduncu. "Ateşsiz kalma," dedi.', edda: 'Arıcı. Arıların kimseye hizmet etmediğini söyledi.',
  brannoc: 'Yetmiş yaşında, denizi görmeye giden bir hacı.',
};
function journalOpen() { state = 'journal'; jSel = 0; jScroll = 0; }
function journalKey(code) {
  if (code === 'KeyF' || code === 'Escape' || code === 'KeyQ') { state = 'play'; return; }
  const turn = d => { jPage = (jPage + d + J_PAGES.length) % J_PAGES.length; jSel = 0; jScroll = 0; sfx(520, 0.04, 'square', null, 0.02); };
  if (code === 'ArrowRight' || code === 'KeyD') return turn(1);
  if (code === 'ArrowLeft' || code === 'KeyA') return turn(-1);
  const k = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(code);
  if (k >= 0) { jPage = k; jSel = 0; jScroll = 0; return; }
  const up = code === 'ArrowUp' || code === 'KeyW', down = code === 'ArrowDown' || code === 'KeyS';
  if (jPage === 1) { if (up) jScroll = Math.max(0, jScroll - 1); if (down) jScroll++; return; }
  const n = jPage === 2 ? jPeople().length : jPage === 3 ? jStories().length : 0;
  if (up && n) jSel = (jSel + n - 1) % n;
  if (down && n) jSel = (jSel + 1) % n;
  if (jPage === 3 && n && (code === 'Enter' || code === 'KeyE' || code === 'Space')) {
    const s = jStories()[jSel], L = storyLines(s.ref);
    if (L.length) say([['', '(Gözlerimi kapadım ve hatırladım...)'], ...L], () => { state = 'journal'; });
  }
}
const jStories = () => (flags.stories || []).slice().reverse();
function jPeople() {
  const met = flags.met || {}, fr = flags.fr || {};
  return NPCS.filter(n => met[n.id] || fr[n.id]).map(n => {
    const f = fr[n.id];
    return { n, lv: f ? f.lv : 0, note: (f && f.note) || PEOPLE_DESC[n.id] || '', d: met[n.id] || 0 };
  }).sort((a, b) => b.lv - a.lv || a.d - b.d);
}
// kaydırmalı liste: seçili satır görünür kalsın
function jList(items, rowH, drawRow) {
  const fit = Math.floor((J_BOT - J_TOP) / rowH);
  const start = Math.max(0, Math.min(jSel - Math.floor(fit / 2), items.length - fit));
  items.slice(start, start + fit).forEach((it, i) => drawRow(it, J_TOP + i * rowH, start + i === jSel));
  if (start > 0) text('▲', W - 12, J_TOP - 2, '#9b88cf', 'center', 7);
  if (start + fit < items.length) text('▼', W - 12, J_BOT - 8, '#9b88cf', 'center', 7);
}
const seaCol = s => ['#ffcf6b', '#e0783a', '#e2def6', '#8fd4a0'][s];
function drawJournal() {
  ctx.fillStyle = 'rgba(14,5,34,0.94)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#2a1245'; ctx.fillRect(8, 4, W - 16, 26); ctx.fillStyle = '#9b5de5'; ctx.fillRect(8, 30, W - 16, 1);
  text('GEZGİNİN DEFTERİ', W / 2, 6, '#ff4fa3', 'center', 10);
  const tw = (W - 24) / J_PAGES.length;
  J_PAGES.forEach((p, i) => {
    const x = 12 + i * tw;
    if (i === jPage) { ctx.fillStyle = '#4a2380'; ctx.fillRect(x, 18, tw - 2, 11); }
    text(p, x + tw / 2 - 1, 19, i === jPage ? '#ffe14f' : '#9b88cf', 'center', 7);
  });
  [jPageRoad, jPageDiary, jPagePeople, jPageStories, jPageBag][jPage]();
  text(jPage === 3 ? '←/→ sayfa · ↑/↓ seç · ENTER hatırla · F kapat' : jPage === 1 ? '←/→ sayfa · ↑/↓ kaydır · F kapat' : '←/→ sayfa · ↑/↓ seç · F kapat',
    W / 2, 168, '#c9b3f0', 'center', 7);
}
function jPageRoad() {
  const d = dayN(), s = seasonOf(d), n = flags.nights || {}, km = (flags.walk || 0) / T / 1000;
  const L = [
    [d + '. gün', '#ffe14f'], [SEASONS[s] + ' · mevsimin ' + seasonDay(d) + '. günü', seaCol(s)],
    ['Yürüdüğün yol: ' + km.toFixed(1).replace('.', ',') + ' km', '#e2d6f7'],
    ['Çadırda ' + (n.cadir || 0) + ' gece', '#e2d6f7'], ['Handa ' + (n.han || 0) + ' · ahırda ' + (n.ahir || 0) + (n.kulube ? ' · kulübede ' + n.kulube : '') + ' gece', '#e2d6f7'],
    ['Tanıdığın insanlar: ' + jPeople().length, '#e2d6f7'], ['Hatırladığın hikâyeler: ' + (flags.stories || []).length, '#e2d6f7'],
  ];
  L.forEach(([t, c], i) => text(t, 16, J_TOP + i * 12, c, 'left', i < 1 ? 8 : 7));
  const pl = flags.places || {}, seen = PLACES.filter(p => pl[p.id]);
  text('GÖRDÜĞÜN YERLER  ' + seen.length + '/' + PLACES.length, 150, J_TOP, '#ff7ac0', 'left', 7);
  PLACES.forEach((p, i) => {
    const y = J_TOP + 12 + i * 10;
    if (pl[p.id]) { text(p.name, 150, y, '#e2d6f7', 'left', 7); text(pl[p.id] + '. gün', W - 14, y, '#9b88cf', 'right', 7); }
    else text('· · ·', 150, y, '#5b4a8f', 'left', 7);
  });
  text('GİTTİĞİM YER: AELWYN', 16, J_BOT - 20, '#ff7ac0', 'left', 7);
  const Q = flags.elinAlive ? ['Elin yaşıyor. Babam "hep birlikte" derdi.']
    : ['Babamın vadisi. Yol uzun, acelem yok.', 'Kaçmak için değil, varmak için yürüyorum artık.', 'Her köyde biraz kalıyorum, sonra yine yola.',
       'Var mı, bilmiyorum. Ama yürüdükçe yaklaşıyorum.'];
  text('"' + Q[Math.min(Q.length - 1, Math.floor(d / 15))] + '"', 16, J_BOT - 8, '#9b88cf', 'left', 7);
}
function jPageDiary() {
  const rows = [];
  const add = (head, lines) => {
    rows.push({ t: head, c: '#ffe14f' });
    for (const l of lines) wrap(l, W - 44).forEach((w, k) => rows.push({ t: (k ? '  ' : '· ') + w, c: '#e2d6f7' }));
    rows.push({ t: '', c: '' });
  };
  const today = flags.jMemo || [];
  add('Bugün · ' + dayN() + '. gün · ' + SEASONS[seasonOf(dayN())], today.length ? today : ['Henüz yazacak bir şey yok. Yol bekliyor.']);
  for (const e of (flags.diary || []).slice().reverse()) add(e.d + '. gün · ' + SEASONS[seasonOf(e.d)], e.lines);
  const fit = Math.floor((J_BOT - J_TOP) / 10);
  jScroll = Math.min(jScroll, Math.max(0, rows.length - fit));
  rows.slice(jScroll, jScroll + fit).forEach((r, i) => r.t && text(r.t, 16, J_TOP + i * 10, r.c, 'left', 7));
  if (jScroll > 0) text('▲', W - 12, J_TOP - 2, '#9b88cf', 'center', 7);
  if (jScroll + fit < rows.length) text('▼', W - 12, J_BOT - 8, '#9b88cf', 'center', 7);
}
function jPagePeople() {
  const P2 = jPeople();
  if (!P2.length) return text('Henüz kimseyi tanımıyorsun. Konuşmak için E.', W / 2, 80, '#c9b3f0', 'center', 8);
  jList(P2, 24, (p, y, on) => {
    ctx.fillStyle = on ? '#3a1a66' : '#2a1245'; ctx.fillRect(12, y, W - 30, 22);
    if (on) { ctx.fillStyle = '#ff4fa3'; ctx.fillRect(12, y, 2, 22); }
    text(tc(p.n.name), 18, y + 2, '#f3eaff', 'left', 7);
    for (let k = 0; k < Math.min(8, p.lv); k++) ctx.drawImage(HEART, 140 + k * 8, y + 2);
    text(wrap(p.note, W - 50)[0] || '', 18, y + 12, '#9b88cf', 'left', 7);
  });
}
function jPageStories() {
  const S = jStories();
  if (!S.length) return text('İnsanları dinledikçe hikâyeleri buraya yazılacak.', W / 2, 80, '#c9b3f0', 'center', 8);
  const top = J_BOT - 34;
  const fit = Math.floor((top - J_TOP) / 13);
  const start = Math.max(0, Math.min(jSel - Math.floor(fit / 2), S.length - fit));
  S.slice(start, start + fit).forEach((s, i) => {
    const y = J_TOP + i * 13, on = start + i === jSel;
    if (on) { ctx.fillStyle = '#3a1a66'; ctx.fillRect(12, y - 1, W - 30, 12); ctx.fillStyle = '#ff4fa3'; ctx.fillRect(12, y - 1, 2, 12); }
    const t = wrap(s.t, W - 80)[0];
    text(t + (t.length < s.t.length ? '…' : ''), 18, y, on ? '#ffe14f' : '#e2d6f7', 'left', 7);
    text(s.d + '. gün', W - 22, y, '#9b88cf', 'right', 7);
  });
  // seçili hikâyenin kimden dinlendiği ve ilk cümlesi
  const s = S[jSel], first = (storyLines(s.ref)[0] || ['', ''])[1];
  ctx.fillStyle = '#2a1245'; ctx.fillRect(12, top, W - 24, 32);
  text(tc(s.who), 18, top + 2, '#ff7ac0', 'left', 7);
  wrap(first, W - 40).slice(0, 2).forEach((l, i) => text(l, 18, top + 12 + i * 10, '#c9b3f0', 'left', 7));
}
function jPageBag() {
  const items = Object.keys(FOOD).filter(k => P.bag[k]);
  text('Sikke: ' + P.gold + (P.pot ? '   ·   İksir: ' + P.pot : ''), 16, J_TOP, '#ffe14f', 'left', 8);
  text('Tokluk ' + Math.round(P.food) + '   ·   Dinçlik ' + Math.round(P.stam), 16, J_TOP + 12, '#c9b3f0', 'left', 7);
  if (!items.length) text('Çantan bomboş.', 16, J_TOP + 30, '#9b88cf', 'left', 7);
  const two = items.length > 9;                    // çok eşya varsa iki sütun
  items.forEach((k, i) => {
    const col = two && i >= Math.ceil(items.length / 2) ? 1 : 0, row = col ? i - Math.ceil(items.length / 2) : i;
    const x = 16 + col * 150, y = J_TOP + 26 + row * 10, f = FOOD[k];
    const desc = f.eat ? 'yenir (+' + f.eat + ')' : k === 'dal' ? 'ateş, zanaat' : f.d || 'ateşte pişir';
    text(f.name + ' ×' + P.bag[k], x, y, '#e2d6f7', 'left', 7);
    if (!two) text(desc, 160, y, '#9b88cf', 'left', 7);
  });
}
