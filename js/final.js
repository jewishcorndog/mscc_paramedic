/* Final exam review: a review sheet per remembered final topic (with
   "needs your textbook" placeholders where the app has no source), a mixed
   practice exam, a magnesium drip calculator drill, a fill-in-the-blank
   cardiac arrest algorithm, a "label the normal beat" drill, the extra-credit
   prompts, and stats. Content is in js/final-data.js; some questions are
   pulled from the Midterm, Cardiology and ACLS data when those are loaded.
   Exposes window.FinalBox (show) for the subject switch in cardio.js, and
   window.FinalGen for tests. */
(function () {
  'use strict';

  var TOPICS = window.FINAL_TOPICS;
  var ARREST = window.FINAL_ARREST;
  var LABEL = window.FINAL_LABEL;
  var EXTRA = window.FINAL_EXTRA;
  var T_BY = {};
  TOPICS.forEach(function (t) { T_BY[t.id] = t; });

  // ---------- Helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function seg(name, value, options) {
    return '<div class="seg" role="group">' + options.map(function (o) {
      return '<button data-seg="' + name + '" data-val="' + esc(o[0]) + '" aria-pressed="' + (String(value) === String(o[0])) + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }
  function num(x, d) {
    var p = Math.pow(10, d == null ? 2 : d);
    return String(Math.round(x * p) / p);
  }
  function mc(answer, wrong) {
    var seen = {}, opts = [answer];
    seen[answer] = true;
    wrong.forEach(function (w) { if (opts.length < 4 && !seen[w]) { seen[w] = true; opts.push(w); } });
    opts = shuffle(opts);
    return { options: opts, answer: opts.indexOf(answer) };
  }
  // Lowercase, letters and digits only: "P-R interval" → "printerval".
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  // ---------- State ----------
  var KEY = 'mscc-final';
  var S = { tab: 'review', len: 40, feedback: 'each', topics: {}, stats: {}, boxes: {}, parts: {}, magSet: 'both', magKind: 'mix', labelOrder: 'beat' };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage blocked */ }
  TOPICS.forEach(function (t) { if (S.topics[t.id] == null) S.topics[t.id] = true; });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
  function record(bucket, id, ok) {
    var s = S[bucket][id] || (S[bucket][id] = { r: 0, n: 0 });
    s.n++; if (ok) s.r++;
  }
  function acc(bucket, id) { var s = S[bucket][id]; return s && s.n ? s.r / s.n : null; }

  // =====================================================================
  // Magnesium drip: 2 g in 100 mL, 10 or 15 gtt/mL sets
  // =====================================================================
  var MAG = { grams: 2, mL: 100, times: [10, 15, 20, 30, 60], doses: [1, 1.5], sets: [10, 15] };

  // kind 'bag': run the whole bag over t minutes. kind 'dose': give part of it.
  function magProblem(kind, set, t, dose) {
    kind = kind || pick(['bag', 'bag', 'dose']);
    set = set || pick(MAG.sets);
    t = t || pick(MAG.times);
    var conc = MAG.grams * 1000 / MAG.mL; // mg/mL
    var vol = kind === 'dose' ? (dose = dose || pick(MAG.doses)) * 1000 / conc : MAG.mL;
    var exact = vol * set / t, ans = Math.round(exact);
    var steps = [];
    if (kind === 'dose') {
      steps.push('Concentration: 2 g = 2,000 mg ÷ 100 mL = ' + conc + ' mg/mL.');
      steps.push('Volume for ' + dose + ' g: ' + dose * 1000 + ' mg ÷ ' + conc + ' mg/mL = ' + num(vol) + ' mL.');
    } else {
      steps.push('The whole bag: 100 mL.');
    }
    steps.push('gtt/min = mL × gtt/mL ÷ min = ' + num(vol) + ' × ' + set + ' ÷ ' + t + ' = ' + num(exact, 2) + '.');
    if (Math.abs(exact - ans) > 1e-9) steps.push('Round to a whole drop: ' + ans + ' gtt/min.');
    var prompt = kind === 'dose'
      ? 'Magnesium sulfate 2 g in 100 mL. Order: ' + dose + ' g over ' + t + ' min. Set: ' + set + ' gtt/mL. Drip rate?'
      : 'Magnesium sulfate 2 g in 100 mL. Run the whole bag over ' + t + ' min. Set: ' + set + ' gtt/mL. Drip rate?';
    return { kind: kind, set: set, t: t, dose: kind === 'dose' ? dose : MAG.grams, vol: vol, exact: exact, answer: ans, unit: 'gtt/min', prompt: prompt, steps: steps };
  }
  // Accept the rounded answer, or rounding the other way on a non-whole result.
  function magCheck(p, input) {
    var v = parseFloat(String(input).replace(/[^0-9.]/g, ''));
    if (!isFinite(v)) return false;
    return Math.abs(v - p.exact) < 1 - 1e-9 || Math.abs(v - p.answer) < 1e-9;
  }
  function magMC() {
    var p = magProblem();
    var wrong = [p.vol * p.set / (p.t / 60), p.vol / p.t, p.vol * (p.set === 10 ? 15 : 10) / p.t, p.t * p.set / p.vol, p.answer * 2, p.answer / 2]
      .map(function (x) { return Math.round(x); }).filter(function (x) { return x > 0 && x !== p.answer; });
    var m = mc(p.answer + ' gtt/min', wrong.map(function (x) { return x + ' gtt/min'; }));
    return { topic: 'mag', prompt: esc(p.prompt), options: m.options, answer: m.answer, why: p.steps.join(' '), mono: true };
  }

  // =====================================================================
  // Question generators from other sections' data
  // =====================================================================
  var WALLS = ['inferior', 'septal', 'anterior', 'lateral', 'rv'];
  function twelveQ() {
    var MI = window.CARDIO_MI;
    if (!MI) return null;
    var list = MI.territories.filter(function (x) { return WALLS.indexOf(x.id) !== -1; });
    var tr = pick(list), others = shuffle(list.filter(function (x) { return x !== tr; }));
    if (Math.random() < 0.5) {
      var m = mc(tr.name, others.map(function (x) { return x.name; }));
      return { topic: 'twelve', prompt: 'ST elevation in ' + esc(tr.leads) + '. Which area?', options: m.options, answer: m.answer, why: tr.name + ': ' + tr.leads + '. ' + tr.artery + '.' };
    }
    var arts = {};
    list.forEach(function (x) { arts[x.artery] = 1; });
    ['Left main coronary artery', 'Posterior descending artery'].forEach(function (a) { arts[a] = 1; });
    var m2 = mc(tr.artery, shuffle(Object.keys(arts).filter(function (a) { return a !== tr.artery; })));
    return { topic: 'twelve', prompt: 'Artery usually behind an MI in the ' + esc(tr.name.toLowerCase()) + ' area?', options: m2.options, answer: m2.answer, why: tr.name + ' (' + tr.leads + '): ' + tr.artery + '.' };
  }
  function htsQ() {
    var HT = window.ACLS_HT;
    if (!HT) return null;
    var all = HT.h.concat(HT.t), x = pick(all);
    if (Math.random() < 0.5) {
      var m = mc(x.name, shuffle(all.filter(function (y) { return y !== x; }).map(function (y) { return y.name; })));
      return { topic: 'hts', prompt: 'Arrest clues: ' + esc(x.clues) + '. Which reversible cause?', options: m.options, answer: m.answer, why: x.name + '. Fix: ' + x.fix + '.' };
    }
    var m2 = mc(x.fix, shuffle(all.filter(function (y) { return y !== x; }).map(function (y) { return y.fix; })));
    return { topic: 'hts', prompt: 'How do you fix ' + esc(x.name.toLowerCase()) + ' in an arrest?', options: m2.options, answer: m2.answer, why: 'Clues: ' + x.clues + '.' };
  }
  function aclsDrugQ() {
    var D = window.ACLS_DRUGS;
    if (!D) return null;
    var d = pick(D), m = mc(d.dose, shuffle(d.wrong));
    return { topic: 'acls', prompt: esc(d.name) + ' for ' + esc(d.use) + ' (AHA 2025)?', options: m.options, answer: m.answer,
      why: (d.note ? d.note + ' ' : '') + (d.tn ? 'TN: ' + d.tn : '') };
  }
  var GEN = { mag: magMC, twelve: twelveQ, hts: htsQ, aclsdrugs: aclsDrugQ };

  function reusedFacts(t) {
    if (!t.reuse) return [];
    if (t.reuse[0] === 'ob') {
      var re = new RegExp(t.reuse[1], 'i');
      return (window.OB_FACTS || []).filter(function (f) { return re.test(f.q) || re.test(f.a); });
    }
    var src = t.reuse[0] === 'midterm' ? window.MIDTERM_TOPICS : null;
    var other = src && src.filter(function (x) { return x.id === t.reuse[1]; })[0];
    return other ? other.facts : [];
  }
  function factQ(t, f) {
    var m = mc(f.a, shuffle(f.wrong));
    return { topic: t.id, prompt: esc(f.q), options: m.options, answer: m.answer, why: f.why || '' };
  }
  // Everything one topic can ask, as factories so generated ones come out fresh.
  function pool(t) {
    var out = t.facts.concat(reusedFacts(t)).map(function (f) { return function () { return factQ(t, f); }; });
    if (t.gen && GEN[t.gen] && GEN[t.gen]()) for (var i = 0; i < (t.gen === 'aclsdrugs' ? 20 : 6); i++) out.push(GEN[t.gen]);
    return out;
  }
  function hasQuestions(t) { return pool(t).length > 0; }

  function buildExam(ids, len) {
    ids = ids.filter(function (id) { return hasQuestions(T_BY[id]); });
    if (!ids.length) return [];
    var per = Math.ceil(len / ids.length), qs = [];
    ids.forEach(function (id) {
      shuffle(pool(T_BY[id])).slice(0, per).forEach(function (f) { var q = f(); if (q) qs.push(q); });
    });
    return shuffle(qs).slice(0, len);
  }

  // Fill-in grading for the arrest algorithm: every key group must match.
  function boxCheck(box, input) {
    var v = ' ' + String(input || '').toLowerCase().replace(/[^a-z0-9'&/-]+/g, ' ') + ' ';
    if (!v.trim()) return false;
    return box.keys.every(function (group) {
      return group.some(function (k) {
        k = k.toLowerCase();
        // Short keys (iv, io, vf, vt, pea…) must be whole words.
        if (k.length <= 3) return new RegExp('[^a-z0-9]' + k.replace(/[-/\\^$*+?.()|[\]{}']/g, '\\$&') + '[^a-z0-9]').test(v);
        return v.indexOf(k) !== -1;
      });
    });
  }
  function labelCheck(item, input) {
    var v = norm(input);
    return !!v && item.accept.some(function (a) { return norm(a) === v; });
  }

  window.FinalGen = { aclsDrugQ: aclsDrugQ, mag: magProblem, magCheck: magCheck, magMC: magMC, twelveQ: twelveQ, htsQ: htsQ, pool: pool, buildExam: buildExam, boxCheck: boxCheck, labelCheck: labelCheck };

  if (typeof document === 'undefined' || !document.getElementById('subj-final')) return;

  // =====================================================================
  // Links into the other subjects
  // =====================================================================
  function linkHtml(t) {
    var l = t.link;
    if (!l || !$('[data-subject="' + l[0] + '"]')) return '';
    return '<button class="btn" data-go="' + t.id + '">Study more: ' + esc(l[2]) + '</button>';
  }
  function go(t) {
    var l = t.link, sb = $('[data-subject="' + l[0] + '"]');
    if (!sb) return;
    sb.click();
    var tab = $all('#subj-' + l[0] + ' .tab').filter(function (b) {
      return Object.keys(b.dataset).some(function (k) { return b.dataset[k] === l[1]; });
    })[0];
    if (tab) tab.click();
    for (var i = 3; i + 1 < l.length; i += 2) {
      var b = $('#subj-' + l[0] + ' [data-seg="' + l[i] + '"][data-val="' + l[i + 1] + '"]');
      if (b) b.click();
    }
    window.scrollTo(0, 0);
  }

  // =====================================================================
  // Tabs
  // =====================================================================
  var VIEWS = {};
  function showTab(tab) {
    S.tab = VIEWS[tab] ? tab : 'review'; save();
    $all('#subj-final .tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.ftab === S.tab)); });
    $all('#subj-final .view').forEach(function (v) { v.hidden = v.id !== 'fview-' + S.tab; });
    VIEWS[S.tab].show();
  }
  $all('#subj-final .tab').forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.dataset.ftab); });
  });

  function pill(a) {
    if (a === null) return '<span class="pill none">new</span>';
    var p = Math.round(a * 100);
    return '<span class="pill ' + (p >= 80 ? 'high' : p >= 60 ? 'mid' : 'low') + '">' + p + '%</span>';
  }
  var DRILL_NAMES = { mag: 'Drip calc practice', arrest: 'Fill in the algorithm', label: 'Label the beat' };
  function webHtml(list) {
    if (!list || !list.length) return '';
    return '<div class="fn-web"><p class="fn-needed-title">Looked up (not from the class slides)</p><ul class="items">' +
      list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }
  function neededHtml(list) {
    if (!list || !list.length) return '';
    return '<div class="fn-needed"><p class="fn-needed-title">Needs your textbook</p><ul class="items">' +
      list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }

  // ---------- Review ----------
  var reviewEl = $('#fview-review');
  function reviewRender() {
    var gaps = TOPICS.filter(function (t) { return t.needed && t.needed.length; }).length;
    reviewEl.innerHTML =
      '<div><h2 class="title">Final review</h2><p class="lede">The ' + TOPICS.length + ' topics remembered from the final and the later review notes, with what the app already covers for each. Open one to read it, then drill it.</p>' +
      '<p class="fn-note">' + esc(window.FINAL_NOTE) + '</p>' +
      '<p class="std-note">Sheets use only what is already in the app (class slides, the Drug Box deck, TN protocols, AHA 2025). Where that runs out, a <strong>Needs your textbook</strong> box lists what to look up (' + gaps + ' topics have one). A blue <strong>Looked up</strong> box marks the few things looked up on the web at your request, with the source.</p></div>' +
      '<div class="row"><button class="btn primary big" data-act="exam-all">Practice exam: all topics</button>' +
      '<button class="btn" data-tab="mag">Mag drip calc</button><button class="btn" data-tab="arrest">Arrest algorithm</button><button class="btn" data-tab="label">Label NSR</button></div>' +
      '<div class="ref-list">' + TOPICS.map(function (t, i) {
        var q = hasQuestions(t);
        var head = t.notes && !(TOPICS[i - 1] || {}).notes ? '<p class="eyebrow ref-group">From the later review notes</p>' : '';
        return head + '<details class="ref"><summary><span class="r-name">' + (i + 1) + '. ' + esc(t.name) + '</span> ' +
          (t.needed && t.needed.length ? '<span class="fn-tag">textbook</span> ' : '') + (q ? pill(acc('stats', t.id)) : '') + '</summary>' +
          '<div class="ref-body"><p class="fn-ask"><span class="eyebrow">On the exam</span> ' + esc(t.ask) + '</p>' +
          '<ul class="items mt-points">' + t.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
          webHtml(t.web) + neededHtml(t.needed) +
          '<p class="small muted">Source: ' + esc(t.src) + '</p>' +
          '<div class="row">' + (q ? '<button class="btn primary" data-drill="' + t.id + '">Drill this topic</button>' : '') +
          (t.drill ? '<button class="btn' + (q ? '' : ' primary') + '" data-tab="' + t.drill + '">' + esc(DRILL_NAMES[t.drill]) + '</button>' : '') +
          linkHtml(t) + '</div></div></details>';
      }).join('') + '</div>' + extraHtml();
  }
  function extraHtml() {
    return '<div class="panel"><p class="eyebrow">Extra credit</p><p>' + esc(EXTRA.rules) + '</p>' +
      '<p class="small muted">Only the questions as remembered. The trivia answers are not filled in: look them up and write your own.</p>' +
      '<ol class="fn-extra">' + EXTRA.items.map(function (x) {
        return '<li><strong>' + esc(x.topic) + '.</strong> ' + esc(x.prompt) +
          (x.answer ? '<details class="fn-reveal"><summary>Show the answer</summary><p>' + esc(x.answer) + '</p><p class="small muted">' + esc(x.source) + '</p></details>' : '') +
          (x.note ? '<br><span class="small muted">' + esc(x.note) + '</span>' : '') + '</li>';
      }).join('') + '</ol></div>';
  }
  reviewEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-drill],[data-go],[data-tab]');
    if (!t) return;
    if (t.dataset.go) return go(T_BY[t.dataset.go]);
    if (t.dataset.tab) { showTab(t.dataset.tab); return window.scrollTo(0, 0); }
    if (t.dataset.drill) { showTab('exam'); return examStart(buildExam([t.dataset.drill], 15), T_BY[t.dataset.drill].name); }
    if (t.dataset.act === 'exam-all') { showTab('exam'); return examStart(buildExam(TOPICS.map(function (x) { return x.id; }), S.len), 'Practice exam'); }
  });
  VIEWS.review = { show: reviewRender };

  // ---------- Exam ----------
  var examEl = $('#fview-exam');
  var E = null;
  function examSetup(error) {
    var usable = TOPICS.filter(hasQuestions);
    examEl.innerHTML =
      '<div><h2 class="title">Practice exam</h2><p class="lede">Multiple-choice questions spread across the topics you pick, with fresh mag drip problems each time. The real final is written, so also use the drills and say the answers out loud.</p></div>' +
      '<div class="panel"><div class="field-row"><p class="eyebrow">Questions</p>' + seg('len', S.len, [[20, '20'], [40, '40'], [60, '60']]) + '</div>' +
      '<div class="field-row"><p class="eyebrow">Answers</p>' + seg('feedback', S.feedback, [['each', 'After each question'], ['end', 'At the end (test mode)']]) + '</div>' +
      '<div class="field-row"><p class="eyebrow">Topics</p><div class="row">' + usable.map(function (t) {
        return '<label class="check"><input type="checkbox" data-topic="' + t.id + '"' + (S.topics[t.id] ? ' checked' : '') + '> ' + esc(t.short) + '</label>';
      }).join('') + '</div><div class="row"><button class="btn" data-act="all">All</button><button class="btn" data-act="none">None</button><button class="btn" data-act="weak">Weakest 3</button></div></div>' +
      (error ? '<p class="error">' + esc(error) + '</p>' : '') +
      '<div><button class="btn primary big" data-act="start">Start exam</button></div></div>';
  }
  function examStart(list, title) {
    if (!list.length) return examSetup('Pick at least one topic.');
    E = { list: list, i: 0, title: title || 'Practice exam', answers: [], state: null, feedback: S.feedback };
    examRender();
    window.scrollTo(0, 0);
  }
  function examRender() {
    if (E.i >= E.list.length) return examDone();
    var q = E.list[E.i], st = E.state, show = st && E.feedback === 'each';
    var right = E.answers.filter(function (a) { return a.ok; }).length;
    var html = '<div class="progress-line"><span>' + esc(E.title) + ' · ' + (E.i + 1) + ' of ' + E.list.length + '</span><span>' +
      (E.feedback === 'each' ? right + ' right' : esc(T_BY[q.topic].short)) + '</span></div>' +
      '<div class="meter"><span style="width:' + Math.round(E.i / E.list.length * 100) + '%"></span></div>' +
      '<div class="panel">' + (E.feedback === 'each' ? '<p class="eyebrow">' + esc(T_BY[q.topic].name) + '</p>' : '') +
      '<p class="q-prompt">' + q.prompt + '</p>' +
      '<div class="options">' + q.options.map(function (o, i) {
        var cls = 'option' + (q.mono ? ' dose-opt' : '');
        if (show) { if (i === q.answer) cls += ' right'; else if (i === st.choice) cls += ' wrong'; }
        return '<button class="' + cls + '" data-opt="' + i + '"' + (show ? ' disabled' : '') + '><span class="key">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    if (show) {
      html += '<div class="verdict ' + (st.ok ? 'ok' : 'no') + '"><p class="v-title">' + (st.ok ? 'Correct' : 'Answer: ' + esc(q.options[q.answer])) + '</p>' +
        (q.why ? '<p>' + esc(q.why) + '</p>' : '') + '</div>' +
        '<div><button class="btn primary big" data-act="next">' + (E.i + 1 < E.list.length ? 'Next question' : 'See results') + '</button></div>';
    }
    html += '</div><div class="row spread"><p class="kbd-hint">Tap an answer</p><button class="btn" data-act="quit">End exam</button></div>';
    examEl.innerHTML = html;
    if (show) { var nx = $('[data-act="next"]', examEl); if (nx) nx.focus({ preventScroll: true }); }
  }
  function examChoose(choice) {
    var q = E.list[E.i], ok = choice === q.answer;
    E.answers.push({ q: q, choice: choice, ok: ok });
    record('stats', q.topic, ok); save();
    if (E.feedback === 'each') { E.state = { ok: ok, choice: choice }; return examRender(); }
    E.i++;
    examRender();
  }
  function examDone() {
    var n = E.answers.length;
    if (!n) { E = null; return examSetup(); }
    var right = E.answers.filter(function (a) { return a.ok; }).length, pct = Math.round(right / n * 100);
    var by = {};
    E.answers.forEach(function (a) { var b = by[a.q.topic] || (by[a.q.topic] = { r: 0, n: 0 }); b.n++; if (a.ok) b.r++; });
    var missed = E.answers.filter(function (a) { return !a.ok; });
    examEl.innerHTML =
      '<div class="panel"><p class="eyebrow">' + esc(E.title) + ' complete</p><p class="score-big">' + pct + '%</p><p class="lede">' + right + ' of ' + n + ' right.</p>' +
      '<div class="row">' + (missed.length ? '<button class="btn primary" data-act="retry">Retry the ' + missed.length + ' missed</button>' : '') +
      '<button class="btn" data-act="new">New exam</button></div></div>' +
      '<div class="panel"><p class="eyebrow">By topic</p><div class="table-wrap"><table><thead><tr><th>Topic</th><th>Score</th><th></th></tr></thead><tbody>' +
      TOPICS.filter(function (t) { return by[t.id]; }).sort(function (a, b) { return by[a.id].r / by[a.id].n - by[b.id].r / by[b.id].n; }).map(function (t) {
        return '<tr><td>' + esc(t.name) + '</td><td>' + by[t.id].r + '/' + by[t.id].n + ' ' + pill(by[t.id].r / by[t.id].n) + '</td><td><button class="btn" data-drill="' + t.id + '">Drill</button></td></tr>';
      }).join('') + '</tbody></table></div></div>' +
      (missed.length ? '<div class="panel"><p class="eyebrow">Missed questions</p><ul class="missed-list">' + missed.map(function (a) {
        return '<li><span>' + a.q.prompt + '</span><span class="small">You picked: ' + esc(a.q.options[a.choice]) + '</span>' +
          '<span class="muted small">Answer: <strong>' + esc(a.q.options[a.q.answer]) + '</strong>' + (a.q.why ? '. ' + esc(a.q.why) : '') + '</span></li>';
      }).join('') + '</ul></div>' : '');
  }
  examEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-seg],[data-opt],[data-drill]');
    if (!t) return;
    if (t.dataset.seg) { S[t.dataset.seg] = t.dataset.seg === 'len' ? Number(t.dataset.val) : t.dataset.val; save(); return examSetup(); }
    if (t.dataset.opt && E && !E.state) return examChoose(Number(t.dataset.opt));
    if (t.dataset.drill) return examStart(buildExam([t.dataset.drill], 15), T_BY[t.dataset.drill].name);
    var act = t.dataset.act;
    if (act === 'start') return examStart(buildExam(TOPICS.filter(function (x) { return S.topics[x.id]; }).map(function (x) { return x.id; }), S.len));
    if (act === 'next') { E.i++; E.state = null; examRender(); return window.scrollTo(0, 0); }
    if (act === 'quit') { E.list = E.list.slice(0, E.answers.length); E.i = E.list.length; return examRender(); }
    if (act === 'retry') {
      return examStart(shuffle(E.answers.filter(function (a) { return !a.ok; }).map(function (a) {
        var q = a.q, right = q.options[q.answer], m = mc(right, q.options.filter(function (o) { return o !== right; }));
        return Object.assign({}, q, { options: m.options, answer: m.answer });
      })), 'Missed questions');
    }
    if (act === 'new') { E = null; return examSetup(); }
    if (act === 'all' || act === 'none') { TOPICS.forEach(function (x) { S.topics[x.id] = act === 'all'; }); save(); return examSetup(); }
    if (act === 'weak') {
      var weak = TOPICS.filter(hasQuestions).sort(function (a, b) {
        var x = acc('stats', a.id), y = acc('stats', b.id);
        return (x === null ? 0.5 : x) - (y === null ? 0.5 : y);
      }).slice(0, 3).map(function (x) { return x.id; });
      TOPICS.forEach(function (x) { S.topics[x.id] = weak.indexOf(x.id) !== -1; }); save(); return examSetup();
    }
  });
  examEl.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.topic;
    if (k) { S.topics[k] = e.target.checked; save(); }
  });
  VIEWS.exam = { show: function () { if (E) examRender(); else examSetup(); } };

  // ---------- Mag drip ----------
  var magEl = $('#fview-mag');
  var D = null;
  function magTable() {
    return '<div class="table-wrap"><table class="grid basics"><thead><tr><th>Whole bag (100 mL) over</th><th>10 gtt/mL set</th><th>15 gtt/mL set</th></tr></thead><tbody>' +
      MAG.times.map(function (t) {
        return '<tr><td>' + t + ' min</td><td>' + MAG.sets.map(function (s) { var x = 100 * s / t; return Math.round(x) + ' gtt/min' + (Math.abs(x - Math.round(x)) > 1e-9 ? ' <span class="small muted">(' + num(x, 1) + ')</span>' : ''); }).join('</td><td>') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function magSetup() {
    magEl.innerHTML =
      '<div><h2 class="title">Mag drip calc</h2><p class="lede">2 g of magnesium sulfate in 100 mL, on a 10 gtt/mL or 15 gtt/mL set. Type the drip rate and see every step.</p></div>' +
      '<div class="panel"><p class="eyebrow">The formula</p><p class="q-prompt">gtt/min = mL × gtt/mL ÷ minutes</p>' +
      '<p>2 g in 100 mL = 20 mg/mL. For part of the bag, first find the mL: dose (mg) ÷ 20 mg/mL.</p>' + magTable() +
      neededHtml(T_BY.mag.needed) + '</div>' +
      '<div class="panel"><div class="field-row"><p class="eyebrow">Drip set</p>' + seg('magSet', S.magSet, [['both', 'Both'], ['10', '10 gtt/mL'], ['15', '15 gtt/mL']]) + '</div>' +
      '<div class="field-row"><p class="eyebrow">Problems</p>' + seg('magKind', S.magKind, [['mix', 'Mixed'], ['bag', 'Whole bag'], ['dose', 'Part of the bag']]) + '</div>' +
      '<div><button class="btn primary big" data-act="start">Start 10 problems</button></div></div>';
  }
  function magStart() {
    var list = [];
    for (var i = 0; i < 10; i++) {
      list.push(magProblem(S.magKind === 'mix' ? null : S.magKind, S.magSet === 'both' ? (i % 2 ? 15 : 10) : Number(S.magSet)));
    }
    D = { list: list, i: 0, right: 0, state: null, input: '' };
    magRender();
  }
  function magRender() {
    if (D.i >= D.list.length) {
      magEl.innerHTML = '<div class="panel"><p class="eyebrow">Done</p><p class="score-big">' + D.right + '/' + D.list.length + '</p>' +
        '<div class="row"><button class="btn primary" data-act="start">10 more</button><button class="btn" data-act="setup">Change settings</button></div></div>';
      return;
    }
    var p = D.list[D.i], st = D.state;
    magEl.innerHTML =
      '<div class="progress-line"><span>Problem ' + (D.i + 1) + ' of ' + D.list.length + '</span><span>' + D.right + ' right</span></div>' +
      '<div class="meter"><span style="width:' + Math.round(D.i / D.list.length * 100) + '%"></span></div>' +
      '<div class="panel"><p class="q-prompt">' + esc(p.prompt) + '</p>' +
      '<form class="mm-form" data-act="check"><input type="text" id="fn-mag-in" inputmode="decimal" autocomplete="off" aria-label="Drip rate" value="' + esc(D.input) + '"' + (st ? ' disabled' : '') + '>' +
      '<span class="unit">gtt/min</span>' + (st ? '' : '<button class="btn primary" type="submit">Check</button>') + '</form>' +
      (st ? '<div class="verdict ' + (st.ok ? 'ok' : 'no') + '"><p class="v-title">' + (st.ok ? 'Right' : 'Answer: ' + p.answer + ' gtt/min') + '</p>' +
        '<ol class="steps">' + p.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
        '<button class="btn primary big" data-act="next">Next</button>' : '') +
      '</div><div class="row spread"><p class="kbd-hint">Enter checks</p><button class="btn" data-act="setup">End</button></div>';
    var inp = $('#fn-mag-in', magEl);
    if (inp && !st) inp.focus({ preventScroll: true });
    else { var nx = $('[data-act="next"]', magEl); if (nx) nx.focus({ preventScroll: true }); }
  }
  magEl.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!D || D.state) return;
    var inp = $('#fn-mag-in', magEl), v = inp.value.trim();
    if (!v) return inp.focus();
    D.input = v;
    var ok = magCheck(D.list[D.i], v);
    if (ok) D.right++;
    D.state = { ok: ok };
    record('stats', 'mag', ok); save();
    magRender();
  });
  magEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-seg]');
    if (!t || t.tagName === 'FORM') return;
    if (t.dataset.seg) { S[t.dataset.seg] = t.dataset.val; save(); return magSetup(); }
    var act = t.dataset.act;
    if (act === 'start') return magStart();
    if (act === 'next') { D.i++; D.state = null; D.input = ''; return magRender(); }
    if (act === 'setup') { D = null; return magSetup(); }
  });
  VIEWS.mag = { show: function () { if (D) magRender(); else magSetup(); } };

  // ---------- Arrest algorithm, fill in the blanks ----------
  var arrestEl = $('#fview-arrest');
  var A = { inputs: {}, checked: false, revealed: false };
  var BOX = {};
  ARREST.boxes.forEach(function (b) { BOX[b.n] = b; });
  function boxHtml(n) {
    var b = BOX[n], v = A.inputs[n] || '', res = '';
    var cls = 'fl-step fn-box' + (b.side === 'decide' ? ' fn-decide' : '') + (b.keys[0][0] === 'shock' ? ' fl-shock' : '');
    if (A.checked || A.revealed) {
      var ok = boxCheck(b, v);
      if (A.checked) cls += ok ? ' fn-ok' : ' fn-no';
      res = (A.checked ? '<p class="small fn-mark">' + (ok ? '✓' : '✗') + '</p>' : '') +
        ((A.revealed || !ok) ? '<p class="small fn-ans">' + esc(b.answer) + '</p>' : '');
    }
    return '<div class="' + cls + '"><label class="fl-title" for="fn-box-' + n + '">Box ' + n + '</label>' +
      '<input type="text" id="fn-box-' + n + '" data-box="' + n + '" autocomplete="off" value="' + esc(v) + '">' + res + '</div>';
  }
  function arrestRender() {
    var side = function (s) { return ARREST.boxes.filter(function (b) { return b.side === s; }).map(function (b) { return boxHtml(b.n); }).join(''); };
    var score = '';
    if (A.checked) {
      var r = ARREST.boxes.filter(function (b) { return boxCheck(b, A.inputs[b.n]); }).length;
      score = '<div class="verdict ' + (r === ARREST.boxes.length ? 'ok' : 'no') + '"><p class="v-title">' + r + ' of ' + ARREST.boxes.length + ' boxes right</p>' +
        '<p class="small">The checker looks for the key words (CPR, shock, epi, amiodarone…). If it marked a box wrong that you know is right, trust yourself.</p></div>';
    }
    arrestEl.innerHTML =
      '<div><h2 class="title">Arrest algorithm</h2><p class="lede">Every numbered box is blank. Fill each one in, then check. Short answers are fine ("Shock", "CPR 2 min, epi").</p>' +
      '<p class="std-note">' + esc(ARREST.source) + '</p></div>' + neededHtml(T_BY.arrest.needed) +
      '<div class="flow fn-flow">' + boxHtml(1) +
      '<div class="fl-decide">' + boxHtml(2) + '<div class="fl-branches">' +
      '<div class="fl-branch"><p class="fl-lab">Yes</p><div class="flow">' + side('shock') + '</div></div>' +
      '<div class="fl-branch"><p class="fl-lab">No</p><div class="flow">' + side('noshock') + '</div></div></div></div>' +
      boxHtml(14) + '</div>' + score +
      '<div class="row"><button class="btn primary big" data-act="check">Check</button><button class="btn" data-act="reveal">' + (A.revealed ? 'Hide answers' : 'Show answers') + '</button>' +
      '<button class="btn" data-act="clear">Clear</button>' + (T_BY.arrest.link && $('[data-subject="acls"]') ? '<button class="btn" data-go="arrest">Study more: ACLS</button>' : '') + '</div>';
  }
  arrestEl.addEventListener('input', function (e) {
    var n = e.target.dataset && e.target.dataset.box;
    if (n) A.inputs[n] = e.target.value;
  });
  arrestEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-go]');
    if (!t) return;
    if (t.dataset.go) return go(T_BY.arrest);
    var act = t.dataset.act;
    if (act === 'check') {
      A.checked = true;
      ARREST.boxes.forEach(function (b) { record('boxes', b.n, boxCheck(b, A.inputs[b.n])); });
      record('stats', 'arrest', ARREST.boxes.every(function (b) { return boxCheck(b, A.inputs[b.n]); }));
      save();
    }
    if (act === 'reveal') A.revealed = !A.revealed;
    if (act === 'clear') A = { inputs: {}, checked: false, revealed: false };
    arrestRender();
  });
  arrestEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !e.target.dataset || !e.target.dataset.box) return;
    e.preventDefault();
    var next = $('#fn-box-' + (Number(e.target.dataset.box) + 1), arrestEl);
    if (next) next.focus();
  });
  VIEWS.arrest = { show: arrestRender };

  // ---------- Label the normal beat ----------
  var labelEl = $('#fview-label');
  var L = null;
  function partOf(id) { return (window.CARDIO_WAVES ? window.CARDIO_WAVES.parts : []).filter(function (p) { return p.id === id; })[0]; }
  function labelSetup() {
    var beat = window.WAVES ? window.WAVES.svg({}, null, { letters: true }) : '';
    labelEl.innerHTML =
      '<div><h2 class="title">Label NSR</h2><p class="lede">One normal beat on ECG paper. Each part is highlighted with its label hidden: type its name, then check the normal duration.</p></div>' +
      '<div class="panel">' + beat + '<p class="small muted">PR 0.12–0.20 s (3 to 5 small boxes) · QRS less than 0.12 s (fewer than 3 small boxes) · 1 small box = 0.04 s</p></div>' +
      '<div class="panel"><div class="field-row"><p class="eyebrow">Order</p>' + seg('labelOrder', S.labelOrder, [['beat', 'Left to right'], ['shuffle', 'Shuffled']]) + '</div>' +
      '<div class="row"><button class="btn primary big" data-act="start">Start</button>' + ($('[data-subject="cardio"]') ? '<button class="btn" data-go="nsr">Study more: Cardiology › Intervals</button>' : '') + '</div></div>';
  }
  function labelStart() {
    var list = LABEL.filter(function (x) { return partOf(x.id); });
    if (S.labelOrder === 'shuffle') list = shuffle(list);
    L = { list: list, i: 0, right: 0, state: null, input: '' };
    labelRender();
  }
  function labelRender() {
    if (L.i >= L.list.length) {
      labelEl.innerHTML = '<div class="panel"><p class="eyebrow">Done</p><p class="score-big">' + L.right + '/' + L.list.length + '</p>' +
        '<div class="row"><button class="btn primary" data-act="start">Again</button><button class="btn" data-act="setup">Back</button></div></div>';
      return;
    }
    var item = L.list[L.i], part = partOf(item.id), st = L.state;
    labelEl.innerHTML =
      '<div class="progress-line"><span>Part ' + (L.i + 1) + ' of ' + L.list.length + '</span><span>' + L.right + ' right</span></div>' +
      '<div class="meter"><span style="width:' + Math.round(L.i / L.list.length * 100) + '%"></span></div>' +
      '<div class="panel">' + window.WAVES.svg({}, part, { label: st ? part.name : '?', letters: false }) +
      '<p class="q-prompt">What is highlighted?</p>' +
      '<form class="mm-form" data-act="check"><input type="text" id="fn-lab-in" autocomplete="off" aria-label="Name of the highlighted part" value="' + esc(L.input) + '"' + (st ? ' disabled' : '') + '>' +
      (st ? '' : '<button class="btn primary" type="submit">Check</button><button class="btn" type="button" data-act="skip">Show me</button>') + '</form>' +
      (st ? '<div class="verdict ' + (st.ok ? 'ok' : 'no') + '"><p class="v-title">' + (st.ok ? 'Right: ' : 'It is the ') + esc(part.name) + '</p>' +
        '<p>' + esc(part.represents) + '</p><p><strong>Normal:</strong> ' + esc(part.normal) + (part.boxes ? ' (' + esc(part.boxes) + ')' : '') + '</p>' +
        '<p class="small">' + esc(part.measured) + '</p></div>' +
        '<div class="row">' + (!st.ok ? '<button class="btn" data-act="override">I had it right</button>' : '') + '<button class="btn primary big" data-act="next">Next</button></div>' : '') +
      '</div>';
    var inp = $('#fn-lab-in', labelEl);
    if (inp && !st) inp.focus({ preventScroll: true });
  }
  function labelAnswer(v) {
    var item = L.list[L.i], ok = labelCheck(item, v);
    L.input = v; L.state = { ok: ok };
    if (ok) L.right++;
    record('parts', item.id, ok); record('stats', 'nsr', ok); save();
    labelRender();
  }
  labelEl.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!L || L.state) return;
    var inp = $('#fn-lab-in', labelEl), v = inp.value.trim();
    if (!v) return inp.focus();
    labelAnswer(v);
  });
  labelEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-seg],[data-go]');
    if (!t || t.tagName === 'FORM') return;
    if (t.dataset.go) return go(T_BY.nsr);
    if (t.dataset.seg) { S[t.dataset.seg] = t.dataset.val; save(); return labelSetup(); }
    var act = t.dataset.act;
    if (act === 'start') return labelStart();
    if (act === 'skip') return labelAnswer('');
    if (act === 'override') {
      var item = L.list[L.i], s = S.parts[item.id], g = S.stats.nsr;
      if (s) s.r++; if (g) g.r++;
      L.right++; L.state.ok = true; save(); return labelRender();
    }
    if (act === 'next') { L.i++; L.state = null; L.input = ''; return labelRender(); }
    if (act === 'setup') { L = null; return labelSetup(); }
  });
  VIEWS.label = { show: function () { if (L) labelRender(); else labelSetup(); } };

  // ---------- Stats ----------
  var statsEl = $('#fview-stats');
  var confirmReset = false;
  function statsRender() {
    var total = 0, right = 0;
    Object.keys(S.stats).forEach(function (k) { total += S.stats[k].n; right += S.stats[k].r; });
    var weakBoxes = ARREST.boxes.filter(function (b) { return S.boxes[b.n]; }).sort(function (a, b) { return acc('boxes', a.n) - acc('boxes', b.n); });
    statsEl.innerHTML =
      '<div><h2 class="title">Stats</h2><p class="lede">Accuracy per final topic across exams and drills, weakest first.</p></div>' +
      '<div class="stats-row"><div class="stat"><p class="eyebrow">Answered</p><p class="score-big">' + total + '</p></div>' +
      '<div class="stat"><p class="eyebrow">Accuracy</p><p class="score-big">' + (total ? Math.round(right / total * 100) + '%' : '–') + '</p></div></div>' +
      '<div class="panel"><div class="table-wrap"><table><thead><tr><th>Topic</th><th>Right</th><th>Accuracy</th><th></th></tr></thead><tbody>' +
      TOPICS.filter(function (t) { return hasQuestions(t) || t.drill; }).sort(function (a, b) {
        var x = acc('stats', a.id), y = acc('stats', b.id);
        return (x === null ? 2 : x) - (y === null ? 2 : y);
      }).map(function (t) {
        var s = S.stats[t.id];
        return '<tr><td>' + esc(t.name) + (t.id === 'arrest' ? ' <span class="small muted">(whole chart right)</span>' : '') + '</td><td>' + (s ? s.r + '/' + s.n : '–') + '</td><td>' + pill(acc('stats', t.id)) + '</td><td>' +
          (hasQuestions(t) ? '<button class="btn" data-drill="' + t.id + '">Drill</button>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>' +
      (weakBoxes.length ? '<div class="panel"><p class="eyebrow">Arrest algorithm boxes, weakest first</p><div class="chips">' + weakBoxes.map(function (b) {
        return '<span class="chip">Box ' + b.n + ' ' + pill(acc('boxes', b.n)) + '</span>';
      }).join('') + '</div></div>' : '') +
      '<div class="row"><button class="btn bad" data-act="reset">' + (confirmReset ? 'Tap again to erase final-review stats' : 'Reset stats') + '</button></div>';
  }
  statsEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-drill]');
    if (!t) return;
    if (t.dataset.drill) { showTab('exam'); return examStart(buildExam([t.dataset.drill], 15), T_BY[t.dataset.drill].name); }
    if (t.dataset.act === 'reset') {
      if (!confirmReset) { confirmReset = true; return statsRender(); }
      confirmReset = false; S.stats = {}; S.boxes = {}; S.parts = {}; save(); statsRender();
    }
  });
  VIEWS.stats = { show: function () { confirmReset = false; statsRender(); } };

  window.FinalBox = { show: function () { showTab(S.tab); } };
})();
