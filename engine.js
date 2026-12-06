/* CYBER ESCAPE — engine: save, audio, fx, timer, HUD, scoring, shared UI. */
(function () {
  'use strict';
  var CE = window.CE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  Object.assign(CE, { $: $, $$: $$, L: {}, ACT: {}, run: null, playing: false, paused: false, onFrame: null, keyHandler: null, fbNext: null, mcState: null });

  /* ---------- utils ---------- */
  CE.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  CE.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  CE.pad = function (n, l) { return String(n).padStart(l, '0'); };
  CE.fmt = function (s) { s = Math.max(0, Math.ceil(s)); return CE.pad(Math.floor(s / 60), 2) + ':' + CE.pad(s % 60, 2); };
  CE.fmtLong = function (s) { s = Math.round(s); var m = Math.floor(s / 60); return m + 'm ' + CE.pad(s % 60, 2) + 's'; };
  CE.act = function (name, fn) { CE.ACT[name] = fn; };

  /* ---------- save (LocalStorage) ---------- */
  var KEY = 'cyberEscape.save.v1';
  var DEF = { name: '', sound: true, fx: true, levels: {}, plays: 0 };
  var loaded = {};
  try { loaded = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { loaded = {}; }
  CE.save = Object.assign({}, DEF, loaded);
  if (typeof CE.save.levels !== 'object' || !CE.save.levels) CE.save.levels = {};
  CE.persist = function () { try { localStorage.setItem(KEY, JSON.stringify(CE.save)); } catch (e) { /* storage unavailable */ } };
  CE.resetSave = function () { var n = CE.save.name; CE.save = Object.assign({}, DEF, { name: n, levels: {} }); CE.persist(); };
  CE.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  CE.fxOn = function () { return CE.save.fx && !CE.reduced; };
  CE.totalXP = function () { var t = 0; for (var k in CE.save.levels) t += CE.save.levels[k].xp || 0; return t; };
  CE.doneCount = function () { var n = 0; for (var k in CE.save.levels) if (CE.save.levels[k].done) n++; return n; };
  CE.isUnlocked = function (id) { return id === 1 || !!(CE.save.levels[id - 1] && CE.save.levels[id - 1].done); };
  CE.nextLevel = function () { for (var i = 1; i <= 5; i++) if (!(CE.save.levels[i] && CE.save.levels[i].done)) return i; return 0; };
  var RANKS = [[0, 'RECRUIT'], [200, 'OPERATOR'], [600, 'AGENT'], [1000, 'ELITE'], [1350, 'GHOST']];
  CE.rank = function (xp) { var r = RANKS[0][1]; RANKS.forEach(function (x) { if (xp >= x[0]) r = x[1]; }); return r; };
  CE.nextRank = function (xp) { for (var i = 0; i < RANKS.length; i++) if (xp < RANKS[i][0]) return RANKS[i]; return null; };

  /* ---------- audio (WebAudio synth, no files) ---------- */
  CE.audio = {
    ctx: null,
    init: function () {
      if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; } }
      if (this.ctx && this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) { /* ignore */ } }
    },
    tone: function (f, d, type, v, t0, slide) {
      if (!CE.save.sound || !this.ctx) return;
      try {
        var c = this.ctx, t = c.currentTime + (t0 || 0), o = c.createOscillator(), g = c.createGain();
        o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v || 0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.03);
      } catch (e) { /* ignore */ }
    },
    play: function (n) {
      var A = this;
      switch (n) {
        case 'click': A.tone(760, 0.05, 'square', 0.025); break;
        case 'type': A.tone(1400 + Math.random() * 400, 0.02, 'square', 0.012); break;
        case 'scan': A.tone(1600, 0.12, 'sine', 0.04, 0, -700); break;
        case 'good': A.tone(523, 0.1, 'triangle', 0.06); A.tone(659, 0.1, 'triangle', 0.06, 0.08); A.tone(784, 0.16, 'triangle', 0.06, 0.16); break;
        case 'meh': A.tone(440, 0.12, 'triangle', 0.05); A.tone(392, 0.14, 'triangle', 0.05, 0.1); break;
        case 'bad': A.tone(180, 0.3, 'sawtooth', 0.07, 0, -110); A.tone(120, 0.3, 'square', 0.05, 0.05, -60); break;
        case 'tick': A.tone(1000, 0.04, 'square', 0.03); break;
        case 'freeze': A.tone(1200, 0.5, 'sine', 0.05, 0, -900); A.tone(900, 0.5, 'triangle', 0.03, 0.1, -600); break;
        case 'win': [523, 659, 784, 1047].forEach(function (f, i) { A.tone(f, 0.22, 'triangle', 0.07, i * 0.12); }); break;
        case 'lose': [440, 370, 294, 196].forEach(function (f, i) { A.tone(f, 0.3, 'sawtooth', 0.06, i * 0.16); }); break;
        case 'start': A.tone(200, 0.5, 'sawtooth', 0.04, 0, 800); break;
        case 'star': A.tone(880, 0.12, 'sine', 0.06); A.tone(1320, 0.18, 'sine', 0.05, 0.08); break;
      }
    }
  };

  /* ---------- background FX: matrix rain + particles ---------- */
  var bg = $('#bg'), fxc = $('#fx');
  var bctx = bg && bg.getContext ? bg.getContext('2d') : null;
  var fctx = fxc && fxc.getContext ? fxc.getContext('2d') : null;
  var W = 0, H = 0, cols = [], cw = 16, rainAcc = 0, parts = [], fxDirty = false, rainCleared = false;
  var GLY = '01ABCDEF<>/{}[]#$%&*+=ΣΞΔΩ'.split('');
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    if (bg) { bg.width = W; bg.height = H; }
    if (fxc) { fxc.width = W; fxc.height = H; }
    cols = []; for (var i = 0; i < Math.ceil(W / cw); i++) cols.push(Math.floor(Math.random() * H / cw));
  }
  window.addEventListener('resize', resize); resize();
  function rain(dt) {
    if (!bctx) return;
    if (!CE.fxOn()) { if (!rainCleared) { bctx.clearRect(0, 0, W, H); rainCleared = true; } return; }
    rainCleared = false; rainAcc += dt; if (rainAcc < 0.055) return; rainAcc = 0;
    bctx.fillStyle = 'rgba(3,6,13,.13)'; bctx.fillRect(0, 0, W, H); bctx.font = '14px monospace';
    for (var i = 0; i < cols.length; i++) {
      var x = i * cw, y = cols[i] * cw;
      bctx.fillStyle = Math.random() < 0.04 ? '#d8fff0' : 'rgba(0,255,156,.55)';
      bctx.fillText(GLY[(Math.random() * GLY.length) | 0], x, y);
      if (y > H && Math.random() > 0.975) cols[i] = 0; cols[i]++;
    }
  }
  CE.burst = function (x, y, color, n) {
    if (!CE.fxOn()) return;
    for (var i = 0; i < (n || 24); i++) { var a = Math.random() * 6.283, s = 60 + Math.random() * 260; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, l: 1, c: color || '#00ff9c', s: 2 + Math.random() * 3 }); }
    fxDirty = true;
  };
  function drawFx(dt) {
    if (!fctx || (!parts.length && !fxDirty)) return;
    fctx.clearRect(0, 0, W, H); fxDirty = parts.length > 0;
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.l -= dt * 1.4; if (p.l <= 0) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt;
      fctx.globalAlpha = Math.max(0, p.l); fctx.fillStyle = p.c; fctx.shadowColor = p.c; fctx.shadowBlur = 8; fctx.fillRect(p.x, p.y, p.s, p.s);
    }
    fctx.globalAlpha = 1; fctx.shadowBlur = 0;
  }
  CE.pop = function (txt, el, cls) {
    var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    var d = document.createElement('div'); d.className = 'pop ' + (cls || ''); d.textContent = txt;
    d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.top + r.height / 2) + 'px';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1200);
  };
  CE.flash = function (k) { var f = $('#flash'); if (!f) return; f.className = ''; void f.offsetWidth; f.className = 'on ' + k; };
  CE.shake = function () { if (!CE.fxOn()) return; var a = $('#app'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake'); };

  /* ---------- typewriter ---------- */
  CE.type = function (el, text, o) {
    o = o || {}; var sp = o.speed || 16, i = 0, fin = false, tm;
    var end = function () { if (fin) return; fin = true; clearTimeout(tm); el.textContent = text; if (o.cb) o.cb(); };
    var step = function () { if (fin) return; if (!el.isConnected) { fin = true; return; } i += o.chunk || 1; if (i >= text.length) return end(); el.textContent = text.slice(0, i); if (o.sound !== false && i % 4 === 0) CE.audio.play('type'); tm = setTimeout(step, sp); };
    if (!text) { end(); return { skip: end }; }
    step(); return { skip: end };
  };

  /* ---------- HUD ---------- */
  CE.hud = {
    show: function (on) { $('#hud').hidden = !on; },
    set: function (l) { $('#hSector').textContent = l.sector; $('#hName').textContent = l.name; },
    bar: function (frac, label, danger) {
      $('#barFill').style.width = (Math.max(0, Math.min(1, frac)) * 100) + '%'; $('#barText').textContent = label;
      $('.hud-c').classList.toggle('danger', !!danger);
    },
    update: function (bump) {
      var r = CE.run; if (!r) return;
      var lives = ''; for (var i = 0; i < r.maxLives; i++) lives += '<span class="life ' + (i < r.lives ? 'on' : 'off') + '">' + CE.icon('hex') + '</span>';
      $('#hLives').innerHTML = lives;
      var sc = $('#hScore'); sc.textContent = CE.pad(r.score, 6);
      if (bump) { sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump'); }
      var m = CE.mult(); $('#hMult').textContent = 'x' + m.toFixed(2).replace(/0$/, ''); $('#hMult').classList.toggle('hot', m > 1);
      $('#hXP').textContent = CE.pad(r.base + Math.round(r.score / 10), 4);
      $('#hFreezeN').textContent = r.freezes;
      $('#hFreeze').disabled = r.freezes <= 0;
      $('#hSnd').innerHTML = CE.icon(CE.save.sound ? 'sound' : 'mute');
    }
  };

  /* ---------- timer (freeze + pause aware) ---------- */
  var T = CE.timer = {
    left: 0, total: 1, cb: null, on: false, freezeUntil: 0, lastSec: -1,
    start: function (s, cb) { this.total = this.left = s; this.cb = cb; this.on = true; this.freezeUntil = 0; this.lastSec = -1; this.draw(); },
    stop: function () { this.on = false; },
    frozen: function () { return performance.now() < this.freezeUntil; },
    update: function (dt) {
      if (!this.on || this.frozen()) return;
      this.left -= dt; var sec = Math.ceil(this.left);
      if (this.left <= 5 && sec !== this.lastSec && sec > 0) { this.lastSec = sec; CE.audio.play('tick'); }
      if (this.left <= 0) { this.left = 0; this.on = false; this.draw(); var f = this.cb; this.cb = null; if (f) f(); return; }
      this.draw();
    },
    draw: function () { CE.hud.bar(this.left / this.total, CE.fmt(this.left), this.left / this.total < 0.25); }
  };
  CE.frozen = function () { return T.frozen(); };
  CE.canFreeze = function () { return !!(CE.run && CE.playing && !CE.paused && CE.run.freezes > 0 && !T.frozen() && (T.on || CE.freezeable)); };
  CE.freeze = function () {
    if (!CE.canFreeze()) return;
    CE.run.freezes--; T.freezeUntil = performance.now() + 5000; CE.audio.play('freeze'); CE.flash('ice'); CE.pop('TIME FROZEN', $('#hFreeze'), 'ice'); CE.hud.update();
  };

  /* ---------- main loop ---------- */
  var last = performance.now(), app = $('#app');
  function frame(now) {
    var dt = Math.min(0.1, (now - last) / 1000); last = now;
    rain(dt); drawFx(dt);
    if (CE.run && CE.playing && !CE.paused) { CE.run.active += dt; T.update(dt); if (CE.onFrame) CE.onFrame(dt); }
    app.classList.toggle('frozen', CE.playing && T.frozen());
    window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);

  /* ---------- pause ---------- */
  CE.modal = function (html) { var m = $('#modal'); m.innerHTML = '<div class="modal-in panel">' + html + '</div>'; m.hidden = false; };
  CE.closeModal = function () { var m = $('#modal'); m.hidden = true; m.innerHTML = ''; };
  CE.pause = function () {
    if (!CE.playing || CE.paused) return; CE.paused = true; CE.pauseAt = performance.now();
    CE.modal('<h2 class="m-title">PAUSED</h2><p class="dim">The grid holds its breath. Timers are stopped.</p><div class="m-btns"><button class="btn primary" data-act="resume">' + CE.icon('play') + ' RESUME</button><button class="btn" data-act="restart">' + CE.icon('retry') + ' RESTART MISSION</button><button class="btn danger" data-act="quitMap">' + CE.icon('map') + ' QUIT TO MAP</button></div>');
  };
  CE.resume = function () {
    if (!CE.paused) return; CE.paused = false;
    if (T.freezeUntil > CE.pauseAt) T.freezeUntil += performance.now() - CE.pauseAt;
    CE.closeModal();
  };

  /* ---------- screens ---------- */
  var scr = $('#screen');
  CE.show = function (cls, html, o) {
    o = o || {};
    T.stop(); CE.onFrame = null; CE.keyHandler = null; CE.fbNext = null; CE.mcState = null; CE.freezeable = false;
    CE.playing = !!o.play; CE.paused = false; CE.closeModal();
    scr.className = 'screen'; scr.dataset.screen = cls; scr.innerHTML = html; void scr.offsetWidth; scr.classList.add('enter');
    CE.hud.show(!!o.hud);
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    if (o.hud) CE.hud.update();
  };

  /* ---------- run + scoring ---------- */
  CE.newRun = function (id) {
    var base = 0; for (var k in CE.save.levels) if (+k !== id) base += CE.save.levels[k].xp || 0;
    return { id: id, score: 0, lives: 3, maxLives: 3, streak: 0, bestStreak: 0, correct: 0, total: 0, freezes: 1, active: 0, base: base };
  };
  CE.mult = function () { var r = CE.run; return r ? 1 + Math.min(Math.floor(r.streak / 2), 4) * 0.25 : 1; };
  CE.good = function (base, tf, el) {
    var r = CE.run; r.streak++; r.bestStreak = Math.max(r.bestStreak, r.streak); r.correct++; r.total++;
    var bonus = Math.round(50 * Math.max(0, Math.min(1, tf))), m = CE.mult(), pts = Math.round((base + bonus) * m);
    r.score += pts; CE.audio.play('good'); CE.pop('+' + pts, el, 'good'); CE.flash('ok');
    if (el && el.getBoundingClientRect) { var b = el.getBoundingClientRect(); CE.burst(b.left + b.width / 2, b.top + b.height / 2, '#00ff9c', 28); }
    CE.hud.update(true); return { pts: pts, bonus: bonus, m: m };
  };
  CE.meh = function (base, el) {
    var r = CE.run; r.correct += 0.5; r.total++; r.score += base; CE.audio.play('meh'); CE.pop('+' + base, el, 'warn'); CE.flash('warn'); CE.hud.update(true);
    return { pts: base, bonus: 0, m: 1 };
  };
  CE.bad = function (el) {
    var r = CE.run; r.streak = 0; r.total++; r.lives = Math.max(0, r.lives - 1);
    CE.audio.play('bad'); CE.pop('-1 CORE', el, 'bad'); CE.flash('bad'); CE.shake(); CE.hud.update();
  };

  /* ---------- feedback panel ---------- */
  CE.feedback = function (host, o) {
    var ic = o.kind === 'ok' ? 'shield' : o.kind === 'warn' ? 'warn' : 'skull';
    host.innerHTML = '<div class="fb ' + o.kind + '"><div class="fb-h"><span class="fb-ic">' + CE.icon(ic) + '</span><div><h4>' + o.title + '</h4>' + (o.sub ? '<small>' + o.sub + '</small>' : '') + '</div>' + (o.pts ? '<div class="fb-pts">+' + o.pts + '</div>' : '') + '</div><div class="fb-b">' + o.html + '</div><button class="btn primary fb-next" data-act="fbNext">' + (o.label || 'CONTINUE') + ' <kbd>⏎</kbd></button></div>';
    CE.fbNext = o.next;
    if (host.scrollIntoView) { try { host.scrollIntoView({ behavior: CE.fxOn() ? 'smooth' : 'auto', block: 'nearest' }); } catch (e) { /* ignore */ } }
  };
  CE.after = function (fn) { return function () { if (CE.run.lives <= 0) CE.screens.gameOver(); else fn(); }; };
  CE.act('fbNext', function () { var f = CE.fbNext; CE.fbNext = null; if (f) f(); });

  /* ---------- reusable multiple-choice component ---------- */
  CE.mc = function (host, q, cb) {
    host.innerHTML = '<div class="mc">' + (q.tag ? '<div class="q-tag">' + q.tag + '</div>' : '') + '<h3 class="q">' + q.q + '</h3>' + (q.sub ? '<p class="q-sub">' + q.sub + '</p>' : '') +
      '<div class="opts">' + q.opts.map(function (o, i) { return '<button class="opt" data-act="mcPick" data-i="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span class="t">' + o.t + '</span></button>'; }).join('') + '</div></div>';
    CE.mcState = { q: q, cb: cb, host: host, done: false };
    CE.keyHandler = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= q.opts.length) mcPick(n - 1); };
  };
  function mcPick(i) {
    var s = CE.mcState; if (!s || s.done) return; s.done = true; T.stop();
    var btns = $$('.opt', s.host);
    btns.forEach(function (b, j) { b.disabled = true; var oo = s.q.opts[j]; if (j === i) b.classList.add('picked', oo.v); else if (oo.v === 'good') b.classList.add('reveal'); });
    CE.keyHandler = null; s.cb(s.q.opts[i], i, btns[i]);
  }
  CE.mcTimeout = function () {
    var s = CE.mcState; if (!s || s.done) return false; s.done = true;
    $$('.opt', s.host).forEach(function (b, j) { b.disabled = true; if (s.q.opts[j].v === 'good') b.classList.add('reveal'); });
    CE.keyHandler = null; return true;
  };
  CE.act('mcPick', function (el) { mcPick(+el.dataset.i); });
  CE.bestOpt = function (q) { for (var i = 0; i < q.opts.length; i++) if (q.opts[i].v === 'good') return q.opts[i].t; return ''; };

  /* ---------- global actions & input ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || el.disabled) return;
    CE.audio.init();
    var f = CE.ACT[el.dataset.act];
    if (f) { if (!el.dataset.quiet) CE.audio.play('click'); f(el, e); }
  });
  document.addEventListener('keydown', function (e) {
    CE.audio.init();
    var tag = e.target && e.target.tagName;
    if (e.key === 'Escape') { if (CE.paused) CE.resume(); else if (CE.playing) CE.pause(); else if (!$('#modal').hidden) CE.closeModal(); return; }
    if (CE.paused || e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ((e.key === 'f' || e.key === 'F') && CE.playing) { CE.freeze(); return; }
    var btn = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
    if ((e.key === 'Enter' || e.key === ' ') && CE.fbNext && !(btn && !btn.disabled)) { e.preventDefault(); CE.ACT.fbNext(); return; }
    if (CE.keyHandler) CE.keyHandler(e);
  });
  CE.act('pause', function () { CE.pause(); });
  CE.act('resume', function () { CE.resume(); });
  CE.act('freeze', function () { CE.freeze(); });
  CE.act('sound', function () { CE.save.sound = !CE.save.sound; CE.persist(); CE.hud.update(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && CE.playing && !CE.paused) CE.pause(); });
})();
