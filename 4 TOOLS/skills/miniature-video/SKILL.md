---
name: miniature-video
description: Créer la miniature (couverture) d'une vidéo de Quentin : image de la vidéo retouchée par IA (lumière dorée, flou, halo) puis template Quentin (logos 100% immo et Quentin Gallot, titre Shrikhand, bandeau M6). À utiliser après le montage d'une vidéo de conseil ("fais la miniature", "couverture du reel").
---

# Skill : Miniature de vidéo

Version validée par Quentin le 18/11/2026 : retouche IA (Nano Banana Pro via `generer-image`) puis template. Le comparatif avec un étalonnage en code a été écarté.

## Entrées

1. **Image source** : la qualité de l'image décide de la miniature (retour de Quentin le 18/11/2026 : l'image choisie par l'IA donnait l'impression d'une grimace, la sienne était nettement meilleure). Critères, tous obligatoires :
   - **Expression naturelle et engageante** : bouche fermée ou à peine ouverte, ou sourire léger. Jamais en pleine prononciation d'un mot (bouche déformée, lèvres tendues, yeux mi-clos, sourcils crispés).
   - **Regard dans la caméra**, yeux grands ouverts, visage de face ou très peu tourné, tête droite.
   - **Netteté** : aucun flou de mouvement sur le visage ni sur les mains. Mains ouvertes, dans le cadre, si possible (comme sur la référence de Quentin).
   - Cadrage propre : visage bien éclairé, pas coupé.
   Méthode : extraire une image toutes les 1 à 2 secondes de `derush/reel.mp4` (`~/Documents/Mes vidéos/node_modules/ffmpeg-static/ffmpeg`), faire une planche, agrandir les 5 ou 6 meilleures et les regarder une par une. Un doute sur l'expression : écarter. **Présenter 3 candidates à Quentin et le laisser choisir**, ne pas trancher seul. Il peut aussi fournir directement sa photo.
2. **Titre** : deux lignes, petite puis GRAND MOT. Proposer 2 ou 3 titres tirés **uniquement de ce que Quentin dit dans la vidéo**, il choisit. Ne rien inventer.

## Commande

```bash
node miniature/miniature.mjs --image <image.jpg> --titre1 "C’est" --titre2 "INCROYABLE" \
  --sortie "Vidéos finies/AAAA-MM-JJ Sujet/miniature.jpg"
```

`--fond <image déjà retouchée>` saute l'appel IA. Génération par l'API Google directe d'abord (préférence de Quentin, clé dans `auth.json`), OpenRouter en secours ; le script indique laquelle a servi. Coût estimé : environ 0,14 $ par miniature, à confirmer sur le compte Google la première fois. Format 1080x1920.

## Fichiers (workspace `GÉRARD/miniature/`)

- `miniature.mjs` : orchestre IA, titre, assemblage
- `overlay.mjs` : titre en police Shrikhand (Google Fonts, via le navigateur du moteur)
- `compose.py` : dégradés haut et bas, logos, bandeau M6 (utilise `venv/`)
- `assets/` : `logos-haut-blancs.png` (100% immo), `logo-blanc.png` (Quentin Gallot), `bandeau-m6.png` (contient déjà « Retrouvez l'émission tous les jours sur : »)

## Contrôle avant de rendre

- Regarder la miniature (expression naturelle, pas de grimace, visage reconnaissable, titre lisible, rien ne cache les yeux, pas de texte en double).
- L'IA invente le décor derrière Quentin (comme Canva) : le dire. Si le visage est altéré, relancer ou changer d'image.
- Écrite dans le dossier de la vidéo, à côté de l'export et de `descriptions.md`.
