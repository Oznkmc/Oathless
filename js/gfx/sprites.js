// Renk paleti ve karakter / canavar / köylü sprite'ları
// ================== RENKLER & SPRITE ==================
const PAL = {
  k: '#1a0f2e', a: '#e2d6f7', b: '#9b88cf', d: '#5b4a8f', p: '#ff4fa3', v: '#2b1a45',
  c: '#7a2aa0', C: '#4a1466', e: '#ffe14f', g: '#a46cf0', G: '#6a2fb0', w: '#ffffff',
  r: '#ff3d6e', s: '#3d2a5c', h: '#c9b3f0', H: '#7e66b3', m: '#8fd4a0', M: '#4f9a6a',
  f: '#f2c9a8', F: '#c99579', n: '#7a5240', N: '#45302a', o: '#4fb0a0', O: '#2f7a70', y: '#d8d0e0'
};
function makeSprite(rows, white) {
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch !== '.') { x.fillStyle = white ? '#ffffff' : PAL[ch]; x.fillRect(i, j, 1, 1); }
  }));
  return c;
}
const spr = rows => ({ n: makeSprite(rows), w: makeSprite(rows, true) });

const K_DOWN_TOP = ['....pp....', '...pppp...', '..kkkkkk..', '.kaaaaaak.', '.kavvvvak.', '.kaaaaaak.', '..kkkkkk..',
  '.ckbbbbkc.', 'ckbaaaabkc', 'ckbaaaabkc', 'ckbbbbbbkc', '.kkddddkk.'];
const K_UP_TOP = ['....pp....', '...pppp...', '..kkkkkk..', '.kaaaaaak.', '.kaaaaaak.', '.kbaaaabk.', '..kkkkkk..',
  '.kcccccck.', 'kcccccccck', 'kcccccccck', 'kccCccCcck', '.kcccccck.'];
const K_SIDE_TOP = ['....pp....', '...ppp....', '..kkkkk...', '.kaaaaak..', '.kaaavvk..', '.kaaaaak..', '..kkkkk...',
  '.kcbbbbk..', 'kccbaabk..', 'kccbaabk..', 'kccbbbbk..', '.kkddddk..'];
const KN = {
  down: [spr([...K_DOWN_TOP, '..kb..bk..', '..kk..kk..']), spr([...K_DOWN_TOP, '..kb..kk..', '..kk......'])],
  down2: spr([...K_DOWN_TOP, '..kk..bk..', '......kk..']),
  up: [spr([...K_UP_TOP, '..kb..bk..', '..kk..kk..']), spr([...K_UP_TOP, '..kb..kk..', '..kk......'])],
  up2: spr([...K_UP_TOP, '..kk..bk..', '......kk..']),
  side: [spr([...K_SIDE_TOP, '..kb.bk...', '..kk.kk...']), spr([...K_SIDE_TOP, '.kb...bk..', '.kk...kk..'])],
  side2: spr([...K_SIDE_TOP, '...kbk....', '...kkk....']),
};
// Sümükçük: yeşilimsi, küçük — diyarın en zayıf canavarı
const SLIME_S = spr(['...kkkk...', '.kkmmmmkk.', 'kmmmmmmmMk', 'kmwkmmwkMk', 'kmmmmmmmMk', 'kMmmmmmMMk', '.kkkkkkkk.']);
const SLIME = spr(['....kkkk....', '..kkggggkk..', '.kgggggggGk.', '.kgwkggwkGk.', 'kggkkggkkgGk',
  'kgggggggggGk', 'kgGgggggGGGk', '.kGGGGGGGGk.', '..kkkkkkkk..']);
const BAT1 = spr(['kk..........kk', 'kgk..k..k..kgk', 'kggk.kkkk.kggk', '.kggkgrgrkggk.', '..kkkggggkkk..', '.....kkkk.....', '..............']);
const BAT2 = spr(['.....k..k.....', '.....kkkk.....', '..kkkgrgrkkk..', '.kggkggggkggk.', 'kggk.kkkk.kggk', 'kgk........kgk', 'kk..........kk']);
const WRAITH = spr(['....kkkkkk....', '...khhhhhhk...', '..khhhhhhhhk..', '..khrrhhrrhk..', '..khhhhhhhhk..', '..khhhkkhhhk..',
  '...khhhhhhk...', '..kHhhhhhhHk..', '.kHHhhhhhhHHk.', '.kHghhhhhhgHk.', 'kHHghhhhhhgHHk', 'kHg.khhhhk.gHk',
  '.k..khhhhk..k.', '....kHhhHk....', '...kHH..HHk...', '...kH.kk.Hk...', '...k..k..k....']);
const CROWN = makeSprite(['e.e.e', 'eeeee']);
const EYE = spr(['...kkkk...', '.kkhhhhkk.', '.khhhhhhk.', 'khhrrrrhhk', 'khrrkkrrhk', 'khrrkkrrhk', 'khhrrrrhhk',
  '.khhhhhhk.', '.kkhhhhkk.', '..k.kk.k..', '..g.gg.g..', '.g...g..g.']);
const HEART = makeSprite(['.kk.kk.', 'krrkrwk', 'krrrrrk', '.krrrk.', '..krk..', '...k...']);
const HEART_E = makeSprite(['.kk.kk.', 'kssksk.', 'ksssssk', '.ksssk.', '..ksk..', '...k...']);

// Köylüler: ortak bir kalıptan saç / ten / giysi renkleriyle üretilir
function npcRows(h, s, b, d, child) {
  const map = { h, s, b, d };
  let rows = ['...hhhh...', '..hhhhhh..', '..hssssh..', '..skssks..', '..ssssss..', '...ssss...',
    '..bbbbbb..', '.bbbbbbbb.', '.sbbbbbbs.', '.sbbddbbs.', '..bbbbbb..', '..bbddbb..', '..kk..kk..', '..kk..kk..']
    .map(r => [...r].map(c => map[c] || c).join(''));
  if (child) rows = rows.filter((_, i) => ![1, 7, 10, 13].includes(i));
  return rows;
}
const ELDER_ROWS = npcRows('y', 'f', 'c', 'C');
ELDER_ROWS[4] = '..fyyyyf..'; ELDER_ROWS[5] = '..yyyyyy..'; ELDER_ROWS[6] = '..cyyyyc..';
const SMITH_ROWS = npcRows('N', 'F', 'n', 'N');
SMITH_ROWS[8] = '.FnssssnF.'; SMITH_ROWS[9] = '.FnssssnF.'; SMITH_ROWS[10] = '..nssssn..';
const NPC_SPR = {
  elder: spr(ELDER_ROWS), smith: spr(SMITH_ROWS), healer: spr(npcRows('o', 'f', 'o', 'O')),
  child: spr(npcRows('n', 'f', 'p', 'r', true)), v1: spr(npcRows('N', 'f', 'b', 'd')), v2: spr(npcRows('n', 'F', 'G', 'C')),
};

function drawSpr(img, x, y, flip, sc = 1) {
  x = Math.round(x); y = Math.round(y);
  const w = img.width * sc, h = img.height * sc;
  if (flip) { ctx.save(); ctx.translate(x + w, y); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0, w, h); ctx.restore(); }
  else ctx.drawImage(img, x, y, w, h);
}
