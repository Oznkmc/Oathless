// Hava durumu: güneş, bulut, yağmur, kar ve sesi
// =====================================================================
//  HAVA DURUMU — yazın gündüzleri hep güneşli; sonbaharda yağmur; kışın kar ve yağmur
// =====================================================================
function rollWeather() {
  const s = seasonOf(dayN()), r = Math.random();
  let type = 'clear';
  if (s === 1) type = r < 0.5 ? 'rain' : r < 0.75 ? 'cloud' : 'clear';
  else if (s === 2) type = r < 0.5 ? 'snow' : r < 0.7 ? 'rain' : r < 0.85 ? 'cloud' : 'clear';
  else if (s === 3) type = r < 0.3 ? 'rain' : r < 0.45 ? 'cloud' : 'clear';
  const from = (Math.random() < 0.4 ? 0 : rand(9, 15)) * 60;
  flags.weather = { type, from, to: from + rand(4, 12) * 60 };
  flags.wxDay = dayN();
}
function wxNow() {
  if (state === 'title') return ['clear', 'rain', 'snow', 'clear'][curSea()];
  const w = flags.weather;
  if (!w || w.type === 'clear') return 'clear';
  if (w.type === 'cloud') return 'cloud';
  return clock >= w.from && clock < w.to ? w.type : 'cloud';
}
const wet = () => { const w = wxNow(); return w === 'rain' || w === 'snow'; };
let wxAmt = 0, RAIN = null;
function weatherTick(dt) {
  const target = wet() ? 1 : 0;
  wxAmt += Math.sign(target - wxAmt) * Math.min(Math.abs(target - wxAmt), dt * 0.3);
  if (!AC || !MUS) return;
  if (!RAIN) {                      // yağmur/rüzgâr sesi: süzülmüş gürültü
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    src.buffer = MUS.noise; src.loop = true; f.type = 'lowpass'; f.frequency.value = 1400; g.gain.value = 0;
    src.connect(f).connect(g).connect(AC.destination); src.start(); RAIN = { g, f, v: 0 };
  }
  const snow = wxNow() === 'snow', v = (snow ? 0.025 : 0.085) * wxAmt;
  if (Math.abs(v - RAIN.v) > 0.002) { RAIN.v = v; RAIN.f.frequency.value = snow ? 450 : 1400; RAIN.g.gain.setTargetAtTime(v, AC.currentTime, 0.4); }
}
function drawWeather() {
  const sea = curSea(), w = wxNow(), snow = w === 'snow' || (w !== 'rain' && sea === 2 && wxAmt > 0);
  let ov = w === 'cloud' ? 0.12 : 0;
  ov += wxAmt * (snow ? 0.06 : 0.2);
  if (ov > 0) { ctx.fillStyle = snow ? 'rgba(225,225,255,' + ov.toFixed(3) + ')' : 'rgba(22,18,60,' + ov.toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
  if (w === 'clear' && sea === 0 && state !== 'title' && clock > 9 * 60 && clock < 17 * 60) { ctx.fillStyle = 'rgba(255,210,140,0.05)'; ctx.fillRect(0, 0, W, H); }
  if (wxAmt <= 0.01) return;
  if (!snow) {
    const n = Math.round(130 * wxAmt);
    ctx.fillStyle = 'rgba(190,200,255,0.55)';
    for (let i = 0; i < n; i++) {
      const sp = 260 + hash2(i, 3) * 120, L = 5 + ((hash2(i, 4) * 4) | 0);
      const x = (((hash2(i, 1) * (W + 60) - time * sp * 0.25) % (W + 60)) + W + 60) % (W + 60) - 30;
      const y = ((hash2(i, 2) * H + time * sp) % (H + 20)) - 10;
      for (let k = 0; k < L; k++) ctx.fillRect(Math.round(x - k * 0.25), Math.round(y - k), 1, 1);
    }
    ctx.fillStyle = 'rgba(200,210,255,0.6)';                     // yerdeki sıçramalar
    for (let i = 0; i < n / 3; i++) {
      const cyc = time * 3 + hash2(i, 9), k = Math.floor(cyc);
      if (cyc - k > 0.3) continue;
      const x = Math.floor(hash2(i, k) * W), y = Math.floor(hash2(i + 50, k) * H);
      ctx.fillRect(x - 1, y, 1, 1); ctx.fillRect(x + 1, y, 1, 1); ctx.fillRect(x, y - 1, 1, 1);
    }
  } else {
    const n = Math.round(95 * wxAmt);
    for (let i = 0; i < n; i++) {
      const sp = 12 + hash2(i, 3) * 18;
      const x = (((hash2(i, 1) * W + Math.sin(time * 0.8 + i) * 8 + time * 6) % W) + W) % W;
      const y = ((hash2(i, 2) * H + time * sp) % (H + 10)) - 5, s = hash2(i, 6) > 0.8 ? 2 : 1;
      ctx.fillStyle = hash2(i, 5) > 0.6 ? '#ffffff' : 'rgba(235,235,255,0.8)';
      ctx.fillRect(Math.round(x), Math.round(y), s, s);
    }
  }
}
function drawWxIcon(x, y) {          // saatin yanındaki küçük hava simgesi
  const w = wxNow();
  if (w === 'clear') { ctx.fillStyle = clock >= 17 * 60 ? '#ff9a5a' : '#ffe14f'; ctx.fillRect(x + 1, y + 1, 5, 5); ctx.fillRect(x, y + 2, 7, 3); ctx.fillRect(x + 2, y, 3, 7); return; }
  ctx.fillStyle = '#c9c3e6'; ctx.fillRect(x, y + 2, 8, 3); ctx.fillRect(x + 2, y + 1, 4, 1); ctx.fillStyle = '#9b93c8'; ctx.fillRect(x, y + 4, 8, 1);
  if (w === 'rain') { ctx.fillStyle = '#8fb8ff'; ctx.fillRect(x + 1, y + 6, 1, 2); ctx.fillRect(x + 4, y + 7, 1, 2); ctx.fillRect(x + 7, y + 6, 1, 2); }
  if (w === 'snow') { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 1, y + 7, 1, 1); ctx.fillRect(x + 4, y + 6, 1, 1); ctx.fillRect(x + 6, y + 8, 1, 1); }
}
