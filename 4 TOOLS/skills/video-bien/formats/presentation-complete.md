# Format : visite complète d'un bien (45 à 90 s)

Visite guidée officielle, à la parution du bien sur tous les canaux. Elle allie récit immersif (VAKOG), fierté des propriétaires vendeurs (soin de la rénovation, confort, qualité des matériaux) et autorité de l'agence. L'émotion à l'oral, la rigueur juridique dans le texte écrit. Process validé le 23/11/2026 (THYRA à HONDSCHOOTE, 65 s), retours du 27/11/2026 (ÉRABLE).

## Partie 1 : Script (avant le tournage)

**Questions à Quentin** :
1. L'histoire du bien et le cadre de vie (ce que les propriétaires ont aimé y vivre).
2. Le parcours de visite idéal (pièces de vie, espaces nuit, extérieurs ; jamais la façade à l'image).
3. Les prestations techniques remarquables (cheminée, rénovation, rangements).
4. Qui présente : Quentin Gallot ou Lydie Sabiaux.

**Triple hook obligatoire** ([[Nectar appliqué]] section 2) avant la 8e seconde, voix et écran.

**Livrable** : script en double colonne (45 à 90 s) : hook immersif et émotionnel, parcours de visite scénarisé (séquences parlées et coupes de pièces), Quentin en guide expert (Slippery Connectors), appel chaleureux à programmer une visite privée. Style valorisant et élégant pour le vendeur.

## Partie 2 : Montage (après le tournage)

Quentin fournit une face cam (voix = voix off de toute la vidéo) et une vingtaine de cuts verticaux du bien, dans Téléchargements.

### Séquence

1. Dossier `videos/AAAA-MM-JJ-presentation-<ville>/` : `rush/1.mov` (copie de la face cam), `cuts/*` copiés et **renommés par pièce** (salon-poele, cuisine-1, veranda-baie…). Repérer chaque cut sur planche contact.
2. Poser à Quentin, en une fois : graphie exacte du nom du bien et de la ville, mot-clé de l'appel à l'action, cut à garder tel quel (ex. clip blague), voix intégrale ou raccourcie.
3. `selection.json` et mots : [[Socle montage]] section 3.
4. `plan.json` : `style_montage:"edito-quentin"`, `corrections` (noms en MAJUSCULES), `brolls` (un cut par pièce au moment où elle est dite, face cam au dévoilement de la ville et à la fin), `forts`, `roulettes`, `fin` (question + `cta` « Mettez *MOT* en commentaire 👇 » + `commentaire`). Sous-titres complets dès le premier rendu (voir plus bas).
5. Contrôle, rendu, export, livraison : socle sections 4 et 5.

### Règles de titrage (validées)

- **Titres géants (`forts`)** sur les vrais atouts seulement (pas les mots de liaison). Visibles 1,8 à 2,5 s, jamais collés l'un à l'autre. Titres en `devant:true` quand la personne est à l'écran, sinon ils passent derrière elle.
- **Cumul (`pile`)** : plusieurs bons arguments d'affilée = plusieurs titres avec le même `pile:N`, positions `y` étagées en haut (280, 465, 650), `taille` 200 maximum. Les plus anciens reculent et s'estompent. Ex. rêvé / familiale / lumineuse / agréable à vivre ; jardin / sans vis-à-vis / petit garage.
- **Roulette de cartes (`roulettes`)** : uniquement pour l'**environnement** du bien (écoles, commerces, transports si Quentin les cite), jamais pour lister les pièces. Cartes blanches, texte bleu, pastille jaune avec **icône dessinée** (`ecole`, `commerce`, `bus`, `arbre` ; en ajouter dans `ICN` de `montage/moteur.js` au besoin). Elles s'empilent sur la même image et tournent d'un cran à chaque atout dit (y ≈ 960, au-dessus des sous-titres). `tient` : durée après la dernière carte.
- Pièces et étage : titres géants cumulés, pas de cartes.

### Sous-titres complets et titres au-dessus de la tête (obligatoire, 27/11/2026)

Même recette que la vidéo « Vendu Faubourg de Cassel » (validée le 26/11/2026). À appliquer dès le premier rendu.

- **Tous les mots s'affichent**, y compris pendant les gros titres : sans `sous_titres_continus`, le moteur les masque (ÉRABLE : 163 mots sur 302 perdus).
- `plan.json` → `style` : `{"sous_titres":"capitales","sous_titres_mots":6,"sous_titres_lettres":34,"sous_titres_lignes":2,"sous_titres_decale":0,"sous_titres_taille":72,"sous_titres_poids":800,"sous_titres_y":1400,"sous_titres_anim":"fil","sous_titres_continus":true,"sous_titres_tient":0.9,"cam_descente":260}`.
- `sous_groupes` composés à la main : un groupe = une ou deux lignes de 20 caractères environ, coupées au sens. Le moteur signale les mots oubliés (`verifier`).
- Gros titres en haut : singles `y` 330, piles 280 / 465 / 650 (taille 200 maximum), titres longs sur 2 lignes avec `|`, sans petites lignes `haut` (les sous-titres disent déjà la phrase). La troisième ligne d'une pile uniquement sur un plan de coupe.
- La face cam descendue garde le visage libre entre titres et sous-titres. Contrôler sur images fixes.
- Effet miroir interdit : voir [[Socle montage]] section 1.

### Temps à l'écran et rythme (27/11/2026, ÉRABLE)

- **La maison d'abord :** Quentin à l'image environ un quart du temps (ÉRABLE : 43 % jugé trop, ramené à 25 %). Face cam gardée pour l'accroche, le dévoilement du nom et de la ville, les chutes et l'appel final. Couvrir le reste avec des cuts encore inutilisés, sans montrer une pièce à la place d'une autre.
- Pas de retour sur la face cam de moins d'une seconde entre deux plans de coupe.
- **Blancs sous les plans de coupe :** resserrés à environ 0,25 s. Option `coupes` de `selection.json` (index des mots après lesquels couper, blancs de 0,38 s et plus dont les deux mots sont couverts) avec `air_coupes: 0.18`, puis `--verifier`.
- Les blancs de suspense face caméra restent (ex. avant « on l'a vendue »).
- Après tout changement de plans ou de rythme, vérifier dans `montage/data.js` qu'aucun titre haut (`y` sous 1100) ne déborde sur la face cam : le descendre à 1200 ou le raccourcir.
- Musique : `gain_musique` 0.32 (socle, section 6).

### Ce que Quentin a validé ou refusé

- Validé : une version « classique » puis une version « edito », beaucoup de gros mots qui s'enchaînent, roulette de cartes pour l'environnement.
- Refusé : titres trop courts à l'écran, 36 titres sans pause, cartes pour les pièces, cartes horizontales (`defiles`), titres de fin derrière lui.
- Piste non tranchée : « jardin » devant le visage dans la pile de fin.

## Partie 3 : Miniature

`miniature-video`, **style « bien »** validé le 24/11/2026 (modèle Canva Dunkerque « Yuka ») : fond = image de Quentin ou de la ville, VILLE géante en majuscules, pastille jaune d'atouts (type de bien, chambres, atout, tirés de ce qu'il dit), « nommée "NOM" » en majuscules, logos et bandeau M6.
`node miniature/miniature.mjs --image <img> --ville HONDSCHOOTE --atouts "Semi-individuelle - 4 chambres - Jardin" --nom THYRA --sortie "Vidéos finies/…/miniature.jpg"`

## Partie 4 : Texte

`rediger-reseaux`, fiche `bien` (mentions légales, prix uniquement dans le texte).
