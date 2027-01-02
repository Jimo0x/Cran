'use strict';
/* Moteur : programme, surcharge progressive, nutrition, posture. Aucune dépendance à l'interface. */

const GOALS = {
  muscle:   {hyp:.8, str:.2},
  fat:      {hiit:.5, hyp:.5},
  endurance:{aero:.7, hiit:.3},
  strength: {str:.8, hyp:.2},
  power:    {pow:.7, str:.3},
  rehab:    {reh:.8, hyp:.2}
};
// séries, répétitions min/max, RPE visé, repos (s)
const SCHEME = { str:[4,4,6,8,150], hyp:[3,8,12,8,75], pow:[4,3,5,7,120], reh:[2,12,15,6,45] };

const Engine = {
  /* Répartit les jours entre les types de séance, selon le poids de chaque objectif. */
  week(p) {
    if (p.type === 'cali') return Engine.caliWeek(p);
    const score = {};
    let tot = 0;
    for (const g in p.goals) tot += p.goals[g];
    for (const g in p.goals) for (const k in GOALS[g]) {
      let kind = k;
      if (p.caution) kind = { hiit:'aero', pow:'reh', str:'hyp' }[k] || k;
      score[kind] = (score[kind] || 0) + p.goals[g] / tot * GOALS[g][k];
    }
    // type de corps : un peu moins ou un peu plus de cardio quand l'objectif en contient déjà
    const mf = { ecto: .75, endo: 1.3 }[p.morpho] || 1; if (mf !== 1) { let sum = 0; for (const k in score) { if (k === 'hiit' || k === 'aero') score[k] *= mf; sum += score[k]; } for (const k in score) score[k] /= sum || 1; }
    const n = p.days, left = { ...score }, out = [];
    const cap = { hiit: Math.min(3, Math.ceil(n / 2)) }, used = {};
    for (let i = 0; i < n; i++) {
      const k = Object.keys(left).filter(k => !(cap[k] && (used[k] || 0) >= cap[k])).sort((a, b) => left[b] - left[a])[0] || 'hyp';
      out.push(k); used[k] = (used[k] || 0) + 1; left[k] = (left[k] || 0) - 1 / n;
    }
    // des zones choisies demandent des séances de renforcement, même avec un objectif d'endurance
    if (Engine.zones(p).length) { const need = Math.max(1, Math.floor(n / 2)), seg = k => k === 'hiit' || k === 'aero'; while (out.filter(k => !seg(k)).length < need) { const i = out.findIndex(seg), to = p.caution ? 'reh' : 'hyp'; used[out[i]]--; out[i] = to; used[to] = (used[to] || 0) + 1; } }
    // Évite deux séances identiques d'affilée quand c'est possible
    const pool = [...out].sort((a, b) => used[b] - used[a] || a.localeCompare(b)), res = [];
    const cnt = { ...used };
    while (res.length < pool.length) {
      const last = res[res.length - 1];
      const ks = Object.keys(cnt).filter(k => cnt[k] > 0).sort((a, b) => cnt[b] - cnt[a]);
      const k = ks.find(k => k !== last) || ks[0];
      res.push(k); cnt[k]--;
    }
    return res;
  },

  // En salle, tout le matériel est là
  isGym(p) { return p.type !== 'cali' && p.where === 'gym'; },
  gear(p) { return Engine.isGym(p) ? ['mach', 'cable', 'db', 'bb', 'bar', 'para'] : p.type === 'cali' ? (p.place === 'home' ? [] : p.gear || []) : p.equip || []; },
  // En calisthénie : poids du corps, barres et élastique seulement. Ailleurs : pas d'exercice réservé à la calisthénie.
  equipOk(p, e) { const c = p.type === 'cali', g = Engine.isGym(p); if (e.gym && !g) return false; return (e.eq === 'body' || Engine.gear(p).includes(e.eq)) && (!e.req || Engine.gear(p).includes(e.req)) && (c ? !['db', 'bb'].includes(e.eq) : !e.cali || (g && ['dip_bar', 'pull_wide', 'toes_bar'].includes(e.id))); },
  /* En salle : corps entier, haut et bas, ou poussée, tirage et jambes, selon le nombre de séances de renforcement */
  gymSplit(p, n) {
    if (p.caution || n <= 1) return Array(n).fill('full');
    const legs = Engine.zones(p).some(z => ['glutes', 'thighs', 'shape'].includes(z));
    if (legs) return [[], ['full'], ['low', 'full'], ['low', 'up', 'low'], ['low', 'up', 'low', 'full'], ['low', 'up', 'low', 'up', 'low'], ['low', 'push', 'low', 'pull', 'low', 'up']][n];
    return n === 2 || (n === 3 && p.level === 1) ? Array(n).fill('full') : [[], [], [], ['push', 'pull', 'low'], ['up', 'low', 'up', 'low'], ['push', 'pull', 'low', 'up', 'low'], ['push', 'pull', 'low', 'push', 'pull', 'low']][n];
  },
  gymPick(p, st, pat, seed, seen, kind) {
    const [a, sub] = pat.split(':'), lv = p.level, all = Object.values(EX).filter(e => e.pat === a && !e.custom && (!sub || e.sub === sub) && Engine.usable(p, st, e) && e.lvl <= lv && !seen.has(e.id));
    // sans charge, seulement quand c'est un vrai exercice de salle (gainage, sauts, tractions, dips)
    let c = all.filter(e => e.gym || e.inc || (lv > 1 && (e.eq === 'bar' || e.eq === 'para')) || a === 'power' || (a === 'core' && e.eq === 'body' && e.lvl >= lv - 1)); if (a === 'power') c = c.filter(e => e.id !== 'fast_bridge');
    if (a !== 'core' && a !== 'power') c = c.filter(e => e.eq !== 'body'); if (lv > 1) c = c.filter(e => e.id !== 'pull_assist' && !['negative', 'floor_press', 'goblet'].includes(e.id));
    else c = c.filter(e => e.eq !== 'bar' && e.id !== 'floor_press' && e.id !== 'deadlift');
    if (!c.length) c = all; if (!c.length) return null;
    // débutant : les mouvements guidés d'abord ; ensuite, les charges libres en premier et les machines pour finir
    const r = lv === 1 ? { mach: 0, cable: 0, db: 1, bb: 2 } : { bb: 0, db: 1, bar: 1, para: 1, mach: 2, cable: 2 }, rk = e => r[e.eq] != null ? r[e.eq] : 3;
    const first = !Array.from(seen).some(id => EX[id].pat === a); if (['squat', 'hinge', 'pushh', 'pushv', 'pullh', 'pullv'].includes(a)) { const k = Math.min(...c.map(rk)), g = c.filter(e => first ? rk(e) <= k + (lv === 1 ? 0 : 1) : rk(e) > k); if (g.length) c = g; if (first) { const w = c.filter(e => e.inc || e.eq === 'bar'), h = w.filter(e => e.eq === 'bb'); if (w.length) c = w; if (kind === 'str' && lv > 1 && h.length) c = h; } }
    return c[seed % c.length];
  },
  gymSession(p, st, s, wk) {
    const kind = s.kind, seg = k => k === 'hiit' || k === 'aero', n = wk.filter(k => !seg(k)).length, pos = wk.slice(0, s.idx).filter(k => !seg(k)).length, plan = Engine.gymSplit(p, n), sp = s.split = plan[pos], same = plan.slice(0, pos).filter(x => x === sp).length, block = Math.floor((s.week - 1) / 5);
    const L = SPLIT[sp], deload = s.deload, seen = new Set(), seed = same + block, main = { str: SCHEME.str, pow: SCHEME.str, hyp: SCHEME.hyp, reh: SCHEME.reh }[kind];
    let pats = [...L[seed % L.length]]; if (kind === 'pow' && ['full', 'low'].includes(sp)) pats = ['power', ...pats];
    const zk = { full: 'cfull', up: 'cup', low: 'clow', push: 'cpush', pull: 'cpull' }[sp], zp = Engine.zonePats(p, zk, s.idx + block); pats = [pats[0], ...zp, ...pats.slice(1)];
    const add = (e, sch, zone) => {
      const orig = e && e.id; if (e && st.swap && st.swap[e.id] && Engine.usable(p, st, EX[st.swap[e.id]])) e = EX[st.swap[e.id]];
      if (!e || seen.has(e.id)) return; seen.add(e.id); let [sets, lo, hi, rpe, rest] = sch;
      if (e.unit === 's') { lo = 20; hi = 60; rest = 45; sets = Math.min(sets, 3); } else if (!e.inc && sch !== SCHEME.pow && !e.pat.startsWith('fix')) { [lo, hi] = ['bar', 'para'].includes(e.eq) ? [4, 10] : [8, 15]; rest = Math.min(rest, 90); }
      if (sch === SCHEME.str && ['mach', 'cable'].includes(e.eq)) { lo = 6; hi = 10; rest = 120; }   // très lourd : réservé aux charges libres
      if (sch !== SCHEME.str && sch !== SCHEME.pow && e.unit !== 's') rest = Engine.restFor(p, rest);
      if (p.caution) rpe = Math.min(rpe, 6); if (deload) { sets = Math.max(2, Math.round(sets * .6)); rpe = Math.min(rpe, 6); }
      const t = Engine.target(st, e, { lo, hi, rpe, rest });
      s.blocks.push({ ex: e.id, orig, sets, lo, hi, rpe, rest, reps: t.reps, load: deload && t.load ? Engine.round(t.load * .9, e.inc) : t.load, why: deload ? 'deload' : t.why, up: t.up || 0, ...(zone ? { zone } : {}) });
    };
    const big = ['squat', 'hinge', 'pushh', 'pushv', 'pullh', 'pullv'], ISO = [3, 10, 15, 8, 60]; let heavy = 0;
    for (const pat of pats) {
      const k = s.blocks.length, z = Array.isArray(pat);
      if ((z ? pat[0] : pat) === 'core' && s.blocks.filter(b => EX[b.ex].pat === 'core').length > 1) continue;
      if (z) add(Engine.pickZone(p, st, pat[0], 'gym', seed + k, seen, pat[1]), kind === 'reh' ? SCHEME.reh : SCHEME.hyp, pat[1]);
      else { const e = Engine.gymPick(p, st, pat, seed, seen, kind), b = big.includes(pat); add(e, pat === 'power' ? SCHEME.pow : kind === 'reh' ? SCHEME.reh : b && heavy < 2 ? main : b ? SCHEME.hyp : ISO); if (b && e) heavy++; }
      if (s.blocks.length > 4 && Engine.duration(s) > p.minutes) { s.blocks.length = k; break; }
    }
    (st.fixes || []).slice(0, kind === 'reh' ? 2 : 1).forEach(f => add(Object.values(EX).find(e => e.pat === f && !(st.banned || {})[e.id]), SCHEME.reh));
    if (!deload) { const top = b => !!b.zone * 2 + (s.blocks.indexOf(b) < 2); for (let n = 0; n < 3; n++) for (const b of [...s.blocks].sort((a, b) => top(b) - top(a))) { if (b.sets >= (kind === 'reh' ? 4 : 5) || EX[b.ex].pat.startsWith('fix')) continue; b.sets++; if (Engine.duration(s) > p.minutes) b.sets--; } }
    const f = s.blocks[0]; if (!deload && f.load && big.includes(EX[f.ex].pat)) f.warm = Engine.ramp(EX[f.ex], f.load);
    while (Engine.duration(s) > p.minutes + 3 && s.blocks.some(b => b.sets > 2)) s.blocks.reduce((a, b) => b.sets >= a.sets ? b : a).sets--;
    while (Engine.duration(s) > p.minutes + 3 && s.blocks.length > 3) s.blocks.pop();
  },
  caliWeek(p) { const n = p.days, c = ['cfull', 'cfull', 'cfull', 'cfull', 'cup', 'clow', 'cfull']; if (p.caution) return Array(n).fill('cfull'); return n <= 3 ? Array(n).fill('cfull') : n === 4 ? ['cup', 'clow', 'cup', 'clow'] : n === 5 ? ['cup', 'clow', 'cfull', 'cup', 'clow'] : ['cpush', 'cpull', 'clow', 'cpush', 'cpull', 'clow']; },
  /* Figures choisies que le matériel et la santé permettent */
  skills(p) { return p.caution ? [] : (p.skills || []).filter(k => Engine.skillFit(p, k)); },
  skillFit(p, k) { const s = SKILLS[k]; return !!s && (s.eq === 'body' || Engine.gear(p).includes(s.eq)); },
  skillDone(p, st, k) { return (st.skill || {})[k] >= SKILLS[k].steps.length; },
  skillOpen(p, st, k) { const s = SKILLS[k]; return p.level >= s.l || !!(s.after && Engine.skillDone(p, st, s.after)) || (st.skill || {})[k] > 0; },
  skillStep(p, st, k) { const s = (st.skill || {})[k]; return s != null ? s : Math.min(1, p.level - 1); },
  /* Cible d'une étape : on travaille entre 40 % de l'objectif et l'objectif, loin de l'échec */
  skillTarget(st, e, goal) {
    const lo = Math.max(1, Math.ceil(goal * .4)), a = ((st.log || {})[e.id] || []).filter(x => x.skill), inc = goal <= 12 ? 1 : goal <= 20 ? 2 : 5;
    if (!a.length) return { reps: lo, why: 'first' };
    const h = a[a.length - 1], min = Math.min(...h.sets.map(s => s.reps)), rpe = h.sets.reduce((x, s) => x + s.rpe, 0) / h.sets.length, cl = v => Math.min(goal, Math.max(lo, v));
    if (min < h.reps || rpe > 9) return { reps: cl(Math.min(h.reps, min)), why: 'hold' };
    if (min >= goal) return { reps: goal, why: 'top', up: 1 };
    return { reps: cl(Math.max(h.reps, min) + (rpe <= 7 ? 2 : 1) * inc), why: EX[e.id].unit === 's' ? 'hold_up' : 'reps', up: 1 };
  },
  caliSession(p, st, s, same) {
    // les exercices de base changent toutes les 5 semaines, pour avoir le temps de progresser dessus
    const turn = s.idx + Math.floor((s.week - 1) / 5);
    const PL = { cfull: ['pullv', 'pushh', 'squat', 'pullh', 'core', 'pushv', 'hinge', 'arms'], cup: ['pushh', 'pullv', 'pushv', 'pullh', 'arms', 'core', 'pushh', 'pullh'], clow: [...(p.level > 1 && !p.caution ? ['power'] : []), 'squat', 'hinge', 'core', 'calf', 'squat', 'hinge'], cpush: ['pushh', 'pushv', 'arms', 'core', 'pushh', 'pushv', 'core', 'calf'], cpull: ['pullv', 'pullh', 'core', 'pullh', 'pullv', 'hinge', 'core'] }[s.kind];
    const ok = { cfull: ['push', 'pull', 'legs', 'core'], cup: ['push', 'pull', 'core'], clow: ['legs', 'core'], cpush: ['push', 'core'], cpull: ['pull', 'core'] }[s.kind], deload = s.deload, seen = new Set();
    // 1. les figures, au début, quand on est frais
    const all = Engine.skills(p).filter(k => Engine.skillOpen(p, st, k) && ok.includes(SKILLS[k].g)), sk = all.length > 2 ? [all[same % all.length], all[(same + 1) % all.length]] : all;
    sk.slice(0, p.minutes < 40 ? 1 : 2).forEach(k => {
      const St = SKILLS[k].steps, i = Math.min(Engine.skillStep(p, st, k), St.length - 1), [id, goal] = St[i], e = EX[id]; if (seen.has(id) || (st.banned || {})[id]) return; seen.add(id);
      const t = Engine.skillTarget(st, e, goal); s.blocks.push({ ex: id, orig: id, skill: k, step: i, sets: deload ? 2 : sk.length > 1 ? 4 : 5, lo: Math.max(1, Math.ceil(goal * .4)), hi: goal, rpe: deload ? 6 : 7, rest: deload ? 90 : 105, reps: deload ? Math.max(1, Math.round(t.reps * .7)) : t.reps, load: null, why: deload ? 'deload' : t.why, up: t.up || 0 });
    });
    // 2. la force de base au poids du corps
    const ns = s.blocks.length, n0 = {};
    // sans barre ni élastique, le seul tirage vertical est au sol : on garde le tirage horizontal
    const noPull = PL.includes('pullh') && s.kind !== 'cpull' && !Engine.gear(p).some(x => ['bar', 'rings', 'band'].includes(x));
    const zp = Engine.zonePats(p, s.kind, turn);
    for (let pat of [...zp, ...PL]) {
      const zone = Array.isArray(pat) ? pat[1] : ''; if (zone) pat = pat[0];
      if (noPull && pat === 'pullv') continue;
      const k = s.blocks.length; let e = null;
      if (zone) { e = Engine.pickZone(p, st, pat, 'cal', turn + s.blocks.length, seen, zone); if (!e) continue; }
      for (let j = 0; j < 4 && !e; j++) { const c = Engine.pick(p, st, pat, 'cal', turn + (n0[pat] || 0) + j); if (c && !seen.has(c.id)) e = c; }
      n0[pat] = (n0[pat] || 0) + 1; if (!e) continue;
      const orig = e.id; if (st.swap && st.swap[e.id] && Engine.usable(p, st, EX[st.swap[e.id]]) && !seen.has(st.swap[e.id])) e = EX[st.swap[e.id]];
      seen.add(e.id);
      let [sets, lo, hi, rpe, rest] = e.unit === 's' ? [3, 20, 60, 8, 45] : e.pat === 'pullv' && e.eq !== 'body' ? [3, 3, 10, 8, 105] : e.lvl === 3 ? [3, 4, 10, 8, 105] : e.lvl === 2 ? [3, 6, 12, 8, 90] : e.z ? [3, 12, 20, 8, 60] : [3, 8, 15, 8, 75];
      if (e.unit !== 's') rest = Engine.restFor(p, rest);
      if (p.caution) rpe = 6; if (deload) { sets = 2; rpe = 6; }
      const t = Engine.target(st, e, { lo, hi, rpe, rest });
      s.blocks.push({ ex: e.id, orig, sets, lo, hi, rpe, rest, reps: t.reps, load: null, why: deload ? 'deload' : t.why, up: t.up || 0, ...(zone ? { zone } : {}) });
      if (s.blocks.length > ns + 2 && Engine.duration(s) > p.minutes) { s.blocks.length = k; break; }
    }
    const fx = (st.fixes || [])[0], f = fx && Object.values(EX).find(e => e.pat === fx && !(st.banned || {})[e.id]);
    if (f) { const t = Engine.target(st, f, { lo: 12, hi: 15, rpe: 6, rest: 45 }); s.blocks.push({ ex: f.id, orig: f.id, sets: 2, lo: 12, hi: 15, rpe: 6, rest: 45, reps: t.reps, load: null, why: t.why, up: t.up || 0 }); }
    if (!deload) for (let n = 0; n < 2; n++) for (const b of s.blocks.slice(ns)) { if (b.sets >= 5 || b.rpe <= 6) continue; b.sets++; if (Engine.duration(s) > p.minutes) b.sets--; }
    while (Engine.duration(s) > p.minutes + 3 && s.blocks.some(b => b.sets > 2)) s.blocks.reduce((a, b) => b.sets >= a.sets ? b : a).sets--;
    while (Engine.duration(s) > p.minutes + 3 && s.blocks.length > ns + 1) s.blocks.pop();
  },

  /* Zones choisies, et les mouvements qu'elles ajoutent à une séance, à tour de rôle */
  zones(p) { return p.body && p.body.sex === 'f' ? (p.zones || []).filter(z => ZONES[z]) : []; },
  zonePats(p, kind, turn) {
    const z = Engine.zones(p); if (!z.length) return [];
    const low = ['glute', 'thigh', 'squat', 'hinge'], ok = x => kind[0] !== 'c' || kind === 'cfull' || x === 'core' || (low.includes(x) ? kind === 'clow' : kind === 'cup' || (kind === 'cpush' ? ['pushv', 'pushh', 'arms'] : kind === 'cpull' ? ['pullh', 'pullv', 'arms'] : []).includes(x));
    const q = []; for (let i = 0; i < 3; i++) z.forEach(k => { const a = ZONES[k].pats.filter(ok); if (a.length) q.push([a[(i + turn) % a.length], k]); });
    const n = kind === 'str' || kind === 'pow' || p.minutes < 40 ? 1 : p.minutes < 55 ? 2 : 3, out = []; for (let i = 0; i < q.length && out.length < n; i++) { const x = q[(i + turn * n) % q.length]; if (z.length < 2 || !out.some(y => y[1] === x[1]) || i >= z.length) out.push(x); }
    return out;
  },
  /* Un mouvement pour la zone ; si celui prévu manque, un autre de la même zone */
  pickZone(p, st, pat, kind, seed, seen, zone) { for (const x of [pat, ...ZONES[zone].pats]) { const e = Engine.pickIn(p, st, x, kind, seed, seen); if (e) return e; } return null; },
  pickIn(p, st, pat, kind, seed, seen) {
    if (pat !== 'glute' && pat !== 'thigh') { for (let j = 0; j < 6; j++) { const e = kind === 'gym' ? Engine.gymPick(p, st, pat, seed + j, seen) : Engine.pick(p, st, pat, kind, seed + j); if (e && !seen.has(e.id) && (pat !== 'hinge' || !musc(e)[0].includes('lower-back'))) return e; } return null; }
    const f = p.gfocus, want = pat === 'thigh' ? ['thigh'] : f === 'side' ? ['side', 'side', 'vol'] : f === 'vol' ? ['vol', 'vol', 'side'] : ['vol', 'side'], all = Object.values(EX).filter(e => e.z && (!Engine.isGym(p) || e.inc) && Engine.usable(p, st, e) && e.lvl <= p.level && !seen.has(e.id)), nx = new Set(Object.values(EX).map(e => e.next).filter(Boolean)), tag = want[seed % want.length];
    let c = all.filter(e => e.z === tag && (!nx.has(e.id) || Object.keys(st.unlocked || {}).some(u => EX[u] && EX[u].next === e.id) || p.level === 3) && !(e.next && ((st.unlocked || {})[e.id] || p.level === 3)));
    if (!c.length) c = all.filter(e => pat === 'thigh' ? e.z === 'thigh' : e.z !== 'thigh'); if (!c.length) return null;
    const rank = { mach: 0, cable: 0, db: Engine.isGym(p) ? 1 : 0, band: 1, body: 2 }; c.sort((a, b) => rank[a.eq] - rank[b.eq]); return c[Math.floor(seed / want.length) % c.length];
  },
  usable(p, st, e) { return !!e && Engine.equipOk(p, e) && !(p.caution && (e.impact || e.eq === 'bb')) && !(st.banned || {})[e.id]; },
  /* Exercices du même mouvement que l'on peut mettre à la place */
  /* Repos selon le type de corps : plus long pour garder la charge, ou plus court pour enchaîner */
  restFor(p, rest) { return p.caution ? rest : rest + ({ ecto: 15, endo: -15 }[p.morpho] || 0); },
  options(p, st, id) { return Object.values(EX).filter(e => e.pat === EX[id].pat && e.id !== id && (!EX[id].sub || !e.sub || e.sub === EX[id].sub) && Engine.usable(p, st, e) && e.lvl <= p.level + 1).sort((a, b) => Engine.isGym(p) ? (a.eq === 'body') - (b.eq === 'body') : 0); },
  pick(p, st, pat, kind, seed) {
    // un exercice créé par l'utilisateur n'est proposé qu'en remplacement
    const nexts = new Set(Object.values(EX).map(e => e.next).filter(Boolean));
    const ok = e => !e.custom && Engine.equipOk(p, e) && !(p.caution && (e.impact || e.eq === 'bb')) && !(st.banned || {})[e.id];
    // les tenues de figures se travaillent dans leur échelle, pas comme exercice de base
    const hold = new Set(Object.values(SKILLS).flatMap(k => k.steps.map(x => x[0])).filter(id => EX[id].cali && !['aussie', 'archer', 'pistol_box', 'push_diamond', 'hspu', 'skin_cat', 'side_dip', 'archer_pull', 'pull_high'].includes(id)));
    let c = Object.values(EX).filter(e => e.pat === pat && ok(e) && e.lvl <= p.level && !nexts.has(e.id) && !hold.has(e.id));
    // La variante de départ suit le niveau, puis les paliers débloqués
    c = c.map(e => {
      let cur = e;
      while (cur.next && ok(EX[cur.next]) && ((st.unlocked || {})[cur.id] || EX[cur.next].lvl < p.level || (p.type === 'cali' && pat !== 'pullv' && EX[cur.next].lvl <= p.level))) cur = EX[cur.next];
      return cur;
    });
    if (!c.length) c = Object.values(EX).filter(e => e.pat === pat && ok(e) && e.lvl <= p.level && !hold.has(e.id));
    if (!c.length) return null;
    if (p.type === 'cali') { const f = c.filter(e => e.lvl >= p.level - 1); if (f.length) c = f; }
    const rank = { mach:1, cable:1, bb:0, db:1, bar:1, para:1, rings:1, vest:1, band:2, body: kind === 'cal' && !['pullv', 'pullh'].includes(pat) ? 2 : 3 };
    c.sort((a, b) => rank[a.eq] - rank[b.eq]);
    const best = c.filter(e => kind === 'reh' ? true : rank[e.eq] <= rank[c[0].eq] + 1);
    return best[seed % best.length];
  },

  /* Programme complet d'une séance. idx = position dans la semaine. */
  session(p, st, idx) {
    const wk = Engine.week(p), kind = wk[idx % wk.length];
    const week = Math.floor((st.count || 0) / p.days) + 1, deload = week % 5 === 0;
    const same = wk.slice(0, idx).filter(k => !['hiit','aero'].includes(k)).length;
    const s = { kind, idx, week, deload, blocks: [], segs: [] };
    if (kind === 'hiit' || kind === 'aero') { if (Engine.isGym(p)) s.cardio = ['tread', 'bike', 'rower'][(idx + Math.floor((week - 1) / 5)) % 3]; s.segs = Engine.intervals(p, st, kind, deload, s.cardio); }
    else if (Engine.isGym(p)) Engine.gymSession(p, st, s, wk);
    else if (p.type === 'cali') Engine.caliSession(p, st, s, idx + (st.count || 0) - (st.count || 0) % p.days);
    else {
      const base = SCHEME[kind];
      const A = ['squat','pushh','pullh','core','hinge'], B = ['hinge','pushv','pullv','core','squat'];
      let pats = [...(same % 2 ? B : A)];
      if (kind === 'pow') pats = ['power', ...pats];
      ['pushh','pullh','pushv','pullv','hinge','squat'].forEach(x => pats.includes(x) || pats.push(x));
      if (kind === 'hyp' || kind === 'reh') pats.splice(5, 0, 'arms', 'calf');
      const fixes = (st.fixes || []).slice(0, kind === 'reh' ? 3 : 1);
      const seen = new Set();
      const add = (e, sch, zone) => {
        const orig = e && e.id;
        if (e && st.swap && st.swap[e.id] && Engine.usable(p, st, EX[st.swap[e.id]])) e = EX[st.swap[e.id]];
        if (!e || seen.has(e.id)) return; seen.add(e.id);
        let [sets, lo, hi, rpe, rest] = sch;
        if (zone) { [sets, lo, hi, rpe, rest] = e.inc ? [3, 8, 12, 8, 75] : [3, 12, 20, 8, 60]; }
        if ((zone || kind === 'hyp') && e.unit !== 's') rest = Engine.restFor(p, rest);
        else if (!e.inc && kind === 'str') { lo = 6; hi = 12; rest = 120; }   // sans charge : plus de répétitions
        if (e.unit === 's') { lo = 20; hi = 60; rest = 45; sets = Math.min(sets, 3); }
        if (p.caution) rpe = Math.min(rpe, 6);
        if (deload) { sets = Math.max(2, Math.round(sets * .6)); rpe = Math.min(rpe, 6); }
        const t = Engine.target(st, e, { lo, hi, rpe, rest });
        s.blocks.push({ ex: e.id, orig, sets, lo, hi, rpe, rest, reps: t.reps, load: deload && t.load ? Engine.round(t.load * .9, e.inc) : t.load, why: deload ? 'deload' : t.why, up: t.up || 0, ...(zone ? { zone } : {}) });
      };
      fixes.forEach(f => add(Object.values(EX).find(e => e.pat === f && !(st.banned || {})[e.id]), SCHEME.reh));
      const nf = s.blocks.length;
      const turn = idx + Math.floor((week - 1) / 5), zp = Engine.zonePats(p, kind, turn); pats = [pats[0], ...zp, ...pats.slice(1)];
      for (let pat of pats) {   // remplit la durée choisie sans la dépasser
        const k = s.blocks.length;
        if (Array.isArray(pat)) { add(Engine.pickZone(p, st, pat[0], kind, turn + s.blocks.length, seen, pat[1]), base, pat[1]); continue; }
        add(Engine.pick(p, st, pat, kind, same >> 1), pat === 'power' ? SCHEME.pow : kind === 'pow' ? SCHEME.str : base);
        if (s.blocks.length > nf + 3 && Engine.duration(s) > p.minutes) { s.blocks.length = k; break; }
        if (s.blocks.length - nf >= 8) break;
      }
      if (!deload) for (let n = 0; n < 2; n++) for (const b of s.blocks.slice(nf).sort((a, b) => !!b.zone - !!a.zone)) { if (b.sets >= 5) continue; b.sets++; if (Engine.duration(s) > p.minutes) b.sets--; }
      const seenPat = new Set();
      s.blocks.slice(nf).forEach(b => { const e = EX[b.ex]; if (!deload && b.load && !seenPat.has(e.pat) && ['squat','hinge','pushh','pushv'].includes(e.pat)) b.warm = Engine.ramp(e, b.load); seenPat.add(e.pat); });
      while (Engine.duration(s) > p.minutes + 3 && s.blocks.some(b => b.sets > 2)) s.blocks.reduce((a, b) => b.sets >= a.sets ? b : a).sets--;
      s.blocks.push(...s.blocks.splice(0, nf));   // les correctifs passent en fin de séance
    }
    s.minutes = Engine.duration(s);
    return s;
  },

  intervals(p, st, kind, deload, mc) {
    const lv = p.level, c = p.caution, segs = [];
    if (kind === 'aero') {
      const n = Math.max(2, (mc ? Math.min(7, Math.floor(((p.minutes - 3) * 60 + 120) / ((c ? 180 : 240) + 120))) : p.minutes <= 30 ? 3 : p.minutes <= 45 ? 4 : 5) - (deload ? 1 : 0));
      for (let i = 0; i < n; i++) {
        segs.push({ ph:'work', sec: c ? 180 : 240, label:'run', rpe: c ? 5 : 7, ...(mc ? { mc } : {}) });
        if (i < n - 1) segs.push({ ph:'rest', sec: 120, label:'easy', ...(mc ? { mc } : {}) });
      }
      return segs;
    }
    const step = Math.min(3, (st.hiitLevel || 0)), work = [25, 30, 40][lv - 1] + step * 5, rest = [35, 30, 20][lv - 1];
    if (mc) {   // en salle : sprints sur une machine, sans sauts
      const w = [20, 30, 40][lv - 1] + step * 5, r = [80, 75, 65][lv - 1], n = Math.min(18, Math.floor((p.minutes - 7) * 60 * (deload ? .6 : .85) / (w + r)));
      segs.push({ ph:'work', sec: 180, label:'run', rpe: 4, mc }); for (let i = 0; i < n; i++) { segs.push({ ph:'rest', sec: r, label:'easy', mc }); segs.push({ ph:'work', sec: w, label:'run', rpe: 9, mc }); }
      segs.push({ ph:'rest', sec: 120, label:'easy', mc }); return segs;
    }
    const moves = HIIT.map((h, i) => i).filter(i => !(st.lowImpact && HIIT[i][1]) && !(lv === 1 && i === 3)).slice(0, 5);
    const rounds = Math.max(2, (p.minutes <= 30 ? 3 : p.minutes <= 45 ? 4 : 5) - (deload ? 1 : 0));
    for (let r = 0; r < rounds; r++) moves.forEach((m, i) => {
      segs.push({ ph:'work', sec: work, move: m, rpe: 9 });
      if (!(r === rounds - 1 && i === moves.length - 1)) segs.push({ ph:'rest', sec: i === moves.length - 1 ? 90 : rest, label:'breathe' });
    });
    return segs;
  },

  duration(s) {
    let t = (s.kind[0] === 'c' ? 5 : 4) * 40;
    s.segs.forEach(x => t += x.sec);
    s.blocks.forEach(b => t += 45 + (b.warm || []).length * 60 + b.sets * ((EX[b.ex].unit === 's' ? b.reps : b.reps * 4) + b.rest));
    return Math.round(t / 60);
  },

  /* Séries d'échauffement : deux ou trois paliers avant une charge sérieuse */
  ramp(e, load) {
    const lb = e.inc && Math.abs(e.inc / .45359237 % 5) < .01, bar = lb ? 45 * .45359237 : 20, unit = e.eq === 'bb' ? (lb ? 5 * .45359237 : 2.5) : e.inc;
    if (e.eq === 'bb' ? load < bar * 1.5 : load < 12) return undefined;
    const out = [], steps = load >= bar * 2.5 ? [[.4, 8], [.6, 5], [.8, 3]] : [[.5, 8], [.75, 4]];
    steps.forEach(([k, reps]) => { const l = Math.max(e.eq === 'bb' ? bar : unit, Math.floor(load * k / unit) * unit); if (l < load && !out.some(x => x.load === l)) out.push({ load: l, reps }); });
    return out;
  },
  /* Charge maximale estimée sur une répétition (Epley), fiable jusqu'à 12 répétitions environ */
  e1rm(s) { return s.load ? s.load * (1 + Math.min(s.reps, 12) / 30) : 0; },
  score(e, s) { return e.inc ? Engine.e1rm(s) : s.reps; },
  /* Records : meilleure série par exercice. Renvoie ceux battus par ces séries. */
  records(st, ex, sets, t) {
    st.best = st.best || {};
    const e = EX[ex]; if (!e) return null;
    const s = sets.reduce((a, b) => Engine.score(e, b) > Engine.score(e, a) ? b : a), v = Engine.score(e, s), old = st.best[ex];
    if (!(v > 0) || (old && v <= old.v + .01)) return null;
    st.best[ex] = { v, load: s.load || 0, reps: s.reps, t };
    return old ? { ex, load: s.load || 0, reps: s.reps } : null;
  },
  monday(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); },
  /* Semaines d'affilée avec au moins une séance ; la semaine en cours ne casse jamais la série */
  streak(hist, now) {
    const w = new Set((hist || []).map(h => Engine.monday(h.t))); let n = 0, m = Engine.monday(now);
    if (w.has(m)) n++;
    for (;;) { m = Engine.monday(m - 36e5 * 24 * 3); if (!w.has(m)) return n; n++; }
  },
  /* Séries par muscle sur une période : 1 par série pour un muscle principal, 0,5 pour un secondaire */
  load(st, since) {
    const r = {};
    for (const id in st.log || {}) { const e = EX[id]; if (!e) continue; const [a, b] = musc(e); st.log[id].forEach(x => { if (x.t < since) return; a.forEach(m => r[m] = (r[m] || 0) + x.sets.length); b.forEach(m => r[m] = (r[m] || 0) + x.sets.length / 2); }); }
    return r;
  },
  /* Poids lissé, et rythme en kg par semaine dès que 14 jours sont couverts */
  trend(w) {
    if (!w || !w.length) return null;
    let v = w[0].kg; const pts = w.map((x, i) => { if (i) v += (x.kg - v) * (1 - Math.pow(.9, Math.max(1, (x.t - w[i - 1].t) / 864e5))); return { t: x.t, kg: x.kg, v }; });
    const last = pts[pts.length - 1], from = pts.filter(x => x.t >= last.t - 28 * 864e5), days = (last.t - from[0].t) / 864e5;
    let rate = null;
    if (from.length >= 3 && days >= 14) { const mt = from.reduce((a, x) => a + x.t, 0) / from.length, mk = from.reduce((a, x) => a + x.kg, 0) / from.length; rate = from.reduce((a, x) => a + (x.t - mt) * (x.kg - mk), 0) / from.reduce((a, x) => a + (x.t - mt) ** 2, 0) * 7 * 864e5; }
    return { pts, now: v, rate };
  },

  round(v, inc) { return Math.max(inc, Math.round(v / inc) * inc); },

  /* Surcharge progressive : décide de la prochaine cible d'après les dernières séries. */
  target(st, e, sch) {
    const all = (st.log || {})[e.id] || [], hist = all.filter(x => x.lo === sch.lo && x.hi === sch.hi);
    const step = e.unit === 's' ? 5 : 1;
    if (!hist.length && all.length && e.unit !== 's') {
      // autre plage de répétitions : la charge est convertie par la formule d'Epley, arrondie vers le bas
      const x = all[all.length - 1], s = x.sets.reduce((a, b) => (b.load || 0) * (1 + b.reps / 30) > (a.load || 0) * (1 + a.reps / 30) ? b : a);
      if (!s.load || !e.inc) return { reps: Math.min(sch.hi, Math.max(sch.lo, Math.min(...x.sets.map(y => y.reps)))), load: null, why: 'range' };
      const max = s.load * (1 + (s.reps + 10 - s.rpe) / 30);
      return { reps: sch.lo, load: Math.max(e.eq === 'bb' ? (e.inc % 1 === 0 || e.inc === 2.5 ? 20 : 45 * .45359237) : e.inc, Math.floor(max / (1 + (sch.lo + 10 - sch.rpe) / 30) / e.inc + .01) * e.inc), why: 'range' };
    }
    if (!hist.length) return { reps: e.unit === 's' ? sch.lo + 10 : sch.lo, load: null, why: 'first' };
    const h = hist[hist.length - 1];
    const load = Math.max(...h.sets.map(s => s.load || 0)) || null;
    const min = Math.min(...h.sets.map(s => s.reps)), rpe = h.sets.reduce((a, s) => a + s.rpe, 0) / h.sets.length;
    const clamp = v => Math.min(sch.hi, Math.max(sch.lo, v));
    const failed = x => Math.min(...x.sets.map(s => s.reps)) < x.lo || x.sets.reduce((a, s) => a + s.rpe, 0) / x.sets.length >= 9.5;
    if (failed(h)) {
      const prev = hist[hist.length - 2];
      if (prev && failed(prev) && load && e.inc) return { reps: clamp(h.reps), load: Engine.round(load * .925, e.inc), why: 'back', up: -1 };
      return { reps: clamp(Math.min(h.reps, Math.max(min, sch.lo))), load, why: 'hold' };
    }
    if (h.deload) return { reps: clamp(h.reps), load: h.full || load, why: 'resume' };
    if (h.rest > sch.rest * 1.5) return { reps: clamp(h.reps), load, why: 'rest' };
    if (min >= h.hi && rpe <= sch.rpe + .5) {
      if (e.inc && load) return { reps: sch.lo, load: load + e.inc * (rpe <= sch.rpe - 2 ? 2 : 1), why: 'load', up: 1 };
      return { reps: sch.hi, load, why: 'top', up: 1 };
    }
    if (min >= h.reps && rpe <= sch.rpe + .5) {
      const jump = rpe <= sch.rpe - 2 ? 2 : 1;
      return { reps: clamp(h.reps + step * jump), load, why: 'reps', up: 1 };
    }
    return { reps: clamp(h.reps), load, why: 'hold' };
  },

  /* Enregistre une séance terminée ; débloque la variante suivante quand le haut de la plage est tenu. */
  commit(p, st, live) {
    st.log = st.log || {}; st.unlocked = st.unlocked || {};
    const prs = [];
    live.blocks.forEach(b => {
      if (!b.done || !b.done.length) return;
      const e = EX[b.ex], a = st.log[b.ex] = st.log[b.ex] || [];
      const pr = Engine.records(st, b.ex, b.done, Date.now()); if (pr) prs.push(pr);
      const prev = a[a.length - 1];
      const full = live.deload && prev ? Math.max(...prev.sets.map(s => s.load || 0)) || null : null;
      a.push({ t: Date.now(), sets: b.done, lo: b.lo, hi: b.hi, reps: b.reps, rest: b.restUsed && b.restUsed.length ? b.restUsed.reduce((x, y) => x + y, 0) / b.restUsed.length : b.rest, deload: !!live.deload, full, ...(b.skill ? { skill: b.skill } : {}) });
      if (a.length > 60) a.shift();
      const rpe = b.done.reduce((x, s) => x + s.rpe, 0) / b.done.length;
      // étape de figure validée : deux séries à l'objectif, sans être au bout
      if (b.skill && !live.deload && SKILLS[b.skill] && b.done.filter(s => s.reps >= b.hi && s.rpe <= 9).length >= 2) {
        st.skill = st.skill || {}; const cur = Engine.skillStep(p, st, b.skill), n = SKILLS[b.skill].steps.length;
        if (b.step === cur && cur < n) { st.skill[b.skill] = cur + 1; (live.ups = live.ups || []).push({ skill: b.skill, step: cur }); }
      }
      if (e.next && b.done.length >= b.sets && b.done.every(s => s.reps >= b.hi) && rpe <= b.rpe + .5) st.unlocked[e.id] = true;
    });
    if (live.kind === 'hiit' && live.completed && !live.deload) st.hiitLevel = Math.min(3, (st.hiitLevel || 0) + .5);
    st.count = (st.count || 0) + 1;
    st.hist = st.hist || [];
    st.hist.push({ t: Date.now(), kind: live.kind, ...(live.split ? { split: live.split } : {}), min: Math.max(1, Math.round((Date.now() - live.t0) / 60000)), sets: live.blocks.reduce((a, b) => a + (b.done || []).length, 0), vol: live.blocks.reduce((a, b) => a + (b.done || []).reduce((x, s) => x + (s.load || 0) * s.reps, 0), 0) });
    return prs;
  },

  /* Besoins énergétiques : Mifflin-St Jeor, puis ajustement prudent selon les objectifs. */
  needs(p) {
    if (p.type === 'cali') p = { ...p, goals: { strength: 2 } };
    const m = p.body || {}, missing = ['weight','height','age','sex'].filter(k => !m[k]);
    const sex = m.sex, w = m.weight || (sex === 'f' ? 62 : sex === 'm' ? 72 : 67), h = m.height || (sex === 'f' ? 163 : sex === 'm' ? 175 : 169), a = m.age || 25;
    const bmr = 10 * w + 6.25 * h - 5 * a + (sex === 'm' ? 5 : sex === 'f' ? -161 : -78);
    const tdee = bmr * [0, 1.375, 1.375, 1.45, 1.55, 1.6, 1.7][p.days];
    let tot = 0; for (const g in p.goals) tot += p.goals[g];
    const share = g => (p.goals[g] || 0) / (tot || 1), bmi = w / (h / 100) ** 2;
    let adj = share('muscle') * .10 + share('strength') * .05 - share('fat') * .18;
    // type de corps : le surplus de départ seulement ; la balance corrige ensuite
    adj += (share('muscle') * .05 + share('strength') * .03) * ({ ecto: 1, endo: -1 }[p.morpho] || 0);
    const protect = (m.age && m.age < 18) || p.noDeficit || (m.weight && m.height && bmi < 18.5);
    if (protect) adj = Math.max(0, share('muscle') * .10 + share('strength') * .05 - share('fat') * .18, adj);
    // Ajustement d'après la balance : 150 kcal au plus, et jamais vers le bas en mode protégé
    const tr = protect ? null : Engine.trend(p.w), goal = (share('muscle') * .0025 + share('strength') * .001 - share('fat') * .005) * w;
    const fixk = tr && tr.rate != null ? Math.max(-150, Math.min(150, (goal - tr.rate) * 550)) : 0;
    const kcal = Math.round(Math.max(tdee * (1 + adj) + fixk, bmr * 1.1) / 50) * 50;
    const prot = Math.round(Math.min(w, 24.9 * (h / 100) ** 2 + 10) * (share('muscle') + share('strength') + share('fat') > .4 ? 1.8 : 1.5) / 5) * 5;
    const fat = Math.round(kcal * .28 / 9 / 5) * 5, carb = Math.round((kcal - prot * 4 - fat * 9) / 4 / 5) * 5;
    // Masse grasse relative (Woolcott et Bergman, 2018) : demande taille et tour de taille
    const rfm = m.waist && m.height && sex && !(m.age < 18) ? Math.round((sex === 'm' ? 64 : 76) - 20 * m.height / m.waist) : null;
    return { bmr: Math.round(bmr), tdee: Math.round(tdee / 10) * 10, kcal, prot, fat, carb, missing, protect: !!protect, fixk: Math.round(fixk / 50) * 50, rfm: rfm > 3 && rfm < 60 ? rfm : null };
  },

  foodOk(p, id) {
    const tags = FOOD[id][5].split(' ');
    return !(p.diet || []).some(d => DIET[d][1].some(x => tags.includes(x)));
  },
  macros(items) {
    const r = { kcal: 0, p: 0, c: 0, f: 0 };
    for (const id in items) { const F = FOOD[id], q = items[id] / 100; r.kcal += F[1] * q; r.p += F[2] * q; r.c += F[3] * q; r.f += F[4] * q; }
    return r;
  },

  /* Plan de 7 jours : filtre les restrictions, favorise les aliments déjà scannés, ajuste les portions. */
  mealPlan(p, st, seed) {
    const N = Engine.needs(p), slots = [['b', .25], ['m', .35], ['s', .10], ['m', .30]], freq = {};
    (st.meals || []).forEach(m => (m.items || []).forEach(i => { if (i.id) freq[i.id] = (freq[i.id] || 0) + 1; }));
    const ok = DISH.map((d, i) => i).filter(i => Object.keys(DISH[i][2]).every(f => Engine.foodOk(p, f)));
    const used = {}, plan = [];
    let r = seed || 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let d = 0; d < 7; d++) {
      const day = [], today = new Set();
      slots.forEach(([k, q]) => {
        const c = ok.filter(i => DISH[i][0] === k && !today.has(i)).map(i => [i, (used[i] || 0) * 3 - Math.min(2, Object.keys(DISH[i][2]).reduce((a, f) => a + (freq[f] || 0), 0) * .4) + rnd()]).sort((a, b) => a[1] - b[1]);
        if (!c.length) return;
        const i = c[0][0]; used[i] = (used[i] || 0) + 1; today.add(i);
        day.push({ slot: k, dish: i, items: Engine.portion(DISH[i][2], N.kcal * q, N.prot * q) });
      });
      plan.push(day);
    }
    return plan;
  },
  portion(base, kcal, prot) {
    let best = null, bs = 1e9;
    for (let a = .6; a <= 1.8; a += .1) for (let b = .4; b <= 2.4; b += .1) {
      const it = {};
      for (const id in base) { const role = FOOD[id][6]; it[id] = base[id] * (role === 'p' ? a : role === 'c' ? b : 1); }
      const m = Engine.macros(it), s = Math.abs(m.kcal - kcal) / kcal + .5 * Math.abs(m.p - prot) / prot + .03 * Math.abs(a - b);
      if (s < bs) { bs = s; best = it; }
    }
    for (const id in best) best[id] = Math.max(5, Math.round(best[id] / (best[id] < 30 ? 5 : 10)) * (best[id] < 30 ? 5 : 10));
    return best;
  },
  shopping(plan) {
    const t = {};
    plan.forEach(d => d.forEach(m => { for (const id in m.items) t[id] = (t[id] || 0) + m.items[id] * FOOD[id][7]; }));
    return Object.keys(t).map(id => ({ id, g: Math.ceil(t[id] / 50) * 50, role: FOOD[id][6] })).sort((a, b) => 'pcvf'.indexOf(a.role) - 'pcvf'.indexOf(b.role) || b.g - a.g);
  }
};

/* Posture : 33 points MediaPipe, en pixels. 11/12 épaules, 23/24 hanches, 25/26 genoux, 27/28 chevilles, 7/8 oreilles. */
const Posture = {
  check(view, lm) {
    if (!lm) return 'nobody';
    const need = view === 'front' ? [7, 8, 11, 12, 23, 24, 25, 26, 27, 28] : null, v = i => lm[i].v > .5 && lm[i].y > 0 && lm[i].y < lm.H && lm[i].x > 0 && lm[i].x < lm.W;
    if (need ? !need.every(v) : !Posture.side(lm).every(v)) return 'fullbody';
    const mid = (a, b) => ({ x: (lm[a].x + lm[b].x) / 2, y: (lm[a].y + lm[b].y) / 2 });
    const torso = Math.hypot(mid(11, 12).x - mid(23, 24).x, mid(11, 12).y - mid(23, 24).y), sw = Math.abs(lm[11].x - lm[12].x);
    const top = Math.min(lm[7].y, lm[8].y), bot = Math.max(lm[27].y, lm[28].y);
    if (bot - top < lm.H * .4) return 'closer';
    if (torso < (bot - top) * .2) return 'stand';
    // debout pour de vrai : buste vertical, pieds au même niveau et rapprochés, jambes tendues
    const ms = mid(11, 12), mh = mid(23, 24), ang = (a, b, c) => { const u = [lm[a].x - lm[b].x, lm[a].y - lm[b].y], w = [lm[c].x - lm[b].x, lm[c].y - lm[b].y]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w) || 1)))) * 180 / Math.PI; };
    const legs = view === 'front' ? [[23, 25, 27], [24, 26, 28]] : [Posture.side(lm).slice(2)];
    if (mh.y <= ms.y || Math.abs(ms.x - mh.x) > (mh.y - ms.y) * .4 || legs.some(l => ang(...l) < 145)) return 'stand';
    if (view === 'front' && (Math.abs(lm[27].y - lm[28].y) > (bot - top) * .07 || Math.abs(lm[27].x - lm[28].x) > torso * 1.1)) return 'stand';
    if (view === 'front' && sw < torso * .45) return 'face';
    if (view === 'side' && sw > torso * .4) return 'turn';
    return null;
  },
  side(lm) { return lm[7].v + lm[11].v + lm[23].v + lm[27].v >= lm[8].v + lm[12].v + lm[24].v + lm[28].v ? [7, 11, 23, 25, 27] : [8, 12, 24, 26, 28]; },
  average(frames) {
    const o = frames[0].map((_, i) => { const m = k => { const a = frames.map(f => f[i][k]).sort((x, y) => x - y); return a[a.length >> 1]; }; return { x: m('x'), y: m('y'), v: m('v') }; });
    o.W = frames[0].W; o.H = frames[0].H; return o;
  },
  analyse(F, P) {
    const deg = r => r * 180 / Math.PI, r1 = v => Math.round(v * 10) / 10, out = [], fixes = new Set();
    // positif = le côté gauche de la personne est plus haut
    const tilt = (l, r) => deg(Math.atan2(F[r].y - F[l].y, Math.abs(F[l].x - F[r].x)));
    let sh = tilt(11, 12), hp = tilt(23, 24), hd = tilt(7, 8), cam = 0;
    const s3 = [sh, hp, hd].sort((a, b) => a - b);
    if (Math.abs(s3[1]) > 2 && s3[2] - s3[0] < 3) { cam = s3[1]; sh -= cam; hp -= cam; hd -= cam; }
    const add = (id, val, warn, fix, extra) => { const flag = Math.abs(val) >= warn; if (flag && fix) fixes.add(fix); out.push({ id, val: r1(Math.abs(val)), side: val > 0 ? 'l' : 'r', flag, ...extra }); };
    add('shoulders', sh, 3, 'fix_shoulder'); add('hips', hp, 3, 'fix_hip'); add('head', hd, 5, 'fix_neck');
    const ang = (L, a, b, c) => { const u = [L[a].x - L[b].x, L[a].y - L[b].y], w = [L[c].x - L[b].x, L[c].y - L[b].y]; return deg(Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w)))))); };
    // genou vers l'intérieur : genou plus proche de l'axe du corps que la ligne hanche-cheville
    const cx = (F[23].x + F[24].x) / 2;
    const inn = (h, k, a) => { const t = (F[k].y - F[h].y) / (F[a].y - F[h].y || 1), lx = F[h].x + (F[a].x - F[h].x) * t; return (180 - ang(F, h, k, a)) * (Math.abs(F[k].x - cx) < Math.abs(lx - cx) ? 1 : -1); };
    const kL = inn(23, 25, 27), kR = inn(24, 26, 28), k = Math.abs(kL) > Math.abs(kR) ? kL : kR;
    add('knees', k, 8, 'fix_hip', { inward: k > 0 });
    const [e, s, h, kn, an] = Posture.side(P), dir = Math.sign((P[0].x - P[e].x)) || 1;
    const lean = (a, b) => deg(Math.atan2((P[a].x - P[b].x) * dir, P[b].y - P[a].y));   // positif = vers l'avant
    add('neck', lean(e, s), 22, 'fix_neck', { fwd: lean(e, s) > 0 });
    add('trunk', lean(s, h), 7, 'fix_trunk', { fwd: lean(s, h) > 0 });
    // Deuxième vérification : les proportions doivent concorder entre les deux vues
    const ratio = (L, a, b, c) => Math.hypot(L[a].x - L[b].x, L[a].y - L[b].y) / Math.hypot(L[b].x - L[c].x, L[b].y - L[c].y);
    const rf = (ratio(F, 11, 23, 27) + ratio(F, 12, 24, 28)) / 2, rp = ratio(P, s, h, an), agree = Math.round(100 * Math.min(rf, rp) / Math.max(rf, rp));
    const pts = L => [0, 7, 8, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28].reduce((o, i) => (o[i] = [r1(L[i].x), r1(L[i].y)], o), {});
    return { t: Date.now(), out, fixes: [...fixes], cam: r1(Math.abs(cam)), agree, F: pts(F), P: pts(P), chain: [e, s, h, kn, an] };
  }
};
if (typeof module !== 'undefined') module.exports = { Engine, Posture, SCHEME, GOALS };
