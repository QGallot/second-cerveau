---
type: plan
status: remplacé pour le calendrier et le budget par le cadrage du 29/11/2026
---

# Plan de test Meta 30 jours

Projet : [[Acquisition Meta]]. Les offres, les délais et les seuils ci-dessous sont des **propositions** à valider.

La référence est désormais [[Workflow Acquisition Meta]] : en cas d'écart (vendeurs d'abord en une seule campagne, acheteurs ensuite), le workflow l'emporte.

## La question à trancher

En 30 jours, est-ce qu'on obtient des contacts joignables et des rendez-vous à un coût acceptable, en produisant nous-mêmes ?

## À fixer avant de démarrer

| Paramètre | Valeur |
|---|---|
| Budget publicitaire total (plafond) | |
| Date de départ | |
| Communes diffusées | |
| Qui rappelle les contacts (Quentin, Lydie) | |
| Coût maximum acceptable par rendez-vous | |

Si le budget est serré : lancer deux cibles au lieu de trois, pour ne pas le diluer.

## Les trois cibles

| Cible | Angle de la vidéo | Ce qu'on propose | Question de tri dans le formulaire |
|---|---|---|---|
| Vendeur pas encore lancé | Ce qu'il faut savoir avant de mettre en vente | Un avis de valeur | Dans quel délai pensez-vous vendre ? |
| Vendeur bloqué | Pourquoi un bien ne se vend pas | Un diagnostic de la mise en vente | Depuis quand est-il en vente, et avec qui ? |
| Acheteur actif | Voir les biens qui correspondent à sa recherche | Être alerté sur les biens | Secteur, budget, financement validé ? |

Vendeurs bloqués : vérifier le mandat en cours avant toute proposition, pour respecter une exclusivité signée ailleurs.

## Semaine 0 : préparation

- [ ] Page Facebook, compte Instagram et compte publicitaire au nom de l'agence
- [ ] Moyen de paiement ajouté par Quentin, plafond de dépense réglé
- [x] Connecteur Meta Ads (`https://mcp.facebook.com/ads`) ajouté dans `.mcp.json` et `opencode.json` (28/11)
- [ ] Identification chez Meta par Quentin, puis test en lecture
- [ ] Formulaire instantané Meta par cible (pas de page à héberger pour le test)
- [ ] Lien vers la politique de confidentialité et mention de consentement sur chaque formulaire
- [ ] Réception des contacts : alerte immédiate, puis fiche dans La Loupe Immo
- [ ] Un contact de test envoyé et reçu de bout en bout
- [ ] Catégorie « Logement » vue sur une publicité immobilière française dans la bibliothèque Meta (28/11) : vérifier dans le compte les restrictions de ciblage qu'elle impose
- [ ] Vérifier le droit d'utiliser la mention et les images 100% Immo en publicité payante
- [ ] Publicité montrant un bien précis : mentions du skill `rediger-reseaux` (fiche `bien`)

## Semaine 1 : production

- [ ] Un script par cible, deux accroches chacun (skill `script-video`)
- [ ] Une seule session de tournage
- [ ] Montage, miniatures et textes des publicités
- [ ] Validation par Quentin

## Semaines 2 à 4 : diffusion (21 jours)

- Une campagne par cible, deux vidéos qui ne diffèrent que par l'accroche.
- Les 7 premiers jours : aucune modification, sauf erreur ou dépense anormale.
- Rappel de chaque contact dans la journée, appels suivis dans LeedFlow.
- Point chaque lundi : couper l'accroche la plus faible, renforcer la meilleure.
- La diffusion complète les 30 jours avec les 9 jours de préparation et de production.

## Suivi hebdomadaire

| Semaine | Cible | Dépense | Contacts | Joints | Rendez-vous | Coût par rendez-vous |
|---|---|---|---|---|---|---|
| | | | | | | |

## Décision

**À la fin du test**, par cible :
- Rendez-vous obtenus sous le coût maximum fixé : on continue.
- Contacts nombreux mais injoignables ou hors sujet : on revoit le formulaire et l'offre.
- Peu ou pas de contacts : on revoit l'accroche, une fois, puis on arrête la cible.

**À 90 jours** : compter les mandats et les ventes issus de ces contacts. Un mandat se signe souvent après la fin du test.
