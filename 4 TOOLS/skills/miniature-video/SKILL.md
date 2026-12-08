---
name: miniature-video
description: Créer la miniature (couverture) d'une vidéo de Quentin : image de la vidéo retouchée dans Canva (lumière dorée, flou, halo) puis template Quentin (logos 100% immo et Quentin Gallot, titre Shrikhand, bandeau M6). À utiliser après le montage d'une vidéo de conseil ("fais la miniature", "couverture du reel").
---

# Skill : Miniature de vidéo

Version validée par Quentin le 18/11/2026 : retouche IA de l'image puis template. **Depuis le 02/12/2026, la retouche se fait dans Canva par défaut** (décision de Quentin, méthode déjà validée sur le bien vendu, skill `video-bien`). Le comparatif avec un étalonnage en code a été écarté. Charte : [[Identité visuelle]].

## Entrées

1. **Image source** : la qualité de l'image décide de la miniature (retour de Quentin le 18/11/2026 : l'image choisie par l'IA donnait l'impression d'une grimace, la sienne était nettement meilleure). Critères, tous obligatoires :
   - **Expression naturelle et engageante** : bouche fermée ou à peine ouverte, ou sourire léger. Jamais en pleine prononciation d'un mot (bouche déformée, lèvres tendues, yeux mi-clos, sourcils crispés).
   - **Regard dans la caméra**, yeux grands ouverts, visage de face ou très peu tourné, tête droite.
   - **Netteté** : aucun flou de mouvement sur le visage ni sur les mains. Mains ouvertes, dans le cadre, si possible (comme sur la référence de Quentin).
   - Cadrage propre : visage bien éclairé, pas coupé.
   Méthode : extraire une image toutes les 1 à 2 secondes de `derush/reel.mp4` (`~/Documents/Mes vidéos/node_modules/ffmpeg-static/ffmpeg`), faire une planche, agrandir les 5 ou 6 meilleures et les regarder une par une. Un doute sur l'expression : écarter. **Présenter 3 candidates à Quentin et le laisser choisir**, ne pas trancher seul. Il peut aussi fournir directement sa photo.
2. **Titre** : deux lignes, petite puis GRAND MOT. Proposer 2 ou 3 titres tirés **uniquement de ce que Quentin dit dans la vidéo**, il choisit. Ne rien inventer.

## Retouche de l'image : Canva par défaut

1. Envoyer l'image choisie dans Canva : `create-upload-url`, puis envoi des octets de l'image.
2. `generate-image` avec le prompt de retouche écrit dans `miniature/miniature.mjs` (lumière dorée, flou d'arrière-plan, halo), `imageReferences` en MEDIA, format `PORTRAIT_9_16`. Suivre avec `get-generate-image-job`.
3. Le résultat n'arrive qu'en vignette (112 px) : le récupérer en pleine résolution avec `create-design` (une page 9:16 avec l'image seule en référence), puis `export-design` en PNG 1080x1920, téléchargé dans un dossier de travail.

**Secours, seulement si Canva ne répond pas** : lancer la commande ci-dessous sans `--fond`. Le script retouche alors par l'API Google directe (clé dans `auth.json`), puis OpenRouter, et indique laquelle a servi. Coût estimé : environ 0,14 $ par miniature. Le dire à Quentin.

## Assemblage du template

```bash
node miniature/miniature.mjs --fond <png retouché> --titre1 "C’est" --titre2 "INCROYABLE" \
  --sortie "Vidéos finies/AAAA-MM-JJ Sujet/miniature.jpg"
```

Format 1080x1920. Le modèle Canva [Template couverture reel](https://www.canva.com/d/oz1Iv-RYRUXKOGx) reste la référence visuelle si Quentin préfère finir dans Canva.

## Mise en page du titre (retour de Quentin le 01/12/2026)

Le texte du milieu doit être visuellement fort : bloc **centré**, grand mot **géant** et **en couleur** (jaune `#fdb92e` par défaut), petite ligne blanche au-dessus, contour sombre, légère inclinaison. Un titre long passe seul sur deux lignes.

Réglages : `--couleur2 "#hex"` (autre couleur), `--titre3 "petite ligne dessous"`, `--y 1240` (centre vertical du bloc : l'augmenter si le texte touche le visage).

## Fichiers (workspace `GÉRARD/miniature/`)

- `miniature.mjs` : orchestre IA, titre, assemblage
- `overlay.mjs` : titre en police Shrikhand (Google Fonts, via le navigateur du moteur)
- `compose.py` : dégradés haut et bas, logos, bandeau M6 (utilise `venv/`)
- `assets/` : `logos-haut-blancs.png` (100% immo), `logo-blanc.png` (Quentin Gallot), `bandeau-m6.png` (contient déjà « Retrouvez l'émission tous les jours sur : »)

## Contrôle avant de rendre

- Regarder la miniature (expression naturelle, pas de grimace, visage reconnaissable, titre lisible, rien ne cache les yeux, pas de texte en double).
- L'IA invente le décor derrière Quentin (comme Canva) : le dire. Si le visage est altéré, relancer ou changer d'image.
- Écrite dans le dossier de la vidéo, à côté de l'export et de `descriptions.md`.
