# Cran

![Tests](https://github.com/Jimo0x/cran/actions/workflows/tests.yml/badge.svg)

Cran est un coach sportif pour Android. Il construit tes séances de musculation ou de calisthénie, compte tes répétitions avec la caméra et compose des repas avec des plats d'Afrique de l'Ouest. Il marche sans connexion et sans compte, en français, en anglais et en espagnol.

**[Télécharger la dernière version](https://github.com/Jimo0x/cran/releases/latest)** (Android 8 ou plus récent)

![Une séance de calisthénie, les étapes vers la première traction, une série de squat et le choix des zones à travailler](docs/apercu.webp)

## Ce que fait Cran

### S'entraîner

- **Sport, à la maison ou à la salle** : des séances selon tes objectifs (muscle, perte de graisse, force, explosivité, endurance, réathlétisation), ton niveau, ton matériel et ton temps. En salle, le programme utilise les machines, les poulies, les barres, les haltères et les appareils de cardio.
- **Calisthénie** : à la maison sans matériel, ou avec barre, parallèles, anneaux, élastique et lest. 13 figures, du L-sit au drapeau humain, avec leurs étapes.
- **Un programme qui te suit** : les charges, les répétitions et les étapes avancent selon tes dernières séries. Le type de corps règle le point de départ, et les femmes peuvent choisir des zones prioritaires.
- **213 exercices animés**, avec la consigne et, pour près de la moitié, l'erreur fréquente à côté du bon geste. Tu peux aussi créer les tiens.

### Se servir de la caméra

- Compter les répétitions et donner des conseils de technique à voix haute.
- Chronométrer certaines positions tenues, comme le gainage ou la suspension.
- Analyser la posture, de face et de profil.
- Reconnaître un plat et estimer ses calories.

### Manger et progresser

- Des plans de repas sur 7 jours qui respectent tes restrictions, avec des quantités en boules et en louches.
- Tes records, ton calendrier, tes muscles travaillés et la tendance de ton poids.
- Des rappels de séance, et une image à partager à la fin.

## Installer

1. Ouvre la [dernière version](https://github.com/Jimo0x/cran/releases/latest) sur ton téléphone et télécharge le fichier `.apk`.
2. Ouvre le fichier. Android te demande d'autoriser l'installation depuis ton navigateur : accepte.
3. Ensuite, Cran propose lui-même les mises à jour. Tes données sont gardées.

## Tes données

- Tes séances, tes mesures et tes réponses restent sur ton téléphone.
- Les photos de posture sont analysées sur place, puis effacées.
- L'app contacte GitHub pour savoir si une mise à jour existe. Ça se coupe dans les réglages.
- Une photo de plat ne quitte le téléphone que si tu ajoutes ta propre clé Claude, une option coupée au départ.

Cran donne des conseils d'entraînement, pas un avis médical. En cas de douleur ou de problème de santé, demande à un professionnel.

## Pour les développeurs

L'interface est en JavaScript, sans framework, dans une coque Android en Java. La détection du corps utilise MediaPipe Pose et la reconnaissance des plats TensorFlow Lite, directement sur le téléphone.

Ouvre le dossier dans Android Studio, puis lance `app`. Pour les tests :

```
node --test tests/*.test.js
```

Ces tests et la compilation Android tournent sur GitHub à chaque envoi de code. Le fonctionnement est expliqué dans [ARCHITECTURE.md](ARCHITECTURE.md).

<details>
<summary>Signer l'application avec ta propre clé</summary>

La clé n'est pas dans le dépôt. Crée `keystore.properties` à la racine :

```
storeFile=cran.keystore
storePassword=...
keyAlias=cran
keyPassword=...
```

Android refuse une mise à jour signée avec une autre clé.

</details>

## Licence et sources

Tous droits réservés, voir [LICENSE](LICENSE). Le code est publié pour être lu. Les éléments tiers gardent leur licence :

- MediaPipe Pose, TensorFlow Lite Web et modèle AIY food_V1 : Apache 2.0
- Carte du corps, tirée de react-body-highlighter : MIT, © 2020 GV79
- Police Figtree : SIL OFL 1.1
- Valeurs nutritionnelles : FAO. 2020. *FAO/INFOODS Food Composition Table for Western Africa (2019)*. Rome. Licence CC BY-NC-SA 3.0 IGO, usage non commercial. L'extrait `fao.js` garde cette licence ; la FAO n'approuve ni l'application ni cette adaptation.
