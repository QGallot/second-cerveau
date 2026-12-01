# Process - Montage vidéo motion

Fiche opérationnelle pour réaliser des Reels ultra-dynamiques avec effets de profondeur (Text Behind Subject) et motion design immobilier inspirés de `video-talkcraft`.

## 1. Vue d'ensemble

Ce format transforme un rush brut en vidéo haut de gamme à forte rétention :
- **Rétraction dynamique en macaron (Host Shrink to Chip) :** lors de l'apparition des cartes, ta vidéo glisse dans un macaron circulaire en bas à gauche. Les cartes d'information s'affichent en grand format sans jamais être masquées par ta tête.
- **Coupure plein écran Motion Design 3D :** sur les statistiques chocs (`10% des dossiers finissent au tribunal`), le facecam se coupe pour laisser place à un spirographe néon en rotation avec typographie massive.
- **Titre 3D extrudé en profondeur (Text Behind Subject) :** lettres géantes avec dérive de parallaxe au-dessus de la tête.
- **Sous-titres grand format ultra-lisibles :** 54px en `Playfair Display` italique + pastilles jaune dorée en `Poppins` 900.
- **Outro de marque en fin de vidéo :** Grand logo officiel doré, slogan officiel et appel à l'action pour ManyChat.

Skill associé : `[[montage-video-motion]]`.

## 2. Emplacement des fichiers

- Outil autonome : `/Users/quentingallot/Desktop/GÉRARD/monteur-motion/`
- Rush à déposer : `monteur-motion/input/` (.MOV ou .mp4 vertical 9:16)
- Coupes de faux départs : `monteur-motion/input/exclure.txt`
- Plan des animations : `monteur-motion/input/plan_motion.json`
- Rendu final : `monteur-motion/output/Reel_Motion_Final.mp4` et copie horodatée `Reel_MOTION_AAAA-MM-JJ_HHhMM.mp4`
- Légende et transcription : `monteur-motion/output/description_reseaux.md`

## 3. Lancer le montage

Dans le terminal :
```bash
cd /Users/quentingallot/Desktop/GÉRARD/monteur-motion && python3 monteur_motion.py
```
