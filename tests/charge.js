// Charge les fichiers de l'application comme le ferait la page, sans navigateur.
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '../app/src/main/assets/www');
const src = f => fs.readFileSync(path.join(W, f), 'utf8').replace(/^'use strict';/, '');
module.exports = new Function(['data.js', 'fao.js', 'dishes.js', 'errs.js', 'reps.js', 'engine.js'].map(src).join('\n') + '\nreturn { PAT, SPLIT, ZONES, SKILLS, HOLD, HoldTimer, EX, FOOD, DISH, Dish, ERR, RepCounter, COUNT, FORM, TIPS, Engine };')();
module.exports.W = W;
