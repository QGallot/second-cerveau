---
name: video-bien-vendu
description: Monter le reel "bien vendu" de Quentin (clap de fin) à partir de sa face cam en selfie devant le bien et des photos du bien avant travaux, affichées en polaroïds sous son visage, puis les descriptions et la miniature. À utiliser pour "vidéo bien vendu", "clap de fin", "on a vendu cet immeuble", "monte ma vidéo de vente avec les photos". Validé le 25/11/2026 sur l'immeuble de COUDEKERQUE-BRANCHE (vendu en deux ventes). Pour un bien à vendre ou à louer, voir video-presentation-complete ou texte-video-immo. Pour un conseil face cam sans photos, voir video-conseil.
---

# Skill : Vidéo bien vendu (face cam + polaroïds)

Quentin se filme devant un bien qu'il vient de vendre et raconte l'histoire. Le montage garde sa face cam en base et affiche les photos du bien en polaroïds. Ce skill enchaîne le montage, les descriptions et la miniature. Il s'appuie sur `montage-reel-conseil` (moteur La Fabrik, `~/Documents/Mes vidéos/`), `description-video-conseil` et `miniature-video`.

## Entrées à réunir (demander ce qui manque, ne rien inventer)

1. Le rush face cam (`IMG_xxxx.MOV`, Téléchargements ou chemin donné). Original jamais touché.
2. Les photos du bien : toutes différentes, ordre libre. Quentin les envoie dans la conversation (elles sont lisibles sous `.../images/N.jpg` du dossier de session) ou en fichiers.
3. Le lieu : ville et quartier à afficher (en MAJUSCULES pour la ville).
4. Les accords : acheteurs ou vendeurs d'accord pour en parler, et pour leur image si la photo d'équipe est utilisée.
5. L'état des travaux : sans photo "après", ne jamais promettre ni montrer un rendu fini. Une série de vidéos de suivi peut être annoncée si Quentin l'a dit.
6. Le titre exact : combien de biens ou de ventes (voir pièges).

## Parcours

1. **Dossier** : `~/Documents/Mes vidéos/videos/AAAA-MM-JJ-sujet-court/`, rush copié en `rush/1.mov`, photos copiées en `images/N.jpg`.
2. **Dérush** : `node montage/derusher.mjs videos/<nom>` (transcription), puis `selection.json` (`colle` 0.9, `vitesse` 1, `fps` 60), puis re-lancer. Lire la transcription : les noms propres sont souvent mal transcrits (Gallot devient Gallo : `corrections` dans le plan).
3. **Mots** : `node montage/monter.mjs videos/<nom> mots` pour les index.
4. **plan.json** (`"style_montage": "quentin-conseil"`) :
   - 5 à 6 mots géants. Quand un polaroïd est affiché, le mot géant passe en haut (`y` 235, `entree` haut) pour ne pas le chevaucher. Les mots géants en bas (`y` 1400, `devant` true) s'utilisent quand aucune photo n'est à l'écran.
   - Polaroïds (`incrustations`) : une photo par moment de parole, **chaque photo une seule fois**, jamais deux vues quasi identiques du même bâtiment. Réglage validé : `"cadre": "polaroid", "x": 400, "y": 985, "largeur": 560, "hauteur": 510, "rotation": ±3 (en alternance), "anim": "pop", "sous_y": 250`. Sous le menton, bas du cadre avant 1500 px (interface Instagram). Les sous-titres montent à `sous_y` pendant la photo.
   - `fin` : logo, question ouverte ("Un bien compliqué à vendre ?"), faux commentaire court, `duree` 3.8.
   - Pas de chiffre inventé, pas de carte motion si aucun chiffre n'est annoncé.
5. **Contrôle** : `verifier`, `stills` aux temps après chaque mot géant et chaque photo (assembler en planche avec ffmpeg puis regarder). Vérifier : visage dégagé (pas de polaroïd sur la bouche), photos différentes, texte lisible.
6. **Rendu** : `rendu`, puis export 30 i/s à 8 Mbit/s :
   `ffmpeg -i out/video.mp4 -c:v libx264 -preset slow -b:v 8M -maxrate 9M -bufsize 18M -r 30 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "out/AAAA-MM-JJ Sujet.mp4"`
   (`ffmpeg` : `GÉRARD/bin/ffmpeg` ou celui de `~/Documents/Mes vidéos/node_modules/ffmpeg-static/`.) Copier l'export dans `GÉRARD/Vidéos finies/AAAA-MM-JJ Sujet/`.
7. **Descriptions** : skill `description-video-conseil`, écrites dans `Vidéos finies/<dossier>/descriptions.md`. Un seul appel à l'action, identique à la fin de la vidéo. Reprendre uniquement ce que Quentin dit, plus ce qu'il a confirmé (lieu, quartier, série à venir).
8. **Miniature** : skill `miniature-video`. Candidates extraites de `derush/reel.mp4` (`fps=1.5`, planche, 4 images agrandies), Quentin choisit l'image et le titre.
   - **Retouche par Canva** (préférence de Quentin pour ne pas payer OpenRouter) : `create-upload-url` puis POST des octets de l'image, `generate-image` (prompt de retouche de `miniature.mjs`, `imageReferences` MEDIA, `PORTRAIT_9_16`), `get-generate-image-job`. Le résultat n'arrive qu'en vignette (112 px) : le récupérer en pleine résolution avec `create-design` (une page 9:16 avec l'image seule en référence), puis `export-design` en PNG 1080x1920, puis téléchargement dans un dossier de travail.
   - Assemblage : `node miniature/miniature.mjs --fond <png Canva> --titre1 "..." --titre2 "MOT" --couleur2 "#fdb92e" --titre3 "à VILLE" --sortie "Vidéos finies/<dossier>/miniature.jpg"`.
   - Titre validé : ligne 1 blanche, grand mot jaune sans contour, petite ligne blanche dessous avec la ville. Exemple : « J'ai vendu 2 immeubles » / INSALUBRES / « à COUDEKERQUE-BRANCHE ».
   - Prévenir que l'IA invente le décor et peut plisser les yeux. Relancer ou changer d'image si le regard est fermé.
9. **Retour à Quentin** : durée, ce qui n'a pas été vu en lecture complète, chiffres à sourcer, une retouche possible.

## Préférences de Quentin pour ce format

- Face cam en base, jamais cachée plus de quelques instants.
- Polaroïds sous le visage, sous-titres qui passent en haut pendant l'affichage.
- Aucune photo répétée.
- Mots géants sans contour parasite, jaune de la charte `#fdb92e`.
- Titre de miniature en 3 niveaux (accroche, grand mot, lieu), pas de texte "au milieu" bavard.

## Pièges

- **Cohérence du titre** : la vidéo disait "un immeuble, deux ventes" quand le titre proposé disait "2 immeubles". Faire valider le nombre exact avant de publier, et accorder descriptions et titre.
- Rush parfois horizontal 4K (plans de coupe de 2 à 6 s) : non utilisables en face cam, à garder pour plus tard.
- Les modifications du moteur (`cadre: "polaroid"`, `legende`, `sous_y` dans `montage/moteur.js`, `monter.mjs`, `style.css`) sont dans `~/Documents/Mes vidéos/`. Une mise à jour du moteur peut les écraser : les refaire à partir de ce skill.
- Un `ffmpeg` absent du PATH : utiliser `GÉRARD/bin/ffmpeg`.
- Ne jamais écrire dans un dossier d'outil propre à un outil (`.claude/`) : le skill vit dans le vault.

## Règles de fond

Ne rien inventer, accents français, pas de tiret long, nom de ville en MAJUSCULES, un seul appel à l'action, original jamais touché (voir `AGENTS.md`).

## Musique de fond

À chaque montage, chercher la musique libre de droits la plus adaptée au ton de la vidéo (Pixabay Music en priorité, licence réseaux sociaux et usage commercial vérifiée), proposer 2 ou 3 titres avec lien, télécharger seulement après l'accord de Quentin, puis la graver dans l'export (plan `son.musique`). Règles complètes, goûts de Quentin et calage sur le rythme : section « Musique de fond » du skill `video-presentation-complete`.
