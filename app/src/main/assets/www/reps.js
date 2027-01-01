'use strict';
/* Compteur de répétitions. Il lit l'angle d'une articulation dans le squelette en 3 dimensions :
   une répétition = un aller d'au moins `amp` degrés, puis un retour à plus de 60 % vers le départ.
   Ce fichier ne touche ni à la caméra ni à l'écran, pour pouvoir être testé seul. */
const JOINT = { elbow: [[11, 13, 15], [12, 14, 16]], knee: [[23, 25, 27], [24, 26, 28]], hip: [[11, 23, 25], [12, 24, 26]], arm: [[13, 11, 23], [14, 12, 24]] };
// articulation, départ (1 = tendue, 0 = pliée), amplitude minimale, position du corps, 'min' = la jambe la plus pliée
const COUNT = (() => {
  const o = {}, add = (ids, ...v) => ids.split(' ').forEach(i => o[i] = v);
  add('squat_bw goblet back_squat front_squat jump_squat', 'knee', 1, 40, 'stand');
  add('split_squat bulgarian lunge_db step_up', 'knee', 1, 35, 'stand', 'min');
  add('rdl_db deadlift rdl_sl', 'hip', 1, 35, 'stand');
  add('bridge bridge_sl hip_thrust fast_bridge', 'hip', 0, 22, 'floor');
  add('pushup push_knee push_decline push_close floor_press bench', 'elbow', 1, 32, 'floor');
  add('pike pike_high dips row_towel row_db row_bb', 'elbow', 1, 32, 'any');
  add('press_db press_bb push_press', 'elbow', 0, 35, 'stand');
  add('tri_db press_band', 'elbow', 0, 35, 'stand');
  add('curl_db curl_bb curl_band row_band face_pull', 'elbow', 1, 32, 'stand');
  add('lateral_raise', 'arm', 0, 40, 'stand');
  add('wall_slide', 'elbow', 0, 30, 'stand');
  add('pullup chinup', 'elbow', 1, 38, 'hang');
  add('pullover_db', 'arm', 0, 40, 'floor');
  add('leg_raise', 'hip', 1, 40, 'floor');
  add('knee_hang', 'hip', 1, 40, 'hang');
  return o;
})();

function RepCounter(id) {
  const [joint, ext, amp, body, pick] = COUNT[id], me = this;
  let buf = [], out = false, base = null, far = null, t0 = 0, amps = [], armT = null, ref = null, lost = null, gap = 80, tp = 0;
  me.n = 0; me.ready = false; me.last = null; me.why = 'nobody'; me.angle = null;
  const ang = (a, b, c) => { const u = [a.x - b.x, a.y - b.y, a.z - b.z], v = [c.x - b.x, c.y - b.y, c.z - b.z], d = Math.hypot(...u) * Math.hypot(...v) || 1; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / d))) * 180 / Math.PI; };
  const mid = (l, a, b) => ({ x: (l[a].x + l[b].x) / 2, y: (l[a].y + l[b].y) / 2 });

  /* Le corps est-il dans la bonne position ? Rend null, ou la raison du refus. */
  function place(l) {
    const s = mid(l, 11, 12), h = mid(l, 23, 24), dx = Math.abs(s.x - h.x), dy = Math.abs(s.y - h.y), torso = Math.hypot(dx, dy);
    if (body === 'floor') return Math.atan2(dx, dy) * 57.3 > 35 || torso < (l.W + l.H) * .04 ? null : 'down';
    if (body === 'hang') return Math.min(l[15].y, l[16].y) < Math.min(l[11].y, l[12].y) ? null : 'bar';
    if (body === 'any') return null;
    if (Math.min(l[27].v, l[28].v) < .35) return joint === 'elbow' || joint === 'arm' ? null : 'feet';   // haut du corps : les pieds peuvent sortir de l'image
    const f = mid(l, 27, 28);
    if (!ref) { ref = { x: f.x, torso }; return null; }
    ref.torso = Math.max(ref.torso, torso);
    if (Math.abs(f.x - ref.x) > ref.torso * (me.ready ? .6 : .2)) { if (!me.ready) ref = null; return 'still'; }
    return null;
  }
  function fail(t, why) {
    me.why = why; armT = null; out = false; base = null; buf = [];
    if (lost == null) lost = t;
    if (me.ready && !me.n && t - lost > 1200) { me.ready = false; ref = null; }   // pas encore commencé : on se replace
    me.gone = me.n > 0 && t - lost > 2500; return false;
  }
  /* t en ms, l : points de l'image (x, y, v), w : points en mètres (x, y, z). Rend true à chaque répétition. */
  me.feed = (t, l, w) => {
    if (!l || !w) return fail(t, 'nobody');
    const side = JOINT[joint].map(k => [Math.min(...k.map(i => l[i].v)), ang(w[k[0]], w[k[1]], w[k[2]])]).filter(s => s[0] > .5);
    if (!side.length) return fail(t, 'hidden');
    const bad = place(l); if (bad) return fail(t, bad);
    lost = null; me.gone = false; me.why = null;
    if (!me.ready) { armT = armT == null ? t : armT; if (t - armT < 900) return false; me.ready = true; me.last = t; }
    buf.push(pick ? Math.min(...side.map(s => s[1])) : side.reduce((a, s) => a + s[0] * s[1], 0) / side.reduce((a, s) => a + s[0], 0)); if (buf.length > 3) buf.shift();
    gap = gap * .8 + (t - (tp || t)) * .2; tp = t;
    const raw = gap > 120 && buf.length > 1 ? (buf[buf.length - 1] * 2 + buf[buf.length - 2]) / 3 : [...buf].sort((a, b) => a - b)[buf.length >> 1], s = ext ? raw : -raw; me.angle = raw;   // s : plus grand = plus près du départ
    if (base == null) { base = s; if (ext && raw < 120) { out = true; base = 160; far = s; t0 = t; } return false; }
    const need = amps.length > 1 ? Math.max(amp * .8, .5 * [...amps].sort((a, b) => a - b)[amps.length >> 1]) : amp;
    if (!out) { base = Math.max(base, s); if (base - s > need) { out = true; far = s; t0 = t; } return false; }
    far = Math.min(far, s);
    if (s - far > .6 * (base - far)) {
      const a = base - far, ok = t - (me.prev || -1e9) > 450; out = false; base = s;
      if (ok) { amps.push(a); if (amps.length > 7) amps.shift(); me.n++; me.prev = me.last = t; return true; }
    } else if (t - t0 > 15000) { out = false; base = s; }
    return false;
  };
}
