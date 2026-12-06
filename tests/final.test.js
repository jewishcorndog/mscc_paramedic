// Run: node tests/final.test.js
const assert = require('assert');
globalThis.window = globalThis;
require('../js/cardio-data.js');
require('../js/acls-data.js');
require('../js/midterm-data.js');
require('../js/ob-data.js');
require('../js/final-data.js');
require('../js/final.js');
const T = globalThis.FINAL_TOPICS;
const ARREST = globalThis.FINAL_ARREST;
const LABEL = globalThis.FINAL_LABEL;
const EXTRA = globalThis.FINAL_EXTRA;
const G = globalThis.FinalGen;
let n = 0;
function t(name, fn) { try { fn(); n++; } catch (e) { console.error('FAIL: ' + name); throw e; } }

function checkQ(q, where) {
  assert.ok(q.options.length >= 2 && q.options.length <= 4, where + ': option count');
  assert.strictEqual(new Set(q.options).size, q.options.length, where + ': duplicate options ' + q.options.join(' | '));
  assert.ok(q.answer >= 0 && q.answer < q.options.length, where + ': answer index');
}

t('every remembered exam topic is here, with unique ids and a sheet', () => {
  assert.strictEqual(T.length, 20);
  assert.strictEqual(new Set(T.map(x => x.id)).size, T.length);
  T.forEach(x => {
    assert.ok(x.name && x.short && x.ask && x.src, x.id);
    assert.ok(x.points.length >= 2, x.id + ' points');
  });
});

t('every fact has an answer and 3 distinct wrong answers', () => {
  T.forEach(x => x.facts.forEach(f => {
    assert.strictEqual(f.wrong.length, 3, x.id + ': ' + f.q);
    assert.strictEqual(new Set([f.a].concat(f.wrong)).size, 4, x.id + ': ' + f.q);
  }));
});

t('topics without a source say what is needed instead of answering', () => {
  const cpap = T.find(x => x.id === 'cpap');
  assert.strictEqual(cpap.facts.length, 0);
  assert.ok(cpap.needed.length >= 1);
  assert.ok(!T.find(x => x.id === 'stroke').needed, 'stroke is filled from the Ch. 24 slides');
  assert.ok(!T.find(x => x.id === 'pe').needed, 'PE is filled from the Ch. 23 slides');
  ['twelve', 'arrest', 'mag', 'cpss'].forEach(id => assert.ok(T.find(x => x.id === id).needed.length, id));
});

t('reused topics pull facts from the midterm and OB', () => {
  ['dope', 'asthma', 'lytes', 'apgar', 'placenta'].forEach(id => {
    const pool = G.pool(T.find(x => x.id === id));
    assert.ok(pool.length >= 8, id + ' pool ' + pool.length);
  });
});

t('every topic with questions builds valid ones', () => {
  T.forEach(x => G.pool(x).forEach(f => { for (let i = 0; i < 5; i++) checkQ(f(), x.id); }));
});

t('a practice exam has the requested length and skips topics with no questions', () => {
  const q = G.buildExam(T.map(x => x.id), 40);
  assert.strictEqual(q.length, 40);
  assert.ok(!q.some(x => x.topic === 'cpap'));
  assert.deepStrictEqual(G.buildExam(['cpap'], 10), []);
});

t('mag drip: whole bag and partial doses compute the drip rate', () => {
  let p = G.mag('bag', 10, 10); assert.strictEqual(p.answer, 100);
  p = G.mag('bag', 15, 10); assert.strictEqual(p.answer, 150);
  p = G.mag('bag', 10, 30); assert.strictEqual(p.answer, 33); assert.ok(G.magCheck(p, '33')); assert.ok(G.magCheck(p, '34')); assert.ok(!G.magCheck(p, '35'));
  p = G.mag('bag', 15, 60); assert.strictEqual(p.answer, 25); assert.ok(!G.magCheck(p, '24'));
  p = G.mag('dose', 10, 10, 1); assert.strictEqual(p.vol, 50); assert.strictEqual(p.answer, 50);
  p = G.mag('dose', 15, 20, 1.5); assert.strictEqual(p.vol, 75); assert.strictEqual(p.answer, 56);
  for (let i = 0; i < 300; i++) {
    const r = G.mag();
    assert.strictEqual(r.answer, Math.round(r.vol * r.set / r.t));
    assert.ok(G.magCheck(r, String(r.answer)) && G.magCheck(r, r.answer + ' gtt/min'));
    checkQ(G.magMC(), 'magMC');
  }
});

t('ACLS drug questions come from the ACLS drug table', () => {
  for (let i = 0; i < 200; i++) checkQ(G.aclsDrugQ(), 'acls');
  assert.ok(G.pool(T.find(x => x.id === 'acls')).length >= 20);
});

t('looked-up content names its source', () => {
  T.filter(x => x.web).forEach(x => assert.ok(x.web.some(w => /Source:/.test(w)), x.id));
});

t('12-lead and H\'s & T\'s questions come from the Cardiology and ACLS data', () => {
  for (let i = 0; i < 200; i++) { checkQ(G.twelveQ(), 'twelve'); checkQ(G.htsQ(), 'hts'); }
});

t('arrest algorithm: 14 numbered boxes with key words that accept their own answer', () => {
  assert.deepStrictEqual(ARREST.boxes.map(b => b.n), Array.from({ length: 14 }, (_, i) => i + 1));
  ARREST.boxes.forEach(b => assert.ok(G.boxCheck(b, b.answer), 'box ' + b.n));
  const box = n => ARREST.boxes[n - 1];
  assert.ok(G.boxCheck(box(4), 'Shock'));
  assert.ok(!G.boxCheck(box(4), 'CPR'));
  assert.ok(G.boxCheck(box(7), 'cpr 2 min, epi q3-5'));
  assert.ok(!G.boxCheck(box(7), 'CPR 2 min'));
  assert.ok(G.boxCheck(box(9), 'CPR, amio 300'));
  assert.ok(G.boxCheck(box(10), 'PEA/asystole'));
  assert.ok(!G.boxCheck(box(10), 'repeat'));
  assert.ok(G.boxCheck(box(5), 'CPR 2 min, IV/IO'));
  assert.ok(!G.boxCheck(box(5), 'CPR 2 min, give fluids'));
  assert.ok(!G.boxCheck(box(1), ''));
});

t('label drill: every part exists on the drawn beat and accepts its name', () => {
  const parts = globalThis.CARDIO_WAVES.parts;
  LABEL.forEach(x => {
    const p = parts.find(y => y.id === x.id);
    assert.ok(p, x.id);
    assert.ok(G.labelCheck(x, p.name), p.name);
  });
  assert.ok(G.labelCheck(LABEL.find(x => x.id === 'pr'), 'P-R Interval'));
  assert.ok(!G.labelCheck(LABEL.find(x => x.id === 'pr'), 'PR segment'));
});

t('extra credit lists prompts only, with no made-up answers', () => {
  assert.strictEqual(EXTRA.items.length, 7);
  EXTRA.items.forEach(x => {
    assert.ok(x.topic && x.prompt);
    if (x.answer) assert.ok(x.clinical && x.source, x.topic + ': only the looked-up clinical item has an answer, with its source');
  });
  assert.strictEqual(EXTRA.items.filter(x => x.answer).length, 1);
});

console.log('final: ' + n + ' tests passed');
