// I. Perde yolunun kıvrımı
// ================== YOL ==================
const roadX = ty => 5 * Math.sin(ty * 0.07) + 3 * Math.sin(ty * 0.031 + 1.3);   // karo cinsinden
const roadPx = wy => roadX(wy / T) * T;
const fireX = i => roadPx(CH[i].end * T) + 34, fireY = i => CH[i].end * T;
