/* quiz.js · runs both quiz pages:
   - Practice quiz  (quiz.html,  <body data-bank="main">):  practice exam questions
   - Extra Practice (extra.html, <body data-bank="extra">): extra-data.js questions
   The round in progress is saved after every answer, so you can open a
   diagram or "Save & exit" and come back to the same question. */
(function () {
  'use strict';
  var $ = MM.$, $$ = MM.$$, esc = MM.esc;

  var EXTRA = document.body.getAttribute('data-bank') === 'extra';
  var KIND = EXTRA ? 'extra' : 'quiz';
  var PAGE = EXTRA ? 'extra.html' : 'quiz.html';
  var BANK = EXTRA ? EXTRA_QUESTIONS : QUESTIONS;
  var SCORE_NAME = EXTRA ? 'Your extra practice score now' : 'Your mastery now';
  MM.header(PAGE);

  /* round = { ids, i, right, streak, best, label, before, choice }
     choice = your answer to the current question (null until answered) */
  var round = null;

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function ids(qs) { return qs.map(function (q) { return q.id; }); }
  function stats(cid) { return MM.conceptStats(cid, BANK); }
  function save() { MM.setRound(round, KIND); }

  /* ---------- picking questions ---------- */
  function pickWeakest(n) {
    var rank = shuffle(BANK).map(function (q) {
      var a = MM.state.answers[q.id];
      var status = !a ? 1 : a.last ? 3 : 0;        /* wrong last time first, then never tried, then mastered */
      return { q: q, key: status * 1000 + stats(q.concept).pct };
    }).sort(function (x, y) { return x.key - y.key; });
    return rank.slice(0, n).map(function (x) { return x.q; });
  }
  function pickExam() {
    return QUESTIONS.filter(function (q) { return /^q\d+$/.test(q.id); })
      .sort(function (a, b) { return +a.id.slice(1) - +b.id.slice(1); });
  }
  function pickConcept(cid) { return shuffle(BANK.filter(function (q) { return q.concept === cid; })); }
  function pickChapter(ch) { return shuffle(BANK.filter(function (q) { return MM.conceptById[q.concept].ch === ch; })).slice(0, 10); }

  function start(questions, label) {
    var before = {};
    CONCEPTS.forEach(function (c) { before[c.id] = stats(c.id).pct; });
    round = { ids: ids(questions), i: 0, right: 0, streak: 0, best: 0, label: label, before: before, choice: null };
    save();
    showRound();
  }
  function showRound() {
    $('#setup').hidden = true;
    $('#results').hidden = true;
    $('#round').hidden = false;
    showQuestion();
    window.scrollTo(0, 0);
  }

  function streakText() { return round.streak >= 2 ? '🔥 ' + round.streak + ' in a row' : ''; }
  function showNext() {
    var next = $('#nextQ');
    next.textContent = round.i === round.ids.length - 1 ? 'See my results ▶' : 'Next question ▶';
    next.hidden = false;
  }

  function showQuestion() {
    var q = MM.byId[round.ids[round.i]];
    $('#roundCount').textContent = round.label + ' · Question ' + (round.i + 1) + ' of ' + round.ids.length;
    $('#roundBar').innerHTML = '<span class="bar mid"><span style="width:' + Math.round(round.i / round.ids.length * 100) + '%;background:var(--accent)"></span></span>';
    $('#streak').textContent = streakText();
    $('#nextQ').hidden = true;
    var opts = {
      seeFrom: KIND,
      onDone: function (correct, choice) {
        if (correct) { round.right++; round.streak++; round.best = Math.max(round.best, round.streak); }
        else round.streak = 0;
        round.choice = choice;
        save();
        $('#streak').textContent = streakText();
        showNext();
        $('#nextQ').focus({ preventScroll: true });
      }
    };
    if (round.choice !== null && round.choice !== undefined) opts.restore = { choice: round.choice };
    MM.renderQuestion($('#qCard'), q, opts);
    if (opts.restore) showNext();
  }

  $('#nextQ').addEventListener('click', function () {
    round.i++;
    round.choice = null;
    if (round.i >= round.ids.length) { showResults(); return; }
    save();
    showQuestion();
    window.scrollTo(0, 0);
  });

  /* Save & exit: the round is already saved, so just go back to the menu,
     where a Resume card brings you back to this exact question */
  $('#exitRound').addEventListener('click', function () {
    save();
    round = null;
    backToSetup();
    var box = $('#resumeBox .resume');
    if (box) box.insertAdjacentHTML('beforeend', '<p class="saved-note">✓ Saved. Pick up where you left off any time, even after closing the site.</p>');
    window.scrollTo(0, 0);
  });

  /* End round: stop now and see results for the questions answered so far */
  $('#endRound').addEventListener('click', function () {
    var answeredCurrent = round.choice !== null && round.choice !== undefined;
    var asked = round.i + (answeredCurrent ? 1 : 0);
    if (asked > 0) { round.ids = round.ids.slice(0, asked); showResults(); }
    else { MM.clearRound(KIND); round = null; backToSetup(); }
  });

  function showResults() {
    MM.clearRound(KIND);
    var asked = round.ids.length;
    var touched = [];
    round.ids.forEach(function (id) { var c = MM.byId[id].concept; if (touched.indexOf(c) === -1) touched.push(c); });
    var pct = asked ? Math.round(round.right / asked * 100) : 0;
    $('#round').hidden = true;
    var r = $('#results');
    r.hidden = false;
    r.innerHTML = '<div class="card round-card">' +
      '<h2 style="margin-top:0">' + round.right + ' of ' + asked + ' right (' + pct + '%)</h2>' +
      (round.best >= 3 ? '<p>Best streak this round: 🔥 ' + round.best + '</p>' : '') +
      '<h3 class="section-title">' + SCORE_NAME + '</h3><ul class="result-list">' +
      touched.map(function (cid) {
        var c = MM.conceptById[cid], now = stats(cid).pct, was = round.before[cid];
        var d = now - was;
        return '<li><span>' + esc(c.name) + '</span><span class="pct ' + MM.pctClass(now) + '">' + now + '%' +
          (d > 0 ? ' <span class="delta-up">+' + d + '</span>' : '') + '</span>' + MM.bar(now) + '</li>';
      }).join('') + '</ul>' +
      '<div class="btn-row">' +
      '<button type="button" class="btn primary" id="againWeak">Next round: weakest first ▶</button>' +
      '<button type="button" class="btn ghost" id="toSetup">Pick something else</button>' +
      '</div></div>';
    $('#againWeak').onclick = function () { start(pickWeakest(10), 'Weakest first'); };
    $('#toSetup').onclick = backToSetup;
    window.scrollTo(0, 0);
  }

  function backToSetup() {
    $('#round').hidden = true;
    $('#results').hidden = true;
    $('#setup').hidden = false;
    renderSetup();
  }

  function renderSetup() {
    var saved = MM.getRound(KIND);
    $('#resumeBox').innerHTML = saved
      ? '<div class="card resume"><div><strong>You have a quiz in progress</strong><br><span class="muted small">' + esc(saved.label) + ' · question ' + (saved.i + 1) + ' of ' + saved.ids.length + ' · ' + saved.right + ' right so far</span></div>' +
        '<div class="btn-row" style="margin:0"><button type="button" class="btn primary" id="resumeBtn">Resume ▶</button>' +
        '<button type="button" class="btn ghost" id="discardBtn">Discard</button></div></div>'
      : '';
    if (saved) {
      $('#resumeBtn').onclick = function () { round = saved; showRound(); };
      $('#discardBtn').onclick = function () { MM.clearRound(KIND); renderSetup(); };
    }

    var html = '';
    CHAPTERS.forEach(function (ch) {
      CONCEPTS.filter(function (c) { return c.ch === ch.id; }).forEach(function (c) {
        var s = stats(c.id);
        if (!s.total) return;
        html += '<button type="button" class="concept-btn" data-c="' + c.id + '"><span>' + esc(c.name) +
          '<br><span class="muted small">' + ch.name.split(' · ')[0] + ' · ' + s.total + ' questions</span></span>' +
          '<span class="pct ' + MM.pctClass(s.pct) + '">' + s.pct + '%</span>' + MM.bar(s.pct) + '</button>';
      });
    });
    $('#conceptPick').innerHTML = html;
  }

  /* starting a new round replaces the saved one, so ask first */
  function okToReplace() {
    var saved = MM.getRound(KIND);
    return !saved || confirm('Start a new round? Your saved quiz (' + saved.label + ', question ' + (saved.i + 1) + ' of ' + saved.ids.length + ') will be replaced.');
  }

  $$('.mode-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!okToReplace()) return;
      var m = b.getAttribute('data-mode');
      if (m === 'weak') start(pickWeakest(10), 'Weakest first');
      if (m === 'mix') start(shuffle(BANK).slice(0, 10), 'Mix');
      if (m === 'exam') start(pickExam(), 'Practice exam');
      if (m === 'ch11' || m === 'ch13' || m === 'ch14') start(pickChapter(m), 'Chapter ' + m.slice(2));
    });
  });
  $('#conceptPick').addEventListener('click', function (e) {
    var b = e.target.closest('.concept-btn');
    if (!b || !okToReplace()) return;
    var cid = b.getAttribute('data-c');
    start(pickConcept(cid), MM.conceptById[cid].name);
  });

  /* ---------- on load ----------
     ?resume=1  → straight back into the saved round (from a diagram)
     ?c=concept → a new round on one concept
     otherwise  → the menu, with a Resume card if a round is saved */
  var params = new URLSearchParams(location.search);
  var c = params.get('c');
  var saved = MM.getRound(KIND);
  renderSetup();
  if (c && MM.conceptById[c]) start(pickConcept(c), MM.conceptById[c].name);
  else if (saved && params.get('resume')) { round = saved; showRound(); }
})();
