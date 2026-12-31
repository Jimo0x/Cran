# Cran

Application Android d'entraînement : analyse de posture, séances à surcharge progressive, scan des plats et plans de repas. Tout fonctionne sur le téléphone, sans compte ni serveur. En français, anglais et espagnol.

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

MediaPipe Pose, TensorFlow Lite Web et le modèle AIY food_V1 (Apache 2.0). Polices Big Shoulders et Instrument Sans (SIL OFL 1.1).
