/* CYBER ESCAPE — the five level controllers. Each exposes start() and manages its own mechanic. */
(function () {
  'use strict';
  var CE = window.CE, $ = CE.$, $$ = CE.$$, esc = CE.esc, T = CE.timer, D = CE.D;

  /* ---------- shared helpers ---------- */
  function scoreMC(o, btn, base, tf) {
    if (o.v === 'good') return { kind: 'ok', r: CE.good(base, tf, btn) };
    if (o.v === 'meh') return { kind: 'warn', r: CE.meh(Math.round(base / 2), btn) };
    CE.bad(btn); return { kind: 'bad', r: null };
  }
  function mcFeedback(host, q, o, sc, next, label) {
    var best = o.v !== 'good' ? '<p class="best">' + CE.icon('bolt') + ' BEST MOVE: ' + CE.bestOpt(q) + '</p>' : '';
    CE.feedback(host, {
      kind: sc.kind, title: o.v === 'good' ? 'CORRECT' : o.v === 'meh' ? 'PARTIAL CREDIT' : 'WRONG MOVE',
      sub: sc.r ? 'Speed +' + sc.r.bonus + ' · x' + sc.r.m.toFixed(2).replace(/0$/, '') : 'A core was damaged.', pts: sc.r ? sc.r.pts : 0,
      html: '<p>' + o.fb + '</p>' + best + (q.why ? '<p class="why">' + q.why + '</p>' : ''), next: CE.after(next), label: label
    });
  }
  CE.scoreMC = scoreMC; CE.mcFeedback = mcFeedback;

  /* ---------- password strength estimator (heuristic, offline) ---------- */
  CE.pw = {
    COMMON: ['password', 'qwerty', 'letmein', 'welcome', 'admin', 'iloveyou', 'dragon', 'monkey', 'football', 'baseball', 'sunshine', 'princess', 'abc123', '123456', '111111', 'login', 'master', 'shadow', 'summer', 'winter', 'spring', 'autumn', 'secret', 'trustno1'],
    TIERS: ['CRITICAL', 'WEAK', 'FAIR', 'STRONG', 'FORTRESS'],
    norm: function (s) { return s.toLowerCase().replace(/[@4]/g, 'a').replace(/3/g, 'e').replace(/[1!|]/g, 'i').replace(/0/g, 'o').replace(/[$5]/g, 's').replace(/7/g, 't'); },
    analyze: function (pw, personal) {
      var len = pw.length, pool = 0;
      if (/[a-z]/.test(pw)) pool += 26; if (/[A-Z]/.test(pw)) pool += 26; if (/[0-9]/.test(pw)) pool += 10; if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
      var bits = len ? len * Math.log(pool || 1) / Math.LN2 * 0.62 : 0;
      var uniq = {}; pw.split('').forEach(function (c) { uniq[c] = 1; });
      if (len) bits *= Math.min(1, Object.keys(uniq).length / (len * 0.6));
      var seq = /(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|wert|asdf|sdfg|zxcv)/i.test(pw); if (seq) bits -= 12;
      var low = pw.toLowerCase(), nrm = CE.pw.norm(pw);
      var dict = CE.pw.COMMON.some(function (w) { return low.indexOf(w) > -1 || nrm.indexOf(w) > -1; });
      var pers = (personal || []).filter(function (t) { return low.indexOf(t) > -1 || nrm.indexOf(CE.pw.norm(t)) > -1; });
      if (/(19|20)\d\d/.test(pw)) bits -= 8;
      if (dict) bits = Math.min(bits - 15, 38);
      if (pers.length) bits = Math.min(bits - 20, 28);
      bits = Math.max(0, Math.min(128, bits));
      var tier = bits < 28 ? 0 : bits < 40 ? 1 : bits < 55 ? 2 : bits < 75 ? 3 : 4;
      return { bits: bits, tier: tier, len: len, dict: dict, seq: seq, pers: pers, ok: len >= 12 && !dict && !pers.length && bits >= 55 };
    },
    crackTime: function (b) {
      var s = Math.pow(2, b) / 1e10;
      if (s < 1) return 'instantly'; if (s < 60) return Math.round(s) + ' seconds'; if (s < 3600) return Math.round(s / 60) + ' minutes';
      if (s < 86400) return Math.round(s / 3600) + ' hours'; if (s < 31557600) return Math.round(s / 86400) + ' days';
      var y = s / 31557600; if (y < 1e3) return Math.round(y) + ' years'; if (y < 1e6) return Math.round(y / 1e3) + ' thousand years';
      if (y < 1e9) return Math.round(y / 1e6) + ' million years'; return 'billions of years';
    }
  };

  /* =====================================================================
     LEVEL 1 — PHISHING TRAP : inbox forensics
     ===================================================================== */
  var L1 = CE.L[1] = {
    times: [35, 32, 30, 28, 26, 24, 22, 20],
    start: function () {
      var S = this; S.emails = D.emails; S.i = 0; S.st = S.emails.map(function () { return 0; });
      CE.show('play l1', '<div class="l1"><aside class="panel inbox"><h3>' + CE.icon('mail') + ' INBOX</h3><ul id="l1List"></ul></aside>' +
        '<section class="panel mail" id="l1Mail"></section>' +
        '<aside class="panel forensic"><h3>' + CE.icon('eye') + ' FORENSICS LOG</h3><div id="l1Log"></div></aside></div>', { hud: true, play: true });
      CE.keyHandler = function (e) {
        var a = document.activeElement;
        if ((e.key === 'Enter' || e.key === ' ') && a && a.classList && a.classList.contains('hot')) { e.preventDefault(); a.click(); }
        else if (e.key === 'p' || e.key === 'P') L1.decide('phish', $('#l1Verdict .danger'));
        else if (e.key === 's' || e.key === 'S') L1.decide('safe', $('#l1Verdict .primary'));
      };
      S.open(0);
    },
    list: function () {
      var S = this;
      $('#l1List').innerHTML = S.emails.map(function (e, i) {
        var c = i === S.i ? 'cur' : S.st[i] === 1 ? 'ok' : S.st[i] === 2 ? 'bad' : '';
        var ic = S.st[i] === 1 ? CE.icon('check') : S.st[i] === 2 ? CE.icon('cross') : '';
        return '<li class="' + c + '"><span class="st">' + ic + '</span><div><b>' + esc(e.name) + '</b><small>' + (i <= S.i || S.st[i] ? esc(e.subject) : '· · · encrypted · · ·') + '</small></div></li>';
      }).join('');
    },
    open: function (i) {
      var S = this, e = S.emails[i]; S.i = i; S.sc = {}; S.locked = false; S.list();
      $('#l1Mail').innerHTML = '<div class="mail-head"><div class="avatar">' + esc(e.name.charAt(0)) + '</div><div class="mh-t"><div class="m-subj">' + esc(e.subject) + '</div><div class="m-from"><span class="hot" data-s="0">' + esc(e.name) + ' &lt;' + esc(e.addr) + '&gt;</span></div></div><span class="m-time">' + e.time + '</span></div>' +
        '<div class="mail-body">' + e.body + '</div>' +
        (e.attach ? '<div class="attach"><span class="hot" data-s="' + e.attach.s + '">' + CE.icon('file') + ' ' + esc(e.attach.name) + '</span></div>' : '') +
        '<div class="verdict" id="l1Verdict"><button class="btn danger" data-act="l1Decide" data-v="phish">' + CE.icon('warn') + ' REPORT PHISH <kbd>P</kbd></button><button class="btn primary" data-act="l1Decide" data-v="safe">' + CE.icon('check') + ' MARK SAFE <kbd>S</kbd></button></div><div id="l1Fb"></div>';
      $$('#l1Mail .hot').forEach(function (h) { h.dataset.act = 'l1Scan'; h.setAttribute('role', 'button'); h.tabIndex = 0; });
      $('#l1Log').innerHTML = '<p class="dim">Email ' + (i + 1) + ' of ' + S.emails.length + '.<br>Click the glowing parts of the email to scan them for evidence, then decide.</p>';
      T.start(S.times[i], function () { S.decide(null); });
    },
    decide: function (v, btn) {
      var S = this; if (S.locked) return; S.locked = true; T.stop();
      var e = S.emails[S.i], timeout = v === null, ok = !timeout && ((v === 'phish') === !!e.phish);
      var flags = 0, safes = 0; Object.keys(S.sc).forEach(function (k) { if (e.scans[k].flag) flags++; else safes++; });
      var ev = Math.min(3, e.phish ? flags : safes) * 20, anchor = btn || $('#l1Verdict'), res = null;
      if (ok) { res = CE.good(100 + ev, T.left / T.total, anchor); S.st[S.i] = 1; } else { CE.bad(anchor); S.st[S.i] = 2; }
      $$('#l1Verdict .btn').forEach(function (b) { b.disabled = true; });
      $$('#l1Mail .hot').forEach(function (h) { var s = e.scans[+h.dataset.s]; h.classList.add(s && s.flag ? 'rev-bad' : 'rev-ok'); });
      var list = e.scans.map(function (s, k) {
        return '<li class="' + (s.flag ? 'flag' : 'safe') + '">' + CE.icon(s.flag ? 'warn' : 'check') + '<div><b>' + s.k + (S.sc[k] ? '' : ' <em>(not scanned)</em>') + '</b><span>' + s.r + '</span></div></li>';
      }).join('');
      var title = timeout ? 'TIME OUT' : ok ? (e.phish ? 'PHISH CAUGHT' : 'CLEARED AS SAFE') : (e.phish ? 'YOU MISSED A PHISH' : 'FALSE ALARM');
      var sub = ok ? 'Evidence +' + ev + ' · Speed +' + res.bonus + ' · x' + res.m.toFixed(2).replace(/0$/, '') : timeout ? 'Undecided mail slips through the filter.' : e.phish ? 'The attacker got through.' : 'You flagged a legitimate email.';
      CE.feedback($('#l1Fb'), {
        kind: ok ? 'ok' : 'bad', title: title, sub: sub, pts: res ? res.pts : 0,
        html: '<ul class="clues">' + list + '</ul><p class="why">' + e.why + '</p><p class="tip">' + CE.icon('bolt') + ' ' + e.tip + '</p>',
        label: S.i + 1 >= S.emails.length ? 'FINISH SECTOR' : 'NEXT EMAIL',
        next: CE.after(function () { if (S.i + 1 >= S.emails.length) CE.finishLevel(); else S.open(S.i + 1); })
      });
      S.list();
    }
  };
  CE.act('l1Scan', function (el) {
    var S = L1; if (S.locked) return;
    var k = +el.dataset.s, e = S.emails[S.i], s = e.scans[k]; if (!s) return;
    var first = !S.sc[k]; S.sc[k] = 1;
    $$('#l1Mail .hot[data-s="' + k + '"]').forEach(function (h) { h.classList.add('scanned'); });
    if (first) {
      CE.audio.play('scan'); var log = $('#l1Log'); if (log.querySelector('.dim')) log.innerHTML = '';
      var d = document.createElement('div'); d.className = 'log-item'; d.innerHTML = '<b>' + CE.icon('eye') + ' SCAN · ' + s.k + '</b><p>' + s.r + '</p>'; log.appendChild(d);
    }
  });
  CE.act('l1Decide', function (el) { L1.decide(el.dataset.v, el); });

  /* =====================================================================
     LEVEL 2 — PASSWORD FORTRESS : six locks, four mechanics
     ===================================================================== */
  var L2 = CE.L[2] = {
    rounds: [
      { ty: 'pick', d: 'pick1', t: 25, tag: 'PICK THE STRONGEST' },
      { ty: 'spot', d: 'spot', t: 30, tag: 'SPOT THE WEAK' },
      { ty: 'mc', d: 'breach', t: 25, tag: 'BREACH RESPONSE' },
      { ty: 'forge', t: 60, tag: 'FORGE A PASSWORD' },
      { ty: 'pick', d: 'pick2', t: 22, tag: 'PICK THE STRONGEST II' },
      { ty: 'mc', d: 'mfa', t: 20, tag: 'LOGIN DEFENSE' }
    ],
    start: function () {
      var S = this; S.r = 0; S.res = [];
      CE.show('play l2', '<div class="l2"><div class="panel vault"><div class="locks" id="l2Locks"></div></div><div class="panel round" id="l2Box"></div></div>', { hud: true, play: true });
      S.next();
    },
    locks: function () {
      var S = this;
      $('#l2Locks').innerHTML = S.rounds.map(function (r, i) {
        var st = S.res[i]; var c = st === 'ok' ? 'ok' : st === 'warn' ? 'warn' : st === 'bad' ? 'bad' : i === S.r ? 'cur' : '';
        return '<div class="lock ' + c + '">' + CE.icon(st === 'ok' || st === 'warn' ? 'unlock' : 'lock') + '<small>' + (i + 1) + '</small></div>';
      }).join('');
    },
    next: function () {
      var S = this; if (S.r >= S.rounds.length) return CE.finishLevel();
      S.locks(); var R = S.rounds[S.r]; S.locked = false; CE.keyHandler = null;
      if (R.ty === 'pick') S.pick(R); else if (R.ty === 'spot') S.spot(R); else if (R.ty === 'mc') S.mcRound(R); else S.forge(R);
    },
    done: function (kind, fbOpts) {
      var S = this; S.res[S.r] = kind; S.locks();
      fbOpts.label = S.r + 1 >= S.rounds.length ? 'OPEN THE VAULT' : 'NEXT LOCK';
      fbOpts.next = CE.after(function () { S.r++; S.next(); });
      CE.feedback($('#l2Fb'), fbOpts);
    },
    /* --- pick the strongest --- */
    pick: function (R) {
      var S = this, d = D.pw[R.d]; S.cur = d;
      $('#l2Box').innerHTML = '<div class="q-tag">LOCK ' + (S.r + 1) + '/6 · ' + R.tag + '</div><h3 class="q">' + d.q + '</h3><p class="q-sub">' + d.sub + '</p><div class="opts pw">' +
        d.opts.map(function (o, i) { return '<button class="opt" data-act="l2Pick" data-i="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><code class="pwd">' + esc(o.t) + '</code><span class="crack"><i></i></span><em class="ct"></em></button>'; }).join('') + '</div><div id="l2Fb"></div>';
      T.start(R.t, function () { S.pickAns(-1); });
      CE.keyHandler = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= d.opts.length) S.pickAns(n - 1); };
    },
    pickAns: function (i) {
      var S = this; if (S.locked) return; S.locked = true; T.stop(); CE.keyHandler = null;
      var d = S.cur, btns = $$('#l2Box .opt'), ok = i === d.ans, tf = T.left / T.total, res = null;
      btns.forEach(function (b, j) {
        var o = d.opts[j]; b.disabled = true; b.querySelector('.ct').textContent = CE.pw.crackTime(o.bits);
        b.querySelector('.crack i').style.width = Math.max(4, Math.min(100, o.bits / 70 * 100)) + '%';
        if (j === d.ans) b.classList.add('reveal'); if (j === i) b.classList.add('picked', ok ? 'good' : 'bad');
      });
      if (ok) res = CE.good(150, tf, btns[i]); else CE.bad(btns[i] || $('#l2Box'));
      var list = d.opts.map(function (o) { return '<li class="' + (o.bits >= 60 ? 'safe' : 'flag') + '">' + CE.icon(o.bits >= 60 ? 'check' : 'warn') + '<div><b>' + esc(o.t) + ' · cracked in ' + CE.pw.crackTime(o.bits) + '</b><span>' + o.note + '</span></div></li>'; }).join('');
      S.done(ok ? 'ok' : 'bad', {
        kind: ok ? 'ok' : 'bad', title: i < 0 ? 'TIME OUT' : ok ? 'LOCK OPENED' : 'LOCK JAMMED', sub: res ? 'Speed +' + res.bonus + ' · x' + res.m.toFixed(2).replace(/0$/, '') : 'Attackers would crack your pick first.', pts: res ? res.pts : 0,
        html: '<ul class="clues">' + list + '</ul><p class="why">' + d.why + '</p>'
      });
    },
    /* --- spot the weak --- */
    spot: function (R) {
      var S = this, d = D.pw.spot; S.cur = d; S.sel = {}; S.items = CE.shuffle(d.items);
      $('#l2Box').innerHTML = '<div class="q-tag">LOCK ' + (S.r + 1) + '/6 · ' + R.tag + '</div><h3 class="q">' + d.q + '</h3><p class="q-sub">' + d.sub + '</p><div class="chips">' +
        S.items.map(function (it, i) { return '<button class="chip" data-act="l2Toggle" data-i="' + i + '"><code>' + esc(it.t) + '</code><small></small></button>'; }).join('') +
        '</div><div class="row split"><span class="dim" id="l2Cnt">0 selected</span><button class="btn primary" id="l2Sub" data-act="l2Submit">SUBMIT</button></div><div id="l2Fb"></div>';
      T.start(R.t, function () { S.spotDone(); });
    },
    spotDone: function () {
      var S = this; if (S.locked) return; S.locked = true; T.stop();
      var missed = 0, falses = 0, caught = 0, tf = T.left / T.total;
      $$('#l2Box .chip').forEach(function (b, i) {
        var it = S.items[i], sel = !!S.sel[i]; b.disabled = true;
        if (it.weak && sel) caught++; else if (it.weak && !sel) missed++; else if (!it.weak && sel) falses++;
        b.classList.add(it.weak ? 'weak' : 'strong'); b.querySelector('small').textContent = (it.weak ? 'WEAK · ' : 'STRONG · ') + it.note;
        if (sel !== !!it.weak) b.classList.add('wrongsel');
      });
      $('#l2Sub').disabled = true;
      var errs = missed + falses, anchor = $('#l2Sub'), kind, res = null;
      if (errs === 0) { res = CE.good(150, tf, anchor); kind = 'ok'; } else if (errs === 1) { res = CE.meh(75, anchor); kind = 'warn'; } else { CE.bad(anchor); kind = 'bad'; }
      S.done(kind === 'bad' ? 'bad' : kind, {
        kind: kind, title: errs === 0 ? 'PERFECT SWEEP' : errs === 1 ? 'ALMOST. PARTIAL CREDIT' : 'WEAK LINKS REMAIN', sub: caught + '/4 weak found · ' + falses + ' false alarm' + (falses === 1 ? '' : 's') + ' · ' + missed + ' missed', pts: res ? res.pts : 0,
        html: '<p class="why">' + D.pw.spot.why + '</p>'
      });
    },
    /* --- multiple choice rounds --- */
    mcRound: function (R) {
      var S = this, q = D.pw[R.d];
      $('#l2Box').innerHTML = '<div id="l2Q"></div><div id="l2Fb"></div>';
      CE.mc($('#l2Q'), Object.assign({}, q, { tag: 'LOCK ' + (S.r + 1) + '/6 · ' + R.tag }), function (o, i, btn) {
        var sc = scoreMC(o, btn, 150, T.left / T.total); S.res[S.r] = sc.kind;
        mcFeedback($('#l2Fb'), q, o, sc, function () { S.r++; S.next(); }, S.r + 1 >= S.rounds.length ? 'OPEN THE VAULT' : 'NEXT LOCK'); S.locks();
      });
      T.start(R.t, function () {
        if (!CE.mcTimeout()) return; CE.bad($('#l2Q')); S.res[S.r] = 'bad'; S.locks();
        CE.feedback($('#l2Fb'), { kind: 'bad', title: 'TIME OUT', sub: 'Hesitation costs a core.', html: '<p class="best">' + CE.icon('bolt') + ' BEST MOVE: ' + CE.bestOpt(q) + '</p><p class="why">' + q.why + '</p>', next: CE.after(function () { S.r++; S.next(); }) });
      });
    },
    /* --- forge a password --- */
    forge: function (R) {
      var S = this, f = D.pw.forge;
      $('#l2Box').innerHTML = '<div class="q-tag">LOCK ' + (S.r + 1) + '/6 · ' + R.tag + '</div><h3 class="q">Forge an unbreakable password for <b>' + f.name + '</b>.</h3><p class="q-sub">The attacker scraped her social media. Using any of it jams the lock.</p>' +
        '<div class="profile">' + f.facts.map(function (x) { return '<span>' + CE.icon('user') + x + '</span>'; }).join('') + '</div>' +
        '<div class="forge"><div class="pw-in"><input id="l2Input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="64" placeholder="type a password or passphrase..." aria-label="New password"><button class="icon-btn" data-act="l2Eye" title="Show or hide" aria-label="Show or hide">' + CE.icon('eye') + '</button></div>' +
        '<div class="meter"><div class="mbars" id="l2Bars"><span></span><span></span><span></span><span></span><span></span></div><div class="mtxt"><b id="l2Tier">—</b><span id="l2Bits">0 bits</span></div></div>' +
        '<div class="crack-line">ATTACKER NEEDS: <b id="l2Crack">nothing yet</b></div>' +
        '<ul class="checks" id="l2Checks"><li data-c="len">12+ characters</li><li data-c="pers">No personal info from her profile</li><li data-c="dict">Not a common password or pattern</li><li data-c="bits">Strong enough (55+ bits)</li></ul>' +
        '<div class="row"><button class="btn primary" id="l2Go" data-act="l2Forge" disabled>' + CE.icon('lock') + ' LOCK IT IN</button></div></div><div id="l2Fb"></div>';
      var inp = $('#l2Input'); inp.addEventListener('input', function () { S.forgeUpdate(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') S.forgeSubmit(); });
      setTimeout(function () { try { inp.focus(); } catch (e) { /* ignore */ } }, 60);
      S.forgeUpdate(); T.start(R.t, function () { S.forgeSubmit(true); });
    },
    analysis: function () { return CE.pw.analyze($('#l2Input').value, D.pw.forge.tokens); },
    forgeUpdate: function () {
      var a = this.analysis(), has = a.len > 0;
      $$('#l2Bars span').forEach(function (s, i) { s.className = has && i <= a.tier ? 't' + a.tier : ''; });
      $('#l2Tier').textContent = has ? CE.pw.TIERS[a.tier] : '—'; $('#l2Bits').textContent = Math.round(a.bits) + ' bits';
      $('#l2Crack').textContent = has ? CE.pw.crackTime(a.bits) : 'nothing yet';
      var chk = { len: a.len >= 12, pers: has && !a.pers.length, dict: has && !a.dict && !a.seq, bits: a.bits >= 55 };
      $$('#l2Checks li').forEach(function (li) { var on = chk[li.dataset.c]; li.className = on ? 'ok' : (has && (li.dataset.c !== 'pers' || a.pers.length) && (li.dataset.c !== 'dict' || a.dict || a.seq) ? 'no' : ''); });
      $('#l2Go').disabled = !a.ok;
    },
    forgeSubmit: function (timeout) {
      var S = this; if (S.locked) return; var a = S.analysis(); if (!timeout && !a.ok) return;
      S.locked = true; T.stop(); var go = $('#l2Go'); go.disabled = true; $('#l2Input').disabled = true;
      if (timeout) {
        CE.bad(go); S.done('bad', { kind: 'bad', title: 'TIME OUT', sub: 'The vault re-sealed.', html: '<p class="why">Build habits ahead of time: a 4–5 word random passphrase is fast to type and extremely strong.</p>' }); return;
      }
      var res = CE.good(150 + Math.min(60, Math.round((a.bits - 55) * 2)), T.left / T.total, go);
      S.done('ok', {
        kind: 'ok', title: 'PASSWORD FORGED', sub: Math.round(a.bits) + ' bits · cracked in ' + CE.pw.crackTime(a.bits), pts: res.pts,
        html: '<p>Your password would take an attacker <b>' + CE.pw.crackTime(a.bits) + '</b> at 10 billion guesses a second.</p><p class="why">Length beats clever substitutions. Four or five random words, or a long random string kept in a password manager, avoids anything an attacker could learn about you.</p><p class="tip">' + CE.icon('bolt') + ' Never reuse it, and add a passkey or MFA on top.</p>'
      });
    }
  };
  CE.act('l2Pick', function (el) { L2.pickAns(+el.dataset.i); });
  CE.act('l2Toggle', function (el) {
    var S = L2; if (S.locked) return; var i = +el.dataset.i; S.sel[i] = !S.sel[i]; el.classList.toggle('sel', !!S.sel[i]);
    $('#l2Cnt').textContent = Object.keys(S.sel).filter(function (k) { return S.sel[k]; }).length + ' selected';
  });
  CE.act('l2Submit', function () { L2.spotDone(); });
  CE.act('l2Forge', function () { L2.forgeSubmit(); });
  CE.act('l2Eye', function () { var i = $('#l2Input'); i.type = i.type === 'text' ? 'password' : 'text'; });

  /* =====================================================================
     LEVEL 3 — LINK DETECTIVE : click the culprit in the URL
     ===================================================================== */
  var L3 = CE.L[3] = {
    times: [18, 16, 15, 14, 13, 12, 11, 10, 9],
    start: function () {
      var S = this; S.urls = D.urls; S.i = 0; S.st = [];
      CE.show('play l3', '<div class="l3"><div class="dots" id="l3Dots"></div><div id="l3Stage"></div></div>', { hud: true, play: true });
      S.open(0);
    },
    open: function (i) {
      var S = this, u = S.urls[i]; S.i = i; S.locked = false;
      $('#l3Dots').innerHTML = S.urls.map(function (x, j) { return '<i class="' + (j === i ? 'cur' : S.st[j] || '') + '"></i>'; }).join('');
      $('#l3Stage').innerHTML = '<div class="panel ctx"><span class="q-tag">INTERCEPTED LINK ' + (i + 1) + '/' + S.urls.length + '</span><p>' + u.ctx + '</p></div>' +
        '<div class="panel browser"><div class="b-top"><i></i><i></i><i></i><div class="b-tab">' + CE.icon('globe') + ' INTERCEPTED</div></div><div class="b-bar"><span class="b-lock">' + CE.icon('lock') + '</span><div class="url" id="l3Url">' +
        u.segs.map(function (s, k) { return '<button class="seg" data-act="l3Seg" data-i="' + k + '">' + esc(s[0]) + '</button>'; }).join('') + '</div></div></div>' +
        '<p class="hint">Click the part of the URL that gives it away. If the link is clean, mark it safe.</p>' +
        '<div class="row center"><button class="btn primary" id="l3Safe" data-act="l3Safe">' + CE.icon('check') + ' LINK IS SAFE <kbd>S</kbd></button></div><div id="l3Fb"></div>';
      CE.keyHandler = function (e) { if (e.key === 's' || e.key === 'S') S.resolve('safe', null, $('#l3Safe')); };
      T.start(S.times[i], function () { S.resolve(null); });
    },
    resolve: function (kind, k, el) {
      var S = this; if (S.locked) return; S.locked = true; T.stop(); CE.keyHandler = null;
      var u = S.urls[S.i], ok = kind === 'safe' ? u.safe : kind === 'seg' ? (!u.safe && !!u.segs[k][1]) : false, res = null, anchor = el || $('#l3Url');
      if (ok) res = CE.good(100, T.left / T.total, anchor); else CE.bad(anchor);
      S.st[S.i] = ok ? 'ok' : 'bad'; $('#l3Safe').disabled = true;
      $$('#l3Url .seg').forEach(function (b, j) {
        b.disabled = true; var cul = u.segs[j][1];
        b.classList.add(u.safe ? 'good' : cul ? 'bad' : 'neutral'); if (kind === 'seg' && j === k && !ok) b.classList.add('wrong');
      });
      var title = kind === null ? 'TIME OUT' : ok ? (u.safe ? 'LINK CLEARED' : 'MALICIOUS LINK FOUND') : (u.safe ? 'FALSE ALARM' : kind === 'safe' ? 'YOU TRUSTED A TRAP' : 'WRONG PART');
      CE.feedback($('#l3Fb'), {
        kind: ok ? 'ok' : 'bad', title: title, sub: res ? 'Speed +' + res.bonus + ' · x' + res.m.toFixed(2).replace(/0$/, '') : u.safe ? 'That link was clean.' : 'That link was a weapon.', pts: res ? res.pts : 0,
        html: '<p class="domain">REAL DOMAIN: <code>' + esc(u.domain) + '</code></p><p class="why">' + u.why + '</p>',
        label: S.i + 1 >= S.urls.length ? 'FINISH SECTOR' : 'NEXT LINK',
        next: CE.after(function () { if (S.i + 1 >= S.urls.length) CE.finishLevel(); else S.open(S.i + 1); })
      });
      $$('#l3Dots i').forEach(function (d, j) { if (j === S.i) d.className = 'cur ' + S.st[j]; });
    }
  };
  CE.act('l3Seg', function (el) { L3.resolve('seg', +el.dataset.i, el); });
  CE.act('l3Safe', function (el) { L3.resolve('safe', null, el); });

  /* =====================================================================
     LEVEL 4 — SOCIAL ENGINEERING : live conversations under pressure
     ===================================================================== */
  var L4 = CE.L[4] = {
    start: function () {
      var S = this; S.s = 0; S.n = D.scen.length;
      CE.show('play l4', '<div class="l4"><div class="panel chat"><div class="chat-h" id="l4Head"></div><div class="chat-body" id="l4Body"></div><div class="choices" id="l4Choices"></div><div id="l4Fb"></div></div></div>', { hud: true, play: true });
      S.scenario();
    },
    scenario: function () {
      var S = this, sc = D.scen[S.s]; S.st = 0;
      $('#l4Head').innerHTML = '<span class="chan">' + CE.icon(sc.icon) + ' ' + sc.chan + '</span><b>' + sc.title + '</b><span class="prog">' + (S.s + 1) + '/' + S.n + '</span>';
      $('#l4Body').innerHTML = ''; $('#l4Body').parentNode.classList.remove('breach'); S.step();
    },
    step: function () {
      var S = this, sc = D.scen[S.s], st = sc.steps[S.st]; S.locked = true; CE.keyHandler = null;
      $('#l4Choices').innerHTML = ''; $('#l4Fb').innerHTML = '';
      var b = document.createElement('div'); b.className = 'bub them'; b.dataset.act = 'l4Skip'; b.dataset.quiet = '1'; b.innerHTML = '<small>' + esc(sc.who) + '</small><p></p>';
      $('#l4Body').appendChild(b);
      S.typing = CE.type(b.querySelector('p'), st.say, { speed: 12, chunk: 2, cb: function () { S.choices(); } });
    },
    choices: function () {
      var S = this, sc = D.scen[S.s], st = sc.steps[S.st]; if (!S.locked) return;
      S.cur = CE.shuffle(st.opts);
      $('#l4Choices').innerHTML = S.cur.map(function (o, i) { return '<button class="opt" data-act="l4Pick" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span class="t">' + o.t + '</span></button>'; }).join('');
      S.locked = false; S.picked = false;
      CE.keyHandler = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= S.cur.length) S.pick(n - 1); };
      T.start(Math.round(24 - S.s * 2), function () { S.pick(-1); });
    },
    pick: function (i) {
      var S = this; if (S.locked || S.picked) return; S.picked = true; S.locked = true; T.stop(); CE.keyHandler = null;
      var sc = D.scen[S.s], timeout = i < 0;
      var o = timeout ? { v: 'bad', t: null, fb: 'You froze. Under pressure, hesitation hands the initiative to the attacker. Decide your default response in advance: pause, verify, report.' } : S.cur[i];
      if (!timeout) { var y = document.createElement('div'); y.className = 'bub you'; y.innerHTML = '<small>YOU</small><p>' + o.t + '</p>'; $('#l4Body').appendChild(y); }
      var btns = $$('#l4Choices .opt');
      btns.forEach(function (b, j) { b.disabled = true; if (j === i) b.classList.add('picked', o.v); else if (S.cur[j].v === 'good') b.classList.add('reveal'); });
      var anchor = btns[i] || $('#l4Choices'), sres = scoreMC(o, anchor, 150, T.left / T.total);
      var last = S.st >= sc.steps.length - 1, end = o.v === 'bad' || last;
      if (o.v === 'bad') $('#l4Body').parentNode.classList.add('breach');
      var best = o.v !== 'good' ? '<p class="best">' + CE.icon('bolt') + ' BEST MOVE: ' + CE.bestOpt({ opts: S.cur }) + '</p>' : '';
      CE.feedback($('#l4Fb'), {
        kind: sres.kind, title: o.v === 'good' ? 'SMART MOVE' : o.v === 'meh' ? 'RISKY. PARTIAL CREDIT' : (timeout ? 'TIME OUT. BREACH!' : 'BREACH!'),
        sub: sres.r ? 'Pressure survived · x' + sres.r.m.toFixed(2).replace(/0$/, '') : 'The attacker got through.', pts: sres.r ? sres.r.pts : 0,
        html: '<p>' + o.fb + '</p>' + best + (end ? '<p class="tip">' + CE.icon('bolt') + ' TAKEAWAY: ' + sc.take + '</p>' : ''),
        label: end ? (S.s + 1 >= S.n ? 'FINISH SECTOR' : 'NEXT SCENARIO') : 'CONTINUE',
        next: CE.after(function () {
          if (end) { S.s++; if (S.s >= S.n) CE.finishLevel(); else S.scenario(); } else { S.st++; S.step(); }
        })
      });
    }
  };
  CE.act('l4Pick', function (el) { L4.pick(+el.dataset.i); });
  CE.act('l4Skip', function () { if (L4.typing && L4.locked) L4.typing.skip(); });

  /* =====================================================================
     LEVEL 5 — FINAL FIREWALL : live packet stream + boss round
     ===================================================================== */
  var KIND_IC = { EMAIL: 'mail', URL: 'link', PASS: 'key', MSG: 'chat', FILE: 'file', CALL: 'phone', QR: 'qr', MFA: 'shield' };
  var L5 = CE.L[5] = {
    GAP: 34, LIMIT: 82,
    start: function () {
      var S = this; S.phase = 1;
      var th = CE.shuffle(D.packets.filter(function (p) { return p.threat; })).slice(0, 8), sf = CE.shuffle(D.packets.filter(function (p) { return !p.threat; })).slice(0, 6);
      S.pool = CE.shuffle(th.concat(sf)); S.n = S.pool.length; S.sp = 0; S.ans = 0; S.act = []; S.wait = 1.6; S.miss = []; S.over = false;
      CE.show('play l5', '<div class="l5"><div class="panel stream"><div class="stream-h"><span>' + CE.icon('shield') + ' FIREWALL STREAM</span><span id="l5Cnt">0/' + S.n + '</span></div>' +
        '<div class="lane" id="l5Lane"><div class="ready" id="l5Ready">STREAM INCOMING</div><div class="core-line"><span>CORE</span></div></div>' +
        '<div class="ctrl"><button class="btn danger xl" data-act="l5Block" data-quiet="1">' + CE.icon('block') + ' BLOCK <kbd>←</kbd></button><button class="btn primary xl" data-act="l5Allow" data-quiet="1">ALLOW ' + CE.icon('check') + ' <kbd>→</kbd></button></div></div>' +
        '<aside class="panel feed"><h4>' + CE.icon('eye') + ' THREAT FEED</h4><div id="l5Feed"><p class="dim">Instant intel appears here after each decision.</p></div></aside></div>', { hud: true, play: true });
      CE.freezeable = true; CE.hud.bar(0, '0/' + S.n, false);
      CE.onFrame = function (dt) { S.frame(dt); };
      CE.keyHandler = function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); S.answer('block'); }
        else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); S.answer('allow'); }
      };
    },
    frame: function (dt) {
      var S = this; if (S.phase !== 1 || S.over) return;
      var fr = CE.frozen(), lane = $('#l5Lane'); if (!lane) return; lane.classList.toggle('frozen', fr);
      if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) { var rd = $('#l5Ready'); if (rd) rd.remove(); } return; }
      if (!fr) S.act.forEach(function (p) { p.y += p.v * dt; p.el.style.top = p.y + '%'; });
      if (S.sp < S.n) { var lp = S.act[S.act.length - 1]; if (!lp || lp.y >= S.GAP) S.spawn(); }
      var f = S.act[0]; if (f && f.y >= S.LIMIT) S.resolve(null);
    },
    spawn: function () {
      var S = this, i = S.sp, p = S.pool[i]; S.sp++;
      var dur = 13 - 6 * (i / Math.max(1, S.n - 1)), el = document.createElement('div');
      el.className = 'pkt k-' + p.k; el.innerHTML = '<span class="pk-k">' + CE.icon(KIND_IC[p.k] || 'file') + ' ' + p.k + '</span><b>' + esc(p.t) + '</b><small>' + esc(p.s) + '</small>';
      el.style.top = '0%'; $('#l5Lane').appendChild(el); S.act.push({ d: p, y: 0, v: S.LIMIT / dur, el: el }); S.refresh();
    },
    refresh: function () { this.act.forEach(function (p, i) { p.el.classList.toggle('front', i === 0); }); },
    answer: function (c) { var S = this; if (S.phase !== 1 || S.over || CE.paused || !S.act.length || S.wait > 0) return; S.resolve(c); },
    resolve: function (c) {
      var S = this, p = S.act[0]; if (!p || S.over) return; S.act.shift();
      var d = p.d, ok = c !== null && ((c === 'block') === !!d.threat), tf = 1 - p.y / S.LIMIT;
      if (ok) CE.good(100, tf, p.el); else { CE.bad(p.el); S.miss.push({ d: d, c: c }); }
      p.el.classList.add('out', c === 'block' ? 'o-block' : c === 'allow' ? 'o-allow' : 'o-breach', ok ? 'okk' : 'badd');
      setTimeout(function () { p.el.remove(); }, 450);
      S.ans++; S.feed(d, ok, c); CE.hud.bar(S.ans / S.n, S.ans + '/' + S.n, false); $('#l5Cnt').textContent = S.ans + '/' + S.n; S.refresh();
      var run = CE.run;
      if (CE.run.lives <= 0) { S.over = true; setTimeout(function () { if (CE.run === run && CE.playing) CE.screens.gameOver(); }, 700); return; }
      if (S.ans >= S.n) { S.over = true; setTimeout(function () { if (CE.run === run && CE.playing) S.recap(); }, 700); }
    },
    feed: function (d, ok, c) {
      var feed = $('#l5Feed'); if (feed.querySelector('.dim')) feed.innerHTML = '';
      var head = ok ? (c === 'block' ? 'BLOCKED' : 'ALLOWED') : c === null ? 'BREACH' : c === 'block' ? 'WRONG: THAT WAS CLEAN' : 'WRONG: THAT WAS A THREAT';
      var n = document.createElement('div'); n.className = 'fd ' + (ok ? 'ok' : 'bad');
      n.innerHTML = '<b>' + CE.icon(ok ? 'check' : 'cross') + ' ' + head + '</b><span>' + esc(d.t.length > 54 ? d.t.slice(0, 52) + '…' : d.t) + '</span><em>' + d.why + '</em>';
      feed.insertBefore(n, feed.firstChild); while (feed.children.length > 6) feed.removeChild(feed.lastChild);
    },
    recap: function () {
      var S = this, hit = S.n - S.miss.length;
      var list = S.miss.map(function (m) { return '<li class="flag">' + CE.icon('warn') + '<div><b>' + esc(m.d.t) + '</b><span>' + m.d.why + '</span></div></li>'; }).join('');
      CE.show('play l5r', '<div class="l5b"><div class="panel boss"><div class="q-tag">STREAM COMPLETE</div><h3 class="q">' + hit + ' of ' + S.n + ' packets handled correctly.</h3>' +
        (S.miss.length ? '<p class="q-sub">Review what slipped through:</p><ul class="clues">' + list + '</ul>' : '<p class="q-sub">Flawless. Nothing reached the core.</p>') +
        '<p class="warnline">' + CE.icon('warn') + ' WARNING: THE FIREWALL CORE IS ABOUT TO BE CHALLENGED DIRECTLY.</p>' +
        '<button class="btn primary xl fb-next" data-act="fbNext">CORE OVERRIDE <kbd>⏎</kbd></button></div></div>', { hud: true, play: true });
      CE.fbNext = function () { S.boss(); }; CE.hud.bar(1, 'BOSS', false);
    },
    boss: function () {
      var S = this; S.phase = 2; S.q = 0;
      CE.show('play l5b', '<div class="l5b"><div class="panel boss"><div class="boss-h">' + CE.icon('skull') + ' NEXUS-9 // CORE OVERRIDE</div><div id="l5Q"></div><div id="l5Fb"></div></div></div>', { hud: true, play: true });
      S.bossQ();
    },
    bossQ: function () {
      var S = this, q = D.boss[S.q], last = S.q + 1 >= D.boss.length;
      CE.mc($('#l5Q'), q, function (o, i, btn) {
        var sc = scoreMC(o, btn, 200, T.left / T.total);
        mcFeedback($('#l5Fb'), q, o, sc, function () { if (last) CE.finishLevel(); else { S.q++; S.bossQ(); } }, last ? 'BREAK FREE' : 'NEXT');
      });
      $('#l5Fb').innerHTML = '';
      T.start(15, function () {
        if (!CE.mcTimeout()) return; CE.bad($('#l5Q'));
        CE.feedback($('#l5Fb'), { kind: 'bad', title: 'TIME OUT', sub: 'The core took a hit.', html: '<p class="best">' + CE.icon('bolt') + ' BEST MOVE: ' + CE.bestOpt(q) + '</p>', next: CE.after(function () { if (last) CE.finishLevel(); else { S.q++; S.bossQ(); } }) });
      });
    }
  };
  CE.act('l5Block', function () { L5.answer('block'); });
  CE.act('l5Allow', function () { L5.answer('allow'); });
})();
