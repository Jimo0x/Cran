const test = require('node:test'), assert = require('node:assert'), { RepCounter } = require('./charge');
/* Squelette artificiel, vu de profil : un squat réglé par l'angle du genou et l'inclinaison du buste. */
function corps(genou, buste) {
  const r = Math.PI / 180, a = (180 - genou) / 2 * r, ch = [.5, 1.6], g = [ch[0] + .4 * Math.sin(a), ch[1] - .4 * Math.cos(a)], h = [g[0] - .4 * Math.sin(a), g[1] - .4 * Math.cos(a)], s = [h[0] + .5 * Math.sin(buste * r), h[1] - .5 * Math.cos(buste * r)];
  const P = Array.from({ length: 33 }, () => [s[0], s[1] - .2]), put = (i, p) => { P[i] = p; P[i + 1] = p; };
  put(11, s); put(13, [s[0] + .2, s[1]]); put(15, [s[0] + .4, s[1]]); put(23, h); put(25, g); put(27, ch);
  const w = P.map(([x, y]) => ({ x, y, z: 0 })), l = P.map(([x, y]) => ({ x: x * 300, y: y * 300, v: .95 })); l.W = 480; l.H = 640; return [l, w];
}
function serie(n, bas, buste, c = new RepCounter('squat_bw')) {
  let t = 0; const conseils = []; for (let i = 0; i < 14; i++) c.feed(t += 80, ...corps(172, 5));
  for (let r = 0; r < n; r++) for (let i = 0; i <= 24; i++) { const k = (1 - Math.cos(i / 24 * 2 * Math.PI)) / 2; if (c.feed(t += 80, ...corps(172 - (172 - bas) * k, 5 + (buste - 5) * k)) && c.tip) conseils.push(c.tip); }
  return { c, conseils };
}
test('compte juste', () => { for (const n of [1, 5, 12]) assert.strictEqual(serie(n, 75, 35).c.n, n); });
test('ne compte pas un petit mouvement', () => assert.strictEqual(serie(6, 150, 10).c.n, 0));
test('ne dit rien quand le geste est bon', () => { const r = serie(8, 75, 35); assert.deepStrictEqual(r.conseils, []); assert.strictEqual(r.c.clean, 8); });
test('repère un squat trop haut', () => assert.ok(serie(6, 122, 30).conseils.includes('deep')));
test('repère un buste trop penché', () => assert.ok(serie(6, 75, 70).conseils.includes('chest')));
test('ne répète pas le même conseil à chaque répétition', () => assert.ok(serie(9, 122, 30).conseils.length <= 3));
