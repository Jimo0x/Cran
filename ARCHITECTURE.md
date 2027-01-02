# Cran : architecture, parcours et sécurité

## Ouvrir le projet
Ouvre ce dossier dans Android Studio, puis Run. La compilation Gradle est vérifiée à chaque push par GitHub Actions. La clé de signature n'est pas dans ce dépôt : voir README.md.

## Architecture
| Couche | Où | Rôle |
|---|---|---|
| Coque Android | `app/src/main/java` | WebView, permission caméra, choix et sauvegarde de fichiers, écran allumé |
| Interface | `assets/www/app.js`, `app.css` | Écrans, navigation, séance en direct, trois langues |
| Moteur | `assets/www/engine.js` | Programme, surcharge progressive, calories, plans de repas, mesures de posture |
| Données | `assets/www/data.js` | Exercices, aliments, recettes, restrictions |
| Vision, posture | `assets/www/pose` | MediaPipe Pose, exécuté sur le téléphone, hors ligne |
| Vision, repas | `assets/www/food`, `foodmap.js` | Modèle Google AIY food_V1 (2023 plats), hors ligne ; `foodmap.js` relie ses étiquettes à nos aliments |
| Vision, grammes (option) | API Claude | Appel direct depuis le téléphone, seulement si l'utilisateur met sa clé |
| Personnage animé | `assets/www/figs.js` | Poses clés par exercice ; coudes et genoux calculés |
| Illustrations | `assets/www/art` | Formes exportées de Graphite, animées en CSS |

Il n'y a pas de serveur. Pour distribuer l'app à d'autres personnes, il en faudrait un petit : comptes, synchronisation chiffrée, et relais vers l'API pour que personne n'ait à saisir de clé.

## Règles du moteur
- **Semaine** : chaque objectif distribue son poids entre six types de séance ; les jours vont aux types les mieux notés. Le HIIT ne dépasse jamais la moitié de la semaine, ni 3 séances.
- **Surcharge** : toutes les séries au maximum de la plage et RPE dans la cible : charge + un palier. Séries réussies : + 1 répétition. Repos dépassé de 50 % : même cible. Deux échecs de suite : charge - 7,5 %. Une semaine légère toutes les cinq semaines.
- **Calories** : Mifflin-St Jeor, puis facteur d'activité et objectifs. Jamais sous 1,1 fois le métabolisme de base. Aucun déficit avant 18 ans, si l'IMC est sous 18,5, pendant une grossesse, ou en cas de rapport difficile à la nourriture.
- **Masse grasse** : formule RFM (taille et tour de taille). Elle n'est pas estimée à partir des photos, car une image de téléphone ne le permet pas de façon fiable.
- **Changement de plage** : la charge est convertie par la formule d'Epley, arrondie vers le bas.
- **Posture** : médiane de 12 images par vue. Seuils : épaules et bassin 3°, tête 5°, genoux 8°, tête en avant 22°, buste 7°. Ce sont des choix pratiques, pas des seuils cliniques.

## Parcours critiques
- **Accueil** : une question par écran, les choix simples passent seuls à la suite. Posture et mesures peuvent être passées.
- **Analyse** : consigne en gros caractères lisible à 3 m, prise automatique après 1,5 s d'immobilité, signal sonore, deuxième vue, puis contrôle de concordance des proportions entre les deux vues.
- **Séance** : un anneau se vide autour du chrono, bleu à l'effort et gris au repos. Une séance interrompue reprend où elle en était. « J'ai mal » retire l'exercice du programme.

## Données de santé
- Stockées dans l'espace privé de l'app, protégé par le chiffrement du téléphone ; exclues des sauvegardes automatiques Android.
- Photos de posture : traitées en mémoire, jamais écrites ni envoyées.
- Photo de plat : envoyée à l'API seulement après activation par l'utilisateur.
- La politique de sécurité de la page n'autorise qu'une adresse externe, `api.anthropic.com`. La partie Android contacte aussi GitHub pour les mises à jour, sans envoyer de donnée personnelle.
- La clé API n'est pas incluse dans la copie de sauvegarde. Elle est lisible par quelqu'un qui aurait un accès root au téléphone.
- L'utilisateur peut enregistrer une copie et tout effacer.
- Avant une publication, il faudra encore : politique de confidentialité, déclaration des données de santé sur le Play Store, et étude de la loi applicable (au Bénin, le Code du numérique et l'APDP).

## Composants tiers
MediaPipe Pose, TensorFlow Lite Web et modèle AIY food_V1 (Apache 2.0). Carte du corps tirée de react-body-highlighter (MIT, © 2020 GV79). Police Figtree (SIL OFL 1.1).

## Ajouts de la version 3

- `body.js` : tracés de la carte des muscles, de face et de dos.
- `SessionService` : compte à rebours en notification et alerte de fin de repos quand l'app est en arrière-plan.
- `ReminderReceiver` : rappels les jours choisis, annulés si la séance du jour est faite, remis en place après un redémarrage.
- `engine.js` : séries d'échauffement (`ramp`), records (`records`), série de semaines (`streak`), charge par muscle (`load`), tendance du poids (`trend`).
- Le suivi du poids est masqué pour les moins de 18 ans, la grossesse et un rapport difficile à la nourriture.

## Ajouts de la version 3.1

- `reps.js` : compteur de répétitions. Il suit l'angle d'une articulation dans le squelette 3D de MediaPipe ; une répétition est un aller assez ample suivi d'un retour. Essayé sur 8 vidéos réelles (curl, développé, tractions, pompes, squats) : 59 répétitions sur 59 à 12 images par seconde. Les autres exercices utilisent le même principe mais n'ont pas encore été filmés.
- `fao.js` : 259 aliments de la table FAO/INFOODS pour l'Afrique de l'Ouest (2019). 35 aliments de `data.js` prennent aussi leurs valeurs dans cette table.
- `Updater`, `UpdateReceiver` : lecture de la dernière release GitHub, téléchargement, contrôle SHA-256, puis installation par-dessus avec `PackageInstaller`. Android refuse un fichier signé avec une autre clé.

### Publier une mise à jour

1. Augmenter `versionCode` et `versionName`.
2. Signer avec la même clé que les versions précédentes.
3. Publier une release GitHub avec un tag comme `v3.2` et y joindre l'APK. Le texte de la release s'affiche dans l'application.

Le Play Store interdit ce mode de mise à jour : il faudra le retirer pour une version Play Store.

## Ajouts de la version 3.2

- `reps.js` : règles de technique (`FORM`) lues à chaque répétition. Un conseil n'est dit que si le défaut revient deux fois de suite. La colonne n'est pas visible par MediaPipe : le dos rond n'est donc pas jugé. Les seuils sont calés sur 8 vidéos et restent des choix pratiques.
- `errs.js` et `Fig.bad` : l'erreur la plus courante, animée à côté du bon geste.
- `dishes.js` : dessin de chaque aliment et mesures de cuisine moyennes (boule, louche, morceau).
- `ShareProvider` : prête l'image de fin de séance à l'application choisie. L'image ne contient ni poids du corps, ni mesures, ni photo.
- `tests/` : lancer `node --test tests/*.test.js`.

## Calisthénie, depuis la version 3.4

- La première question est le type : calisthénie ou sport (`S.p.type`). Les deux gardent leurs propres réponses, et l'historique est commun.
- Calisthénie : `place` (`home`, sans matériel, ou `gear`), `gear` (barre, parallèles, anneaux, élastique, lest), `skills` (figures visées). `Engine.gear(p)` donne le matériel utilisable.
- `data.js` : les exercices déclarés avec `cali(...)` n'apparaissent que dans ce type. `SKILLS` décrit 13 figures, chacune avec une suite d'étapes `[exercice, objectif]`. Les objectifs sont des repères courants, pas des normes médicales.
- Une étape est validée quand deux séries atteignent l'objectif. `l` est le niveau qui ouvre la figure, `after` la figure qui l'ouvre aussi une fois maîtrisée.
- `Engine.caliSession` place les figures au début, puis la force de base. Les exercices de base changent toutes les 5 semaines. En mode prudent, aucune figure.
- `HoldTimer` (`reps.js`) chronomètre une figure tenue : le temps ne tourne que si la posture est bonne. Essayé sur des vidéos réelles pour la suspension et la planche, sur des squelettes simplifiés pour le L-sit et le front lever. Pas d'équilibre tête en bas.

## Zones et type de corps, depuis la version 3.5

- L'ordre des questions : langue, type d'entraînement, sexe, type de corps, puis, pour les femmes, `zones` et `gfocus`, et enfin les objectifs.
- `ZONES` (`data.js`) : chaque zone ajoute un à trois mouvements par séance, à tour de rôle (`Engine.zonePats`, `Engine.pickZone`). Les exercices `zone(...)` ne sont proposés que par ce biais. Une zone impose au moins une moitié de séances de renforcement.
- L'app dit clairement qu'on développe un muscle précis, mais qu'on ne choisit pas où le corps perd sa graisse.
- `S.p.morpho` (`ecto`, `meso`, `endo`, `none`) : règle le repos (± 15 s), la part de cardio quand l'objectif en contient, et le surplus calorique de départ (jamais vers le bas en mode protégé). Les études ne montrent pas que le type de corps prédit la réponse à l'entraînement : les réglages sont donc petits, et les séances et la balance prennent le relais.

## Salle de sport, depuis la version 3.6

- Pour le type « sport », la question `where` (`home` ou `gym`) suit le type. En salle, `Engine.gear` donne tout le matériel et la question du matériel disparaît.
- `gym(...)` (`data.js`) déclare 45 exercices proposés seulement en salle : machines (`mach`), poulies (`cable`), barres et haltères avec banc. `sub` précise le muscle (quad, ham, side, rear, bi, tri) et sert aussi aux remplacements.
- `SPLIT` et `Engine.gymSplit` : corps entier jusqu'à 2 séances de renforcement (3 pour un débutant), puis haut et bas, ou poussée, tirage et jambes. Une zone fessiers, cuisses ou silhouette donne plus de jours de jambes.
- `Engine.gymSession` : grands mouvements, puis isolation. Débutant : mouvements guidés d'abord. Ensuite : charges libres d'abord, machines pour finir. Les exercices changent toutes les 5 semaines.
- Endurance et HIIT se font sur tapis, vélo ou rameur (`s.cardio`, `mc` dans les intervalles), sans sauts.

## Design, depuis la version 3.3

Un fond neutre, du blanc et un seul bleu, celui du logo d'origine. Pas de forme décorative. La signature est la barre chargée : elle forme le logo et montre la semaine, un disque par séance faite. Une seule question par écran, y compris l'effort ressenti après une série.
