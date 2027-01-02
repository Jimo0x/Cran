const test = require('node:test'), assert = require('node:assert'), { EX, SKILLS, HOLD, HoldTimer, ERR, Engine } = require('./charge');
const profil = o => ({ type: 'cali', place: 'gear', gear: [], skills: [], goals: {}, equip: [], days: 3, minutes: 45, level: 1, body: {}, diet: [], health: {}, ...o });
const TOUT = ['bar', 'para', 'rings', 'band', 'vest'], FIG = Object.keys(SKILLS);
const combos = f => { for (const place of ['home', 'gear']) for (const gear of [['band'], ['bar'], ['bar', 'para'], TOUT]) for (const level of [1, 2, 3]) for (const days of [2, 3, 4, 5, 6]) for (const minutes of [30, 45, 60]) for (const caution of [false, true]) for (const skills of [[], ['handstand'], ['pullup', 'lsit'], FIG]) for (let i = 0; i < days; i++) f(profil({ place, gear, level, days, minutes, caution, skills }), i); };

test('calisthénie : durée, matériel, niveau et mode prudent respectés', () => {
  const d = {};
  combos((p, i) => {
    const s = Engine.session(p, { count: i }, i), nom = JSON.stringify([p.place, p.gear, p.level, p.days, p.minutes, p.caution, p.skills, i, s.minutes, s.blocks.map(b => b.ex)]), G = p.place === 'home' ? [] : p.gear;
    (d[p.minutes] = d[p.minutes] || []).push(s.minutes);
    assert.ok(s.blocks.length >= 3, nom); assert.ok(s.minutes <= p.minutes + 4 && s.minutes >= p.minutes * .7, nom);
    assert.strictEqual(new Set(s.blocks.map(b => b.ex)).size, s.blocks.length, nom);
    s.blocks.forEach(b => { const e = EX[b.ex]; assert.ok(e.eq === 'body' || G.includes(e.eq), nom); assert.ok(!e.req || G.includes(e.req), nom); if (!b.skill) assert.ok(e.lvl <= p.level, nom); if (p.caution) assert.ok(!b.skill && !e.impact && b.rpe <= 6, nom); });
  });
  for (const k in d) console.log(k, 'min :', Math.min(...d[k]), 'à', Math.max(...d[k]));
});
test('les exercices de calisthénie ne se mélangent pas au programme de sport', () => {
  for (const level of [1, 2, 3]) for (let i = 0; i < 4; i++) { const s = Engine.session(profil({ type: 'sport', goals: { muscle: 2 }, equip: ['bar', 'band'], days: 4, level }), { count: i }, i); s.blocks.forEach(b => assert.ok(!EX[b.ex].cali, b.ex)); }
});
test('chaque figure : étapes réelles, toujours plus dures, et atteignables séance après séance', () => {
  for (const k of FIG) {
    const s = SKILLS[k]; s.steps.forEach(([id, g]) => { assert.ok(EX[id] && g > 0, k + id); assert.ok(EX[id].eq === 'body' || EX[id].eq === s.eq, k + id); }); if (s.after) assert.ok(SKILLS[s.after], k);
    const p = profil({ gear: TOUT, skills: [k], level: 3, days: 3 }), st = { skill: { [k]: 0 } }; let n = 0;
    while (!Engine.skillDone(p, st, k) && n < 400) { const x = Engine.session(p, st, n % 3), b = x.blocks.find(y => y.skill === k); if (b) b.done = Array.from({ length: b.sets }, () => ({ reps: b.reps, load: 0, rpe: 7 })); Engine.commit(p, st, { ...x, t0: Date.now(), blocks: b ? [b] : [] }); n++; }
    assert.ok(n < 120, k + ' : ' + n); assert.ok(n >= s.steps.length * 2, k + ' trop rapide : ' + n);
  }
});
test('une série ratée ne valide pas l\'étape', () => {
  const p = profil({ skills: ['handstand'] }), st = {}, x = Engine.session(p, st, 0), b = x.blocks.find(y => y.skill); b.done = [{ reps: 99, rpe: 7 }, { reps: 5, rpe: 10 }, { reps: 5, rpe: 10 }];
  Engine.commit(p, st, { ...x, t0: Date.now(), blocks: [b] }); assert.strictEqual(Engine.skillStep(p, st, 'handstand'), 0);
});
/* Chronomètre : un corps simplifié en 33 points, vu de profil */
const corps = o => { const P = (x, y) => ({ x, y, v: .9 }), l = Array.from({ length: 33 }, () => P(0, 0)), w = []; for (const [k, v] of Object.entries(o)) { l[+k] = P(...v); l[+k + 1] = P(...v); } l.W = 480; l.H = 640; for (let i = 0; i < 33; i++) w[i] = { x: l[i].x, y: l[i].y, z: 0 }; return [l, w]; };
const POSE = { planche_coudes: corps({ 11: [300, 400], 13: [300, 440], 15: [330, 445], 23: [200, 415], 25: [120, 428], 27: [40, 440] }), fesses_hautes: corps({ 11: [300, 400], 13: [300, 440], 15: [330, 445], 23: [200, 340], 25: [120, 390], 27: [40, 440] }), front: corps({ 11: [300, 300], 13: [300, 260], 15: [300, 200], 23: [200, 300], 25: [120, 300], 27: [40, 300] }), lsit: corps({ 11: [200, 300], 13: [200, 350], 15: [200, 400], 23: [200, 395], 25: [280, 395], 27: [360, 395] }), debout: corps({ 11: [200, 200], 13: [200, 250], 15: [200, 300], 23: [200, 300], 25: [200, 380], 27: [200, 460] }) };
const tenir = (id, pose, s, pause) => { const h = new HoldTimer(id); let n = 0; for (let t = 0; t < s * 1000; t += 80) { const x = pause && t > pause[0] && t < pause[1] ? POSE.debout : POSE[pose]; if (h.feed(t, ...x)) n++; } return h; };
test('le chronomètre ne tourne que dans la bonne posture', () => {
  for (const [id, p] of [['plank', 'planche_coudes'], ['front_lever', 'front'], ['lsit', 'lsit']]) { const h = tenir(id, p, 11); assert.ok(h.n >= 9 && h.n <= 11, id + h.n); assert.strictEqual(tenir(id, 'debout', 8).n, 0, id + ' debout'); }
  assert.strictEqual(tenir('plank', 'fesses_hautes', 8).n, 0); assert.ok(tenir('plank', 'planche_coudes', 12, [4000, 7000]).n <= 9);
  for (const id in HOLD) assert.ok(EX[id] && EX[id].unit === 's', id);
});
