---
name: tirage-concours-html
description: Créer un support HTML interactif et autonome pour la réalisation en direct (Live Facebook/Instagram) d'un tirage au sort de jeu concours (Roue de la fortune, tirage express, suivi de cagnotte).
---

# tirage-concours-html

> **Socle d'abord :** charger le socle (skill `communication`, étape 1). La [[Charte éditoriale]] prime sur ce skill en cas de conflit (adresse vous ou tu, hashtags, statut légal, ancrage local, appel à l'action).


Ce skill permet de concevoir des applications web autonomes et réactives en HTML/CSS/JS destinées à être affichées ou partagées sur écran lors d'un Live de tirage au sort de jeu concours.

## Inputs
- Intitulé du concours (ex : Grand Jeu Concours Taxe Foncière).
- Montant ou nature des lots / cagnotte à attribuer (ex : 1 500 € à distribuer).
- Liste des participants éligibles.
- Fil conducteur / Script du Live (mises en avant métiers, jalons vidéo).

## Outputs
- Un fichier HTML autonome (`.html`) incluant la charte graphique de l'agence (Terracotta & Lin / Quentin Gallot Immobilier), les animations de tirage (Roue Canvas + Tirage Express), les effets sonores (Web Audio API) et le suivi dynamique de cagnotte.
- Emplacement : `Documents créés/Animations/` (jamais à la racine du workspace)

## Règles d'Or & Pièges Techniques Évités

### 1. Rotation cumulative de la Roue Canvas (Crucial)
- **Problème évité :** Ne jamais calculer l'angle cible (`targetAngle`) de manière absolue par rapport à 0. Sinon, la roue effectue le premier tirage normalement puis reste immobile ou saccade aux tirages suivants (2ème et 3ème gagnants).
- **Formule exacte à appliquer :**
```javascript
let currentMod = currentAngle % (2 * Math.PI);
if (currentMod < 0) currentMod += 2 * Math.PI;

let extraAngle = (3 * Math.PI / 2 - targetSliceCenter - currentMod) % (2 * Math.PI);
if (extraAngle < 0) extraAngle += 2 * Math.PI;

const totalRounds = 5 + Math.floor(Math.random() * 3); // 5 à 7 tours complets
const targetAngle = currentAngle + (totalRounds * 2 * Math.PI) + extraAngle;
```
- **Sécurisation :** Désactiver les boutons de tirage pendant l'animation de rotation (`isSpinning = true`) pour éviter toute relance accidentelle ou désynchronisation.

### 2. Conformité et Rassurance Juridique
- Rendre visible le rappel de l'article du règlement (ex : Article 6 - Gagnant désigné sous réserve de validation et de réception de l'Avis de Taxe Foncière sous 7 jours).
- Conserver la liste des gagnants avec horodatage et montants attribués pour pouvoir exporter/archiver le procès-verbal du tirage.

### 3. Expérience Visuelle & Sonore "Live HD"
- **Charte visuelle Agence :**
  - Couleurs : Terracotta (`#C85A32`), Terracotta sombre (`#8C3415`), Lin (`#F8F5F0`), Noir chaud (`#2B231F`), Accent Or (`#D4AF37`).
  - Typographie : `Cormorant Garamond` (titres élégants) + `Plus Jakarta Sans` (haute lisibilité).
- **Effets :** Pluie de confettis (`canvas-confetti`), clics sonores synthétisés via `AudioContext` à chaque segment franchi, pop-up de victoire animé.
- **Support de présentation :** Intégration d'un panneau rétractable (Téléprompteur / Script du Live) accessible en un clic pour garder Quentin et Lydie alignés sur la chronologie et les opportunités d'upsell (estimation offerte).
