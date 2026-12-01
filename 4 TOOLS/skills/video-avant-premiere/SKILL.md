---
name: video-avant-premiere
description: Tout le parcours d'une vidéo d'avant-première immobilière (Reel, TikTok, Short, 15 à 30 s) pour Quentin : script et légende Comment-to-DM avant le tournage, montage à partir de ses face cams et des cuts du bien, miniature, description. À utiliser pour "avant-première", "monte l'avant-première", "script d'avant-première", "fais la vidéo avec ces cuts". Pour la visite complète d'un bien, voir video-presentation-complete.
---

# Skill : Vidéo avant première

Un seul skill pour tout le parcours : 1. script, 2. montage, 3. miniature, 4. description. Moteur de montage : `~/Documents/Mes vidéos/` (La Fabrik). Cas validé : avant-première Hondschoote, 16/11/2026.

## Partie 1 : Script et légende (avant le tournage)

Génère un script vidéo et une stratégie de publication pour le lancement en "Avant-Première" d'un mandat immobilier. Conçu pour maximiser la portée algorithmique (10k-20k+ vues) et déclencher un flot de commentaires privés.

### Input

L'agent pose des questions ciblées sur le bien à Quentin :
1. **L'atout coup de cœur absolu** (ce qui fait dire "wahou" dès les 3 premières secondes).
2. **Le lieu/quartier** et l'ambiance générale.
3. **Le mot-clé ManyChat** souhaité (ex: `JADORE`, `REXPOEDE`, `AVANTPREMIERE`).
4. **La fiche technique** du bien.

### Output

1. **Le Questionnaire de Cadrage** (si non fourni).
2. **Le Script Vidéo Double Colonne** (15-30 secondes) :
   - 0-3s : Hook Visuel Immersif + Phrase choc orale.
   - 3-15s : Glissade de Rushes (clips de 1.2s) + Voix off narrative.
   - 15-22s : Apparition Quentin Facecam (séquence d'autorité dans un lieu clé).
   - 22-30s : Call To Action "Comment-to-DM".
3. **La Légende Instagram & TikTok** optimisée pour la boucle de commentaires.

### Règles
- **Interdiction de mentionner le prix** dans la vidéo.
- **Règle des 3 secondes** : Le visuel de démarrage doit être immersif (pas de visage Quentin sur la frame 1).
- **Zéro tiret long** dans les textes.
- **Mots-clés Comment-to-DM** mis en valeur en majuscules.

## Partie 2 : Montage de la vidéo (après le tournage)

Moteur : `~/Documents/Mes vidéos/` (La Fabrik, hors vault). Base de montage : skill `montage-reel-conseil`. Cas validé : avant-première Hondschoote, 16/11/2026 (4 versions, Quentin : "C'est très bien").

### Règles de fond (non négociables)

- **Ne rien inventer.** Les titres viennent uniquement de ce que Quentin dit dans ses face cams. Pas de prix, pas de surface, pas d'info absente de sa voix. Le reste est pour la vidéo de présentation complète.
- **Jamais la façade** (ni l'adresse) : Quentin ne veut pas que concurrents ou particuliers démarchent les vendeurs. Un cut qui montre la façade : demander avant de l'utiliser. Un côté de maison ou le jardin passe.
- **Orthographe d'une ville ou d'un nom** : la transcription se trompe (« Anse-Cotte » pour Hondschoote). Demander la bonne graphie et l'écrire en `corrections` du plan. Quentin a écrit "HONDSCH2OTE" : faute de frappe, c'était Hondschoote.
- **Un bien non individuel** : titrer ce que Quentin dit du bien (ex. SEMI-INDIVIDUELLE, pas "individuel ou semi").
- Un seul appel à l'action : le mot-clé à commenter (NOUVEAUTÉ, JADORE…).

### Ce que Quentin fournit

- 1 à 2 face cams (voix = voix off de toute la vidéo, un cut "blague" séparé possible).
- 4 à 8 cuts verticaux du bien de 2,5 à 4 s (ordre libre, je les renomme : `salon-veranda.mov`, `jardin.mov`…).
- Éventuellement des cuts de la ville (église, place) à poser sur le nom de la ville.
- Pas besoin de fiche : tout vient de sa voix. Si un élément manque, poser la question.

### Structure qui marche

| Moment | Image | Voix | Habillage |
|---|---|---|---|
| 0 à ~1,5 s | Cut le plus "wahou" (PAS de visage image 1) | "C'est bon, on vous l'a trouvée" | titre AVANT-PREMIÈRE |
| ~1,5 à 3 s | Face cam | début de la liste des critères | sous-titres |
| liste des atouts | Un cut par atout (1,5 à 2,5 s) | les atouts dits | un titre 3D par atout (LUMINOSITÉ, FAMILIALE, 4 CHAMBRES, JARDIN…) |
| mi-vidéo | Cut lumineux + **rond face cam** en bas à gauche | la blague de tournage | sous-titres seuls |
| nom de la ville | Cuts de la ville | "elle est à…" | haut "on l'a trouvée, elle est à" + gros NOM-DE-VILLE |
| fin | Carte de fin bleue | "mettez NOUVEAUTÉ en commentaire…" | logo, question, mot-clé tapé dans la barre, envoi |

**Blague de tournage** ("on galérait à prendre les photos tellement il y avait de lumière") : c'est un bon ressort comique, pas un hook (commence en pleine conversation, sans promesse) ni une conclusion (la fin appartient à l'appel à commenter). Elle va **au milieu**, juste après "luminosité de dingue", avec le visage en petit rond.

### Séquence technique

1. Dossier `videos/AAAA-MM-JJ-avant-premiere-<ville>/` : `rush/1.mov`, `2.mov` (copies des face cams, jamais les originaux) et `cuts/*.mov` (copies renommées). Copier aussi les `.transcription.json` si déjà faits.
2. `node outils/transcrire.mjs` (ou `montage/derusher.mjs` sans selection) pour obtenir les mots.
3. `selection.json` : `{ "colle": 0.9, "vitesse": 1, "fps": 60, "queue": 0.45, "plages": [...] }`. L'ordre des plages réordonne la voix (ex. la blague insérée après "luminosité de dingue"). `queue` : marge en secondes sur la fin du dernier mot (la coupe sur silence rogne sinon la dernière syllabe : "priorité" coupé).
4. `node montage/derusher.mjs videos/<nom>` puis `node montage/monter.mjs videos/<nom> mots` : les index de `plan.json` sont ceux de `derush/reel.json`.
5. Écrire `plan.json` (voir ci-dessous), `verifier`, puis `stills t1,t2,...` (temps APRÈS le début de chaque titre) et regarder les images.
6. `rendu` (≈ 7 min pour 23 s en 60 i/s : lancer en arrière-plan), puis export 30 i/s :
```
ffmpeg -i out/video.mp4 -c:v libx264 -preset slow -crf 18 -r 30 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "out/AAAA-MM-JJ Avant-première <Ville>.mp4"
```
7. Copier l'export dans son dossier `GÉRARD/Vidéos finies/AAAA-MM-JJ Sujet/` (un dossier par vidéo, avec sa `descriptions.md` ; même nom) et dans Téléchargements, puis l'envoyer à Quentin. Ne jamais toucher aux originaux.
8. Miniature : voir la partie 3.
9. Texte de publication : skill `texte-video-immo` (mentions légales) ; légende Comment-to-DM : partie 1 de ce skill.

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

- `brolls` : plan de coupe plein cadre de `de` à `a` (index de mots), `ss` = début dans le cut (s), `apres` = prolonge après le dernier mot. Les titres qui chevauchent un cut passent devant automatiquement (pas de détourage). Un cut plus court que la fenêtre fige sa dernière image : donner `ss` pour piocher dans un cut long. Un même cut peut servir deux fois sur des tranches différentes.
- `pips` : rond face cam. Réglage de l'image du visage : `fx`/`fy` = position du visage dans le cadre (≈ 0,46 / 0,37 pour Quentin à 1 m), `zoom` 0,5. Vérifier sur still : le rond doit montrer le visage entier.
- `forts` : titres 3D blancs. Visibles ≥ 1,4 s, jamais deux collés, texte court (le mot géant s'adapte à `largeur_gros`). Garde-fou : titre au centre (`y_gros` 900) car le haut est mangé par l'interface Instagram.
- `fin.de` : la carte bleue démarre sur ce mot (ici "mettez") par-dessus la fin de la voix ; le mot-clé se tape dans la barre de commentaire puis s'envoie. Question : reprendre les mots de Quentin, jamais "avant tout le monde" s'il ne l'a pas dit.

### Contrôles obligatoires

- Images fixes sur chaque titre, sur le rond face cam, sur chaque cut de ville et sur la carte de fin (taille des titres, visage entier dans le rond).
- `node montage/derusher.mjs videos/<nom> --verifier` (1 appel ElevenLabs) : relire le texte entendu, vérifier qu'aucun mot n'est coupé ni doublé.
- Annoncer à Quentin ce qui n'a pas été vu en lecture complète (rythme, son, fin du dernier mot).

### Sons

Bruitages synthétisés par le moteur. Le son d'envoi du commentaire est un whoosh doux (les sons `notif.mp3` et `popup.mp3` ont été retirés : "on dirait que Windows vient de planter"). Musique : gravée dans l'export (voir « Musique de fond »).

### Moteur : ce qui a été ajouté pour ce montage

`brolls`, `pips`, `fin.de`, `queue` (selection.json), `gros_3d_blanc`, `largeur_gros`. Sauvegarde de l'ancien moteur : session du 16/11/2026 (scratchpad, non durable). Si le moteur est mis à jour par La Fabrik, vérifier que ces options existent encore dans `montage/monter.mjs`.

### Ce que Quentin a validé ou refusé

- Voix de la face cam = voix off ; cuts du bien par-dessus ; très peu de face cam à l'écran.
- Mots au centre plutôt qu'en haut. Carte de fin avec ses couleurs et le mot-clé tapé.
- Refusé : son d'envoi type alerte Windows.

## Partie 3 : Miniature

Skill `miniature-video`, même template que les vidéos de conseil (logos 100% immo et Quentin Gallot, titre Shrikhand, bandeau M6). L'image source est une image de Quentin (critères de qualité du skill : expression naturelle, regard caméra, netteté) ou, si Quentin le demande, un cut du bien. **Jamais la façade ni l'adresse** (règle de fond ci-dessus). Titre tiré uniquement de ce que Quentin dit. Rangée dans `Vidéos finies/AAAA-MM-JJ Sujet/miniature.jpg`.

## Partie 4 : Description

Skill `texte-video-immo` (mentions légales, budget). Résultat dans `descriptions.md` du même dossier de `Vidéos finies/`.

## Musique de fond

À chaque montage, chercher la musique libre de droits la plus adaptée au ton de la vidéo (Pixabay Music en priorité, licence réseaux sociaux et usage commercial vérifiée), proposer 2 ou 3 titres avec lien, télécharger seulement après l'accord de Quentin, puis la graver dans l'export (plan `son.musique`). Règles complètes, goûts de Quentin et calage sur le rythme : section « Musique de fond » du skill `video-presentation-complete`.
