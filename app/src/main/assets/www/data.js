'use strict';
/* Données : exercices, aliments, recettes. Les textes sont [français, anglais, espagnol]. */

// motif, matériel, unité (r = répétitions, s = secondes), pas de charge en kg (0 = sans charge), niveau, impact, variante plus dure, noms, consignes
const EX = {};
function ex(id, pat, eq, unit, inc, lvl, impact, next, name, cue) { EX[id] = { id, pat, eq, unit, inc, lvl, impact, next, name, cue }; }

// Genou / squat
ex('squat_bw','squat','body','r',0,1,0,'split_squat',['Squat','Bodyweight squat','Sentadilla'],['Talons au sol, genoux dans l\'axe des pieds, descends lentement.','Heels down, knees in line with your feet, lower slowly.','Talones en el suelo, rodillas alineadas con los pies, baja despacio.']);
ex('split_squat','squat','body','r',0,2,0,'bulgarian',['Fente statique','Split squat','Zancada estática'],['Répétitions par jambe. Buste droit, genou avant stable.','Reps per leg. Chest tall, front knee steady.','Repeticiones por pierna. Torso erguido, rodilla delantera estable.']);
ex('bulgarian','squat','body','r',0,3,0,null,['Squat bulgare','Bulgarian split squat','Sentadilla búlgara'],['Pied arrière sur une chaise stable. Répétitions par jambe.','Rear foot on a sturdy chair. Reps per leg.','Pie trasero sobre una silla estable. Repeticiones por pierna.']);
ex('goblet','squat','db','r',2,1,0,null,['Squat gobelet','Goblet squat','Sentadilla goblet'],['Haltère contre la poitrine, coudes entre les genoux en bas.','Dumbbell against your chest, elbows inside knees at the bottom.','Mancuerna contra el pecho, codos entre las rodillas abajo.']);
ex('back_squat','squat','bb','r',5,1,0,null,['Squat barre','Back squat','Sentadilla con barra'],['Règle les sécurités du rack. Inspire, gaine, descends contrôlé.','Set the rack safeties. Breathe in, brace, lower under control.','Ajusta los seguros del rack. Inspira, tensa el abdomen y baja controlado.']);
// Hanche
ex('bridge','hinge','body','r',0,1,0,'bridge_sl',['Pont fessier','Glute bridge','Puente de glúteos'],['Pousse dans les talons, serre les fessiers en haut, sans cambrer.','Drive through your heels, squeeze glutes at the top, no arching.','Empuja con los talones, aprieta los glúteos arriba, sin arquear.']);
ex('bridge_sl','hinge','body','r',0,2,0,null,['Pont fessier une jambe','Single-leg bridge','Puente a una pierna'],['Répétitions par jambe. Garde le bassin horizontal.','Reps per leg. Keep your hips level.','Repeticiones por pierna. Mantén la pelvis horizontal.']);
ex('rdl_db','hinge','db','r',2,1,0,null,['Soulevé roumain haltères','Dumbbell Romanian deadlift','Peso muerto rumano con mancuernas'],['Charge par haltère. Recule les hanches, dos long, haltères près des jambes.','Load per dumbbell. Push hips back, long spine, weights close to your legs.','Carga por mancuerna. Lleva la cadera atrás, espalda larga, peso cerca de las piernas.']);
ex('deadlift','hinge','bb','r',5,2,0,null,['Soulevé de terre','Deadlift','Peso muerto'],['Barre contre les tibias, dos plat, pousse le sol. Arrête si le dos s\'arrondit.','Bar against shins, flat back, push the floor. Stop if your back rounds.','Barra contra las tibias, espalda plana, empuja el suelo. Para si la espalda se redondea.']);
// Poussée horizontale
ex('push_knee','pushh','body','r',0,1,0,'pushup',['Pompes sur genoux','Knee push-up','Flexiones de rodillas'],['Corps aligné des genoux aux épaules, coudes à 45°.','Straight line from knees to shoulders, elbows at 45°.','Cuerpo alineado de rodillas a hombros, codos a 45°.']);
ex('pushup','pushh','body','r',0,2,0,'push_decline',['Pompes','Push-up','Flexiones'],['Corps gainé, poitrine vers le sol, coudes à 45°.','Body tight, chest to floor, elbows at 45°.','Cuerpo firme, pecho al suelo, codos a 45°.']);
ex('push_decline','pushh','body','r',0,3,0,null,['Pompes déclinées','Decline push-up','Flexiones declinadas'],['Pieds sur une chaise stable, bassin aligné.','Feet on a sturdy chair, hips in line.','Pies sobre una silla estable, pelvis alineada.']);
ex('floor_press','pushh','db','r',2,1,0,null,['Développé au sol','Dumbbell floor press','Press en el suelo'],['Charge par haltère. Coudes qui touchent le sol en douceur.','Load per dumbbell. Let elbows touch the floor softly.','Carga por mancuerna. Los codos tocan el suelo con suavidad.']);
ex('bench','pushh','bb','r',2.5,1,0,null,['Développé couché','Bench press','Press de banca'],['Omoplates serrées, pieds au sol. Utilise les sécurités ou un pareur.','Shoulder blades squeezed, feet down. Use safeties or a spotter.','Omóplatos juntos, pies en el suelo. Usa seguros o un ayudante.']);
// Poussée verticale
ex('pike','pushv','body','r',0,1,0,'pike_high',['Pompes piquées','Pike push-up','Flexiones pica'],['Hanches hautes, tête vers le sol entre les mains.','Hips high, head towards the floor between your hands.','Cadera alta, cabeza hacia el suelo entre las manos.']);
ex('pike_high','pushv','body','r',0,3,0,null,['Pompes piquées surélevées','Elevated pike push-up','Flexiones pica elevadas'],['Pieds sur une chaise stable, descente lente.','Feet on a sturdy chair, slow descent.','Pies sobre una silla estable, bajada lenta.']);
ex('press_db','pushv','db','r',2,1,0,null,['Développé épaules haltères','Dumbbell shoulder press','Press de hombros con mancuernas'],['Charge par haltère. Côtes basses, sans cambrer.','Load per dumbbell. Ribs down, no arching.','Carga por mancuerna. Costillas abajo, sin arquear.']);
ex('press_bb','pushv','bb','r',2.5,2,0,null,['Développé militaire','Overhead press','Press militar'],['Fessiers serrés, barre proche du visage.','Glutes tight, bar close to your face.','Glúteos firmes, barra cerca de la cara.']);
// Tirage horizontal
ex('row_towel','pullh','body','r',0,1,0,null,['Superman avec tirage','Superman pull','Superman con tirón'],['Sur le ventre, décolle la poitrine et ramène les coudes vers les côtes.','Lying face down, lift your chest and pull elbows to your ribs.','Boca abajo, eleva el pecho y lleva los codos a las costillas.']);
ex('row_band','pullh','band','r',0,1,0,null,['Tirage élastique','Band row','Remo con banda'],['Coudes près du corps, serre les omoplates une seconde.','Elbows close, squeeze shoulder blades for a second.','Codos cerca del cuerpo, junta los omóplatos un segundo.']);
ex('row_db','pullh','db','r',2,1,0,null,['Rowing haltère','Dumbbell row','Remo con mancuerna'],['Répétitions par bras. Dos plat, coude vers la hanche.','Reps per arm. Flat back, elbow to hip.','Repeticiones por brazo. Espalda plana, codo a la cadera.']);
ex('row_bb','pullh','bb','r',2.5,1,0,null,['Rowing barre','Barbell row','Remo con barra'],['Buste penché et fixe, barre vers le nombril.','Torso bent and still, bar to your navel.','Torso inclinado y fijo, barra hacia el ombligo.']);
// Tirage vertical
ex('pulldown_band','pullv','band','r',0,1,0,null,['Tirage vertical élastique','Band pulldown','Jalón con banda'],['Élastique ancré en hauteur, coudes vers les côtes.','Band anchored high, elbows to your ribs.','Banda anclada arriba, codos hacia las costillas.']);
ex('negative','pullv','bar','r',0,1,0,'pullup',['Tractions négatives','Negative pull-up','Dominadas negativas'],['Monte avec une chaise, descends en 4 secondes.','Step up with a chair, lower over 4 seconds.','Sube con una silla, baja en 4 segundos.']);
ex('pullup','pullv','bar','r',0,2,0,null,['Tractions','Pull-up','Dominadas'],['Pars bras tendus, menton au-dessus de la barre.','Start from straight arms, chin over the bar.','Empieza con brazos extendidos, barbilla sobre la barra.']);
ex('swimmer','pullv','body','r',0,1,0,null,['Nageur au sol','Prone swimmer','Nadador en el suelo'],['Sur le ventre, bras en grand arc de la tête aux hanches.','Face down, sweep arms in a wide arc from head to hips.','Boca abajo, brazos en un gran arco de la cabeza a la cadera.']);
// Gainage
ex('plank','core','body','s',0,1,0,'plank_reach',['Planche','Plank','Plancha'],['Fessiers et abdos serrés, respire sans bloquer.','Glutes and abs tight, keep breathing.','Glúteos y abdomen firmes, respira sin bloquear.']);
ex('plank_reach','core','body','s',0,2,0,null,['Planche épaule touchée','Plank shoulder tap','Plancha tocando hombros'],['Touche une épaule puis l\'autre, bassin immobile.','Tap one shoulder then the other, hips still.','Toca un hombro y luego el otro, pelvis inmóvil.']);
ex('side_plank','core','body','s',0,1,0,null,['Planche latérale','Side plank','Plancha lateral'],['Durée par côté. Corps en ligne, hanche haute.','Time per side. Body in line, hip high.','Tiempo por lado. Cuerpo alineado, cadera alta.']);
ex('deadbug','core','body','r',0,1,0,null,['Dead bug','Dead bug','Dead bug'],['Bas du dos plaqué au sol, bras et jambe opposés.','Lower back pressed down, opposite arm and leg.','Zona lumbar pegada al suelo, brazo y pierna opuestos.']);
// Explosif
ex('jump_squat','power','body','r',0,2,1,null,['Squat sauté','Jump squat','Sentadilla con salto'],['Saute haut, réceptionne en douceur, genoux souples.','Jump high, land softly with bent knees.','Salta alto, aterriza suave con rodillas flexionadas.']);
ex('push_press','power','db','r',2,2,0,null,['Push press haltères','Dumbbell push press','Push press con mancuernas'],['Charge par haltère. Petite flexion puis poussée rapide.','Load per dumbbell. Small dip then fast drive.','Carga por mancuerna. Pequeña flexión y empuje rápido.']);
ex('broad_jump','power','body','r',0,1,1,null,['Saut en longueur','Broad jump','Salto de longitud'],['Sol non glissant. Replace-toi entre chaque saut.','Non-slip floor. Reset between jumps.','Suelo antideslizante. Recolócate entre saltos.']);
ex('fast_bridge','power','body','r',0,1,0,null,['Pont fessier rapide','Fast glute bridge','Puente rápido'],['Monte vite, descends en 2 secondes.','Up fast, down over 2 seconds.','Sube rápido, baja en 2 segundos.']);
// Correctifs
ex('chin_tuck','fix_neck','body','r',0,1,0,null,['Rétraction du menton','Chin tuck','Retracción de barbilla'],['Rentre le menton comme pour un double menton, tiens 3 secondes.','Draw your chin straight back, hold 3 seconds.','Lleva la barbilla hacia atrás, mantén 3 segundos.']);
ex('wall_slide','fix_shoulder','body','r',0,1,0,null,['Glissé de bras au mur','Wall slide','Deslizamiento en pared'],['Dos et avant-bras au mur, monte sans hausser les épaules.','Back and forearms on the wall, slide up without shrugging.','Espalda y antebrazos en la pared, sube sin encoger los hombros.']);
ex('clamshell','fix_hip','body','r',0,1,0,null,['Élévation latérale de jambe','Side-lying leg raise','Elevación lateral de pierna'],['Sur le côté, jambe tendue, monte sans rouler le bassin. Par côté.','On your side, leg straight, lift without rolling your hips. Per side.','De lado, pierna recta, sube sin girar la pelvis. Por lado.']);
ex('birddog','fix_trunk','body','r',0,1,0,null,['Bird dog','Bird dog','Bird dog'],['À quatre pattes, bras et jambe opposés, bassin stable. Par côté.','On all fours, opposite arm and leg, hips steady. Per side.','A cuatro patas, brazo y pierna opuestos, pelvis estable. Por lado.']);

// Ajouts de la version 3
ex('lunge_db','squat','db','r',2,2,0,null,['Fente avec haltères','Dumbbell lunge','Zancada con mancuernas'],['Répétitions par jambe, charge par haltère. Le genou arrière frôle le sol.','Reps per leg, load per dumbbell. Back knee just above the floor.','Repeticiones por pierna, carga por mancuerna. La rodilla trasera roza el suelo.']);
ex('front_squat','squat','bb','r',5,2,0,null,['Squat avant','Front squat','Sentadilla frontal'],['Barre sur l\'avant des épaules, coudes hauts, buste droit.','Bar on the front of your shoulders, elbows high, chest tall.','Barra sobre la parte delantera de los hombros, codos altos, torso erguido.']);
ex('step_up','squat','body','r',0,1,0,null,['Montée sur chaise','Step-up','Subida a la silla'],['Chaise stable contre un mur. Pousse avec la jambe du haut. Par jambe.','Sturdy chair against a wall. Push with the top leg. Per leg.','Silla estable contra la pared. Empuja con la pierna de arriba. Por pierna.']);
ex('wall_sit','squat','body','s',0,1,0,null,['Chaise contre le mur','Wall sit','Sentadilla en pared'],['Dos collé au mur, cuisses vers l\'horizontale, respire.','Back flat on the wall, thighs towards level, keep breathing.','Espalda pegada a la pared, muslos hacia la horizontal, respira.']);
ex('hip_thrust','hinge','bb','r',5,1,0,null,['Hip thrust','Hip thrust','Hip thrust'],['Omoplates sur le banc, barre protégée sur les hanches, monte sans cambrer.','Shoulder blades on the bench, padded bar on your hips, lift without arching.','Omóplatos en el banco, barra acolchada en la cadera, sube sin arquear.']);
ex('rdl_sl','hinge','db','r',2,2,0,null,['Soulevé roumain une jambe','Single-leg deadlift','Peso muerto a una pierna'],['Par jambe. Bassin face au sol, jambe arrière dans l\'axe du dos.','Per leg. Hips square to the floor, back leg in line with your spine.','Por pierna. Pelvis hacia el suelo, pierna trasera alineada con la espalda.']);
ex('back_ext','hinge','body','r',0,1,0,null,['Extension du dos','Back extension','Extensión de espalda'],['Sur le ventre, bras le long du corps, décolle la poitrine sans forcer.','Face down, arms by your sides, lift your chest gently.','Boca abajo, brazos a los lados, eleva el pecho sin forzar.']);
ex('push_close','pushh','body','r',0,2,0,null,['Pompes mains serrées','Close push-up','Flexiones cerradas'],['Mains sous la poitrine, coudes le long du corps.','Hands under your chest, elbows along your body.','Manos bajo el pecho, codos pegados al cuerpo.']);
ex('press_band','pushh','band','r',0,1,0,null,['Poussée à l\'élastique','Band press','Press con banda'],['Élastique derrière toi, pousse devant la poitrine sans hausser les épaules.','Band behind you, press in front of your chest without shrugging.','Banda detrás de ti, empuja al frente sin encoger los hombros.']);
ex('lateral_raise','pushv','db','r',1,1,0,null,['Élévations latérales','Lateral raise','Elevaciones laterales'],['Charge par haltère, légère. Monte jusqu\'aux épaules, coudes souples.','Load per dumbbell, keep it light. Lift to shoulder height, soft elbows.','Carga por mancuerna, ligera. Sube hasta los hombros, codos suaves.']);
ex('face_pull','pullh','band','r',0,1,0,null,['Tirage au visage','Face pull','Tirón a la cara'],['Tire l\'élastique vers le front, coudes hauts.','Pull the band to your forehead, elbows high.','Tira de la banda hacia la frente, codos altos.']);
ex('chinup','pullv','bar','r',0,2,0,null,['Tractions en supination','Chin-up','Dominadas supinas'],['Paumes vers toi. Pars bras tendus, sans balancer.','Palms facing you. Start from straight arms, no swinging.','Palmas hacia ti. Empieza con brazos extendidos, sin balanceo.']);
ex('pullover_db','pullv','db','r',2,1,0,null,['Pull-over','Dumbbell pullover','Pullover con mancuerna'],['Allongé, un haltère à deux mains, passe derrière la tête sans cambrer.','Lying down, one dumbbell in both hands, lower behind your head without arching.','Tumbado, una mancuerna con ambas manos, bájala tras la cabeza sin arquear.']);
ex('curl_db','arms','db','r',1,1,0,null,['Curl haltères','Dumbbell curl','Curl con mancuernas'],['Charge par haltère. Coudes fixes contre les côtes.','Load per dumbbell. Elbows still against your ribs.','Carga por mancuerna. Codos fijos contra las costillas.']);
ex('tri_db','arms','db','r',1,1,0,null,['Extension triceps','Overhead triceps extension','Extensión de tríceps'],['Un haltère à deux mains derrière la tête, coudes vers l\'avant.','One dumbbell in both hands behind your head, elbows forward.','Una mancuerna con ambas manos tras la cabeza, codos al frente.']);
ex('curl_bb','arms','bb','r',2.5,1,0,null,['Curl barre','Barbell curl','Curl con barra'],['Buste immobile, monte sans élan.','Torso still, lift without swinging.','Torso inmóvil, sube sin impulso.']);
ex('curl_band','arms','band','r',0,1,0,null,['Curl élastique','Band curl','Curl con banda'],['Pied sur l\'élastique, coudes fixes, redescends lentement.','Stand on the band, elbows still, lower slowly.','Pisa la banda, codos fijos, baja despacio.']);
ex('dips','arms','body','r',0,1,0,null,['Dips sur chaise','Chair dips','Fondos en silla'],['Chaise calée contre un mur. Descends jusqu\'à 90° aux coudes, pas plus.','Chair braced against a wall. Lower to 90° at the elbows, no further.','Silla apoyada en la pared. Baja hasta 90° en los codos, no más.']);
ex('calf','calf','body','r',0,1,0,null,['Montées sur la pointe','Calf raise','Elevación de talones'],['Monte haut, tiens une seconde, redescends lentement.','Rise high, hold one second, lower slowly.','Sube alto, mantén un segundo, baja despacio.']);
ex('calf_db','calf','db','r',2,1,0,null,['Mollets avec haltères','Dumbbell calf raise','Talones con mancuernas'],['Charge par haltère. Genoux tendus, sans rebond.','Load per dumbbell. Straight knees, no bouncing.','Carga por mancuerna. Rodillas extendidas, sin rebote.']);
ex('crunch','core','body','r',0,1,0,null,['Crunch','Crunch','Encogimiento abdominal'],['Enroule le haut du dos, sans tirer sur la nuque.','Curl your upper back, don\'t pull on your neck.','Enrolla la parte alta de la espalda, sin tirar del cuello.']);
ex('leg_raise','core','body','r',0,2,0,null,['Relevé de jambes','Leg raise','Elevación de piernas'],['Bas du dos collé au sol. S\'il décolle, plie les genoux.','Lower back pressed down. If it lifts, bend your knees.','Zona lumbar pegada al suelo. Si se despega, flexiona las rodillas.']);
ex('hollow','core','body','s',0,2,0,null,['Gainage creux','Hollow hold','Hollow'],['Bas du dos au sol, épaules et jambes décollées, respire.','Lower back down, shoulders and legs off the floor, breathe.','Zona lumbar en el suelo, hombros y piernas elevados, respira.']);
ex('knee_hang','core','bar','r',0,2,0,null,['Genoux à la poitrine, suspendu','Hanging knee raise','Rodillas al pecho colgado'],['Suspendu, monte les genoux sans balancer.','Hanging, lift your knees without swinging.','Colgado, sube las rodillas sin balanceo.']);
const EX_N = Object.keys(EX).length;

// Muscles principaux et secondaires, selon la carte du corps
const MUS = {
  squat:[['quadriceps','gluteal'],['hamstring','adductor']], hinge:[['hamstring','gluteal'],['lower-back']], pushh:[['chest'],['triceps','front-deltoids']], pushv:[['front-deltoids'],['triceps','trapezius']],
  pullh:[['upper-back'],['biceps','back-deltoids']], pullv:[['upper-back'],['biceps','forearm']], core:[['abs'],['obliques']], power:[['quadriceps','gluteal'],['calves']], arms:[['biceps'],['forearm']], calf:[['calves'],[]],
  fix_neck:[['neck'],['trapezius']], fix_shoulder:[['back-deltoids'],['trapezius']], fix_hip:[['abductors','gluteal'],[]], fix_trunk:[['lower-back'],['gluteal','abs']],
  tri_db:[['triceps'],[]], dips:[['triceps'],['chest']], push_close:[['triceps','chest'],['front-deltoids']], back_ext:[['lower-back'],['gluteal']], side_plank:[['obliques'],['abs']], face_pull:[['back-deltoids','trapezius'],['upper-back']], push_press:[['front-deltoids'],['triceps','quadriceps']], lateral_raise:[['front-deltoids','back-deltoids'],['trapezius']], swimmer:[['upper-back','back-deltoids'],['lower-back']]
};
const musc = e => MUS[e.id] || MUS[e.pat] || [[], []];
const MNAME = { chest:['Pectoraux','Chest','Pecho'], 'upper-back':['Haut du dos','Upper back','Espalda alta'], 'lower-back':['Bas du dos','Lower back','Zona lumbar'], trapezius:['Trapèzes','Traps','Trapecio'], 'front-deltoids':['Épaules','Shoulders','Hombros'], 'back-deltoids':['Arrière d\'épaule','Rear shoulders','Hombro posterior'], biceps:['Biceps','Biceps','Bíceps'], triceps:['Triceps','Triceps','Tríceps'], forearm:['Avant-bras','Forearms','Antebrazos'], abs:['Abdominaux','Abs','Abdominales'], obliques:['Obliques','Obliques','Oblicuos'], quadriceps:['Cuisses','Quads','Cuádriceps'], hamstring:['Ischios','Hamstrings','Isquios'], gluteal:['Fessiers','Glutes','Glúteos'], calves:['Mollets','Calves','Gemelos'], adductor:['Adducteurs','Adductors','Aductores'], abductors:['Abducteurs','Abductors','Abductores'], neck:['Cou','Neck','Cuello'] };
const PAT = { squat:['Jambes','Legs','Piernas'], hinge:['Hanches et fessiers','Hips and glutes','Cadera y glúteos'], pushh:['Poitrine','Chest','Pecho'], pushv:['Épaules','Shoulders','Hombros'], pullh:['Dos, tirage horizontal','Back, rows','Espalda, remo'], pullv:['Dos, tirage vertical','Back, pulls','Espalda, jalones'], arms:['Bras','Arms','Brazos'], calf:['Mollets','Calves','Gemelos'], core:['Gainage','Core','Core'], power:['Explosif','Power','Explosivo'], fix:['Posture','Posture','Postura'] };

// Mouvements d'intervalles : [nom, impact]
const HIIT = [
  [['Montées de genoux','High knees','Rodillas arriba'],1],
  [['Mountain climbers','Mountain climbers','Escaladores'],0],
  [['Squats rapides','Fast squats','Sentadillas rápidas'],0],
  [['Burpees','Burpees','Burpees'],1],
  [['Fentes alternées','Alternating lunges','Zancadas alternas'],0],
  [['Jumping jacks','Jumping jacks','Saltos de tijera'],1],
  [['Shadow boxing','Shadow boxing','Boxeo de sombra'],0],
  [['Pas chassés','Side shuffles','Desplazamientos laterales'],0]
];
const WARM = [['Marche sur place, bras actifs','March in place, arms active','Marcha en el sitio, brazos activos'],['Cercles de hanches et d\'épaules','Hip and shoulder circles','Círculos de cadera y hombros'],['Squats lents','Slow squats','Sentadillas lentas'],['Fente avec rotation du buste','Lunge with rotation','Zancada con rotación']];

/* Aliments : valeurs moyennes pour 100 g, tel que mangé.
   [noms, kcal, protéines, glucides, lipides, étiquettes, rôle (p/c/v/f), facteur cuit -> acheté] */
const FOOD = {
  pate_mais:[['Pâte de maïs','Maize dough (pâte)','Masa de maíz'],115,2.5,25,.6,'','c',.32],
  akassa:[['Akassa','Akassa','Akassa'],95,2,21,.5,'','c',.28],
  amiwo:[['Amiwo','Amiwo (red maize dough)','Amiwo'],160,3,26,5,'','c',.3],
  gari:[['Gari (sec)','Gari (dry)','Gari (seco)'],351,1.2,82.9,0.5,'','c',1],
  igname:[['Igname pilée','Pounded yam','Ñame machacado'],118,1.6,27.5,.2,'','c',1.15],
  manioc:[['Manioc bouilli','Boiled cassava','Yuca hervida'],121,1.1,27,0.3,'','c',1.15],
  patate:[['Patate douce','Sweet potato','Batata'],96,1.5,20.5,0.2,'','c',1.15],
  riz:[['Riz blanc cuit','Cooked white rice','Arroz blanco cocido'],115,2.3,25.5,0.2,'','c',.36],
  attieke:[['Attiéké','Attiéké','Attiéké'],160,1,38,.3,'','c',1],
  spaghetti:[['Spaghetti cuits','Cooked spaghetti','Espaguetis cocidos'],158,5.8,31,.9,'gluten','c',.42],
  couscous:[['Couscous de blé cuit','Cooked wheat couscous','Cuscús de trigo cocido'],112,3.8,23,.2,'gluten','c',.4],
  pain:[['Pain','Bread','Pan'],271,9.5,51,2.7,'gluten','c',1],
  avoine:[['Flocons d\'avoine','Rolled oats','Copos de avena'],380,13,67,7,'gluten','c',1],
  mil:[['Bouillie de mil','Millet porridge','Gachas de mijo'],70,2,14,.7,'','c',.2],
  pdt:[['Pomme de terre bouillie','Boiled potato','Patata hervida'],79,1.5,17.4,0.1,'','c',1.1],
  plantain:[['Banane plantain bouillie','Boiled plantain','Plátano macho hervido'],151,1.8,30.3,1.1,'','c',1.5],
  aloko:[['Aloko (plantain frit)','Fried plantain','Plátano frito'],375,2.1,51.7,16.9,'','c',1.4],
  haricots:[['Haricots cuits','Cooked beans','Alubias cocidas'],122,8.5,18.3,0.5,'','p',.42],
  lentilles:[['Lentilles cuites','Cooked lentils','Lentejas cocidas'],124,8.9,17.5,0.6,'','p',.4],
  pois_chiches:[['Pois chiches cuits','Cooked chickpeas','Garbanzos cocidos'],164,8.9,27,2.6,'','p',.42],
  soja:[['Fromage de soja (tofu)','Tofu','Tofu'],130,13,3,8,'soy','p',1],
  poulet:[['Poulet grillé sans peau','Grilled skinless chicken','Pollo asado sin piel'],149,29.5,0,3.5,'meat','p',1.35],
  boeuf:[['Bœuf maigre cuit','Lean cooked beef','Ternera magra cocida'],182,31.3,0,6.3,'meat','p',1.35],
  porc:[['Porc grillé','Grilled pork','Cerdo asado'],190,26.5,0,9.3,'meat pork','p',1.35],
  poisson:[['Poisson grillé','Grilled fish','Pescado a la plancha'],111.5,23.6,0,1.9,'fish','p',1.4],
  poisson_frit:[['Poisson frit','Fried fish','Pescado frito'],220,20,7,12,'fish gluten','p',1.3],
  sardines:[['Sardines en boîte','Canned sardines','Sardinas en lata'],239,24.8,0,15.5,'fish','p',1],
  crevettes:[['Crevettes cuites','Cooked shrimp','Gambas cocidas'],118.2,26,1.3,1,'fish','p',1.3],
  oeuf:[['Œuf','Egg','Huevo'],150.2,13.5,0.2,10.6,'egg','p',1.1],
  wagashi:[['Wagashi (fromage peul)','Wagashi cheese','Queso wagashi'],270,18,3,20,'milk','p',1],
  yaourt:[['Yaourt nature','Plain yogurt','Yogur natural'],82,2.9,7.1,4.7,'milk','p',1],
  lait:[['Lait demi-écrémé','Semi-skimmed milk','Leche semidesnatada'],48,3.4,4.6,1.8,'milk','p',1],
  lait_soja:[['Boisson au soja','Soy drink','Bebida de soja'],45,3,3.9,1.8,'soy','p',1],
  arachides:[['Arachides','Peanuts','Cacahuetes'],574,22.4,17.4,44.2,'nut','f',1],
  pate_arachide:[['Pâte d\'arachide','Peanut butter','Crema de cacahuete'],605,23.9,11,49.9,'nut','f',1],
  cajou:[['Noix de cajou','Cashews','Anacardos'],591,16.1,27.8,45.4,'nut','f',1],
  huile:[['Huile','Oil','Aceite'],900,0,0,100,'','f',1],
  avocat:[['Avocat','Avocado','Aguacate'],156,1.6,2.1,14.8,'','f',1.35],
  legumes:[['Légumes feuilles cuits (gboma)','Cooked leafy greens','Verduras de hoja cocidas'],44,3.4,4.2,0.7,'','v',1.3],
  gombo:[['Gombo cuit','Cooked okra','Okra cocida'],31,1.5,3.8,0.2,'','v',1.1],
  tomate:[['Tomates et oignons','Tomatoes and onions','Tomate y cebolla'],25,1,5,.2,'','v',1.1],
  crudites:[['Crudités (chou, carotte)','Raw cabbage and carrot','Col y zanahoria crudas'],30,1.2,6.5,.2,'','v',1.15],
  haricots_verts:[['Haricots verts','Green beans','Judías verdes'],44,2.2,5.8,0.3,'','v',1.1],
  banane:[['Banane','Banana','Plátano'],89,1.3,19.2,0.2,'','v',1.5],
  mangue:[['Mangue','Mango','Mango'],70,0.6,15.3,0.2,'','v',1.5],
  papaye:[['Papaye','Papaya','Papaya'],59,0.4,13,0.1,'','v',1.5],
  ananas:[['Ananas','Pineapple','Piña'],53,0.4,11.4,0.2,'','v',1.8],
  orange:[['Orange','Orange','Naranja'],44,0.7,8.7,0.4,'','v',1.4],
  sauce_arachide:[['Sauce arachide','Peanut sauce','Salsa de cacahuete'],135,5.7,3.3,10.4,'nut','f',1],
  sauce_graine:[['Sauce graine','Palm nut sauce','Salsa de palma'],199,1.7,5.1,18.8,'','f',1]
};

// Recettes : moment (b = matin, m = repas, s = collation), noms, aliments et grammes de base
const DISH = [
  ['b',['Bouillie de mil, lait et arachides','Millet porridge, milk and peanuts','Gachas de mijo, leche y cacahuetes'],{mil:300,lait:200,arachides:20}],
  ['b',['Omelette, pain et tomates','Omelette, bread and tomatoes','Tortilla, pan y tomate'],{oeuf:120,pain:80,tomate:100,huile:5}],
  ['b',['Avoine, yaourt et banane','Oats, yogurt and banana','Avena, yogur y plátano'],{avoine:60,yaourt:200,banane:100}],
  ['b',['Patate douce et œufs','Sweet potato and eggs','Batata y huevos'],{patate:250,oeuf:120,huile:5}],
  ['b',['Bouillie de mil au soja et mangue','Millet porridge with soy and mango','Gachas de mijo con soja y mango'],{mil:350,lait_soja:300,mangue:100}],
  ['b',['Igname, haricots et papaye','Yam, beans and papaya','Ñame, alubias y papaya'],{igname:150,haricots:150,papaye:120,huile:5}],
  ['m',['Pâte de maïs, poisson et gboma','Maize dough, fish and greens','Masa de maíz, pescado y verduras'],{pate_mais:300,poisson:150,legumes:200,huile:12}],
  ['m',['Riz, poulet et crudités','Rice, chicken and raw veg','Arroz, pollo y verduras crudas'],{riz:250,poulet:140,crudites:150,huile:10}],
  ['m',['Atassi : riz, haricots et œuf','Rice, beans and egg (atassi)','Arroz, alubias y huevo (atassi)'],{riz:200,haricots:150,oeuf:100,tomate:80,huile:10}],
  ['m',['Akassa, crevettes et gombo','Akassa, shrimp and okra','Akassa, gambas y okra'],{akassa:350,crevettes:160,gombo:200,huile:12}],
  ['m',['Igname pilée, poulet et sauce arachide','Pounded yam, chicken and peanut sauce','Ñame, pollo y salsa de cacahuete'],{igname:280,poulet:120,sauce_arachide:80,legumes:100}],
  ['m',['Amiwo, poulet et tomates','Amiwo, chicken and tomatoes','Amiwo, pollo y tomate'],{amiwo:250,poulet:140,tomate:120}],
  ['m',['Attiéké, sardines et crudités','Attiéké, sardines and raw veg','Attiéké, sardinas y verduras'],{attieke:200,sardines:110,crudites:150}],
  ['m',['Spaghetti au bœuf et tomates','Spaghetti with beef and tomatoes','Espaguetis con ternera y tomate'],{spaghetti:250,boeuf:120,tomate:180,huile:5}],
  ['m',['Lentilles, riz et légumes','Lentils, rice and greens','Lentejas, arroz y verduras'],{lentilles:280,riz:180,legumes:150,huile:12}],
  ['m',['Tofu, riz et haricots verts','Tofu, rice and green beans','Tofu, arroz y judías verdes'],{soja:200,riz:220,haricots_verts:150,huile:6}],
  ['m',['Pâte de maïs, wagashi et légumes','Maize dough, wagashi and greens','Masa de maíz, wagashi y verduras'],{pate_mais:280,wagashi:110,legumes:200}],
  ['m',['Pois chiches, patate douce et légumes','Chickpeas, sweet potato and greens','Garbanzos, batata y verduras'],{pois_chiches:250,patate:200,legumes:150,huile:10}],
  ['m',['Haricots, gari et avocat','Beans, gari and avocado','Alubias, gari y aguacate'],{haricots:300,gari:40,avocat:70,tomate:100}],
  ['m',['Poisson, pommes de terre et haricots verts','Fish, potatoes and green beans','Pescado, patatas y judías verdes'],{poisson:170,pdt:280,haricots_verts:150,huile:12}],
  ['s',['Yaourt et banane','Yogurt and banana','Yogur y plátano'],{yaourt:200,banane:100}],
  ['s',['Arachides et orange','Peanuts and orange','Cacahuetes y naranja'],{arachides:30,orange:150}],
  ['s',['Boisson soja et mangue','Soy drink and mango','Bebida de soja y mango'],{lait_soja:300,mangue:150}],
  ['s',['Œufs durs et ananas','Boiled eggs and pineapple','Huevos duros y piña'],{oeuf:100,ananas:150}],
  ['s',['Pois chiches et papaye','Chickpeas and papaya','Garbanzos y papaya'],{pois_chiches:100,papaye:150}]
];

// Restrictions : étiquettes d'aliments exclues
const DIET = {
  vegetarian:[['Végétarien','Vegetarian','Vegetariano'],['meat','fish']],
  vegan:[['Végan','Vegan','Vegano'],['meat','fish','egg','milk']],
  pork:[['Sans porc','No pork','Sin cerdo'],['pork']],
  gluten:[['Sans gluten','Gluten-free','Sin gluten'],['gluten']],
  milk:[['Sans lait','Dairy-free','Sin lácteos'],['milk']],
  nut:[['Sans arachide ni noix','No peanuts or nuts','Sin cacahuetes ni frutos secos'],['nut']],
  fish:[['Sans poisson ni crustacés','No fish or shellfish','Sin pescado ni marisco'],['fish']],
  egg:[['Sans œuf','Egg-free','Sin huevo'],['egg']],
  soy:[['Sans soja','Soy-free','Sin soja'],['soy']]
};
