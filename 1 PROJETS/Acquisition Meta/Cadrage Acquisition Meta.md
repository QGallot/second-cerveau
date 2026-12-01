---
type: cadrage
status: validé le 29/11/2026
---

# Cadrage Acquisition Meta

Étape 0 de [[Workflow Acquisition Meta]]. Projet : [[Acquisition Meta]]. Réponses de Quentin du 29/11/2026.

## Décidé

| Paramètre | Valeur |
|---|---|
| Communes visées | 28 communes, liste ci-dessous (secteur précisé le 29/11) |
| Distance maximale des estimations | 30 minutes de route depuis Killem |
| Budget publicitaire | 200 € par mois pour commencer |
| Préparation | Avant les vacances de Noël |
| Lancement | Rentrée de janvier 2027 |
| Capacité | Pas un frein (moins de 10 estimations par semaine attendues) |
| Relances, appels, estimations | Quentin et Lydie |

## Repères validés

| Paramètre | Valeur |
|---|---|
| Diffusion | Un cercle de 17 km, épingle à environ 2,5 km de Wylder |
| Test | 200 € par mois, janvier à mars, bilan début avril |
| Coût de pub par vente | 10 % des honoraires au plus (740 € sur 7 400 € HT) |
| Suivi mensuel | Au moins 1 vraie estimation pour 200 € ; sinon changer vidéos ou message |
| Outil qui fait foi | La Loupe Immo, affaire sur la parcelle |

## Secteur

28 communes, environ 81 000 habitants (geo.api.gouv.fr, 29/11/2026).

- **59380 :** Armbouts-Cappel, Bergues, Bierne, Bissezeele, Crochte, Quaëdypre, Socx, Spycker, Steene, Téteghem-Coudekerque-Village, Warhem, West-Cappel, Wylder
- **59122 :** Ghyvelde (avec Les Moëres), Hondschoote, Killem, Oost-Cappel, Rexpoëde
- **59470 :** Bambecque, Esquelbecq, Herzeele, Houtkerque, Ledringhem, Wormhout
- **Ajoutées :** Cappelle-la-Grande, Coudekerque-Branche, Uxem, Hoymille
- **Écartées :** Bollezeele, Broxeele, Eringhem, Merckeghem, Volckerinckhove, Zegerscappel

## Règle des 30 minutes

- Cappelle-la-Grande 19 minutes depuis le centre de Killem, Coudekerque-Branche 18, Téteghem-Coudekerque-Village 14, Uxem 13, Ghyvelde 12, Hoymille 11.
- Calcul routier OSRM du 29/11/2026, entre centres de communes, sans trafic.
- Formulaire : un bien hors secteur ou à plus de 30 minutes est classé C.

## Ciblage Meta

- Publicité immobilière en France : rayon minimum de 17 km, codes postaux limités ou indisponibles, communes élargies ([aide Meta](https://www.facebook.com/business/help/2220749868045706)).
- Cercle proposé (centre vers 50,902 N, 2,519 E) : couvre les 28 communes. Dunkerque (centre, Malo, Rosendaël) et Hazebrouck restent dehors. Broxeele, Bollezeele, Eringhem et Zegerscappel, écartées, sont dans le cercle : le formulaire les classe C. Environ 72 % des habitants français du cercle sont dans le secteur. Calcul sur les centres des communes, à contrôler sur la carte du gestionnaire.
- Le cercle déborde en Belgique : vérifier que la diffusion peut se limiter à la France.
- La commune demandée dans le formulaire trie les contacts hors zone.
- Vérifier si Meta ajoute des taxes ou des frais au-delà des 200 €.

## Contacts dans La Loupe Immo

Méthode de Quentin : sur la carte, sélectionner la parcelle de l'adresse, créer l'affaire, puis le contact dessus.

1. À la réception : vérifier le doublon, créer le contact et la tâche de rappel.
2. À l'appel : demander l'adresse du bien.
3. Retrouver la parcelle, vérifier qu'aucune affaire n'y existe, la faire confirmer sur la carte.
4. Créer l'affaire sur la parcelle, rattacher le contact, noter campagne, vidéo et accords.

Testé le 29/11 en lecture sur une adresse publique : adresse (La Loupe), parcelle (cadastre IGN), code reconnu par La Loupe. La parcelle trouvée portait une autre adresse de la même place : la confirmation sur la carte est obligatoire. Second test le 29/11 sur de vraies adresses : parcelles trouvées en chargeant le cadastre de la commune entière puis en cherchant en local (aucune adresse envoyée à l'IGN), et confirmées par la recherche inverse dans La Loupe (la première parcelle candidate peut être celle du voisin). Les affaires déjà présentes sur une parcelle se vérifient avant toute création. Création testée le 29/11 : affaires TEST 392252 (52 rue Saint-Michel) et 392253 (36 rue des Vieux Moulins), statut « À qualifier », deux contacts rattachés à chacune, à supprimer dans La Loupe après contrôle. Le 31 rue de l'Est à Warhem est absent de la base d'adresses : parcelle à confirmer sur la carte avant création. La lecture des contacts depuis Meta reste à tester.

## Données de référence

| Donnée | Valeur | Source |
|---|---|---|
| Honoraires moyens par vente | 7 400 € HT | [[Cockpit Actions & Pilotage Duo]], CRM au 16/11 |
| Vraies estimations pour 1 vente | 2,2 (prudent : 3) | Même note |

## Rétroplanning

| Semaine | GÉRARD | Quentin et Lydie |
|---|---|---|
| 30/11 au 04/12 | Veille, fiches d'offres, plan des guides | Phrases et objections du terrain, validation des offres |
| 07/12 au 11/12 | Formulaires, trames d'appel et relances, scripts | Comptes Meta, connecteur, politique de confidentialité |
| 14/12 au 18/12 | Montage, test du parcours, campagnes en brouillon | Tournage, validation, rappel du contact test |
| Vacances de Noël | Pause | Pause |
| À partir du 04/01/2027 | Contrôle puis suivi | Activation |
| Début avril 2027 | Bilan à 90 jours | Décision |

**Étape 0 close le 29/11/2026.**
