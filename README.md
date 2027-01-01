# Cran

Application Android d'entraînement : analyse de posture, séances à surcharge progressive, scan des plats et plans de repas. Tout fonctionne sur le téléphone, sans compte ni serveur. En français, anglais et espagnol.

![Séance, chrono de repos, progrès](docs/apercu.webp)

## Fonctions

- Programme calculé selon tes objectifs, ton matériel et tes dernières séries, avec échauffement progressif
- 62 exercices animés, plus ceux que tu crées
- Records, calendrier, carte des muscles travaillés, tendance du poids
- Analyse de posture guidée par la caméra
- Reconnaissance des plats hors ligne et plans de repas avec des aliments ouest-africains
- Alertes de repos et rappels de séance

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

MediaPipe Pose, TensorFlow Lite Web et modèle AIY food_V1 (Apache 2.0). Carte du corps tirée de react-body-highlighter (MIT, © 2020 GV79). Polices Bricolage Grotesque et Figtree (SIL OFL 1.1).
