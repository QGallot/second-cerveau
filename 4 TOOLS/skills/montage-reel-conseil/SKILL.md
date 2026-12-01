---
name: montage-reel-conseil
description: Monter une vidéo de conseil filmée face caméra (reel vertical 9:16) avec le moteur La Fabrik et le style modèle de Quentin Gallot Immobilier (sous-titres continus, mots géants jaune/bleu, scènes motion pour les chiffres, fin avec question). À utiliser quand Quentin donne une vidéo filmée à monter ("monte ma vidéo", "dérushe", "fais le montage").
---

# Skill : Montage reel de conseil

Le moteur vit dans `~/Documents/Mes vidéos/` (hors vault). Process complet et décisions : `3 RESSOURCES/Process/Process - Montage reel conseil.md`. Instructions techniques du moteur : `~/Documents/Mes vidéos/skills/montage-video/SKILL.md`.

## Séquence

1. Nommer le dossier `videos/AAAA-MM-JJ-sujet-court/` (sujet lu dans la transcription, ou demandé), copier le rush dans `videos/<nom>/rush/1.mov`, écrire `selection.json` (`colle` 0.9, `vitesse` 1, `fps` 60).
2. `node montage/derusher.mjs videos/<nom>` : transcription et coupes.
3. `node montage/monter.mjs videos/<nom> mots` : index des mots avec leurs temps.
4. Écrire `plan.json` avec `"style_montage": "quentin-conseil"` : 5 à 6 mots géants (positions variées, `garde` 1,4 à 2,25 s), une scène (`scenes`) par chiffre annoncé, `fin` avec la question ou le mot-clé.
5. `... verifier`, puis `... stills t1,t2,...` (temps APRÈS le début de chaque mot géant et de chaque scène) et regarder les images.
6. `... rendu`, puis export de contrôle en 30 i/s (voir le process).
7. Copier l'export final sous `out/AAAA-MM-JJ Sujet court.mp4` et dans son dossier `GÉRARD/Vidéos finies/AAAA-MM-JJ Sujet court/` (un dossier par vidéo ; la description y sera écrite ensuite). Ne jamais renommer ni déplacer l'original.
8. Enchaîner avec le skill `description-video-conseil`.

## Règles du modèle

- Lisibilité mobile avant tout : sous-titres capitales 3 mots, mots géants lisibles au moins 1,4 s, jamais de petit texte.
- Pas plus de 20 % de plein écran : le visage reste à l'écran.
- Chaque chiffre annoncé : scène motion plein écran, et source à demander à Quentin pour la description.
- Fin : un seul appel à l'action, question ouverte OU mot-clé. Logo : `logos/logo-pastille-jaune.png`.
- Musique : gravée dans l'export (voir « Musique de fond »). Effets : `sons/` (CC0), le moteur les utilise tout seul.
- Ne jamais regarder un seul rendu comme preuve : vérifier sur images fixes ET annoncer à Quentin ce qui n'a pas été vu en lecture complète.

## Dynamisme et motion design (validé le 26/11/2026)

- **Panneau haut** : chaque carte motion porte `"panneau": true`. L'image descend (rognée en haut) et la carte occupe toute la largeur au-dessus. Une carte ne couvre jamais le visage ni un mot géant. Réglages facultatifs dans le plan : `panneau_dy` (190), `panneau_crop` (430) ; vérifier sur images fixes que les cheveux et les mains levées ne sont pas coupés.
- **Cartes** : aux moments clés (énumération, argument, parcours), une à la fois, uniquement les mots de Quentin. Environ 5 pour 1 min 45. Éviter le panneau presque vide : au moins 2 éléments qui arrivent vite.
- **Zooms et dézooms** : plan `cadrage` = `[{ "a": index du mot, "z": 1.0 à 1.17 }]`. Montée sur les moments forts, retour à 1,0 dans les passages calmes et pendant les cartes. Mouvement d'environ 0,7 s. Au-delà de 1,17 l'image devient floue.
- Contrôle : `verifier`, puis images fixes sur chaque carte et chaque mot géant voisin.

## Musique de fond

À chaque montage, chercher la musique libre de droits la plus adaptée au ton de la vidéo (Pixabay Music en priorité, licence réseaux sociaux et usage commercial vérifiée), proposer 2 ou 3 titres avec lien, télécharger seulement après l'accord de Quentin, puis la graver dans l'export (plan `son.musique`). Règles complètes, goûts de Quentin et calage sur le rythme : section « Musique de fond » du skill `video-presentation-complete`.

Réglages validés pour le conseil (26/11/2026) :
- **Départ énergique** : sauter l'introduction qui monte en crescendo. Mesurer le volume par tranches (`volumedetect`), couper à partir du passage plein avec un fondu d'entrée de 0,8 s, enregistrer sous `sons/<titre>-energique.mp3`.
- **Fichier plus long que la vidéo** (au moins 20 s de marge), sinon raccorder avec un second extrait (`acrossfade`). Un fichier trop juste a bloqué le mixage.
- **Volume** : `son.gain_musique` 0.4 (0.2 jugé trop faible).
- Titre retenu : « Modern Tech » de The_Mountain (Pixabay 171580), `sons/the-mountain-modern-tech-energique.mp3` (départ à 24 s).
