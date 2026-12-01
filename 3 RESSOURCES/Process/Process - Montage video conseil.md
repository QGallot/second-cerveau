# Process : Montage vidéo conseil

**Fréquence :** à chaque vidéo facecam de conseil (Reel, TikTok, Short)
**Déclencheur :** Quentin dépose un rush brut dans `monteur-immo/input/`
**Temps estimé :** 10 à 15 minutes avec l'agent (rendu d'environ 3 minutes), contre 2 à 3 heures de montage manuel
**Casquettes / projets :** [[Communication Réseaux Sociaux]], [[Scalabilité - Vidéos Immo]]
**Skill lié :** `4 TOOLS/skills/montage-video-conseil/SKILL.md`

---

## Input

1. Un rush vertical face caméra (iPhone), avec ses accrocs et ses reprises.
2. Si une phrase est ambiguë dans la transcription, la précision de Quentin sur ce qu'il a réellement dit.

## Étapes

1. **Transcription locale** (Whisper, gratuit, sans abonnement).
2. **Repérage des accrocs** par l'agent, coupe mot à mot dans `exclure.txt`.
3. **Plan d'édition** `plan.json` écrit par l'agent : panneaux split-screen, B-rolls d'information, scènes plein écran, emojis, tous ancrés sur les mots de Quentin.
4. **Rendu** Remotion (sous-titres dynamiques, zooms, SFX, musique).
5. **Vérification visuelle** par l'agent sur des images extraites de la vidéo.
6. **Écoute et validation** par Quentin (le son ne peut pas être vérifié par l'agent).
7. **Légende** rédigée à partir de la transcription, mentions obligatoires selon [[Process - Texte video immo]] quand un bien est cité.

## Règles décidées avec Quentin

- Une vidéo vivante sans être un défilé d'images : un B-roll seulement s'il sert le propos.
- Les respirations naturelles sont conservées, seules les vraies pauses sont coupées.
- Le visage reste visible pendant les panneaux (front non masqué).
- Des textes issus de ses propres mots, jamais de donnée inventée.

## Douleur résolue

Supprime les 2 à 3 heures de montage CapCut par vidéo et évite un monteur externe, sans abonnement (hors modèle d'IA).

## Pièges déjà rencontrés

- Supprimer une phrase entière laisse des morceaux de phrase orphelins : couper mot à mot.
- Annoncer un résultat réussi sans avoir regardé les images : toujours extraire et lire des frames.
- Quentin peut ouvrir un ancien fichier : donner le nom daté du rendu.
