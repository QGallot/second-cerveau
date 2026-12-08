---
name: presentation-client-html
description: Générer ou modifier une présentation interactive client autonome en HTML/CSS de qualité premium. Adaptée à la charte graphique et au profil psychologique du client (ex: cartésien, ingénieur).
---

# presentation-client-html

> **Socle d'abord :** charger le socle (skill `communication`, étape 1). La [[Charte éditoriale]] prime sur ce skill en cas de conflit (adresse vous ou tu, hashtags, statut légal, ancrage local, appel à l'action).


Ce skill permet de concevoir des documents d'arbitrage patrimonial et d'études immobilières interactifs au format HTML/CSS autonome, prêts à être envoyés au client ou imprimés.

## Input
- Les données d'arbitrage (prix global d'acquisition, valeur d'estimation des différents lots, coût des travaux/divisions).
- Le profil du client (ex : ingénieur nécessitant de la rigueur mathématique, investisseur axé sur le cashflow).
- La problématique à résoudre (ex : transformer un spa perçu comme une contrainte en opportunité).

## Output
- Un fichier HTML autonome et responsive (`.html`) incluant le style CSS de prestige et la logique interactive en JavaScript (ex : simulateur de scénarios de remplissage).
- Emplacement : `Documents créés/Présentations/` (jamais à la racine du workspace)

## Processus

### Étape 1 : Cadrage de l'Arbitrage
- **Méthode** : Identifier l'actif principal (ex : maison d'habitation) et l'actif perçu comme une contrainte (ex : spa technique). Formuler la problématique sous forme d'optimisation de valeur pour lever la contrainte.
- **Vouvoiement** : Utiliser un vouvoiement strict et élégant pour le client dans tous les textes.

### Étape 2 : Modélisation Mathématique ("Risque Zéro")
- **Méthode** : Établir l'asymétrie de marché par les chiffres :
  - Axe 1 : Prix global - Valeur du lot contraint = Prix d'acquisition virtuel du lot principal (souvent très bas).
  - Axe 2 : Coût de division technique face à la survaleur dégagée par la revente séparée.
- **Règle d'or** : Proposer de la rigueur mathématique sans fioritures commerciales creuses.

### Étape 3 : Scénarios d'Exploitation Passive
- **Méthode** : Modéliser 3 scénarios de remplissage (Prudent, Réaliste, Optimiste) en intégrant les coûts de délégation (commission conciergerie de 25% TTC) et les charges de fonctionnement réelles (énergie, eau, maintenance).

### Étape 4 : Spécifications Techniques de Division
- **Méthode** : Rédiger le plan technique par étapes numérotées claires (Cadastre, Enedis, Eau, Notaire/Servitudes d'évacuation commune). Indiquer les budgets (Fourchettes basse/haute et moyenne réaliste).

### Étape 5 : Matrice d'Aide à la Décision
- **Méthode** : Concevoir un tableau croisé comparatif évaluant les deux solutions (Revente vs Délégation) sur des critères objectifs (Complexité, Temps requis, Effort financier, Fiscalité LMNP, Sérénité).

## Charte Graphique Prestige "Spa & Lin" (Lydie)
- **Couleurs** :
  - Fond de page : Blanc Éclatant (`#fdfcfd`) et Crème/Lin doux (`#FBF9F6`).
  - Structures et Textes : Anthracite élégant / Noir chaud (`#1E2229` ou `#2B2D35`).
  - Éléments de prestige et hovers : Terracotta chic (`#C58B6D`) et Or/Sable subtil (`#D4AF37`).
- **Header** : Dégradé sombre haut de gamme (Noir vers Anthracite) avec découpe oblique asymétrique en bas.
- **Boutons de Scénarios** : Style boutons modernes interactifs en deux colonnes à l'écran, devenant un grand tableau statique récapitulatif à l'impression.

## Règles de Finition & Qualité "Nickel"
- **Aucun résidu Markdown** : S'assurer qu'aucun caractère de type `**` (gras) ou `_` (italique) ne subsiste en texte brut dans le code HTML. Utiliser les balises `<strong>` ou `<em>` correspondantes.
- **Pied de page épuré** : Pas de slogans génériques ou de termes pompeux inventés (ex : pas de "L'excellence au service de vos projets de vie" ou d'autres slogans improvisés). Reste sur : **Quentin Gallot Immobilier**, et la mention légale de confidentialité du client.
- **CSS d'impression** : Configurer la directive `@media print` pour masquer l'interactivité et produire un document PDF d'une mise en page parfaite en noir et blanc (avec un tableau global d'aide à la décision).

## Références
- [[Process - Presentation Client HTML]] : Fiche process associée dans le Second Cerveau.
- [[Moi]] : Informations d'agence (Quentin Gallot Immobilier, chroniqueur M6, avis Google).
