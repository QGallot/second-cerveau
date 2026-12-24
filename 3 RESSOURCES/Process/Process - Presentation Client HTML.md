# Process : Présentation Client HTML

**Fréquence :** À la demande (lors d'études stratégiques de division, de valorisation ou d'arbitrage patrimonial).
**Déclencheur :** Préparation d'un rendez-vous client à fort enjeu (ex : Maxence PIERRE).
**Temps estimé :** 1h à 2h (ou quelques minutes par l'IA via le skill associé).
**Casquettes / projets :** [[Communication]], [[Refonte Site Web]]
**Skill lié :** [[4 TOOLS/skills/presentation-client-html/SKILL|SKILL - presentation-client-html]]

---

## Input
1. **Données d'arbitrage** : Prix de vente du bien global, estimations de division (ex : Spa), coûts prévisionnels de séparation (géomètre, réseaux Enedis/Eau).
2. **Profil psychologique du client** : Cartésien/Ingénieur (rigueur logique, matrice de décision) ou Investisseur (cashflow, fiscalité, sensibilité).
3. **Identité visuelle** : Code CSS V1 d'origine "Terracotta & Lin" validé par Lydie.

## Étapes de mise en œuvre

### Étape 1 : Structuration de la Logique d'Arbitrage
- **Quoi :** Poser le problème sous l'angle du client (la maison d'habitation est la priorité, le spa est une contrainte).
- **Méthode :** Formuler deux axes exclusifs pour résoudre cette contrainte : la division pour vendre séparément (Axe 1) ou la délégation passive à une conciergerie (Axe 2). Vouvoyer rigoureusement le client.
- **Outil :** Note de travail `[[Estimation de Rentabilite]]` et `[[Division Foncire et Technique]]`.

### Étape 2 : Modélisation et Équation de Valorisation
- **Quoi :** Faire la démonstration mathématique que l'opération est à "Risque Zéro".
- **Méthode :** Poser l'équation de valorisation croisée (Prix global d'achat - Valeur d'estimation du lot contraint = Coût d'acquisition réel du lot principal). C'est la ligne de calcul rationnelle qui convainc les profils d'ingénieurs.

### Étape 3 : Intégration dans le Template HTML/CSS Prestige
- **Quoi :** Générer le fichier HTML autonome et interactif.
- **Méthode :** Utiliser la charte V1 validée (header sombre, tons terracotta et or, fond lin doux). Veiller à n'utiliser aucun slogan inventé ni superlatif pompeux. N'utiliser aucun caractère brut de type `**` ou `_` dans le code.
- **Piège :** Laisser des mentions marketing inventées par l'IA. Vérifier le pied de page (`<footer>`) et s'assurer qu'il ne contient que l'appellation sobre "Quentin Gallot Immobilier".
- **Outil :** Code source de `Presentation_Client_Villa_Noor_Spa.html`.

### Étape 4 : Validation du Rendu et de l'Impression
- **Quoi :** Tester l'interactivité et simuler l'impression.
- **Méthode :** Cliquer sur les différents scénarios pour tester le JavaScript de mise à jour des barres. Lancer un aperçu avant impression (`CMD + P`) pour s'assurer que les styles CSS d'impression (`@media print`) convertissent parfaitement le document en un rapport papier épuré de standing.

## Output
- Un fichier HTML de présentation interactif, responsive et imprimable de qualité "nickel", prêt à être transmis ou présenté.

---

## Exemples Verbatim

### Bon exemple (Rigueur technique & Vouvoiement)
> "La présente étude a pour objectif de guider votre choix d'arbitrage concernant l'acquisition de l'ensemble immobilier... Votre intérêt se porte de manière prioritaire et légitime sur la maison principale de type loft, qui constitue le cœur de votre projet d'habitation. Le spa privatif de 100 m² attenant est actuellement perçu comme une contrainte potentielle..."
*Pourquoi c'est bon :* Rigueur logique, empathie professionnelle, vouvoiement strict et évitement de tout blabla commercial générique.

### Mauvais exemple (Slogans inventés & Résidus de code)
> "Quentin Gallot • **Immobilier de Prestige** / *L'excellence au service de vos projets de vie* / **la maison principale de type loft**."
*Pourquoi c'est raté :* Slogans et positionnements pompeux et inventés qui dénaturent l'image de marque de l'agence, présence de résidus de code Markdown `**` et `*` gâchant le rendu HTML.

---

## Intégration IA

| Étape | Levier | Solution | Statut |
| :--- | :--- | :--- | :---: |
| 1 & 2 | Aide à la réflexion / Modélisation | GÉRARD (via note Markdown de projet) | 🟢 |
| 3 & 4 | Génération du code & Design | Skill `/[presentation-client-html]` | 🟢 |

**Prochaine action :** Utiliser ce skill pour tout livrable client haut de gamme nécessitant une présentation d'arbitrage patrimonial.
