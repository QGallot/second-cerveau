---
type: projet-note
status: actif
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Décisions et hypothèses de conception (21/12/2026)

Choix faits par GÉRARD pour pouvoir livrer une plateforme complète sans attendre. Chacun est une **proposition** : Quentin confirme ou corrige. Ils sont tous aussi dans le Registre des apports de Quentin ([[Registre des apports de Quentin]]) et dans l'écran « Reste à faire » de l'application.

## Structure et validation

- [À VALIDER PAR QUENTIN : validation par module (chaque module a son quiz ; une étape est validée quand tous ses modules le sont) au lieu d'un quiz unique par étape comme sur la maquette du 13/11/2026. Raison : une attestation de formation continue porte sur une action précise, donc la preuve doit exister par module]
- [À VALIDER PAR QUENTIN : quiz de 10 questions tirées dans une banque d'au moins 14, seuil 80 %, 3 essais sur une fenêtre glissante de 24 h (retentative immédiate autorisée dans la limite du quota)]
- [À VALIDER PAR QUENTIN : politique de correction : après un échec, l'agent voit le thème et la leçon à revoir mais pas la bonne réponse ; après une réussite, il voit la correction complète. Raison : avec 3 essais par jour, montrer les bonnes réponses après un échec permettrait de les retenir sans apprendre]
- [À VALIDER PAR QUENTIN : l'étape 1 (Onboarding) se valide par quiz comme les autres, après acceptation du règlement intérieur et de la politique de données]
- [À VALIDER PAR QUENTIN : palier d'ouverture des étapes 8 et 9 : toutes deux accessibles dès la validation de l'étape 7, en parallèle]
- [À VALIDER PAR QUENTIN : étape 5, voie B (formation gratuite de Modelo) : l'agent la déclare avec une référence, Quentin ou Lydie la valident à la main ; cette voie ne produit ni attestation ni heure ALUR]

## Preuve et heures

- [À VALIDER PAR QUENTIN : le bouton « J'ai terminé cette leçon » ne devient actif qu'après 40 % de la durée de lecture annoncée en temps actif]
- [À VALIDER PAR QUENTIN : durée portée sur l'attestation. Le code applique par défaut 100 % (seuil paramétrable, correction du 21/12/2026 : le seuil de 60 % faisait attester une durée pleine pour un temps partiel). Choix à confirmer]
- [À VALIDER PAR QUENTIN : fenêtre de 3 ans du compteur ALUR. Le code applique un cycle fixe de 3 ans depuis la date d'habilitation de l'agent (sinon les 3 années civiles N-2 à N), et non 3 ans glissants]
- [À VALIDER PAR QUENTIN : conservation du journal et des attestations pendant 6 ans]
- [À VÉRIFIER : durée de conservation exigée pour les preuves de formation continue ALUR (le décret 2016-173 ne la fixe pas)]
- [À VÉRIFIER : un NDA obtenu après la réalisation d'une formation permet-il de rendre valable une attestation déjà émise ? Par défaut non : les attestations antérieures à la déclaration restent « non valables »]
- [À VALIDER PAR QUENTIN : formation gratuite ou payante pour les agents (impact sur la déclaration d'activité et sur le risque de requalification du contrat d'agent commercial)]

## Contenu

- [À VALIDER PAR QUENTIN : contenu géré par fichiers (GÉRARD écrit, versionne, publie) plutôt que par un éditeur intégré à la plateforme ; éditeur intégré possible en V2]
- Les modules de tutoriel d'outil (Apimo, La Loupe, Canva, Modelo) et l'accueil sont **hors formation continue** : ils ne comptent jamais dans les heures ALUR.
- Les modules dont la méthode est celle de Quentin (« Deviens la REF » parties 1 et 2, méthode d'estimation, circuit de validation d'un compromis, offre de gestion) sont rédigés à partir du vault et de trames proposées par GÉRARD. Ils sont à compléter ou remplacer par sa méthode : chaque manque est un marqueur visible.

## Limites de la vérification juridique (constat du 21/12/2026)

- Légifrance protège ses pages par un contrôle anti-robot : aucun agent ne peut y lire les textes consolidés. Les vérifications ont été faites sur service-public.fr, code.travail.gouv.fr, notaires.fr, ANIL, CNIL, DGCCRF, data.gouv.fr et la presse spécialisée (fiabilité B ou C). Chaque règle importante est donc à confirmer sur Légifrance par un juriste. [À FOURNIR PAR QUENTIN : relecture juridique par un avocat ou la garantie financière avec accès à Légifrance, indispensable avant toute diffusion]
- Les crédits Firecrawl (recherche web des agents) sont épuisés jusqu'au 28/12/2026. [À FOURNIR PAR QUENTIN : recharger le forfait Firecrawl si une nouvelle vague de recherche juridique est souhaitée avant cette date]

## Statut de la plateforme

- La plateforme est livrée en **mode démonstration** (données dans le navigateur, sans valeur de preuve). La mise en production demande les actions de Quentin listées dans `Académie QGI/docs/A-FOURNIR-APPLICATION.md` : création du projet Supabase, de l'hébergement, de l'envoi d'e-mails, du sous-domaine.
- Tant que le NDA n'est pas déclaré, **aucune heure n'est reconnue ALUR** : les écrans affichent « heures suivies » et les attestations portent le filigrane « Non valable ».

## Méthode de comptage des minutes de non-discrimination et de déontologie (21/12/2026)

`non_discrimination_minutes` et `deontologie_minutes` sont calculées à 150 mots par minute sur le texte du cours consacré au thème, plus la part du quiz (10 minutes pour un module entièrement dédié). Les exercices ne sont pas comptés en plus de leur lecture, par marge de sécurité. La durée affichée n'est pas une promesse d'heures ALUR avant le numéro de déclaration d'activité.

