const test = require('node:test'), assert = require('node:assert'), { EX, ZONES, Engine } = require('./charge');
const profil = o => ({ type: 'sport', goals: { muscle: 2 }, equip: [], gear: [], skills: [], days: 3, minutes: 45, level: 1, body: { sex: 'f' }, zones: [], ...o }), Z = Object.keys(ZONES);
const semaine = (p, c = 0) => Array.from({ length: p.days }, (_, i) => Engine.session(p, { count: c + i }, i));
test('zones : durée, matériel, niveau et présence dans la semaine', () => {
  for (const type of ['sport', 'cali']) for (const g of ['muscle', 'fat', 'endurance', 'strength', 'power', 'rehab']) for (const eq of [[], ['band'], ['db', 'bb', 'bar', 'band']]) for (const level of [1, 2, 3]) for (const days of [2, 3, 4, 6]) for (const minutes of [30, 45, 60]) for (const caution of [false, true]) for (const zones of [...Z.map(z => [z]), ['glutes', 'waist'], ['glutes', 'thighs', 'shape'], Z]) for (const gfocus of ['vol', 'side', 'all']) {
    if (type === 'cali' && g !== 'muscle') continue;
    const p = profil({ type, place: 'gear', goals: { [g]: 2 }, equip: eq, gear: eq.filter(x => x[0] !== 'd' && x !== 'bb'), level, days, minutes, caution, zones, gfocus }), w = semaine(p), nom = JSON.stringify([type, g, eq, level, days, minutes, caution, zones, gfocus, w.map(s => [s.kind, s.minutes, s.blocks.map(b => b.ex)])]);
    assert.ok(w.some(s => s.blocks.some(b => b.zone)), nom);
    w.forEach(s => { assert.ok(s.minutes <= minutes + 4, nom); assert.strictEqual(new Set(s.blocks.map(b => b.ex)).size, s.blocks.length, nom); if (s.blocks.length) assert.ok(s.blocks.length >= 3 && s.minutes >= minutes * .7, nom); s.blocks.forEach(b => { const e = EX[b.ex]; assert.ok(Engine.equipOk(p, e) && e.lvl <= level && !(caution && (e.impact || b.rpe > 6)), nom + b.ex); }); });
  }
});
test('fessiers : au moins deux fois plus de séries qu\'un programme sans zone à fessiers, et le haut du corps reste là', () => {
  const n = (p, f) => semaine(p).flatMap(s => s.blocks).filter(f).reduce((a, b) => a + b.sets, 0), g = b => EX[b.ex].z || ['bridge', 'bridge_sl', 'hip_thrust'].includes(b.ex), h = b => /^push|^pull/.test(EX[b.ex].pat);
  for (const equip of [[], ['db', 'band']]) { const a = profil({ equip }), b = profil({ equip, zones: ['glutes'], gfocus: 'vol' }); console.log('fessiers', n(a, g), '→', n(b, g), 'haut', n(a, h), '→', n(b, h)); assert.ok(n(b, g) >= 2 * Math.max(3, n(a, g))); assert.ok(n(b, h) >= 9); }
});
test('sans zone, ou pour un homme, rien ne change', () => {
  for (const body of [{}, { sex: 'm' }]) semaine(profil({ body, zones: ['glutes'], days: 4, level: 3 })).forEach(s => s.blocks.forEach(b => assert.ok(!b.zone && !EX[b.ex].z)));
});
test('type de corps : le programme change, sans casser les protections', () => {
  const b = { sex: 'm', age: 24, weight: 75, height: 178 }, N = (m, o) => Engine.needs(profil({ body: b, morpho: m, ...o })).kcal;
  assert.ok(N('ecto') > N('meso') && N('meso') > N('endo')); assert.strictEqual(N('none'), N('meso'));
  for (const o of [{ body: { ...b, age: 16 } }, { noDeficit: true }, { body: { ...b, weight: 52 } }]) for (const g of ['muscle', 'fat']) assert.ok(N('endo', { ...o, goals: { [g]: 2 } }) >= N('meso', { ...o, goals: { [g]: 2 } }));
  const s = m => Engine.session(profil({ body: {}, morpho: m }), {}, 0).blocks.find(x => EX[x.ex].unit === 'r').rest; assert.ok(s('ecto') > s('meso') && s('meso') > s('endo'));
  const c = m => Engine.week(profil({ goals: { fat: 2, muscle: 2 }, days: 6, morpho: m })).filter(k => k === 'hiit' || k === 'aero').length; console.log('cardio sur 6 séances', c('ecto'), c('meso'), c('endo')); assert.ok(c('ecto') < c('endo'));
  for (const morpho of ['ecto', 'meso', 'endo', 'none']) for (const type of ['sport', 'cali']) for (const g of ['muscle', 'fat', 'endurance', 'strength', 'power', 'rehab']) for (const minutes of [30, 45, 60]) for (const days of [2, 3, 5, 6]) for (const level of [1, 2, 3]) for (const caution of [false, true]) { const p = profil({ type, place: 'gear', gear: ['bar'], equip: ['db'], goals: { [g]: 2, muscle: 1 }, minutes, days, level, caution, morpho, zones: ['glutes', 'waist'], gfocus: 'all' }); semaine(p).forEach(x => { assert.ok(x.minutes <= minutes + 4, morpho + x.minutes); if (x.blocks.length) assert.ok(x.minutes >= minutes * .7, morpho + x.minutes + x.kind + minutes); }); }
});
