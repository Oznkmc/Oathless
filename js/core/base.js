// Temel: ekran (320x180), tuval ölçekleme, rastgele sayı ve gürültü yardımcıları
// =====================================================================
//  MOR GEZGİN — tepeden görünüm, yol + bölüm + hikâye + seviye sistemi
// =====================================================================
const W = 320, H = 180, T = 16;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
// Oyun 320x180'lik bir dünyada düşünür ama tuval ekranın GERÇEK piksel çözünürlüğünde çizilir:
// her karede ctx SCALE kadar büyütülür. Böylece sprite'lar keskin kalır, yazılar bulanıklaşmaz.
let SCALE = 1;
function fit() {
  const dpr = window.devicePixelRatio || 1;                       // Windows ölçeklemesi (%125, %150...)
  const r = Math.min(innerWidth * dpr / W, innerHeight * dpr / H);  // ekrana kaç fiziksel piksel sığar
  const full = !!(document.fullscreenElement || document.webkitFullscreenElement);
  SCALE = Math.max(1, full ? r : Math.floor(r));                  // tam ekranda ekranı doldur, pencerede tam sayı ölçek
  cv.width = Math.round(W * SCALE); cv.height = Math.round(H * SCALE);
  cv.style.width = cv.width / dpr + 'px'; cv.style.height = cv.height / dpr + 'px';
  ctx.imageSmoothingEnabled = false;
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
