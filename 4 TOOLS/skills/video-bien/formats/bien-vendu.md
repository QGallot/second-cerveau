# Format : bien vendu, clap de fin (face cam + polaroïds)

Quentin se filme devant un bien qu'il vient de vendre et raconte l'histoire. Sa face cam reste la base, les photos du bien s'affichent en polaroïds sous son visage. Validé le 25/11/2026 sur l'immeuble de COUDEKERQUE-BRANCHE (vendu en deux ventes).

## Entrées à réunir (demander ce qui manque, ne rien inventer)

1. Le rush face cam (`IMG_xxxx.MOV`, Téléchargements ou chemin donné).
2. Les photos du bien : toutes différentes, ordre libre. Envoyées dans la conversation (lisibles sous `.../images/N.jpg` du dossier de session) ou en fichiers.
3. Le lieu : ville et quartier à afficher.
4. Les accords : acheteurs ou vendeurs d'accord pour en parler, et pour leur image si la photo d'équipe est utilisée.
5. L'état des travaux : sans photo « après », ne jamais promettre ni montrer un rendu fini. Une série de vidéos de suivi peut être annoncée si Quentin l'a dit.
6. Le titre exact : combien de biens ou de ventes (voir pièges).

## Montage

1. Dossier, copie du rush en `rush/1.mov`, photos en `images/N.jpg`, dérush et mots : [[Socle montage]] section 3.
2. **plan.json** (`"style_montage": "quentin-conseil"`) :
   - 5 à 6 mots géants. Quand un polaroïd est affiché, le mot géant passe en haut (`y` 235, `entree` haut) pour ne pas le chevaucher. Les mots géants en bas (`y` 1400, `devant` true) s'utilisent quand aucune photo n'est à l'écran.
   - Polaroïds (`incrustations`) : une photo par moment de parole, **chaque photo une seule fois**, jamais deux vues quasi identiques du même bâtiment. Réglage validé : `"cadre": "polaroid", "x": 400, "y": 985, "largeur": 560, "hauteur": 510, "rotation": ±3 (en alternance), "anim": "pop", "sous_y": 250`. Sous le menton, bas du cadre avant 1500 px (interface Instagram). Les sous-titres montent à `sous_y` pendant la photo.
   - `fin` : logo, question ouverte (« Un bien compliqué à vendre ? »), faux commentaire court, `duree` 3.8.
   - Pas de chiffre inventé, pas de carte motion si aucun chiffre n'est annoncé.
3. **Contrôle** : socle section 4, plus : pas de polaroïd sur la bouche, photos toutes différentes.
4. **Rendu** puis export validé pour ce format (30 i/s à 8 Mbit/s) :
   `ffmpeg -i out/video.mp4 -c:v libx264 -preset slow -b:v 8M -maxrate 9M -bufsize 18M -r 30 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "out/AAAA-MM-JJ Sujet.mp4"`
   Livraison : socle section 2.

## Texte

`rediger-reseaux`, fiche `video-conseil`. Un seul appel à l'action, identique à la fin de la vidéo. Reprendre uniquement ce que Quentin dit, plus ce qu'il a confirmé (lieu, quartier, série à venir).

## Miniature

Skill `miniature-video`. Candidates extraites de `derush/reel.mp4` (`fps=1.5`, planche, 4 images agrandies), Quentin choisit l'image et le titre.
- Retouche dans Canva puis assemblage : méthode du skill `miniature-video`.
- Assemblage : `node miniature/miniature.mjs --fond <png Canva> --titre1 "..." --titre2 "MOT" --couleur2 "#fdb92e" --titre3 "à VILLE" --sortie "Vidéos finies/<dossier>/miniature.jpg"`.
- Titre validé en 3 niveaux : ligne 1 blanche, grand mot jaune sans contour, petite ligne blanche dessous avec la ville. Exemple : « J'ai vendu 2 immeubles » / INSALUBRES / « à COUDEKERQUE-BRANCHE ». Pas de texte « au milieu » bavard.
- Prévenir que l'IA invente le décor et peut plisser les yeux. Relancer ou changer d'image si le regard est fermé.

## Préférences de Quentin pour ce format

- Face cam en base, jamais cachée plus de quelques instants.
- Polaroïds sous le visage, sous-titres qui passent en haut pendant l'affichage.
- Aucune photo répétée.
- Mots géants sans contour parasite, jaune de la charte `#fdb92e`.

## Pièges

- **Cohérence du titre** : la vidéo disait « un immeuble, deux ventes » quand le titre proposé disait « 2 immeubles ». Faire valider le nombre exact avant de publier, et accorder texte et titre.
- Rush parfois horizontal 4K (plans de coupe de 2 à 6 s) : non utilisables en face cam, à garder pour plus tard.
- Les options `cadre: "polaroid"`, `legende`, `sous_y` vivent dans le moteur : voir socle section 8.
