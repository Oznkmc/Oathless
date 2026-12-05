// Ana menü, duraklatma menüsü, tam ekran
// ================== ANA MENÜ & DURAKLATMA MENÜSÜ & TAM EKRAN ==================
let msel = 0, mConfirm = false, mHelp = false, mHover = -1;
const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function toggleFS() {
  try {
    if (isFS()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else { const el = document.documentElement; const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); if (r && r.catch) r.catch(() => {}); }
  } catch (_) {}
}
function audioWake() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {} }
  if (AC && AC.state === 'suspended') AC.resume();
  try { musicInit(); } catch (_) {}
}
function startNew() { store.set(null); save = null; mConfirm = false; msel = 0; newGame(); sfx(330, 0.15, 'square', 660); }
function toMainMenu() {
  paused = false; state = 'title'; dlg = null; shop = null; mg = null; HIDE = null;
  save = store.get(); msel = 0; mConfirm = false; mHelp = false; cam.y = -100;
}
function menuItems() {
  const fs = { t: 'Tam Ekran: ' + (isFS() ? 'Açık' : 'Kapalı'), f: toggleFS };
  const mu = { t: 'Müzik: ' + (!MUS || MUS.on ? 'Açık' : 'Kapalı'), f: () => { audioWake(); toggleMusic(); } };
  const help = { t: 'Nasıl Oynanır', f: () => { mHelp = true; } };
  if (mConfirm) return [{ t: 'Evet, baştan başla', f: startNew }, { t: 'Vazgeç', f: () => { mConfirm = false; msel = 0; } }];
  if (state === 'title') return [
    ...(save ? [{ t: 'Devam Et', f: () => { continueGame(); sfx(330, 0.15, 'square', 660); } }] : []),
    { t: 'Yeni Yolculuk', f: () => { if (save) { mConfirm = true; msel = 1; } else startNew(); } },
    help, fs, mu];
  return [{ t: 'Devam Et', f: () => { paused = false; } }, help, fs, mu,
    { t: 'Ana Menüye Dön', f: () => { mConfirm = false; toMainMenu(); } }];
}
const MENU_Y = () => state === 'title' ? (mConfirm ? 92 : 66) : 54;
function menuKey(code) {
  if (mHelp) { mHelp = false; return; }
  const it = menuItems();
  msel = Math.min(msel, it.length - 1);
  if (code === 'ArrowUp' || code === 'KeyW') { msel = (msel + it.length - 1) % it.length; sfx(440, 0.04, 'square', null, 0.02); }
  else if (code === 'ArrowDown' || code === 'KeyS') { msel = (msel + 1) % it.length; sfx(440, 0.04, 'square', null, 0.02); }
  else if (code === 'Enter' || code === 'Space' || code === 'KeyE') it[msel].f();
  else if (code === 'Escape' || code === 'KeyP') { if (mConfirm) mConfirm = false; else if (paused) paused = false; }
  else if (code === 'KeyC' && state === 'title' && save && !mConfirm) continueGame();
}
function menuAt(mx, my) {
  const it = menuItems(), y0 = MENU_Y();
  for (let i = 0; i < it.length; i++) if (mx > W / 2 - 70 && mx < W / 2 + 70 && my >= y0 + i * 14 - 2 && my < y0 + i * 14 + 11) return i;
  return -1;
}
const canvasPt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
const inMenu = () => state === 'title' || paused;
cv.addEventListener('mousemove', e => { if (!inMenu() || mHelp) return; const i = menuAt(...canvasPt(e)); mHover = i; if (i >= 0) msel = i; });
cv.addEventListener('click', e => {
  audioWake();
  if (!inMenu()) return;
  if (mHelp) { mHelp = false; return; }
  const i = menuAt(...canvasPt(e)); if (i >= 0) { msel = i; menuItems()[i].f(); }
});
cv.addEventListener('dblclick', e => { if (!inMenu()) toggleFS(); });
document.addEventListener('fullscreenchange', fit);
function drawMenuList() {
  const it = menuItems(), y0 = MENU_Y();
  it.forEach((m, i) => {
    const y = y0 + i * 14, on = i === msel;
    if (on) {
      ctx.fillStyle = 'rgba(155,93,229,0.35)'; ctx.fillRect(W / 2 - 70, y - 2, 140, 12);
      ctx.fillStyle = '#ff4fa3'; ctx.fillRect(W / 2 - 70, y - 2, 2, 12);
      text('▸', W / 2 - 64, y, '#ffe14f', 'left', 8);
    }
    text(m.t, W / 2, y, on ? '#ffe14f' : '#e2d6f7', 'center', 8);
  });
}
function drawHelp() {
  ctx.fillStyle = 'rgba(14,5,34,0.94)'; ctx.fillRect(0, 0, W, H);
  text('NASIL OYNANIR', W / 2, 10, '#ffe14f', 'center', 10);
  const L = [['WASD / Oklar', 'yürü'], ['J / Boşluk', 'kılıç'], ['K / Shift', 'atıl'], ['E', 'konuş, topla, kamp, etkileşim'],
    ['C', 'kamp kur (istediğin yerde)'], ['Y', 'yemek ye'], ['Q', 'iksir iç'], ['F', 'Gezginin Defteri'], ['M', 'müzik aç / kapat'], ['ESC / P', 'duraklat · menü'],
    ['F11 · çift tık', 'tam ekran']];
  L.forEach(([k, v], i) => { text(k, W / 2 - 8, 30 + i * 11, '#ff7ac0', 'right', 7); text(v, W / 2 + 2, 30 + i * 11, '#e2d6f7', 'left', 7); });
  text('Hava kararmadan (20:00) kamp kur, ateş yak, karnını doyur.', W / 2, 146, '#c9b3f0', 'center', 7);
  text('Bir tuşa bas', W / 2, 162, '#ffe14f', 'center', 7);
}
