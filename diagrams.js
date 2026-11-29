/* diagrams.js · AD-AS scenarios, free play, and the growth visuals */
(function () {
  'use strict';
  var $ = MM.$, $$ = MM.$$, esc = MM.esc;
  MM.header('diagrams.html');

  /* =================== the AD-AS graph =================== */
  /* Model units: real GDP Y and price level P both run 0-10.
     AD:   P = 5 - 0.8 (Y - 5 - s)     s = AD shift (right +)
     SRAS: P = 5 + 0.8 (Y - 5 - t)     t = SRAS shift (right +)
     LRAS: Y = 5 + l                   l = LRAS shift (right +)
     Equilibrium: Y = 5 + (s + t) / 2,  P = 5 + 0.4 (s - t)         */
  var W = 520, H = 400, X0 = 60, X1 = 500, Y0 = 360, Y1 = 20;
  function px(Y) { return X0 + Y / 10 * (X1 - X0); }
  function py(P) { return Y0 - P / 10 * (Y0 - Y1); }
  function eq(st) { return { Y: 5 + (st.s + st.t) / 2, P: 5 + 0.4 * (st.s - st.t) }; }
  function adP(Y, s) { return 5 - 0.8 * (Y - 5 - s); }
  function srasP(Y, t) { return 5 + 0.8 * (Y - 5 - t); }
  function seg(f, k) { return 'M' + px(0.3) + ' ' + py(f(0.3, k)) + ' L' + px(9.7) + ' ' + py(f(9.7, k)); }

  function makeGraph(el, idp) {
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="AD-AS graph"><defs><clipPath id="clip' + idp + '"><rect x="' + X0 + '" y="' + Y1 + '" width="' + (X1 - X0) + '" height="' + (Y0 - Y1) + '"/></clipPath></defs>' +
      '<g class="gapg"></g>' +
      '<g clip-path="url(#clip' + idp + ')" class="ghosts"></g>' +
      '<g clip-path="url(#clip' + idp + ')" class="curves"></g>' +
      '<g class="guides"></g><g class="pts"></g><g class="labels"></g>' +
      '<path class="axis" d="M' + X0 + ' ' + Y1 + ' V' + Y0 + ' H' + X1 + '"/>' +
      '<text class="axis-label" x="' + (X0 - 8) + '" y="' + (Y1 + 4) + '" text-anchor="end">P</text>' +
      '<text class="axis-label" x="' + (X0 - 8) + '" y="' + (Y1 + 20) + '" text-anchor="end" style="font-size:10px">price</text>' +
      '<text class="axis-label" x="' + X1 + '" y="' + (Y0 + 24) + '" text-anchor="end">Real GDP (output) →</text>' +
      '<text class="axis-label" x="' + (X0 - 8) + '" y="' + (Y1 + 34) + '" text-anchor="end" style="font-size:10px">level</text>' +
      '</svg>';
    var svg = $('svg', el);
    var cur = { s: 0, t: 0, l: 0 }, base = { s: 0, t: 0, l: 0 }, anim = null;

    function draw(st) {
      var e = eq(st), e0 = eq(base);
      var xl = px(5 + st.l);
      /* gap between equilibrium output and LRAS */
      var g = $('.gapg', svg), diff = e.Y - (5 + st.l);
      if (Math.abs(diff) > 0.05) {
        var a = Math.min(px(e.Y), xl), b = Math.max(px(e.Y), xl);
        g.innerHTML = '<rect class="gap ' + (diff < 0 ? 'lo' : 'hi') + '" x="' + a + '" y="' + Y1 + '" width="' + (b - a) + '" height="' + (Y0 - Y1) + '"/>' +
          '<text class="gap-text" x="' + ((a + b) / 2) + '" y="' + (Y0 - 10) + '" text-anchor="middle">' + (diff < 0 ? 'below full employment' : 'above full employment') + '</text>';
      } else g.innerHTML = '';
      /* ghosts of the starting curves */
      var gh = '';
      if (Math.abs(st.s - base.s) > 0.01) gh += '<path class="ghost c-ad" d="' + seg(adP, base.s) + '"/>';
      if (Math.abs(st.t - base.t) > 0.01) gh += '<path class="ghost c-sras" d="' + seg(srasP, base.t) + '"/>';
      if (Math.abs(st.l - base.l) > 0.01) gh += '<path class="ghost c-lras" d="M' + px(5 + base.l) + ' ' + Y1 + ' V' + Y0 + '"/>';
      $('.ghosts', svg).innerHTML = gh;
      $('.curves', svg).innerHTML =
        '<path class="curve c-lras" d="M' + xl + ' ' + (Y1 + 22) + ' V' + Y0 + '"/>' +
        '<path class="curve c-ad" d="' + seg(adP, st.s) + '"/>' +
        '<path class="curve c-sras" d="' + seg(srasP, st.t) + '"/>';
      /* guides from the equilibrium to the axes */
      $('.guides', svg).innerHTML = '<line class="guide" x1="' + X0 + '" y1="' + py(e.P) + '" x2="' + px(e.Y) + '" y2="' + py(e.P) + '"/>' +
        '<line class="guide" x1="' + px(e.Y) + '" y1="' + py(e.P) + '" x2="' + px(e.Y) + '" y2="' + Y0 + '"/>';
      var moved = Math.abs(e.Y - e0.Y) > 0.02 || Math.abs(e.P - e0.P) > 0.02;
      $('.pts', svg).innerHTML = (moved ? '<circle class="eq0" cx="' + px(e0.Y) + '" cy="' + py(e0.P) + '" r="6"/>' : '') +
        '<circle class="eq" cx="' + px(e.Y) + '" cy="' + py(e.P) + '" r="7"/>';
      /* labels near the right ends of the curves */
      function clampY(y) { return Math.max(Y1 + 14, Math.min(Y0 - 6, y)); }
      var adY = clampY(py(adP(9.2, st.s))), adX = adP(9.2, st.s) < 0.6 ? px(5 + st.s + 5.6) : px(9.2);
      $('.labels', svg).innerHTML =
        '<text class="lbl t-lras" x="' + (xl + 6) + '" y="' + (Y1 + 18) + '">LRAS</text>' +
        '<text class="lbl t-sras" x="' + Math.min(X1 - 4, px(5 + st.t + 5.4)) + '" y="' + clampY(py(9.6)) + '" text-anchor="end">SRAS</text>' +
        '<text class="lbl t-ad" x="' + Math.min(X1 - 4, adX) + '" y="' + (adY - 8) + '" text-anchor="end">AD</text>';
    }
    function setBase(b) { base = { s: b.s, t: b.t, l: b.l }; }
    function go(target, instant) {
      if (anim) cancelAnimationFrame(anim);
      var from = { s: cur.s, t: cur.t, l: cur.l }, t0 = null, dur = 750;
      if (instant || MM.reduceMotion) { cur = target; draw(cur); return; }
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur);
        var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        cur = { s: from.s + (target.s - from.s) * e, t: from.t + (target.t - from.t) * e, l: from.l + (target.l - from.l) * e };
        draw(cur);
        if (k < 1) anim = requestAnimationFrame(step);
      }
      anim = requestAnimationFrame(step);
    }
    draw(cur);
    return { go: go, setBase: setBase };
  }

  function readouts(el, st) {
    var e = eq(st), e0 = { Y: 5, P: 5 };
    var full = 5 + st.l;
    function arrow(d, upGood) {
      if (Math.abs(d) < 0.03) return '<span class="v">— no change</span>';
      var up = d > 0;
      var cls = upGood === null ? '' : (up === upGood ? 'up' : 'down');
      return '<span class="v ' + cls + '">' + (up ? '▲ higher' : '▼ lower') + '</span>';
    }
    var u = e.Y < full - 0.03 ? '<span class="v down">▲ above natural rate</span>'
      : e.Y > full + 0.03 ? '<span class="v up">▼ below natural rate</span>'
      : '<span class="v">at natural rate</span>';
    el.innerHTML =
      '<div class="readout"><div class="k">Real GDP vs start</div>' + arrow(e.Y - e0.Y, true) + '</div>' +
      '<div class="readout"><div class="k">Price level vs start</div>' + arrow(e.P - e0.P, null) + '</div>' +
      '<div class="readout"><div class="k">Unemployment</div>' + u + '</div>';
  }

  /* =================== check questions =================== */
  function renderChecks(el, ids, title) {
    el.innerHTML = '<h3>' + esc(title || 'Check yourself') + '</h3><p class="muted small" style="margin:0">These count toward your mastery %.</p>' +
      ids.map(function (id) { return '<div class="check-item" data-q="' + id + '"></div>'; }).join('');
    $$('.check-item', el).forEach(function (box) {
      MM.renderQuestion(box, MM.byId[box.getAttribute('data-q')], { hideSee: true });
    });
  }

  /* =================== scenarios =================== */
  var scenGraph = makeGraph($('#scenGraph'), 'a');
  var scen = null, stepI = 0;

  function scenDone(sc) {
    var s = MM.statsFor(sc.checks.map(function (id) { return MM.byId[id]; }));
    return s.mastered + '/' + s.total;
  }
  function renderScenList() {
    var html = '';
    SCENARIOS.forEach(function (sc) {
      html += '<button type="button" class="scen-btn" data-id="' + sc.id + '" aria-pressed="' + (scen && scen.id === sc.id) + '">' +
        '<span class="done pct ' + MM.pctClass(MM.statsFor(sc.checks.map(function (id) { return MM.byId[id]; })).pct) + '">' + scenDone(sc) + '</span>' +
        '<strong>' + esc(sc.title) + '</strong><span>' + esc(sc.sub) + '</span></button>';
    });
    $('#scenList').innerHTML = html;
  }
  function openScen(id, scroll) {
    openScenObj(SCENARIOS.filter(function (s) { return s.id === id; })[0] || SCENARIOS[0], scroll);
  }
  function openScenObj(obj, scroll) {
    scen = obj;
    stepI = 0;
    $('#scenTitle').textContent = scen.title;
    $('#scenSub').textContent = scen.sub + (scen.ch ? ' · ' + (scen.ch === 'ch13' ? 'Chapter 13' : 'Chapter 14') : '');
    scenGraph.setBase(scen.steps[0]);
    scenGraph.go(scen.steps[0], true);
    $('#scenChecks').hidden = true;
    renderStep();
    renderScenList();
    if (scroll) $('#scenGraph').scrollIntoView({ behavior: MM.reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
  function renderStep() {
    var st = scen.steps[stepI];
    scenGraph.go(st);
    $('#stepText').innerHTML = st.text;
    $('#stepDots').innerHTML = scen.steps.map(function (_, i) { return '<span class="' + (i <= stepI ? 'on' : '') + '"></span>'; }).join('');
    readouts($('#scenReadouts'), st);
    $('#stepBack').disabled = stepI === 0;
    var last = stepI === scen.steps.length - 1;
    $('#stepNext').textContent = last ? (scen.checks.length ? 'Check yourself ▼' : 'Done') : 'Next step ▶';
    $('#stepNext').disabled = last && !scen.checks.length;
    if (last && $('#scenChecks').hidden && scen.checks.length) {
      renderChecks($('#scenChecks'), scen.checks, 'Check yourself: ' + scen.title);
      $('#scenChecks').hidden = false;
    }
  }
  $('#stepNext').addEventListener('click', function () {
    if (stepI < scen.steps.length - 1) { stepI++; renderStep(); }
    else $('#scenChecks').scrollIntoView({ behavior: MM.reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });
  $('#stepBack').addEventListener('click', function () { if (stepI > 0) { stepI--; renderStep(); } });
  $('#stepRestart').addEventListener('click', function () { stepI = 0; renderStep(); });
  $('#scenList').addEventListener('click', function (e) {
    var b = e.target.closest('.scen-btn');
    if (!b) return;
    history.replaceState(null, '', '#' + b.getAttribute('data-id'));
    openScen(b.getAttribute('data-id'), true);
  });
  MM.onChange(renderScenList);

  /* =================== Ask a "what if" =================== */
  /* Matches the question against SHOCKS (data.js), works out the direction,
     then builds a step-by-step scenario for the player. */
  var ASK_EXAMPLES = [
    'What if the U.S. dollar appreciates?', 'What if Europe falls into a recession?', 'What if the government cuts taxes?',
    'What if oil prices rise?', 'What if the Fed raises interest rates?', 'What if the stock market crashes?',
    'What if technology improves?', 'What if a war destroys factories?', 'What if people expect prices to rise?'
  ];
  var pending = null;

  function findShock(text) {
    for (var i = 0; i < SHOCKS.length; i++) if (SHOCKS[i].match.test(text)) return SHOCKS[i];
    return null;
  }
  function findDir(sh, text) {
    if (sh.fixed) return sh.dir;
    var su = sh.up && sh.up.test(text), sd = sh.down && sh.down.test(text);
    if (su && !sd) return 1;
    if (sd && !su) return -1;
    var gu = UP_WORDS.test(text), gd = DOWN_WORDS.test(text);
    if (gu && !gd) return 1;
    if (gd && !gu) return -1;
    return sh.dir || null;
  }

  function buildScenario(sh, dir, question) {
    var k = dir > 0 ? 0 : 1;
    var eff = dir * sh.sign;              /* +1: the curve moves right, -1: left */
    var say = sh.say[k], why = sh.why[k];
    var q = question ? '<span class="muted">You asked: “' + esc(question) + '”</span><br>' : '';
    var steps;
    if (sh.curve === 'PRICE') {
      steps = [
        { s: 0, t: 0, l: 0, text: q + 'Start in long-run equilibrium.' },
        { s: 0, t: 0, l: 0, text: '<b>No curve shifts.</b> The price level is on the vertical axis, so a change in it is a <b>movement along</b> AD and SRAS, not a shift (Q26, Q32). AD slopes down because of the wealth, interest-rate and exchange-rate effects (Q20). To see a shift, ask about what made prices change, like higher oil prices or more government spending.' }
      ];
    } else if (sh.curve === 'AD') {
      steps = [
        { s: 0, t: 0, l: 0, text: q + 'Start in long-run equilibrium: output is at full employment.' },
        { s: 2 * eff, t: 0, l: 0, text: '<b>' + esc(say) + '.</b> ' + why },
        { s: 2 * eff, t: 0, l: 0, text: '<b>Short run:</b> ' + (eff > 0
          ? 'moving up SRAS, real GDP and the price level both rise. Output is above full employment, so unemployment falls below its natural rate (an expansion).'
          : 'sliding down SRAS, real GDP and the price level both fall. Output is below full employment, so unemployment rises (a recession).') },
        { s: 2 * eff, t: -2 * eff, l: 0, text: '<b>Long run:</b> ' + (eff > 0
          ? 'workers are scarce, so wages and input prices rise and SRAS shifts left.'
          : 'unemployment pushes wages and input prices down, so SRAS shifts right.') +
          ' Output returns to the LRAS level, and the price level ends up ' + (eff > 0 ? 'higher' : 'lower') + ' than at the start.' }
      ];
    } else if (sh.curve === 'SRAS') {
      steps = [
        { s: 0, t: 0, l: 0, text: q + 'Start in long-run equilibrium: output is at full employment.' },
        { s: 0, t: 2 * eff, l: 0, text: '<b>' + esc(say) + '.</b> ' + why },
        { s: 0, t: 2 * eff, l: 0, text: '<b>Short run:</b> ' + (eff < 0
          ? 'output falls and the price level rises at the same time. Unemployment rises.'
          : 'output rises and the price level falls. Unemployment falls below its natural rate (like Q23).') },
        { s: 0, t: 0, l: 0, text: '<b>Long run:</b> ' + (sh.expect
          ? 'your answer key (Q36): SRAS shifts back, and output and prices end up unchanged.'
          : (eff < 0
            ? 'if the shock is temporary, unemployment makes labor cheaper, SRAS shifts back right, and output and prices return to where they started (Q12).'
            : 'if the shock is temporary, the shortage of workers pushes wages up, SRAS shifts back left, and output and prices return to where they started.')) }
      ];
    } else {
      steps = [
        { s: 0, t: 0, l: 0, text: q + 'Start in long-run equilibrium: output is at full employment.' },
        { s: 0, t: 3 * eff, l: 1.5 * eff, text: '<b>' + esc(say) + '.</b> ' + why },
        { s: 0, t: 3 * eff, l: 1.5 * eff, text: '<b>Result:</b> ' + (eff > 0
          ? 'output rises and the price level falls. Full-employment output itself is higher now, so this lasts: nothing shifts back.'
          : 'output falls and the price level rises. Full-employment output itself is lower now, so nothing shifts back.') }
      ];
    }
    var moved = sh.curve === 'PRICE' ? 'no curve shifts' : (sh.curve === 'LRAS' ? 'LRAS and SRAS' : sh.curve) + ' shift' + (sh.curve === 'LRAS' ? ' ' : 's ') + (eff > 0 ? 'right' : 'left');
    return { id: 'custom', title: question ? 'Your scenario' : 'This question on a diagram', sub: say + ' → ' + moved, steps: steps, checks: sh.checks || [], moved: moved, say: say };
  }

  function ask(text) {
    text = (text || '').trim();
    var msg = $('#askMsg');
    pending = null;
    if (!text) { msg.innerHTML = ''; return; }
    var lower = text.toLowerCase();
    var sh = findShock(lower);
    if (!sh) {
      msg.innerHTML = '<p class="ask-no">I don’t recognize that change yet, so I won’t guess. Try naming something that moves a curve: the dollar, taxes, government spending, the money supply or interest rates, stock or home prices, trading partners, oil prices or wages, regulations, workers, technology, or a war or disaster.</p>';
      return;
    }
    var dir = findDir(sh, lower);
    if (!dir) {
      pending = { sh: sh, text: text };
      msg.innerHTML = '<p class="ask-ok">Does it go up or down?</p><div class="btn-row" style="margin-top:6px">' +
        '<button type="button" class="btn" data-dir="1">' + esc(sh.say[0]) + '</button>' +
        '<button type="button" class="btn" data-dir="-1">' + esc(sh.say[1]) + '</button></div>';
      return;
    }
    show(sh, dir, text);
  }
  function show(sh, dir, text) {
    var sc = buildScenario(sh, dir, text);
    $('#askMsg').innerHTML = '<p class="ask-ok">Understood as: <b>' + esc(sc.say) + '</b> → ' + esc(sc.moved) + '. Not what you meant? Try rewording it.</p>';
    openScenObj(sc, true);
  }
  $('#askForm').addEventListener('submit', function (e) { e.preventDefault(); ask($('#askInput').value); });
  $('#askMsg').addEventListener('click', function (e) {
    var b = e.target.closest('[data-dir]');
    if (b && pending) show(pending.sh, +b.getAttribute('data-dir'), pending.text);
  });
  $('#askChips').innerHTML = ASK_EXAMPLES.map(function (x) { return '<button type="button" class="chip">' + esc(x) + '</button>'; }).join('');
  $('#askChips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    $('#askInput').value = b.textContent;
    ask(b.textContent);
  });

  /* =================== back to the quiz =================== */
  (function () {
    var from = new URLSearchParams(location.search).get('from');
    if (from !== 'quiz' && from !== 'extra') return;
    var r = MM.getRound(from);
    if (!r) return;
    var bar = $('#backBar');
    bar.innerHTML = '<div class="wrap"><a class="btn primary" href="' + (from === 'extra' ? 'extra.html' : 'quiz.html') + '?resume=1">← Back to your ' + (from === 'extra' ? 'extra practice' : 'quiz') + '</a><span class="muted small">' +
      esc(r.label) + ' · question ' + (r.i + 1) + ' of ' + r.ids.length + '. Your progress is saved.</span></div>';
    bar.hidden = false;
  })();

  /* =================== free play =================== */
  var freeGraph = makeGraph($('#freeGraph'), 'b');
  function shiftWord(v) { return v === 0 ? 'no shift' : (v > 0 ? 'right ' : 'left ') + Math.abs(v); }
  function freeUpdate(instant) {
    var st = { s: +$('#sAD').value, t: +$('#sSRAS').value, l: +$('#sLRAS').value };
    $('#vAD').textContent = shiftWord(st.s);
    $('#vSRAS').textContent = shiftWord(st.t);
    $('#vLRAS').textContent = shiftWord(st.l);
    freeGraph.go(st, instant);
    readouts($('#freeReadouts'), st);
    var e = eq(st), full = 5 + st.l;
    $('#freeSay').textContent = Math.abs(e.Y - full) < 0.03
      ? 'Long-run equilibrium: AD and SRAS cross on LRAS, so output is at full employment.'
      : e.Y < full
        ? 'Short-run equilibrium below full employment (recession). In the long run wages fall and SRAS shifts right until AD and SRAS cross on LRAS again.'
        : 'Short-run equilibrium above full employment (expansion). In the long run wages rise and SRAS shifts left until AD and SRAS cross on LRAS again.';
  }
  ['sAD', 'sSRAS', 'sLRAS'].forEach(function (id) { $('#' + id).addEventListener('input', function () { freeUpdate(true); }); });
  $('#freeReset').addEventListener('click', function () { $('#sAD').value = 0; $('#sSRAS').value = 0; $('#sLRAS').value = 0; freeUpdate(); });
  $('#shifterList').innerHTML = Object.keys(SHIFTERS).map(function (k) {
    return '<b>' + k + '</b><ul>' + SHIFTERS[k].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }).join('');

  /* =================== growth: rule of 70 =================== */
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function drawSeventy() {
    var r = +$('#rate').value;
    var start = Math.max(1, parseFloat(($('#start').value || '').replace(/[^0-9.]/g, '')) || 40000);
    $('#rateV').textContent = r + '% per year';
    var years = 40, maxV = start * Math.pow(1 + r / 100, years);
    var w = 520, h = 300, x0 = 70, x1 = 505, y0 = 265, y1 = 15;
    function gx(n) { return x0 + n / years * (x1 - x0); }
    function gy(v) { return y0 - v / maxV * (y0 - y1); }
    var d = '';
    for (var n = 0; n <= years; n += 0.5) d += (n ? ' L' : 'M') + gx(n).toFixed(1) + ' ' + gy(start * Math.pow(1 + r / 100, n)).toFixed(1);
    var dbl = 70 / r, marks = '';
    for (var k = 1; k * dbl <= years + 0.001 && k <= 12; k++) {
      var yv = start * Math.pow(2, k);
      if (yv > maxV * 1.02) break;
      marks += '<line class="guide" x1="' + gx(k * dbl) + '" y1="' + y0 + '" x2="' + gx(k * dbl) + '" y2="' + gy(yv) + '"/>' +
        '<circle class="eq" cx="' + gx(k * dbl) + '" cy="' + gy(yv) + '" r="4.5"/>' +
        (k <= 6 ? '<text class="gap-text" x="' + (gx(k * dbl) - 4) + '" y="' + (gy(yv) - 8) + '" text-anchor="end">' + Math.pow(2, k) + '×</text>' : '');
    }
    var ticks = '';
    [0, 10, 20, 30, 40].forEach(function (n) { ticks += '<text class="axis-label" x="' + gx(n) + '" y="' + (y0 + 18) + '" text-anchor="middle">' + n + '</text>'; });
    $('#seventyGraph').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Income growing over 40 years at ' + r + '% per year">' +
      '<path class="axis" d="M' + x0 + ' ' + y1 + ' V' + y0 + ' H' + x1 + '"/>' + ticks +
      '<text class="axis-label" x="' + x1 + '" y="' + (y0 + 34) + '" text-anchor="end">years →</text>' +
      '<text class="axis-label" x="' + (x0 - 6) + '" y="' + (y1 + 10) + '" text-anchor="end">' + money(maxV / 1000) + 'k</text>' +
      '<text class="axis-label" x="' + (x0 - 6) + '" y="' + y0 + '" text-anchor="end">$0</text>' +
      marks + '<path class="curve c-ad" d="' + d + '"/></svg>';
    $('#seventyOut').innerHTML =
      '<div><span>Years to double</span><b>70 ÷ ' + r + ' ≈ ' + (Math.round(dbl * 10) / 10) + '</b></div>' +
      '<div><span>' + money(start) + ' becomes ' + money(start * 2) + ' in</span><b>about ' + (Math.round(dbl * 10) / 10) + ' years</b></div>' +
      '<div><span>After 40 years</span><b>' + money(start * Math.pow(1 + r / 100, 40)) + '</b></div>';
  }
  $('#rate').addEventListener('input', drawSeventy);
  $('#start').addEventListener('input', drawSeventy);

  /* =================== growth: calculator =================== */
  function num(id) { return parseFloat(($('#' + id).value || '').replace(/[^0-9.\-]/g, '')); }
  function round2(v) { return Math.round(v * 100) / 100; }
  function drawCalc() {
    var g1 = num('g1'), g2 = num('g2'), inf = num('inf'), pop = num('pop');
    if ([g1, g2, inf, pop].some(isNaN) || g1 === 0) {
      $('#calcOut').innerHTML = '<div><span>Fill in all four boxes with numbers.</span></div>';
      $('#stack').innerHTML = ''; $('#stackNote').textContent = '';
      return;
    }
    var nominal = (g2 - g1) / g1 * 100, real = nominal - inf, perCap = nominal - pop, eg = nominal - inf - pop;
    $('#calcOut').innerHTML =
      '<div><span>Nominal GDP growth<br><span class="f">100 × (' + g2 + ' − ' + g1 + ') ÷ ' + g1 + '</span></span><b>' + round2(nominal) + '%</b></div>' +
      '<div><span>Real GDP growth<br><span class="f">nominal − inflation</span></span><b>' + round2(real) + '%</b></div>' +
      '<div><span>Per capita GDP growth<br><span class="f">nominal − population growth</span></span><b>' + round2(perCap) + '%</b></div>' +
      '<div><span><b>Economic growth</b> (real per capita)<br><span class="f">nominal − inflation − population growth</span></span><b>' + round2(eg) + '%</b></div>';
    if (nominal > 0 && inf >= 0 && pop >= 0 && eg >= 0) {
      $('#stack').innerHTML =
        (inf ? '<span class="s-inf" style="flex-basis:' + (inf / nominal * 100) + '%">inflation ' + round2(inf) + '%</span>' : '') +
        (pop ? '<span class="s-pop" style="flex-basis:' + (pop / nominal * 100) + '%">population ' + round2(pop) + '%</span>' : '') +
        (eg ? '<span class="s-eg" style="flex-basis:' + (eg / nominal * 100) + '%">growth ' + round2(eg) + '%</span>' : '');
      $('#stackNote').textContent = 'Nominal growth (' + round2(nominal) + '%) = inflation + population growth + economic growth.';
    } else {
      $('#stack').innerHTML = '';
      $('#stackNote').textContent = 'The bar only shows when every part is positive.';
    }
  }
  ['g1', 'g2', 'inf', 'pop'].forEach(function (id) { $('#' + id).addEventListener('input', drawCalc); });

  /* growth check questions: folded away until opened, so the page stays short */
  $$('#tab-growth .checks').forEach(function (box) {
    var ids = box.getAttribute('data-checks').split(',');
    var s = MM.statsFor(ids.map(function (id) { return MM.byId[id]; }));
    box.innerHTML = '<details class="shifters"><summary>Check yourself: ' + ids.length + ' questions <span class="pct ' + MM.pctClass(s.pct) + '">(' + s.mastered + '/' + s.total + ' mastered)</span></summary><div class="inner"></div></details>';
    var d = $('details', box);
    d.addEventListener('toggle', function () {
      if (d.open && !$('.inner', box).childElementCount) renderChecks($('.inner', box), ids, ' ');
    });
  });

  /* =================== tabs + links like diagrams.html#recession =================== */
  function showTab(name) {
    $$('.tab').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-tab') === name)); });
    ['adas', 'free', 'growth'].forEach(function (n) { $('#tab-' + n).hidden = n !== name; });
    if (name === 'free') freeUpdate(true);
    if (name === 'growth') { drawSeventy(); drawCalc(); }
  }
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      var n = t.getAttribute('data-tab');
      if (n === 'adas' && !scen) openScen('ad-left', false);
      history.replaceState(null, '', '#' + (n === 'adas' ? scen.id : n));
      showTab(n);
    });
  });
  function route() {
    var h = location.hash.replace('#', '');
    if (h === 'free') { showTab('free'); return; }
    if (h === 'growth' || h.indexOf('growth-') === 0) {
      showTab('growth');
      var target = h !== 'growth' && document.getElementById(h);
      if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); }, 50);
      return;
    }
    showTab('adas');
    /* links like #ask=dollar:up open the what-if for that exact change (used by quiz questions) */
    var m = h.match(/^ask=([a-z]+):(up|down)$/);
    var shock = m && SHOCKS.filter(function (s) { return s.id === m[1]; })[0];
    if (shock) {
      openScenObj(buildScenario(shock, shock.fixed ? shock.dir : (m[2] === 'up' ? 1 : -1), ''), false);
      setTimeout(function () { $('#scenGraph').scrollIntoView({ block: 'start' }); }, 50);
      return;
    }
    var known = SCENARIOS.some(function (s) { return s.id === h; });
    openScen(known ? h : 'ad-left', false);
    /* a link to one scenario (for example from the quiz) jumps straight to its graph */
    if (known) setTimeout(function () { $('#scenGraph').scrollIntoView({ block: 'start' }); }, 50);
  }
  window.addEventListener('hashchange', route);
  route();
})();
