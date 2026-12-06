// Kayıt sistemi: yolculuk asla kaybolmasın.
// - Ana kayıt (localStorage 'morGezginSave'): her sabah ve gün içinde her oyun saatinde güncellenir.
// - Günlük yedekler ('morGezginYedek'): son YEDEK_N günün kaydı ayrı ayrı durur.
// - Eski yolculuk ('morGezginEski'): "Yeni Yolculuk" seçilince önceki yolculuk silinmez, buraya kaldırılır.
// - Okunamayan kayıt silinmez, 'morGezginBozuk' anahtarına ayrılır.
// - Kayıt dosya olarak indirilip başka bir tarayıcıda/bilgisayarda geri yüklenebilir.
const SAVE_VER = 5;
const K_MAIN = 'morGezginSave', K_RING = 'morGezginYedek', K_OLD = 'morGezginEski', K_BAD = 'morGezginBozuk';
const YEDEK_N = 6;
let saveIssue = null;                       // 'broken' → ana kayıt okunamadı

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (_) {} },
  json(k) { try { return JSON.parse(ls.get(k) || 'null'); } catch (_) { return null; } },
};
const validSave = s => !!(s && typeof s === 'object' && Number.isInteger(s.ch) && CH[s.ch] && s.flags && typeof s.flags === 'object');
const saveDay = s => (s && s.flags && s.flags.dayN) || 1;

// eski sürüm kayıtları yeni yapıya çevir (her yeni kayıt yapısı değişikliğinde buraya bir adım eklenir)
function migrate(s) {
  if (!s.ver) { s.spd = (s.spd || 70) * 48 / 70; s.food = 70; s.ver = 1; }   // eski yürüyüş hızı
  if (s.ver < 3) s.ver = 3;                                                  // 2 → 3: yalnızca sürüm numarası
  if (s.ver < 4) {                                                           // 3 → 4: bölümler kalktı, gün gün ilerleme
    const f = s.flags, c = s.dayDone && CH[s.ch + 1] ? s.ch + 1 : s.ch;
    f.regSeen = {}; f.outSeen = {};
    for (let i = 0; i <= c; i++) f.regSeen[i] = true;
    for (let i = 0; i < c; i++) f.outSeen[i] = true;
    if (c >= 4) f.bossDead = true;
    s.ver = 4;
  }
  if (s.ver < 5) {                                                           // 4 → 5: beceri puanları, sınırlar, yavaş seviye
    s.maxHp = Math.min(6, s.maxHp || 3); s.dmg = Math.min(3, s.dmg || 1);
    s.need = 30 + ((s.lvl || 1) - 1) * 10; s.xp = Math.min(s.xp || 0, s.need - 1); s.pts = 0;
    const base = 48 * (s.flags.q === 'done' ? 1.05 : 1);
    s.sk = { agi: Math.max(0, Math.min(3, Math.round(Math.log((s.spd || 48) / base) / Math.log(1.1)))),
             reach: Math.max(0, Math.min(3, Math.round(((s.reach || 22) - 22) / 5))) };
    s.ver = 5;
  }
  return s;
}

const store = {
  get() {
    const raw = ls.get(K_MAIN);
    saveIssue = null;
    if (!raw || raw === 'null') return null;
    let s = null;
    try { s = JSON.parse(raw); } catch (_) {}
    if (validSave(s)) return migrate(s);
    if (ls.get(K_BAD) !== raw) ls.set(K_BAD, raw);          // bozuk kaydı silme, kenara ayır
    saveIssue = 'broken';
    return null;
  },
  // daily: sabah alınan kayıt günlük yedeklere de eklenir
  set(v, daily) {
    if (!v) return;                                          // kayıt asla boşaltılmaz; yeni yolculuk için archiveJourney kullanılır
    const txt = JSON.stringify(v);
    if (!ls.set(K_MAIN, txt)) { trimRing(2); ls.set(K_MAIN, txt); }
    if (daily) pushRing(v);
  },
};
function ring() { const r = ls.json(K_RING); return Array.isArray(r) ? r.filter(e => e && validSave(e.s)) : []; }
function pushRing(s) {
  const r = ring().filter(e => !(saveDay(e.s) === saveDay(s) && e.s.ch === s.ch));
  r.unshift({ at: Date.now(), s });
  writeRing(r.slice(0, YEDEK_N));
}
function writeRing(r) {
  while (r.length && !ls.set(K_RING, JSON.stringify(r))) r.pop();   // yer yoksa en eski yedekten vazgeç
  if (!r.length) ls.del(K_RING);
}
function trimRing(keep) { writeRing(ring().slice(0, keep)); }

// "Yeni Yolculuk": mevcut yolculuk ve yedekleri silinmez, eski yolculuk olarak saklanır
function archiveJourney() {
  const cur = store.get();
  if (cur) ls.set(K_OLD, JSON.stringify({ at: Date.now(), s: cur, ring: ring() }));
  ls.del(K_MAIN); ls.del(K_RING);
}
function oldJourney() { const o = ls.json(K_OLD); return o && validSave(o.s) ? o : null; }
// eski yolculuğu geri getir; şu anki yolculuk da kaybolmasın diye onunla yer değiştirir
function restoreOldJourney() {
  const o = oldJourney(); if (!o) return;
  const cur = store.get();
  if (cur) ls.set(K_OLD, JSON.stringify({ at: Date.now(), s: cur, ring: ring() })); else ls.del(K_OLD);
  ls.set(K_MAIN, JSON.stringify(migrate(o.s))); writeRing(o.ring || []);
  save = store.get();
  menuMsg('Eski yolculuk geri geldi: ' + saveDay(save) + '. gün');
}
// bir yedeği ana kayıt yap (şu anki kayıt da önce yedeklere eklenir)
function loadBackup(e) {
  const cur = store.get(); if (cur) pushRing(cur);
  ls.set(K_MAIN, JSON.stringify(migrate(JSON.parse(JSON.stringify(e.s)))));
  save = store.get();
  menuMsg('Yedek yüklendi: ' + saveDay(save) + '. gün. "Devam Et" ile sürdür.');
}

// ---- gün içinde ara kayıt: her oyun saatinde ve sekme gizlenince/kapanınca ----
let autoH = -1;
function canAutosave() { return state !== 'title' && state !== 'end' && P && !P.dead && flags && flags.dayN; }
function autosave() { if (canAutosave()) { save = makeSave(); store.set(save); } }
function autosaveTick() {
  if (state !== 'play') return;
  const h = Math.floor(clock / 60);
  if (autoH === -1) { autoH = h; return; }
  if (h !== autoH) { autoH = h; autosave(); }
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') autosave(); });
addEventListener('pagehide', autosave);
// tarayıcıdan bu verileri yer açmak için silmemesini iste
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (_) {}

// ---- dosya olarak indir / yükle ----
function downloadSave() {
  if (state !== 'title') autosave();
  const s = state === 'title' ? store.get() : save;
  if (!s) { menuMsg('İndirilecek bir kayıt yok.'); return; }
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const body = JSON.stringify({ oyun: 'Oathless', surum: SAVE_VER, tarih: d.toISOString(), kayit: s }, null, 1);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'application/json' }));
  a.download = 'oathless-' + saveDay(s) + '-gun-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  menuMsg('Kayıt indirildi: ' + saveDay(s) + '. gün');
}
function uploadSave() {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      let s = null;
      try { const o = JSON.parse(rd.result); s = o && o.kayit ? o.kayit : o; } catch (_) {}
      if (!validSave(s)) { menuMsg('Bu dosya bir Oathless kaydı değil.'); return; }
      const cur = store.get(); if (cur) pushRing(cur);     // şu anki yolculuk yedeklere
      ls.set(K_MAIN, JSON.stringify(migrate(s)));
      save = store.get();
      menuMsg('Kayıt yüklendi: ' + saveDay(save) + '. gün. "Devam Et" ile sürdür.');
    };
    rd.readAsText(f);
  };
  inp.click();
}

// ---- menü mesajı ----
let mMsg = '', mMsgUntil = 0;
function menuMsg(t) { mMsg = t; mMsgUntil = performance.now() + 7000; }
const menuMsgOn = () => mMsg && performance.now() < mMsgUntil;
const fmtAt = t => { const d = new Date(t), p = n => String(n).padStart(2, '0'); return p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
const saveLabel = s => saveDay(s) + '. gün · ' + CH[s.ch].place + ' · Sv ' + (s.lvl || 1);
