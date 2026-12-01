---
name: generer-image
description: Générer des images via l'API OpenRouter en utilisant Nano Banana (Gemini), GPT Image, FLUX, etc.
---

# /generer-image : Générer un visuel IA

## Usage

```
node "Second Cerveau/4 TOOLS/skills/generer-image/generate.mjs" \
  "prompt" [--output DIR] [--ratio 1:1] [--resolution 1K] [--model slug] [--quality high]
```

## Paramètres

| Paramètre | Valeur par défaut | Options |
|-----------|-------------------|---------|
| `--ratio, -r` | `16:9` | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `4:5`, etc. |
| `--resolution, -res` | `1K` | `512`, `1K`, `2K`, `4K` (Google uniquement) |
| `--model, -m` | `gemini-3.1-flash-image` (ou `gemini-3-pro-image` si `--reference` utilisé) | Voir modèles ci-dessous |
| `--quality, -q` | `auto` | `auto`, `low`, `medium`, `high` |
| `--reference, -ref` | — | Photo de référence (répétable). 1-3 photos. Bascule auto sur Nano Banana Pro. |
| `--google` | — | Forcer l'API Google directe (ignore OpenRouter). Utile si crédits OpenRouter épuisés. |
| `--name, -n` | horodatage auto | Nom du fichier sans extension |
| `--no-open` | false | Ne pas ouvrir l'image après génération |

## Fallback automatique

Si OpenRouter échoue pour un modèle Google (`google/gemini-*`), le script bascule automatiquement sur ton API Google directe. Aucune action manuelle nécessaire.

## Modèles disponibles (via OpenRouter)

### Nano Banana (Google Gemini)
- `google/gemini-3.1-flash-image` → **Nano Banana 2** (défaut, meilleur rapport qualité/vitesse)
- `google/gemini-3.1-flash-lite-image` → Nano Banana 2 Lite (2.7x plus rapide, moins cher)
- `google/gemini-3-pro-image` → **Nano Banana Pro** (qualité pro, 2K/4K, texte précis, edits avancés)
- `google/gemini-2.5-flash-image` → Nano Banana v1 (plus ancien, moins cher)

### Autres
- `openai/gpt-image-2` → GPT Image 2 (très bon suivi de prompt)
- `black-forest-labs/flux.2-pro` → FLUX.2 Pro (qualité photo, style réaliste)
- `bytedance-seed/seedream-4.5` → Seedream (0.04$/image, bon rapport qualité/prix)

## Dossier de sortie

Toujours sauvegarder dans le dossier du projet concerné ou `3 RESSOURCES/Visuels/` si pas de projet spécifique.

## Technique

Le script :
1. Lit la clé OpenRouter depuis `~/.local/share/opencode/auth.json`
2. Appelle `POST https://openrouter.ai/api/v1/images`
3. Décode le base64 → PNG
4. Ouvre le fichier avec `open` (macOS)

## Prompt efficace

Rédiger des prompts en anglais, détaillés, structurés :
- Sujet principal + actions
- Style visuel (photorealistic, cinematic, illustration, 3D render...)
- Éclairage (afternoon sunlight, neon, studio lighting, golden hour...)
- Qualité technique (8K, sharp details, shallow depth of field...)
- Cadre et composition si pertinent

## Exemples

### Génération simple

```bash
node "Second Cerveau/4 TOOLS/skills/generer-image/generate.mjs" \
  "A photorealistic owl wearing a tiny detective hat, standing on a stack of vintage books, warm library lighting, 8K" \
  --ratio 1:1 --quality high --output "Second Cerveau/1 PROJETS/MonProjet/"
```

### Identity preservation (avec photos de référence)

```bash
node "Second Cerveau/4 TOOLS/skills/generer-image/generate.mjs" \
  "Moi en astronaute sur Mars, casque sous le bras, photorealistic, cinematic lighting, 8K" \
  --reference "Second Cerveau/3 RESSOURCES/Photos Référence/portrait-face.jpg" \
  --reference "Second Cerveau/3 RESSOURCES/Photos Référence/portrait-profil.jpg" \
  --ratio 16:9 --quality high --output "Second Cerveau/1 PROJETS/MonProjet/"
```

Quand `--reference` est utilisé, le modèle par défaut bascule automatiquement sur Nano Banana Pro (`gemini-3-pro-image`) pour la préservation d'identité.