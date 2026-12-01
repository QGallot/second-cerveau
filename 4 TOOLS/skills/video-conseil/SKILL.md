---
name: video-conseil
description: Point d'entrée pour toute vidéo de conseil filmée face caméra par Quentin (reel vertical, fichier .MOV/.MP4 donné ou dans Téléchargements, y compris la suite d'une vidéo déjà montée). Enchaîne le montage puis les descriptions. À utiliser pour "monte ma vidéo", "fais la suite", "vidéo conseil". Ne sert pas pour un bien à vendre ou à louer (texte-video-immo, annonce-bien), ni pour écrire un script (script-video).
---

# Skill : Vidéo de conseil (point d'entrée)

Quentin se filme face caméra pour donner un conseil, un retour terrain ou une prise de position. Ce skill décide du parcours et charge les bons skills dans l'ordre. Il ne remplace aucun d'eux.

## Reconnaître le cas

| La demande | Skill à utiliser |
|---|---|
| Rush facecam de Quentin (conseil, retour de salon, avis, recrutement) | **ce skill** |
| Bien vendu (clap de fin, selfie devant le bien + photos en polaroïds) | `video-bien-vendu` |
| Visite ou vidéo d'un bien à vendre ou à louer | `texte-video-immo`, `video-presentation-complete`, `video-avant-premiere` |
| Écrire le script avant de filmer | `script-video` |
| Photo prise sur le terrain | `instant-terrain` |

Un doute entre conseil et bien : poser la question en une ligne.

## Parcours

1. **Montage** : skill `montage-reel-conseil` (moteur La Fabrik, `~/Documents/Mes vidéos/`). Ne pas utiliser `montage-video-conseil` ni `montage-video-motion` (anciens outils).
2. **Descriptions** : skill `description-video-conseil`, une fois le montage exporté. Résultat dans `videos/<dossier>/descriptions.md`.
3. **Miniature** : skill `miniature-video` (image de la vidéo retouchée par IA + template). Titre choisi par Quentin parmi des propositions tirées de la vidéo. Rangée dans `Vidéos finies/AAAA-MM-JJ Sujet/miniature.jpg`.
4. **Retour à Quentin** : durée, ce qui n'a pas été vu en lecture complète, chiffres à sourcer, une retouche possible.

Process lisibles : [[Process - Montage reel conseil]] et [[Process - Description video conseil]].

## Cas d'une suite de vidéo

Quand Quentin dit "fais la suite" ou "qui fait suite à la précédente" :
- Retrouver le dossier précédent (`ls -t ~/Documents/Mes\ vidéos/videos`) et reprendre son `plan.json` comme base : même style, même fin, même appel à l'action sauf avis contraire.
- Ne pas reprendre ses plages ni ses mots géants : tout se décide sur la nouvelle transcription.
- Nom du dossier : `AAAA-MM-JJ-sujet-court` (pas de nom générique).

## Pièges déjà rencontrés

- Transcrire d'abord **sans** `selection.json` (le script s'arrête sinon sur les plages). Le créer après lecture de la transcription.
- Rush avec faux départs ("s--", "déprofis--") ou phrase dite plusieurs fois : garder la **dernière prise complète**, relire la suite des plages comme un texte.
- Le moteur avertit au-delà de 80 s : le dire à Quentin et proposer de raccourcir, sans couper de contenu de sa propre initiative.
- `ffmpeg` n'est pas dans le PATH : utiliser `~/Documents/Mes vidéos/node_modules/ffmpeg-static/ffmpeg`.
- Chiffres dits par Quentin sur lui (années d'expérience) : pas de source externe. Une statistique : scène motion et source demandée avant la description.
- Images fixes : prendre les temps APRÈS le début de chaque mot géant, sinon l'image ne montre rien.

## Règles de fond

Ne rien inventer, accents français, pas de tiret long, appel à l'action unique, original jamais touché (voir `AGENTS.md`).

## Musique de fond

À chaque montage, chercher la musique libre de droits la plus adaptée au ton de la vidéo (Pixabay Music en priorité, licence réseaux sociaux et usage commercial vérifiée), proposer 2 ou 3 titres avec lien, télécharger seulement après l'accord de Quentin, puis la graver dans l'export (plan `son.musique`). Règles complètes, goûts de Quentin et calage sur le rythme : section « Musique de fond » du skill `video-presentation-complete`.
