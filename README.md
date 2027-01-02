# Cran

![Tests](https://github.com/Jimo0x/cran/actions/workflows/tests.yml/badge.svg)

Application Android d'entraînement : analyse de posture, séances à surcharge progressive, scan des plats et plans de repas. Tout fonctionne sur le téléphone, sans compte ni serveur. En français, anglais et espagnol.

![Séance, chrono de repos, progrès](docs/apercu.webp)

## Fonctions

- Programme calculé selon tes objectifs, ton matériel et tes dernières séries, avec échauffement progressif
- Deux types d'entraînement au choix : sport ou calisthénie
- Calisthénie : à la maison sans matériel ou avec barre, parallèles, anneaux, élastique et lest ; 13 figures, chacune avec ses étapes
- Programme adapté au type de corps, et zones prioritaires pour les femmes (fessiers, cuisses, taille, silhouette, bras, posture)
- 168 exercices animés, plus ceux que tu crées
- Records, calendrier, carte des muscles travaillés, tendance du poids
- Analyse de posture guidée par la caméra
- Reconnaissance des plats hors ligne et plans de repas avec des aliments ouest-africains
- Alertes de repos et rappels de séance
- Comptage des répétitions par la caméra, avec conseils de technique à voix haute
- L'erreur fréquente montrée à côté du bon geste
- Plats ouest-africains dessinés, quantités en boules et en louches
- Image de fin de séance à partager
- Mise à jour depuis l'application, sans perdre ses données

## Ouvrir le projet

Ouvre le dossier dans Android Studio, puis lance `app`. Android 8 ou plus récent. La configuration Gradle n'a pas encore été testée.

## Signature

La clé n'est pas dans le dépôt. Pour signer avec la tienne, crée `keystore.properties` à la racine :

```
storeFile=cran.keystore
storePassword=...
keyAlias=cran
keyPassword=...
```

Android refuse une mise à jour signée avec une autre clé.

## Organisation

Voir [ARCHITECTURE.md](ARCHITECTURE.md).

## Composants tiers

MediaPipe Pose, TensorFlow Lite Web et modèle AIY food_V1 (Apache 2.0). Carte du corps tirée de react-body-highlighter (MIT, © 2020 GV79). Police Figtree (SIL OFL 1.1).

Valeurs nutritionnelles : FAO. 2020. *FAO/INFOODS Food Composition Table for Western Africa (2019)*. Rome. Licence CC BY-NC-SA 3.0 IGO, usage non commercial. L'extrait `fao.js` garde cette licence ; la FAO n'approuve ni l'application ni cette adaptation.

## Licence

Tous droits réservés, voir [LICENSE](LICENSE). Les éléments tiers gardent leur licence.
