'use strict';
/* Compteur de répétitions. Il lit l'angle d'une articulation dans le squelette en 3 dimensions :
   une répétition = un aller d'au moins `amp` degrés, puis un retour à plus de 60 % vers le départ.
   Ce fichier ne touche ni à la caméra ni à l'écran, pour pouvoir être testé seul. */
const JOINT = { elbow: [[11, 13, 15], [12, 14, 16]], knee: [[23, 25, 27], [24, 26, 28]], hip: [[11, 23, 25], [12, 24, 26]], arm: [[13, 11, 23], [14, 12, 24]] };
// articulation, départ (1 = tendue, 0 = pliée), amplitude minimale, position du corps, 'min' = la jambe la plus pliée
const COUNT = (() => {
  const o = {}, add = (ids, ...v) => ids.split(' ').forEach(i => o[i] = v);
  add('squat_bw goblet back_squat front_squat jump_squat', 'knee', 1, 40, 'stand');
  add('sumo sumo_db', 'knee', 1, 32, 'stand');
  add('thrust_chair thrust_db thrust_sl frog_pump', 'hip', 0, 22, 'floor');
  add('smith_squat hack_squat', 'knee', 1, 40, 'stand');
  add('rdl_bb pull_through', 'hip', 1, 35, 'stand');
  add('incline_bb incline_db bench_db', 'elbow', 1, 32, 'floor');
  add('press_seat shoulder_m', 'elbow', 0, 35, 'any');
  add('hammer curl_cable curl_incl preacher lat_pull lat_close row_cable row_m face_cable', 'elbow', 1, 32, 'any');
  add('pushdown', 'elbow', 0, 35, 'stand');
  add('pull_assist', 'elbow', 1, 38, 'hang');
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
  add('pullup chinup pull_high pull_wide commando lpull pull_band w_pull ring_pull', 'elbow', 1, 38, 'hang');
  add('aussie ring_row dip_bar w_dip ring_dip tri_body row_post hspu', 'elbow', 1, 32, 'any');
  add('push_wide push_diamond push_incl push_para ring_push w_push push_pseudo push_spider push_clap', 'elbow', 1, 32, 'floor');
  add('archer push_one push_one_high', 'elbow', 1, 32, 'floor', 'min');
  add('w_squat', 'knee', 1, 40, 'stand');
  add('lunge_rev cossack shrimp', 'knee', 1, 35, 'stand', 'min');
  add('good_bw', 'hip', 1, 35, 'stand');
  add('ham_slide', 'knee', 0, 35, 'floor');
  add('vup', 'hip', 1, 40, 'floor');
  add('toes_bar', 'hip', 1, 40, 'hang');
  add('pistol pistol_box', 'knee', 1, 40, 'stand', 'min');
  add('pullover_db', 'arm', 0, 40, 'floor');
  add('leg_raise', 'hip', 1, 40, 'floor');
  add('knee_hang', 'hip', 1, 40, 'hang');
  return o;
})();

/* Conseils de technique. Chaque règle lit les mesures d'une répétition :
   far : angle au bout du geste, near : angle au départ, lean : buste le plus penché, swing : balancement du buste,
   sag : bassin sous la ligne épaules-chevilles (négatif : au-dessus), chin : menton sous la barre, knee : genou le plus plié, ms : durée de l'aller.
   MediaPipe ne voit pas la colonne : aucune règle ne prétend juger un dos rond. */
const TIPS = {
  deep: ['Descends un peu plus bas', 'Go a little lower', 'Baja un poco más'], chest: ['Redresse le buste', 'Lift your chest', 'Levanta el pecho'],
  hipup: ['Remonte le bassin', 'Lift your hips', 'Sube la cadera'], hipdown: ['Baisse les fesses', 'Lower your hips', 'Baja la cadera'], bridge: ['Monte le bassin plus haut', 'Push your hips higher', 'Sube más la cadera'],
  lock: ['Tends bien les bras', 'Straighten your arms fully', 'Estira bien los brazos'], swing: ['Garde le buste immobile', 'Keep your torso still', 'Mantén el torso quieto'],
  chin: ['Monte le menton à la barre', 'Bring your chin to the bar', 'Lleva la barbilla a la barra'], shoulder: ['Arrête à hauteur d\'épaules', 'Stop at shoulder height', 'Para a la altura de los hombros'],
  hinge: ['Recule les hanches, plie moins les genoux', 'Push hips back, bend knees less', 'Lleva la cadera atrás, dobla menos las rodillas'], slow: ['Descends plus lentement', 'Lower more slowly', 'Baja más despacio'],
  legs: ['Monte les jambes', 'Lift your legs', 'Sube las piernas'], level: ['Mets le dos à l\'horizontale', 'Bring your back level', 'Pon la espalda horizontal']
};
const FORM = (() => {
  const o = {}, add = (ids, ...r) => ids.split(' ').forEach(i => o[i] = r);
  const deep = d => ['deep', m => m.far > d], chest = ['chest', m => m.lean > 58], slow = ['slow', m => m.ms < 170 && m.gap < 110], swing = d => ['swing', m => m.swing > d];
  add('squat_bw goblet back_squat front_squat', deep(108), chest, slow);
  add('split_squat bulgarian lunge_db', deep(112), slow);
  add('rdl_db rdl_sl', ['hinge', m => m.knee < 105], slow);
  add('bridge bridge_sl hip_thrust', ['bridge', m => m.far < 150]);
  add('pushup push_close push_decline', ['hipup', m => m.sag > 16], ['hipdown', m => m.sag < -28], deep(112), slow);
  add('push_knee floor_press bench', deep(118));
  add('press_db press_bb', ['lock', m => m.far < 142], swing(18));
  add('curl_db curl_bb curl_band', swing(16));
  add('row_band row_db row_bb face_pull', swing(22));
  add('pullup chinup', ['chin', m => m.chin > .12], ['lock', m => m.near < 138]);
  add('lateral_raise', ['shoulder', m => m.far > 118], swing(16));
  add('knee_hang', swing(28));
  return o;
})();

function RepCounter(id) {
  const [joint, ext, amp, body, pick] = COUNT[id], me = this;
  let buf = [], out = false, base = null, far = null, t0 = 0, amps = [], armT = null, ref = null, lost = null, gap = 80, tp = 0;
  let m = null, run = {}, told = -9; const rules = FORM[id] || [];
  me.faults = {}; me.clean = 0; me.bad = []; me.tip = null; me.n = 0; me.ready = false; me.last = null; me.why = 'nobody'; me.angle = null;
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
  /* Mesures prises à chaque image pendant l'aller et le début du retour */
  function look(l, w, raw, t) {
    const a = mid(w, 11, 12), b = mid(w, 23, 24), az = (w[11].z + w[12].z) / 2, bz = (w[23].z + w[24].z) / 2, h = Math.hypot(a.x - b.x, az - bz), lean = Math.atan2(h, b.y - a.y) * 57.3, sg = Math.atan2(a.x - b.x, b.y - a.y) * 57.3;
    m.lean = Math.max(m.lean, lean); m.s0 = Math.min(m.s0, sg); m.s1 = Math.max(m.s1, sg); m.swing = m.s1 - m.s0;
    const i = l[25].v > l[26].v ? 0 : 1, S = l[11 + i], H = l[23 + i], A = l[27 + i]; m.knee = Math.min(m.knee, ang(w[23 + i], w[25 + i], w[27 + i]));
    if (A.v > .4 && Math.abs(A.x - S.x) > 1) { const y = S.y + (A.y - S.y) * (H.x - S.x) / (A.x - S.x), d = Math.hypot(A.x - S.x, A.y - S.y) / 2; m.sags.push(Math.atan2(H.y - y, d) * 2 * 57.3); }
    m.chin = Math.min(m.chin, (l[0].y - Math.min(l[15].y, l[16].y)) / (Math.hypot(S.x - H.x, S.y - H.y) || 1));
  }
  /* Bilan d'une répétition : un conseil n'est donné que si le défaut revient deux fois de suite, et pas plus d'une fois toutes les trois répétitions. */
  function judge(t) {
    m.sags.sort((a, b) => a - b); m.sag = m.sags.length ? m.sags[m.sags.length >> 1] : 0; m.gap = gap; me.m = m; me.tip = null; me.bad = []; let bad = 0;
    rules.forEach(([k, f]) => { if (f(m)) { bad++; me.bad.push(k); me.faults[k] = (me.faults[k] || 0) + 1; run[k] = (run[k] || 0) + 1; if (run[k] >= 2 && me.n - told >= 3 && !me.tip) { me.tip = k; told = me.n; } } else run[k] = 0; });
    if (!bad) me.clean++;
  }
  const start = (t, raw, near) => { m = { near, far: raw, lean: 0, s0: 999, s1: -999, swing: 0, sags: [], chin: 9, knee: 999, ms: 0, t }; };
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
    if (base == null) { base = s; if (ext && raw < 120) { out = true; base = 160; far = s; t0 = t; start(t, raw, 180); } return false; }
    const need = amps.length > 1 ? Math.max(amp * .8, .5 * [...amps].sort((a, b) => a - b)[amps.length >> 1]) : amp;
    if (!out) { base = Math.max(base, s); if (base - s > need) { out = true; far = s; t0 = t; start(t, raw, ext ? base : -base); } return false; }
    if (s < far) { far = s; m.far = raw; m.ms = t - m.t; }
    look(l, w, raw, t);
    if (s - far > .6 * (base - far)) {
      const a = base - far, ok = t - (me.prev || -1e9) > 450; out = false; base = s;
      if (ok) { amps.push(a); if (amps.length > 7) amps.shift(); me.n++; me.prev = me.last = t; judge(t); return true; }
    } else if (t - t0 > 15000) { out = false; base = s; }
    return false;
  };
}

/* Chronomètre des figures tenues : le temps ne tourne que si la posture est bonne.
   Il ne sait pas dire si les fesses ou les pieds frôlent le sol : en L-sit, c'est à la personne d'être honnête.
   Les équilibres tête en bas ne sont pas proposés (le modèle de posture les suit mal), ni la planche libre, trop proche d'une position de pompe vue par la caméra. */
const HOLD = (() => { const o = {}, add = (ids, k) => ids.split(' ').forEach(i => o[i] = k); add('plank pl_lean plank_reach side_plank', 'line'); add('hang', 'hang'); add('hang_l', 'hangl'); add('lsit_tuck lsit_one lsit', 'lsit'); add('fl_tuck fl_adv fl_one front_lever bl_tuck bl_adv back_lever', 'lever'); add('wall_sit', 'chair'); return o; })();
function HoldTimer(id) {
  const kind = HOLD[id], me = this; let acc = null, tp = 0, good = null, lost = null;
  me.n = 0; me.ready = false; me.last = null; me.why = 'nobody'; me.bad = []; me.tip = null; me.gone = false;
  const ang = (a, b, c) => { const u = [a.x - b.x, a.y - b.y, a.z - b.z], v = [c.x - b.x, c.y - b.y, c.z - b.z], d = Math.hypot(...u) * Math.hypot(...v) || 1; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / d))) * 57.3; };
  const mid = (l, a, b) => ({ x: (l[a].x + l[b].x) / 2, y: (l[a].y + l[b].y) / 2 });
  /* null si la posture est tenue, sinon la raison */
  function check(l, w) {
    const vis = [0, 1].map(i => Math.min(l[11 + i].v, l[23 + i].v)), i = vis[0] > vis[1] ? 0 : 1; if (vis[i] < .5) return 'hidden';
    const s = mid(l, 11, 12), h = mid(l, 23, 24), T = Math.hypot(s.x - h.x, s.y - h.y) || 1, flat = Math.atan2(Math.abs(s.y - h.y), Math.abs(s.x - h.x)) * 57.3;   // 0 = buste à l'horizontale
    const A = l[27 + i], H = l[23 + i], Sh = l[11 + i], W = l[15 + i], hip = ang(w[11 + i], w[23 + i], w[25 + i]), knee = ang(w[23 + i], w[25 + i], w[27 + i]), knee2 = ang(w[24 - i], w[26 - i], w[28 - i]);
    if (kind !== 'hang' && A.v < .35) return 'feet';
    const up = (Sh.y - W.y) / T;   // mains au-dessus des épaules : positif
    if (kind === 'hang' || kind === 'hangl') return up < .4 ? 'bar' : flat < 50 ? 'still' : kind === 'hangl' && !(hip > 55 && hip < 130 && knee > 130) ? 'legs' : null;
    if (kind === 'chair') return flat < 60 ? 'chest' : knee > 125 ? 'deep' : knee < 55 ? 'still' : null;
    if (kind === 'lever') return up < .4 ? 'bar' : flat > 32 ? 'level' : null;
    if (kind === 'lsit') return flat < 55 || up > -.3 ? 'still' : !(hip > 45 && hip < 130) || (A.y - W.y) / T > .2 || (id === 'lsit' && Math.min(knee, knee2) < 135) || (id === 'lsit_one' && Math.max(knee, knee2) < 135) ? 'legs' : null;
    if (flat > 42) return 'down';
    const k = (H.x - Sh.x) / ((A.x - Sh.x) || 1), sag = Math.atan2(H.y - (Sh.y + (A.y - Sh.y) * k), Math.hypot(A.x - Sh.x, A.y - Sh.y) / 2) * 114.6;
    return sag > 24 ? 'hipup' : sag < -36 ? 'hipdown' : null;
  }
  me.feed = (t, l, w) => {
    const why = !l || !w ? 'nobody' : check(l, w), dt = Math.min(400, t - (tp || t)); tp = t; if (acc == null) acc = me.n * 1000;
    if (why) { if (lost == null) lost = t; if (t - lost > 500) { me.ready = false; me.why = why; good = null; } me.gone = me.n > 0 && t - lost > 2500; return false; }
    lost = null; me.gone = false; me.why = null; if (good == null) good = t;
    if (!me.ready) { if (t - good < 500) return false; me.ready = true; }
    acc += dt; me.last = t; const n = Math.floor(acc / 1000); if (n > me.n) { me.n = n; return true; } return false;
  };
}
