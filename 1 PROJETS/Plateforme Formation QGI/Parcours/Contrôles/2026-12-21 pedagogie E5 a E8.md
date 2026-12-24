---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Contrôle pédagogique et rédactionnel, étapes E5 à E8

**Date :** 21/12/2026. **Contrôleur :** `formation-controleur-pedagogie` (niveau 2 de `formation-controle`). **Référence :** [[00 Cahier des charges contenu]].
**Périmètre :** E5 (9 modules, dossier `Module Mandat de vente/Contenu/`), E6 (6), E7 (5), E8 (6), soit 26 modules, 458 questions, environ 136 000 mots de cours.
**Version lue :** 1.0 du 21/12/2026, statut brouillon, tous modules.
**Outils :** `lint-contenu.mjs` (E5, E6, E7, E8 : 0 erreur, 0 avertissement, hors vérifications qui suivent) ; script de comptage maison (mots par leçon, répartition des réponses, bonne réponse la plus longue, tirets longs, mentions de Dunkerque, wikilinks, difficulté) lancé sur les 26 modules ; lecture intégrale de 8 quiz.

## 0. Étendue du contrôle (à lire d'abord)

| Niveau | Modules | Ce qui a été fait |
|---|---|---|
| **Analyse complète** (quiz lus question par question, matrice objectifs, meilleures et pires questions) | E5-M3, E5-M7, E6-M1, E6-M4, E7-M1, E7-M3, E8-M4, E8-M6 (8 modules, chaque étape représentée) | Tous les contrôles 1 à 8 du skill sur les quiz, comptage des mots des leçons |
| **Contrôle léger** (les 18 autres) | E5-M1, M2, M4, M5, M6, M8, M9 ; E6-M2, M3, M5, M6 ; E7-M2, M4, M5 ; E8-M1, M2, M3, M5 | Objectifs (nombre), répartition des réponses, bonne réponse la plus longue, répartition des difficultés, durées contre mots, règles d'écriture automatiques, wikilinks, prérequis, présence des 6 fichiers. Les quiz de ces modules n'ont **pas** été lus question par question : leurs notes sont **provisoires**. |

Limite : je n'ai pas relu les 26 cours en entier. Les durées sont validées par comptage de mots (200 mots par minute, référence du skill), pas par lecture chronométrée. Je ne tranche aucun point de droit : les questions douteuses sont listées au point 4 pour le contrôleur juridique.

## 1. Constats

Gravité : **Bloquant** / **Majeur** / **Mineur** / **Suggestion**. Les numéros de ligne ne sont pas donnés pour les quiz : le repère est « module, Qn ».

| Id | Gravité | Fichier | Constat | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|
| P01 | **Bloquant** | E6-M4 `Quiz.md` Q11 | La question « dans quelle situation le locataire n'a pas de droit de préemption » a deux réponses défendables : A (meublé) et B (loué vide, résidence principale, sans que l'énoncé mentionne un congé pour vendre). Le droit du locataire naît du congé pour vendre, pas de la seule occupation. La proposition D (« n'est pas visé par une interdiction d'habiter ») est hors sujet. Énoncé négatif en plus. | Reformuler en positif : « Quel locataire reçoit une offre de vente à la suite d'un congé pour vendre ? », ou ajouter « sans qu'aucun congé n'ait été délivré » et corriger D. Faire valider par le contrôleur juridique. | Lecture du quiz, explication citant l'art. 15 de la loi de 1989 et service-public F31531 | Corrigé (21/12/2026) |
| P02 | **Bloquant** | E6-M4 `Fiche programme.md` objectif 8, `Quiz.md` | L'objectif 8 (« signaler à la personne qui valide un compromis les anomalies d'un projet ») n'est couvert par aucune des 18 questions. | Ajouter 1 ou 2 questions de mise en situation (projet de compromis avec une incohérence, que fais-tu et à qui le signales-tu). | Matrice objectifs / questions du point 2 | Corrigé (21/12/2026) |
| P03 | **Bloquant** | E7-M1 `Fiche programme.md` objectif 1, `Quiz.md` | L'objectif 1 (préparer le rendez-vous avec les quatre éléments : avis de valeur écrit, projet de mandat, barème, fiche CRM) n'est couvert par aucune des 16 questions. L'objectif 2 (découverte sur cinq zones) n'est testé que par Q1, sur une seule zone. | Ajouter une question sur les quatre éléments et une sur les cinq zones. | Matrice du point 2 | Ouvert |
| P04 | Majeur | Les 26 `Fiche programme.md` (`duree_minutes`) | Toutes les durées annoncées dépassent de plus de 25 % l'estimation par comptage des mots (cours à 200 mots par minute, plus 10 minutes de quiz). Le rapport durée annoncée sur estimation va de 2,07 (E6-M4) à 3,41 (E8-M3), moyenne environ 2,8. Total annoncé : 2 785 minutes (46 h 25) contre environ 1 000 minutes (16 h 40) estimées. La « lecture » annoncée par leçon vaut en moyenne 2 fois le temps de lecture calculé (ex. 6.6.2 : 781 mots annoncés 12 min, soit 65 mots par minute). La fiche E8-M4 décompose 64 min de lecture pour 6 134 mots. La durée annoncée engage l'attestation. | Chronométrer 2 ou 3 lecteurs débutants sur 3 modules types, fixer une vitesse de lecture documentée (la base de 200 mots par minute est celle du skill, un débutant sur du juridique peut être plus lent), puis recaler `duree_minutes` et les minutes de lecture par leçon. Garder la mention « estimation à ajuster » tant que ce n'est pas fait (déjà présente en E5 et E8). | Script de comptage, tableau du point 3 | Corrigé (21/12/2026) |
| P05 | Majeur | `Fiche programme.md` : `deontologie_minutes`, `non_discrimination_minutes` | Ces minutes sont des leçons entières comptées au temps annoncé (déjà gonflé, voir P04), alors que la leçon mêle plusieurs sujets. Exemples : E8-M6 déclare 17 min de déontologie (leçons 8.6.2 de 1 245 mots et 8.6.6 de 720 mots, soit 6 et 4 minutes de lecture) ; E7-M2 déclare 14 min (leçons 7.2.1 et 7.2.5). Le cahier exige des minutes « réellement consacrées au thème ». Ces volumes alimentent la preuve ALUR. | Après recalage de P04, recompter par passages réellement déontologiques (encadrés, sections) et non par leçon entière. | Fiches programme E7-M2 ligne 32, E8-M6 ligne 32 | Corrigé (21/12/2026) |
| P06 | Majeur | E7, les 5 `Quiz.md` | Aucune question de difficulté 3 dans toute l'étape E7 (0 sur 80) et forte proportion de difficulté 1 (M1 : 10 sur 16, M2 : 9, M3 : 9, M5 : 9). Beaucoup de questions de difficulté 1 ont une bonne réponse évidente de bon sens (E7-M1 Q2, Q5, Q9, Q11, Q12, Q15), et des distracteurs absurdes ou piégés par un mot absolu (« toujours », « jamais », « uniquement », ex. E7-M3 Q3, Q12, Q15). Avec un seuil de 80 %, l'évaluation mesure peu. Même défaut ailleurs : E5-M5 (0 question de difficulté 3), E6-M2 (0), E8-M6 (0). Le skill exige un mélange 1, 2, 3. | Ajouter au moins 3 questions de difficulté 3 par module E7 (arbitrage entre deux règles, cas à deux contraintes, calcul) et remplacer les distracteurs absurdes par de vraies erreurs de débutant. | Comptage des difficultés | Corrigé (21/12/2026) |
| P07 | Majeur | E6-M1 et E6-M4 `Quiz.md` | Huit questions quasi identiques dans deux banques de la même étape : M1 Q7 / M4 Q1 (promesse unilatérale), Q8 / Q3 (art. 1589-2), Q9 / Q14 (promesse de plus de 18 mois), Q11 / Q6 (condition empêchée), Q12 / Q2 (arrhes), Q14 / Q15 (clause pénale), Q15 / Q17 (rétractation de 10 jours), Q16 / Q12 (aucun fonds). Un apprenant revoit la même question d'un module à l'autre, et les cours (6.1.6 de 1 571 mots, 6.4.7 de 2 065 mots sur le même délai) se recoupent. | Garder le fond dans l'un des deux modules (M4 pour les mécanismes, M1 pour le cadre de la négociation) et remplacer l'autre par des questions du périmètre propre. | Comparaison des quiz | Corrigé (21/12/2026) |
| P08 | Majeur | E5-M7 `Quiz.md` Q3 et Q4 | Deux questions voisines donnent deux sanctions pour l'absence de formulaire : Q3 conclut à la nullité du mandat, Q4 à la prolongation du délai de 12 mois. Un apprenant qui a retenu l'un hésite sur l'autre. L'énoncé de Q3 (« sanction principale ») ne précise pas qu'il s'agit du formulaire détachable et non de l'information. | Distinguer les deux énoncés (« formulaire détachable non remis » contre « information sur le droit de rétractation non fournie ») et rappeler le rapport entre les deux dans l'explication. Faire confirmer par le contrôleur juridique. | Lecture des deux questions | Corrigé (21/12/2026) |
| P09 | Majeur | E6-M1 `Quiz.md` Q1 | La question repose sur l'art. 22 du Code de déontologie (le notaire rédige systématiquement le compromis). Or le cours E6-M1 (lignes 78 à 83) signale lui-même un écart avec l'étape E6 « prérédaction des compromis » et le marque `[À VALIDER PAR QUENTIN]`. Le quiz fige comme certain un point pas encore tranché. | Retirer Q1 de la banque tant que Quentin n'a pas tranché, ou la reformuler sur ce qui est établi (« que contient l'article 22 actuel »). Ne pas trancher à sa place. | Cours E6-M1 lignes 69 à 83, 157, 513 | Dépend de Quentin (21/12/2026) |
| P10 | Majeur | E8-M6 `Quiz.md` Q7 et Q8 | Ces questions donnent comme fausses deux affirmations qui figurent dans le Guide de Quentin (« zéro tracas », « le mandat de vente revient à votre conseiller »). Le quiz tranche donc contre un document de Quentin. Le motif juridique (information trompeuse) est du ressort du contrôleur juridique ; le choix de ne plus dire ces phrases est un choix de Quentin. | Soumettre à Quentin avec marqueur `[À VALIDER PAR QUENTIN : abandon des formules « zéro tracas » et « retour automatique du mandat »]` dans le cours, ou garder les questions seulement après son accord. | Explications de Q7 et Q8 | Dépend de Quentin |
| P11 | Majeur | E8-M6 `Quiz.md` Q18 (et Q9, explication) | Les questions testent l'usage d'un « skill » et d'un « outil de l'agence » (questions préalables avant la présentation). Cet outil est un outil interne de GÉRARD que les agents n'ont peut-être pas. Le cahier interdit toute description inventée d'un logiciel. Distracteurs absurdes (« l'outil devinera »). | Supprimer Q18 ou la remplacer par une question de méthode (quelles informations réunir avant de présenter) indépendante de l'outil. Demander à Quentin si les agents ont accès à cet outil. | Quiz E8-M6 Q9, Q18 | Dépend de Quentin |
| P12 | Majeur | E6-M3 `Quiz.md` | La bonne réponse est la plus longue dans 9 questions sur 16 (56 %, attendu environ 25 %). | Rééquilibrer les longueurs, ou raccourcir la bonne réponse, ou allonger deux distracteurs par question. | Script de comptage | Corrigé (21/12/2026) |
| P13 | Mineur | Autres quiz, bonne réponse la plus longue | Plus de 40 % : E5-M1 (8 sur 20), E5-M6 (7 sur 16), E6-M1 (7 sur 16), E6-M4 (7 sur 18), E6-M5 (7 sur 18), E6-M6 (8 sur 18), E8-M2 (7 sur 18), E8-M3 (9 sur 20, 45 %), E8-M6 (8 sur 18). Dans les quiz lus, le biais prend aussi la forme d'une bonne réponse qui cite son article dans la proposition (E7-M1 Q2, Q11, Q12, Q15 ; E8-M4 Q19) ou qui contient la seule nuance quand les autres sont absolues (E7-M3 Q3, E8-M6 Q12, E5-M7 Q10). | Idem P12. | Comptage et lecture | Corrigé (21/12/2026) |
| P14 | Mineur | E5-M7 `Quiz.md` | Le cours 5.7.5 (signature électronique) fait 1 998 mots, 32 % du cours, pour une seule question (Q15). Les questions Q12, Q13, Q14 sur le registre sont courtes et par cœur (Q12 distracteurs absurdes : SIRET du notaire, téléphone de l'acquéreur). | Ajouter 2 questions sur la signature électronique ; remplacer les distracteurs de Q12. | Comptage | Corrigé (21/12/2026) |
| P15 | Mineur | E6-M1 6.1.1 (1 891 mots), 6.1.6 (1 571), E6-M4 6.4.4 (1 665), 6.4.7 (2 065), E5-M7 5.7.3 (1 566), 5.7.5 (1 998) | Leçons très au-dessus de la moyenne (environ 800 mots), annoncées entre 9 et 12 minutes. Le cahier demande des leçons tenables en 5 à 12 minutes et aucune leçon écrasante. | Scinder ces leçons ou alléger (le plafond de 7 leçons par module laisse de la place en E5-M7 : 5 leçons). | Script de comptage | Corrigé (21/12/2026) |
| P16 | Mineur | E5-M6 `Fiche programme.md` | 9 objectifs, le cahier en admet 5 à 8. | Fusionner deux objectifs. | Comptage des objectifs | Corrigé (21/12/2026) |
| P17 | Mineur | E7 M1 à M5, E8 M1 à M6 (fiches programme, corps des cours) | Wikilinks vers des **dossiers** (« E4 Estimation », « E5 Juridique niveau 2 (mandat de vente) », « E2 Juridique niveau 1 », « E7 Deviens la REF partie 2 », « M1 Cadre légal et déontologie », « M2 Produit de gestion locative QGI », etc.) : 11 modules concernés, aucune note de ce nom n'existe, le lien ne s'ouvre pas dans Obsidian. E5 et E6 n'ont pas ce défaut. | Pointer vers la `Fiche programme` du module ou la note de l'étape, ou supprimer le lien. | Script de comptage | Ouvert |
| P18 | Mineur | E5 à E8 (24 renvois `[[Cours]]`, 17 `[[Fiche de rappel]]`, etc.) | Ces liens désignent des notes qui portent le même nom dans 26 modules : Obsidian ouvre n'importe laquelle. | Utiliser le chemin ou un alias (`[[M3 Le mandant qui peut vendre/Cours|Cours]]`). | Comptage | Corrigé ; Écarté (21/12/2026) |
| P19 | Mineur | E5-M9 `Cours.md` ligne 25 et 180 | Exemple avec résidence et adresse précises à Dunkerque (« Résidence Les Jardins du Port », « 14 rue des Mouettes »). Rien n'indique que l'adresse soit réelle, mais elle est plausible. Le cahier demande des noms de bien fictifs ou génériques. Aucun avantage propre à Dunkerque n'est cité dans E5 à E8 (vérifié par recherche du mot : les occurrences sont des villes d'exemple ou des notes de sources). | Remplacer par une résidence et une rue inventées sans doute possible. | Recherche du mot Dunkerque | Corrigé (21/12/2026) |
| P20 | Mineur | E8-M6 `Quiz.md` Q10, E7-M3 Q16 | Nom complet d'une personne réelle et de son statut (« Lydie Sabiaux enregistrée à l'ORIAS ») ou nom de Quentin dans un quiz destiné aux agents. Cela relève du fonctionnement de l'agence plus que d'une donnée privée. | Confirmer avec Quentin que ces noms peuvent figurer dans le contenu. | Lecture | Dépend de Quentin |
| P21 | Mineur | E8-M6 Q4 et Q5, E8-M4 Q5 | Q4 (100 moins 6,60 %) et Q5 (100 moins 9,60 %) se répondent mutuellement : l'explication ou une proposition de l'une est la bonne réponse de l'autre. Tirées ensemble, elles se révèlent. | Varier les montants (loyer de 650 € par exemple) ou ne garder qu'une des deux. | Lecture | Ouvert |
| P22 | Mineur | Énoncés négatifs | E6-M4 Q11, Q13 (« quel pourcentage maximal ne peut-il pas dépasser » avec la bonne réponse « aucun plafond », seule proposition non chiffrée donc repérable), E8-M4 Q18 (« dans laquelle ne protège-t-elle pas »), E7-M3 Q3. | Reformuler en positif. | Lecture | Corrigé (21/12/2026) |
| P23 | Mineur | E7-M3 Q14, E8-M4 Q8, Q12, E5-M7 Q14 | Questions de pur rappel chiffré (pourcentage de la grille « Qui fait quoi », 3 ans de prescription, 6 semaines, 10 ans de conservation) ; E7-M3 Q14 dépend en plus d'une règle interne de répartition susceptible de changer. | Remplacer par une mise en situation ; pour Q14, la retirer ou la marquer à valider. | Lecture | Corrigé (21/12/2026) |
| P24 | Mineur | E8-M4 Q14 et Q15 | Calculs de délai sans année ni jour de la semaine : la prorogation éventuelle (week-end, férié) n'est pas traitée, contrairement à E5-M7 Q5 et Q6 qui le font bien. | Donner l'année et préciser « sans tenir compte d'une prorogation » ou intégrer la prorogation. | Lecture | Ouvert |
| P25 | Suggestion | E5-M3 Q2, Q3, Q5 et Q1, Q4 | Trois questions sur le régime légal sans contrat et deux sur l'art. 215 : redondance. Distracteurs faibles en Q7 (A, B, D), Q14 (B), Q15 (C, D). | Fusionner Q2 et Q5, ajouter une question sur le régime des biens propres et une sur les statuts de SCI. | Lecture | Corrigé (21/12/2026) |

## 2. Matrices objectifs, leçons, questions (modules en analyse complète)

Les leçons sont rattachées d'après les titres du plan des leçons.

**E5-M3 (6 objectifs, 17 questions)** : obj. 1 (lister les signataires) → 5.3.2 à 5.3.4 → Q6, Q7, Q15, Q17. Obj. 2 (art. 215) → 5.3.2 → Q1, Q4. Obj. 3 (régimes) → 5.3.2 → Q2, Q3, Q5. Obj. 4 (mesures de protection) → 5.3.5 → Q8, Q9, Q10. Obj. 5 (pièces) → 5.3.4, 5.3.6 → Q13, Q14. Obj. 6 (refuser de diffuser) → 5.3.1 → Q11, Q12, Q16. Tous couverts, aucune question hors objectif.

**E5-M7 (8 objectifs, 19 questions)** : obj. 1 → 5.7.1 → Q1, Q2, Q18, Q19. Obj. 2 (informations précontractuelles) → 5.7.2 → Q16 seulement, la liste n'est pas testée (partiel). Obj. 3 → 5.7.3 → Q5, Q6, Q7. Obj. 4 → 5.7.3 → Q8, Q9. Obj. 5 → 5.7.2, 5.7.3 → Q3, Q4, Q10. Obj. 6 → 5.7.4 → Q11, Q12, Q13, Q14. Obj. 7 → 5.7.5 → Q15 seulement. Obj. 8 → 5.7.3 → Q16, Q17.

**E6-M1 (6 objectifs, 16 questions)** : obj. 1 → 6.1.1 → Q1, Q2, Q3. Obj. 2 → 6.1.2 → Q4, Q5, Q6. Obj. 3 → 6.1.3 → Q7, Q8, Q9. Obj. 4 → 6.1.4 → Q10, Q11, Q12. Obj. 5 → 6.1.5 → Q13, Q14. Obj. 6 → 6.1.6 → Q15, Q16. Couverture complète et régulière.

**E6-M4 (8 objectifs, 18 questions)** : obj. 1 → 6.4.1 → Q1, Q2, Q3. Obj. 2 → 6.4.2 → Q4, Q5, Q6. Obj. 3 → 6.4.3 → Q7, Q8, Q9. Obj. 4 → 6.4.4 → Q10, Q11. Obj. 5 → 6.4.5 → Q12. Obj. 6 → 6.4.5, 6.4.6 → Q13, Q14, Q15. Obj. 7 → 6.4.7 → Q17, Q18. **Obj. 8 → aucune question (P02).** Q16 (commission) est hors objectif.

**E7-M1 (7 objectifs, 16 questions)** : **obj. 1 → aucune question (P03).** Obj. 2 → 7.1.2 → Q1 (partiel). Obj. 3 → 7.1.3 → Q2. Obj. 4 → 7.1.3 → Q3, Q14. Obj. 5 (six objections) → 7.1.4 → Q4, Q6, Q7 indirectement. Obj. 6 → 7.1.5 → Q5, Q7, Q8. Obj. 7 → Q9. **Six questions hors objectifs** : Q10 (rétractation), Q11 (CRM), Q12 (IA), Q13 (doublon vendeur), Q15 (prospection), Q16 (compte rendu).

**E7-M3 (8 objectifs, 16 questions)** : obj. 1 → 7.3.1 → Q1. Obj. 2 → 7.3.2 → Q1, Q2, Q3. Obj. 3 → 7.3.2 → Q2. Obj. 4 → 7.3.3 → Q4, Q5, Q7. Obj. 5 → 7.3.3 → Q6. Obj. 6 → 7.3.4 → Q8, Q9, Q10, Q16. Obj. 7 → 7.3.5 → Q11, Q12. Obj. 8 → Q13, Q14. Q15 (courtier) hors objectif. Tous couverts.

**E8-M4 (8 objectifs, 21 questions)** : obj. 1 → 8.4.1 → Q1, Q2. Obj. 2 → 8.4.2 → Q3, Q4, Q5. Obj. 3 → 8.4.3 → Q6, Q7, Q8. Obj. 4 → 8.4.4 → Q9, Q10, Q11. Obj. 5 → 8.4.5 → Q12 à Q16. Obj. 6 → 8.4.6 → Q17, Q18, Q19. Obj. 7 (encaisser, menacer, promettre, signer pour l'agence) → 8.4.7 → Q21 (encaisser) et Q3 (promettre) ; « menacer » et « signer pour l'agence » non testés (partiel). Obj. 8 → Q20.

**E8-M6 (8 objectifs, 18 questions)** : obj. 1 → 8.6.1 → Q1. Obj. 2 → 8.6.2 → Q7, Q8, Q9. Obj. 3 → 8.6.3 → Q2, Q3, Q15. Obj. 4 → 8.6.3 → Q4, Q5. Obj. 5 (quatre objections) → 8.6.4 → Q6 seulement (partiel : « c'est trop cher », « j'ai déjà une agence », « et si le locataire ne paie pas » non testées). Obj. 6 → 8.6.5 → Q12, Q13. Obj. 7 → 8.6.6 → Q10, Q11, Q17. Obj. 8 → 8.6.7 → Q16, Q18.

## 3. Répartition des bonnes réponses, difficultés, durées (26 modules, comptage)

Les questions « plusieurs réponses » sont comptées dans la répartition par lettre. La colonne « plus longue » est la part des questions à réponse unique dont la bonne réponse est la plus longue. L'écart toléré par le cahier est de 20 à 30 % par lettre (soit 3 à 6 sur 16 à 20, ce que tous les modules respectent).

| Module | Questions | A / B / C / D | Plus longue | Difficulté 1 / 2 / 3 | Durée annoncée | Estimation (200 mots/min + 10 min) | Rapport |
|---|---|---|---|---|---|---|---|
| E5-M1 | 20 | 5 / 5 / 5 / 5 | 8 sur 20 | 4 / 14 / 2 | 90 | 29 | 3,10 |
| E5-M2 | 20 | 5 / 5 / 5 / 5 | 2 sur 20 | 4 / 13 / 3 | 105 | 32 | 3,28 |
| E5-M3 | 17 | 5 / 5 / 4 / 5 | 4 sur 16 | 5 / 10 / 2 | 80 | 38 | 2,11 |
| E5-M4 | 18 | 6 / 6 / 5 / 5 | 3 sur 16 | 5 / 10 / 3 | 85 | 33 | 2,58 |
| E5-M5 | 17 | 5 / 5 / 5 / 4 | 2 sur 16 | 8 / 9 / 0 | 90 | 36 | 2,50 |
| E5-M6 | 16 | 4 / 4 / 4 / 4 | 7 sur 16 | 7 / 8 / 1 | 105 | 36 | 2,92 |
| E5-M7 | 19 | 5 / 4 / 5 / 5 | 4 sur 19 | 6 / 11 / 2 | 90 | 43 | 2,09 |
| E5-M8 | 18 | 4 / 5 / 5 / 4 | 6 sur 18 | 5 / 12 / 1 | 90 | 38 | 2,37 |
| E5-M9 | 20 | 5 / 5 / 5 / 5 | 1 sur 20 | 2 / 13 / 5 | 90 | 31 | 2,90 |
| E6-M1 | 16 | 4 / 4 / 4 / 4 | 7 sur 16 | 5 / 9 / 2 | 120 | 52 | 2,31 |
| E6-M2 | 16 | 4 / 4 / 4 / 4 | 4 sur 16 | 2 / 14 / 0 | 120 | 39 | 3,08 |
| E6-M3 | 16 | 4 / 4 / 4 / 4 | **9 sur 16** | 4 / 11 / 1 | 120 | 41 | 2,93 |
| E6-M4 | 18 | 5 / 5 / 4 / 4 | 7 sur 18 | 7 / 9 / 2 | 120 | 58 | 2,07 |
| E6-M5 | 18 | 5 / 5 / 4 / 4 | 7 sur 18 | 9 / 7 / 2 | 120 | 45 | 2,67 |
| E6-M6 | 18 | 5 / 4 / 4 / 5 | 8 sur 18 | 6 / 10 / 2 | 120 | 40 | 3,00 |
| E7-M1 | 16 | 4 / 4 / 4 / 4 | 6 sur 16 | 10 / 6 / **0** | 90 | 32 | 2,81 |
| E7-M2 | 16 | 4 / 4 / 4 / 4 | 1 sur 16 | 9 / 7 / **0** | 100 | 32 | 3,13 |
| E7-M3 | 16 | 4 / 4 / 4 / 4 | 1 sur 16 | 9 / 7 / **0** | 95 | 31 | 3,06 |
| E7-M4 | 16 | 4 / 4 / 4 / 4 | 6 sur 16 | 6 / 10 / **0** | 95 | 31 | 3,06 |
| E7-M5 | 16 | 3 / 4 / 5 / 4 | 5 sur 16 | 9 / 7 / **0** | 90 | 30 | 3,00 |
| E8-M1 | 18 | 5 / 4 / 5 / 4 | 2 sur 18 | 8 / 9 / 1 | 120 | 39 | 3,08 |
| E8-M2 | 18 | 5 / 4 / 4 / 5 | 7 sur 18 | 8 / 9 / 1 | 120 | 40 | 3,00 |
| E8-M3 | 20 | 5 / 5 / 5 / 5 | 9 sur 20 | 6 / 13 / 1 | 150 | 44 | 3,41 |
| E8-M4 | 21 | 5 / 5 / 6 / 5 | 3 sur 21 | 6 / 12 / 3 | 120 | 43 | 2,79 |
| E8-M5 | 16 | 4 / 4 / 4 / 4 | 3 sur 16 | 2 / 12 / 2 | 110 | 40 | 2,75 |
| E8-M6 | 18 | 5 / 4 / 5 / 4 | 8 sur 18 | 9 / 9 / **0** | 150 | 45 | 3,33 |

Les répartitions par lettre sont bonnes partout (le défaut du module Mandat de vente d'origine est corrigé). Elles sont même parfaitement uniformes dans la plupart des modules E6, E7, E8, ce qui suggère une construction mécanique : vérifier que la bonne réponse n'est pas ensuite rendue prévisible par un autre motif (voir P12, P13). Tous les modules ont au moins 14 questions (16 à 21), 5 à 7 leçons de 5 à 12 minutes annoncées, plus de 3 000 mots de cours, les six fichiers, une checklist en cases à cocher et une fiche de rappel d'environ 300 à 700 mots (E8-M3 : 696 mots, longue pour « une page »). Aucun tiret long, aucune construction d'emphase interdite relevés par script.

## 4. Questions juridiquement douteuses à faire revoir (je ne tranche pas)

| Module et question | Point à faire confirmer par le contrôleur juridique |
|---|---|
| E5-M3 Q9 | Curatelle : la vente d'un logement exige-t-elle la seule assistance du curateur (art. 467) ou aussi l'autorisation du juge (art. 426) ? L'explication ne traite pas le cas du logement. |
| E5-M7 Q10 | Portée exacte de l'arrêt du 24/01/2024 (n° 22-16.115). La bonne réponse est formulée avec une prudence (« très difficile à opposer ») que les distracteurs n'ont pas. |
| E5-M7 Q13 | L'explication reconnaît que certains juges du fond sont plus souples et cite un arrêt inédit (15/05/2015) : la nullité retenue est enseignée comme règle stricte. |
| E5-M7 Q17 | « Aucune somme n'est réclamée au vendeur qui se rétracte » est présentée comme règle interne QGI : retrouver la source dans le vault. |
| E5-M7 Q19 | Nullité du contrat conclu après démarchage téléphonique illicite (art. L223-1, loi du 30 juin 2025) : texte récent, à reconfirmer. |
| E6-M1 Q3 | Cass. 1re civ., 31/01/2008, n° 05-15.774 : numéro à vérifier. |
| E6-M4 Q11 | Voir P01. |
| E6-M4 Q16 | Cass. 1re civ., 27/11/2013, n° 12-13.897 : numéro à vérifier. Le texte parle de « la commission de l'agent » alors que les honoraires reviennent à l'agence. |
| E8-M4 Q11 | Le plafond de loyer Visale de 1 940 € en Île-de-France : chiffre non retrouvé par moi, à confirmer. |
| E8-M4 Q13 | La mise en demeure est présentée comme une étape de la procédure alors qu'elle n'est pas une condition légale du commandement. La question dit « décrite dans le cours », ce qui l'ancre au cours, mais cela peut passer pour une règle légale. |
| E8-M6 Q3 | Plafond de 8,07 € par m² hors zone tendue en 2026 : à reconfirmer sur la source officielle. |
| E8-M6 Q12 | « Bloctel n'existe plus » depuis le 11/08/2026 : à reconfirmer. |

## 5. Écarts entre documents de Quentin et renvois

**Écart GLI (franchise, plafonds, colocation).** Bien traité sans trancher : E8-M2 et E8-M4 présentent les deux versions (Guide et barème « sans franchise ni carence » contre bulletin d'adhésion « franchise égale au dépôt de garantie, 1 mois minimum » ; 80 000 € / 10 000 € annoncés par l'assureur contre 61 000 € / 7 700 € du document d'information), posent un marqueur `[À VALIDER PAR QUENTIN]`, interdisent de les dire aux clients et renvoient à la notice. E8-M4 Q3 enseigne ce réflexe (renvoyer à Lydie ou Quentin), et Q20 utilise des chiffres déclarés fictifs. Seule réserve : le cours précise que la réponse de l'assureur du 18/12/2026 « prime selon la note de l'agence », ce qui est un choix à confirmer par Quentin, et la colocation (Q4) est présentée comme règle sans marqueur d'attente.
**Zone tendue de Dunkerque.** Bien traité : sources contradictoires signalées, marqueur posé, E8-M6 Q3 contourne le point (« d'après l'énoncé, hors zone tendue »). Cependant des phrases du cours E8-M2 et E8-M3 écrivent que « le barème classe Dunkerque et les Flandres hors zone tendue » : cela vient du barème de Quentin et est marqué à valider.
**Écart article 22 et prérédaction (E6).** Signalé par le cours avec marqueur, mais le quiz le fige (P09).
**Renvois et prérequis.** Chaîne de prérequis cohérente de E4 à E8 (E5-M1 : E4, E6-M1 : E5, E7-M1 : E6, E8-M1 : E7, puis chaque module sur le précédent). Wikilinks de E5 et E6 valides ; ceux de E7 et E8 pointent des dossiers (P17) ; `[[Cours]]` ambigu (P18). Pas de trou entre modules relevé au niveau des titres ; le recoupement E6-M1 / E6-M4 est le seul doublon excessif (P07).

## 6. Notes pédagogiques et meilleures et pires questions

Échelle /5. Modules en analyse complète marqués (A) ; les autres sont en contrôle léger, notes provisoires (L).

| Module | Note | Justification |
|---|---|---|
| E5-M1 (L) | 3,8 | Structure solide ; bonne réponse la plus longue dans 40 % des cas ; durée annoncée 3 fois l'estimation |
| E5-M2 (L) | 4,2 | Bon équilibre, peu de biais de longueur (2 sur 20), 3 questions de difficulté 3 |
| E5-M3 (A) | 4,3 | Mises en situation concrètes, objectifs tous couverts, réponses équilibrées ; redondances (Q2, Q3, Q5) et distracteurs faibles |
| E5-M4 (L) | 4,1 | Répartition correcte, peu de biais |
| E5-M5 (L) | 3,9 | Aucune question de difficulté 3 |
| E5-M6 (L) | 3,8 | 9 objectifs, 7 sur 16 plus longues |
| E5-M7 (A) | 3,9 | Calculs de délai excellents (Q5, Q6) ; Q3 et Q4 ambiguës, signature électronique sous-testée, objectifs 2 et 7 partiels |
| E5-M8 (L) | 4,0 | Pas d'alerte automatique |
| E5-M9 (L) | 4,2 | Bonne banque de synthèse (5 questions de difficulté 3) ; adresse d'exemple à fictiviser |
| E6-M1 (A) | 3,5 | Objectifs couverts proprement ; huit doublons avec M4, Q1 dépendante d'un point en attente, énoncés par cœur (Q10) |
| E6-M2 (L) | 4,0 | Aucune question de difficulté 3 |
| E6-M3 (L) | 3,4 | 9 bonnes réponses sur 16 sont les plus longues |
| E6-M4 (A) | 3,4 | Q18 et Q8 très bonnes ; Q11 ambiguë, objectif 8 sans question, Q13 de forme piégeuse, doublons avec M1 |
| E6-M5 (L) | 3,8 | 9 questions de difficulté 1, 7 sur 18 plus longues |
| E6-M6 (L) | 3,8 | 8 sur 18 plus longues ; lessons annoncées 12 min pour 780 à 880 mots |
| E7-M1 (A) | 3,2 | Objectif 1 sans question, six questions hors objectifs, aucune question de difficulté 3, bon sens suffisant pour réussir |
| E7-M2 (L) | 3,7 | Aucune difficulté 3, 9 questions de difficulté 1 |
| E7-M3 (A) | 3,7 | Objectifs tous couverts, bonnes questions de discrimination (Q2, Q3) ; trop facile, doublon Q4 et Q7, rappel chiffré Q14 |
| E7-M4 (L) | 3,7 | Aucune difficulté 3, 6 sur 16 plus longues |
| E7-M5 (L) | 3,7 | Aucune difficulté 3 |
| E8-M1 (L) | 4,0 | Équilibré, 2 sur 18 plus longues |
| E8-M2 (L) | 3,9 | 7 sur 18 plus longues |
| E8-M3 (L) | 3,8 | 9 sur 20 plus longues, durée annoncée 3,4 fois l'estimation |
| E8-M4 (A) | 4,2 | Meilleure banque : calculs justes (Q14, Q15, Q20), écart GLI exemplaire (Q3), 3 questions de difficulté 3 ; Q13 et Q18 à reprendre, objectif 7 partiel |
| E8-M5 (L) | 4,0 | Bonne répartition, peu de biais |
| E8-M6 (A) | 3,7 | Calculs justes (Q2, Q3, Q15) ; Q4 et Q5 se révèlent, Q18 sur un outil interne, objectif 5 partiel, aucune difficulté 3 |

**Meilleures et pires questions (modules analysés)**

| Module | Meilleures | Pires |
|---|---|---|
| E5-M3 | Q10 (confusion réelle sauvegarde de justice et curatelle), Q4 (cas séparation de biens), Q6 (accord oral d'un indivisaire) | Q2 et Q5 (redondantes, par cœur), Q11 (la proposition C est évidente), Q7 (distracteurs faibles) |
| E5-M7 | Q5 (délai avec jour férié), Q9 (case cochée par défaut), Q17 (rétractation par mail sans formulaire) | Q3 et Q4 (sanctions qui se chevauchent), Q12 (distracteurs absurdes), Q10 (réponse édulcorée) |
| E6-M1 | Q6 (chèque joint à l'offre), Q11 (condition empêchée), Q16 (dépôt remis à l'agent) | Q10 (définition), Q1 (point en attente), Q2 (une proposition absurde) |
| E6-M4 | Q18 (calcul de délai en main propre), Q8 (« sans prêt »), Q5 (condition potestative) | Q11 (ambiguë), Q13 (formulation piégée), Q10 (une proposition absurde) |
| E7-M1 | Q1 (question utile de découverte), Q13 (collègue qui a déjà vu le vendeur), Q14 (action inscrite et non réalisée) | Q2 (réponse repérable par la citation d'article), Q11 (rappel d'article), Q12 (article cité dans la réponse) |
| E7-M3 | Q2 (consigne de tri d'un collègue), Q3 (critères variables), Q16 (dossier douteux) | Q14 (pourcentage par cœur), Q4 et Q7 (doublon), Q10 (rote, distracteurs faibles) |
| E8-M4 | Q20 (calcul avec franchise et plafond), Q3 (documents contradictoires), Q17 (trêve hivernale en situation) | Q8 (prescription, rappel), Q13 (distracteurs absurdes, mise en demeure), Q18 (énoncé négatif) |
| E8-M6 | Q3 (plafond de la part du locataire), Q15 (parité), Q6 (objection « je gère seul ») | Q4 et Q5 (se révèlent), Q18 (outil interne), Q1 (permutations d'étapes) |

## 7. Ce qui a été vérifié sans rien trouver

- Aucun tiret long ni demi-cadratin dans les 156 fichiers des 26 modules.
- Aucune formule « Ce n'est pas X, c'est Y » ou « Je ne fais pas X, je fais Y » repérée par motif automatique (la recherche couvre les formes littérales seulement).
- Aucun avantage propre à Dunkerque cité (recherche du mot dans E5 à E8 : villes d'exemple et notes de sources seulement).
- Les 6 fichiers sont présents dans les 26 modules ; chaque cours dépasse 3 000 mots avec 5 à 7 leçons ; chaque fiche a 6 à 9 objectifs (9 en E5-M6, voir P16) ; chaque banque compte au moins 16 questions.
- Calculs vérifiés à la main : E5-M7 Q5 et Q6 (délai de 14 jours avec férié et week-end), E6-M4 Q18 (10 jours), E8-M4 Q14, Q15, Q20, E8-M6 Q2, Q3, Q4, Q5.
- Non vérifié : lecture complète des cours, lecture question par question des 18 quiz en contrôle léger, absence de donnée réelle au-delà du contrôle automatique, exactitude des références juridiques (hors périmètre).


## Journal du correcteur (parties E7 et E8, 21/12/2026)

Statuts : voir chaque ligne (Corrigé, Écarté, Dépend de Quentin). Lint : E7 0 erreur (22 avertissements « leçon sous 5 min », volontaires après recalage des durées), E8 0 erreur 0 avertissement, E9 0 erreur 0 avertissement.

### E7

## Journal du correcteur, E7 (21/12/2026)

Dossier : `Parcours/E7 Deviens la REF partie 2/` (M1 à M5). Preuve générale : lint `E7` = 0 erreur, 22 avertissements (tous « leçon sous 5 minutes », volontaires : durées recalées à 200 mots par minute, jamais gonflées). Version des 5 modules : 1.1. Section « Corrections du 21/12/2026 » ajoutée dans chaque `Sources et points à vérifier.md`. Légifrance en 403 et budget de recherche épuisé en cours de passe : le droit non relu sur texte consolidé est en `[À VÉRIFIER]`, aucune question de quiz ne s'appuie dessus.

### Juridique (rapport E3 E4 E7, partie E7)
| Id | Statut | Fichiers | Preuve / source |
|---|---|---|---|
| JE7-02 (Bloquant) | Corrigé | M2 Cours (leçon 7.2.3), M2 Fiche de rappel | ANIL (https://www.anil.org/aj-achat-location-affichage-honoraires-professionnels/, B, 21/12/2026) : arrêté du 10/01/2017, art. 3, l'annonce indique le prix, hors part vendeur, et la personne redevable des honoraires ; recherche DGCCRF : mention type « honoraires charge vendeur ». « Prix seul » remplacé. Conflit avec la Charte éditoriale laissé en `[À VALIDER PAR QUENTIN]`. Art. 3 et arrêté modificatif du 26/01/2022 non relus sur texte consolidé. |
| JE7-01 | Corrigé (nuancé) | M4 Cours 7.4.1, 7.4.5, exercice, à retenir ; M4 Fiche de rappel ; M4 Quiz Q8 | Formulation « en principe » ; offre acceptée pouvant valoir avant-contrat ; Cass. 3e civ. 19/12/2024 n° 23-12.652 (source secondaire). Modèle d'offre à faire relire par un avocat en `[À VALIDER PAR QUENTIN]`. |
| JE7-03 | Corrigé | M3 Cours 7.3.5 et à retenir, M3 Rappel, Checklist, Quiz Q12 et Q17 ; M5 Cours 7.5.4, Rappel, Quiz Q12 et Q19 | Recherche du 21/12/2026 (CNIL, DGCCRF fiche du 27/07/2026, service-public A19003) : consentement préalable depuis le 11/08/2026 (loi 2025-594, décret 2026-662) ; exception « contrat en cours » limitée aux appels en rapport avec son objet ; aucune exception pour anciens clients. Cas de l'acquéreur qui a visité : `[À VÉRIFIER]`. |
| JE7-04 | Corrigé, dépend de Quentin | M4 Cours 7.4.1 | Aucun fonds reçu par l'agence ni le conseiller, honoraires après l'acte ; rédaction de l'article 28 et garantie financière en `[À VALIDER PAR QUENTIN]` ; L. 271-2 CCH et art. 73 du décret en `[À VÉRIFIER]`. |
| JE7-05 | Corrigé, dépend de Quentin et avocat | M1 Cours 7.1.4, Rappel, Checklist, Quiz Q4 | Procédure prudente (copie du mandat, dénonciation par le vendeur, prise d'effet après préavis) en `[À VALIDER PAR QUENTIN]` ; art. 78 du décret et art. 1240 CC en `[À VÉRIFIER]`. |
| JE7-06 | Corrigé | M3 Cours 7.3.4, Quiz Q16 | Plus de « décision d'opportunité » ; déclaration obligatoire si conditions réunies ; L. 561-2 et L. 561-15 CMF en `[À VÉRIFIER]`. |
| JE7-07 | Corrigé | M1 Cours 7.1.5, Rappel, Checklist ; M3 Cours 7.3.2, Rappel ; M4 Cours 7.4.4, Quiz Q7 | Trace uniformisée : note factuelle (date, refus, fin du mandat), sans recopier le critère, Quentin ou Lydie prévenus. `[À VALIDER PAR QUENTIN]` (consigne proposée). |
| JE7-08 | Corrigé | M1 Cours 7.1.3, Quiz Q3, Q16 ; M3 Cours 7.3.5 | Attribution à l'article 6 retirée, `[À VÉRIFIER]` ; Q16 limitée à l'exclusivité. |
| JE7-09 | Corrigé | M1 Cours 7.1.5, Checklist, Quiz Q10 | Demande expresse écrite, seulement hors établissement ; L. 221-18 et L. 221-25 en `[À VÉRIFIER]`. |
| JE7-10 | Corrigé | M3 Cours 7.3.3 | Clause contractuelle, valable si inscrite au mandat ; durée en `[À VÉRIFIER]`. |
| JE7-11 | Corrigé | M3 Cours 7.3.2 | Liste de l'art. 225-1 complétée ; composition de la famille retirée des critères légitimes. |
| JE7-12 | Corrigé | M4 Cours, M4 Sources | Décision datée du 15/06/2022 (1re civ.), pourvoi non retrouvé ; art. 8, 5° cité en source secondaire ; articles 1114, 1116, 1121 CC : marqueur conservé (non relus). |
| JE7-13 | Corrigé | M5 Cours 7.5.3 | Montants 75 000 € et 375 000 € retirés ; `[À VÉRIFIER]` sur L. 131-4. |
| JE7-14 | Corrigé, dépend de Quentin et avocat | M3 Cours 7.3.1, M5 Cours 7.5.4, M5 Rappel, M3 Quiz Q15 et Q19, M5 Quiz Q10 | Rétrocommissions interdites par défaut, autorisation écrite de Quentin ; art. 73 du décret en `[À VÉRIFIER]`. |
| JE7-15 | Corrigé | M2 Cours 7.2.2 et 7.2.4 | Renvoi vidéo vers texte avec prix et charge ; réglementation locale de publicité en `[À VÉRIFIER]`. |
| JE7-16 | Corrigé | M4 Cours 7.4.4 | Encadré « toi, acquéreur du bien » ; art. 1596 CC et art. 9 en `[À VÉRIFIER]`. |

### Pédagogie (rapport E5 à E8, parties E7)
| Id | Statut | Détail |
|---|---|---|
| P03 | Corrigé | M1 : Q17 (objectif 1), Q18 (objectif 2) ; objectif 8 ajouté (traçabilité, CRM, IA, doublon, consentement, démarrage) pour les questions hors objectifs ; Q16 rattachée à l'objectif 4. |
| P04 | Corrigé | `duree_minutes` : M1 31, M2 31, M3 29, M4 30, M5 29 (lecture = mots de chaque leçon / 200, plus 10 min de quiz) au lieu de 90 à 100. Minutes par leçon recalées (3 à 5). À confirmer par un test de lecture. |
| P05 | Corrigé | Déontologie : M1 5, M2 7, M3 5, M4 5, M5 6. Non-discrimination : M1 1, M2 0, M3 3, M4 1, M5 0 (comptage par paragraphes qui traitent réellement du thème). |
| P06 | Corrigé | Au moins 3 questions de difficulté 3 par module (M1 3, M2 3, M3 4, M4 3, M5 3) ; distracteurs absurdes remplacés (M2 Q7 et Q10, M3 Q3, Q15, M4, M5). |
| P13 | Corrigé | Bonne réponse la plus longue : M1 5/20, M2 4/19, M3 3/19, M4 4/18, M5 2/19. |
| P17 | Corrigé | Wikilinks vers dossiers remplacés par du texte simple (E2, E4, E5, E6, E7, « M1 Cadre légal »). |
| P22, P23 | Corrigé | M3 Q14 (pourcentage de la grille) remplacée par un cas de bon de visite ; M4 Q14 remplacée par un cas de mise en concurrence ; M3 Q12 et M5 Q12 reformulées sur le consentement. |
| Q8 M4, Q12 M5 | Corrigé | Voir JE7-01 et JE7-03. |
| Répartition A à D | Vérifiée | M1 5/5/5/5, M2 4/5/5/5, M3 5/5/4/5, M4 5/5/4/4, M5 5/4/5/5 (20 à 30 % par lettre). |

Non fait : `registre-apports.mjs` non relancé (il écrit hors du périmètre E7). Le comptage des marqueurs en bas de chaque fichier « Sources » n'est pas mis à jour.


### E8

# Journal du correcteur E8 (21/12/2026)

Limite : plafond d'appels de recherche web atteint en cours de mission. Légifrance en 403 (Cloudflare). Aucune source de niveau A lue. Lint final : `lint-contenu.mjs E8` = 0 erreur, 0 avertissement (6 modules, 112 questions).

| Constat | Statut | Fichiers (dossiers E8 Mx) | Preuve ou source |
|---|---|---|---|
| J01 Cass. 11/05/2023 n° 22-11.842 | Corrigé (retirée) | M1 Cours, Quiz Q11, Sources | Légifrance (page vue en recherche) : pourvois 22-11.842 et 22-11.910, inédit, rejet, litige de co-mandat et collusion, sans rapport avec l'attestation d'habilitation. Q11 réécrite sur art. 4 loi Hoguet |
| J02 garantie financière, peine art. 16 | Corrigé partiellement, marqueurs `[À VÉRIFIER]` | M1 Cours, Fiche de rappel, Quiz Q2, Q4 (remplacée), Sources | Sources C concordantes pour 30 000 / 110 000 ; peine non confirmée, donc plus aucune question dessus |
| J03 zonage Dunkerque | Dépend de Quentin | M3 Cours (marqueur complété), M2 et M6 (marqueurs déjà présents) | Non tranché |
| J04 loi 2026-1072 | Corrigé côté E8 (marqueur sur baux en cours) | M3 Cours | ANIL, service-public A19157 via contrôleur ; E9-M1 hors périmètre |
| J07 parité | Corrigé | M2 Cours, M6 Cours | ADIL 44 ; marqueur sur art. 5 III |
| J08 mise en demeure | Corrigé | M3 Cours | service-public F31269 |
| J09 IRL 15/10 | Déjà conforme dans E8-M3 | M3 Cours | INSEE |
| J12 seuil 23 000 € | Corrigé | M5 Cours, Fiche de rappel | source secondaire (PAP) |
| J13 déficit foncier 21 400 € | Corrigé partiellement (marqueur gardé sur le texte consolidé) | M5 Cours, Fiche de rappel | Que Choisir, LegiFiscal, Lextenso (C) |
| J14 17,2 % / 18,6 % | Corrigé (base légale citée) | M5 Cours, Quiz Q12 | LFSS 2026 (source C) |
| P04, P05 durées | Corrigé | 6 Fiche programme, 6 Cours (titres de leçons) | Comptage 200 mots/min + 10 min de quiz : M1 45, M2 45, M3 50, M4 50, M5 45, M6 50 min (avant 90 à 150). Déontologie M6 : 17 à 7 min |
| P06 M6 difficulté 3 | Corrigé | M6 Quiz Q5, Q8 | |
| P10 M6 Q7, Q8 | Dépend de Quentin | M6 Quiz (questions remplacées), Cours (2 marqueurs) | |
| P11 M6 Q18, Q9 | Corrigé, accès à l'outil : à fournir par Quentin | M6 Quiz, Cours | |
| P13 longueur | Corrigé | M2, M3, M6 Quiz | M2 2/18, M3 3/20, M6 6/18 (ana.py strict) |
| P17 wikilinks | Corrigé | 6 modules, 26 fichiers | Liens avec chemin `[[E8 Gestion locative/Mx .../Fichier\|Fichier]]` |
| P20 noms réels (Lydie Sabiaux, M6 Q10) | Dépend de Quentin (signalé, non modifié) | | |
| P21 M6 Q4 et Q5 | Corrigé | M6 Quiz | |
| P22 M4 Q18 | Corrigé | M4 Quiz | |
| P23 M4 Q8, Q12 | Corrigé (mises en situation) | M4 Quiz | |
| P24 M4 Q14, Q15 | Corrigé | M4 Quiz | |
| Objectif 7 M4, objectif 5 M6 | Corrigé | M4 Q11, Q22 ; M6 Q7, Q8, Q18 | |
| M4 Q11 Visale 1 940 € | Corrigé (question retirée, marqueur dans le cours) | M4 Quiz, Cours | |
| M4 Q13 mise en demeure | Corrigé | M4 Quiz | |
| M6 Q3, Q12 | Confirmés par le contrôleur (arrêté 17/07/2025, décret 2026-662) : sources ajoutées | M6 Quiz | |
| Écarts GLI | Inchangés, marqueurs `[À VALIDER PAR QUENTIN]` existants | M2, M4, M6 | |
| Version | 1.1 / 2026-12-21 partout, section « Corrections du 21/12/2026 » dans les 6 Sources | | |

Hors périmètre signalé : `registre-apports.mjs` a réécrit `Registre des apports de Quentin.md` (sortie normale de l'outil).




## Journal du correcteur (21/12/2026)

Périmètre : E5 (M1 à M9, Voie B) et E6 (M1 à M6). Statuts mis à jour dans la colonne Statut. Cinq lots de correction en parallèle ; preuves : sources consultées et lint (E5 et E6 : 0 erreur, 0 avertissement). Légifrance, Dalloz et economie.gouv.fr renvoient un 403 : les textes du décret 72-678 et de la loi Hoguet sont confirmés au niveau B (miroirs) seulement.

### Lot A

Id | Statut | Fichiers modifiés | Preuve
---|---|---|---
E5a-01 | Corrigé | M1 Cours, Quiz | texte relu, lint 0 erreur
E5a-02 | Corrigé (niveau B) | M1, M2 Cours, Quiz, Sources | art. 72/73/74/78 relus sur lawplayer.com ; art. 86 retiré ; relecture Légifrance recommandée
E5a-03 | Corrigé | M1 Cours 5.1.6, Quiz | Cass. 3e civ. 07/05/2026 : acquéreur, mandat non exclusif
E5a-04 | Corrigé | M1 Cours 5.1.2 | décision 22-11.842 retirée (introuvable)
E5a-05 | Partiel | M1 Cours 5.1.4, 5.1.5, Quiz Q8 | 13-24.352 et 14-15.993 cités par weblex.fr ; solution en [À VÉRIFIER]
E5a-06 | Partiel | M1 Cours 5.1.2 | 19-14.025 en [À VÉRIFIER] (recherche web épuisée)
E5a-07 | Partiel | aucun | art. 92 non relu, non cité
E5a-08, 09, 10, 11 | Corrigé | M2 Cours, Quiz Q19 | codes.droit.org (conso, CMF, CCH), niveau B
E5a-12, 13, 14 | Corrigé | M3 Cours, Quiz, Sources | art. 815-5-1, 505, 494-1, 467, 426, 1405 relus sur Code civil miroir
E5a-15 | Dépend de Quentin / juriste | M2 Cours 5.2.4 | [À VÉRIFIER] loi 2026-725
E5c-01 | Corrigé + Dépend de Quentin | M2, M3, M9 (cours, fiche, checklist, grille, Q1) | Cass. 20/11/2013 n° 12-26.128 (ANIL, dictionnaire-juridique) ; [À VALIDER PAR QUENTIN : règle interne « deux signatures pour tout bien commun »]
E5c-02 | Corrigé | M9 Cours, Quiz Q2/Q18, Sources | hypothèse écrite dans l'énoncé
E5c-10 | Corrigé / Écarté en partie | M9 | 5.7.2 corrigé ; renvoi 5.7.4 pour la demande expresse était exact (titre de leçon M7) ; mention « autorisation du juge » retirée
E5c-11, E5c-14 | Corrigé | M9 Cours 5.9.2, 5.9.4, Quiz Q7 | -
P04, P05 | Corrigé | 4 Fiches programme, Cours | durées à 150 mots/min ; test chronométré [À VALIDER PAR QUENTIN]
P13, P18, P19, P25, section 4 Q9 | Corrigé | M1 Quiz, liens, M9 adresse, M3 Quiz | scripts lotA_longest / lotA_stats

## À traiter ailleurs
- M7/M8 : point de départ du préavis de 15 jours (hors lot).
- Relecture Légifrance des art. 72 à 78 du décret.

## Lint
`lint-contenu.mjs E5` : 0 erreur, 4 avertissements (marqueurs « À VALIDER PAR QUENTIN » sans consigne dans les Sources M2, M3, M9). Grep tirets longs : aucun.

### Lot B

Sources lues par moi : miroir codes.droit.org (CCH L721-2, L721-3, L271-4, L126-28-1 ; Code de l'environnement L125-5 ; Code de la consommation L112-1, L121-2, L131-5, L132-2, L215-1 ; Code civil 1231-1, 1231-5, 1353, 1593 ; CGI 278). Légifrance, Pappers, lawplayer, DGCCRF : 403 ou 404. Quota de recherche web épuisé en cours de route : lois du 2 janvier 1970 (art. 6, 6-1, 7, 16) et décret 72-678 (art. 72, 73, 74, 75, 78) NON relus directement par moi.

Chemins : `/Users/quentingallot/Desktop/GÉRARD/Second Cerveau/1 PROJETS/Plateforme Formation QGI/Module Mandat de vente/Contenu/` puis `M4 Le bien désigner et informer/`, `M5 Prix et honoraires/`, `M6 Choisir et rédiger le mandat/`.

## Formulation L. 721-3 retenue (pour harmonisation avec E6)
« Quand les documents et informations des 1° et 2° du II de l'article L. 721-2 (documents relatifs à l'organisation de l'immeuble : fiche synthétique, règlement et EDD, PV d'AG ; informations financières), exigibles pour cette vente, n'ont pas été remis au plus tard à la promesse, le délai de rétractation de l'acquéreur ne court qu'à compter du lendemain de leur communication. Les documents des 3° à 7° ne font pas courir ce délai. » Cas sans promesse (L. 721-3 al. 2) : le délai de réflexion court du lendemain de la communication du 1° et du c du 2° joints au projet d'acte. Texte : CCH L721-3 (version du 28/08/2015), miroir codes.droit.org.
Exceptions L. 721-2 II retenues : acquéreur déjà propriétaire dans la copropriété = 1° et 3° à 7° non exigés (le 2° reste exigé) ; lot annexe = c du 1° et 3° à 7° non exigés.

## Constats

Id | Statut | Fichiers modifiés | Preuve
---|---|---|---
E5b-01 | Corrigé | M4 Cours (5.4.2, exemple, erreur fréquente, à retenir), Fiche de rappel, Checklist, Quiz Q12, Fiche programme obj. 2, Sources | CCH L721-2 II 1° à 7° et exceptions lus sur miroir (lastup 13/12/2026) ; marqueur « carnet d'entretien » levé
E5b-02 | Corrigé | M4 Cours 5.4.2, Quiz Q12 (options refaites sur le texte) et Q13 (recentrée : à qui demander les informations financières, réponse syndic) | Aucune occurrence « pré-état daté » dans L721-2 ; état daté (décret 1967 art. 5, plafond) non relu : marqueur [À VÉRIFIER] posé, aucun chiffre
E5b-03 | Corrigé | M4 Cours 5.4.4, Quiz Q17, Sources | CCH L271-4 I dernier alinéa lu ; L126-28-1 gardé pour le principe
E5b-04 | Corrigé | M4 Cours 5.4.5 (liste, lien mandat, erreur fréquente, à retenir, exemple), Fiche de rappel, Checklist, Quiz Q15 | C. env. L125-5 I et I bis lus. L125-5 modifié par loi 2026-1158 du 11/12/2026 : formulation « Géorisques » exacte à reconfirmer (listée en incertitudes)
E5b-05 | Corrigé (M4, M5, M6) | M4 Cours 5.4.5, Fiche rappel M4 ; M5 Cours 5.5.5 + à retenir, Fiche rappel ; M6 Cours 5.6.1, Quiz Q12 | C. conso L132-2 al. 3 lu : 5 ans et 750 000 € en ligne ; Q12 reste D
E5b-06 | Corrigé | M4 Cours 5.4.1 | « Conseillé » (recours à un diagnostiqueur), exclusions caves, garages, parkings, < 8 m² gardées (F10798), nuance cellier/grenier/débarras sans marqueur ; art. 4-1 décret 1967 non relu
E5b-07 | Corrigé (texte relayé) | M4 Cours 5.4.1 | Art. 72 décret : « précise son objet et contient les indications de l'art. 73 », six éléments = bonne pratique. Texte non relu par moi
E5b-08 | Corrigé | M4 Cours 5.4.3 (2 lignes + paragraphe conséquences) | CCH L271-4 I 11°, 12° et II lus
E5b-09 | Corrigé | M4 Cours 5.4.2 | L721-2 et L721-3 lus
E5b-10 | Corrigé | M4 Sources | Marqueur carnet d'entretien levé ; autres confirmations déjà dans le tableau
E5b-11 | Dépend de Quentin (marqueur posé) | M5 Cours 5.5.3, Fiche rappel, Quiz Q4 (explication) et Q6 (remplacée par une question de difficulté 3 sur l'art. 6 et ses exceptions), Sources | Art. 16 de la loi 70-9 impossible à lire (Légifrance 403, quota de recherche web épuisé, Pappers et lawplayer 403/404). Chiffre « 2 ans et 30 000 € » retiré partout, `[À VÉRIFIER : art. 16 loi Hoguet, peine exacte]` à 2 endroits (Cours, Fiche de rappel). Aucune question de quiz ne repose dessus
E5b-12 | Corrigé (texte relayé) | M5 Cours 5.5.2, Checklist | Art. 73 : honoraires de rédaction d'actes et de séquestre, titulaire de la carte. Texte non relu par moi
E5b-13 | Partiel | M5 Cours 5.5.1, 5.5.2, 5.5.3, 5.5.4, Fiche rappel, Sources | Levés et vérifiés : C. civ. 1593, CGI 278, C. conso L131-5 (+ L112-1). Gardés en marqueur : arrêt 15/06/2022 n° 20-22.047 (contenu non lu), texte de l'art. 3 de l'arrêté pour honoraires partagés (ANIL ajoutée, marqueur gardé)
E5b-14 | Corrigé | M5 Cours 5.5.4, Quiz Q7 (explication), Sources | Date « 1er avril 2022 » retirée et marqueur posé ; interdiction de dépasser le barème rattachée à l'art. 73 et à la tromperie
E5b-15 | Corrigé | M5 Cours 5.5.3 | Phrase dommages et intérêts, fondée sur C. civ. 1231-1 (lu), pas sur de la jurisprudence
E5b-16 | Corrigé (texte relayé) | M6 Cours 5.6.2 (nouvelle section art. 7 al. 2), 5.6.7, À retenir, Fiche rappel, Checklist ; marqueur L. 215-1 levé | C. conso L215-1 lu. Art. 7 al. 2 loi 70-9 non relu par moi : reconfirmer ; sanction de l'omission : marqueur pour avocat
E5b-17 | Corrigé (texte relayé) | M6 Cours 5.6.4, 5.6.7, Fiche rappel, Checklist, Sources | Art. 6 I : reddition de compte et régime des fonds enseignés comme mentions obligatoires ; marqueur levé. Non relu par moi : reconfirmer
E5b-18 | Corrigé (numéro retiré) | M6 Cours 5.6.3, Fiche rappel, Quiz Q6 (reformulée sur l'art. 6, difficulté 2), Sources | Numéro 19-17.925 retiré, `[À VÉRIFIER]` sur la décision de septembre 2020 ; plus aucune question ne repose sur elle
E5b-19 | Corrigé | M6 Cours 5.6.5, Fiche rappel, Quiz Q10, Sources | Numéro 19-24.526 retiré (non confirmé), « mandat de recherche » précisé dans le marqueur ; Q10 appuyée sur C. civ. 1353 (lu) et l'art. 78 (condition de remise)
E5b-20 | Corrigé (texte relayé) | M6 Cours 5.6.1 (tableau + mandat simple), Fiche rappel | Formule « seul l'agent » retirée, tournure de l'art. 73
E5b-21 | Dépend de Quentin / avocat | M6 Cours 5.6.2 | Marqueur sur l'équivalence de la lettre recommandée électronique
E5b-22 | Dépend de Quentin / avocat | M6 Cours 5.6.1, Sources | Raisonnement expliqué (art. 6 I et 78 al. 1 visent toute clause d'exclusivité), marqueur et renvoi à un avocat gardés
E5b-23 | Partiel | M6 Cours 5.6.5, Sources | L'art. 1231-5 lu sur miroir (« à recontrôler » levé). Arrêt 3/11/2016 n° 15-23.534 : marqueur gardé (non relu par moi). Cass. 3e civ. 7/05/2026 n° 24-10.637 : inchangée, numéro Eurojuris non repris
P04 | Corrigé | Fiches programme, Cours (titres des leçons et durée totale), Sources des 3 modules | Méthode 150 mots par minute : M4 85 min devient 55 (leçons 6,7,7,7,7,5 = 39 + 12) ; M5 90 devient 55 (6,7,7,5,6,5,5 = 41) ; M6 105 devient 55 (7,10,5,5,6,5,5 = 43). Phrase test de lecture + [À VALIDER PAR QUENTIN] ajoutée dans les 3 Sources. Aucune leçon au-dessus de 12 min
P05 | Corrigé | Fiches programme M5, M6 | M4 : 0 (inchangé). M5 : 10 devient 3 (trois encadrés Déontologie, 423 mots). M6 : 10 devient 4 (quatre encadrés, 600 mots, comptés larges)
P06 (E5-M5) | Corrigé | M5 Quiz Q2, Q6, Q16 remplacées | Trois questions de difficulté 3 (calcul avec remise, exception clause pénale, incohérence unique dans l'annonce) à la place de questions de difficulté 1 ; lettres inchangées (C, B, A) ; répartition A5 B5 C5 D4
P13 (E5-M6) | Corrigé | M6 Quiz Q7, Q8, Q14, Q16 (options rééquilibrées) | Bonnes réponses les plus longues : 7 sur 16 devient 3 sur 16 (script de comptage)
P16 (E5-M6) | Corrigé | M6 Fiche programme | 9 objectifs ramenés à 8 (objectifs 6 et 7 fusionnés, tous couverts par Q8 à Q11 et Q16)
P18 | Corrigé (Fiche programme seulement) | Fiches programme M4, M5, M6 | `[[Cours]]` etc. remplacés par `[[Mx .../Cours|Cours]]` ; lint sans effet sur les wikilinks, l'application ne les lit pas (build-contenu.mjs)

## Marqueurs ajoutés (principaux)
- M4 : [À VÉRIFIER] état daté (décret 1967 art. 5) ; [À VALIDER PAR QUENTIN] test de lecture. Levés : carnet d'entretien.
- M5 : [À VÉRIFIER] art. 16 loi Hoguet (x2), date de l'arrêté du 10/01/2017 ; [À VALIDER PAR QUENTIN] test de lecture. Levés : art. 1593, TVA 20 %, amende L131-5.
- M6 : [À VÉRIFIER] décision de septembre 2020, arrêt de 2021 (numéro), LRE, sanction de l'art. 7 al. 2 ; [À VALIDER PAR QUENTIN] test de lecture. Levé : L. 215-1.
- Règle des époux : sans objet dans M4, M5, M6 (aucune mention d'époux, donc pas de marqueur ajouté).

## À traiter ailleurs
- E5-M1 (hors lot) : les références à la sanction « 2 ans et 30 000 € » (art. 16), à « Cass. 9/09/2020 n° 19-17.925 », à « Cass. 16/06/2021 n° 19-24.526 » et à « pré-état daté » peuvent exister dans d'autres modules E5 (M1, M7, M8, M9) et dans le module E6 : à harmoniser par le chef de lot (grep).
- Fiche de rappel et checklist d'autres modules qui citent « Géorisques pour tous les biens » (M9 cas pratique ?).
- Relecture sur Légifrance (loi 70-9 art. 6, 6-1, 7, 16 ; décret 72-678 art. 72 à 75, 78) à faire par Quentin ou un avocat : toutes les corrections issues de ces textes reposent sur le texte cité par le contrôleur juridique, que je n'ai pas pu relire.
- Les rapports de Contrôles n'ont pas été modifiés (statuts à fusionner par le chef de lot).

## Lint final
`E5-M4` : 1 module, 18 question(s), 0 erreur, 0 avertissement. `E5-M5` : 17 question(s), 0 erreur, 0 avertissement. `E5-M6` : 16 question(s), 0 erreur, 0 avertissement. (`E5` entier : 0 erreur, 4 avertissements dans M2, M3, M9, hors lot.) Aucun tiret long ni demi-cadratin dans M4, M5, M6 (grep).

### Lot C

Id | Statut | Fichiers modifiés | Preuve
---|---|---|---
E5c-02 (M7, M8) | Corrigé (point laissé en `[À VÉRIFIER]`, aucune question n'en dépend) | M7 Cours (marqueur conservé), M8 Cours, Sources M7 et M8 | art. 78 al. 2 non lisible (Légifrance 403) ; réponse ministérielle du 07/06/2016 lue sur questions.assemblee-nationale.fr : « adressée quinze jours à l'avance » sans point de départ. Quiz M7 et M8 relus : aucune question ne porte sur le point de départ
E5c-03 (M8) | Corrigé | M8 Cours (5.8.4 point 3, exemple Fontaine, exercice 3 et correction), Fiche de rappel, Checklist, Sources | LRAR pendant les 3 premiers mois : `[À VÉRIFIER]` + bonne pratique (transmettre à Quentin ou Lydie). Exemple et exercice remplacés par une LRAR reçue le lundi 17/08/2026 après les 3 mois (5 août), fin le mardi 01/09/2026 (dates vérifiées à la main). Décision de Bordeaux retirée de 5.8.4 (non retrouvée)
E5c-04 | Corrigé (partiel sur 16-12.906) | M7 Cours 5.7.2 et 5.7.5, Quiz Q13, Fiche de rappel, Sources | ch. mixte 24/02/2017 n° 15-20.411 confirmée sur anil.org (nullité relative des règles de forme Hoguet art. 7 et décret art. 72). Pour L242-1 (consommation) : art. 1179, 1181, 1182 C. civ. lus sur codes.droit.org. 1re civ. 20/09/2017 n° 16-12.906 : non retrouvée, non citée comme règle, `[À VÉRIFIER]` en 5.7.5
E5c-05 | Dépend de Quentin | Voie B | `[À VALIDER PAR QUENTIN]` conservé et complété : la voie B ne débloque jamais seule la partie contrats ; complément quiz M9 ou validation orale ; avocat ou garantie financière
E5c-06 | Corrigé (partiel sur l'art. 5) | Voie B | 14 h par an ou 42 h sur 3 ans, 2 h de non-discrimination (décret 2020-1259) et 2 h de déontologie : CCI Paris IdF (B). Art. 5 non lu : « date de réalisation » retirée, `[À VÉRIFIER]`
E5c-07 | Corrigé | M7 Cours 5.7.4, Quiz Q10, Sources | Précision « panneaux photovoltaïques, transposable » ; arrêt non relu par moi (pages Dalloz et actu-juridique en 403), existence donnée par le contrôleur, classée C dans Sources
E5c-08 | Corrigé (numéro à vérifier) | M8 Cours, Quiz Q14, Fiche de rappel, Sources | Dalloz 403, Judilibre non testé : numéro retiré du quiz et de la fiche, `[À VÉRIFIER]` avec les deux numéros en leçon 5.8.5 et Sources
E5c-09 | Corrigé | M7 Cours 5.7.1, Fiche de rappel, Quiz Q19 | art. L223-1 lu sur codes.droit.org (version du 01/07/2025) : exception contrat en cours, consentement, nullité ; service-public A19003 : acte positif, 1 an, retrait à tout moment, horaires
E5c-12 | Partiel | M8 Cours 5.8.4, Sources | exceptions (lots, parts de société immobilière, location fractionnée de locaux commerciaux) et « chacune des parties » non vérifiables sur texte (art. 78 introuvable hors Légifrance) : ajoutées en `[À VÉRIFIER]` comme rapportées par le contrôleur
E5c-13 | Dépend de Quentin (à vérifier) | M7 Cours 5.7.6, Sources | décret 2017-1416 et eIDAS non relus (Légifrance et EUR-Lex inaccessibles) : `[À VÉRIFIER]`, aucune question dessus
E5c-15 | Écarté (non confirmé) | M8 Sources | aucune source lue ne confirme l'obligation d'informer des offres sous 8 jours : non ajoutée, listée dans les incertitudes
E5c-16 | Corrigé | M7 Checklist | ligne identification (art. L561-5 CMF lu sur codes.droit.org) et RGPD avec renvoi à M2 (M2 traite RGPD et blanchiment, vérifié)
P04, P05 | Corrigé | M7 et M8 : Cours (titres, durée totale), Fiche programme, Sources | 150 mots/min. M7 : 8+8+5+9+7+6+9 = 52 min + 12 = 64, `duree_minutes` 65 (avant 90), déontologie 3 min. M8 : 5+7+9+9+7+5 = 42 + 12 = 54, `duree_minutes` 55 (avant 90), déontologie 3 min. Phrase « Durées recalculées… » ajoutée en Sources
P08 | Corrigé | M7 Quiz Q3, Q4, Cours 5.7.2 | Q3 = formulaire type non joint (L221-9, L242-1) ; Q4 = information non fournie (L221-20) ; rapport expliqué (le formulaire fait partie des informations du 7° de L221-5, les deux sanctions se cumulent)
P13 | Corrigé | M7 Quiz Q10 | distracteurs nuancés (« en principe », « sauf protestation écrite »). Quiz M7 : 7 bonnes réponses les plus longues sur 22 (32 %)
P14 | Corrigé | M7 Quiz Q12, Q21, Q22 | Q12 distracteurs plausibles ; 2 questions sur la signature électronique ajoutées
P15 | Corrigé | M7 Cours | 5.7.3 scindée en 5.7.3 et 5.7.4 ; 5.7.5 scindée en 5.7.6 et 5.7.7 ; 7 leçons de 5 à 9 min
P18 | Corrigé | Fiche programme M7 et M8 | alias `[[M7 …/Cours|Cours]]` ; lint sans erreur
P23 | Corrigé | M7 Quiz Q14 | mise en situation (archives, dossier de 8 ans)
Objectifs 2 et 7 (E5-M7) | Corrigé | M7 Quiz Q20 (informations précontractuelles), Q21 et Q22 (signature électronique) | 22 questions : A 5, B 6, C 5, D 6
Section 4 : Q10 | Corrigé | voir P13 | 
Section 4 : Q13 | Corrigé | voir E5c-04 | explication citant la ch. mixte, règle stricte enseignée
Section 4 : Q17 | Dépend de Quentin | M7 Cours 5.7.2, Quiz Q17, Fiche de rappel, Sources | source de la règle « aucune somme réclamée au vendeur qui se rétracte » introuvable dans le vault (grep) : `[À VALIDER PAR QUENTIN]` en 5.7.2 ; Q17 reformulée (distracteur D remplacé), explication sans cette règle
Section 4 : Q19 | Corrigé | M7 Quiz Q19 | L223-1 relu : texte issu de la loi n° 2025-594, art. 13, interdiction et nullité confirmées ; date du 11/08/2026 via service-public A19003

## À traiter ailleurs
- M9 (lot A) : les renvois de leçons de M7 changent. Demande expresse = 5.7.4 (et non plus 5.7.3), formulaire et nullité L242-1 = 5.7.2 (inchangé), registre = 5.7.5 (ancienne 5.7.4), signature électronique = 5.7.6. À réaligner avec E5c-10.
- M9 : la phrase « Aucune question du quiz ne porte sur un point `[À VÉRIFIER]` » et Q2, Q18 (point de départ du préavis) à traiter par le lot A (E5c-02 côté M9) ; M9 Cours l.90 aussi pour E5c-03.
- Voie B : « environ 13 h 45 de contenu estimé » pour E5-M1 à M9 est périmé après le recalcul des durées (à mettre à jour par le chef de lot quand tous les modules E5 sont recalculés).
- Contenu de l'application (`Académie QGI/src/data/content.json`, `seed.sql`) : à régénérer pour M7 (7 leçons, 22 questions) et M8.
- Rapports de Contrôles : statuts à fusionner par le chef de lot.
- Légifrance, Dalloz, EUR-Lex inaccessibles (403) : relecture humaine ou navigateur connecté nécessaire pour art. 78 al. 2 (point de départ, exceptions, LRAR avant 3 mois), art. 5 du décret 2016-173, décret 2017-1416, eIDAS, numéro du pourvoi du 07/05/2026, 1re civ. 20/09/2017.

## Sortie finale du lint
E5-M7 : 22 question(s), 7036 mots de cours, 0 erreur(s), 0 avertissement(s)
E5-M8 : 18 question(s), 5568 mots de cours, 0 erreur(s), 0 avertissement(s)
Contrôle des tirets longs : aucun dans M7, M8, Voie B.

### Lot D

Dossier : `Second Cerveau/1 PROJETS/Plateforme Formation QGI/Parcours/E6 Juridique niveau 3 (compromis)/` (M1, M2, M3). Sources consultées : miroir codes.droit.org (Code civil 29/07/2026, consommation 19/12/2026, CCH 13/12/2026, CPC 01/10/2026, urbanisme 14/12/2026, commerce 19/12/2026, CGI 21/11/2026, CSS 17/12/2026, rural), justice.pappers.fr (textes intégraux d'arrêts), BOFiP 14771, ANIL, service-public, CAFPI.

Id | Statut | Fichiers modifiés | Preuve
---|---|---|---
E6a-01 (décompte offre de prêt) | Corrigé | M1 Cours (calendrier, exercice de synthèse : offre reçue lundi 19/04, acceptation vendredi 30/04), Quiz (Q9 M3), M1 Fiche de rappel/Checklist, M3 Cours 6.3.4 (reçue 16/04, acceptation 27/04 + alerte), M3 Fiche de rappel, Quiz Q9 | L. 313-34 lu (« dix jours après qu'ils l'ont reçue ») ; CAFPI : le délai court le lendemain
E6a-02 (prorogation, L. 271-1) | Corrigé | M1 Cours 6.1.7 (exemple et corrigé : fin lundi 15/03, versement mardi 16/03), Quiz Q16, Fiche de rappel, Checklist, Sources | Art. 641/642 CPC lus ; Cass. 3e civ. 05/12/2007 n° 06-19.567 lue en texte intégral (642 applicable au délai de L. 271-1). Cass. 3e civ. 19/12/2024 n° 23-12.652 retrouvée et lue : elle dit seulement que L. 271-1 et 641 CPC expriment la même règle (jour de départ) ; elle ne traite pas la prorogation, donc non citée
E6a-03 (arrêts mal rattachés) | Corrigé | M1 Cours 6.1.1, M2 Cours 6.2.1, Sources M1/M2 | 5/07/2017 n° 16-13.630 et 9/05/2019 n° 18-17.944 non vérifiés : retirés. 14/11/2019 n° 18-21.971 et 11/12/2019 n° 18-24.381 lus en texte intégral et reformulés fidèlement
E6a-04 (PACS) | Corrigé | M2 Cours 6.2.2, Fiche de rappel, Checklist, Quiz (Q18), Sources | Art. 515-5-1 lu (régime des biens acquis, pas de protection du logement) ; art. 215 al. 3 vise les époux ; art. 515-5. Marqueur `[À VÉRIFIER]` levé
E6a-05 (815-5-1) | Corrigé | M2 Cours 6.2.2 (+ exercice), Quiz Q5 reformulée + Q19, Fiche de rappel, Sources | Art. 815-3 et 815-5-1 lus (2/3 des droits, tribunal judiciaire)
E6a-06 (majoration 5 %) | Corrigé | M3 Cours 6.3.3, Fiche de rappel, Quiz Q6 (explication), Sources | BOFiP 14771 lu (loi 2025-127 art. 116 II : jusqu'à 5 %, du 01/04/2025 au 31/03/2028, sauf première propriété pour résidence principale) ; ANIL. Marqueur primo-accédants levé. Taux du Nord non confirmé : `[À VÉRIFIER]` conservé
E6a-07 (délai d'enregistrement PUV) | Partiel | M1 Cours 6.1.4 | 14 mars (jour de l'acceptation non compté, art. 641 CPC), dimanche, conseil de faire enregistrer avant. Application de 642 à l'enregistrement : `[À VÉRIFIER]` court conservé (aucune question de quiz n'en dépend)
E6a-08 (L. 271-2, professionnel garanti) | Corrigé | M1 Cours 6.1.7 | L. 271-2 lu : la loi permet le versement chez un professionnel garanti ; QGI ne l'utilise pas (règle interne, art. 28)
E6a-09 (suspension DPU) | Corrigé | M1 Cours 6.1.7, Fiche de rappel, Checklist ; M2 Cours 6.2.6, Fiche de rappel, Quiz Q16 | L. 213-2 lu (suspension, un mois minimum restant)
E6a-10 (autres droits de préemption) | Corrigé | M2 Cours 6.2.6 (encadré), Fiche de rappel, Checklist, Sources | L. 210-1, L. 212-2, L. 214-1, L. 240-1 (urbanisme) et L. 143-1 (rural) lus ; sans règle chiffrée, renvoi au notaire
E6a-11 (A. 444-91, TVA, remise) | Corrigé | M3 Cours 6.3.3, Sources | A. 444-91 en vigueur lu, art. 278 CGI (20 %), R. 444-10 (plafond 20 %). Seuil de la remise : `[À VÉRIFIER]` conservé ; arrêtés du 25/02/2026 non relus, non cités
E6a-12 (17,2 %) | Corrigé | M3 Cours 6.3.6, Sources | CSS L. 136-8 IV lu ; service-public F10864 : marqueur levé
E6a-13 (second calcul à 5 %) | Corrigé | M3 Cours 6.3.3 | 210 000 × 5 % = 10 500 ; 248,85 ; 2 520 ; total 13 268,85 € (6,32 %)
E6a-14 (autres dispositifs : PTZ, TVA, SAFER) | Écarté (Suggestion non traitée) | aucun | Mineur/suggestion ; la SAFER et les autres préemptions sont couverts par E6a-10 ; PTZ et TVA immobilière sans règle chiffrée vérifiée : non ajoutés pour ne pas risquer d'erreur
E6a-15 (fiabilité des codes miroir) | Corrigé | Sources M1, M2, M3 | Codes.droit.org passés en B avec date de version
E6a-16 (curatelle, habilitation) | Corrigé | M2 Cours 6.2.2 | Art. 467, 494-1, 494-6 lus
P04, P05 (durées) | Corrigé | Cours (titres, en-tête, déontologie), Fiche programme M1/M2/M3, Sources | mots-D.py à 150 mots/min : M1 60 min de lecture, duree_minutes 75 ; M2 44, 60 ; M3 45, 60 ; deontologie_minutes M1 3, M2 0, M3 2 ; versions 1.1
P06 (M2 : difficulté 3) | Corrigé | M2 Quiz | Q17, Q18, Q19 de difficulté 3 ; 19 questions, A 26 %, B 26 %, C 26 %, D 21 % ; bonne réponse la plus longue 4/19
P07 (M1 : doublons avec M4) | Corrigé | M1 Quiz | Q7, Q8, Q9, Q11, Q12, Q14, Q15, Q16 remplacées (pacte de préférence, option non levée, révocation, bon de visite, transmission des offres, caducité, honoraires, calcul du délai) ; 16 questions, 4/4/4/4, aucun marqueur
P09 (M1 Q1 sur art. 22) | Dépend de Quentin | M1 Quiz Q1, Cours, Sources | Q1 porte désormais sur les offres d'achat (partie non contestée de l'art. 22) ; `[À VALIDER PAR QUENTIN : portée de la prérédaction et de l'art. 22]` conservé
P12 (M3 : 9/16) | Corrigé | M3 Quiz | Bonne réponse la plus longue dans 2/16 ; lettres 4/4/4/4
P13 (M1 : 7/16) | Corrigé | M1 Quiz | Bonne réponse la plus longue dans 3/16
P15 (leçons trop longues) | Corrigé | M1 Cours, Fiche programme | 6.1.1 (1 908 mots) scindée en 6.1.1 (1 217) et 6.1.2 (976) ; 6.1.7 allégée à 1 562 mots (11 min) ; 7 leçons
P18 (wikilinks ambigus) | Corrigé | Fiche programme M1/M2/M3 | `[[chemin/Fichier|Fichier]]`, le lint et le build gèrent les alias
Section 4 : M1 Q3 (Cass. 31/01/2008 n° 05-15.774) | Corrigé (décision confirmée) | M1 Cours 6.1.1, Quiz Q3, Sources | Texte intégral lu sur pappers : publié, cassation, art. 72 du décret ; mandat apparent écarté. Q3 conservée
Règle des époux | Dépend de Quentin | M2 Cours 6.2.2, exercice de synthèse, Fiche de rappel, Checklist, Quiz Q17, Sources | Cass. 1re civ. 20/11/2013 n° 12-26.128 lue en texte intégral (un seul époux peut signer le mandat d'entremise). `[À VALIDER PAR QUENTIN : règle interne « deux signatures pour tout bien commun »]` ajouté une fois dans le cours M2 et dans Sources M2

## À traiter ailleurs
- E6-M4 garde le fond des questions en doublon (non modifié par moi) : relire son quiz si M4 cite 5/07/2017, 9/05/2019 ou le décompte des 10 jours de L. 313-34 (offre reçue + 11 jours).
- Autres modules citant les arrêts 5/07/2017 n° 16-13.630 et 9/05/2019 n° 18-17.944 : à vérifier hors de mon périmètre.
- `content.json` de l'application à régénérer (renumérotation des leçons de M1 : 7 leçons).
- Aucun autre module ne référence les numéros de leçons de M1 (grep fait).
- registre-apports.mjs non relancé (écrit une note du vault hors de mon périmètre).

## Lint final
```
$ node outils/lint-contenu.mjs E6
6 module(s), 108 question(s), 41789 mots de cours
Marqueurs : 14 à fournir, 55 à valider, 64 à vérifier, 2 captures
0 erreur(s), 0 avertissement(s)
```
Grep tirets longs « — » et « – » : 0 occurrence dans les 18 fichiers de M1, M2, M3.

### Lot E

Dossier : `/Users/quentingallot/Desktop/GÉRARD/Second Cerveau/1 PROJETS/Plateforme Formation QGI/Parcours/E6 Juridique niveau 3 (compromis)/`. Sources de droit lues sur le miroir codes.droit.org (CCH au 13/12/2026, Code civil au 29/07/2026). Légifrance en 403 : non contourné.

Id | Statut | Fichiers modifiés | Preuve
---|---|---|---
E6b-01 | Corrigé | M4 et M5 : Cours, Fiche de rappel, Checklist, Quiz (M5 Q19 ajoutée, explication Q17) ; M6 : Cours, rappel, checklist | CCH L.721-2 et L.721-3 lus : seuls les 1° et 2° du II retardent le délai. Formulation retenue (M4 6.4.7) : « Seuls les documents et informations des 1° et 2° du II de l'article L. 721-2 retardent le point de départ : [organisation de l'immeuble, informations financières] (PV d'AG sauf si le vendeur n'a pas pu les obtenir du syndic). L'absence des autres documents (carnet d'entretien, notice d'information, DTG, plan pluriannuel de travaux) ne retarde pas le délai : elle reste un manquement du vendeur à signaler. » M5 et M6 reprennent la même idée.
E6b-02 | Corrigé | M4 Cours 6.4.1, rappel, checklist | C. civ. 1583 et 1589 lus
E6b-03 | Dépend de Quentin | M4 Cours 6.4.1, M6 Cours (encadré, 6.6.1, responsabilités), Quiz Q2, rappel, Sources | `[À VALIDER PAR QUENTIN]` avis d'avocat sur l'art. 4 Hoguet ; art. 4 non relu à la source. Offres d'achat qualifiées de « pratique interne non validée »
E6b-04 | Dépend de Quentin | M6 Cours, Sources | art. 60 loi 71-1130 cité avec `[À VÉRIFIER]` (non lu) ; titre « Prérédiger » non renommé, `[À VALIDER PAR QUENTIN]` posé
E6b-05 | Corrigé | M5 Cours (tableaux, 6.5.5, cas pratique), Q9, rappel, checklist ; M6 Cours (6.6.5, cas pratique), checklist | C. env. R.125-25 II et CCH L.271-5 al. 4 lus
E6b-06 | Partiel | M5 Cours 6.5.6, Q18, rappel, Sources | Contexte (mérule, titre de propriété) gardé sous `[À VÉRIFIER]`, formule retirée, Q18 sans la formule. Texte intégral non retrouvé
E6b-07 | Corrigé | M4 Cours 6.4.5, Q14, rappel, checklist | CCH L.290-1 et L.290-2 lus
E6b-08 | Corrigé | M4 (1304-2), M5 (1643/1645, butoir 2232), M6 (1375 al. 4) | C. civ. 1304-2, 1375, 1643, 1645, 1648, 2232 lus
E6b-09 | Corrigé | M5 Cours 6.5.3, rappel, Sources | service-public F16096 lue : arrêtés des 11/06 et 19/08/2026 donnés comme évolutions prévues ; projet de loi gardé en `[À VÉRIFIER]`
E6b-10 | Écarté | M5 Sources | Aucune correction demandée ; divergence F37110 consignée
E6b-11 | Partiel | M5 Cours 6.5.4 | Carrez : délai de nullité en `[À VÉRIFIER]` (art. 46 non lu, service-public F2646 en 404)
E6b-12 | Corrigé | M4 Q16, Cours 6.4.6 | « agence » à la place de « agent » ; 12-13.897 conservé sous `[À VÉRIFIER]`, 13-23.178 retiré
E6b-13 | Corrigé (références retirées ou sous marqueur) | M4 Cours 6.4.3, Sources ; M6 Cours, rappel, Sources | 85-14.435 et 10-25.981 retirées (introuvables) ; 14-26.474 et 18-21.971 sous `[À VÉRIFIER]` en M6
E6b-14 | Partiel | M5 Cours 6.5.5, rappel, Sources | Loi 2026-1158 du 11/12/2026 art. 3 sur L.125-5 lue sur miroir ; entrée en vigueur non lue, `[À VÉRIFIER]`
E6b-15 | Partiel | M4 Cours, Sources | Prorogation du délai : marqueur gardé, pistes 05/12/2007 n° 06-19.567 et 19/12/2024 n° 23-12.652 uniquement dans Sources
E6b-16 | Corrigé | M4 (SAFER 2 mois, L.143-8 et L.412-8) ; M5 (L.173-2 III, L.126-31, mérule L.271-4 II) | Textes lus sur miroir ; marqueurs levés
E6b-17 | Corrigé | M5 Q9, Q16 ; M6 Q15 | Q15 explique que la transmission est une consigne de process (L.271-1)
P01 | Corrigé | M4 Quiz Q11 | Reformulée en positif ; D corrigé (vente à un parent qui occupera 2 ans) ; service-public F31531 lue
P02 | Corrigé | M4 Quiz Q19, Q20 | Signalement à la personne qui valide, sans trancher art. 4 Hoguet
P04, P05 | Corrigé | Cours, Fiche programme, Sources de M4, M5, M6 | Durées à 150 mots/min : M4 75 min (7 leçons, 63 min de lecture), M5 65 min (53), M6 55 min (42), toutes sous 120 ; `deontologie_minutes` M4 0, M5 4, M6 4 ; phrase de test de lecture ajoutée
P13 | Corrigé | M4 Quiz (5/5/5/5, plus longue 5 sur 20), M5 (5/5/4/5, 6 sur 19), M6 (5/4/4/5, 5 sur 18) | quizstat.py
P15 | Corrigé | M4 Cours | Leçons 6.4.4 (1 631 mots) et 6.4.7 (1 638 mots) allégées, plafond de 7 leçons respecté, cas pratique sorti en section `##` ; M5 et M6 sous le plafond
P18 | Écarté | M4, M5, M6 | Aucun wikilink ambigu (seulement `[[Plateforme Formation QGI]]`)
P22 | Corrigé | M4 Q11, Q13 | Énoncés en positif
Section 4 (Q16 M4) | Corrigé | M4 Quiz Q16 | Voir E6b-12

## À traiter ailleurs
- P07 : doublons de questions M1/M4, remplacement fait côté M1 par l'autre lot.
- Rapports de Contrôles non modifiés.
- Décisions de Quentin : avis d'avocat sur l'art. 4 Hoguet et l'art. 60 (offres d'achat, rôle à l'étape 6), titre « Prérédiger », art. 22 du Code de déontologie, test de lecture chronométré, relecture sur Légifrance des jurisprudences (18-21.971, 12-13.897, 14-26.474, 06-19.567, 23-12.652), art. 46 Carrez, entrée en vigueur de la loi 2026-1158.
- M4 Fiche de rappel, Checklist, Sources et M5/M6 équivalents passés en version 1.1.

## Lint final
E6-M4 : 20 questions, 0 erreur, 0 avertissement. E6-M5 : 19 questions, 0 erreur, 0 avertissement. E6-M6 : 18 questions, 0 erreur, 0 avertissement. Grep tirets longs et demi-cadratins : aucun résultat.
