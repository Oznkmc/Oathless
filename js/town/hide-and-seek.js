// Lira ile saklambaç
// ---- Lira ile saklambaç ----
const HIDE_SPOTS = [{ x: FOUNTAIN.x + 22, y: FOUNTAIN.y - 2 }, { x: TX(22.5), y: TY(6) + 9 }, { x: TX(8), y: TY(1) + 9 },
  { x: TX(3.5), y: TY(14) + 10 }, { x: TX(22.5), y: TY(9) + 9 }, { x: TX(1.5), y: TY(5) + 9 }];
let HIDE = null;
function offerHide(n) {
  const h = hourNow(), lv = (flags.fr && flags.fr.lale && flags.fr.lale.lv) || 0;
  if (dayFlags.hide || h < 9 || h >= 18 || lv < 1) return;
  say([[n.name, 'Hey! Saklambaç oynar mısın? Lütfen, lütfen, lütfen!'], { who: n.name, opts: [
    { t: 'Tamam, saklan bakalım!', fx: () => startHide(n) },
    { t: 'Şimdi olmaz, Lira' , next: [[n.name, 'Hıh. Şövalyeler hep meşgul.']] },
  ] }], null, n);
}
function startHide(n) {
  const spot = HIDE_SPOTS[(Math.random() * HIDE_SPOTS.length) | 0];
  HIDE = { spot, start: clock, n, hintT: 4 }; n.hidden = true; dayFlags.hide = true;
  say([['LIRA', 'Gözlerini kapat ve yirmiye kadar say! Kasabanın dışına çıkmak yok!'], ['', '(Lira saklandı. Onu bul! Yaklaştığında kıkırdamasını duyabilirsin.)']]);
}
function updateHide(dt) {
  if (!HIDE) return;
  const d = Math.hypot(P.x - HIDE.spot.x, P.y - HIDE.spot.y), n = HIDE.n;
  HIDE.hintT -= dt;
  if (HIDE.hintT <= 0 && d < 110) { HIDE.hintT = rand(3, 5); popups.push({ x: HIDE.spot.x, y: HIDE.spot.y - 16, t: 0, text: 'kık kık' }); }
  const end = found => {
    n.hidden = false; n.x = HIDE.spot.x; n.y = HIDE.spot.y; n.tx = n.x; n.ty = n.y; HIDE = null;
    if (found) { addFriend(n, 1); say([['LIRA', ['Aaah! Nasıl buldun?! Hile yaptın, kesin yaptın!', 'Bulduuun! Yarın daha iyi saklanacağım, görürsün!', 'Of! Kıkırdamasaydım bulamazdın!'][(Math.random() * 3) | 0]]], null, n); }
    else say([['LIRA', 'Cıııs! Bulamadın! Ben kazandım! Saklambaç şampiyonu Lira!']], null, n);
  };
  if (d < 22) end(true);
  else if (clock - HIDE.start > 90) end(false);
}
FR('lale').after = offerHide;
FR('meryem').after = innMenu;
