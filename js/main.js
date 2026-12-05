// Oyun döngüsü — en son yüklenir
let last = performance.now();
function loop(now) {
  const dt = Math.max(0, Math.min(1 / 30, (now - last) / 1000)); last = now;
  update(dt);
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);   // her şey 320x180 koordinatlarında çizilir
  draw();
  if (MUS) setTrack(desiredTrack());
  if (musicMsgT > 0) {
    musicMsgT = Math.max(0, musicMsgT - dt);
    text('♪ Müzik ' + (MUS && MUS.on ? 'açık' : 'kapalı') + ' (M)', W / 2, 16, '#ffe14f', 'center', 7);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
