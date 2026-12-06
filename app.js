/* CYBER ESCAPE — screens, mission flow, report. */
(function () {
  'use strict';
  var CE = window.CE, $ = CE.$, $$ = CE.$$, esc = CE.esc, LV = CE.LEVELS;
  var LOGO = '<svg class="logo" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00ff9c"/><stop offset="1" stop-color="#2f6bff"/></linearGradient></defs>' +
    '<path class="l-hex" d="M60 6l46 26v56L60 114 14 88V32z" fill="rgba(0,229,255,.05)" stroke="url(#lg)" stroke-width="3"/>' +
    '<path class="l-hex2" d="M60 22l32 18v40L60 98 28 80V40z" fill="none" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="4 6"/>' +
    '<rect x="46" y="54" width="28" height="22" rx="3" fill="none" stroke="#00ff9c" stroke-width="3"/><path d="M52 54v-8a8 8 0 0 1 16 0v8" fill="none" stroke="#00ff9c" stroke-width="3"/><circle cx="60" cy="65" r="3" fill="#00ff9c"/></svg>';

  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function countUp(el, to, ms) {
    var t0 = performance.now();
    var iv = setInterval(function () {
      if (!document.body.contains(el)) { clearInterval(iv); return; }
      var p = Math.min(1, (performance.now() - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p >= 1) clearInterval(iv);
    }, 30);
  }
  function stars(n, anim) {
    var h = ''; for (var i = 0; i < 3; i++) h += '<span class="star ' + (anim ? '' : (i < n ? 'on' : '')) + '" data-n="' + i + '">' + CE.icon('star') + '</span>'; return h;
  }
  function agentLine() { var xp = CE.totalXP(); return '<span>' + CE.icon('user') + ' ' + esc(CE.save.name || 'AGENT') + '</span><span>RANK <b>' + CE.rank(xp) + '</b></span><span>XP <b>' + xp + '</b></span><span>SECTORS <b>' + CE.doneCount() + '/5</b></span>'; }

  var S = CE.screens = {
    /* ---------------- BOOT ---------------- */
    boot: function () {
      CE.show('boot', '<div class="boot panel" data-act="bootSkip" data-quiet="1"><div class="boot-log" id="bootLog"></div><div class="boot-bar"><i id="bootFill"></i></div>' +
        '<div class="boot-ask" id="bootAsk" hidden><label for="callsign">ENTER YOUR CALLSIGN</label><div class="ask-row"><input id="callsign" maxlength="14" autocomplete="off" spellcheck="false" placeholder="AGENT-???" value="' + esc(CE.save.name) + '"><button class="btn primary" data-act="enter">ENTER THE GRID ' + CE.icon('play') + '</button></div></div></div>');
      var lines = [['[BIOS] CYBER-ESCAPE kernel v2.6 .......... OK', ''], ['[NET ] Linking to CampusNet .............. OK', ''], ['[SEC ] Threat database: 12,408 signatures', ''],
        ['[WARN] Rogue AI NEXUS-9 detected inside the grid', 'warn'], ['[WARN] All exits sealed. Five firewalls remain.', 'warn'], ['[SYS ] Agent interface online. Identify yourself.', 'ok']];
      var log = $('#bootLog'), i = 0, skip = false; S.bootSkip = function () { skip = true; };
      (function next() {
        if (!document.body.contains(log)) return;
        if (i >= lines.length || skip) { while (i < lines.length) { add(i++); } $('#bootFill').style.width = '100%'; $('#bootAsk').hidden = false; var inp = $('#callsign'); if (inp) { inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') CE.ACT.enter(); }); try { inp.focus(); } catch (e) { /* ignore */ } } return; }
        add(i++); $('#bootFill').style.width = (i / lines.length * 100) + '%'; setTimeout(next, 300);
      })();
      function add(k) { var d = document.createElement('div'); d.className = 'bl ' + lines[k][1]; d.textContent = lines[k][0]; log.appendChild(d); CE.audio.play('type'); }
    },
    /* ---------------- MENU ---------------- */
    menu: function () {
      var dc = CE.doneCount(), label = dc === 0 ? 'START MISSION' : dc >= 5 ? 'MISSION REPLAY' : 'CONTINUE MISSION';
      CE.show('menu', '<div class="menu"><div class="hero">' + LOGO + '<h1 class="glitch title" data-text="CYBER ESCAPE">CYBER ESCAPE</h1><p class="tagline">THINK FAST. DETECT THREATS. STAY SECURE.</p>' +
        '<p class="lore">Rogue AI <b>NEXUS-9</b> has seized CampusNet. You are trapped inside. Five firewalls stand between you and the exit.</p></div>' +
        '<nav class="menu-nav"><button class="btn primary xl" data-act="start">' + CE.icon('play') + ' ' + label + '</button><button class="btn" data-act="goMap">' + CE.icon('map') + ' MISSION SELECT</button>' +
        '<button class="btn" data-act="goReport">' + CE.icon('chart') + ' AGENT REPORT</button><div class="row"><button class="btn sm" data-act="how">' + CE.icon('book') + ' HOW TO PLAY</button><button class="btn sm" data-act="settings">' + CE.icon('gear') + ' SETTINGS</button></div></nav>' +
        '<div class="agent-strip">' + agentLine() + '</div></div>');
    },
    /* ---------------- MISSION MAP ---------------- */
    map: function () {
      var dc = CE.doneCount();
      var nodes = LV.map(function (l) {
        var open = CE.isUnlocked(l.id), rec = CE.save.levels[l.id], cls = !open ? 'locked' : rec && rec.done ? 'done' : 'open';
        return '<button class="node ' + cls + '" data-act="brief" data-id="' + l.id + '"' + (open ? '' : ' disabled') + ' style="--i:' + l.id + '"><span class="n-num">0' + l.id + '</span><span class="n-ic">' + CE.icon(open ? l.icon : 'lock') + '</span>' +
          '<b>' + l.name + '</b><small>' + l.mech + '</small><span class="n-stars">' + stars(rec && rec.done ? rec.stars : 0, false) + '</span>' +
          '<span class="n-best">' + (rec && rec.done ? 'BEST ' + rec.score + ' · ' + Math.round(rec.acc * 100) + '%' : open ? 'READY' : 'LOCKED') + '</span></button>';
      }).join('');
      CE.show('map', '<div class="map"><div class="scr-head"><button class="btn sm" data-act="goMenu">‹ MENU</button><div class="sh-t"><h2>MISSION SELECT</h2><p class="dim">NEXUS-9 // five firewalls // one exit</p></div><div class="agent-strip mini">' + agentLine() + '</div></div>' +
        '<div class="route"><i style="width:' + (dc / 5 * 100) + '%"></i><span>ESCAPE ROUTE ' + dc * 20 + '%</span></div><div class="nodes">' + nodes + '</div></div>');
    },
    /* ---------------- BRIEFING ---------------- */
    brief: function (id) {
      var l = LV[id - 1], rec = CE.save.levels[id];
      CE.show('brief', '<div class="brief"><div class="panel b-l"><div class="q-tag">' + l.sector + ' // ' + l.mech + '</div><h2 class="glitch" data-text="' + l.name + '">' + l.name + '</h2><pre class="b-log" id="briefLog" data-act="briefSkip" data-quiet="1"></pre>' +
        '<div class="chips2"><span>' + CE.icon('hex') + ' 3 CORES</span><span>' + CE.icon('freeze') + ' 1 FREEZE</span><span>' + CE.icon('target') + l.targets + '</span>' + (rec && rec.done ? '<span>BEST ' + rec.score + '</span>' : '') + '</div></div>' +
        '<div class="b-r"><div class="panel"><h4>' + CE.icon('book') + ' MISSION RULES</h4><ul class="rules">' + l.how.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>' +
        '<div class="panel"><h4>' + CE.icon('eye') + ' INTEL</h4><p class="intel">' + l.intel + '</p></div>' +
        '<div class="row split"><button class="btn" data-act="goMap">‹ BACK</button><button class="btn primary xl" data-act="begin" data-id="' + id + '">INITIATE ' + CE.icon('play') + '</button></div></div></div>');
      S.briefT = CE.type($('#briefLog'), l.log, { speed: 14 });
      CE.fbNext = function () { CE.beginLevel(id); };
    },
    /* ---------------- RESULT ---------------- */
    result: function (o) {
      var l = LV[o.id - 1], r = o.rec, last = o.id === 5;
      CE.show('result', '<div class="result"><div class="panel res ok"><div class="q-tag">' + l.sector + ' // ' + (o.first ? 'CLEARED' : 'REPLAYED') + '</div><h2 class="glitch" data-text="' + (last ? 'FIREWALL BREACHED' : 'SECTOR CLEARED') + '">' + (last ? 'FIREWALL BREACHED' : 'SECTOR CLEARED') + '</h2>' +
        '<div class="stars big">' + stars(r.stars, true) + '</div><div class="big-score"><span id="resScore">0</span><small>SCORE</small></div>' +
        '<div class="stat-grid"><div><b>' + Math.round(r.acc * 100) + '%</b><small>ACCURACY</small></div><div><b>' + r.lives + '/3</b><small>CORES LEFT</small></div><div><b>' + r.streak + '</b><small>BEST STREAK</small></div><div><b>' + CE.fmtLong(r.time) + '</b><small>TIME</small></div><div><b>+' + o.gain + '</b><small>XP GAINED</small></div></div>' +
        (o.newRank !== o.oldRank ? '<p class="rankup">' + CE.icon('bolt') + ' RANK UP: ' + o.oldRank + ' → ' + o.newRank + '</p>' : '') +
        (o.id < 5 && !o.first ? '' : '') +
        '<p class="tip">' + CE.icon('bolt') + ' ' + l.focus + '</p>' +
        '<div class="row center"><button class="btn" data-act="goMap">' + CE.icon('map') + ' MAP</button><button class="btn" data-act="begin" data-id="' + o.id + '">' + CE.icon('retry') + ' REPLAY</button>' +
        '<button class="btn primary xl fb-next" data-act="fbNext">' + (last ? 'ESCAPE' : 'NEXT MISSION') + ' ' + CE.icon('play') + '</button></div></div></div>');
      CE.audio.play('win'); countUp($('#resScore'), r.score, 1200);
      $$('.stars.big .star').forEach(function (s, i) { if (i < r.stars) setTimeout(function () { if (document.body.contains(s)) { s.classList.add('on'); CE.audio.play('star'); CE.burst(s.getBoundingClientRect().left + 20, s.getBoundingClientRect().top + 20, '#ffd84a', 20); } }, 500 + i * 380); });
      CE.fbNext = function () { if (last) S.escape(); else S.brief(o.id + 1); };
    },
    /* ---------------- GAME OVER ---------------- */
    gameOver: function () {
      var r = CE.run, l = LV[r.id - 1], acc = r.total ? Math.round(r.correct / r.total * 100) : 0;
      CE.show('over', '<div class="result"><div class="panel res bad"><div class="q-tag">' + l.sector + ' // MISSION FAILED</div><h2 class="glitch red" data-text="SYSTEM COMPROMISED">SYSTEM COMPROMISED</h2>' +
        '<p class="lead">NEXUS-9 breached your cores in <b>' + l.name + '</b>.</p><div class="stat-grid"><div><b>' + r.score + '</b><small>SCORE</small></div><div><b>' + acc + '%</b><small>ACCURACY</small></div><div><b>' + r.bestStreak + '</b><small>BEST STREAK</small></div></div>' +
        '<p class="tip">' + CE.icon('bolt') + ' ' + l.focus + '</p><div class="row center"><button class="btn" data-act="goMap">' + CE.icon('map') + ' MAP</button><button class="btn primary xl fb-next" data-act="begin" data-id="' + r.id + '">' + CE.icon('retry') + ' RETRY SECTOR <kbd>⏎</kbd></button></div></div></div>');
      CE.audio.play('lose'); CE.flash('bad'); CE.shake(); var id = r.id; CE.fbNext = function () { CE.beginLevel(id); };
    },
    /* ---------------- ESCAPE ---------------- */
    escape: function () {
      var name = CE.save.name || 'AGENT';
      CE.show('escape', '<div class="escape"><div class="panel"><div class="q-tag">SECTOR 05 // FINAL</div><h2 class="glitch" data-text="ESCAPE SUCCESSFUL">ESCAPE SUCCESSFUL</h2><pre class="b-log" id="escLog" data-act="escSkip" data-quiet="1"></pre>' +
        '<div class="row center"><button class="btn primary xl fb-next" id="escBtn" data-act="goReport" disabled>' + CE.icon('chart') + ' VIEW PERFORMANCE REPORT</button></div></div></div>');
      CE.audio.play('win');
      var t = CE.type($('#escLog'), '> FIREWALL 5/5 BREACHED\n> NEXUS-9 CONNECTION SEVERED\n> CAMPUSNET RESTORED\n> AGENT ' + name + ' HAS ESCAPED THE GRID.\n> THANK YOU FOR STAYING SECURE.', { speed: 22, cb: function () { var b = $('#escBtn'); if (b) b.disabled = false; CE.fbNext = function () { S.report(); }; } });
      S.escT = t; if (CE.fxOn()) for (var i = 0; i < 6; i++) setTimeout(function () { CE.burst(Math.random() * window.innerWidth, window.innerHeight * 0.4, ['#00ff9c', '#00e5ff', '#2f6bff'][(Math.random() * 3) | 0], 30); }, i * 250);
    },
    /* ---------------- REPORT ---------------- */
    report: function () {
      var d = CE.doneCount();
      if (!d) { CE.show('report', '<div class="report"><div class="scr-head"><button class="btn sm" data-act="goMenu">‹ MENU</button><div class="sh-t"><h2>AGENT REPORT</h2></div></div><div class="panel empty"><h3>NO MISSION DATA</h3><p class="dim">Complete at least one sector to generate your performance report.</p><button class="btn primary" data-act="start">START MISSION</button></div></div>'); return; }
      var st = S.stats(), xp = CE.totalXP(), rank = CE.rank(xp), nr = CE.nextRank(xp);
      var rows = LV.map(function (l) {
        var r = CE.save.levels[l.id]; if (!r || !r.done) return '<div class="skill na"><div class="sk-h"><span>' + CE.icon(l.icon) + ' ' + l.skill + '</span><b>NOT CLEARED</b></div><div class="sk-bar"><i style="width:0"></i></div></div>';
        var p = Math.round(r.acc * 100), tag = p >= 90 ? 'MASTERED' : p >= 75 ? 'SOLID' : 'NEEDS PRACTICE', c = p >= 90 ? 'g' : p >= 75 ? 'c' : 'w';
        return '<div class="skill ' + c + '"><div class="sk-h"><span>' + CE.icon(l.icon) + ' ' + l.skill + '</span><b>' + p + '% · ' + tag + '</b></div><div class="sk-bar"><i style="width:' + p + '%"></i></div></div>';
      }).join('');
      var weak = st.weakest ? '<div class="panel focus"><h4>' + CE.icon('bolt') + ' YOUR FOCUS AREA</h4><p><b>' + LV[st.weakest - 1].skill + '</b>: ' + LV[st.weakest - 1].focus + '</p></div>' : '';
      CE.show('report', '<div class="report"><div class="scr-head"><button class="btn sm" data-act="goMenu">‹ MENU</button><div class="sh-t"><h2>AGENT PERFORMANCE REPORT</h2><p class="dim">' + (d >= 5 ? 'MISSION COMPLETE · ESCAPED' : d + ' of 5 sectors cleared') + '</p></div></div>' +
        '<div class="rep-top"><div class="panel grade"><small>OVERALL GRADE</small><div class="g-letter g-' + st.grade + '">' + st.grade + '</div><span>' + Math.round(st.acc * 100) + '% accuracy</span></div>' +
        '<div class="panel agent"><div class="q-tag">AGENT</div><h3>' + esc(CE.save.name || 'AGENT') + '</h3><div class="rk">RANK <b>' + rank + '</b></div>' + (nr ? '<div class="xpbar"><i style="width:' + Math.min(100, xp / nr[0] * 100) + '%"></i></div><small class="dim">' + xp + ' / ' + nr[0] + ' XP to ' + nr[1] + '</small>' : '<small class="dim">' + xp + ' XP · MAX RANK</small>') + '</div>' +
        '<div class="panel kpis"><div><b>' + st.score + '</b><small>TOTAL SCORE</small></div><div><b>' + xp + '</b><small>TOTAL XP</small></div><div><b>' + st.streak + '</b><small>BEST STREAK</small></div><div><b>' + CE.fmtLong(st.time) + '</b><small>TIME PLAYED</small></div><div><b>' + st.lost + '</b><small>CORES LOST</small></div><div><b>' + st.stars + '/' + d * 3 + '</b><small>STARS</small></div></div></div>' +
        '<div class="panel skills"><h4>' + CE.icon('chart') + ' SKILL MATRIX</h4>' + rows + '</div>' + weak +
        '<div class="panel playbook"><h4>' + CE.icon('shield') + ' THE AGENT\'S PLAYBOOK</h4><ol>' + CE.D.playbook.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ol></div>' +
        '<div class="row center no-print"><button class="btn" data-act="copyReport">' + CE.icon('copy') + ' COPY SUMMARY</button><button class="btn" data-act="printReport">' + CE.icon('print') + ' PRINT / SAVE PDF</button><button class="btn primary" data-act="goMap">' + CE.icon('retry') + ' REPLAY SECTORS</button></div></div>');
    },
    stats: function () {
      var s = { score: 0, correct: 0, total: 0, time: 0, streak: 0, lost: 0, stars: 0, weakest: 0 }, low = 2;
      for (var k in CE.save.levels) {
        var r = CE.save.levels[k]; if (!r.done) continue;
        s.score += r.score; s.correct += r.correct; s.total += r.total; s.time += r.time || 0; s.streak = Math.max(s.streak, r.streak || 0); s.lost += 3 - r.lives; s.stars += r.stars;
        if (r.acc < low) { low = r.acc; s.weakest = +k; }
      }
      s.acc = s.total ? s.correct / s.total : 0; s.grade = s.acc >= 0.92 ? 'S' : s.acc >= 0.85 ? 'A' : s.acc >= 0.72 ? 'B' : s.acc >= 0.58 ? 'C' : 'D';
      if (s.weakest && low >= 0.95) s.weakest = 0; return s;
    },
    summary: function () {
      var st = S.stats(), xp = CE.totalXP();
      return 'CYBER ESCAPE // Agent ' + (CE.save.name || 'AGENT') + ' | Rank ' + CE.rank(xp) + ' | Grade ' + st.grade + ' | Score ' + st.score + ' | XP ' + xp + ' | Accuracy ' + Math.round(st.acc * 100) + '% | Sectors ' + CE.doneCount() + '/5 | Think fast. Detect threats. Stay secure.';
    },
    how: function () {
      CE.modal('<h2 class="m-title">' + CE.icon('book') + ' HOW TO PLAY</h2><ul class="howto"><li><b>GOAL</b> Clear five sectors, defeat NEXUS-9 and escape the grid.</li><li><b>CORES</b> You have 3 cores per sector. Every mistake or timeout costs one. At zero, the sector fails.</li><li><b>SCORE</b> Points for correct calls plus a speed bonus, multiplied by your streak (up to x2).</li><li><b>FREEZE</b> Press <kbd>F</kbd> or the snowflake once per sector to freeze time for 5 seconds.</li><li><b>XP &amp; RANK</b> Earn stars (accuracy) and XP to climb from RECRUIT to GHOST.</li><li><b>KEYS</b> <kbd>Esc</kbd> pause · <kbd>1</kbd>-<kbd>4</kbd> pick answers · <kbd>P</kbd>/<kbd>S</kbd> phish or safe · <kbd>←</kbd>/<kbd>→</kbd> block or allow · <kbd>⏎</kbd> continue.</li><li><b>SAVES</b> Progress is stored in your browser (LocalStorage). Nothing leaves your device.</li></ul><div class="m-btns"><button class="btn primary" data-act="closeModal">GOT IT</button></div>');
    },
    settings: function () {
      CE.modal('<h2 class="m-title">' + CE.icon('gear') + ' SETTINGS</h2><div class="set"><div class="set-row"><span>SOUND</span><button class="btn sm" data-act="togSound">' + (CE.save.sound ? 'ON' : 'OFF') + '</button></div><div class="set-row"><span>VISUAL FX (rain, glitch, shake)</span><button class="btn sm" data-act="togFx">' + (CE.save.fx ? 'ON' : 'OFF') + '</button></div>' +
        '<div class="set-row"><span>CALLSIGN</span><input id="setName" maxlength="14" value="' + esc(CE.save.name) + '"></div><div class="set-row"><span>PROGRESS</span><button class="btn sm danger" id="resetBtn" data-act="reset">RESET</button></div></div><div class="m-btns"><button class="btn primary" data-act="saveSettings">SAVE &amp; CLOSE</button></div>');
    }
  };

  /* ---------------- flow ---------------- */
  CE.beginLevel = function (id) {
    CE.run = CE.newRun(id); CE.save.plays++; CE.persist(); CE.hud.set(LV[id - 1]); CE.audio.play('start'); CE.L[id].start();
  };
  CE.finishLevel = function () {
    var r = CE.run, id = r.id; CE.timer.stop();
    var acc = r.total ? r.correct / r.total : 0, stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1, xp = Math.round(r.score / 10) + stars * 40;
    var prev = CE.save.levels[id], first = !(prev && prev.done), oldXP = CE.totalXP();
    var rec = { done: true, score: r.score, stars: stars, acc: acc, correct: r.correct, total: r.total, lives: r.lives, streak: r.bestStreak, time: r.active, xp: xp };
    if (!prev || rec.score >= prev.score) CE.save.levels[id] = rec; else CE.save.levels[id] = Object.assign({}, prev, { done: true });
    CE.persist(); var newXP = CE.totalXP();
    S.result({ id: id, rec: rec, gain: newXP - oldXP, first: first, oldRank: CE.rank(oldXP), newRank: CE.rank(newXP) });
  };

  /* ---------------- actions ---------------- */
  CE.act('bootSkip', function () { if (S.bootSkip) S.bootSkip(); });
  CE.act('enter', function () {
    var v = ($('#callsign') ? $('#callsign').value : '').trim().toUpperCase().slice(0, 14);
    CE.save.name = v || (CE.save.name || 'AGENT-' + (100 + Math.floor(Math.random() * 900))); CE.persist(); CE.audio.play('start'); S.menu();
  });
  CE.act('start', function () { var n = CE.nextLevel(); if (n) S.brief(n); else S.map(); });
  CE.act('goMenu', function () { CE.run = null; S.menu(); });
  CE.act('goMap', function () { CE.run = null; S.map(); });
  CE.act('goReport', function () { S.report(); });
  CE.act('brief', function (el) { S.brief(+el.dataset.id); });
  CE.act('briefSkip', function () { if (S.briefT) S.briefT.skip(); });
  CE.act('escSkip', function () { if (S.escT) S.escT.skip(); });
  CE.act('begin', function (el) { CE.beginLevel(+el.dataset.id); });
  CE.act('restart', function () { var id = CE.run.id; CE.closeModal(); CE.beginLevel(id); });
  CE.act('quitMap', function () { CE.run = null; S.map(); });
  CE.act('how', function () { S.how(); });
  CE.act('settings', function () { S.settings(); });
  CE.act('closeModal', function () { CE.closeModal(); });
  CE.act('togSound', function (el) { CE.save.sound = !CE.save.sound; CE.persist(); el.textContent = CE.save.sound ? 'ON' : 'OFF'; });
  CE.act('togFx', function (el) { CE.save.fx = !CE.save.fx; CE.persist(); el.textContent = CE.save.fx ? 'ON' : 'OFF'; });
  CE.act('saveSettings', function () { var n = $('#setName'); if (n && n.value.trim()) CE.save.name = n.value.trim().toUpperCase().slice(0, 14); CE.persist(); CE.closeModal(); if (CE.$('.menu')) S.menu(); });
  CE.act('reset', function (el) {
    if (el.dataset.armed) { CE.resetSave(); CE.closeModal(); toast('PROGRESS RESET'); S.menu(); return; }
    el.dataset.armed = '1'; el.textContent = 'CONFIRM?'; setTimeout(function () { if (el.isConnected) { delete el.dataset.armed; el.textContent = 'RESET'; } }, 3000);
  });
  CE.act('copyReport', function () {
    var txt = S.summary(), done = function () { toast('SUMMARY COPIED'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallback(); }); else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('COPY NOT AVAILABLE'); } ta.remove(); }
  });
  CE.act('printReport', function () { window.print(); });
  $('#modal').addEventListener('click', function (e) { if (e.target === this) { if (CE.paused) CE.resume(); else CE.closeModal(); } });

  /* ---------------- go ---------------- */
  S.boot();
})();
