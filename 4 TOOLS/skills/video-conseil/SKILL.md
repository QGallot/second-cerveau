---
name: video-conseil
description: Monter une vidéo de conseil filmée face caméra par Quentin (reel vertical 9:16, fichier .MOV/.MP4 donné ou dans Téléchargements, y compris la suite d'une vidéo déjà montée) avec La Fabrik et son style modèle (sous-titres continus, mots géants jaune et bleu, animations dessinées en panneau haut, scènes pour les chiffres, fin avec question), puis enchaîner description et miniature. Variantes : vidéo humoristique, « question qui pique ». À utiliser pour "monte ma vidéo", "dérushe", "fais le montage", "fais la suite", "vidéo conseil". Pour un bien (avant-première, visite, vendu) voir video-bien ; pour un script avant tournage, script-video.
---

# Skill : Vidéo de conseil

Quentin se filme face caméra pour donner un conseil, un retour terrain ou une prise de position. Ce skill porte la recette du montage puis enchaîne la suite. Fusion du 03/12/2026 de `video-conseil` et `montage-reel-conseil`.

## Étape 0 : Charger le socle

[[Socle montage]] (règles de fond, dossiers, dérush, contrôle, export, musique, après le montage). **Aucune règle du socle n'est répétée ici.** Le texte de publication part ensuite du socle écrit (skill `communication`).

## Reconnaître le cas

| La demande | Skill |
|---|---|
| Rush face cam de Quentin (conseil, retour de salon, avis, recrutement, anecdote) | **ce skill** |
| Bien à vendre, à louer ou vendu (avant-première, visite, clap de fin) | `video-bien` |
| Coulisses du tournage 100% Immo sans parole | `video-storytelling-100immo` |
| Écrire le script avant de filmer | `script-video` |

Un doute entre conseil et bien : poser la question en une ligne.

## Séquence

1. Dossier, copie du rush, transcription, `selection.json`, mots : [[Socle montage]] section 3.
2. Écrire `plan.json` avec `"style_montage": "quentin-conseil"` : 5 à 6 mots géants (positions variées, `garde` 1,4 à 2,25 s), une scène (`scenes`) par chiffre annoncé, `fin` avec la question ou le mot-clé.
3. Contrôle, rendu, export, livraison : socle sections 4 et 5.
4. Texte de publication : `rediger-reseaux`, fiche `video-conseil`. Miniature : `miniature-video` (titre choisi par Quentin parmi des propositions tirées de la vidéo).

## Cas d'une suite de vidéo

Quand Quentin dit "fais la suite" ou "qui fait suite à la précédente" :
- Retrouver le dossier précédent (`ls -t ~/Documents/Mes\ vidéos/videos`) et reprendre son `plan.json` comme base : même style, même fin, même appel à l'action sauf avis contraire.
- Ne pas reprendre ses plages ni ses mots géants : tout se décide sur la nouvelle transcription.

## Le modèle (validé le 12/11/2026, « J'aime beaucoup »)

- **Dérush** : peu de coupes (fluidité), voix et pauses naturelles gardées (`colle` 0.9).
- **Sous-titres** : capitales blanches, 3 mots, en continu sous le visage, mots clés en jaune `#fdb92e`.
- **Mots géants** : 5 à 6 par vidéo, jaune et bleu `#1a5873`, positions variées, visibles 1,4 à 2,25 s, jamais cachés derrière lui.
- **Scènes motion plein écran** : une par chiffre annoncé (compteur, grille de 100 maisons dont n allumées, etc.), source à demander pour la description.
- **Fin (3,8 s)** : logo `logos/logo-pastille-jaune.png`, un seul appel à l'action (question ouverte OU mot-clé), faux commentaire tapé.
- **Image** : 60 i/s au rendu, vitesse 1. **Son** : voix compressée à -14 LUFS.
- Lisibilité mobile avant tout, jamais de petit texte. Pas plus de 20 % de plein écran : le visage reste à l'écran.

**Refusé par Quentin** : trop de coupes et de cartes (« saccadé », « illisible ») ; tout afficher en même temps (un seul élément à la fois) ; mots géants qui disparaissent trop vite ; baisse de qualité due à une source 4K à cadence variable convertie en 30 i/s (solution : 60 i/s au rendu, zoom faible).

## Dynamisme et motion design (validé le 26/11/2026)

- **Panneau haut** : chaque carte motion porte `"panneau": true`. L'image descend (rognée en haut) et la carte occupe toute la largeur au-dessus. Une carte ne couvre jamais le visage ni un mot géant. Réglages facultatifs : `panneau_dy` (190), `panneau_crop` (430), `panneau_h` (462 pour laisser le visage entier) ; vérifier sur images fixes que les cheveux et les mains levées ne sont pas coupés.
- **Animations dessinées, jamais de listes à puces** (refusées le 16/12/2026, « barbant ») : voir la section suivante. Carte avec `"question"` et `"immediat": true` : affichée dès la première image.
- **Zooms et dézooms** : `cadrage` = `[{ "a": index du mot, "z": 1.0 à 1.17 }]`. Montée sur les moments forts, retour à 1,0 dans les passages calmes et pendant les cartes. Mouvement d'environ 0,7 s. Au-delà de 1,17 l'image devient floue.
- **Briques du 01/12/2026** : `remplacements` `[{ "de", "a", "texte" }]` affiche « 300 000 € » à la place de « trois cent mille euros » ; scène `"type": "prix"` (prix empilés, `barre_a` barre un prix au mot voulu, `"style": "vrai"` pour le prix final en jaune, `"icone": "maison"` pour un prix seul) ; scène `"type": "barres"` (comparaison d'estimations, `badge` pour l'écart, `tampon` pour une question en tampon rouge).

## Animations du panneau haut (validé le 16/12/2026, « Je préfère largement ! »)

Chaque moment clé est raconté par une **scène dessinée qui bouge** (personnages, objets, jauges), presque sans texte : une étiquette courte reprise des mots de Quentin au plus. Référence : [[2026-11-27 Trois offres pour le même bien]] (essai `videos/2026-12-16-trois-offres-motion`, 8 scènes pour 2 min 11).

- **Dans le plan** : `{ "de", "a", "panneau": true, "motion": "<nom>", "titre": "<nom>", "items": [{ "a": mot, "texte": "" }] }`. Chaque item déclenche une étape de la scène et son bruitage.
- **Code** : `~/Documents/Mes vidéos/montage/animations.js`, chargé après le moteur. Bruitages par étape : table `SONS_MOTION` de `montage/monter.mjs`.
- **Scènes disponibles** (étapes dans l'ordre des items) : `bagarre` (dispute, coups, jauge, bon prix, hausse barrée), `balance` (vendeur, acheteur, équilibre), `surenchere` (montée des prix, rétractation, plans B et C, écroulement), `adorent` (maison, cœurs, liens, « € ? »), `montant` (prix estimé, enveloppes), `regle` (étape 0 libre, plus élevée, garanties, couronne), `offres` (une dépasse, garanties), `resultat` (étape 0 libre, compris, vendeurs, ravis).
- **Nouveau sujet** : dessiner les scènes qui manquent dans `animations.js` et ajouter leur ligne dans `SONS_MOTION`, puis les lister ici. Réutiliser une scène seulement si elle colle à la phrase dite.
- **Contrôle** : une image fixe par étape, avant le rendu.

## Variante : vidéo humoristique (validé le 02/12/2026)

Anecdote drôle, autodérision, coulisses (exemple : [[2026-12-02 Pantalon clair]], relevé de compteur) :
- **Peu de mots géants** : 2 au plus (le hook et la chute).
- **Triple hook obligatoire** ([[Nectar appliqué]] section 2) avant la 8e seconde, voix et écran.
- **Émojis géants** à la place : un par image forte de l'histoire, `"couleur": "emoji"`, `taille` 400, `y` 1350, `devant: true`, sans ligne haut ni bas.
- **Pas de motion design** (ni carte, ni scène) : seule la carte de fin reste.
- Contrôler que l'émoji se voit sur les vêtements : un émoji sombre sur un pull gris disparaît (🕳️ et 🐾 refusés), le remplacer.
- Un émoji ne doit pas écraser le mot géant qui le précède : le caler sur les derniers mots de la phrase.

## Variante : « question qui pique » (validé le 02/12/2026)

Quand Quentin répond face caméra à une question posée (série « sujets sensibles ») :
- **Ouverture plein écran obligatoire** : la question s'affiche en motion design sur tout l'écran (mots qui arrivent un par un, mots clés en jaune entre `*…*`), puis Quentin répond. Retour de Quentin : « cela donne du liant à la vidéo ».
  ```json
  "ouverture": { "duree": 3.6, "etiquette": "La question", "question": "Gonfler un prix pour *décrocher la signature* : tu l'as déjà fait ?" }
  ```
  Le moteur ajoute `duree` secondes avant la voix et décale tout le reste. Compter environ 0,16 s par mot + 1,5 s de lecture (3,4 à 3,8 s). Espaces insécables dans les nombres et avant `:` et `?` (« 300 000 € », « fait ? »). Étiquette : « La question », ou « Histoire vraie » pour un cas vécu.
- **Première réponse en mot géant** juste après l'ouverture (« JAMAIS de la vie », « INCROYABLE »). Pas de carte qui répète la question.
- **Rush trop long** (plus de 80 s) : le proposer en deux reels, l'explication puis le cas vécu, chacun avec sa propre ouverture.

## Musique du conseil (validé le 26/11/2026)

Règles générales et volume : [[Socle montage]] section 6. Propre au conseil :
- **Départ énergique** : sauter l'introduction qui monte en crescendo. Mesurer le volume par tranches (`volumedetect`), couper à partir du passage plein avec un fondu d'entrée de 0,8 s, enregistrer sous `sons/<titre>-energique.mp3`.
- Piocher dans `sons/musiques/` : `energique-vlog-the-mountain.mp3` (retenu) ou `energique-indie-rock-bombinsound.mp3`. « Modern Tech » est abandonné (Content ID).

## Pièges propres au conseil

- Chiffres dits par Quentin sur lui (années d'expérience) : pas de source externe. Une statistique : scène motion et source demandée avant la description.
- Une vidéo d'entraînement avec des chiffres inventés ne se publie pas.
