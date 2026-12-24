---
type: projet-note
status: brouillon
created: 2026-12-09
updated: 2026-12-21
---

[[Plateforme Formation QGI]]

# Programme et conventions : formation « Rédiger un mandat de vente » (étape 5, Juridique N2)

Sources de vérité : [[Recherche juridique - Mandat de vente]] (règles, niveaux de fiabilité), [[Audit de la formation actuelle]] (erreurs à ne pas reproduire), [[Cadre Qualiopi et loi Alur]] (exigences de reconnaissance). Ces trois notes sont brouillons : le contenu produit reste à faire relire par un avocat ou la garantie financière avant diffusion.

## Fiche programme (base de l'attestation)

- **Intitulé** : Rédiger, signer et suivre un mandat de vente immobilier en conformité
- **Public** : agents commerciaux, négociateurs et collaborateurs de l'agence qui rentrent des mandats de vente d'habitation
- **Prérequis** : avoir suivi l'étape 2 (Juridique N1) ; aucune connaissance du logiciel nécessaire
- **Modalité** : à distance, asynchrone, plateforme L'Académie QGI, assistance par Quentin ou Lydie
- **Thèmes décret ALUR** : juridique, déontologie (modules 1, 5, 6), non-discrimination (rappel au module 2), lutte contre le blanchiment (module 2)
- **Évaluation** : quiz par module (seuil 80 %, 3 essais par 24 h), cas pratique final
- **Version du contenu** : 1.1 du 21/12/2026 (M1 à M8 mis à niveau, M9 ajouté en 1.0). À incrémenter à chaque changement de texte
- **Voie alternative** : formation gratuite de Modelo, voir [[Voie B - Formation Modelo]]
- **Durées** : estimées à la rédaction (lecture, exercice, quiz), à ajuster avec le temps réel mesuré par la plateforme. Aucune durée n'est promise en heures ALUR tant que la déclaration d'activité n'existe pas

## Les 9 modules

| Module | Titre | Contenu clé |
|---|---|---|
| M1 | Cadre légal et déontologie | Loi Hoguet, décret de 1972, carte, garantie, attestation d'habilitation de l'agent commercial, sanctions (pas d'écrit, pas d'honoraires), nullité relative, registre des mandats |
| M2 | Avant de signer : vérifier et réunir | Identité et pouvoirs, documents du vendeur et du bien, vigilance LCB-FT, RGPD, non-discrimination, démarchage téléphonique depuis le 11/08/2026 |
| M3 | Le mandant : qui peut vendre ? | Propriétaire unique, couple et logement familial, indivision, SCI et sociétés, succession, usufruit, majeurs protégés, mineurs |
| M4 | Le bien : désigner et informer | Désignation, copropriété, diagnostics et DPE, informations précontractuelles et mentions des annonces |
| M5 | Prix et honoraires | Prix, honoraires, débiteur, affichage, barème, cohérence mandat/annonce/compromis |
| M6 | Choisir et rédiger le mandat : type, durée, clauses | Simple, exclusif, semi-exclusif ; terme, irrévocabilité de 3 mois ; liste des actions et compte rendu ; clauses d'exclusivité et pénale ; moyens de diffusion |
| M7 | Signer : formalités, rétractation, signature électronique | Hors établissement et à distance, 14 jours, formulaire détachable, demande expresse, remise d'un exemplaire, registre, signature électronique |
| M8 | Faire vivre et terminer le mandat | Avenant, baisse de prix, prorogation, dénonciation après 3 mois, tacite reconduction, contournement, fin du mandat |
| M9 | Cas pratique de synthèse et évaluation finale | Dossier fictif de 7 étapes avec 19 anomalies à repérer, grille de correction, quiz de 20 questions mêlant les modules 1 à 8 |

Chaque module suit les mêmes sorties et porte un identifiant `E5-M<n>` dans le frontmatter de sa fiche programme (format du [[00 Cahier des charges contenu]]).

## Livrables par module (noms de fichiers)

Dossier de sortie : `Module Mandat de vente/Contenu/` (travail, anonyme). Sous-dossier par module : `M1 Cadre légal et déontologie/`, etc.

1. `Fiche programme.md` : objectifs opérationnels mesurables, durée estimée, thème décret, prérequis, version
2. `Cours.md` : leçons rédigées (blocs de 5 à 12 minutes de lecture), exemples fictifs, schémas décrits en texte, encadrés « Erreur fréquente » et « À retenir »
3. `Fiche de rappel.md` : 1 page, à garder sous la main
4. `Checklist pièces et vérifications.md` : cases à cocher, utilisables au rendez-vous
5. `Quiz.md` : 14 questions minimum (banque tirée au hasard par la plateforme, qui en pose 10), correction commentée avec la référence du texte
6. `Sources et points à vérifier.md` : textes cités, niveau de fiabilité, incertitudes

## Règles d'écriture (obligatoires)

- Français, accents, tutoiement de l'apprenant, ton direct et concret, jamais de tiret long
- **Ne jamais inventer** : une règle sans source fiable dans la recherche est vérifiée sur Légifrance ou service-public.fr, sinon marquée `[À VÉRIFIER]` et exclue des questions de quiz
- **Aucune donnée réelle** : exemples fictifs (prénoms, adresses, montants inventés). Aucun client, bien, adresse ou montant réel de l'agence
- **Aucune description d'écran Modelo** : le contenu est juridique et indépendant du logiciel. Les gestes dans Modelo sont renvoyés à un encart `[À COMPLÉTER avec captures Modelo]` pour Quentin
- Les règles internes de l'agence (ex. plafond de 12 mois de durée) sont étiquetées « règle interne QGI », pas « loi »
- Distinguer toujours ce que dit la loi, ce que dit la jurisprudence et ce que recommande l'agence
- Corriger les erreurs de l'audit : préavis de 15 jours, 14 jours de rétractation du mandant, aucune durée maximale légale, DPE valables depuis le 1er juillet 2021, aucune somme sans acte conclu, nullité relative
- Aucune information famille, litige ou donnée privée de Quentin

## Format des quiz (compatible plateforme)

Chaque question : `### Q<numéro> [thème] [difficulté 1-3]`, énoncé, 4 propositions A à D (une seule bonne réponse, ou plusieurs signalées « plusieurs réponses »), puis `**Réponse :**` la lettre, `**Explication :**` 2 à 4 lignes avec la référence du texte. Questions sur des situations concrètes de rendez-vous plutôt que du par cœur. Pas de question sur un point marqué `[À VÉRIFIER]`.

## État au 21/12/2026 : version 1.1, 9 modules

Contenu dans `Module Mandat de vente/Contenu/` : 9 dossiers, 54 fichiers, environ 42 000 mots de cours, 165 questions de quiz. Mise à niveau du 21/12/2026 : frontmatter structuré, bonnes réponses des quiz équilibrées (chaque lettre entre 20 % et 30 %) et biais « la bonne réponse est la plus longue » corrigé, marqueurs normalisés, sources datées avec fiabilité A à D, vérification juridique, module M9 ajouté, voie B décrite. Linter `lint-contenu.mjs E5` : 0 erreur, 0 avertissement.

| Module | Durée estimée (lecture, exercices, quiz) | Questions |
|---|---|---|
| M1 | 1 h 30 | 20 |
| M2 | 1 h 45 | 20 |
| M3 | 1 h 20 | 17 |
| M4 | 1 h 25 | 18 |
| M5 | 1 h 30 | 17 |
| M6 | 1 h 45 | 16 |
| M7 | 1 h 30 | 19 |
| M8 | 1 h 30 | 18 |
| M9 | 1 h 30 | 20 |
| **Total** | **environ 13 h 45** | **165** |

Durées estimées à la rédaction, à confirmer avec le temps réel mesuré par la plateforme. Détail des corrections juridiques : section « Corrections du 21/12/2026 » du fichier `Sources et points à vérifier` de chaque module.

**Limite de la vérification du 21/12/2026 :** Légifrance a refusé les accès automatiques (erreur 403) et Firecrawl n'avait plus de crédits. Les textes ont été relus sur service-public.fr, des ministères, des reprises de codes consolidés et des miroirs (niveau C pour le décret de 1972 et la loi Hoguet). Environ 60 marqueurs `[À VÉRIFIER]` restent, aucun dans un quiz. Relecture sur Légifrance à faire.

## Décisions attendues de Quentin (marqueurs placés dans les cours)

1. Plafond de **12 mois** de durée : règle interne QGI, oui ou non ?
2. Règles internes proposées : faire signer les **deux époux**, ne pas diffuser avant l'**autorisation du juge** quand elle est requise, ne pas diffuser avant le **DPE**
3. **Nom du médiateur de la consommation** de l'agence
4. **Correspondant LCB-FT** de l'agence (nom à renseigner dans M2)
5. Sort des **avenants dans le registre des mandats** (règle prudente : les inscrire)
6. Politique de **reconduction tacite** (règle proposée : envoyer l'information avant la reconduction)
7. Barème d'honoraires pris en exemple dans M5 : fictif, à remplacer par le tien si tu veux
8. **Captures Modelo** à fournir pour les encarts `[À COMPLÉTER avec captures : …]`
9. **Voie B** : lien, contenu et preuve de réussite de la formation Modelo, et décision sur son compte en heures ALUR (voir [[Voie B - Formation Modelo]])

## À faire avant diffusion

- Relecture par un avocat ou la garantie financière de l'agence
- Relecture sur Légifrance des articles encore marqués `[À VÉRIFIER]` (décret de 1972, loi Hoguet, Code civil, Code de la consommation) : la plupart des marqueurs de la v1.0 ont été levés ou précisés le 21/12/2026
- Contrôles de la chaîne de formation (juridique, ALUR et NDA, pédagogie) sur les 9 modules
- Tournage éventuel de vidéos à partir des cours (scripts à produire sur demande)
