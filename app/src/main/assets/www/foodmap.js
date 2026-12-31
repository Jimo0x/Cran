'use strict';
/* Aliments en plus de data.js, puis correspondance entre les 2023 étiquettes du modèle et nos aliments.
   Le modèle (Google AIY food_V1, Apache 2.0) reconnaît un plat ; les quantités sont des portions courantes à ajuster. */
Object.assign(FOOD, {
  poulet_frit:[['Poulet frit','Fried chicken','Pollo frito'],260,24,9,14,'meat gluten','p',1.3],
  frites:[['Frites','French fries','Patatas fritas'],300,3.4,40,14.5,'','c',1.6],
  riz_gras:[['Riz au gras (jollof)','Jollof rice','Arroz jollof'],165,3.2,27,5,'','c',.4],
  ata:[['Beignets de haricots (ata)','Bean fritters (akara)','Buñuelos de alubias'],270,10,22,16,'','p',.6],
  nouilles:[['Nouilles sautées','Fried noodles','Fideos salteados'],175,5,24,6.5,'gluten','c',.5],
  soupe:[['Soupe de légumes','Vegetable soup','Sopa de verduras'],45,1.6,7,1.2,'','v',1],
  pizza:[['Pizza','Pizza','Pizza'],265,11,33,10,'gluten milk','c',1],
  burger:[['Hamburger','Hamburger','Hamburguesa'],255,14,24,12,'gluten meat','p',1],
  hotdog:[['Hot-dog','Hot dog','Perrito caliente'],270,10,22,15,'gluten meat pork','p',1],
  sandwich:[['Sandwich garni','Filled sandwich','Sándwich'],240,11,27,9.5,'gluten','c',1],
  beignet:[['Beignet sucré','Sweet doughnut','Buñuelo dulce'],400,6,49,20,'gluten egg milk','c',1],
  gateau:[['Gâteau','Cake','Pastel'],370,5,52,16,'gluten egg milk','c',1],
  glace:[['Glace','Ice cream','Helado'],205,3.6,24,11,'milk','c',1],
  fromage:[['Fromage','Cheese','Queso'],360,23,2,29,'milk','p',1],
  puree:[['Purée de pommes de terre','Mashed potato','Puré de patatas'],108,2,16,4,'milk','c',1],
  sushi:[['Sushi','Sushi','Sushi'],145,5.5,28,1,'fish','c',1],
  brochette:[['Brochette de viande','Meat skewer','Brocheta de carne'],215,25,2,12,'meat','p',1.3]
});
const PLATE = [
  [/^background/, null],
  [/^(Ugali|Sadza|Polenta|Kondowole|Dhindo|Mealie|Cornmeal|Pap$|Nsima)/i, { pate_mais: 300 }],
  [/^(Fufu|Pounded yam|Eba|Amala|Banku|Kenkey)/i, { igname: 280 }],
  [/^Gari/i, { gari: 80 }], [/^(Fried plantain|Tostones|Alloco|Mofongo|Kelewele)/i, { aloko: 150 }],
  [/^(Jollof|Spanish rice|Charleston red rice|Thieboudienne|Paella|Dirty rice)/i, { riz_gras: 280 }],
  [/^(Red beans and rice|Rice and beans|Waakye|Gallo pinto|Moros|Hoppin)/i, { riz: 200, haricots: 150 }],
  [/^(Egusi|Ogbono|Draw soup|Okra|Gumbo)/i, { gombo: 200, poisson: 80, huile: 10 }],
  [/^(Peppersoup|Fisherman|Bouillabaisse|Ukha|Psarosoup)/i, { soupe: 300, poisson: 100 }],
  [/^(Muamba|Chicken Mull|Peanut soup|Maafe|Mafe)/i, { sauce_arachide: 150, poulet: 120 }],
  [/(Hainanese chicken rice|Chicken rice|Claypot chicken|Nasi ayam|Chicken bog)/i, { riz: 200, poulet: 120 }],
  [/(fried rice|Nasi goreng|Pilaf|Biryani|\bArroz)/i, { riz: 260, huile: 10, legumes: 40 }],
  [/(chicken curry|Butter chicken|Chicken karahi|tikka masala|paprikash|Chicken Creole)/i, { poulet: 150, tomate: 100, huile: 12 }],
  [/(fried chicken|Chicken nugget|Chicken fingers|Hot chicken|Buffalo wing|Chicken Maryland|Karaage)/i, { poulet_frit: 180 }],
  [/(Tandoori|Ayam bakar|Roast chicken|Barbecue chicken|chicken|Ayam|Cornish game|Yassa)/i, { poulet: 170 }],
  [/(Shish|kebab|Kebap|Suya|Satay|Skewer|Souvlaki|Yakitori|Brochette|Anticucho|Shashlik)/i, { brochette: 150 }],
  [/(hamburger|burger|Slider)/i, { burger: 200 }], [/(hot dog|corn dog|Cheese dog)/i, { hotdog: 150 }],
  [/(sandwich|Panini|Bánh mì|Gyro|Shawarma|Taco|Burrito|Wrap|Croque|Submarine|Doner)/i, { sandwich: 220 }],
  [/pizza/i, { pizza: 220 }], [/(French fries|Cheese fries|Potato wedges|Poutine|Steak frites)/i, { frites: 160 }],
  [/(Mashed potato|Colcannon|Aligot)/i, { puree: 220 }], [/(Salt potatoes|Baked potato|potato(es)? O|Potato$|Jacket)/i, { pdt: 250 }],
  [/(Hummus|Falafel|Chana)/i, { pois_chiches: 180, huile: 10 }], [/(Lentil|\bDal\b|Mujaddara)/i, { lentilles: 250 }],
  [/(Acarajé|Akara|Vada|Moin)/i, { ata: 120 }], [/(baked beans|beans|Feijoada|Cassoulet|Bean pie|Ful)/i, { haricots: 250 }],
  [/(Spaghetti|Pasta|Macaroni|Lasagn|Penne|Carbonara|Bolognese|Fettuc|Linguin|Ravioli|Rigat)/i, { spaghetti: 260, tomate: 80, huile: 8 }],
  [/(ramen|noodle|Pad Thai|Chow mein|Lo mein|Mie goreng|Yakisoba|Beef chow fun|Udon|Vermicelli)/i, { nouilles: 280 }],
  [/couscous/i, { couscous: 250, legumes: 80 }], [/(White rice|Steamed rice|\bRice$|Coconut rice|Bap|Congee)/i, { riz: 250 }],
  [/(Omelet|Frittata|Tortilla de|Scrambled|Shakshouka|Menemen|Eggs|Fried egg\b|Boiled egg|Deviled egg|Soy egg|Tea egg)/i, { oeuf: 120, huile: 5 }],
  [/(Fried fish|Fish and chips|Fish fry|Tempura|Escabeche)/i, { poisson_frit: 170 }],
  [/(Shrimp|Prawn|Lobster|Crab|Scampi)/i, { crevettes: 160 }],
  [/(fish|Tilapia|Salmon|Sardine|Mackerel|Tuna|Cod|Smokie|Ceviche|Pescado)/i, { poisson: 170 }],
  [/(Steak|Roast beef|Beef|Stroganoff|Meatball|Brisket|Bulgogi|Goulash|Ragout|Stew|Tagine|Oxtail)/i, { boeuf: 150, tomate: 60, huile: 5 }],
  [/(pork|Ribs|Ham|Bacon|Carnitas|Griot|Sausage|Bratwurst|Chorizo)/i, { porc: 150 }],
  [/(salad|Coleslaw|Tabbouleh|Crudit)/i, { crudites: 200, huile: 12 }], [/(tofu)/i, { soja: 180 }],
  [/(sushi|Maki|Nigiri|Sashimi|Onigiri)/i, { sushi: 200 }],
  [/(ice cream|Gelato|Sundae|Frozen yogurt|Banana split|Sorbet|Frozen banana)/i, { glace: 120 }],
  [/(Doughnut|Donut|Beignet|Puff-puff|Mandazi|Bofrot|Churro|Fritter|Berliner|Oliebol)/i, { beignet: 90 }],
  [/Black pudding|Blood/i, null], [/(cake|Brownie|Muffin|Gâteau|Tart|Pie|Cookie|Biscuit|Pudding|Waffle|Pancake|Crêpe|Torte)/i, { gateau: 110 }],
  [/(bread|Baguette|Toast|Naan|\bPita\b|Chapati|Roti|Bun|Focaccia|Bagel|Croissant)/i, { pain: 90 }],
  [/(porridge|Oatmeal|Granola|Muesli|Ogi|Akamu|Gruel)/i, { mil: 300 }], [/(yogurt|Kefir|Raita)/i, { yaourt: 180 }],
  [/(cheese|Fondue)/i, { fromage: 60 }], [/(soup|broth|Chowder|Bisque|Borscht|Minestrone)/i, { soupe: 350 }],
  [/(Peanut butter)/i, { pate_arachide: 30 }], [/(guacamole|avocado)/i, { avocat: 100 }]
];
const FoodAI = {
  run: null, labels: null,
  load() { return FoodAI.p = FoodAI.p || FoodAI.init().catch(e => { FoodAI.p = null; throw e; }); },
  async init() {
    window.exports = window.exports || {};
    if (!window.tfweb) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'food/tflite_web_api_client.js'; s.onload = ok; s.onerror = ko; document.head.append(s); });
    tfweb.tflite_web_api.setWasmPath(new URL('food/', document.baseURI).href);
    FoodAI.labels = (await (await fetch('food/labels.txt')).text()).split('\n').map(x => x.replace(/^"+|"+$/g, '').trim());
    FoodAI.run = await tfweb.TFLiteWebModelRunner.create('food/food.tflite', { numThreads: 1 });
  },
  one(img, x, y, s) {
    const c = FoodAI.c = FoodAI.c || Object.assign(document.createElement('canvas'), { width: 192, height: 192 }), g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, x, y, s, s, 0, 0, 192, 192);
    const d = g.getImageData(0, 0, 192, 192).data, b = FoodAI.run.getInputs()[0].data();
    for (let k = 0, j = 0; k < d.length; k += 4) { b[j++] = d[k]; b[j++] = d[k + 1]; b[j++] = d[k + 2]; }
    FoodAI.run.infer(); return Uint8Array.from(FoodAI.run.getOutputs()[0].data());
  },
  map(label) { for (const [re, it] of PLATE) if (re.test(label)) return it; return null; },
  /* L'image entière, puis quatre zones pour trouver aussi les accompagnements. */
  async guess(img, W, H) {
    await FoodAI.load();
    const s = Math.min(W, H), x0 = (W - s) / 2, y0 = (H - s) / 2, q = s * .62, zones = [[x0, y0, s, 1], [x0, y0, q, .75], [x0 + s - q, y0, q, .75], [x0, y0 + s - q, q, .75], [x0 + s - q, y0 + s - q, q, .75]], best = {};
    let top = [0, ''];
    for (const [x, y, z, w] of zones) {
      const o = FoodAI.one(img, x, y, z), seen = {};
      o.forEach((v, i) => { if (v < 8 || !i) return; const l = FoodAI.labels[i], it = FoodAI.map(l); if (v * w > top[0]) top = [v * w, l]; if (it) { const k = Object.keys(it).join('+'); (seen[k] = seen[k] || { s: 0, it }).s += v / 255 * w; } });
      for (const k in seen) if (!best[k] || seen[k].s > best[k].s) best[k] = seen[k];
      await new Promise(r => setTimeout(r));
    }
    return { list: Object.values(best).filter(b => b.s >= .1).sort((a, b) => b.s - a.s).slice(0, 5), label: top[1], score: top[0] / 255 };
  }
};
