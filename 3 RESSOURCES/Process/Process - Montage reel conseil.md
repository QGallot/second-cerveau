# Process : Montage reel de conseil

**Fréquence :** À chaque vidéo de conseil filmée
**Déclencheur :** Quentin fournit un rush facecam.
**Skill lié :** `4 TOOLS/skills/video-conseil/SKILL.md` (point d'entrée), puis `montage-reel-conseil`
**Suite :** [[Process - Description video conseil]]
**Moteur :** `~/Documents/Mes vidéos/` (La Fabrik de Titouan). Style modèle : `styles/montage/quentin-conseil.json`.

---

## Résultat validé (vidéo d'entraînement, 12/11/2026)

Montage "immo-01" validé par Quentin ("J'aime beaucoup"). Ce qui en fait le modèle :

- **Dérush** : 3 coupes seulement (fluidité), voix et pauses naturelles gardées (`colle` 0.9).
- **Sous-titres** : capitales blanches, 3 mots, en continu sous le visage, mots clés en jaune `#fdb92e`.
- **Mots géants** : 5 à 6 par vidéo, jaune et bleu `#1a5873`, positions variées (haut, bas, derrière lui), visibles 1,4 à 2,25 s.
- **Scènes motion plein écran** : une par chiffre annoncé. "×10" (compteur et maisons), "10 %" et "< 2 %" (grille de 100 maisons dont n allumées).
- **Fin (3,8 s)** : logo pastille jaune, question en grand, faux commentaire tapé, bruits de frappe, notification.
- **Image** : zoom léger (1,05 à 1,06 max), 60 images/s au rendu.
- **Son** : voix compressée à -14 LUFS, effets CC0 de `sons/` (whoosh, pop-up, notification).

## Ce que Quentin a refusé (à ne pas refaire)

- Trop de coupes et de cartes : "sacadé", "illisible".
- Mots géants cachés derrière lui ou qui disparaissent trop vite.
- Tout afficher en même temps : un seul élément à la fois.
- Baisse de qualité perçue : cause trouvée = source 4K à cadence variable convertie en 30 i/s avec images supprimées. Solution : 60 i/s, vitesse 1, zoom faible.
- Lecture qui "gèle" : le 60 i/s à 13 Mbit/s pose problème chez lui. Livrer un export 30 i/s à 9 Mbit/s, démarrage rapide.

## Export de contrôle

```bash
ffmpeg -i out/video.mp4 -c:v libx264 -preset slow -crf 18 -r 30 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out/video-final.mp4
```

## Règles métier

- Chaque chiffre annoncé doit avoir une source. Sans source, le signaler (la vidéo d'entraînement contient des chiffres inventés : ne pas les publier).
- Un seul appel à l'action par vidéo : question ouverte OU mot-clé qui déclenche un envoi. Voir [[Process - Description video conseil]].
- Musique : gravée dans l'export, titre libre pour usage commercial choisi par Quentin, départ sur un passage énergique, volume 0,4. Détails : `4 TOOLS/skills/montage-reel-conseil/SKILL.md`.

## Dynamisme (validé le 26/11/2026)

- Cartes motion dans un panneau au-dessus de l'image, qui descend. Jamais sur le visage ni sur un mot géant.
- Zooms et dézooms sur les moments forts (1,17 au maximum).

## Pas encore couvert

- Vidéos horizontales 16:9 : le moteur est calé en 1080x1920. À traiter plus tard (reframe 9:16 simple, ou adaptation complète du moteur).
- Plans de coupe (B-roll) : le moteur sait maintenant poser des cuts par-dessus la voix (voir [[Process - Video avant premiere bien immo]]). Pas de bibliothèque de plans pour l'instant.
