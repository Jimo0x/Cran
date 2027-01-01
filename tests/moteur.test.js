const test = require('node:test'), assert = require('node:assert'), { EX, FOOD, Engine, Dish, ERR, COUNT, FORM, TIPS } = require('./charge');
const profil = o => ({ goals: { muscle: 2 }, equip: [], days: 3, minutes: 45, level: 1, body: {}, diet: [], health: {}, ...o });

test('les séances tiennent dans la durée demandée', () => {
  for (const minutes of [30, 45, 60]) for (const level of [1, 2, 3]) for (const equip of [[], ['db'], ['bb', 'db', 'bar', 'band']]) for (const g of ['muscle', 'fat', 'endurance', 'strength', 'power', 'rehab']) for (let i = 0; i < 4; i++) {
    const s = Engine.session(profil({ minutes, level, equip, days: 4, goals: { [g]: 2 } }), { count: i }, i);
    assert.ok(s.minutes <= minutes + 4 && s.minutes >= (s.blocks.length ? minutes * .75 : 12), `${g} ${minutes} min : ${s.minutes}`);
    s.blocks.forEach(b => assert.ok(EX[b.ex].eq === 'body' || equip.includes(EX[b.ex].eq), b.ex + ' demande du matériel absent'));
  }
});
test('aucun déficit de calories pour les profils protégés', () => {
  const corps = { age: 16, weight: 55, height: 165 }, n = Engine.needs(profil({ goals: { fat: 3 }, body: corps }));
  assert.ok(n.protect); assert.ok(n.kcal >= n.tdee - 50);
  const f = Engine.needs(profil({ goals: { fat: 3 }, body: { age: 25, weight: 60, height: 165 }, noDeficit: true })); assert.ok(f.protect); assert.ok(f.kcal >= f.tdee - 50);
});
test('le plan de repas respecte les restrictions', () => {
  for (const d of ['vegetarian', 'vegan', 'pork', 'nut', 'fish', 'milk', 'gluten', 'egg', 'soy']) { const p = profil({ diet: [d] }), plan = Engine.mealPlan(p, { meals: [] }, 7); assert.strictEqual(plan.length, 7); plan.forEach(j => assert.ok(j.length >= 3, d)); plan.flat().forEach(m => Object.keys(m.items).forEach(id => assert.ok(Engine.foodOk(p, id), d + ' : ' + id))); }
});
test('chaque aliment a un dessin et une mesure de cuisine', () => {
  for (const id in FOOD) { assert.match(Dish.draw({ [id]: 100 }), /^<svg/); const u = Dish.unit(id); assert.ok(u.length === 4 && u[3] > 0, id); assert.ok(FOOD[id][0].every(Boolean), id); }
});
test('les fiches et les conseils pointent vers de vrais exercices', () => {
  for (const o of [ERR, COUNT, FORM]) for (const id in o) assert.ok(EX[id], id);
  for (const id in FORM) FORM[id].forEach(([k]) => assert.ok(TIPS[k] && TIPS[k].length === 3, k));
});
