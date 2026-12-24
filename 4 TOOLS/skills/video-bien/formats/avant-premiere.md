# Format : avant-première d'un bien (15 à 30 s)

Teaser d'un mandat, à faire dès que le mandat est signé et avant la diffusion sur les portails. Parcours : 1. script et légende, 2. montage, 3. miniature, 4. texte. Cas validé : avant-première HONDSCHOOTE, 16/11/2026 (4 versions, Quentin : « C'est très bien »).

## Partie 1 : Script et légende (avant le tournage)

Script et stratégie de publication pour déclencher un flot de commentaires : la personne commente un mot précis pour recevoir la vidéo complète et la fiche en privé (Comment-to-DM).

**Questions à Quentin** :
1. L'atout coup de cœur absolu (ce qui fait dire « wahou » dès les 3 premières secondes).
2. Le lieu ou quartier et l'ambiance générale.
3. Le mot-clé ManyChat souhaité (ex. `JADORE`, `REXPOEDE`, `AVANTPREMIERE`).
4. La fiche technique du bien.

**Livrables** :
1. Le questionnaire de cadrage (si non fourni).
2. Le script en double colonne (15 à 30 s). **Triple hook obligatoire** ([[Nectar appliqué]] section 2) avant la 8e seconde, voix et écran.
   - 0-3 s : hook visuel immersif + phrase choc orale.
   - 3-15 s : glissade de cuts (clips de 1,2 s) + voix off narrative.
   - 15-22 s : apparition de Quentin face cam (séquence d'autorité dans un lieu clé).
   - 22-30 s : appel à l'action Comment-to-DM.
3. La légende Instagram et TikTok pour la boucle de commentaires (avec `rediger-reseaux`).

**Règles** : règle des 3 secondes (pas de visage de Quentin sur la première image), mots-clés Comment-to-DM en majuscules.

## Partie 2 : Montage (après le tournage)

### Ce que Quentin fournit

- 1 à 2 face cams (voix = voix off de toute la vidéo, un cut « blague » séparé possible).
- 4 à 8 cuts verticaux du bien de 2,5 à 4 s (ordre libre, les renommer : `salon-veranda.mov`, `jardin.mov`…).
- Éventuellement des cuts de la ville (église, place) à poser sur le nom de la ville.
- Pas besoin de fiche : tout vient de sa voix. Un élément manque : poser la question.

### Structure qui marche

| Moment | Image | Voix | Habillage |
|---|---|---|---|
| 0 à ~1,5 s | Cut le plus « wahou » (PAS de visage image 1) | « C'est bon, on vous l'a trouvée » | titre AVANT-PREMIÈRE |
| ~1,5 à 3 s | Face cam | début de la liste des critères | sous-titres |
| liste des atouts | Un cut par atout (1,5 à 2,5 s) | les atouts dits | un titre 3D par atout (LUMINOSITÉ, FAMILIALE, 4 CHAMBRES, JARDIN…) |
| mi-vidéo | Cut lumineux + **rond face cam** en bas à gauche | la blague de tournage | sous-titres seuls |
| nom de la ville | Cuts de la ville | « elle est à… » | haut « on l'a trouvée, elle est à » + gros NOM-DE-VILLE |
| fin | Carte de fin bleue | « mettez NOUVEAUTÉ en commentaire… » | logo, question, mot-clé tapé dans la barre, envoi |

**Blague de tournage** (« on galérait à prendre les photos tellement il y avait de lumière ») : bon ressort comique, ni hook (elle commence en pleine conversation, sans promesse) ni conclusion (la fin appartient à l'appel à commenter). Elle va **au milieu**, juste après « luminosité de dingue », avec le visage en petit rond.

### Séquence technique

1. Dossier `videos/AAAA-MM-JJ-avant-premiere-<ville>/` : `rush/1.mov`, `2.mov` (copies des face cams) et `cuts/*.mov` (copies renommées). Copier aussi les `.transcription.json` si déjà faits.
2. Transcription puis `selection.json` ([[Socle montage]] section 3). L'ordre des plages réordonne la voix (ex. la blague insérée après « luminosité de dingue »).
3. `plan.json` (modèle ci-dessous), contrôle, rendu (≈ 7 min pour 23 s en 60 i/s, en arrière-plan), export : socle sections 4 et 5.

### plan.json (modèle)

```jsonc
{
  "style_montage": "quentin-conseil",
  "style": { "accent": "#fdb92e", "gros_3d_blanc": true, "gros_blanc": false, "gros_ext": "#6a6a6a",
             "sous_titres_y": 1180, "punch": 1.04, "taille_gros": 300, "largeur_gros": 820, "y_gros": 900 },
  "corrections": { "Anse-Cotte": "Hondschoote" },
  "cles": ["luminosité", "dingue", "familiale", "chambres", "jardin", "avant-première", "Nouveauté"],
  "brolls": [ { "video": "salon-veranda.mov", "de": 0, "a": 5, "ss": 0, "apres": 0.12 } ],
  "pips":   [ { "de": 15, "a": 31, "fx": 0.46, "fy": 0.37, "zoom": 0.5 } ],
  "forts":  [ { "gros": [12,12], "affiche": "LUMINOSITÉ", "bas": [13,14], "bas_affiche": "de dingue", "garde": 0.8 } ],
  "fin": { "de": 59, "duree": 1.5, "logo": "logos/logo-pastille-jaune.png",
           "question": "Découvrez-la en avant-première", "cta": "Mettez *NOUVEAUTÉ* en commentaire 👇", "commentaire": "Nouveauté" },
  "son": { "bruitages": true }
}
```

- `brolls` : plan de coupe plein cadre de `de` à `a` (index de mots), `ss` = début dans le cut (s), `apres` = prolonge après le dernier mot. Les titres qui chevauchent un cut passent devant automatiquement. Un cut plus court que la fenêtre fige sa dernière image : donner `ss` pour piocher dans un cut long. Un même cut peut servir deux fois sur des tranches différentes.
- `pips` : rond face cam. `fx`/`fy` = position du visage dans le cadre (≈ 0,46 / 0,37 pour Quentin à 1 m), `zoom` 0,5. Vérifier sur image fixe que le rond montre le visage entier.
- `forts` : titres 3D blancs. Visibles au moins 1,4 s, jamais deux collés, texte court (le mot géant s'adapte à `largeur_gros`). **Titre au centre (`y_gros` 900)** pour ce format, car le haut est mangé par l'interface Instagram.
- `fin.de` : la carte bleue démarre sur ce mot (ici « mettez ») par-dessus la fin de la voix ; le mot-clé se tape dans la barre de commentaire puis s'envoie. Question : reprendre les mots de Quentin, jamais « avant tout le monde » s'il ne l'a pas dit.

### Contrôles propres au format

Images fixes sur chaque titre, sur le rond face cam, sur chaque cut de ville et sur la carte de fin (taille des titres, visage entier dans le rond), plus la vérification de la voix (`--verifier`).

### Ce que Quentin a validé ou refusé

- Validé : voix de la face cam = voix off, cuts du bien par-dessus, très peu de face cam à l'écran. Mots au centre plutôt qu'en haut. Carte de fin à ses couleurs avec le mot-clé tapé.
- Refusé : son d'envoi type alerte Windows (whoosh doux à la place).

## Partie 3 : Miniature

Skill `miniature-video`, même template que les vidéos de conseil (logos 100% Immo et Quentin Gallot, titre Shrikhand, bandeau M6). Image source : une image de Quentin (expression naturelle, regard caméra, netteté) ou, si Quentin le demande, un cut du bien. Titre tiré uniquement de ce que Quentin dit.

## Partie 4 : Texte

`rediger-reseaux`, fiche `bien` (mentions légales, budget), plus la légende Comment-to-DM de la partie 1.
