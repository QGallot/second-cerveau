---
name: montage-video-motion
description: Monter automatiquement une vidéo facecam ultra-dynamique avec effets de profondeur (Text Behind Subject), motion design immobilier (comparatifs chiffrés 10% vs 2%, cartes d'alertes juridiques, audit vendeur), sous-titres grand format et écran de fin de marque à la charte Quentin Gallot Immobilier.
---

# Skill : Montage vidéo motion

Transforme un rush face caméra vertical en Reel 1080x1920 haute rétention inspiré de `video-talkcraft` :
- **Rétraction dynamique en macaron (Host Shrink to Chip) :** lors de l'apparition des cartes d'information, le speaker glisse dans un macaron circulaire en bas à gauche avec contour doré. Les cartes d'alerte et d'audit prennent toute la place en grand format sans aucun risque d'être masquées par la tête.
- **Coupure plein écran Motion Design 3D :** sur les statistiques chocs, coupure du facecam pour afficher un spirographe 3D rotatif avec typographie massive.
- **Effet de profondeur 3D (Text Behind Subject) :** grand titre en relief extrudé 12 couches avec dérive de parallaxe au-dessus de la tête.
- **Sous-titres grand format ultra-lisibles (54px) :** italique chic pour le discours + mot-clé en surbrillance dans une pilule jaune dorée.
- **Écran de fin de marque (Outro) :** grand logo officiel doré, slogan et appel à l'action ManyChat.

Outil : `/Users/quentingallot/Desktop/GÉRARD/monteur-motion/` (MediaPipe local, FFmpeg hardware acceleration, Remotion React).
Process lisible : [[Process - Montage video motion]].

## Input

1. Le rush vidéo dans `monteur-motion/input/` (un fichier .MOV ou .mp4 vertical 9:16).
2. Optionnel : `input/exclure.txt` (coupes de mots ou faux départs).
3. Optionnel : `input/plan_motion.json` (définition des cues graphiques).
4. Musique et bruitages automatiques dans `assets/music/` et `assets/sfx/`.

## Output

- `output/Reel_Motion_Final.mp4` et copie horodatée `output/Reel_MOTION_AAAA-MM-JJ_HHhMM.mp4`.
- `output/description_reseaux.md` : texte de post et transcription intégrale.

## Syntaxe de `input/plan_motion.json`

```json
{
  "cues": [
    {
      "type": "text_behind",
      "from": "saviez",
      "to": "10",
      "layout": "center",
      "prefix": "ATTENTION",
      "text": "10% DE RISQUE",
      "color": "#fdb92e",
      "top": 125
    },
    {
      "type": "grand_card",
      "from": "risquez",
      "to": "ennuis",
      "layout": "shrink_chip",
      "badge": "ALERTE JURIDIQUE",
      "badgeType": "danger",
      "title": "LES 3 PIÈGES DE LA VENTE EN SOLO",
      "subtitle": "Risques financiers et civils majeurs",
      "points": [
        { "icon": "⚖️", "title": "Recours pour vice caché", "desc": "Litige financier et indemnités lourdes", "badge": "CONTENTIEUX", "badgeColor": "#ff4d4d" },
        { "icon": "📄", "title": "Diagnostics périmés", "desc": "Responsabilité civile du vendeur engagée", "badge": "LÉGAL", "badgeColor": "#ff6b6b" },
        { "icon": "✍️", "title": "Clauses suspensives omises", "desc": "Blocage de la vente sans recours", "badge": "BLOCAGE", "badgeColor": "#ffaa00" }
      ]
    },
    {
      "type": "grand_card",
      "from": "particulier",
      "to": "contrôler",
      "layout": "shrink_chip",
      "badge": "MÉTHODE UNIQUE",
      "badgeType": "audit",
      "title": "AUDIT & CONTRÔLE VENDEUR",
      "subtitle": "Les étapes obligatoires pour sécuriser sa vente",
      "points": [
        { "icon": "🛡️", "title": "Conformité Loi ALUR", "desc": "Dossier juridique complet et validé", "badge": "OBLIGATOIRE", "badgeColor": "#fdb92e" },
        { "icon": "📊", "title": "Audit Technique & Métrages", "desc": "Zéro risque de contestation de surface", "badge": "VÉRIFIÉ", "badgeColor": "#fed36d" },
        { "icon": "💳", "title": "Solvabilité Bancaire", "desc": "Filtrage strict avant toute visite", "badge": "SÉCURISÉ", "badgeColor": "#2ee887" }
      ]
    },
    {
      "type": "fullscreen_stat",
      "from": "imaginez",
      "to": "justice",
      "layout": "fullscreen",
      "statValue": "10%",
      "tagline": "DES VENTES EN SOLO",
      "subline": "Finissent au tribunal devant la justice"
    },
    {
      "type": "stat_comparison",
      "from": "alors",
      "to": "agences",
      "layout": "center",
      "leftValue": "10%",
      "leftLabel": "VENTE EN SOLO",
      "leftSub": "Dossiers au tribunal",
      "rightValue": "< 2%",
      "rightLabel": "AVEC AGENCE",
      "rightSub": "Transactions sécurisées",
      "top": 140
    }
  ]
}
```
