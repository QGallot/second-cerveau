---
name: video-storytelling-100immo
description: Vidéo storytelling 100% Immo. Monter un reel vertical des coulisses d'un tournage de Quentin pour l'émission 100% Immo (M6), à partir de rushs sans parole, en musique, avec des cuts calés sur le rythme et un récit écrit à l'écran qui tient en haleine jusqu'à la fin. À utiliser pour "vidéo story telling 100% immo", "storytelling 100%immo", "coulisses 100% Immo", "programme court", "monte les coulisses du tournage M6". Validé le 27/11/2026. Pour une vidéo face cam parlée, voir video-conseil ; pour la vidéo d'un bien, voir video-bien.
---

# Skill : Vidéo storytelling 100% Immo

Les rushs montrent Quentin en train d'être filmé pour 100% Immo (programme court : un bien qu'il a vendu, diffusé sur les chaînes du groupe M6). Aucune parole : la musique porte le rythme, le texte raconte l'histoire. Montage avec La Fabrik (`~/Documents/Mes vidéos/`).

Référence validée : `Vidéos finies/Déjà postées/2026-11-26 Coulisses 100% Immo v2/` (26 s, 19 plans, 9 écrans de texte). Son récit complet : `recit-exemple.json`, à côté de ce fichier.

## Entrées à réunir (demander ce qui manque, ne rien inventer)

1. Les rushs verticaux (fichiers ou dossier). Originaux jamais touchés.
2. Ce que l'on voit : qui filme pour M6, qui filme les coulisses, quel tournage.
3. Le bien : vendu ou non, nom éventuel à afficher (en MAJUSCULES, comme les villes). Ne jamais déduire un nom affiché d'un nom de dossier sans confirmation.
4. La date de diffusion, si Quentin la connaît (renforce le suspense).

## Le récit

Quentin refuse les infos clés lâchées au hasard : le texte raconte une histoire continue, pensée pour le watch time.

0. **Triple hook obligatoire** ([[Nectar appliqué]] section 2) avant la 8e seconde, voix et écran.
1. **Accroche intrigante** : un fait fort ("cette maison est **vendue**").
2. **Question ouverte** aussitôt ("alors pourquoi je la **présente** encore ?"), sans réponse immédiate.
3. **La scène** : qui est là, ce que Quentin fait, les coulisses.
4. **Relance** vers les deux tiers ("mais où vont partir **ces images ?**").
5. **Révélation progressive** : le groupe M6, puis 100% Immo.
6. **Résolution** de la question du début sur le dernier écran.

Une phrase par écran, coupée en `haut` (fine ligne), `gros` (1 à 3 mots géants) et `bas` facultatif. Les écrans se lisent à la suite comme une seule histoire. Environ 9 écrans.

## Style

- Écriture des vidéos de présentation de bien (`edito-quentin`) : mots géants en minuscules, couleurs `accent` (jaune) et `blanc` en alternance, petites lignes en italique.
- Plans de 2 ou 3 temps musicaux (environ 0,9 à 1,4 s), jamais deux fois le même passage. Varier les valeurs : caméraman de dos, Quentin face à l'objectif, gestes, déplacements.
- Exception, récit chargé (plus de 9 écrans, format « heure par heure ») : un seul plan de 6 à 8 temps (environ 3 s) par écran, deux plans au maximum pour un moment long. Sinon la vidéo est trop speed pour lire et comprendre (retour de Quentin du 08/12/2026, « Journée de tournage » remontée de 26 à 38 s).
- Chaque plan doit illustrer la phrase affichée quand un rush le permet.
- Fin (3,8 s) : logos 100% immo et M6, mention obligatoire « Retrouvez Quentin dans l'émission 100% Immo » (contractuelle, écrite par le script), question ouverte et faux commentaire court.
- Jamais de façade ni d'adresse à l'écran.
- Seul Quentin est chroniqueur M6.

## Musique

- Dynamique. La première version, sur l'introduction calme, a été jugée pas assez dynamique.
- Retenue : « Modern Tech » de The_Mountain, à partir de 24 s (`sons/the-mountain-modern-tech.mp3`, `temps_recherche` `[0.455, 0.475]`).
- Pour une nouvelle vidéo, proposer ce titre ou 2 ou 3 titres Pixabay avec lien. Téléchargement seulement après accord de Quentin (règles : [[Socle montage]], section 6).

## Parcours

1. **Dossier** `~/Documents/Mes vidéos/videos/AAAA-MM-JJ-sujet-court/`.
2. **Repérage** : une planche d'images horodatées par rush, la regarder, noter les bons moments.
   `~/Desktop/GÉRARD/bin/ffmpeg -i IMG_xxxx.MOV -vf "fps=1,scale=180:-2,tile=8x4" -frames:v 1 planche.jpg`
3. **Récit** : écrire `recit.json` dans le dossier (modèle : `recit-exemple.json`). Chaque `cuts` : `[fichier, début en secondes, nombre de temps]`, plus un cadrage facultatif `{"zoom": 2, "x": 1, "y": 0.5}` pour zoomer sur une partie de l'image (x et y de 0, gauche ou haut, à 1, droite ou bas), par exemple pour sortir quelqu'un du champ. Pour un nouveau morceau, retirer `temps_recherche`.
4. **Préparation** (depuis la racine du workspace GÉRARD) :
   `venv/bin/python -I "Second Cerveau/4 TOOLS/skills/video-storytelling-100immo/preparer.py" "$HOME/Documents/Mes vidéos/videos/<nom>"`
   Vérifier le tempo affiché (une valeur double ou moitié se corrige avec `temps_recherche`).
5. **Contrôle** (depuis `~/Documents/Mes vidéos/`) : `node montage/monter.mjs videos/<nom> verifier`, puis `stills` aux temps donnés par le script. Regarder la planche : texte lisible, récit complet, carte de fin sans coupure.
6. **Rendu** : `node montage/monter.mjs videos/<nom> rendu`, puis dans le dossier de la vidéo :
   `~/Desktop/GÉRARD/bin/ffmpeg -i out/video.mp4 -c:v libx264 -preset slow -crf 18 -r 30 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "out/AAAA-MM-JJ Sujet court.mp4"`
7. **Livraison** : copier dans `GÉRARD/Vidéos finies/AAAA-MM-JJ Sujet court/`, avec `descriptions.md` (skill `rediger-reseaux`, fiche `video-conseil`, à partir du texte à l'écran et des faits confirmés, un seul appel à l'action identique à la fin de la vidéo). Miniature : skill `miniature-video`, à proposer.
8. **Retour à Quentin** : durée, récit écran par écran, ce qui n'a pas été vu ou écouté en entier.

## Pièges

- Les rushs peuvent être déplacés entre deux versions : le script liste les fichiers introuvables.
- Le `ffmpeg` de `GÉRARD/bin/` n'est pas dans le PATH.
- Toute modification du script se fait ici, dans le vault.

## Règles de fond

Ne rien inventer, accents français, pas de tiret long (voir `AGENTS.md`).
