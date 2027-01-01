'use strict';
/* Personnage articulé : chaque mouvement est une suite de poses, les coudes et genoux sont calculés.
   Repère : x vers la droite, y vers le haut, sol à y = 0.
   h hanche, t inclinaison du buste (0 = debout, 90 = tête à droite), H main proche/lointaine, A cheville proche/lointaine.
   Une main notée {x,y} est relative à l'épaule. */
const Fig = (() => {
  const L = { thigh: 44, shin: 44, torso: 52, arm: 30, fore: 28 };
  const s = (x, y) => ({ x, y });
  const P = (h, t, H1, H2, A1, A2, o) => ({ h, t, H: [H1, H2], A: [A1, A2], ...o });
  const up = s(4, -62), stand = [[-3, 6], [7, 6]];
  const st = (H1, H2, o) => P([0, 92], 0, H1, H2 || H1, ...stand, o);
  const sq = (H1, H2, o) => P([-26, 50], 34, H1, H2 || H1, ...stand, o);
  const chair = x => ({ k: 'chair', x }), F = 'floor';
  const top = (o) => P([-6.3, 42.7], 68, [46, 4], [46, 4], [-88, 10], [-88, 10], { toe: 1, ...o });
  // d : durée d'un cycle ; f : poses avec leur instant (0 à 1) ; p : accessoires ; b : objet tenu
  const M = {
    squat_bw: { d: 3, f: [st(up), sq(s(54, -2))] },
    split_squat: { d: 3, f: [P([0, 82], 0, s(6, -40), s(6, -40), [34, 6], [-38, 12], { heel: 1 }), P([-2, 50], 4, s(6, -40), s(6, -40), [34, 6], [-38, 12], { heel: 1 })] },
    bulgarian: { d: 3, p: [chair(-66)], f: [P([0, 84], 4, s(6, -40), s(6, -40), [22, 6], [-56, 52], { heel: 1 }), P([-6, 54], 14, s(6, -40), s(6, -40), [22, 6], [-56, 52], { heel: 1 })] },
    goblet: { d: 3, b: 'db1', f: [st(s(19, -12)), sq(s(19, -12))] },
    back_squat: { d: 3.4, b: 'back', f: [st(s(2, -4)), sq(s(2, -4))] },
    bridge: { d: 2.8, f: [P([0, 15], -90, [5, 6], [5, 6], [46, 6], [52, 6]), P([-7, 41], -120, [5, 6], [5, 6], [46, 6], [52, 6])] },
    bridge_sl: { d: 2.8, f: [P([0, 15], -90, [5, 6], [5, 6], [46, 6], [80, 38]), P([-7, 41], -120, [5, 6], [5, 6], [46, 6], [66, 82])] },
    rdl_db: { d: 3.4, b: 'db', f: [st(s(8, -54)), P([-24, 86], 68, s(-2, -55), s(-2, -55), ...stand)] },
    deadlift: { d: 3.2, b: 'bar', f: [P([-32, 58], 52, [14, 24], [14, 24], ...stand), st(s(12, -54))] },
    push_knee: { d: 2.6, f: [P([-13.5, 30.6], 56, [33, 4], [33, 4], [-72, 44], [-74, 42]), P([-6.5, 12.4], 82, [36, 4], [36, 4], [-72, 42], [-74, 40])] },
    pushup: { d: 2.4, f: [top(), P([-.3, 17.5], 85, [46, 4], [46, 4], [-88, 10], [-88, 10], { toe: 1 })] },
    push_decline: { d: 2.6, p: [chair(-92)], f: [P([-.2, 59], 87, [48, 4], [48, 4], [-88, 54], [-88, 54], { toe: 1 }), P([-2, 35], 102, [48, 4], [48, 4], [-88, 54], [-88, 54], { toe: 1 })] },
    floor_press: { d: 2.6, b: 'db', f: [P([0, 15], -90, [-48, 34], [-48, 34], [46, 6], [52, 6]), P([0, 15], -90, [-52, 67], [-52, 67], [46, 6], [52, 6])] },
    bench: { d: 2.8, b: 'bar', p: [{ k: 'bench' }], f: [P([0, 48], -90, [-46, 63], [-46, 63], [44, 6], [50, 6]), P([0, 48], -90, [-52, 104], [-52, 104], [44, 6], [50, 6])] },
    pike: { d: 2.6, f: [P([-6, 87], 146, [50, 4], [50, 4], [-44, 8], [-44, 8], { toe: 1 }), P([2, 76], 160, [50, 4], [50, 4], [-44, 8], [-44, 8], { toe: 1 })] },
    pike_high: { d: 2.6, p: [chair(-76)], f: [P([-8, 112], 170, [16, 4], [16, 4], [-68, 54], [-68, 54], { toe: 1 }), P([-6, 90], 170, [16, 4], [16, 4], [-68, 54], [-68, 54], { toe: 1 })] },
    press_db: { d: 2.8, b: 'db', f: [st(s(12, 6)), st(s(2, 57))] },
    press_bb: { d: 2.8, b: 'bar', f: [st(s(16, 2)), st(s(2, 57))] },
    row_towel: { d: 2.8, f: [P([0, 12], 90, [106, 14], [106, 14], [-86, 10], [-86, 10], { toe: 2 }), P([0, 12], 76, [34, 27], [34, 27], [-86, 14], [-86, 14], { toe: 2 })] },
    row_band: { d: 2.4, b: 'band', p: [{ k: 'post', x: 112, y: 134 }], f: [st(s(50, -8)), st(s(8, -20))] },
    row_db: { d: 2.4, b: 'db1', p: [{ k: 'chair', x: 48, r: 1 }], f: [P([-22, 84], 72, s(-4, -55), [44, 52], [-14, 6], [2, 6]), P([-22, 84], 72, s(-22, -14), [44, 52], [-14, 6], [2, 6])] },
    row_bb: { d: 2.6, b: 'bar', f: [P([-24, 82], 60, s(-2, -54), s(-2, -54), ...stand), P([-24, 82], 60, s(-20, -20), s(-20, -20), ...stand)] },
    pulldown_band: { d: 2.6, b: 'band', p: [{ k: 'post', x: 30, y: 196 }], f: [P([0, 50], 0, s(16, 53), s(16, 53), [-44, 8], [-44, 8], { toe: 2 }), P([0, 50], -4, s(16, 2), s(16, 2), [-44, 8], [-44, 8], { toe: 2 })] },
    negative: { d: 5, p: [{ k: 'pull' }, chair(-44)], f: [[0, P([-6, 116], -6, [6, 194], [6, 194], [-18, 34], [-14, 34])], [.75, P([0, 85], 0, [6, 194], [6, 194], [-16, 16], [-12, 16])], [1, P([-6, 116], -6, [6, 194], [6, 194], [-18, 34], [-14, 34])]] },
    pullup: { d: 3, p: [{ k: 'pull' }], f: [P([0, 85], 0, [6, 194], [6, 194], [-22, 14], [-18, 14]), P([-6, 116], -6, [6, 194], [6, 194], [-28, 42], [-24, 42])] },
    swimmer: { d: 3.4, f: [P([0, 12], 84, [106, 20], [106, 20], [-86, 12], [-86, 12], { toe: 2 }), P([0, 12], 80, [70, 54], [70, 54], [-86, 12], [-86, 12], { toe: 2 }), P([0, 12], 80, [-2, 32], [-2, 32], [-86, 12], [-86, 12], { toe: 2 })] },
    plank: { d: 4, f: [P([-1.3, 25], 80, [78, 4], [78, 4], [-88, 10], [-88, 10], { toe: 1 }), P([-1.3, 26.5], 79, [78, 4], [78, 4], [-88, 10], [-88, 10], { toe: 1 })] },
    plank_reach: { d: 2.6, f: [top(), top({ H: [s(8, -8), [46, 4]] }), top(), top({ H: [[46, 4], s(8, -8)] })] },
    side_plank: { d: 4, f: [P([-1.3, 25], 80, [78, 4], s(0, 57), [-88, 8], [-88, 12]), P([-1.3, 28], 78, [78, 4], s(0, 57), [-88, 8], [-88, 12])] },
    deadbug: { d: 4, f: [P([0, 15], -90, [-52, 68], [-52, 68], [43, 57], [43, 57]), P([0, 15], -90, [-52, 68], [-104, 28], [84, 20], [43, 57]), P([0, 15], -90, [-52, 68], [-52, 68], [43, 57], [43, 57]), P([0, 15], -90, [-104, 28], [-52, 68], [43, 57], [84, 20])] },
    jump_squat: { d: 1.8, f: [[0, sq(s(-26, -44))], [.3, sq(s(-26, -44))], [.55, P([0, 120], 4, s(10, 50), s(10, 50), [-8, 34], [0, 34], { point: 1 })], [.85, st(s(10, -40))], [1, sq(s(-26, -44))]] },
    push_press: { d: 2.2, b: 'db', f: [[0, st(s(12, 6))], [.25, P([-6, 82], 2, s(12, 6), s(12, 6), ...stand)], [.45, st(s(2, 57))], [.7, st(s(2, 57))], [1, st(s(12, 6))]] },
    broad_jump: { d: 2.6, f: [[0, P([-76, 50], 36, s(-28, -44), s(-28, -44), [-52, 6], [-44, 6])], [.25, P([-76, 50], 36, s(-28, -44), s(-28, -44), [-52, 6], [-44, 6])], [.42, P([-6, 104], 22, s(40, 30), s(40, 30), [-28, 34], [-20, 34], { point: 1 })], [.6, P([34, 52], 34, s(50, -6), s(50, -6), [56, 6], [64, 6])], [.85, P([56, 92], 0, up, up, [54, 6], [62, 6])], [1, P([56, 92], 0, up, up, [54, 6], [62, 6])]] },
    fast_bridge: { d: 2.4, f: [[0, P([0, 15], -90, [5, 6], [5, 6], [46, 6], [52, 6])], [.2, P([-7, 41], -120, [5, 6], [5, 6], [46, 6], [52, 6])], [1, P([0, 15], -90, [5, 6], [5, 6], [46, 6], [52, 6])]] },
    chin_tuck: { d: 3, z: 2, f: [st(up, up, { hx: 9 }), st(up, up, { hx: -3 })] },
    wall_slide: { d: 3.2, p: [{ k: 'wall', x: -16 }], f: [st(s(6, 24)), st(s(2, 57))] },
    clamshell: { d: 3, f: [P([0, 15], -90, [-84, 8], [-20, 6], [86, 16], [86, 8]), P([0, 15], -90, [-84, 8], [-20, 6], [70, 58], [86, 8])] },
    birddog: { d: 3.6, f: [P([0, 50], 88, [54, 4], [54, 4], [-44, 8], [-44, 8], { toe: 2 }), P([0, 50], 88, [54, 4], [106, 62], [-84, 54], [-44, 8], { toe: 2 }), P([0, 50], 88, [54, 4], [54, 4], [-44, 8], [-44, 8], { toe: 2 }), P([0, 50], 88, [106, 62], [54, 4], [-44, 8], [-84, 54], { toe: 2 })] },
    // version 3
    lunge_db: { d: 3, b: 'db', f: [P([0, 82], 0, s(4, -55), s(4, -55), [34, 6], [-38, 12], { heel: 1 }), P([-2, 50], 4, s(4, -55), s(4, -55), [34, 6], [-38, 12], { heel: 1 })] },
    front_squat: { d: 3.4, b: 'bar', f: [st(s(15, 1)), P([-22, 48], 22, s(15, 1), s(15, 1), ...stand)] },
    step_up: { d: 3, p: [{ k: 'box', x: 34, h: 28 }], f: [P([-10, 90], 10, s(6, -40), s(6, -40), [28, 34], [-14, 6]), P([26, 120], 0, s(6, -44), s(6, -44), [28, 34], [20, 40])] },
    wall_sit: { d: 4, p: [{ k: 'wall', x: -34 }], f: [P([-20, 52], 0, s(40, -44), s(40, -44), [24, 6], [30, 6]), P([-20, 51], 0, s(40, -44), s(40, -44), [24, 6], [30, 6], { br: 1 })] },
    hip_thrust: { d: 2.8, b: 'hip', p: [{ k: 'seat', x: -56, h: 34 }], f: [P([-6, 20], -58, s(30, -28), s(30, -28), [44, 6], [50, 6]), P([0, 48], -92, s(46, -2), s(46, -2), [44, 6], [50, 6])] },
    rdl_sl: { d: 3.4, b: 'db1', f: [P([0, 92], 0, s(6, -55), s(-8, -50), [0, 6], [-6, 12]), P([-4, 90], 76, s(-2, -55), s(-10, -52), [0, 6], [-88, 104], { toe: 0 })] },
    back_ext: { d: 2.8, f: [P([0, 12], 88, s(-50, 8), s(-50, 8), [-86, 10], [-86, 10], { toe: 2 }), P([0, 12], 68, s(-48, -10), s(-48, -10), [-86, 10], [-86, 10], { toe: 2 })] },
    push_close: { d: 2.4, f: [top({ H: [[38, 4], [38, 4]] }), P([-.3, 17.5], 85, [38, 4], [38, 4], [-88, 10], [-88, 10], { toe: 1 })] },
    press_band: { d: 2.4, b: 'band', p: [{ k: 'post', x: -104, y: 130 }], f: [P([-2, 90], 4, s(14, -6), s(14, -6), [-20, 8], [16, 6]), P([-2, 90], 6, s(54, -2), s(54, -2), [-20, 8], [16, 6])] },
    lateral_raise: { d: 2.8, front: 1, b: 'db', f: [P([0, 93], 0, s(-20, -52), s(20, -52), [-9, 6], [9, 6]), P([0, 93], 0, s(-68, -2), s(68, -2), [-9, 6], [9, 6])] },
    face_pull: { d: 2.4, b: 'band', p: [{ k: 'post', x: 112, y: 160 }], f: [st(s(52, 8)), st(s(14, 20))] },
    chinup: { d: 3, p: [{ k: 'pull' }], f: [P([0, 85], 0, [8, 194], [8, 194], [-22, 14], [-18, 14]), P([-12, 118], -10, [8, 194], [8, 194], [-30, 42], [-26, 42])] },
    pullover_db: { d: 3, b: 'db1', f: [P([0, 15], -90, [-54, 68], [-54, 68], [46, 6], [52, 6]), P([0, 15], -90, [-104, 32], [-104, 32], [46, 6], [52, 6])] },
    curl_db: { d: 2.4, b: 'db', f: [st(s(8, -56)), st(s(22, -6))] },
    curl_bb: { d: 2.4, b: 'bar', f: [st(s(12, -54)), st(s(24, -6))] },
    curl_band: { d: 2.4, b: 'foot', f: [st(s(10, -54)), st(s(22, -6))] },
    tri_db: { d: 2.6, b: 'db1', f: [st(s(-20, 24)), st(s(0, 57))] },
    dips: { d: 2.6, p: [{ k: 'seat', x: -38, h: 44 }], f: [P([-6, 50], 0, [-24, 50], [-24, 50], [62, 6], [68, 6], { flat: 1 }), P([0, 28], 0, [-24, 50], [-24, 50], [62, 6], [68, 6], { flat: 1 })] },
    calf: { d: 2, f: [st(up), P([2, 103], 0, up, up, [-1, 17], [9, 17], { toe: 3 })] },
    calf_db: { d: 2.2, b: 'db', f: [st(s(6, -55)), P([2, 103], 0, s(6, -55), s(6, -55), [-1, 17], [9, 17], { toe: 3 })] },
    crunch: { d: 2.4, f: [P([0, 15], -90, s(-2, 16), s(-2, 16), [44, 6], [50, 6]), P([0, 15], -66, s(4, 16), s(4, 16), [44, 6], [50, 6])] },
    leg_raise: { d: 3, f: [P([0, 15], -90, [5, 6], [5, 6], [86, 16], [86, 12], { flat: 1 }), P([0, 15], -90, [5, 6], [5, 6], [14, 102], [20, 101])] },
    hollow: { d: 4, f: [P([0, 14], -76, [-106, 44], [-106, 44], [84, 30], [84, 26], { flat: 1 }), P([0, 14], -74, [-105, 47], [-105, 47], [84, 33], [84, 29], { flat: 1, br: 1 })] },
    knee_hang: { d: 2.6, p: [{ k: 'pull' }], f: [P([0, 85], 0, [6, 194], [6, 194], [-6, 2], [-2, 2], { point: 1 }), P([-6, 86], -8, [6, 194], [6, 194], [34, 74], [38, 72])] },
    // intervalles
    h0: { d: .8, f: [P([0, 95], 4, s(18, -22), s(-18, -38), [4, 50], [0, 8], { point: 1 }), P([0, 95], 4, s(-18, -38), s(18, -22), [0, 8], [4, 50], { point: 1 })] },
    h1: { d: .9, f: [top({ h: [-6, 46], A: [[-88, 10], [-14, 12]] }), top({ h: [-6, 46], A: [[-14, 12], [-88, 10]] })] },
    h2: { d: 1.6, f: [st(up), sq(s(54, -2))] },
    h3: { d: 3.6, f: [[0, st(up)], [.18, P([-22, 36], 62, [36, 4], [36, 4], ...stand)], [.36, P([-6.3, 42.7], 68, [46, 4], [46, 4], [-88, 10], [-88, 10], { toe: 1 })], [.5, P([-6.3, 42.7], 68, [46, 4], [46, 4], [-88, 10], [-88, 10], { toe: 1 })], [.66, P([-22, 36], 62, [36, 4], [36, 4], ...stand)], [.82, P([0, 116], 2, s(8, 54), s(8, 54), [-4, 30], [4, 30], { point: 1 })], [1, st(up)]] },
    h4: { d: 3, f: [st(s(6, -40)), P([-2, 50], 4, s(6, -40), s(6, -40), [34, 6], [-38, 12], { heel: 1 }), st(s(6, -40)), P([-2, 50], 4, s(6, -40), s(6, -40), [-38, 12], [34, 6], { heel: 2 })] },
    h5: { d: 1, front: 1, f: [P([0, 93], 0, s(-20, -50), s(20, -50), [-7, 6], [7, 6]), P([0, 93], 0, s(-26, 48), s(26, 48), [-34, 12], [34, 12])] },
    h6: { d: 1.2, f: [P([-4, 86], 8, s(16, 4), s(20, 8), [-22, 6], [20, 6]), P([0, 86], 14, s(56, 8), s(16, 4), [-22, 6], [20, 6]), P([-4, 86], 8, s(16, 4), s(20, 8), [-22, 6], [20, 6]), P([0, 86], 12, s(16, 4), s(56, 8), [-22, 6], [20, 6])] },
    h7: { d: 1.4, front: 1, f: [P([-34, 74], 0, s(-16, -34), s(16, -34), [-64, 6], [-8, 6]), P([-12, 80], 0, s(-16, -34), s(16, -34), [-22, 6], [2, 6]), P([28, 74], 0, s(-16, -34), s(16, -34), [4, 6], [58, 6]), P([6, 80], 0, s(-16, -34), s(16, -34), [-6, 6], [18, 6])] },
    w0: { d: 1.4, f: [P([0, 93], 2, s(-24, -46), s(26, -40), [10, 40], [0, 6]), P([0, 93], 2, s(26, -40), s(-24, -46), [0, 6], [10, 40])] },
    w1: { d: 3, f: [P([8, 90], -5, s(40, 36), s(-40, -34), ...stand), P([0, 91], 0, s(0, 56), s(0, -56), ...stand), P([-8, 90], 5, s(-40, 30), s(40, -30), ...stand), P([0, 91], 0, s(0, -56), s(0, 56), ...stand)] },
    w2: { d: 4, f: [st(up), sq(s(54, -2))] },
    w3: { d: 3.4, f: [P([-2, 56], 2, s(50, -4), s(50, -4), [34, 6], [-38, 12], { heel: 1 }), P([-2, 56], 0, s(-46, -6), s(42, -2), [34, 6], [-38, 12], { heel: 1 })] },
    run: { d: .72, f: [P([0, 90], 10, s(-24, -30), s(26, -20), [32, 14], [-52, 34], { point: 1 }), P([0, 94], 10, s(2, -44), s(2, -44), [-8, 8], [-14, 48]), P([0, 90], 10, s(26, -20), s(-24, -30), [-52, 34], [32, 14], { point: 1 }), P([0, 94], 10, s(2, -44), s(2, -44), [-14, 48], [-8, 8])] },
    easy: { d: 1.5, f: [P([0, 91], 3, s(-20, -48), s(24, -44), [26, 7], [-26, 10]), P([0, 93], 3, s(3, -54), s(3, -54), [0, 6], [-8, 16]), P([0, 91], 3, s(24, -44), s(-20, -48), [-26, 10], [26, 7]), P([0, 93], 3, s(3, -54), s(3, -54), [-8, 16], [0, 6])] },
    rest: { d: 4, f: [P([0, 92], 3, s(-6, -44), s(-2, -44), ...stand), P([0, 92], 0, s(-6, -44), s(-2, -44), ...stand, { br: 1 })] }
  };
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  function solve(q) {
    const r = q.t * Math.PI / 180, sh = [q.h[0] + Math.sin(r) * L.torso, q.h[1] + Math.cos(r) * L.torso];
    const abs = m => Array.isArray(m) ? m : [sh[0] + m.x, sh[1] + m.y];
    return { ...q, sh, r, H: q.H.map(abs) };
  }
  function mix(a, b, k) {
    const v = (x, y) => [lerp(x[0], y[0], k), lerp(x[1], y[1], k)], t = lerp(a.t, b.t, k), h = v(a.h, b.h);
    const o = solve({ h, t, H: [[0, 0], [0, 0]], A: [v(a.A[0], b.A[0]), v(a.A[1], b.A[1])], hx: lerp(a.hx || 0, b.hx || 0, k), br: lerp(a.br || 0, b.br || 0, k), rd: lerp(a.rd || 0, b.rd || 0, k), toe: a.toe, heel: k < .5 ? a.heel : b.heel, point: k < .5 ? a.point : b.point, flat: a.flat });
    // main : fixe si elle est posée des deux côtés, sinon elle suit l'épaule
    o.H = [0, 1].map(i => { const p = a.H[i], q2 = b.H[i]; if (Array.isArray(p) && Array.isArray(q2)) return v(p, q2); const A = solve(a), B = solve(b), ra = [A.H[i][0] - A.sh[0], A.H[i][1] - A.sh[1]], rb = [B.H[i][0] - B.sh[0], B.H[i][1] - B.sh[1]], w = v(ra, rb); return [o.sh[0] + w[0], o.sh[1] + w[1]]; });
    return o;
  }
  function at(m, time) {
    let f = m.f; if (!Array.isArray(f[0])) f = [...f, f[0]].map((p, i) => [i / f.length, p]);
    const u = (time / m.d) % 1; let i = 0; while (i < f.length - 2 && u >= f[i + 1][0]) i++;
    return mix(f[i][1], f[i + 1][1], ease(Math.min(1, (u - f[i][0]) / (f[i + 1][0] - f[i][0]))));
  }
  /* Erreur fréquente : la même animation, avec le défaut. */
  const mv = (p, o) => ({ ...p, ...o }), half = (a, b, k) => { const H = [0, 1].map(i => { const x = a.H[i], y = b.H[i]; if (Array.isArray(x) && Array.isArray(y)) return [lerp(x[0], y[0], k), lerp(x[1], y[1], k)]; const A = solve(a), B = solve(b), q = solve({ h: [lerp(a.h[0], b.h[0], k), lerp(a.h[1], b.h[1], k)], t: lerp(a.t, b.t, k), H: [[0, 0], [0, 0]], A: a.A }); return [q.sh[0] + lerp(A.H[i][0] - A.sh[0], B.H[i][0] - B.sh[0], k), q.sh[1] + lerp(A.H[i][1] - A.sh[1], B.H[i][1] - B.sh[1], k)]; }); return { ...b, h: [lerp(a.h[0], b.h[0], k), lerp(a.h[1], b.h[1], k)], t: lerp(a.t, b.t, k), A: [0, 1].map(i => [lerp(a.A[i][0], b.A[i][0], k), lerp(a.A[i][1], b.A[i][1], k)]), H }; };
  const BAD = {
    lean: f => [f[0], mv(f[1], { h: [f[1].h[0] - 6, f[1].h[1] + 6], t: f[1].t + 34 })],
    half: f => [f[0], half(f[0], f[1], .42)],
    tall: f => f.map(p => mv(p, { h: [p.h[0] + 2, p.h[1] + 20] })),
    low: f => [half(f[0], f[1], .58), f[1]],
    sag: f => f.map(p => mv(p, { h: [p.h[0] + 3, Math.max(13, p.h[1] - 15)], t: p.t - 15 })),
    round: f => f.map(p => p.t > 30 ? mv(p, { rd: 13, hx: -3, t: p.t + 6 }) : p),
    swing: f => [mv(f[0], { h: [f[0].h[0], f[0].h[1]], t: f[0].t + 12 }), mv(f[1], { h: [f[1].h[0] + 7, f[1].h[1] - 1], t: f[1].t - 20 })],
    arch: f => f.map((p, i) => i ? mv(p, { h: [p.h[0] + 9, p.h[1] - 1], t: p.t - 19 }) : p),
    high: f => [f[0], mv(f[1], { H: [s(-50, 42), s(50, 42)] })]
  };
  function bad(id, kind) { const k = 'x_' + id, m = M[id]; if (!M[k] && m && BAD[kind]) { const f = Array.isArray(m.f[0]) ? [m.f[0][1], m.f.reduce((a, b) => Math.abs(b[0] - .45) < Math.abs(a[0] - .45) ? b : a)[1]] : m.f.slice(0, 2); M[k] = { ...m, f: BAD[kind](f) }; } return M[k] ? k : null; }
  function ik(a, b, l1, l2, sgn) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(l1 + l2 - .01, Math.max(Math.abs(l1 - l2) + .01, Math.hypot(dx, dy))), n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n;
    const c = (l1 * l1 + d * d - l2 * l2) / (2 * d), e = Math.sqrt(Math.max(0, l1 * l1 - c * c)) * sgn;
    return [[a[0] + ux * c - uy * e, a[1] + uy * c + ux * e], [a[0] + ux * d, a[1] + uy * d]];
  }
  const PL = ['#C4202B', '#17479E', '#F5B700'];
  // Quatre coachs : coiffure, carrure et tenue
  const WHO = { awa: {}, kofi: { hair: 'short', broad: 1.1, band: 0 }, zina: { hair: 'hijab', long: 1 }, sena: { hair: 'braids', body: 1.24 } };
  const SKIN = [['#F0C29B', '#D39E75'], ['#B97A4B', '#945C35'], ['#8A5233', '#6B3D25'], ['#54301F', '#3B2015']];
  let who = 'awa', tone = 2;
  function draw(cv, id, time, opt = {}) {
    const m = M[id] || M.rest, dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth || cv.width, Hh = cv.clientHeight || cv.height;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); }
    const g = cv.getContext('2d'), z = m.z || 1, k = Math.min(W / 232, Hh / 222) * dpr * z;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(k, 0, 0, -k, cv.width / 2, z > 1 ? cv.height + 78 * k : cv.height - 12 * k);
    const X = WHO[opt.who || who] || {}, bf = X.body || 1, sk0 = SKIN[opt.tone != null ? opt.tone : tone];
    const c = Object.assign({ skin: sk0[0], skin2: sk0[1], hair: '#1D1512', top: '#2F66C4', top2: '#234F9B', pant: '#26313D', pant2: '#1A232C', shoe: '#FFFFFF', shoe2: '#CBD3DA', gear: '#77838E', floor: 'rgba(120,132,144,.35)', veil: '#8FA9CF', veil2: '#7590B8' }, opt.c);
    const q = at(m, time), leg = m.front ? [-1, 1] : [1, 1];
    const cap = (a, b, ra, rb, col) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]); g.fillStyle = col; g.beginPath(); g.arc(a[0], a[1], ra, an + Math.PI / 2, an - Math.PI / 2); g.arc(b[0], b[1], rb, an - Math.PI / 2, an + Math.PI / 2); g.closePath(); g.fill(); };
    const ln = (a, b, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    // sol et accessoires
    ln([-112, -2], [112, -2], 3, c.floor);
    (m.p || []).forEach(p => {
      if (p.k === 'chair') { const x = p.x; ln([x - 15, 0], [x - 15, p.r ? 46 : 92], 5, c.gear); if (p.r) ln([x + 15, 46], [x + 15, 92], 5, c.gear); ln([x + 15, 0], [x + 15, 44], 5, c.gear); ln([x - 16, 44], [x + 17, 44], 7, c.gear); }
      if (p.k === 'box') { g.fillStyle = c.gear; g.beginPath(); g.roundRect(p.x - 22, 0, 44, p.h, 4); g.fill(); }
      if (p.k === 'seat') { ln([p.x - 18, p.h], [p.x + 16, p.h], 8, c.gear); ln([p.x - 15, 0], [p.x - 15, p.h], 5, c.gear); ln([p.x + 13, 0], [p.x + 13, p.h], 5, c.gear); }
      if (p.k === 'bench') { ln([-78, 33], [16, 33], 9, c.gear); ln([-66, 0], [-66, 30], 6, c.gear); ln([4, 0], [4, 30], 6, c.gear); }
      if (p.k === 'pull') { ln([-60, 196], [70, 196], 6, c.gear); }
      if (p.k === 'wall') { ln([p.x, 0], [p.x, 204], 7, c.gear); }
      if (p.k === 'post') { g.fillStyle = c.gear; g.beginPath(); g.arc(p.x, p.y, 6, 0, 7); g.fill(); }
    });
    const post = (m.p || []).find(p => p.k === 'post');
    const hip = q.h, sh = q.sh, ax = [Math.sin(q.r), Math.cos(q.r)], fw = [Math.cos(q.r), -Math.sin(q.r)], off = m.front ? 7 : 0;
    const hipN = i => m.front ? [hip[0] + (i ? off : -off), hip[1]] : hip, shN = i => m.front ? [sh[0] + (i ? 15 : -15), sh[1] - 4] : [sh[0] - ax[0] * 5, sh[1] - ax[1] * 5];
    function legD(i) {
      const [kn, an] = ik(hipN(i), q.A[i], L.thigh, L.shin, leg[i]), far = i === 1 && !m.front, sk = far ? c.skin2 : c.skin, pt = far ? c.pant2 : c.pant;
      cap(kn, an, 7.5 * bf, 5, X.long ? pt : sk); cap(hipN(i), kn, 11.5 * bf, 8 * bf, pt); cap(kn, [lerp(kn[0], an[0], .2), lerp(kn[1], an[1], .2)], 8 * bf, 7.4 * bf, pt);
      let d = [1, 0]; const shin = [an[0] - kn[0], an[1] - kn[1]], n = Math.hypot(...shin) || 1, perp = [-shin[1] / n, shin[0] / n];
      if (m.front) d = [i ? .5 : -.5, -.25]; else if (q.toe === 1) d = [.25, -.9]; else if (q.toe === 3) d = [.8, -.75]; else if (q.toe === 2 || (q.heel && ((q.heel === 1) === (i === 1)))) d = q.toe === 2 ? [-.95, -.2] : [.7, -.65]; else if (q.flat) d = [.9, .2]; else if (an[1] > 14) d = q.point ? [perp[0] * .6 + shin[0] / n * .7, perp[1] * .6 + shin[1] / n * .7] : perp;
      const sc = far ? c.shoe2 : c.shoe, hl = [an[0] - d[0] * 3, an[1] - d[1] * 3];
      cap(hl, [an[0] + d[0] * 13, an[1] + d[1] * 13], 5.6, 4.2, sc);
    }
    function armD(i) {
      const [el, ha] = ik(shN(i), q.H[i], L.arm, L.fore, m.front ? (q.H[i][1] < shN(i)[1] ? -1 : 1) * (i ? -1 : 1) : -1), far = i === 1 && !m.front;
      const sv = X.long ? (far ? c.top2 : c.top) : (far ? c.skin2 : c.skin); cap(el, ha, 5.4 * bf, 4.2, sv); cap(shN(i), el, 7.6 * bf, 5.8 * bf, sv);
      const sl = [lerp(shN(i)[0], el[0], .42), lerp(shN(i)[1], el[1], .42)]; cap(shN(i), sl, 9 * (X.broad || 1) * bf, 8 * bf, far ? c.top2 : c.top);
      g.fillStyle = far ? c.skin2 : c.skin; g.beginPath(); g.arc(ha[0], ha[1], 5, 0, 7); g.fill();
      return ha;
    }
    const db = h => { cap([h[0] - 9, h[1]], [h[0] + 9, h[1]], 2.4, 2.4, c.gear); [-1, 1].forEach(e => { g.fillStyle = PL[1]; g.beginPath(); g.roundRect(h[0] + e * 11 - 4, h[1] - 9, 8, 18, 2.5); g.fill(); }); };
    const disc = h => { g.fillStyle = PL[0]; g.beginPath(); g.arc(h[0], h[1], 23, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2.5; g.beginPath(); g.arc(h[0], h[1], 16, 0, 7); g.stroke(); g.fillStyle = '#DDE3E8'; g.beginPath(); g.arc(h[0], h[1], 5, 0, 7); g.fill(); };
    const fh = armD(1); if (m.b === 'db') db(fh);
    if (m.b === 'band' && post) ln([post.x, post.y], fh, 2.5, PL[2]);
    if (m.b === 'foot') ln([7, 3], fh, 2.5, PL[2]);
    legD(1);
    // tête et cou
    const nk = [sh[0] + ax[0] * 2, sh[1] + ax[1] * 2], hd = [sh[0] + ax[0] * 25 + fw[0] * ((q.hx || 0) + (m.front ? 0 : 2)), sh[1] + ax[1] * 25 + fw[1] * ((q.hx || 0) + (m.front ? 0 : 2))];
    cap(nk, [lerp(nk[0], hd[0], .6), lerp(nk[1], hd[1], .6)], 6, 5.5, c.skin2);
    const arc = (p, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); };
    if (m.front) {
      if (X.hair === 'hijab') { arc([hd[0], hd[1]], 15, c.veil); cap([hd[0], hd[1] - 6], [hd[0], hd[1] - 20], 13, 15, c.veil); }
      else { if (X.hair === 'braids') [-11, 11].forEach(x => cap([hd[0] + x, hd[1]], [hd[0] + x * 1.15, hd[1] - 26], 4, 2.6, c.hair)); arc([hd[0], hd[1] + 3], X.hair === 'short' ? 12.5 : 14, c.hair); }
      g.fillStyle = c.skin; g.beginPath(); g.ellipse(hd[0], hd[1] - 1.5, 10.5, 12, 0, 0, 7); g.fill();
    } else {
      const e = (a, b) => [hd[0] + ax[0] * a + fw[0] * b, hd[1] + ax[1] * a + fw[1] * b];
      if (X.hair === 'hijab') { arc(e(1, -2.5), 14, c.veil); cap(e(-5, -6), e(-20, -5), 10, 12, c.veil); arc(e(-.5, 3), 9.6, c.skin); cap(e(-6, 5), e(-2, 11.5), 4, 2.4, c.skin); cap(e(-11, 1), e(-15, 4), 7, 7, c.veil); }
      else {
        if (X.hair === 'braids') [[-9, 0], [-12, -3], [-6, 2]].forEach(([b, o]) => cap(e(0, b), [e(0, b)[0] - fw[0] * 5, e(0, b)[1] - 30 - o], 3.4, 2.2, c.hair));
        if (!X.hair) arc(e(8, -13), 6.5, c.hair);
        arc(e(X.hair === 'short' ? 2.4 : 2.5, -2), X.hair === 'short' ? 12 : 13, c.hair); arc(e(-1, 2), 11, c.skin); cap(e(-6, 4), e(-2, 11.5), 5, 2.4, c.skin); arc(e(-2, -4), 3, c.skin2);
        if (X.band !== 0) cap(e(6.5, -11), e(6.5, 11.5), 1.7, 1.7, c.top);
      }
    }
    legD(0);
    // buste
    const br = 1 + (q.br || 0) * .05, wa = [lerp(hip[0], sh[0], .3), lerp(hip[1], sh[1], .3)], ch = [sh[0] - ax[0] * 9, sh[1] - ax[1] * 9];
    if (m.front) { g.fillStyle = c.top; g.beginPath(); const hw = 19 * (X.broad || 1) * bf; g.roundRect(sh[0] - hw, hip[1], hw * 2, L.torso + 2, 11); g.fill(); cap([hip[0] - 7 * bf, hip[1] + 2], [hip[0] + 7 * bf, hip[1] + 2], 10.5 * bf, 10.5 * bf, c.pant); }
    else if (q.rd) {   // dos rond : le buste se courbe au lieu de rester droit
      const ww = bf > 1 ? 1.34 : 1, at2 = (k, o) => [lerp(hip[0], sh[0], k) - fw[0] * o, lerp(hip[1], sh[1], k) - fw[1] * o], a = at2(.35, q.rd), b = at2(.68, q.rd * 1.05);
      cap(hip, a, 12.5 * ww, 12 * ww, c.top); cap(a, b, 12 * ww, 12.5 * ww, c.top); cap(b, ch, 12.5 * ww, 13 * ww, c.top); cap(hip, [lerp(hip[0], a[0], .25), lerp(hip[1], a[1], .25)], 12.5 * ww, 12.2 * ww, c.pant);
    }
    else { const ww = bf > 1 ? 1.34 : 1; cap(wa, ch, 11.5 * ww, 14 * br * (X.broad || 1) * (bf > 1 ? 1.12 : 1), c.top); cap(hip, wa, 12.5 * ww, 11.5 * ww, c.top); cap(hip, [lerp(hip[0], sh[0], .09), lerp(hip[1], sh[1], .09)], 12.5 * ww, 12.2 * ww, c.pant); }
    if (m.b === 'back') disc([sh[0] - fw[0] * 9 + ax[0] * 1, sh[1] - fw[1] * 9 + ax[1] * 1]);
    if (m.b === 'hip') disc([hip[0] + fw[0] * 16, hip[1] - fw[1] * 0 + 14]);
    const nh = armD(0); if (m.b === 'foot') ln([3, 3], nh, 3, PL[2]);
    if (m.b === 'db' || m.b === 'db1') db(nh); if (m.b === 'bar') disc(nh); if (m.b === 'band' && post) ln([post.x, post.y], nh, 3, PL[2]);
  }
  // Sur un fond coloré, le haut passe en blanc
  const W2 = { top: '#FFFFFF', top2: '#CDD0EA', floor: 'rgba(255,255,255,.5)', gear: '#D9DBF0', veil: '#FFB15C', veil2: '#E08A2C', pant: '#15173A', pant2: '#0C0D26' }, LOOK = { str: W2, hyp: { ...W2, pant: '#14163F' }, aero: W2, work: W2, rest: W2, hiit: { ...W2, pant: '#FF9A2E', pant2: '#C96F12', hair: '#4A332A' }, reh: {}, pow: { top: '#3B3FC4', top2: '#2C2F9A', floor: 'rgba(26,27,58,.35)' }, warm: { top: '#3B3FC4', top2: '#2C2F9A', floor: 'rgba(26,27,58,.35)' } };
  const look = c => ({ c: LOOK[c.dataset.look] || {}, who: c.dataset.who, tone: c.dataset.tone != null ? +c.dataset.tone : null });
  // Une seule boucle pour tous les personnages visibles
  let raf = 0; const t0 = performance.now(), still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop() {
    const a = document.querySelectorAll('canvas[data-fig]'); let live = false;
    a.forEach(c => { if (c.dataset.still != null || still()) { if (!c.dataset.done) { const m = M[c.dataset.fig] || M.rest; draw(c, c.dataset.fig, Array.isArray(m.f[0]) ? m.d * .4 : m.d / m.f.length, look(c)); c.dataset.done = 1; } } else if (!document.hidden) { live = true; if (c.dataset.pause == null || !c.dataset.once) { c.dataset.once = 1; draw(c, c.dataset.fig, (performance.now() - t0) / 1000, look(c)); } } });
    raf = live ? requestAnimationFrame(loop) : 0;
  }
  return { M, bad, draw, look: k => ({ c: LOOK[k] || {} }), set(w, t) { who = WHO[w] ? w : 'awa'; tone = t != null && SKIN[t] ? t : 2; }, WHO, SKIN, start() { cancelAnimationFrame(raf); loop(); }, has: id => !!M[id] };
})();
