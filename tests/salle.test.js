const test = require('node:test'), assert = require('node:assert'), { EX, ZONES, PAT, Engine } = require('./charge');
const profil = o => ({ type: 'sport', where: 'gym', goals: { muscle: 2 }, equip: [], gear: [], skills: [], days: 4, minutes: 60, level: 2, body: {}, zones: [], ...o });
const semaine = (p, c = 0, st = {}) => Array.from({ length: p.days }, (_, i) => Engine.session(p, { ...st, count: c + i }, i));
test('salle : durée, niveau, mode prudent, variété, aucun doublon', () => {
  const d = {};
  for (const g of ['muscle', 'strength', 'power', 'fat', 'endurance', 'rehab']) for (const level of [1, 2, 3]) for (const days of [2, 3, 4, 5, 6]) for (const minutes of [30, 45, 60]) for (const caution of [false, true]) for (const morpho of ['none', 'endo', 'ecto']) for (const z of [[], ['glutes'], ['waist', 'arms'], ['glutes', 'thighs', 'shape'], Object.keys(ZONES)]) for (const c of [0, days * 4, days * 5]) {
    const p = profil({ goals: { [g]: 2 }, level, days, minutes, caution, morpho, zones: z, gfocus: 'all', body: { sex: z.length ? 'f' : 'm' } });
    semaine(p, c).forEach(s => {
      const nom = JSON.stringify([g, level, days, minutes, caution, morpho, z, c, s.split || s.kind, s.minutes, s.blocks.map(b => b.ex + b.sets)]);
      assert.ok(s.minutes <= minutes + 4, nom); if (!s.blocks.length) { assert.ok(s.cardio, nom); s.segs.forEach(x => assert.ok(x.mc && x.move == null)); if (!s.deload) assert.ok(s.minutes >= minutes * .55, nom); return; }
      if (!s.deload) { assert.ok(s.minutes >= minutes * .66, nom); d[minutes] = Math.min(d[minutes] || 99, s.minutes); }
      assert.strictEqual(new Set(s.blocks.map(b => b.ex)).size, s.blocks.length, nom); assert.ok(s.blocks.length >= 3, nom);
      s.blocks.forEach(b => { const e = EX[b.ex]; assert.ok(Engine.equipOk(p, e) && e.lvl <= level, nom); if (caution) assert.ok(e.eq !== 'bb' && !e.impact && b.rpe <= 6, nom); });
      s.blocks.forEach(b => { const e = EX[b.ex]; assert.ok(e.eq !== 'body' || ['core', 'power'].includes(e.pat), nom); });
    });
  }
  console.log('durées minimales', JSON.stringify(d));
});
test('salle : toute la semaine, haut et bas du corps travaillés ; l\'isolation ne se retrouve pas à la maison', () => {
  for (const level of [1, 2, 3]) for (const days of [2, 3, 4, 5, 6]) { const pats = new Set(semaine(profil({ level, days })).flatMap(s => s.blocks.map(b => EX[b.ex].pat))); ['squat', 'hinge', 'pushh', 'pullv', 'pullh', 'pushv', 'core', 'arms'].forEach(x => assert.ok(pats.has(x), level + ' ' + days + ' ' + x)); }
  for (const level of [1, 2, 3]) for (const type of ['sport', 'cali']) semaine(profil({ where: 'home', type, place: 'gear', gear: ['bar', 'para'], equip: ['db', 'bb', 'bar', 'band'], level })).forEach(s => s.blocks.forEach(b => assert.ok(!EX[b.ex].gym, b.ex)));
});
test('salle : débutant sur des mouvements guidés, et les exercices restent 5 semaines', () => {
  const p = profil({ level: 1, days: 3 }), a = semaine(p), ids = x => x.map(s => s.blocks.map(b => b.ex).join()).join('|'); const comp = a.map(s => s.blocks.slice(0, 2)).flat().map(b => EX[b.ex].eq);
  assert.ok(comp.filter(x => x === 'mach' || x === 'cable').length >= 4, comp.join()); assert.strictEqual(ids(a), ids(semaine(p, 3))); assert.notStrictEqual(ids(a), ids(semaine(p, 15)));
});
test('salle : la charge monte après des séries réussies, et le remplacement reste sur le même muscle', () => {
  const p = profil({ level: 1, days: 2 }), st = {}, s = Engine.session(p, st, 0), b = s.blocks.find(x => EX[x.ex].eq === 'mach' && EX[x.ex].inc); b.done = Array.from({ length: b.sets }, () => ({ reps: b.hi, load: 40, rpe: 8 })); s.blocks = [b]; Engine.commit(p, st, { ...s, t0: Date.now() });
  const n = Engine.target(st, EX[b.ex], b); assert.ok(n.load > 40, JSON.stringify(n)); assert.strictEqual(st.hist[0].split, 'full');
  Engine.options(p, st, 'leg_ext').forEach(e => assert.strictEqual(e.sub, 'quad')); assert.ok(Engine.options(p, st, 'lat_pull').length >= 2); Engine.options(p, st, 'pushdown').forEach(e => assert.ok(!e.sub || e.sub === 'tri'));
  for (const e of Object.values(EX)) if (e.gym) assert.ok(PAT[e.pat] && e.mus[0].length, e.id);
});
