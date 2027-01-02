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

// Calisthénie : ces exercices n'apparaissent que dans ce type de programme
const cali = (...a) => { ex(...a); EX[a[0]].cali = 1; };
cali('hang','pullv','bar','s',0,1,0,null,['Suspension active','Active hang','Suspensión activa'],['Bras tendus, éloigne les épaules des oreilles et respire.','Straight arms, pull shoulders away from your ears and breathe.','Brazos rectos, aleja los hombros de las orejas y respira.']);
cali('aussie','pullh','bar','r',0,1,0,null,['Traction australienne','Australian pull-up','Remo invertido'],['Barre basse et solide. Corps droit, poitrine vers la barre.','Low, solid bar. Body straight, chest to the bar.','Barra baja y firme. Cuerpo recto, pecho a la barra.']);
cali('pull_high','pullv','bar','r',0,3,0,null,['Traction poitrine à la barre','Chest-to-bar pull-up','Dominada al pecho'],['Tire vite et fort, la barre touche le haut de la poitrine.','Pull fast and hard until the bar touches your upper chest.','Tira rápido y fuerte hasta tocar la barra con el pecho.']);
cali('mu_neg','pullv','bar','r',0,3,0,null,['Muscle-up négatif','Negative muscle-up','Muscle-up negativo'],['Monte avec un appui, puis descends très lentement à travers la transition.','Step up with support, then lower very slowly through the transition.','Sube con apoyo y baja muy lento pasando la transición.']);
cali('muscleup','pullv','bar','r',0,3,0,null,['Muscle-up','Muscle-up','Muscle-up'],['Tire explosif, passe les coudes au-dessus de la barre, puis pousse.','Explosive pull, get elbows over the bar, then press.','Tirón explosivo, pasa los codos sobre la barra y empuja.']);
cali('dip_bar','arms','para','r',0,2,0,null,['Dips aux barres','Parallel bar dips','Fondos en paralelas'],['Épaules basses. Descends jusqu\'à 90° aux coudes, pas plus.','Shoulders down. Lower to 90° at the elbows, no further.','Hombros abajo. Baja hasta 90° en los codos, no más.']);
cali('hs_lwall','pushv','body','s',0,1,0,null,['Équerre pieds au mur','Wall L-hold','Escuadra con pies en la pared'],['Mains au sol, pieds au mur à hauteur de hanches, bras tendus.','Hands down, feet on the wall at hip height, arms straight.','Manos en el suelo, pies en la pared a la altura de la cadera, brazos rectos.']);
cali('hs_chest','pushv','body','s',0,2,0,null,['Équilibre, ventre au mur','Chest-to-wall handstand','Vertical de cara a la pared'],['Marche au mur, pousse le sol loin de toi. Redescends en marchant.','Walk up the wall, push the floor away. Walk back down.','Sube caminando por la pared, empuja el suelo. Baja caminando.']);
cali('hs_back','pushv','body','s',0,2,0,null,['Équilibre, dos au mur','Back-to-wall handstand','Vertical de espaldas a la pared'],['Décolle un pied puis l\'autre du mur, et corrige avec les doigts.','Take one foot then the other off the wall, balance with your fingers.','Separa un pie y luego el otro de la pared, corrige con los dedos.']);
cali('handstand','pushv','body','s',0,3,0,null,['Équilibre libre','Free handstand','Vertical libre'],['Espace dégagé. Si tu pars en arrière, tourne et pose un pied.','Clear space. If you tip over, turn and step down.','Espacio libre. Si te vas hacia atrás, gira y apoya un pie.']);
cali('lsit_tuck','core','body','s',0,1,0,null,['L-sit groupé','Tuck L-sit','L-sit agrupado'],['Mains sur deux appuis bas et stables, genoux pliés, pieds décollés.','Hands on two low, stable supports, knees bent, feet off the floor.','Manos en dos apoyos bajos y firmes, rodillas dobladas, pies en el aire.']);
cali('lsit_one','core','body','s',0,2,0,null,['L-sit une jambe','One-leg L-sit','L-sit a una pierna'],['Une jambe tendue, l\'autre pliée. Change de côté à mi-temps.','One leg straight, the other bent. Switch halfway.','Una pierna recta, la otra doblada. Cambia a la mitad.']);
cali('lsit','core','body','s',0,3,0,null,['L-sit','L-sit','L-sit'],['Épaules basses, bras tendus, jambes à l\'horizontale.','Shoulders down, arms straight, legs level.','Hombros abajo, brazos rectos, piernas horizontales.']);
cali('pl_lean','pushh','body','s',0,1,0,null,['Planche penchée','Planche lean','Plancha inclinada'],['Bras tendus, avance les épaules devant les mains.','Arms straight, shift shoulders in front of your hands.','Brazos rectos, lleva los hombros por delante de las manos.']);
cali('frog','pushh','body','s',0,1,0,null,['Grenouille','Frog stand','Rana'],['Genoux sur les coudes, penche-toi, décolle les pieds.','Knees on your elbows, lean forward, lift your feet.','Rodillas sobre los codos, inclínate y levanta los pies.']);
cali('pl_tuck','pushh','body','s',0,2,0,null,['Planche groupée','Tuck planche','Plancha agrupada'],['Bras tendus, genoux à la poitrine, bassin à hauteur d\'épaules.','Arms straight, knees to chest, hips at shoulder height.','Brazos rectos, rodillas al pecho, cadera a la altura de los hombros.']);
cali('pl_adv','pushh','body','s',0,3,0,null,['Planche groupée avancée','Advanced tuck planche','Plancha agrupada avanzada'],['Dos plat, cuisses vers le sol, épaules bien en avant.','Flat back, thighs towards the floor, shoulders well forward.','Espalda plana, muslos hacia el suelo, hombros adelantados.']);
cali('planche','pushh','body','s',0,3,0,null,['Planche complète','Full planche','Plancha completa'],['Corps tendu à l\'horizontale, bras verrouillés. Demande des années.','Body straight and level, arms locked. Takes years.','Cuerpo recto y horizontal, brazos bloqueados. Lleva años.']);
cali('fl_tuck','pullh','bar','s',0,2,0,null,['Front lever groupé','Tuck front lever','Front lever agrupado'],['Bras tendus, genoux à la poitrine, dos parallèle au sol.','Arms straight, knees to chest, back parallel to the floor.','Brazos rectos, rodillas al pecho, espalda paralela al suelo.']);
cali('fl_adv','pullh','bar','s',0,3,0,null,['Front lever groupé avancé','Advanced tuck front lever','Front lever agrupado avanzado'],['Cuisses à la verticale, dos plat, tire la barre vers les hanches.','Thighs vertical, flat back, pull the bar towards your hips.','Muslos verticales, espalda plana, tira de la barra hacia la cadera.']);
cali('fl_one','pullh','bar','s',0,3,0,null,['Front lever une jambe','One-leg front lever','Front lever a una pierna'],['Une jambe tendue, l\'autre pliée. Change de jambe à chaque série.','One leg straight, the other bent. Switch legs each set.','Una pierna recta, la otra doblada. Cambia en cada serie.']);
cali('front_lever','pullh','bar','s',0,3,0,null,['Front lever','Front lever','Front lever'],['Corps tendu à l\'horizontale, bras tendus, abdos et fessiers serrés.','Body straight and level, arms straight, abs and glutes tight.','Cuerpo recto y horizontal, brazos rectos, abdomen y glúteos firmes.']);
cali('pistol_box','squat','body','r',0,2,0,null,['Pistol sur chaise','Pistol to chair','Pistol a la silla'],['Par jambe. Assieds-toi lentement sur une chaise calée, remonte sur une jambe.','Per leg. Sit slowly onto a braced chair, stand up on one leg.','Por pierna. Siéntate despacio en una silla firme y sube con una pierna.']);
cali('pistol','squat','body','r',0,3,0,null,['Pistol squat','Pistol squat','Pistol squat'],['Par jambe. Talon au sol, l\'autre jambe tendue devant.','Per leg. Heel down, other leg straight in front.','Por pierna. Talón en el suelo, la otra pierna recta al frente.']);
cali('archer','pushh','body','r',0,3,0,null,['Pompes archer','Archer push-up','Flexiones arquero'],['Mains très écartées, descends d\'un côté, l\'autre bras tendu. Par côté.','Hands very wide, lower to one side, other arm straight. Per side.','Manos muy abiertas, baja a un lado con el otro brazo recto. Por lado.']);
cali('push_one_high','pushh','body','r',0,3,0,null,['Pompe à un bras, main surélevée','Elevated one-arm push-up','Flexión a un brazo elevada'],['Main sur un appui stable, pieds écartés, bassin face au sol. Par bras.','Hand on a stable support, feet wide, hips square. Per arm.','Mano sobre un apoyo firme, pies separados, cadera recta. Por brazo.']);
cali('push_one','pushh','body','r',0,3,0,null,['Pompe à un bras','One-arm push-up','Flexión a un brazo'],['Pieds écartés, corps d\'un bloc, épaule basse. Par bras.','Feet wide, body in one piece, shoulder down. Per arm.','Pies separados, cuerpo en bloque, hombro abajo. Por brazo.']);
cali('push_incl','pushh','body','r',0,1,0,'pushup',['Pompes inclinées','Incline push-up','Flexiones inclinadas'],['Mains sur une table ou une chaise calée, corps droit.','Hands on a braced table or chair, body straight.','Manos en una mesa o silla firme, cuerpo recto.']);
cali('push_scap','pushh','body','r',0,1,0,null,['Pompes scapulaires','Scapular push-up','Flexiones escapulares'],['Bras tendus : laisse la poitrine descendre, puis pousse le sol.','Arms straight: let your chest sink, then push the floor away.','Brazos rectos: deja bajar el pecho y empuja el suelo.']);
cali('push_wide','pushh','body','r',0,2,0,null,['Pompes larges','Wide push-up','Flexiones abiertas'],['Mains une fois et demie la largeur d\'épaules, coudes à 60°.','Hands one and a half shoulder widths apart, elbows at 60°.','Manos a una vez y media los hombros, codos a 60°.']);
cali('push_diamond','pushh','body','r',0,2,0,null,['Pompes diamant','Diamond push-up','Flexiones diamante'],['Pouces et index se touchent sous la poitrine.','Thumbs and index fingers touch under your chest.','Pulgares e índices se tocan bajo el pecho.']);
cali('push_hindu','pushh','body','r',0,2,0,null,['Pompes hindoues','Hindu push-up','Flexiones hindúes'],['Fesses hautes, plonge vers l\'avant, puis redresse la poitrine.','Hips high, dive forward, then lift your chest.','Cadera alta, lánzate hacia delante y levanta el pecho.']);
cali('push_spider','pushh','body','r',0,2,0,null,['Pompes Spiderman','Spiderman push-up','Flexiones Spiderman'],['En descendant, amène un genou vers le coude. Alterne.','As you lower, bring one knee to your elbow. Alternate.','Al bajar, lleva una rodilla al codo. Alterna.']);
cali('push_pseudo','pushh','body','r',0,3,0,null,['Pompes pseudo-planche','Pseudo planche push-up','Flexiones pseudo plancha'],['Mains près des hanches, épaules en avant des mains.','Hands near your hips, shoulders ahead of your hands.','Manos cerca de la cadera, hombros por delante.']);
cali('push_clap','pushh','body','r',0,3,1,null,['Pompes claquées','Clap push-up','Flexiones con palmada'],['Pousse pour décoller les mains, réception coudes souples.','Push hard enough to leave the floor, land with soft elbows.','Empuja hasta despegar las manos, aterriza con codos suaves.']);
cali('wall_walk','pushv','body','r',0,2,0,null,['Marche au mur','Wall walk','Caminata en la pared'],['Pieds sur le mur, rapproche les mains, puis repars lentement.','Feet on the wall, walk your hands in, then slowly back out.','Pies en la pared, acerca las manos y vuelve despacio.']);
cali('hspu_neg','pushv','body','r',0,3,0,null,['Pompe en équilibre, descente','Handstand push-up negative','Flexión vertical negativa'],['Au mur, descends en 4 secondes, un coussin sous la tête.','Against the wall, lower for 4 seconds, cushion under your head.','En la pared, baja en 4 segundos con un cojín bajo la cabeza.']);
cali('hspu','pushv','body','r',0,3,0,null,['Pompes en équilibre au mur','Wall handstand push-up','Flexiones verticales en pared'],['Descends jusqu\'à frôler le sol, pousse sans cambrer.','Lower until you brush the floor, press without arching.','Baja hasta rozar el suelo, empuja sin arquear.']);
cali('tri_body','arms','body','r',0,2,0,null,['Extension triceps, corps incliné','Bodyweight triceps extension','Extensión de tríceps inclinada'],['Mains sur un appui stable, plie les coudes et passe la tête dessous.','Hands on a stable support, bend elbows, head goes under.','Manos en un apoyo firme, dobla codos y pasa la cabeza por debajo.']);
cali('row_post','pullh','body','r',0,1,0,null,['Tirage au poteau avec serviette','Towel row on a post','Remo en poste con toalla'],['Serviette autour d\'un poteau solide, penche-toi en arrière et tire.','Towel around a solid post, lean back and pull.','Toalla alrededor de un poste firme, inclínate atrás y tira.']);
cali('lunge_rev','squat','body','r',0,1,0,null,['Fente arrière','Reverse lunge','Zancada atrás'],['Recule un pied, genou près du sol, pousse sur le talon avant. Alterne.','Step back, knee near the floor, drive through the front heel. Alternate.','Da un paso atrás, rodilla cerca del suelo, empuja con el talón. Alterna.']);
cali('cossack','squat','body','r',0,2,0,null,['Squat cosaque','Cossack squat','Sentadilla cosaca'],['Pieds très écartés, descends sur une jambe, l\'autre tendue. Par côté.','Feet very wide, sit onto one leg, the other straight. Per side.','Pies muy separados, baja sobre una pierna, la otra recta. Por lado.']);
cali('shrimp','squat','body','r',0,3,0,null,['Squat crevette','Shrimp squat','Sentadilla camarón'],['Pied arrière tenu, pose le genou doucement derrière. Par jambe.','Hold the back foot, lower the knee softly behind. Per leg.','Sujeta el pie trasero, baja la rodilla suave atrás. Por pierna.']);
cali('sissy','squat','body','r',0,3,0,null,['Sissy squat','Sissy squat','Sentadilla sissy'],['Tiens un appui, talons décollés, penche-toi en arrière. Arrête si le genou tire.','Hold a support, heels up, lean back. Stop if your knee hurts.','Sujétate, talones arriba, inclínate atrás. Para si duele la rodilla.']);
cali('lunge_jump','power','body','r',0,2,1,null,['Fentes sautées','Jumping lunge','Zancadas con salto'],['Change de jambe en l\'air, réception silencieuse.','Switch legs in the air, land quietly.','Cambia de pierna en el aire, aterriza en silencio.']);
cali('good_bw','hinge','body','r',0,1,0,null,['Bonjour au poids du corps','Bodyweight good morning','Buenos días sin peso'],['Mains derrière la tête, recule les hanches, dos plat.','Hands behind your head, push hips back, flat back.','Manos tras la cabeza, cadera atrás, espalda plana.']);
cali('ham_slide','hinge','body','r',0,2,0,'nordic',['Curl ischios glissé','Sliding leg curl','Curl femoral deslizante'],['Bassin haut, talons sur un chiffon, glisse puis ramène.','Hips up, heels on a cloth, slide out then pull back.','Cadera alta, talones sobre un trapo, desliza y vuelve.']);
cali('nordic','hinge','body','r',0,3,0,null,['Curl nordique','Nordic curl','Curl nórdico'],['Chevilles bien calées, descends le plus lentement possible, rattrape-toi avec les mains.','Ankles well anchored, lower as slowly as you can, catch yourself with your hands.','Tobillos bien sujetos, baja lo más lento posible y frena con las manos.']);
cali('calf_one','calf','body','r',0,2,0,null,['Mollet sur une jambe','Single-leg calf raise','Gemelo a una pierna'],['Une main au mur, monte haut, descends lentement. Par jambe.','One hand on the wall, rise high, lower slowly. Per leg.','Una mano en la pared, sube alto y baja lento. Por pierna.']);
cali('superman','core','body','s',0,1,0,null,['Superman','Superman hold','Superman'],['À plat ventre, décolle bras et jambes, regarde le sol.','Face down, lift arms and legs, look at the floor.','Boca abajo, levanta brazos y piernas, mira al suelo.']);
cali('bicycle','core','body','r',0,1,0,null,['Vélo au sol','Bicycle crunch','Bicicleta'],['Coude vers le genou opposé, lentement, sans tirer sur la nuque.','Elbow to opposite knee, slowly, don\'t pull your neck.','Codo a la rodilla contraria, lento, sin tirar del cuello.']);
cali('climbers','core','body','r',0,1,0,null,['Grimpeur','Mountain climber','Escalador'],['En planche, amène un genou puis l\'autre, bassin stable.','In a plank, bring one knee in then the other, hips steady.','En plancha, lleva una rodilla y luego la otra, cadera estable.']);
cali('bear','core','body','s',0,1,0,null,['Position de l\'ours','Bear hold','Posición del oso'],['Genoux à 3 cm du sol, dos plat, respire.','Knees 3 cm off the floor, flat back, breathe.','Rodillas a 3 cm del suelo, espalda plana, respira.']);
cali('side_dip','core','body','r',0,2,0,null,['Planche latérale dynamique','Side plank hip lift','Plancha lateral dinámica'],['Descends la hanche près du sol et remonte. Par côté.','Lower your hip near the floor and lift. Per side.','Baja la cadera cerca del suelo y sube. Por lado.']);
cali('hollow_rock','core','body','r',0,2,0,null,['Bascule creuse','Hollow rock','Balanceo hueco'],['Bas du dos collé au sol, balance-toi d\'un bloc.','Lower back glued down, rock as one piece.','Zona lumbar pegada al suelo, balancéate en bloque.']);
cali('leg_comp','core','body','r',0,2,0,null,['Jambes tendues assis','Seated leg lift','Elevación de piernas sentado'],['Assis, mains devant, décolle les deux jambes tendues.','Seated, hands in front, lift both straight legs.','Sentado, manos delante, levanta las piernas rectas.']);
cali('vup','core','body','r',0,2,0,null,['V-up','V-up','V-up'],['Bras et jambes se rejoignent en haut, redescends sans poser.','Arms and legs meet at the top, lower without resting.','Brazos y piernas se juntan arriba, baja sin apoyar.']);
cali('dragon_neg','core','body','r',0,3,0,null,['Dragon flag, descente','Dragon flag negative','Dragon flag negativo'],['Tiens un appui fixe derrière la tête, descends d\'un bloc en 5 secondes.','Hold a fixed support behind your head, lower in one piece for 5 seconds.','Sujeta un apoyo fijo tras la cabeza, baja en bloque en 5 segundos.']);
cali('dragon_flag','core','body','r',0,3,0,null,['Dragon flag','Dragon flag','Dragon flag'],['Seules les épaules touchent. Hanches tendues du début à la fin.','Only your shoulders touch. Hips straight from start to finish.','Solo tocan los hombros. Cadera recta de principio a fin.']);
cali('scap_pull','pullv','bar','r',0,1,0,'negative',['Traction scapulaire','Scapular pull-up','Dominada escapular'],['Bras tendus, baisse les épaules pour monter de quelques centimètres.','Arms straight, pull your shoulders down to rise a few centimetres.','Brazos rectos, baja los hombros para subir unos centímetros.']);
cali('pull_band','pullv','band','r',0,1,0,null,['Traction avec élastique','Band-assisted pull-up','Dominada con banda'],['Élastique sous un pied ou un genou, monte le menton à la barre.','Band under a foot or knee, chin to the bar.','Banda bajo un pie o rodilla, barbilla a la barra.']); EX.pull_band.req = 'bar';
cali('pull_wide','pullv','bar','r',0,2,0,null,['Tractions larges','Wide pull-up','Dominadas abiertas'],['Mains plus larges que les épaules, tire les coudes vers le bas.','Hands wider than shoulders, drive elbows down.','Manos más abiertas que los hombros, codos hacia abajo.']);
cali('commando','pullv','bar','r',0,2,0,null,['Tractions commando','Commando pull-up','Dominadas comando'],['Mains l\'une devant l\'autre, la tête passe de chaque côté. Alterne.','Hands one in front of the other, head passes each side. Alternate.','Una mano delante de la otra, la cabeza pasa a cada lado. Alterna.']);
cali('lpull','pullv','bar','r',0,3,0,null,['Tractions en L','L-sit pull-up','Dominadas en L'],['Jambes tendues à l\'horizontale pendant toute la montée.','Legs straight and level all the way up.','Piernas rectas y horizontales durante toda la subida.']);
cali('archer_pull','pullv','bar','r',0,3,0,null,['Tractions archer','Archer pull-up','Dominadas arquero'],['Monte vers une main, l\'autre bras se tend. Par côté.','Pull towards one hand, the other arm straightens. Per side.','Sube hacia una mano, el otro brazo se estira. Por lado.']);
cali('typewriter','pullv','bar','r',0,3,0,null,['Tractions machine à écrire','Typewriter pull-up','Dominadas máquina de escribir'],['En haut, déplace-toi d\'une main à l\'autre sans redescendre.','At the top, slide from one hand to the other without lowering.','Arriba, muévete de una mano a otra sin bajar.']);
cali('pull_one_neg','pullv','bar','r',0,3,0,null,['Traction à un bras, descente','One-arm pull-up negative','Dominada a un brazo negativa'],['Monte à deux bras, lâche une main, descends en 5 secondes. Par bras.','Pull up with both, release one hand, lower for 5 seconds. Per arm.','Sube con ambos, suelta una mano, baja en 5 segundos. Por brazo.']);
cali('pull_one','pullv','bar','r',0,3,0,null,['Traction à un bras','One-arm pull-up','Dominada a un brazo'],['Épaule engagée avant de tirer. Coude douloureux : arrête.','Engage your shoulder before pulling. Elbow pain: stop.','Activa el hombro antes de tirar. Si duele el codo, para.']);
cali('hang_l','core','bar','s',0,2,0,null,['L-sit suspendu','Hanging L-sit','L-sit colgado'],['Suspendu, jambes tendues à l\'horizontale, sans balancer.','Hanging, legs straight and level, no swinging.','Colgado, piernas rectas y horizontales, sin balanceo.']);
cali('toes_bar','core','bar','r',0,3,0,null,['Pieds à la barre','Toes to bar','Pies a la barra'],['Monte les pieds à la barre sans élan, descends lentement.','Bring your feet to the bar without swinging, lower slowly.','Sube los pies a la barra sin impulso, baja despacio.']);
cali('wipers','core','bar','r',0,3,0,null,['Essuie-glaces','Windshield wipers','Limpiaparabrisas'],['Jambes hautes, passe de gauche à droite sans lâcher les épaules.','Legs high, move side to side with active shoulders.','Piernas altas, pasa de lado a lado con hombros activos.']);
cali('skin_cat','pullh','bar','r',0,2,0,null,['Passage arrière','Skin the cat','Vuelta atrás'],['Genoux groupés, passe les jambes sous la barre, reviens lentement. Barre assez basse.','Knees tucked, pass your legs under the bar, return slowly. Use a low bar.','Rodillas agrupadas, pasa las piernas bajo la barra y vuelve lento. Barra baja.']);
cali('bl_tuck','pullh','bar','s',0,2,0,null,['Back lever groupé','Tuck back lever','Back lever agrupado'],['Ventre vers le sol, bras tendus derrière, genoux à la poitrine.','Belly down, arms straight behind you, knees to chest.','Boca abajo, brazos rectos detrás, rodillas al pecho.']);
cali('bl_adv','pullh','bar','s',0,3,0,null,['Back lever groupé avancé','Advanced tuck back lever','Back lever agrupado avanzado'],['Dos plat, cuisses vers le sol, bras verrouillés.','Flat back, thighs towards the floor, arms locked.','Espalda plana, muslos hacia el suelo, brazos bloqueados.']);
cali('back_lever','pullh','bar','s',0,3,0,null,['Back lever','Back lever','Back lever'],['Corps tendu, ventre vers le sol, fessiers serrés.','Body straight, belly down, glutes tight.','Cuerpo recto, boca abajo, glúteos firmes.']);
cali('flag_tuck','core','bar','s',0,3,0,null,['Drapeau groupé','Tuck human flag','Bandera humana agrupada'],['Poteau vertical : bras du bas pousse, bras du haut tire.','Vertical pole: bottom arm pushes, top arm pulls.','Poste vertical: el brazo de abajo empuja, el de arriba tira.']);
cali('flag','core','bar','s',0,3,0,null,['Drapeau humain','Human flag','Bandera humana'],['Corps tendu de côté, les deux bras verrouillés.','Body straight out to the side, both arms locked.','Cuerpo recto de lado, los dos brazos bloqueados.']);
cali('support','arms','para','s',0,1,0,null,['Appui tendu aux barres','Parallel bar support hold','Apoyo en paralelas'],['Bras verrouillés, épaules loin des oreilles.','Arms locked, shoulders away from ears.','Brazos bloqueados, hombros lejos de las orejas.']);
cali('para_knee','core','para','r',0,1,0,null,['Genoux relevés aux barres','Parallel bar knee raise','Rodillas arriba en paralelas'],['En appui, monte les genoux à hauteur de hanches.','In support, lift knees to hip height.','En apoyo, sube las rodillas a la altura de la cadera.']);
cali('push_para','pushh','para','r',0,2,0,null,['Pompes profondes','Deep push-up','Flexiones profundas'],['Sur barres basses, la poitrine descend sous les mains.','On low bars, your chest goes below your hands.','En barras bajas, el pecho baja por debajo de las manos.']);
cali('dip_russian','arms','para','r',0,3,0,null,['Dips russes','Russian dip','Fondos rusos'],['En bas, pose les avant-bras sur les barres, puis reviens et pousse.','At the bottom, roll onto your forearms, then come back and press.','Abajo, apoya los antebrazos en las barras, vuelve y empuja.']);
cali('ring_row','pullh','rings','r',0,1,0,null,['Tirage aux anneaux','Ring row','Remo en anillas'],['Corps droit, plus les pieds avancent, plus c\'est dur.','Body straight; the further your feet, the harder it is.','Cuerpo recto; cuanto más adelante los pies, más difícil.']);
cali('ring_support','arms','rings','s',0,2,0,null,['Appui tendu aux anneaux','Ring support hold','Apoyo en anillas'],['Anneaux tournés vers l\'avant, bras tendus, immobile.','Rings turned out, arms straight, stay still.','Anillas giradas hacia fuera, brazos rectos, quieto.']);
cali('ring_push','pushh','rings','r',0,2,0,null,['Pompes aux anneaux','Ring push-up','Flexiones en anillas'],['Anneaux près du sol, garde-les contre toi.','Rings near the floor, keep them close to you.','Anillas cerca del suelo, mantenlas pegadas a ti.']);
cali('ring_pull','pullv','rings','r',0,2,0,null,['Tractions aux anneaux','Ring pull-up','Dominadas en anillas'],['Laisse les mains tourner naturellement en montant.','Let your hands turn naturally as you rise.','Deja que las manos giren de forma natural al subir.']);
cali('ring_dip','arms','rings','r',0,3,0,null,['Dips aux anneaux','Ring dip','Fondos en anillas'],['Tiens d\'abord l\'appui 30 secondes sans trembler.','First hold the support for 30 seconds without shaking.','Primero aguanta el apoyo 30 segundos sin temblar.']);
cali('w_pull','pullv','vest','r',2.5,3,0,null,['Tractions lestées','Weighted pull-up','Dominadas lastradas'],['Charge bien fixée, amplitude complète, sans élan.','Load well secured, full range, no swinging.','Carga bien sujeta, recorrido completo, sin impulso.']); EX.w_pull.req = 'bar';
cali('w_dip','arms','vest','r',2.5,3,0,null,['Dips lestés','Weighted dip','Fondos lastrados'],['Charge bien fixée, coudes à 90°, épaules basses.','Load well secured, elbows at 90°, shoulders down.','Carga bien sujeta, codos a 90°, hombros abajo.']); EX.w_dip.req = 'para';
cali('w_push','pushh','vest','r',2.5,2,0,null,['Pompes lestées','Weighted push-up','Flexiones lastradas'],['Gilet serré ou sac haut sur le dos, corps d\'un bloc.','Tight vest or bag high on your back, body in one piece.','Chaleco ajustado o mochila alta, cuerpo en bloque.']);
cali('w_squat','squat','vest','r',2.5,1,0,null,['Squat lesté','Weighted squat','Sentadilla lastrada'],['Gilet ou sac sur le dos, talons au sol, dos droit.','Vest or backpack on, heels down, back straight.','Chaleco o mochila, talones en el suelo, espalda recta.']);
/* Les figures : une suite d'étapes [exercice, objectif]. L'étape est validée quand deux séries atteignent l'objectif.
   La première est accessible, la dernière est la figure. Les seuils sont des repères courants en calisthénie, pas des normes. */
const SKILLS = {
  // l : niveau à partir duquel la figure est ouverte. after : figure qui l'ouvre aussi, une fois maîtrisée
  pullup:    { g: 'pull', eq: 'bar', l: 1, name: ['Première traction','First pull-up','Primera dominada'], steps: [['hang', 30], ['aussie', 12], ['negative', 5], ['chinup', 3], ['pullup', 5]] },
  muscleup:  { g: 'pull', eq: 'bar', l: 2, after: 'pullup', name: ['Muscle-up','Muscle-up','Muscle-up'], steps: [['pullup', 8], ['pull_high', 5], ['mu_neg', 5], ['muscleup', 1]] },
  frontlever:{ g: 'pull', eq: 'bar', l: 2, after: 'pullup', name: ['Front lever','Front lever','Front lever'], steps: [['pullup', 6], ['fl_tuck', 15], ['fl_adv', 12], ['fl_one', 8], ['front_lever', 5]] },
  backlever: { g: 'pull', eq: 'bar', l: 2, after: 'pullup', name: ['Back lever','Back lever','Back lever'], steps: [['skin_cat', 5], ['bl_tuck', 15], ['bl_adv', 12], ['back_lever', 5]] },
  onepull:   { g: 'pull', eq: 'bar', l: 3, after: 'frontlever', name: ['Traction à un bras','One-arm pull-up','Dominada a un brazo'], steps: [['pullup', 12], ['archer_pull', 5], ['pull_one_neg', 3], ['pull_one', 1]] },
  handstand: { g: 'push', eq: 'body', l: 1, name: ['Équilibre sur les mains','Handstand','Vertical'], steps: [['hs_lwall', 30], ['hs_chest', 45], ['hs_back', 30], ['handstand', 10]] },
  onearm:    { g: 'push', eq: 'body', l: 1, name: ['Pompe à un bras','One-arm push-up','Flexión a un brazo'], steps: [['pushup', 20], ['push_diamond', 15], ['archer', 8], ['push_one_high', 8], ['push_one', 3]] },
  hspu:      { g: 'push', eq: 'body', l: 2, after: 'handstand', name: ['Pompe en équilibre','Handstand push-up','Flexión vertical'], steps: [['pike', 15], ['pike_high', 10], ['hspu_neg', 5], ['hspu', 5]] },
  planche:   { g: 'push', eq: 'body', l: 2, after: 'handstand', name: ['Planche','Planche','Plancha'], steps: [['pl_lean', 30], ['frog', 30], ['pl_tuck', 15], ['pl_adv', 12], ['planche', 3]] },
  pistol:    { g: 'legs', eq: 'body', l: 1, name: ['Squat sur une jambe','Pistol squat','Sentadilla a una pierna'], steps: [['split_squat', 12], ['bulgarian', 10], ['pistol_box', 8], ['pistol', 5]] },
  lsit:      { g: 'core', eq: 'body', l: 1, name: ['L-sit','L-sit','L-sit'], steps: [['lsit_tuck', 20], ['lsit_one', 20], ['lsit', 15]] },
  dragon:    { g: 'core', eq: 'body', l: 2, after: 'lsit', name: ['Dragon flag','Dragon flag','Dragon flag'], steps: [['leg_raise', 12], ['hollow', 40], ['dragon_neg', 5], ['dragon_flag', 3]] },
  flag:      { g: 'core', eq: 'bar', l: 3, after: 'dragon', name: ['Drapeau humain','Human flag','Bandera humana'], steps: [['side_plank', 45], ['side_dip', 12], ['flag_tuck', 8], ['flag', 3]] }
};
const EX_N = Object.keys(EX).length;

// Muscles principaux et secondaires, selon la carte du corps
const MUS = {
  squat:[['quadriceps','gluteal'],['hamstring','adductor']], hinge:[['hamstring','gluteal'],['lower-back']], pushh:[['chest'],['triceps','front-deltoids']], pushv:[['front-deltoids'],['triceps','trapezius']],
  pullh:[['upper-back'],['biceps','back-deltoids']], pullv:[['upper-back'],['biceps','forearm']], core:[['abs'],['obliques']], power:[['quadriceps','gluteal'],['calves']], arms:[['biceps'],['forearm']], calf:[['calves'],[]],
  fix_neck:[['neck'],['trapezius']], fix_shoulder:[['back-deltoids'],['trapezius']], fix_hip:[['abductors','gluteal'],[]], fix_trunk:[['lower-back'],['gluteal','abs']],
  tri_db:[['triceps'],[]], dip_bar:[['triceps','chest'],['front-deltoids']], w_dip:[['triceps','chest'],['front-deltoids']], ring_dip:[['triceps','chest'],['front-deltoids']], dip_russian:[['triceps','chest'],['front-deltoids']], tri_body:[['triceps'],[]], support:[['triceps'],['front-deltoids']], ring_support:[['triceps','front-deltoids'],['chest']], push_diamond:[['triceps','chest'],['front-deltoids']], push_clap:[['chest','triceps'],['front-deltoids']], superman:[['lower-back'],['gluteal']], flag:[['obliques','upper-back'],['front-deltoids','abs']], flag_tuck:[['obliques','upper-back'],['front-deltoids','abs']], back_lever:[['upper-back','front-deltoids'],['lower-back','gluteal']], bl_adv:[['upper-back','front-deltoids'],['lower-back']], bl_tuck:[['upper-back','front-deltoids'],['abs']], nordic:[['hamstring'],['gluteal','calves']], ham_slide:[['hamstring','gluteal'],['abs']], cossack:[['quadriceps','adductor'],['gluteal']], sissy:[['quadriceps'],['abs']], hang:[['forearm'],['upper-back']], muscleup:[['upper-back','triceps'],['biceps','chest']], mu_neg:[['upper-back','triceps'],['biceps','chest']], pl_lean:[['front-deltoids'],['chest','abs']], frog:[['front-deltoids'],['triceps','forearm']], pl_tuck:[['front-deltoids'],['abs','chest']], pl_adv:[['front-deltoids'],['abs','chest']], planche:[['front-deltoids'],['abs','chest','gluteal']], fl_tuck:[['upper-back'],['abs','triceps']], fl_adv:[['upper-back'],['abs','triceps']], fl_one:[['upper-back','abs'],['triceps']], front_lever:[['upper-back','abs'],['triceps','gluteal']], hs_chest:[['front-deltoids','trapezius'],['triceps','abs']], hs_back:[['front-deltoids','trapezius'],['triceps','forearm']], handstand:[['front-deltoids','trapezius'],['forearm','abs']], dips:[['triceps'],['chest']], push_close:[['triceps','chest'],['front-deltoids']], back_ext:[['lower-back'],['gluteal']], side_plank:[['obliques'],['abs']], face_pull:[['back-deltoids','trapezius'],['upper-back']], push_press:[['front-deltoids'],['triceps','quadriceps']], lateral_raise:[['front-deltoids','back-deltoids'],['trapezius']], swimmer:[['upper-back','back-deltoids'],['lower-back']]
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
const WARM = [['Marche sur place, bras actifs','March in place, arms active','Marcha en el sitio, brazos activos'],['Cercles de hanches et d\'épaules','Hip and shoulder circles','Círculos de cadera y hombros'],['Squats lents','Slow squats','Sentadillas lentas'],['Fente avec rotation du buste','Lunge with rotation','Zancada con rotación'],['Cercles de poignets et appuis au sol','Wrist circles and palm presses','Círculos de muñecas y apoyos']];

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
