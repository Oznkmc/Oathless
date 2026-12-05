// Brynmoor köyü: evler, kuyu, fenerler, yarasa yuvası
// ================== KÖY (Brynmoor) ==================
const VY = -405;                               // köy merkezinin karo satırı (2. Gün'ün ortası)
const HOUSES = [[-6, -5], [4, -6], [-6, 3], [4, 2]].map(([dx, dy]) => ({ x: (roadX(VY + dy) + dx) * T, y: (VY + dy) * T }));
const WELL = { x: (roadX(VY) - 3.2) * T, y: VY * T + 6 };
const LANTERNS = [[-2.4, -8], [2.4, -3], [-2.4, 1], [2.4, 6]].map(([dx, dy]) => ({ x: (roadX(VY + dy) + dx) * T, y: (VY + dy) * T }));
const NEST = { x: (roadX(VY - 2) + 7.6) * T, y: (VY - 2) * T };
const inVillageT = (ty, ad) => ty >= VY - 9 && ty <= VY + 7 && ad < 9.5;
const inVillagePx = (x, y) => { const ty = Math.floor(y / T); return inVillageT(ty, Math.abs(x / T - roadX(ty + 0.5))); };

const HOUSE = mk(32, 30, px => {
  for (let y = 2; y < 16; y++) for (let x = 0; x < 32; x++) {
    let c = (y - 2) % 3 === 2 ? '#43206e' : '#5a2a8c';
    if (y < 5) c = '#7a44b0';
    else if ((x + (Math.floor((y - 2) / 3) % 2) * 2) % 4 === 0 && (y - 2) % 3 !== 2) c = '#4c2379';
    if (y === 2 || x === 0 || x === 31 || y === 15) c = '#1a0f2e';
    px(x, y, c);
  }
  for (let y = 0; y < 6; y++) for (let x = 22; x < 26; x++) px(x, y, x === 22 || x === 25 || y === 0 ? '#1a0f2e' : '#7d6e9e');
  for (let y = 16; y < 30; y++) for (let x = 2; x < 30; x++) {
    let c = '#b8a3d9';
    if ((x === 9 || x === 22) && y > 16) c = '#9a88bd';
    if (y === 16 || x === 2 || x === 29) c = '#6b4a5a';
    if (y === 29) c = '#1a0f2e';
    px(x, y, c);
  }
  for (let y = 21; y < 29; y++) for (let x = 13; x < 19; x++) px(x, y, x === 13 || x === 18 || y === 21 ? '#1a0f2e' : '#4a2a3a');
  px(17, 25, '#ffe14f');
  for (const wx of [4, 24]) for (let y = 19; y < 24; y++) for (let x = wx; x < wx + 4; x++)
    px(x, y, (x === wx || x === wx + 3 || y === 19 || y === 23) ? '#3a2240' : (x === wx + 1 && y === 20) ? '#fff1a8' : '#ffcf6b');
});
const WELLS = mk(14, 16, px => {
  for (let x = 1; x < 13; x++) { px(x, 1, '#1a0f2e'); px(x, 2, '#7a44b0'); px(x, 3, '#5a2a8c'); }
  for (let y = 4; y < 10; y++) { px(2, y, '#3a2240'); px(11, y, '#3a2240'); }
  for (let y = 7; y < 16; y++) for (let x = 0; x < 14; x++) {
    const d = Math.hypot((x - 6.5) / 6.5, (y - 11) / 4.5);
    if (d < 1) px(x, y, d > 0.8 ? '#1a0f2e' : d < 0.5 ? '#1d1250' : ((x + y) % 3 ? '#7d6e9e' : '#5e5080'));
  }
  px(6, 5, '#8a7aa8'); px(6, 6, '#8a7aa8'); px(6, 7, '#8a7aa8');
});
