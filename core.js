/* =====================================================================
   core.js · shared by every page
   - saves answers and study sessions in this browser (localStorage)
   - mastery % per concept and chapter
   - the active-study timer (only counts while you're actually using it)
   - the question card used by the quiz and the diagrams
   ===================================================================== */
var MM = (function () {
  'use strict';

  var KEY = 'macroMastery.v1';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  state.answers = state.answers || {};
  state.sessions = state.sessions || [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: still works, just not saved */ } }

  var listeners = [];
  function onChange(fn) { listeners.push(fn); }
  function emit() { listeners.forEach(function (fn) { fn(); }); }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var byId = {};
  var EXTRAS = typeof EXTRA_QUESTIONS !== 'undefined' ? EXTRA_QUESTIONS : [];
  QUESTIONS.concat(EXTRAS).forEach(function (q) { byId[q.id] = q; });
  if (typeof DIAGRAM_LINKS !== 'undefined') Object.keys(DIAGRAM_LINKS).forEach(function (id) { if (byId[id]) byId[id].see = DIAGRAM_LINKS[id]; });
  var conceptById = {};
  CONCEPTS.forEach(function (c) { conceptById[c.id] = c; });

  /* ---------- active study time ----------
     A session ends after 20 minutes with no activity.
     Time only counts while the tab is visible and you did something
     (click, key, scroll, mouse move) in the last 2 minutes. */
  var IDLE_MS = 2 * 60 * 1000, NEW_SESSION_MS = 20 * 60 * 1000, TICK_MS = 5000;
  var lastActive = Date.now();

  function currentSession() {
    var s = state.sessions[state.sessions.length - 1];
    var now = Date.now();
    if (!s || now - s.end > NEW_SESSION_MS) {
      s = { start: now, end: now, active: 0, answered: 0 };
      state.sessions.push(s);
      if (state.sessions.length > 100) state.sessions.shift();
    }
    return s;
  }
  ['pointerdown', 'keydown', 'scroll', 'input', 'touchstart', 'mousemove'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true });
  });
  setInterval(function () {
    var now = Date.now();
    if (document.visibilityState === 'visible' && now - lastActive < IDLE_MS) {
      var s = currentSession();
      s.active += TICK_MS / 1000;
      s.end = now;
      save();
      renderTimer();
    }
  }, TICK_MS);

  function fmtMin(sec) {
    var m = Math.floor(sec / 60);
    if (m < 60) return m + ' min';
    return Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
  }
  function sessionNow() {
    var s = state.sessions[state.sessions.length - 1];
    return s && Date.now() - s.end <= NEW_SESSION_MS ? s : null;
  }
  function activeToday() {
    var d = new Date(); d.setHours(0, 0, 0, 0);
    return state.sessions.filter(function (s) { return s.end >= d.getTime(); })
      .reduce(function (a, s) { return a + s.active; }, 0);
  }
  function renderTimer() {
    var el = $('#timer');
    if (!el) return;
    var s = sessionNow();
    el.textContent = '⏱ ' + fmtMin(s ? s.active : 0) + ' active';
  }

  /* ---------- answers and mastery ---------- */
  function record(qid, correct) {
    var a = state.answers[qid] || { n: 0, right: 0 };
    a.n++;
    if (correct) a.right++;
    a.last = !!correct;
    a.t = Date.now();
    state.answers[qid] = a;
    currentSession().answered++;
    save();
    emit();
  }
  /* a question counts as mastered when your latest answer to it was right */
  function statsFor(questions) {
    var tried = 0, mastered = 0;
    questions.forEach(function (q) {
      var a = state.answers[q.id];
      if (a) { tried++; if (a.last) mastered++; }
    });
    return { total: questions.length, tried: tried, mastered: mastered,
      pct: questions.length ? Math.round(mastered / questions.length * 100) : 0 };
  }
  /* bank defaults to the main questions; pass EXTRA_QUESTIONS for Extra Practice */
  function conceptStats(cid, bank) { return statsFor((bank || QUESTIONS).filter(function (q) { return q.concept === cid; })); }
  function chapterStats(ch) {
    return statsFor(QUESTIONS.filter(function (q) { return conceptById[q.concept].ch === ch; }));
  }
  function overall() { return statsFor(QUESTIONS); }
  function weakestConcept() {
    var list = CONCEPTS.map(function (c) { return { c: c, s: conceptStats(c.id) }; })
      .filter(function (x) { return x.s.total; })
      .sort(function (a, b) { return a.s.pct - b.s.pct || a.s.tried - b.s.tried; });
    return list[0] && list[0].c;
  }
  function reset() { state.answers = {}; state.sessions = []; save(); clearRound('quiz'); clearRound('extra'); emit(); renderTimer(); }

  function pctClass(p) { return p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo'; }
  function bar(p) { return '<span class="bar ' + pctClass(p) + '"><span style="width:' + p + '%"></span></span>'; }

  /* ---------- Figure 33-4 from the practice exam (redrawn) ---------- */
  function figure19() {
    function line(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; }
    function dot(x, y, label, dx) {
      return '<circle cx="' + x + '" cy="' + y + '" r="3.5"/><text x="' + (x + dx) + '" y="' + (y + 4) + '">' + label + '</text>';
    }
    return '<figure class="fig"><svg viewBox="0 0 260 250" role="img" aria-label="Figure 33-4: a vertical line, two downward-sloping lines and two upward-sloping lines. Point A is where the higher downward line, the higher upward line and the vertical line meet. Point C is where the lower downward line, the lower upward line and the vertical line meet. D is left of the vertical line where the lower downward line meets the higher upward line. B is right of the vertical line where the higher downward line meets the lower upward line.">' +
      '<g class="axis">' + line(30, 10, 30, 230) + line(30, 230, 250, 230) + '</g>' +
      '<g class="fig-lines">' +
      line(130, 45, 130, 230) +                          /* LRAS */
      line(85, 85, 185, 185) + line(70, 130, 165, 225) +  /* AD1 (through A, B), AD2 (through D, C) */
      line(85, 175, 185, 75) + line(95, 225, 190, 130) +  /* SRAS1 (through D, A), SRAS2 (through C, B) */
      '</g><g class="fig-pts">' +
      dot(130, 130, 'A', 7) + dot(160, 160, 'B', 7) + dot(130, 190, 'C', -16) + dot(100, 160, 'D', -16) +
      '</g></svg><figcaption>Figure 33-4 (redrawn from the practice exam). Vertical line: LRAS. Down-sloping lines: AD. Up-sloping lines: SRAS.</figcaption></figure>';
  }

  /* ---------- question card ----------
     opts.onDone(correct) runs after an answer; opts.hideSee hides the diagram link */
  function renderQuestion(el, q, opts) {
    opts = opts || {};
    var c = conceptById[q.concept];
    /* see: a story id, a growth card, 'free', or 'ask=<shock>:<up|down>' for a what-if;
       see: false means no diagram fits this question (the explanation still shows) */
    var see = q.see === false ? null : (q.see || c.see);
    /* practice exam questions keep the exam's order; every other question
       is shuffled each time, so the right answer isn't always in the same spot */
    var order = q.o ? q.o.map(function (_, i) { return i; }) : [];
    if (q.o && !/^q\d+$/.test(q.id)) {
      for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
    }
    var html = '<div class="q-meta"><span class="tag">' + esc(c.name) + '</span><span class="src">' + esc(q.src) + '</span></div>' +
      (q.figure === 'fig19' ? figure19() : '') +
      '<p class="q-text">' + esc(q.q) + '</p>';
    if (q.type === 'num') {
      html += '<form class="num-form"><label class="sr-only" for="num-' + q.id + '">Your answer</label>' +
        '<input id="num-' + q.id + '" inputmode="decimal" autocomplete="off" placeholder="Your answer">' +
        '<span class="unit">' + esc(q.unit || '') + '</span><button class="btn primary" type="submit">Check</button></form>';
    } else {
      html += '<div class="opts">' + order.map(function (i, pos) {
        return '<button type="button" class="opt" data-i="' + i + '"><span class="letter">' + 'abcde'[pos] + '</span><span>' + esc(q.o[i]) + '</span></button>';
      }).join('') + '</div>';
    }
    html += '<div class="feedback" aria-live="polite"></div>';
    el.innerHTML = html;

    var answered = false;
    /* show the answered state: used right after answering, and when a quiz
       is resumed (opts.restore = { choice }) so nothing is recorded twice */
    function lock(choice) {
      var correct;
      if (q.type === 'num') {
        $('input', el).value = choice;
        $('input', el).disabled = true;
        $('button', el).disabled = true;
        correct = Math.abs(choice - q.a) < 0.051;
      } else {
        $$('.opt', el).forEach(function (x) {
          x.disabled = true;
          if (+x.getAttribute('data-i') === q.a) x.classList.add('right');
        });
        if (choice !== q.a) { var b = $('.opt[data-i="' + choice + '"]', el); if (b) b.classList.add('wrong'); }
        correct = choice === q.a;
      }
      var right = q.type === 'num' ? q.a + (q.unit ? ' ' + q.unit : '') : 'abcde'[order.indexOf(q.a)] + '. ' + q.o[q.a];
      $('.feedback', el).innerHTML = '<div class="explain ' + (correct ? 'ok' : 'no') + '"><strong>' + (correct ? 'Correct.' : 'Not quite.') + '</strong> ' +
        (correct ? '' : 'Answer: <b>' + esc(right) + '</b>. ') + esc(q.why) +
        (see && !opts.hideSee ? ' <a class="see-link" href="diagrams.html' + (opts.seeFrom ? '?from=' + opts.seeFrom : '') + '#' + see + '">See it on a diagram →</a>' : '') + '</div>';
      return correct;
    }
    function finish(choice) {
      if (answered) return;
      answered = true;
      var correct = lock(choice);
      record(q.id, correct);
      if (opts.onDone) opts.onDone(correct, choice);
    }
    if (opts.restore) { answered = true; lock(opts.restore.choice); return; }
    if (q.type === 'num') {
      $('form', el).addEventListener('submit', function (e) {
        e.preventDefault();
        var v = parseFloat($('input', el).value.replace(/[^0-9.\-]/g, ''));
        if (isNaN(v)) { $('input', el).focus(); return; }
        finish(v);
      });
    } else {
      $$('.opt', el).forEach(function (b) {
        b.addEventListener('click', function () { finish(+b.getAttribute('data-i')); });
      });
    }
  }

  /* ---------- the quiz round in progress (survives leaving the page) ---------- */
  /* kind: 'quiz' (Practice quiz) or 'extra' (Extra Practice); each keeps its own round */
  function roundKey(kind) { return kind === 'extra' ? 'macroMastery.round.extra' : 'macroMastery.round'; }
  function getRound(kind) {
    try {
      var r = JSON.parse(localStorage.getItem(roundKey(kind)));
      return r && r.ids && r.i < r.ids.length ? r : null;
    } catch (e) { return null; }
  }
  function setRound(r, kind) { try { localStorage.setItem(roundKey(kind), JSON.stringify(r)); } catch (e) { /* not saved */ } }
  function clearRound(kind) { try { localStorage.removeItem(roundKey(kind)); } catch (e) { /* nothing to clear */ } }

  /* ---------- shared header ---------- */
  function header(active) {
    var links = [['index.html', 'Home'], ['diagrams.html', 'Diagrams'], ['quiz.html', 'Practice quiz'], ['progress.html', 'My mastery'], ['extra.html', 'Extra Practice']];
    var el = $('#site-header');
    if (!el) return;
    el.innerHTML = '<div class="wrap head-row"><a class="brand" href="index.html">📈 Macro Mastery</a>' +
      '<nav class="nav">' + links.map(function (l) {
        return '<a href="' + l[0] + '"' + (l[0] === active ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
      }).join('') + '</nav>' +
      '<span class="timer" id="timer" title="Active study time this session. It pauses after 2 minutes without activity or when you switch tabs."></span></div>';
    renderTimer();
  }

  return {
    state: state, save: save, esc: esc, $: $, $$: $$, reduceMotion: reduceMotion,
    byId: byId, conceptById: conceptById, record: record, onChange: onChange,
    conceptStats: conceptStats, chapterStats: chapterStats, overall: overall, weakestConcept: weakestConcept,
    statsFor: statsFor, reset: reset, bar: bar, pctClass: pctClass,
    fmtMin: fmtMin, sessionNow: sessionNow, activeToday: activeToday,
    renderQuestion: renderQuestion, header: header, figure19: figure19,
    getRound: getRound, setRound: setRound, clearRound: clearRound
  };
})();
