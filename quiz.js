/* quiz.js · Practice quiz: short rounds that feed the mastery % */
(function () {
  'use strict';
  var $ = MM.$, $$ = MM.$$, esc = MM.esc;
  MM.header('quiz.html');

  var round = null;

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- picking questions ---------- */
  function pickWeakest(n) {
    var rank = shuffle(QUESTIONS).map(function (q) {
      var a = MM.state.answers[q.id];
      var status = !a ? 1 : a.last ? 3 : 0;        /* wrong last time first, then never tried, then mastered */
      return { q: q, key: status * 1000 + MM.conceptStats(q.concept).pct };
    }).sort(function (x, y) { return x.key - y.key; });
    return rank.slice(0, n).map(function (x) { return x.q; });
  }
  function pickExam() {
    return QUESTIONS.filter(function (q) { return /^q\d+$/.test(q.id); })
      .sort(function (a, b) { return +a.id.slice(1) - +b.id.slice(1); });
  }

  function start(questions, label) {
    var before = {};
    CONCEPTS.forEach(function (c) { before[c.id] = MM.conceptStats(c.id).pct; });
    round = { qs: questions, i: 0, right: 0, streak: 0, best: 0, label: label, before: before };
    $('#setup').hidden = true;
    $('#results').hidden = true;
    $('#round').hidden = false;
    showQuestion();
    window.scrollTo(0, 0);
  }

  function showQuestion() {
    var q = round.qs[round.i];
    $('#roundCount').textContent = round.label + ' · Question ' + (round.i + 1) + ' of ' + round.qs.length;
    $('#roundBar').innerHTML = '<span class="bar mid"><span style="width:' + Math.round(round.i / round.qs.length * 100) + '%;background:var(--accent)"></span></span>';
    $('#streak').textContent = round.streak >= 2 ? '🔥 ' + round.streak + ' in a row' : '';
    $('#nextQ').hidden = true;
    MM.renderQuestion($('#qCard'), q, {
      onDone: function (correct) {
        if (correct) { round.right++; round.streak++; round.best = Math.max(round.best, round.streak); }
        else round.streak = 0;
        $('#streak').textContent = round.streak >= 2 ? '🔥 ' + round.streak + ' in a row' : '';
        var next = $('#nextQ');
        next.textContent = round.i === round.qs.length - 1 ? 'See my results ▶' : 'Next question ▶';
        next.hidden = false;
        next.focus({ preventScroll: true });
      }
    });
  }

  $('#nextQ').addEventListener('click', function () {
    round.i++;
    if (round.i >= round.qs.length) showResults(); else showQuestion();
  });
  $('#endRound').addEventListener('click', function () {
    if (round && round.i > 0) { round.qs = round.qs.slice(0, round.i + ($('#nextQ').hidden ? 0 : 1)); showResults(); }
    else backToSetup();
  });

  function showResults() {
    var asked = round.qs.length;
    var touched = [];
    round.qs.forEach(function (q) { if (touched.indexOf(q.concept) === -1) touched.push(q.concept); });
    var pct = asked ? Math.round(round.right / asked * 100) : 0;
    var weak = MM.weakestConcept();
    $('#round').hidden = true;
    var r = $('#results');
    r.hidden = false;
    r.innerHTML = '<div class="card round-card">' +
      '<h2 style="margin-top:0">' + round.right + ' of ' + asked + ' right (' + pct + '%)</h2>' +
      (round.best >= 3 ? '<p>Best streak this round: 🔥 ' + round.best + '</p>' : '') +
      '<h3 class="section-title">Your mastery now</h3><ul class="result-list">' +
      touched.map(function (cid) {
        var c = MM.conceptById[cid], now = MM.conceptStats(cid).pct, was = round.before[cid];
        var d = now - was;
        return '<li><span>' + esc(c.name) + '</span><span class="pct ' + MM.pctClass(now) + '">' + now + '%' +
          (d > 0 ? ' <span class="delta-up">+' + d + '</span>' : '') + '</span>' + MM.bar(now) + '</li>';
      }).join('') + '</ul>' +
      '<div class="btn-row">' +
      '<button type="button" class="btn primary" id="againWeak">Next round: weakest first ▶</button>' +
      (weak && weak.see ? '<a class="btn" href="diagrams.html#' + weak.see + '">See ' + esc(weak.name) + ' on a diagram</a>' : '') +
      '<button type="button" class="btn ghost" id="toSetup">Pick something else</button>' +
      '</div></div>';
    $('#againWeak').onclick = function () { start(pickWeakest(10), 'Weakest first'); };
    $('#toSetup').onclick = backToSetup;
  }

  function backToSetup() {
    $('#round').hidden = true;
    $('#results').hidden = true;
    $('#setup').hidden = false;
    renderConcepts();
  }

  function renderConcepts() {
    var html = '';
    CHAPTERS.forEach(function (ch) {
      CONCEPTS.filter(function (c) { return c.ch === ch.id; }).forEach(function (c) {
        var s = MM.conceptStats(c.id);
        html += '<button type="button" class="concept-btn" data-c="' + c.id + '"><span>' + esc(c.name) +
          '<br><span class="muted small">' + ch.name.split(' · ')[0] + ' · ' + s.total + ' questions</span></span>' +
          '<span class="pct ' + MM.pctClass(s.pct) + '">' + s.pct + '%</span>' + MM.bar(s.pct) + '</button>';
      });
    });
    $('#conceptPick').innerHTML = html;
  }

  $$('.mode-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-mode');
      if (m === 'weak') start(pickWeakest(10), 'Weakest first');
      if (m === 'mix') start(shuffle(QUESTIONS).slice(0, 10), 'Mix');
      if (m === 'exam') start(pickExam(), 'Practice exam');
    });
  });
  $('#conceptPick').addEventListener('click', function (e) {
    var b = e.target.closest('.concept-btn');
    if (!b) return;
    var cid = b.getAttribute('data-c');
    start(shuffle(QUESTIONS.filter(function (q) { return q.concept === cid; })), MM.conceptById[cid].name);
  });

  renderConcepts();
  var param = new URLSearchParams(location.search).get('c');
  if (param && MM.conceptById[param]) {
    start(shuffle(QUESTIONS.filter(function (q) { return q.concept === param; })), MM.conceptById[param].name);
  }
})();
