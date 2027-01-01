'use strict';
/* Les plats, dessinés un par un : chaque aliment a sa forme (boule, tas de grains, sauce dans son bol, poisson entier...).
   Dish.draw({id: grammes}) compose l'assiette. Dish.unit(id) donne la mesure de cuisine. */
const Dish = (() => {
  const INK = '#1A1B3A', W = '#FFFFFF';
  const dk = (c, k = .78) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const lt = (c, k = .45) => '#' + [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');
  const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const el = (x, y, a, b, c, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
  const P = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`;
  const S = (d, c, w = 2.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Chaque forme est dessinée autour de 0,0 dans un carré de 44
  const G = {
    boule: c => P('M-20 9C-21-15 21-15 20 9C14 17-14 17-20 9Z', c) + P('M-20 9C-14 17 14 17 20 9C21 13 14 19 0 19S-21 13-20 9Z', dk(c, .84)) + P('M-12-2C-9-8-3-10 3-10C-3-7-7-4-9 1Z', lt(c)),
    feuille: c => P('M-21-6L0-15L21-6L0 4Z', '#3F8A4A') + P('M-21-6L0 4V17L-21 7Z', c) + P('M21-6L0 4V17L21 7Z', dk(c, .86)) + S('M0-15V4M-10-10L10-1', '#2C6A38', 1.6),
    grains: c => P('M-21 11C-17-6-7-13 0-13S17-6 21 11C10 17-10 17-21 11Z', c) + [[-11, 6], [-6, -3], [0, 8], [4, -7], [9, 3], [14, 9], [-14, 10], [-1, 1]].map(([x, y], i) => el(x, y, 2.6, 1.2, i % 2 ? lt(c, .6) : dk(c, .84), i * 47)).join(''),
    tranches: c => [[-9, -6], [8, -7], [-2, 6], [13, 6]].map(([x, y]) => el(x, y + 2, 9.5, 7.5, dk(c, .75)) + el(x, y, 9.5, 7.5, c) + el(x - 2, y - 2, 3.5, 2, lt(c))).join(''),
    batons: c => [-12, -4, 4, 12].map((x, i) => `<rect x="${x - 3}" y="${-14 + i % 2 * 3}" width="6.5" height="27" rx="1.5" fill="${i % 2 ? dk(c, .88) : c}" transform="rotate(${(i - 1.5) * 9})"/>`).join(''),
    nouilles: c => el(0, 3, 20, 13, dk(c, .84)) + [-9, -4, 1, 6].map((y, i) => S(`M${-16 + i} ${y + 3}C-8 ${y - 7} 0 ${y + 10} ${15 - i} ${y}`, i % 2 ? lt(c, .35) : c, 3.4)).join(''),
    poisson: c => P('M-22-1C-14-12 4-13 13-2L22-10V10L13 2C4 11-14 10-22-1Z', c) + P('M-22-1C-14 7 4 8 13 1L13 2C4 11-14 10-22-1Z', dk(c, .8)) + S('M-9-7C-6-3-6 2-9 6', dk(c, .65), 1.6) + S('M-2-6V4M4-5V3', dk(c, .72), 1.4) + `<circle cx="-15" cy="-3" r="1.8" fill="${INK}"/>`,
    cuisse: c => S('M8 8L17 16', '#F4EBDD', 5) + dots([[19, 14], [16, 18.5]], 3, '#F4EBDD') + P('M11 11C2 14-17 9-18-4C-18-15-5-17 3-10C9-5 13 3 11 11Z', c) + P('M-12-6C-10-11-4-12 0-9C-5-9-8-6-9-2Z', lt(c, .35)),
    viande: c => [[-9, -5, -12], [9, -6, 14], [1, 8, 4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9-6L7-7L10 4L-7 7Z" fill="${c}"/><path d="M-7 7L10 4V8L-6 11Z" fill="${dk(c, .7)}"/>${S('M-4-4L-2 4M2-5L4 3', dk(c, .6), 1.5)}</g>`).join(''),
    oeuf: () => P('M-20 2C-20-12-6-17 4-14C17-13 23-2 18 7C13 17-4 13-10 14C-17 14-20 9-20 2Z', W) + el(0, -1, 8, 7.5, '#FFB52E') + el(-2.5, -3.5, 2.6, 1.7, '#FFE0A0'),
    haricots: c => [[-12, -4, 20], [-2, -9, -30], [9, -6, 40], [-7, 5, -10], [4, 3, 65], [14, 5, 10], [-15, 7, 60], [0, 12, 15], [11, 13, -35]].map(([x, y, r], i) => el(x, y, 5.4, 3.5, i % 3 ? c : dk(c, .8), r) + el(x - 1, y - 1, 1.5, .9, lt(c, .6), r)).join(''),
    feuilles: c => [[-10, -3, -40], [0, -8, 0], [10, -3, 40], [-5, 7, -70], [7, 8, 75]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-11C7-6 7 5 0 11C-7 5-7-6 0-11Z" fill="${i % 2 ? c : dk(c, .82)}"/>${S('M0-7V8', lt(c, .4), 1.3)}</g>`).join(''),
    legumes: c => [[-11, -4, '#E8833A'], [7, -8, '#E8833A'], [-2, 9, '#E8833A']].map(([x, y, k]) => el(x, y, 6.5, 6, k) + el(x, y, 3, 2.7, lt(k, .4))).join('') + P('M-4-4L5-2L2 6L-7 3Z', c) + P('M8 3L17 1L16 10L8 10Z', c) + P('M-18 5L-10 6L-12 13L-19 11Z', '#C8324A'),
    gombo: c => [[-11, -6], [5, -9], [-3, 4], [12, 3], [-14, 9], [4, 14]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0-7L6.7-2.200L4 5.700H-4L-6.7-2.200Z" fill="${c}"/><circle r="3.6" fill="#EAF2C8"/>${dots([[0, -1.7], [1.6, 1], [-1.6, 1]], .8, dk(c, .7))}</g>`).join(''),
    tomate: c => [[-9, -4], [9, -5], [0, 8]].map(([x, y]) => el(x, y, 9, 8.5, c) + [0, 1, 2].map(i => el(x + 4 * Math.cos(i * 2.1), y + 4 * Math.sin(i * 2.1), 2.6, 2, lt(c, .5), i * 120)).join('')).join(''),
    sauce: (c, x) => el(0, 3, 22, 18, dk(c, .45)) + el(0, 0, 22, 18, W) + el(0, 0, 18, 14, c) + el(-7, -5, 5, 2.4, lt(c, .35), -20) + dots([[9, -6], [12, 2], [-12, 4]], 1.7, lt(c, .5)) + (x === 'g' ? [[-4, 3], [5, -2], [4, 7]].map(([a, b]) => `<g transform="translate(${a} ${b}) scale(.62)"><path d="M0-7L6.7-2.200L4 5.700H-4L-6.7-2.200Z" fill="#6DAA4A"/><circle r="3.4" fill="#EAF2C8"/></g>`).join('') : x === 'f' ? S('M-8 4C-4-2 0-2 2 2M1 7C5 3 8 2 11 4M-2-6C1-8 4-8 6-5', '#1F5E33', 3) : x === 'v' ? P('M-6-2L4-4L7 4L-4 6Z', '#6E3427') : x === 'p' ? P('M-9 1C-5-5 3-5 7 0L11-4V6L7 2C3 7-5 7-9 1Z', '#C9D3DC') : ''),
    fromage: c => P('M-19 7L4-13L20 4L-2 15Z', '#FFF6E6') + P('M-19 7L4-13L6-9L-15 10Z', c) + P('M-19 7L-2 15V19L-19 11Z', dk(c, .8)) + P('M-2 15L20 4V8L-2 19Z', '#EADBC0'),
    pain: c => `<g transform="rotate(-24)">` + P('M-23 0C-23-8-15-9 0-9S23-8 23 0S15 9 0 9S-23 8-23 0Z', c) + S('M-13 4L-8-5M-3 5L2-5M7 4L12-5', lt(c, .6), 3.2) + '</g>',
    gateau: c => P('M-19 9V-3L2-13L19-3V9Z', c) + P('M-19-3L2-13L19-3Z', lt(c, .4)) + S('M-19 3H19', lt(c, .6), 2.5),
    banane: c => P('M-19-9C-15 9 2 17 19 8L18 2C4 7-8-1-13-12Z', c) + P('M-19-9L-13-12L-14-16L-18-15Z', '#6A4B1F') + P('M19 8L18 2L21 4Z', '#6A4B1F') + S('M-15-6C-9 7 3 12 16 6', dk(c, .8), 1.6),
    mangue: c => P('M-17 4C-19-10-4-17 8-12C20-7 20 8 8 13C-3 17-15 14-17 4Z', c) + P('M-17 4C-15 14-3 17 8 13C2 10-9 10-17 4Z', '#DB4B2F') + P('M6-13C8-20 15-20 19-17C16-12 11-11 6-13Z', '#3F8A4A'),
    papaye: c => P('M-20 2C-20-12-4-14 8-10C18-7 23-1 20 4C16 13-20 15-20 2Z', '#E3B34A') + P('M-16 1C-15-8-3-10 7-7C14-5 18-1 16 3C12 9-16 11-16 1Z', c) + dots([[-7, 0], [-3, -2], [1, 1], [5, -1], [-2, 3], [9, 1]], 1.7, INK),
    ananas: c => P('M-11-4C-11 20 11 20 11-4C7-9-7-9-11-4Z', c) + S('M-9 0L7 13M-4-6L10 6M9 0L-7 13M4-6L-10 6', dk(c, .75), 1.6) + P('M0-6L-9-17L-2-12L0-20L2-12L9-17Z', '#3F8A4A'),
    orange: c => el(0, 0, 17, 16.5, c) + el(0, 0, 14, 13.5, lt(c, .7)) + [0, 1, 2, 3, 4, 5].map(i => `<path d="M0-2L4.5-11C2-12.5-2-12.5-4.5-11Z" fill="${c}" transform="rotate(${i * 60})"/>`).join(''),
    pasteque: () => P('M-21-6H21C19 9 10 16 0 16S-19 9-21-6Z', '#2F7D46') + P('M-17-6H17C15 6 8 12 0 12S-15 6-17-6Z', '#E2404F') + dots([[-8, -1], [0, 2], [8, -1], [-3, 7], [5, 6]], 1.5, INK),
    avocat: c => P('M-16 5C-17-4-6-7-1-14C4-18 11-14 13-7C18 8 8 17-2 16C-10 16-16 12-16 5Z', '#3B5F2B') + P('M-12 5C-12-2-3-5 1-11C5-14 8-11 9-6C13 7 5 13-2 12.500C-8 12-12 10-12 5Z', c) + el(-1, 4, 6, 6, '#8A5A33') + el(-3, 2, 2, 1.5, '#C08F62'),
    fruit: c => el(-6, 2, 11, 11, c) + el(9, 4, 9.5, 9.5, dk(c, .86)) + el(-10, -3, 3.5, 2.2, lt(c), -30) + S('M-5-8C-4-14 1-16 5-15', '#5B3A1E', 2) + P('M0-14C5-20 12-18 13-15C9-11 4-11 0-14Z', '#3F8A4A'),
    noix: c => [[-10, -5, 20], [6, -8, -25], [-3, 5, 60], [12, 5, 10], [-13, 9, -20]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8 0C-8-6-2-5 0-3.500C2-5 8-6 8 0S2 5 0 3.500C-2 5-8 6-8 0Z" fill="${c}"/>${S('M-5-1H-3M3 1H5M-4 2H-3', dk(c, .7), 1.3)}</g>`).join(''),
    crevette: c => [[-8, -4, 0], [9, 3, 150]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${S('M-8 6C-12-6 0-13 7-6C10-2 8 4 3 4', c, 7)}${S('M-9 1L-4-1M-5-6L-2-2M2-8L2-3', dk(c, .78), 1.4)}${P('M1 1L-4 7L4 8Z', dk(c, .85))}</g>`).join(''),
    verre: c => P('M-12-15H12L9 17H-9Z', '#DCE3F2') + P('M-10.5-7H10.500L8.5 15H-8.500Z', c) + P('M-8-4H-4L-4 12H-6.500Z', lt(c, .5)),
    bol: c => el(0, 3, 21, 17, dk(c, .55)) + el(0, 0, 21, 17, W) + el(0, 0, 17, 13, c) + el(-6, -4, 5, 2.2, lt(c, .6), -18),
    huile: c => P('M0-18C9-5 13 1 13 7A13 12 0 01-13 7C-13 1-9-5 0-18Z', c) + P('M-7 7C-7 3-5 0-3-3C-4 3-3 8 1 12C-4 12-7 10-7 7Z', lt(c, .6)),
    sucre: c => P('M-14-3L0-10L14-3V9L0 16L-14 9Z', dk(c, .9)) + P('M-14-3L0-10L14-3L0 4Z', c) + P('M0 4L14-3V9L0 16Z', dk(c, .8))
  };
  const FIX = {
    pate_mais: ['boule', '#F4DD8C'], akassa: ['feuille', '#F4EAD3'], amiwo: ['boule', '#D9622B'], gari: ['grains', '#EFCF74'], igname: ['boule', '#F3E7CC'], manioc: ['batons', '#F3E8CF'], patate: ['tranches', '#E8833A'], riz: ['grains', '#F2EFE6'], attieke: ['grains', '#F0DFA0'], spaghetti: ['nouilles', '#EBC76A'], couscous: ['grains', '#E3BE6B'], pain: ['pain', '#C98A4B'], avoine: ['bol', '#DCC39A'], mil: ['bol', '#B59C86'], pdt: ['tranches', '#F0D988'], plantain: ['tranches', '#EBC65A'], aloko: ['tranches', '#D2822A'],
    haricots: ['haricots', '#8C3B2E'], lentilles: ['haricots', '#7D5B35'], pois_chiches: ['haricots', '#DDB067'], soja: ['fromage', '#F2EAD6'], poulet: ['cuisse', '#B8692F'], boeuf: ['viande', '#7A3A2A'], porc: ['viande', '#C98272'], poisson: ['poisson', '#8FA6B8'], poisson_frit: ['poisson', '#C27A2C'], sardines: ['poisson', '#7F97AB'], crevettes: ['crevette', '#F08A6C'], oeuf: ['oeuf'], wagashi: ['fromage', '#C4353A'], yaourt: ['bol', '#FBFAF7'], lait: ['verre', '#FBFAF7'], lait_soja: ['verre', '#F3ECD9'], arachides: ['noix', '#C98F4E'], pate_arachide: ['bol', '#B9783F'], cajou: ['noix', '#E6C894'],
    legumes: ['feuilles', '#2F7D46'], gombo: ['gombo', '#5E9C45'], tomate: ['tomate', '#D8402F'], crudites: ['legumes', '#5FAE5B'], haricots_verts: ['batons', '#4B8F3F'], banane: ['banane', '#F4D35A'], mangue: ['mangue', '#F6A02E'], papaye: ['papaye', '#F0743A'], ananas: ['ananas', '#F2B92E'], orange: ['orange', '#F58A1F'], avocat: ['avocat', '#C6D77B'], huile: ['huile', '#F2B92E'], sauce_arachide: ['sauce', '#B0672D'], sauce_graine: ['sauce', '#C2431F']
  };
  // Aliments de la table FAO et de la reconnaissance photo : la forme se déduit du nom français
  const RULES = [
    [/^feuilles de|^épinards|^crincrin/i, 'feuilles', '#2F7D46'], [/^pomme cajou/i, 'fruit', '#E8603A'],
    [/^huile de palme|palme rouge$/i, 'huile', '#D9481F'], [/^huile|^margarine|^beurre/i, 'huile', '#F2C84B'], [/miel|confiture/i, 'huile', '#E08A1C'], [/^sucre/i, 'sucre', '#FFFFFF'], [/chocolat/i, 'sucre', '#7A4A2B'],
    [/soupe|babenda/i, 'sauce', '#D98A3A', 'f'], [/gombo|djoumbl/i, 'sauce', '#8DB255', 'g'], [/^sauce.*(feuille|crincrin|épinard|oseille)/i, 'sauce', '#4F8A45', 'f'], [/^sauce.*(arachide|sésame)/i, 'sauce', '#B0672D', 'p'], [/^sauce (graine|à l'huile rouge)/i, 'sauce', '#C2431F', 'p'], [/^sauce.*(mouton|bœuf)|yassa/i, 'sauce', '#C4532B', 'v'], [/^sauce|kédjénou/i, 'sauce', '#D5502F', 'p'],
    [/^jus|nectar|citronnade|soda/i, 'verre', '#F5A623'], [/café|ovomaltine/i, 'verre', '#6B4428'], [/^thé/i, 'verre', '#C77B2E'], [/eau de coco|^lait|fura au lait/i, 'verre', '#FBFAF7'], [/yaourt/i, 'bol', '#FBFAF7'], [/fromage|gouda|wagashi/i, 'fromage', '#E8B23A'],
    [/^bouillie|porridge|koko|^ogi|gappal/i, 'bol', '#E6D2A6'], [/kenkey|akassa|gonré|abla/i, 'feuille', '#EFDDB0'], [/foutou|foufou|pâte|^tô|boule|fura/i, 'boule', '#F1E0B0'],
    [/spaghetti|macaroni|nouille|vermicelle/i, 'nouilles', '#EBB95A'], [/^(niébé|voandzou|haricot|pois |fèves|graines de soja|gnon)|atassi|soumbala, /i, 'haricots', '#A9603A'],
    [/^riz|^fonio|^maïs|^mil|^sorgho|couscous|farine|cornflakes|weetabix|gari/i, 'grains', '#EBD9A3'], [/galette|biscuit/i, 'tranches', '#D39A4E'], [/pain de singe/i, 'fruit', '#C9B48A'], [/^pain|croissant/i, 'pain', '#C98A4B'], [/gâteau/i, 'gateau', '#E0A85A'],
    [/igname|manioc/i, 'batons', '#F3E8CF'], [/plantain|patate|pommes? de terre|taro|macabo/i, 'tranches', '#EBC070'],
    [/^œuf|omelette/i, 'oeuf'], [/crevette|crabe/i, 'crevette', '#F08A6C'], [/poulet|pintade/i, 'cuisse', '#B8692F'], [/escargot/i, 'noix', '#8A6A4A'], [/bœuf|mouton|chèvre|porc|lapin|chameau|foie|tripes|rognon|saucisse|corned/i, 'viande', '#8A4630'],
    [/poisson|silure|tilapia|carpe|maquereau|chinchard|capitaine|sardine|mérou|cabillaud|mulet|thon|anchois|barracuda/i, 'poisson', '#8FA6B8'],
    [/noix|graines|arachide|cajou$|souchet|cola/i, 'noix', '#C98F4E'], [/tomate|poivron rouge/i, 'tomate', '#D8402F'], [/carotte|courge|navet|aubergine|oignon|chou|poivron/i, 'legumes', '#5FAE5B'], [/feuille|épinard|crincrin|vernonia|grassé/i, 'feuilles', '#2F7D46'],
    [/pastèque|melon/i, 'pasteque'], [/orange|citron|clémentine|pamplemousse/i, 'orange', '#F58A1F'], [/raisin/i, 'fruit', '#6B4AA0'], [/mangue/i, 'mangue', '#F6A02E'], [/banane/i, 'banane', '#F4D35A'], [/./, 'fruit', '#E0703A']
  ];
  const memo = {};
  const kind = id => memo[id] || (memo[id] = FIX[id] || (() => { const n = typeof FOOD !== 'undefined' && FOOD[id] ? FOOD[id][0][0] : String(id).replace(/^x/, ''); return RULES.find(r => r[0].test(n)).slice(1); })());
  const SLOTS = { 1: [[50, 50, 1.4]], 2: [[33, 46, .95], [67, 55, .95]], 3: [[32, 41, .8], [68, 40, .8], [50, 68, .8]], 4: [[32, 35, .68], [68, 34, .68], [33, 66, .68], [67, 66, .68]] };
  function draw(items, cls = '') {
    const ids = Object.keys(items).filter(k => k !== 'huile' || Object.keys(items).length === 1).sort((a, b) => items[b] - items[a]).slice(0, 4), pos = SLOTS[Math.max(1, ids.length)];
    return `<svg class="dish ${cls}" viewBox="0 0 100 100" aria-hidden="true"><path class="rim" d="M50 1A49 49 0 1099 50L86 46L97 37A49 49 0 0050 1Z"/><circle cx="50" cy="50" r="38" class="well"/>${ids.map((id, i) => { const [f, c, x] = kind(id), [a, b, k] = pos[i]; return `<g transform="translate(${a} ${b}) scale(${k})">${G[f](c || '#E0703A', x)}</g>`; }).join('')}</svg>`;
  }
  /* Mesures de cuisine, en grammes. Ce sont des moyennes : la taille d'une boule change d'une maison à l'autre. */
  const U = {
    boule: [['boule', 'boules'], ['ball', 'balls'], ['bola', 'bolas'], 250], feuille: [['boule', 'boules'], ['parcel', 'parcels'], ['bola', 'bolas'], 250], grains: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 150], nouilles: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 130],
    tranches: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 40], batons: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 60], sauce: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 100], haricots: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 130],
    poisson: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 80], cuisse: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 90], viande: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 40], oeuf: [['œuf', 'œufs'], ['egg', 'eggs'], ['huevo', 'huevos'], 55], fromage: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 40], crevette: [['poignée', 'poignées'], ['handful', 'handfuls'], ['puñado', 'puñados'], 50],
    feuilles: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 80], legumes: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 80], gombo: [['louche', 'louches'], ['ladle', 'ladles'], ['cucharón', 'cucharones'], 80], tomate: [['tomate', 'tomates'], ['piece', 'pieces'], ['pieza', 'piezas'], 90],
    pain: [['morceau', 'morceaux'], ['piece', 'pieces'], ['trozo', 'trozos'], 60], gateau: [['part', 'parts'], ['slice', 'slices'], ['porción', 'porciones'], 70], bol: [['bol', 'bols'], ['bowl', 'bowls'], ['tazón', 'tazones'], 250], verre: [['verre', 'verres'], ['glass', 'glasses'], ['vaso', 'vasos'], 200], noix: [['poignée', 'poignées'], ['handful', 'handfuls'], ['puñado', 'puñados'], 30],
    huile: [['cuillère', 'cuillères'], ['tablespoon', 'tablespoons'], ['cucharada', 'cucharadas'], 12], sucre: [['morceau', 'morceaux'], ['cube', 'cubes'], ['terrón', 'terrones'], 5],
    banane: [['banane', 'bananes'], ['banana', 'bananas'], ['plátano', 'plátanos'], 110], mangue: [['mangue', 'mangues'], ['mango', 'mangoes'], ['mango', 'mangos'], 200], orange: [['fruit', 'fruits'], ['fruit', 'fruits'], ['fruta', 'frutas'], 140], fruit: [['fruit', 'fruits'], ['fruit', 'fruits'], ['fruta', 'frutas'], 100], avocat: [['moitié', 'moitiés'], ['half', 'halves'], ['mitad', 'mitades'], 90]
  };
  ['papaye', 'ananas', 'pasteque'].forEach(k => U[k] = [['tranche', 'tranches'], ['slice', 'slices'], ['rodaja', 'rodajas'], 120]);
  const SP = { yaourt: [['pot', 'pots'], ['pot', 'pots'], ['yogur', 'yogures'], 125], pate_arachide: [['cuillère', 'cuillères'], ['tablespoon', 'tablespoons'], ['cucharada', 'cucharadas'], 16] };
  return { draw, kind, unit: id => SP[id] || U[kind(id)[0]] || U.fruit, G };
})();
