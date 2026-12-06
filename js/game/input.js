// Klavye girdisi
// ================== GİRDİ ==================
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  audioWake();
  if (keys[e.code]) return;
  keys[e.code] = true;
  if (e.code === 'KeyM') { toggleMusic(); return; }
  const ok = e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyJ' || e.code === 'KeyE';
  if (state === 'title') { menuKey(e.code); return; }
  if (state === 'dialog') {
    const l = dlg.lines[dlg.i];
    if (!Array.isArray(l)) {
      const k = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(e.code);
      if (k >= 0) { chooseOpt(k); return; }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') dlg.sel = (dlg.sel + l.opts.length - 1) % l.opts.length;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') dlg.sel = (dlg.sel + 1) % l.opts.length;
    }
    if (ok) advanceDialog();
    return;
  }
  if (state === 'mini') { miniKey(e.code); return; }
  if (state === 'journal') { journalKey(e.code); return; }
  if (state === 'levelup') {
    const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
    if (n >= 0) buyUpg(n);
    else if (['Escape', 'Enter', 'KeyB', 'Digit5', 'KeyP'].includes(e.code)) { pendingLv = 0; state = 'play'; }
    return;
  }
  if (state === 'shop') { shopKey(e.code); return; }
  if (state === 'over') { if (e.code === 'KeyR' || e.code === 'Enter') { loadFrom(save); startChapter(save.ch, false); } return; }
  if (state === 'end') { if (e.code === 'Enter' || e.code === 'KeyR') state = 'title'; return; }
  if (state !== 'play') return;
  if (paused) { menuKey(e.code); return; }
  if (e.code === 'KeyP' || e.code === 'Escape') { paused = true; msel = 0; mConfirm = false; mHelp = false; return; }
  if (P.dead) return;
  if (e.code === 'KeyE') { const it = nearestInteract(); if (it) interact(it); return; }
  if (e.code === 'KeyF') { journalOpen(); return; }
  if (e.code === 'KeyY') { eatMenu(); return; }
  if (e.code === 'KeyC') { campKey(); return; }
  if (e.code === 'KeyB') { state = 'levelup'; return; }   // beceriler
  if (e.code === 'KeyQ' && P.pot > 0 && P.hp < P.maxHp) {
    P.pot--; P.hp = Math.min(P.maxHp, P.hp + 2); sfx(523, 0.2, 'triangle', 1046, 0.06); burst(P.x, P.y - 8, '#8fd4a0', 12, 50); return;
  }
  if ((e.code === 'KeyJ' || e.code === 'Space' || e.code === 'KeyX') && P.atkCd <= 0) {
    if (P.carry) { toast('Ellerim dolu. Önce şunu teslim edeyim.', 2); return; }
    P.atk = ATK_T; P.atkCd = 0.32; P.swing++; sfx(900, 0.09, 'sawtooth', 200, 0.04);
  }
  if ((e.code === 'KeyK' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && P.dashCd <= 0) {
    if (P.stam < 8) { toast('Atılacak gücüm kalmadı. Dinlenmeliyim.', 2); return; }
    P.dash = 0.15; P.dashCd = P.dashMax; P.stam = Math.max(0, P.stam - 4); sfx(500, 0.1, 'triangle', 150, 0.05);
  }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { if (state === 'play' && !paused) { paused = true; msel = 0; } for (const k in keys) keys[k] = false; });
