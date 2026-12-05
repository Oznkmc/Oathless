// Ses efektleri ve prosedürel müzik (Web Audio)
// ================== SES ==================
let AC = null;
function sfx(f, d = 0.08, type = 'square', f2 = null, vol = 0.06) {
  if (!AC) return;
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
}

// =====================================================================
//  MÜZİK — tamamen Web Audio ile üretilir (dosya yok).
//  Her mekânın kendi parçası var; mekân değişince 2-3 saniyede yumuşakça geçer.
//  Notalar sekizlik adımlarla yazılır:  'D5' nota, '-' öncekini uzat, '.' sus.
// =====================================================================
const MUSIC_VOL = 0.32;
const TRACKS = {
  // Başlık: yavaş, hüzünlü, uzaktan gelen bir hatıra gibi (Re minör)
  title: { bpm: 58, chords: 'Dm Bb Gm A Dm F Bb A', lead: 'flute', leadVol: 0.07,
    arp: [0, 1, 2, 3, null, 2, 1, null], arpVol: 0.05, arpOct: 24, pad: 0.02, bassPat: 'x.......',
    mel: ['D5 - - - - - - -', '. . . . F5 - - -', 'D5 - - - - - . .', 'C#5 - - - - - - -',
          'A4 - - - - - . .', 'C5 - - - A4 - - -', 'D5 - - - F5 - - -', 'E5 - - - - - - -'] },
  // I. Perde yolu: yorgun bir yürüyüş, flüt ve ud arpejleri (Re dorian)
  road: { bpm: 76, chords: 'Dm Bb F C Dm Bb Gm A Dm F C Gm Bb F Gm A', lead: 'flute', leadVol: 0.065,
    arp: [0, 2, 1, 2, 3, 2, 1, 2], arpVol: 0.045, pad: 0.014, bassPat: 'x...x...',
    mel: ['A4 - - - D5 - C5 -', 'D5 - - - F5 - D5 C5', 'C5 - - - A4 - - -', 'G4 - - - - - . .',
          'A4 - - - D5 - E5 -', 'F5 - - - E5 D5 - -', 'D5 - - - Bb4 - C5 -', 'A4 - - - - - - -',
          '. . . . . . . .', 'C5 - A4 - C5 - D5 -', 'E5 - - - D5 - C5 -', 'D5 - - - - - Bb4 -',
          'D5 - F5 - - - E5 -', 'C5 - - - - - A4 -', 'Bb4 - A4 - G4 - - -', 'A4 - - - - - - -'] },
  // II. Perde yolu: dağların ardı, biraz daha umutlu (Fa majör)
  road2: { bpm: 84, chords: 'F C Dm Bb F Am Bb C Dm Bb F C Bb C F F', lead: 'flute', leadVol: 0.065,
    arp: [0, 2, 1, 3, 2, 1, 3, 2], arpVol: 0.045, pad: 0.013, bassPat: 'x...x...',
    mel: ['C5 - A4 - C5 - D5 -', 'E5 - - - G5 - E5 -', 'F5 - - - E5 D5 C5 -', 'D5 - - - - - . .',
          'C5 - A4 - F4 - A4 -', 'C5 - - - E5 - D5 C5', 'D5 - - - F5 - - -', 'E5 - - - - - . .',
          '. . . . A4 - C5 -', 'D5 - F5 - - - D5 -', 'C5 - - - A4 - G4 -', 'G4 - - - E5 - - -',
          'D5 - - - F5 - D5 -', 'E5 - G5 - - - E5 -', 'F5 - - - - - - -', '. . . . . . . .'] },
  // Köy & kasaba: sıcak, hafif oynak bir halk ezgisi, ud ve tef (Do majör)
  town: { bpm: 100, chords: 'C G Am F C G F C Am Em F C F G C C', lead: 'pluck', leadVol: 0.085,
    arp: [0, null, 2, null, 1, null, 2, null], arpVol: 0.04, pad: 0.01, bassPat: 'x...x.x.', perc: '..h...h.',
    mel: ['E5 - G5 - E5 D5 C5 -', 'D5 - B4 - G4 - B4 -', 'C5 - E5 - A5 - G5 -', 'F5 - E5 - D5 - - -',
          'E5 - G5 - C6 - B5 A5', 'G5 - - - D5 - - -', 'C5 - D5 - E5 - F5 -', 'E5 - - - C5 - - -',
          'A4 - C5 - E5 - D5 C5', 'B4 - - - G4 - - -', 'A4 - C5 - F5 - E5 D5', 'E5 - - - C5 - - -',
          'F5 - E5 - D5 - C5 -', 'D5 - - - B4 - G4 -', 'C5 - E5 - G5 - E5 -', 'C5 - - - - - - -'] },
  // Seyir Tepesi: neredeyse durgun, geniş, nefes alan bir ses (Fa lidya)
  hill: { bpm: 54, chords: 'F F C C Dm Dm Bb C', lead: 'flute', leadVol: 0.05,
    arp: [0, null, 1, null, 2, null, 3, null], arpVol: 0.045, arpOct: 24, pad: 0.02, bassPat: 'x.......',
    mel: ['A5 - - - - - - -', '. . . . G5 - - -', 'E5 - - - - - - -', '. . . . . . . .',
          'F5 - - - - - - -', '. . . . A5 - - -', 'D5 - - - - - - -', 'E5 - - - - - - -'] },
  // Gece: seyrek, karanlık ve dikkatli — uzakta bir flüt (La minör)
  night: { bpm: 50, chords: 'Am F C G Am F E E', lead: 'flute', leadVol: 0.04,
    arp: [0, null, null, 1, null, null, 2, null], arpVol: 0.035, pad: 0.016, bassPat: 'x.......',
    mel: ['E5 - - - - - - -', '. . . . . . . .', 'C5 - - - D5 - - -', 'B4 - - - - - . .',
          'A4 - - - - - - -', '. . . . C5 - - -', 'B4 - - - G#4 - - -', 'A4 - - - - - - -'] },
  // Komutanın Gölgesi: geçmişin ağırlığı — davul, bas ve bakır (Re minör)
  boss: { bpm: 126, chords: 'Dm Dm Bb A Dm Dm Bb A', lead: 'brass', leadVol: 0.055,
    arp: null, pad: 0.012, bassPat: 'xxxxxxxx', bassVol: 0.09, perc: 'k.s.k.sk',
    mel: ['D4 - - D4 F4 - E4 -', 'D4 - - - A3 - - -', 'Bb3 - - - D4 - F4 -', 'E4 - - - C#4 - - -',
          'D4 - F4 - A4 - G4 -', 'F4 - E4 - D4 - - -', 'Bb3 - D4 - F4 - E4 -', 'E4 - - - A3 - - -'] },
};
const NOTE_I = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midiOf = s => { const m = s.match(/^([A-G])([#b]?)(\d)$/); return 12 * (+m[3] + 1) + NOTE_I[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
for (const k in TRACKS) {
  const tr = TRACKS[k];
  tr.ch = tr.chords.split(' ').map(n => {
    const m = n.match(/^([A-G][#b]?)(m?)$/), root = midiOf(m[1] + '3');
    return { root, notes: (m[2] ? [0, 3, 7] : [0, 4, 7]).map(i => root + i) };
  });
  tr.bars = tr.ch.length;
  const tok = tr.mel.join(' ').split(/\s+/);
  tr.ev = tok.map((t, i) => {
    if (t === '-' || t === '.') return null;
    let l = 1; while (tok[i + l] === '-') l++;
    return { m: midiOf(t), l };
  });
}

let MUS = null, musicMsgT = 0;
function musicInit() {
  if (MUS || !AC) return;
  const master = AC.createGain();
  master.gain.setValueAtTime(0.0001, AC.currentTime); master.gain.linearRampToValueAtTime(MUSIC_VOL, AC.currentTime + 2);
  master.connect(AC.destination);
  // basit yankı (oda/vadi hissi)
  const rev = AC.createConvolver(), len = Math.floor(AC.sampleRate * 2.8), buf = AC.createBuffer(2, len, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  rev.buffer = buf;
  const wet = AC.createGain(); wet.gain.value = 0.5; rev.connect(wet).connect(master);
  const noise = AC.createBuffer(1, AC.sampleRate >> 1, AC.sampleRate), nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  MUS = { master, rev, noise, on: true, cur: null, tr: {} };
  for (const k in TRACKS) {
    const g = AC.createGain(); g.gain.value = 0; g.connect(master); g.connect(rev);
    MUS.tr[k] = { g, step: 0, next: 0, active: false, until: 0 };
  }
  setInterval(musicTick, 50);
}
function setTrack(name) {
  if (!MUS || MUS.cur === name) return;
  const now = AC.currentTime;
  if (MUS.cur) {
    const o = MUS.tr[MUS.cur];
    o.g.gain.cancelScheduledValues(now); o.g.gain.setValueAtTime(o.g.gain.value, now); o.g.gain.linearRampToValueAtTime(0, now + 2.5);
    o.until = now + 3;
  }
  const n = MUS.tr[name];
  if (!n.active) { n.step = 0; n.next = now + 0.15; }
  n.active = true; n.until = 0;
  n.g.gain.cancelScheduledValues(now); n.g.gain.setValueAtTime(n.g.gain.value, now); n.g.gain.linearRampToValueAtTime(1, now + 2.2);
  MUS.cur = name;
}
function toggleMusic() {
  if (!MUS) return;
  MUS.on = !MUS.on; musicMsgT = 2;
  const now = AC.currentTime;
  MUS.master.gain.cancelScheduledValues(now); MUS.master.gain.setValueAtTime(MUS.master.gain.value, now);
  MUS.master.gain.linearRampToValueAtTime(MUS.on ? MUSIC_VOL : 0, now + 0.6);
}
function musicTick() {
  const now = AC.currentTime;
  for (const k in MUS.tr) {
    const s = MUS.tr[k];
    if (!s.active) continue;
    if (s.until && now > s.until) { s.active = false; continue; }
    const sd = 30 / TRACKS[k].bpm;            // bir sekizlik notanın süresi (sn)
    if (s.next < now) s.next = now + 0.05;    // sekme arka plandaysa kaldığı yerden toparlan
    while (s.next < now + 0.3) { playStep(k, s.step, s.next); s.step++; s.next += sd; }
  }
}
function playStep(k, step, t) {
  const tr = TRACKS[k], dest = MUS.tr[k].g, i = step % (tr.bars * 8), s = i % 8, c = tr.ch[i >> 3], sd = 30 / tr.bpm;
  const tones = [...c.notes, c.root + 12];
  if (s === 0 && tr.pad) padChord(t, tones, sd * 8, tr.pad, dest);
  if (tr.bassPat[s] === 'x') bassNote(t, c.root - 12, tr.bassPat === 'xxxxxxxx' ? sd * 0.9 : sd * 3.5, tr.bassVol || 0.11, dest);
  if (tr.arp && tr.arp[s] !== null) pluck(t, tones[tr.arp[s]] + (tr.arpOct || 12), tr.arpVol, dest, 1.4);
  const e = tr.ev[i];
  if (e) {
    const d = e.l * sd;
    if (tr.lead === 'flute') flute(t, e.m, d, tr.leadVol, dest);
    else if (tr.lead === 'pluck') pluck(t, e.m, tr.leadVol, dest, Math.max(1.2, d + 0.6));
    else brass(t, e.m, d, tr.leadVol, dest);
  }
  if (tr.perc) {
    const p = tr.perc[s];
    if (p === 'k') kick(t, dest);
    else if (p === 's') noiseHit(t, dest, 'bandpass', 1800, 0.1, 0.18);
    else if (p === 'h') noiseHit(t, dest, 'highpass', 6500, 0.03, 0.06);
  }
}
// ---- enstrümanlar ----
function pluck(t, m, v, dest, dec) {            // ud / arp
  const o = AC.createOscillator(), o2 = AC.createOscillator(), g2 = AC.createGain(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'triangle'; o.frequency.value = hz(m); o2.type = 'sine'; o2.frequency.value = hz(m) * 2; g2.gain.value = 0.3;
  f.type = 'lowpass'; f.frequency.setValueAtTime(3500, t); f.frequency.exponentialRampToValueAtTime(500, t + dec);
  o.connect(f); o2.connect(g2).connect(f); f.connect(g).connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
  o.start(t); o2.start(t); o.stop(t + dec + 0.05); o2.stop(t + dec + 0.05);
}
function flute(t, m, d, v, dest) {               // nefesli, titreşimli flüt
  const o = AC.createOscillator(), o2 = AC.createOscillator(), g2 = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
  const f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sine'; o.frequency.value = hz(m); o2.type = 'triangle'; o2.frequency.value = hz(m); g2.gain.value = 0.22;
  lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(hz(m) * 0.007, t + Math.min(0.7, d));
  lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
  f.type = 'lowpass'; f.frequency.value = 2400;
  o.connect(f); o2.connect(g2).connect(f); f.connect(g).connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.09);
  g.gain.setValueAtTime(v, t + Math.max(0.1, d - 0.08)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.35);
  for (const x of [o, o2, lfo]) { x.start(t); x.stop(t + d + 0.4); }
}
function padChord(t, notes, d, v, dest) {        // yumuşak arka plan akoru
  const f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'lowpass'; f.frequency.value = 850; f.Q.value = 0.4; f.connect(g).connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(1.2, d * 0.4));
  g.gain.setValueAtTime(v, t + d * 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 1.2);
  for (const m of notes) for (const det of [-7, 7]) {
    const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det;
    o.connect(f); o.start(t); o.stop(t + d + 1.3);
  }
}
function bassNote(t, m, d, v, dest) {
  const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain();
  o.type = 'sine'; o.frequency.value = hz(m); o2.type = 'triangle'; o2.frequency.value = hz(m);
  o.connect(g); o2.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.start(t); o2.start(t); o.stop(t + d + 0.05); o2.stop(t + d + 0.05);
}
function brass(t, m, d, v, dest) {
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; o.frequency.value = hz(m);
  f.type = 'lowpass'; f.frequency.setValueAtTime(400, t); f.frequency.linearRampToValueAtTime(1600, t + 0.08); f.frequency.exponentialRampToValueAtTime(700, t + d);
  o.connect(f).connect(g).connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.04); g.gain.setValueAtTime(v, t + Math.max(0.05, d - 0.05));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.15);
  o.start(t); o.stop(t + d + 0.2);
}
function kick(t, dest) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
  o.connect(g).connect(dest);
  g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
  o.start(t); o.stop(t + 0.3);
}
function noiseHit(t, dest, type, freq, v, dur) {
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = MUS.noise; f.type = type; f.frequency.value = freq;
  s.connect(f).connect(g).connect(dest);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.start(t); s.stop(t + dur + 0.02);
}
// hangi mekândayız?
function desiredTrack() {
  if (state === 'title' || state === 'end' || !P) return 'title';
  if (enemies.some(e => e.type === 'boss')) return 'boss';
  if (inVillagePx(P.x, P.y) || townEdgeDist(P.x / T, P.y / T) < 2) return 'town';
  if (clock >= 19.5 * 60) return nearFire(150) ? 'hill' : 'night';
  if (Math.hypot(P.x / T - OVL.x, P.y / T - OVL.y) < 9) return 'hill';
  return P.y < ACT_SPLIT * T ? 'road2' : 'road';
}
