'use strict';
/* L'erreur la plus courante de chaque exercice : défaut montré par le personnage, puis ce qu'il faut corriger. */
const ERR = (() => {
  const o = {}, add = (ids, kind, ...x) => ids.split(' ').forEach(i => o[i] = { kind, x });
  add('squat_bw goblet back_squat front_squat', 'lean', 'Le buste plonge en avant. Garde la poitrine haute et le poids au milieu du pied.', 'The chest dives forward. Keep it up and your weight over mid-foot.', 'El pecho cae hacia delante. Mantenlo alto y el peso en medio del pie.');
  add('split_squat bulgarian lunge_db', 'lean', 'Le buste s\'écrase sur la cuisse. Descends tout droit, comme un ascenseur.', 'The torso folds onto the thigh. Drop straight down, like a lift.', 'El torso se dobla sobre el muslo. Baja recto, como un ascensor.');
  add('wall_sit', 'tall', 'Les hanches restent trop hautes. Descends jusqu\'à des cuisses horizontales.', 'Hips stay too high. Slide down until thighs are level.', 'La cadera queda muy alta. Baja hasta tener los muslos horizontales.');
  add('rdl_db deadlift rdl_sl row_db row_bb', 'round', 'Le dos s\'arrondit. Sors la poitrine, serre les abdos, et allège si tu n\'y arrives pas.', 'The back rounds. Chest out, brace your abs, and go lighter if you can\'t hold it.', 'La espalda se redondea. Saca el pecho, aprieta el abdomen y baja el peso si no puedes.');
  add('bridge bridge_sl hip_thrust fast_bridge', 'half', 'Le bassin s\'arrête à mi-chemin. Monte jusqu\'à aligner épaules, hanches et genoux.', 'Hips stop halfway. Lift until shoulders, hips and knees line up.', 'La cadera se queda a medias. Sube hasta alinear hombros, cadera y rodillas.');
  add('pushup push_knee push_decline push_close plank_reach', 'sag', 'Le bassin s\'affaisse. Serre les fesses et les abdos, le corps reste d\'un bloc.', 'Hips sag. Squeeze glutes and abs, keep the body in one piece.', 'La cadera se hunde. Aprieta glúteos y abdomen, el cuerpo en bloque.');
  add('plank', 'sag', 'Le bassin tombe et le bas du dos se creuse. Remonte-le à hauteur des épaules.', 'Hips drop and the lower back arches. Bring them up to shoulder level.', 'La cadera cae y la zona lumbar se arquea. Súbela a la altura de los hombros.');
  add('bench floor_press', 'low', 'La descente s\'arrête trop haut. Descends sous contrôle jusqu\'en bas.', 'You stop too high. Lower under control all the way.', 'La bajada se queda corta. Baja con control hasta el final.');
  add('press_db press_bb push_press tri_db', 'arch', 'Le dos se cambre pour pousser. Serre les fesses et rentre les côtes.', 'The back arches to push. Squeeze glutes and tuck your ribs.', 'La espalda se arquea para empujar. Aprieta glúteos y baja las costillas.');
  add('curl_db curl_bb curl_band', 'swing', 'Le buste donne de l\'élan. Coudes contre les côtes, seul l\'avant-bras bouge.', 'The torso swings. Elbows by your ribs, only the forearm moves.', 'El torso se balancea. Codos pegados, solo se mueve el antebrazo.');
  add('row_band face_pull pulldown_band', 'swing', 'Tu tires avec le poids du corps. Buste fixe, les omoplates se serrent d\'abord.', 'You pull with body weight. Torso still, squeeze shoulder blades first.', 'Tiras con el peso del cuerpo. Torso quieto, junta primero las escápulas.');
  add('pullup chinup', 'half', 'Tu t\'arrêtes à mi-hauteur. Mieux vaut trois répétitions complètes que huit demies.', 'You stop halfway. Three full reps beat eight half ones.', 'Te quedas a medias. Mejor tres completas que ocho a medias.');
  add('dips', 'half', 'Les coudes plient à peine. Descends jusqu\'à un angle droit, pas plus bas.', 'Elbows barely bend. Lower to a right angle, no further.', 'Los codos apenas se doblan. Baja hasta el ángulo recto, no más.');
  add('lateral_raise', 'high', 'Les mains montent trop haut. Arrête à hauteur d\'épaules.', 'Hands go too high. Stop at shoulder height.', 'Las manos suben demasiado. Para a la altura de los hombros.');
  add('calf calf_db', 'half', 'Le talon décolle à peine. Monte tout en haut, marque un temps, redescends.', 'The heel barely lifts. Go right up, pause, come down.', 'El talón apenas sube. Arriba del todo, pausa y baja.');
  add('knee_hang', 'swing', 'Le corps se balance. Ralentis et monte les genoux sans élan.', 'The body swings. Slow down and lift knees without momentum.', 'El cuerpo se balancea. Ve más lento y sube sin impulso.');
  return o;
})();
