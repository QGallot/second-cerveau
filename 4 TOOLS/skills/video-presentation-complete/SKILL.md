---
name: video-presentation-complete
description: Script ET montage d une visite immobilière complète (Reel/Short de 45 à 90 s) : script immersif sans prix, puis montage à partir de la face cam et des cuts du bien (titres géants cumulés, roulette de cartes pour l environnement). À utiliser pour "vidéo de présentation", "visite complète", "monte la présentation du bien".
---

# Skill : Vidéo Présentation Complète

Conçoit le script de visite guidée officielle d'un bien immobilier. Allie storytelling immersif (VAKOG), fierté pour les propriétaires vendeurs, autorité pour l'agence et conformité ALUR dans la légende.

## Input

L'agent pose des questions ciblées sur le bien à Quentin :
1. **L'histoire du bien & le cadre de vie** (ce que les propriétaires ont aimé y vivre).
2. **Le parcours de visite idéal** (façade -> pièces de vie -> espaces nuit -> extérieurs).
3. **Les prestations techniques remarquables** (cheminée, rénovation, rangements).
4. **L'interlocuteur en charge** (Quentin Gallot ou Lydie Sabiaux).

## Output

1. **Le Script Vidéo Double Colonne** (45-90 secondes) :
   - Hook immersif & émotionnel.
   - Parcours de visite scénarisé (séquences parlées + coupes de pièces).
   - Incarner le rôle de Guide Expert (Slippery Connectors).
   - CTA chaleureux pour programmer une visite privée.
2. **La Légende Officielle Conforme ALUR** (générée via `/annonce-bien` sans le prix dans la vidéo).

## Règles
- **STRICTEMENT AUCUNE MENTION DE PRIX dans la vidéo** (le prix figure uniquement dans la description écrite ALUR, pour que la vidéo reste valable en cas de réajustement).
- **Style valorisant & élégant** pour satisfaire le vendeur.
- **Zéro tiret long**.

## Montage (process validé le 23/11/2026, bien Thyra à Hondschoote, 65 s)

Moteur : `~/Documents/Mes vidéos/` (La Fabrik). Base : skills `video-avant-premiere` (partie 2) et `montage-reel-conseil`. Quentin fournit une face cam (voix = voix off de toute la vidéo) et des cuts verticaux du bien (une vingtaine), dans Téléchargements.

### Séquence
1. Dossier `videos/AAAA-MM-JJ-presentation-<ville>/` : `rush/1.mov` (copie de la face cam), `cuts/*` copiés et **renommés par pièce** (salon-poele, cuisine-1, veranda-baie…). Repérer chaque cut sur planche contact. Jamais la façade ni l'adresse.
2. Poser à Quentin, en une fois : graphie exacte du nom du bien et de la ville (la transcription se trompe), mot-clé CTA, cut à garder tel quel (ex. clip blague), voix intégrale ou raccourcie.
3. `selection.json` : `de` et `a` sont des **index de mots** (pas des secondes) : `{"colle":0.9,"vitesse":1,"fps":60,"plages":[{"rush":"1.mov","de":0,"a":<dernier mot>}],"queue":0.45}`. Puis `derusher.mjs`, `monter.mjs mots`.
4. `plan.json` : `style_montage:"edito-quentin"`, `corrections` (noms en MAJUSCULES), `brolls` (un cut par pièce au moment où elle est dite, face cam au dévoilement de la ville et à la fin), `forts`, `roulettes`, `fin` (question + `cta` « Mettez *MOT* en commentaire 👇 » + `commentaire`).
5. `verifier`, puis `stills t1,t2,…` et regarder les images. **Le rendu (`rendu`, 4 à 20 min) se lance en arrière-plan, et la notification reçue concerne le lanceur, pas le rendu : vérifier moi-même `pgrep -f monter.mjs` et `out/video.mp4` avant de répondre à Quentin.**
6. Export 30 i/s (voir `video-avant-premiere`), copie dans `Vidéos finies/AAAA-MM-JJ Sujet/` et Téléchargements, ouvrir le fichier daté (jamais `video.mp4`, illisible dans QuickTime).
7. Dire ce qui n'a pas été vu en lecture complète. Puis miniature (`miniature-video`) et description (`texte-video-immo`) dans le même dossier.

### Règles de titrage (validées)
- Les titres viennent uniquement de ce que Quentin dit. Rien d'inventé, pas de prix.
- **Noms de bien et de ville en MAJUSCULES**, titres et sous-titres.
- **Titres géants (`forts`)** sur les vrais atouts seulement (pas les mots de liaison). Visibles 1,8 à 2,5 s, jamais collés l'un à l'autre. Titres en `devant:true` (y 1020) quand la personne est à l'écran, sinon ils passent derrière elle.
- **Cumul (`pile`)** : plusieurs bons arguments d'affilée = plusieurs titres avec le même `pile:N`, positions `y` étagées (700, 940, 1180), `taille` 200 à 240. Les plus anciens reculent et s'estompent. Ex. rêvé / familiale / lumineuse / agréable à vivre ; jardin / sans vis-à-vis / petit garage.
- **Roulette de cartes (`roulettes`)** : uniquement pour ce qui concerne l'**environnement** du bien (écoles, commerces, transports si Quentin les cite). Jamais pour lister les pièces. Cartes blanches, texte bleu, pastille jaune avec **icône dessinée** (`ecole`, `commerce`, `bus`, `arbre` ; en ajouter dans `ICN` de `montage/moteur.js` au besoin). Elles s'empilent sur la même image et tournent d'un cran à chaque atout dit (y ≈ 960, au-dessus des sous-titres). `tient` : durée après la dernière carte.
- Pièces et étage : titres géants cumulés, pas de cartes.

### Moteur : options ajoutées pour ce style
`look:"edito"` (styles/montage/edito-quentin.json, copié sur le réel Agence Cut), `couleur` accent/blanc par titre, `pile`, `roulettes`, `defiles` (cartes horizontales, abandonnées : Quentin les a refusées au profit de la roulette). Si La Fabrik est mise à jour, vérifier qu'elles existent encore dans `montage/monter.mjs` et `moteur.js`.

### Ce que Quentin a validé ou refusé
- Validé : structure en une version « classique » puis une version « edito », beaucoup de gros mots qui s'enchaînent, roulette de cartes pour l'environnement.
- Refusé : titres trop courts à l'écran, 36 titres sans pause, cartes pour les pièces, cartes horizontales, titres de fin derrière lui.
- Pistes non tranchées : « jardin » devant le visage dans la pile de fin.

### Temps à l'écran et rythme (retour du 27/11/2026, bien ÉRABLE)

- **La maison d'abord :** viser Quentin à l'image environ un quart du temps (ÉRABLE : 43 % jugé trop, ramené à 25 %). Face cam gardée pour l'accroche, le dévoilement du nom et de la ville, les chutes et l'appel final. Couvrir le reste avec des cuts encore inutilisés, sans montrer une pièce à la place d'une autre.
- Pas de retour sur la face cam de moins d'une seconde entre deux plans de coupe.
- **Blancs sous les plans de coupe :** resserrés à environ 0,25 s (la coupe de voix est invisible). Option `coupes` de `selection.json` (index des mots après lesquels couper, blancs de 0,38 s et plus dont les deux mots sont couverts) avec `air_coupes: 0.18`, puis `derusher.mjs <dossier> --verifier` pour contrôler qu'aucun mot n'est rogné.
- Les blancs de suspense face caméra restent (ex. avant « on l'a vendue »).
- Après tout changement de plans ou de rythme, vérifier dans `montage/data.js` (recalculé par `stills` et `rendu`) qu'aucun titre haut (`y` sous 1100) ne déborde sur la face cam : le descendre à 1200 ou le raccourcir.

### Sous-titres complets et titres au-dessus de la tête (obligatoire, retour du 27/11/2026)

Même recette que la vidéo « Vendu Faubourg de Cassel » (validée le 26/11/2026). À appliquer dès le premier rendu.

- **Tous les mots s'affichent**, y compris pendant les gros titres : sans `sous_titres_continus`, le moteur les masque (ÉRABLE : 163 mots sur 302 perdus).
- `plan.json` → `style` : `{"sous_titres":"capitales","sous_titres_mots":6,"sous_titres_lettres":34,"sous_titres_lignes":2,"sous_titres_decale":0,"sous_titres_taille":72,"sous_titres_poids":800,"sous_titres_y":1400,"sous_titres_anim":"fil","sous_titres_continus":true,"sous_titres_tient":0.9,"cam_descente":260}`.
- `sous_groupes` composés à la main : un groupe = une ou deux lignes de 20 caractères environ, coupées au sens. Le moteur signale les mots oubliés (`verifier`).
- Gros titres en haut : singles `y` 330, piles 280 / 465 / 650 (taille 200 maximum), titres longs sur 2 lignes avec `|`, sans petites lignes `haut` (les sous-titres disent déjà la phrase). La troisième ligne d'une pile uniquement sur un plan de coupe.
- La face cam descendue garde le visage libre entre titres et sous-titres. Contrôler sur `stills`.
- **Jamais d'effet miroir en haut d'image** (refusé le 27/11/2026) : `cam_descente` reflète le haut de l'image, visible sur un mur ou un décor à lignes. Acceptable seulement sur un ciel uni. Devant un mur à lattes verticales : `cam_descente: 0` puis `node outils/prolonger-mur.mjs videos/<nom> 260` après chaque dérush (`--apercu t1,t2` pour contrôler, vérifier qu'aucune traverse n'est recopiée). Autre décor : prévoir dès le tournage de l'air au-dessus de la tête, ou le signaler à Quentin avant le rendu.
- **Musique :** `gain_musique` 0.32 (0.2 puis 0.22 jugés trop discrets sur cette vidéo dynamique).

## Après le montage

- **Miniature** : skill `miniature-video`, **style « bien »** validé par Quentin le 24/11/2026 (modèle Canva Dunkerque « Yuka ») : fond = image de Quentin ou de la ville, VILLE géante en majuscules, pastille jaune d'atouts (type de bien - chambres - atout, tirés de ce qu'il dit), « nommée "NOM" » en majuscules, logos et bandeau M6. Commande : `node miniature/miniature.mjs --image <img> --ville HONDSCHOOTE --atouts "Semi-individuelle - 4 chambres - Jardin" --nom THYRA --sortie "Vidéos finies/…/miniature.jpg"`. Sinon, même template que les autres vidéos. Rangée dans `Vidéos finies/AAAA-MM-JJ Sujet/miniature.jpg`. Jamais la façade ni l'adresse.
- **Description** : skill `texte-video-immo`, dans `descriptions.md` du même dossier.

## Musique de fond (validé le 25/11/2026)

La musique est gravée dans l'export (plan `son.musique`, `son.gain_musique` 0.2 par défaut, ducking automatique sous la voix) : une seule vidéo pour tous les réseaux, rien à choisir sur chaque plateforme.

- **Choix à chaque montage :** chercher la musique la plus adaptée au ton de la vidéo (posé pour un bien familial, plus nerveux pour un conseil), proposer 2 ou 3 titres avec lien, Quentin choisit. Ne télécharger qu'après son accord.
- **Licence obligatoire :** seulement des titres qui autorisent l'usage commercial et les réseaux sociaux (Pixabay Music : OK, sans crédit). Refusés : YouTube Audio Library / Audio Library avec clause « usage hors YouTube sur autorisation » (cas de « Pacific » de Scandinavianz, CC BY 3.0), bibliothèques commerciales d'Instagram/TikTok (comptes pro).
- **Pas de titre « Content ID Registered »** (mention visible sur la page Pixabay du titre, risque de réclamation YouTube). La vérifier avant de proposer un titre (retour de Quentin sur ÉRABLE).
- **Changer de musique après le rendu :** pendant le rendu, copier `montage/sfx.wav` et `montage/voix.wav` dans `<dossier>/son-source/`, puis `node outils/remixer-son.mjs videos/<nom>` (images conservées).
- **Téléchargement Pixabay :** Pixabay bloque le téléchargement automatique. Ouvrir la page du titre, Quentin clique sur « Download », reprendre le fichier dans Téléchargements. Ranger dans `~/Documents/Mes vidéos/sons/` sous `artiste-titre.mp3`.
- **Goûts de Quentin :** pas de son daté « années 2010 » (ex. « Real Estate Music » refusé), pas de titre surutilisé par les vidéos de formation (« Elegant Corporate » refusé). Retenu pour THYRA : « Corporate Calm » de leberch (Pixabay 603150), `sons/leberch-corporate-calm.mp3`. Quand la vidéo joue l'autodérision (ÉRABLE : « je n'ai pas assuré »), musique légère ou funk, jamais « luxe ». Retenu : « Funk » de prettyjohn1, `sons/prettyjohn1-funk.mp3`.
- **Calage sur le rythme (prochaines vidéos, pas encore fait) :** choisir la musique AVANT le montage, détecter les temps forts, caler changements de plan, titres et cartes dessus avec une marge de quelques centièmes de seconde. La parole prime : jamais de cut en plein mot.
