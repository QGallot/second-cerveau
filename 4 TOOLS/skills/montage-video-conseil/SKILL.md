---
name: montage-video-conseil
description: Monter automatiquement une vidéo facecam de conseil immobilier (Reel, TikTok, Short) à partir d'un rush brut : transcription, coupe des vraies pauses et des accrocs, sous-titres dynamiques, split-screen animé, B-rolls d'information, emojis, musique et SFX. Validé sur une vidéo réelle le 27/10/2026.
---

# Skill : Montage vidéo conseil

Transforme un rush face caméra de Quentin en Reel vertical 1080x1920 prêt à publier. Outil : `/Users/quentingallot/Desktop/GÉRARD/monteur-immo/` (Whisper local, FFmpeg, Remotion). Process lisible : [[Process - Montage video conseil]].

## Input

1. Le rush vidéo dans `monteur-immo/input/` (un seul fichier .MOV ou .mp4, tourné en vertical face caméra).
2. Optionnel : `input/exclure.txt` (coupes précises) et `input/plan.json` (panneaux visuels). Les deux sont écrits par l'agent, jamais par Quentin.
3. Optionnel : une musique CC0 ou Pixabay dans `assets/music/background_music.mp3`.

## Output

- `output/Reel_Final.mp4` et une copie datée `output/Reel_AAAA-MM-JJ_HHhMM.mp4` (toujours donner le nom daté à Quentin : un lecteur peut garder l'ancien rendu ouvert).
- `output/description_reseaux.md` : contient seulement la transcription. La légende se rédige ensuite à partir de ce qui est dit (jamais de texte générique).

## Processus

### Étape 1 : Transcrire
```bash
cd /Users/quentingallot/Desktop/GÉRARD/monteur-immo && ./monteur_immo.py --retranscribe
```
Le premier lancement fait aussi un rendu complet. La transcription est réutilisée ensuite (`--retranscribe` seulement pour une nouvelle vidéo). Lire `output/transcription.json`.

### Étape 2 : Repérer les accrocs et écrire `input/exclure.txt`
Syntaxe, une règle par ligne :
- `mot#n >> mot#m` supprime les mots de la n-ième occurrence de `mot` à la m-ième occurrence de l'autre, bornes incluses.
- `// commentaire`.
- Une phrase seule supprime tout segment Whisper qui la contient. À éviter : cela coupe trop et laisse des phrases orphelines (cause du défaut de la 18e seconde).

Piège : Whisper transcrit mal les accrocs. Demander à Quentin ce qu'il a réellement dit si un passage est ambigu.

### Étape 3 : Écrire `input/plan.json`
Les panneaux sont ancrés sur des MOTS de la transcription (jamais des timecodes), dans l'ordre d'apparition :
```json
{
  "emojis": {"10%": "📊"},
  "panels": [
    {"kind": "card", "from": "multiplient", "to": "10", "min_duration": 3.6,
     "badge": "DANGER JURIDIQUE", "emoji": "⚖️", "title": "...", "stat": "Litiges x10"},
    {"kind": "media", "from": "risquez", "to": "ennuis", "min_duration": 3.2, "pixabay_id": 198901},
    {"kind": "fullscreen", "scene": "list", "from": "manière", "to": "contrôler", "title": "...",
     "items": [{"emoji": "🛠️", "text": "..."}]},
    {"kind": "fullscreen", "scene": "text", "from": "manque", "to": "l'autre",
     "lines": [{"text": "..."}, {"text": "...", "highlight": true}]},
    {"kind": "fullscreen", "scene": "stat", "value": "x10", "emoji": "⚖️", "caption": "..."},
    {"kind": "comparison", "from": "10%", "to": "2%", "title": "...",
     "left": {"value": "10%", "label": "...", "color": "#FF4D4D", "ratio": 1.0},
     "right": {"value": "< 2%", "label": "...", "color": "#2EE887", "ratio": 0.2}}
  ]
}
```
Types : `card` et `comparison` (split-screen, visage conservé en bas), `media` (vidéo ou photo dans le panneau du haut), `fullscreen` avec scène `list`, `text`, `stat` ou `media`.

### Étape 4 : Règles éditoriales (décidées avec Quentin)
- Un B-roll seulement s'il sert le propos. Pas de défilé d'images. Ordre de grandeur : 4 à 5 panneaux pour une minute, le reste du temps c'est son visage.
- Par défaut, panneau du haut (le visage reste visible). Plein écran pour 1 ou 2 moments forts.
- Textes des panneaux = ses propres mots, aucune donnée inventée.
- Clip Pixabay : toujours regarder la planche de miniatures avant de l'utiliser (`venv/bin/python src/fetch_stock.py preview "mot-clé en anglais"`), noter l'identifiant dans `pixabay_id`. Éviter marques, logos, personnes reconnaissables dans un contexte trompeur (licence Pixabay).
- Respiration : seules les pauses de plus de 0,9 s sont coupées.

### Étape 5 : Rendre puis VÉRIFIER VISUELLEMENT
```bash
./monteur_immo.py
```
Rendu en arrière-plan conseillé (`nohup ... > /tmp/render.log &`), environ 3 minutes. Puis extraire des images avec FFmpeg et les lire (`ffmpeg -ss T -i Reel.mp4 -frames:v 1 ...`) : un instant par panneau, une transition, un moment sans panneau. Contrôler : front visible en split-screen, mots des sous-titres espacés, pas de fragments (« L », « 'INFORMATION »), emojis qui ne couvrent pas la bouche, coupes qui se lisent bien.

Ne jamais annoncer « c'est bon » sans avoir regardé les images. Dire explicitement ce qui n'est pas vérifié.

## Ce que l'agent ne peut pas vérifier

- Le son (musique, SFX, clic à une coupe) : demander à Quentin d'écouter.
- La fluidité en mouvement : seules des images fixes sont inspectées.
- Le goût musical.

## Réglages techniques utiles

- Layout split-screen : vidéo ramenée de 1920 à 1300 px de haut, `SPLIT_SHIFT = 620` dans `src/remotion/Composition.tsx`.
- Les animations doivent être calculées par `spring()` et `interpolate()` : les transitions CSS ne fonctionnent pas dans le rendu Remotion.
- Sous-titres : 3 mots maximum, 24 caractères, coupure sur la ponctuation. Les tokens Whisper collés (`l` + `'autre`, `10` + `%`) sont recollés dans `derush.py`.
- Clé Pixabay : `monteur-immo/.env` (ne jamais la mettre dans le vault).
- Police Montserrat, jaune de marque `#FFEE00`.

## Limites connues

- Le plan.json demande une lecture de la transcription par l'agent à chaque vidéo : c'est le choix qui donne un montage adapté au contenu.
- Pas de détection automatique des prises doublées : les accrocs se coupent à la main via `exclure.txt`.
- Les stocks Pixabay sont de qualité inégale et majoritairement en 16:9.
- Mode visite avec photos (`input/photos/`) codé mais pas validé sur un vrai bien.
