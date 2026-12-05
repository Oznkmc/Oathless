// Temel: ekran (320x180), tuval ölçekleme, rastgele sayı ve gürültü yardımcıları
// =====================================================================
//  MOR GEZGİN — tepeden görünüm, yol + bölüm + hikâye + seviye sistemi
// =====================================================================
const W = 320, H = 180, T = 16;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;
function fit() {
  const r = Math.min(innerWidth / W, innerHeight / H);
  const s = Math.max(1, document.fullscreenElement && r - Math.floor(r) > 0.6 ? r : Math.floor(r));
  cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px';
}
addEventListener('resize', fit); fit();

const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
function hash2(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), sm = t => t * t * (3 - 2 * t);
  const u = sm(x - xi), v = sm(y - yi);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
const angDiff = (a, b) => { const d = a - b; return Math.atan2(Math.sin(d), Math.cos(d)); };
