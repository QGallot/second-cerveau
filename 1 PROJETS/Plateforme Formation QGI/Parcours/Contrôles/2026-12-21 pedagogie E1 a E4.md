---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Contrôle pédagogique E1 à E4 (21 modules)

- **Date :** 21/12/2026
- **Périmètre :** E1 (3 modules), E2 (7), E3 (6), E4 (5), soit 21 modules, contenus en version 1.0 du 21/12/2026, statut brouillon
- **Référence :** [[00 Cahier des charges contenu]], skill `formation-controleur-pedagogie`, format `formation-controle`
- **Outils :** `lint-contenu.mjs` (E1, E2, E3, E4), deux petits scripts de comptage (mots, répartition des réponses, bonne réponse la plus longue, exercices), recherches ciblées (tirets longs, constructions d'emphase, Dunkerque, wikilinks)
- **Axe :** pédagogie uniquement. Aucune règle de droit n'est tranchée ici (les doutes sont listés en section 7).

## 1. Niveau 1 : linter

| Étape | Modules | Questions | Mots de cours | Erreurs | Avertissements |
|---|---|---|---|---|---|
| E1 | 3 | 52 | 11 315 | 0 | 0 |
| E2 | 7 | 120 | 34 954 | 0 | 0 |
| E3 | 6 | 93 | 19 124 | 0 | 0 |
| E4 | 5 | 80 | 19 407 | 0 | 0 |

## 2. Profondeur du contrôle (à lire d'abord)

| Niveau de contrôle | Modules |
|---|---|
| **Analyse complète** (quiz lu question par question : énoncé, distracteurs, longueur, objectifs) : 10 modules, au moins un par étape et 2 à 3 pour E2, E3, E4 | E1-M2, E1-M3, E2-M2, E2-M3, E2-M4, E3-M1, E3-M6, E4-M1, E4-M4, E4-M5 |
| **Contrôle léger** (objectifs comptés, répartition des réponses, bonne réponse la plus longue, nombre et mélange de difficultés, durées, longueur des leçons, règles d'écriture, liens). Quiz non lu question par question : les notes sont **provisoires** | E1-M1, E2-M1, E2-M5, E2-M6, E2-M7, E3-M2, E3-M3, E3-M4, E3-M5, E4-M2, E4-M3 |

Limites assumées :
- Pour E2-M4, E3-M1 et E3-M6, j'ai lu les énoncés, les propositions et les réponses, pas les explications.
- La colonne « leçon » des matrices reprend les renvois écrits dans les explications des quiz. Je n'ai pas relu chaque leçon pour vérifier que la question est traitable avec le cours seul (vérification par sondage uniquement : E3-M6 pour le démarchage à domicile et la terminologie, E2-M2 pour la distinction décret / Code QGI).
- Les calculs chiffrés des quiz E4-M4 et E4-M5 ont été refaits : tous exacts (236 133 €, 233 692 €, 241 500 €, 229 425 €, 22 000 €, 275 100 €).

## 3. Durées (compte des mots)

Méthode : lecture à 200 mots par minute, plus exercices et quiz. Borne basse : 4 min par exercice et 15 min de quiz. Borne haute (généreuse) : 8 min par exercice et 20 min de quiz. L'écart est calculé entre la durée annoncée (`duree_minutes`) et la borne haute. Seuil du skill : 25 %.

| Module | Annoncée (min) | Mots | Exercices | Borne basse | Borne haute | Écart sur borne haute | Thème ALUR déclaré |
|---|---|---|---|---|---|---|---|
| E1-M1 | 75 | 3 512 | 5 | 53 | 78 | -3 % | hors formation continue |
| E1-M2 | 85 | 4 069 | 5 | 55 | 80 | +6 % | idem |
| E1-M3 | 80 | 3 745 | 5 | 54 | 79 | +2 % | idem |
| E2-M1 | 120 | 4 569 | 6 | 62 | 91 | **+32 %** | |
| E2-M2 | 150 | 5 351 | 7 | 70 | 103 | **+46 %** | déontologie 130 min |
| E2-M3 | 155 | 6 976 | 7 | 78 | 111 | **+40 %** | non-discrimination 135 min |
| E2-M4 | 120 | 6 129 | 7 | 74 | 107 | +13 % | déontologie 30 min |
| E2-M5 | 105 | 5 557 | 7 | 71 | 104 | +1 % | |
| E2-M6 | 105 | 4 151 | 7 | 64 | 97 | +8 % | |
| E2-M7 | 60 | 2 077 | 3 | 37 | 54 | +10 % | hors formation continue |
| E3-M1 | 80 | 3 017 | 5 | 50 | 75 | +7 % | |
| E3-M2 | 80 | 3 029 | 5 | 50 | 75 | +7 % | |
| E3-M3 | 80 | 3 050 | 5 | 50 | 75 | +7 % | |
| E3-M4 | 85 | 3 007 | 5 | 50 | 75 | +13 % | |
| E3-M5 | 80 | 3 023 | 5 | 50 | 75 | +7 % | |
| E3-M6 | 100 | 4 000 | 6 | 59 | 88 | +14 % | déontologie 15 min |
| E4-M1 | 90 | 3 720 | 4 | 50 | 71 | **+27 %** | déontologie 20 min |
| E4-M2 | 90 | 3 958 | 4 | 51 | 72 | **+25 %** (limite) | |
| E4-M3 | 90 | 4 144 | 5 | 56 | 81 | +12 % | |
| E4-M4 | 90 | 3 887 | 5 | 54 | 79 | +13 % | |
| E4-M5 | 90 | 3 730 | 5 | 54 | 79 | +14 % | déontologie 25 min |

Lecture : sur la borne basse, les 21 modules dépassent de 40 % à plus de 100 %. Sur la borne haute, 4 modules sortent du seuil de 25 % et un est à la limite. Les durées de leçon (7 à 12 min) correspondent à 450 à 1 240 mots, soit 2 à 6 minutes de lecture pure : elles ne tiennent que si l'exercice de chaque leçon est compté dedans.

## 4. Répartition des bonnes réponses et biais de longueur

Questions à réponse unique seulement. Seuil du cahier : 20 % à 30 % par lettre. Hasard attendu pour la bonne réponse la plus longue : 25 %.

| Module | Q | A | B | C | D | Multiples | Bonne réponse la plus longue | Difficultés 1 / 2 / 3 |
|---|---|---|---|---|---|---|---|---|
| E1-M1 | 16 | 3 | 4 | 3 | **5 (33 %)** | 1 | 7/15 (47 %) | 6 / 9 / 1 |
| E1-M2 | 18 | 4 | 5 | 4 | 4 | 1 | 6/17 (35 %) | 5 / 11 / 2 |
| E1-M3 | 18 | 4 | 4 | **5 (31 %)** | **3 (19 %)** | 2 | **9/16 (56 %)** | 7 / 9 / 2 |
| E2-M1 | 16 | 3 | 4 | 4 | 3 | 2 | 6/14 (43 %) | 5 / 8 / 1 |
| E2-M2 | 18 | 4 | 4 | 4 | 4 | 2 | 7/16 (44 %) | 3 / 10 / 3 |
| E2-M3 | 18 | 4 | 4 | 4 | 4 | 2 | 7/16 (44 %) | 3 / 10 / 3 |
| E2-M4 | 18 | 5 | 5 | 4 | 4 | 0 | **9/18 (50 %)** | 4 / 14 / **0** |
| E2-M5 | 18 | 5 | 4 | 5 | 4 | 0 | 5/18 (28 %) | 5 / 13 / **0** |
| E2-M6 | 18 | 5 | 5 | 4 | 4 | 0 | 4/18 (22 %) | 6 / 12 / **0** |
| E2-M7 | 14 | 3 | 4 | 3 | 4 | 0 | 4/14 (29 %) | 5 / 9 / **0** |
| E3-M1 | 15 | 4 | 4 | 4 | 3 | 0 | 1/15 (7 %) | 7 / 8 / **0** |
| E3-M2 | 15 | **5 (33 %)** | 3 | 3 | 4 | 0 | 2/15 (13 %) | 7 / 8 / **0** |
| E3-M3 | 15 | 4 | 3 | 4 | 4 | 0 | 4/15 (27 %) | 7 / 8 / **0** |
| E3-M4 | 15 | 4 | 4 | 3 | 4 | 0 | 4/15 (27 %) | 7 / 8 / **0** |
| E3-M5 | 15 | 4 | 4 | 3 | 4 | 0 | 3/15 (20 %) | 8 / 7 / **0** |
| E3-M6 | 18 | 5 | 4 | 5 | 4 | 0 | 8/18 (44 %) | 7 / 11 / **0** |
| E4-M1 | 16 | 4 | 4 | 4 | 4 | 0 | **8/16 (50 %)** | 5 / 10 / 1 |
| E4-M2 | 16 | 4 | 4 | 4 | 4 | 0 | 6/16 (38 %) | 4 / 11 / 1 |
| E4-M3 | 16 | 4 | 4 | 4 | 4 | 0 | 5/16 (31 %) | 4 / 11 / 1 |
| E4-M4 | 16 | 4 | 4 | 4 | 4 | 0 | 7/16 (44 %) | 3 / 9 / 4 |
| E4-M5 | 16 | 4 | 4 | 4 | 4 | 0 | **10/16 (62 %)** | 5 / 8 / 3 |

Les modules E3-M1 à E3-M5 ont un biais inverse (la bonne réponse est rarement la plus longue, 7 % à 27 %) : sans gravité, mais la longueur reste un indice, dans l'autre sens.

## 5. Notes pédagogiques

| Module | Note /5 | Justification courte |
|---|---|---|
| E1-M1 | 3,5 (provisoire) | Objectifs et durée corrects. D porte 33 % des réponses, longueur 47 %. Non lu question par question. |
| E1-M2 | 3,5 | Les 8 objectifs sont couverts. Scénarios utiles (attestation expirée, chèque d'un acquéreur). Q11 par cœur, Q16 et Q18 trahies par la longueur, Q12 ambiguë. |
| E1-M3 | 3 | Objectif 8 sans aucune question (Bloquant), longueur 56 %, distracteurs absurdes sur Q2, Q11, Q14, Q17. Bons scénarios Q3, Q8, Q9. |
| E2-M1 | 3,5 (provisoire) | Durée annoncée hors seuil (+32 %), longueur 43 %. |
| E2-M2 | 3 | Questions de cas solides (Q4, Q8, Q14, Q15). Durée déontologie intenable (Bloquant), Q17 hors objectif, plusieurs questions par cœur. |
| E2-M3 | 3,5 | Meilleur module juridique : cas concrets, plusieurs bonnes réponses bien posées. Durée non-discrimination intenable (Bloquant). Q9 trop évidente, Q14 purement mémorielle. |
| E2-M4 | 3,5 | Cas pratiques bons (Q11, Q14), mais 50 % de bonnes réponses les plus longues, aucune question de difficulté 3, niveaux de vigilance non testés. |
| E2-M5 | 4 (provisoire) | Répartition et longueur propres (28 %). Aucune question de difficulté 3. |
| E2-M6 | 3,5 (provisoire) | Répartition et longueur propres (22 %), leçons courtes et régulières. Aucune question de difficulté 3. |
| E2-M7 | 4 (provisoire) | Module d'outil court et cohérent, 14 questions. |
| E3-M1 | 4 | Calculs d'entonnoir clairs, scénarios de terrain, aucun biais de longueur. Q6 et Q14 mémorielles, objectifs 3 et 5 partiellement testés. |
| E3-M2 | 4 (provisoire) | A à 33 %, sinon propre. |
| E3-M3 | 4 (provisoire) | Propre. |
| E3-M4 | 4 (provisoire) | Propre. Mentions de Dunkerque purement géographiques (communes ciblées), sans lien avec l'offre de recrutement. |
| E3-M5 | 4 (provisoire) | Propre. |
| E3-M6 | 3,5 | Bons scénarios de terrain (Q5, Q12, Q14, Q17). Objectif 7 (rédiger un SMS conforme) sans question (Bloquant), terminologie « Code de déontologie » ambiguë. |
| E4-M1 | 3,5 | Couverture complète des 7 objectifs, mais 4 questions sur 16 portent sur l'article 15, longueur 50 %. |
| E4-M2 | 3,5 (provisoire) | Durée à la limite (+25 %). |
| E4-M3 | 4 (provisoire) | Propre. |
| E4-M4 | 4,5 | Meilleur module : calculs exacts, distracteurs de calcul réalistes (moyenne simple, poids maximal), mélange 3/9/4, scénarios sains (pression du vendeur, donnée fausse). |
| E4-M5 | 3,5 | Couverture complète, mais bonne réponse la plus longue 10 fois sur 16 (62 %), distracteurs souvent caricaturaux. |

## 6. Constats

| Id | Gravité | Fichier:ligne | Constat | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|
| P-01 | **Bloquant** | E2-M2 `Fiche programme.md` (`deontologie_minutes: 130`) | Le module annonce 130 min de déontologie. Borne haute de durée totale plausible du module : 103 min (5 351 mots = 27 min de lecture, 7 exercices, quiz). Les 2 h de déontologie exigées ne sont pas tenables avec ce contenu. La durée annoncée engage l'attestation. | Soit allonger réellement le contenu et les exercices, soit annoncer la durée tenable (environ 90 à 100 min) et compléter les 2 h par un autre module. À arbitrer avec le contrôleur ALUR. | Comptage de mots, section 3 | Ouvert, Dépend de Quentin |
| P-02 | **Bloquant** | E2-M3 `Fiche programme.md` (`non_discrimination_minutes: 135`, `duree_minutes: 155`) | 135 min de non-discrimination annoncées pour un module dont la durée totale plausible est de 78 à 111 min. Même en prenant la borne haute, le module ne fait pas les 120 min (2 h) requises. | Allonger le contenu (exercices, cas supplémentaires) ou répartir les 2 h sur deux modules. À arbitrer avec le contrôleur ALUR. | Comptage de mots (6 976 mots, 7 exercices), section 3 | Ouvert, Dépend de Quentin |
| P-03 | **Bloquant** | E1-M3 `Quiz.md` (Q1 à Q18) | L'objectif 8 « demander une adaptation de ton parcours sans détailler ton diagnostic » n'est couvert par aucune question. Q18 porte sur les caractéristiques d'accessibilité, pas sur la démarche de demande d'adaptation. | Ajouter au moins 1 ou 2 questions de cas (demande d'adaptation, ce qu'on n'a pas à justifier). | Matrice E1-M3, section 8 | Ouvert |
| P-04 | **Bloquant** | E3-M6 `Quiz.md` (Q1 à Q18) | L'objectif 7 « rédiger un SMS de confirmation conforme (identification de l'agence, possibilité de refuser) » n'est couvert par aucune question. Q14 teste la réaction à une réponse « ne me contactez plus », pas la rédaction. | Ajouter une question qui présente trois SMS (un conforme, deux non) ou reformuler l'objectif en « reconnaître un SMS conforme ». | Matrice E3-M6, section 8 | E3/E4 : Corrigé (Q19 ajoutée, E3-M6) (autres modules : Ouvert) |
| P-05 | Majeur | Tous modules, `duree_minutes` | Durées annoncées supérieures à ce que le texte permet : sur la borne haute, E2-M1 (+32 %), E2-M2 (+46 %), E2-M3 (+40 %), E4-M1 (+27 %), E4-M2 (+25 %). Sur la borne basse, tous les modules dépassent largement. Les durées de leçon (7 à 12 min) ne tiennent que si l'exercice est compté dedans. | Mesurer le temps réel sur 3 à 5 lecteurs tests avant de figer les durées, puis aligner `duree_minutes`. Rappel : la durée annoncée engage l'attestation. | Section 3 | E3/E4 : Corrigé pour E4-M1 et E4-M2 (90 min ramenées à 75) ; autres modules hors périmètre ; Dépend de Quentin (mesure sur lecteurs tests) (autres modules : Ouvert) |
| P-06 | Majeur | E4-M5 (10/16), E1-M3 (9/16), E2-M4 (9/18), E4-M1 (8/16), plus E1-M1, E2-M1, E2-M2, E2-M3, E3-M6, E4-M4 entre 44 % et 47 % | La bonne réponse est la plus longue ou la plus détaillée beaucoup plus souvent que le hasard (25 %). Un candidat peut réussir en choisissant la phrase la plus longue. Exemples : E1-M2 Q16 et Q18, E1-M3 Q9, Q10, Q14, Q17, E4-M5 Q1, Q4, Q9. | Raccourcir la bonne réponse ou allonger deux distracteurs au même niveau de précision, par exemple en leur ajoutant une justification plausible. | Section 4 | E3/E4 : Corrigé en partie (E4-M1, E4-M5) (autres modules : Ouvert) |
| P-07 | Majeur | E1-M3 Q2, Q11, Q14, Q17 ; E2-M2 Q3, Q10 ; E2-M3 Q9 ; E2-M4 Q6, Q10 ; E4-M5 Q1, Q2, Q16 ; E3-M6 Q12 | Distracteurs absurdes ou caricaturaux (« N'importe laquelle, tant que le client répond », « Vendre des statistiques à des tiers », « Je lui dis que l'autre agence est incompétente »). Le candidat élimine sans connaître la règle. Autres tics : trois propositions « oui, si… » contre un seul « non » (E2-M3 Q12 et Q16, E3-M6 Q6, Q7 et Q17, E2-M2 Q15), absolus « jamais », « toujours » (E4-M4 Q7, E1-M2 Q15, E2-M3 Q15). | Remplacer au moins un distracteur par question par une erreur réelle de débutant, formulée au même niveau de langage que la bonne réponse. | Lecture des 10 quiz | E3/E4 : Corrigé en partie (E4-M5 Q1, Q2) (autres modules : Ouvert) |
| P-08 | Majeur | E3-M6 `Cours.md` L29, L115, L234, L348 ; `Quiz.md` Q15, Q18 ; E4-M1 Q9 et Q10 ; E4-M5 Q1, Q7, Q9, Q15 ; E1-M2 Q9 (« charte ») ; E2-M2 (« Code QGI ») | Un même document interne est appelé tantôt « Code de déontologie », tantôt « Code QGI », tantôt « charte ». Le « Code de déontologie » désigne aussi le décret de 2015, que E2-M2 distingue pourtant explicitement du Code interne. Les articles 13, 15, 17, 18, 19, 29, 33 sont des articles du Code QGI, jamais du décret. L'apprenant ne sait plus ce qui relève de la loi et ce qui relève d'une règle de la maison. | Choisir un seul nom pour le document interne (par exemple « Code QGI », défini en E1-M2) et le répéter partout. Réserver « code de déontologie du décret de 2015 » au texte réglementaire. | Sondage dans `E3 …/M6/Cours.md` L29, L115 (« Règle interne QGI (Code de déontologie, article 17) ») et `E2 …/M2/Cours.md` L23, L56 | E3/E4 : Corrigé pour E3 et E4 (« Code QGI ») (autres modules : Ouvert) |
| P-09 | Majeur | E2-M2 `Quiz.md` Q17 | Question hors objectif (aucun des 8 objectifs ne vise l'article 12), sans situation concrète, très mémorielle (abrogation d'une commission par la loi du 23 novembre 2018), étiquetée difficulté 3 par son obscurité et non par son raisonnement. Voir aussi section 7 (point à faire vérifier). | Supprimer la question ou la remplacer par un cas de litige ou de réclamation, ce qui couvrirait aussi l'objectif 7. | Matrice E2-M2 | Ouvert |
| P-10 | Majeur | E1-M2 `Quiz.md` Q12 | La bonne réponse « Rien : il ne peut pas rédiger d'acte sous signature privée » entre en tension avec l'explication, qui rappelle que la charte autorise en pratique l'agent à rédiger et faire signer des offres d'achat. Un apprenant attentif a deux lectures défendables. | Reformuler l'énoncé (« hors mandats et hors offres d'achat prévues par la charte ») ou remplacer la question par un cas. Voir section 7. | Lecture de la question et de son explication | Ouvert |
| P-11 | Majeur | Quiz E2-M4 (O3, O7, O4), E2-M2 (O6, O7), E2-M3 (O1, O2), E1-M3 (O5, O6), E3-M1 (O3, O5), E4-M4 (O1, O5) | Objectifs seulement partiellement testés. Le plus important : E2-M4 objectif 3 (choisir le niveau de vigilance simplifiée, constante, complémentaire, renforcée) n'a aucune question sur les quatre niveaux, seulement sur les personnes politiquement exposées ; l'objectif 7 (sanctions) n'a pas de question ; l'objectif 4 (trois signaux dans chaque cas) n'a qu'un cas (Q11). | Ajouter 1 à 2 questions par objectif partiel ; pour E2-M4, une question de choix du niveau de vigilance en situation et une sur les sanctions. | Matrices section 8 | Ouvert |
| P-12 | Mineur | 10 modules (E2-M4 à E2-M7 et E3-M1 à E3-M6) | Aucune question de difficulté 3. Le cahier demande un mélange 1, 2, 3. | Étiqueter honnêtement ou ajouter 2 questions de raisonnement (cas à deux règles qui s'opposent). | Section 4 | E3/E4 : Corrigé en partie (E3-M6 Q19) (autres modules : Ouvert) |
| P-13 | Mineur | E1-M2 Q15, E1-M3 Q14, E4-M1 Q16, E4-M4 Q11, E4-M5 Q5 et Q14 | Difficulté 3 mal étiquetée : question résoluble par élimination (E1-M3 Q14, E4-M1 Q16) ou simple multiplication (E4-M4 Q11, E4-M5 Q14). À l'inverse, E2-M3 Q14 (qui prononce l'amende et son plafond) est étiquetée 3 pour de la pure mémoire. | Réétiqueter. | Lecture des quiz | E3/E4 : Corrigé pour E4 (autres modules : Ouvert) |
| P-14 | Mineur | E2-M2 Q1, Q3, Q10 ; E1-M2 Q11 ; E1-M3 Q15 et Q16 ; E2-M3 Q5 et Q14 ; E3-M1 Q6 et Q14 ; E2-M4 Q17 | Questions de mémoire (numéro de décret, valeurs, peines, date, numéro de téléphone, jour de la semaine) alors que le cahier demande des situations concrètes. | En garder une par module au maximum ; transformer les autres en cas (par exemple « que dis-tu à ce client ? »). | Lecture des quiz | Ouvert |
| P-15 | Mineur | E1-M1 (D 33 %), E1-M3 (C 31 %, D 19 %), E3-M2 (A 33 %) | Répartition hors de la plage 20 % à 30 %. | Permuter 1 bonne réponse. | Section 4 | E3/E4 : Corrigé pour E3-M2 (autres modules : Ouvert) |
| P-16 | Mineur | E1-M3 Q1 et Q18 | Deux questions à trois bonnes réponses ; le cahier décrit les questions à plusieurs réponses avec 2 bonnes. Q18 contient aussi un distracteur involontairement absurde (« vidéos sans transcription »). | Passer à deux bonnes réponses ou documenter l'exception. | Cahier section 5 | Ouvert |
| P-17 | Mineur | E3-M1 à E3-M5 | Banques de 15 questions (cible 16 à 20) et cours de 3 007 à 3 050 mots, juste au minimum de 3 000. | Ajouter 1 à 2 questions par module ; vérifier qu'aucun remplissage ne sert à atteindre le seuil. | Lint et comptage | Ouvert |
| P-18 | Mineur | E2-M2 Q18 ; E1-M2 Q8 ; E2-M3 Q3 ; E3-M6 Q8 et Q10 | Énoncés fautifs ou lourds : « lesquelles fais-tu partie de la méthode » (E2-M2 Q18), « Que dis-tu de la règle interne QGI ? » (E1-M2 Q8), énoncés négatifs (« ne figure pas », « ne permet pas », « ne figure jamais »). | Reformuler à la forme affirmative. | Lecture | Ouvert |
| P-19 | Mineur | Doublons entre questions et modules | Mêmes points testés plusieurs fois : données de clients et IA (E1-M3 Q10, E2-M2 Q12, E3-M6 Q16), consentement et appel suite à une demande (E3-M1 Q5, Q6, Q7 et E3-M6 Q5, Q6, Q7), promesse de délai (E4-M4 Q13, E4-M5 Q8), article 15 (E4-M1 Q9, Q10, Q11, Q16 : 4 questions sur 16), concurrent (E4-M1 Q11, E4-M5 Q7, E2-M2 Q16). | Garder une version par point par étape. | Lecture | E3/E4 : Corrigé en partie (E4-M1 Q9) (autres modules : Ouvert) |
| P-20 | Mineur | E4-M4 Q2 et Q16 | L'énoncé cite un identifiant technique d'écran (« aavr-total ») et la bonne réponse dépend de la description de l'outil, sans capture. Risque : décrire un écran qui évoluera ou qui est mal restitué. | Supprimer l'identifiant, et poser un marqueur `[À COMPLÉTER avec captures : …]` si l'écran est montré. | Quiz E4-M4 | E3/E4 : Corrigé (identifiant retiré, captures à fournir : Dépend de Quentin) (autres modules : Ouvert, Dépend de Quentin) |
| P-21 | Mineur | E2-M4 et E2-M3 `Fiche de rappel.md` (532 et 503 mots) | Fiches de rappel supérieures à une page. | Resserrer à environ 400 mots. | Comptage | Ouvert |
| P-22 | Mineur | Wikilinks `[[E2-M2]]`, `[[E2-M5]]`, `[[M5 Données personnelles prospection et démarchage]]` (E3-M6 `Cours.md` L17, E2-M4 `Cours.md` L423, E2-M6 L81, E2-M7 L14) ; E3-M6 `Sources et points à vérifier.md` L46 | Liens vers des notes qui n'existent pas sous ce nom. Une note dit que E2-M2 et E2-M5 « n'existent pas encore », ce qui est périmé. | Pointer vers `[[Cours]]` du module concerné par chemin, supprimer la phrase périmée. | Recherche de liens | E3/E4 : Corrigé pour E3-M6 (autres modules : Ouvert) |
| P-23 | Suggestion | E4-M5 Q2 | « Pourquoi présenter la méthode avant le chiffre ? » est une opinion (« pour mieux l'accepter »), pas une règle. | La remplacer par un cas où l'ordre change la réaction du vendeur. | Lecture | E3/E4 : Corrigé (autres modules : Ouvert) |

## 7. Doutes juridiques signalés sans trancher (pour le contrôleur juridique)

- E2-M2 Q17 : affirmation sur l'abrogation par la loi du 23 novembre 2018 du régime disciplinaire visé à l'article 12 du code.
- E2-M3 Q3 : liste des critères de l'article 225-1 (« travailleur indépendant » absent). Q4, Q11, Q17 citent des décisions du Défenseur des droits (n° 2017-056, 2023-079, 2018-212, 2024-095) à retrouver.
- E2-M4 : seuil de 10 000 € de loyer mensuel (Q1), seuil de détention de 25 % (« plus de 25 % » ou « au moins 25 % », Q5), Kbis de moins de trois mois (Q6), « décret n° 2026-310 du 24 avril 2026 » (Q17).
- E1-M2 Q12 : articulation entre « aucun acte sous signature privée hors mandats » et la pratique des offres d'achat de la charte.
- E3-M6 `Cours.md` L115 : « tu es personnellement responsable de toute amende administrative prononcée contre l'agence, jusqu'à 375 000 € », présenté comme règle interne ; la portée juridique d'une telle clause est à faire confirmer. E3-M6 Q13 (14 jours de rétractation) touche à la zone « mandat signé à domicile », que l'introduction du quiz déclare pourtant exclue.
- E3-M1 Q6 : date du 11 août 2026 pour le consentement préalable au démarchage téléphonique.
- E4-M4 Q10 : base de calcul du taux d'honoraires selon que la charge pèse sur l'acquéreur ou le vendeur (règle de l'outil à confirmer).

## 8. Matrices objectifs, leçons, questions (10 modules en analyse complète)

La colonne leçon reprend les renvois des explications quand ils existent.

**E1-M2** (8 objectifs, 18 questions)

| Objectif | Leçon | Questions | Couverture |
|---|---|---|---|
| O1 statut, obligations personnelles | 1.2.1 | Q1, Q2, Q3 | Oui |
| O2 carte et attestation | 1.2.2 | Q4, Q5, Q6 | Oui |
| O3 formation continue, justificatifs | 1.2.2 | Q7, Q8 | Oui |
| O4 contrat, avenant, charte, sanctions | 1.2.3 | Q9, Q17 | Oui |
| O5 ce que tu peux et ne peux pas faire | 1.2.4 | Q12, Q13 | Oui |
| O6 argent d'un client | 1.2.4 | Q10 | Oui |
| O7 non-salariat, consigne incompatible | 1.2.5 | Q14, Q15 | Oui |
| O8 formation et habilitation | 1.2.5 | Q16 | Oui |
| Hors objectif | | Q11 (peine pénale), Q18 (mention du statut) | |

Trois meilleures : Q6 (attestation expirée, scénario complet), Q10 (chèque de 2 000 €), Q14 (consigne d'indépendance). Trois pires : Q11 (par cœur, D absurde), Q16 (D est la plus longue, A à C absurdes), Q12 (ambiguïté avec l'explication).

**E1-M3** (8 objectifs, 18 questions)

| Objectif | Questions | Couverture |
|---|---|---|
| O1 données collectées et finalités | Q1, Q2 | Oui |
| O2 droits, délai, CNIL | Q4, Q5, Q6 | Oui |
| O3 limites de l'effacement, rectification | Q3, Q7 | Oui |
| O4 sécurité du compte, hameçonnage | Q8, Q9, Q10, Q11 | Oui |
| O5 règlement intérieur (« retrouver le tien ») | Q12 | Partielle |
| O6 réclamation ou signalement (« déposer ») | Q13 | Partielle |
| O7 harcèlement, discrimination, numéros | Q14, Q15, Q16, Q17 | Oui |
| O8 demande d'adaptation | **aucune** | **Non (Bloquant P-03)** |
| Hors objectif | Q18 (accessibilité) | |

Meilleures : Q3 (journal à rectifier), Q8 (lien partagé), Q9 (hameçonnage). Pires : Q11 (trois propositions absurdes), Q14 (étiquetée 3, C nettement la plus longue), Q17 (D la plus longue, trois absurdes).

**E2-M2** (8 objectifs, 18 questions)

| Objectif | Leçon | Questions | Couverture |
|---|---|---|---|
| O1 principes du code, décret et Code QGI | 2.2.1, 2.2.2 | Q1, Q2, Q3, Q6 | Oui |
| O2 refuser acte frauduleux, hors compétence | 2.2.2 | Q4, Q5 | Oui |
| O3 informer, avis de valeur et expertise | 2.2.3, 2.2.7 | Q7, Q8, Q9 | Oui |
| O4 confidentialité, exceptions | 2.2.4 | Q10, Q11, Q12 | Oui |
| O5 conflits d'intérêts | 2.2.5 | Q14, Q15 | Oui |
| O6 transmettre les offres, rendre compte | 2.2.5 | Q13 | Partielle (« rendre compte » absent) |
| O7 réclamation, confraternité | 2.2.6 | Q16 | Partielle (« réclamation » absente) |
| O8 méthode des quatre questions | 2.2.7 | Q18 | Oui |
| Hors objectif | | Q17 | |

Meilleures : Q8 (pression d'un vendeur, option B plausible), Q9 (humidité cachée), Q14 (conflit d'intérêts). Pires : Q17 (hors objectif, obscure), Q3 (valeurs par cœur, distracteurs absurdes), Q18 (énoncé fautif, B et C absurdes).

**E2-M3** (8 objectifs, 18 questions)

| Objectif | Leçon | Questions | Couverture |
|---|---|---|---|
| O1 définition et dix critères | 2.3.1 | Q1, Q2, Q3 | Partielle (« dix critères » non testés) |
| O2 directe, indirecte, harcèlement, injonction | 2.3.1, 2.3.4, 2.3.6 | Q4, Q16, Q17 | Partielle (harcèlement discriminatoire absent) |
| O3 sanctions, charge de la preuve | 2.3.2 | Q5, Q6, Q7, Q8 | Oui |
| O4 annonce et premier contact | 2.3.3 | Q9 | Oui |
| O5 pièces autorisées et cas particuliers | 2.3.4 | Q10, Q11, Q12, Q13, Q14, Q15 | Oui |
| O6 sélection identique et refus motivé | 2.3.5 | Q18 | Oui |
| O7 propriétaire qui demande de discriminer | 2.3.6 | Q16, Q17 | Oui |
| O8 huit cas pratiques | | Q2, Q4, Q11, Q13, Q16 | Oui |

Meilleures : Q4 (revenus non salariés et handicap), Q11 (titre de séjour), Q16 (consigne du propriétaire). Pires : Q9 (trois annonces ouvertement discriminatoires), Q14 (double question de mémoire étiquetée 3), Q3 (négation et critère à vérifier).

**E2-M4** (8 objectifs, 18 questions)

| Objectif | Questions | Couverture |
|---|---|---|
| O1 champ d'application, seuil de loyer | Q1, Q2 | Oui |
| O2 identification, bénéficiaire effectif, 25 % | Q3, Q4, Q5, Q6, Q7 | Oui |
| O3 niveau de vigilance, PPE, pays à risque | Q8, Q9 | Partielle (quatre niveaux et pays à risque absents) |
| O4 trois signaux d'alerte par cas | Q11 | Partielle (un seul cas) |
| O5 alerte interne, Tracfin | Q10, Q12, Q13, Q15 | Oui |
| O6 interdiction d'informer | Q14 | Oui |
| O7 conservation, gel, sanctions | Q16, Q18 | Partielle (sanctions absentes) |
| O8 formation LCB-FT | Q17 | Oui |

Meilleures : Q11 (acquéreur de 22 ans), Q14 (quatre réponses de même longueur), Q5 (SCI à 45, 35 et 20 %). Pires : Q17 (décret à vérifier, B de loin la plus longue), Q10 (A la plus longue, C absurde), Q6 (trois absurdes).

**E3-M1** (6 objectifs, 15 questions)

| Objectif | Questions | Couverture |
|---|---|---|
| O1 chemin contact, mandat, vente, rémunération | Q1 | Oui |
| O2 taux de passage, étape clé | Q2, Q3 | Oui |
| O3 quatre contraintes de départ | Q5, Q14 | Partielle |
| O4 numéro d'une annonce de particulier | Q5 | Oui |
| O5 huit actions et trois familles | Q8 | Partielle |
| O6 CRM, premier contact, secteurs, confidentialité | Q9, Q10, Q11, Q12, Q15 | Oui |
| Hors objectif | Q4 (mesure), Q6 (date), Q7, Q13 | |

Meilleures : Q2 (calcul vérifié), Q11 (collègue déjà en contact), Q15 (repas entre amis). Pires : Q6 (date par cœur, doublon avec E3-M6), Q14 (jour de la semaine), Q12 (réponse « par courtoisie » floue).

**E3-M6** (7 objectifs, 18 questions)

| Objectif | Questions | Couverture |
|---|---|---|
| O1 canal autorisé selon la personne | Q5, Q6, Q17 | Oui |
| O2 conditions du consentement téléphonique | Q1, Q2, Q3, Q4, Q8 | Oui |
| O3 téléphone, SMS, courrier, boîtage | Q7, Q9, Q11 | Oui |
| O4 Stop Pub, carte DPE | Q9, Q10 | Oui |
| O5 réagir à un refus | Q12, Q14 | Oui |
| O6 articles du code appliqués | Q15, Q18, Q16 | Oui |
| O7 rédiger un SMS de confirmation conforme | **aucune** | **Non (Bloquant P-04)** |
| Hors objectif | Q13 (rétractation à domicile) | |

Meilleures : Q5 (demande d'estimation), Q14 (SMS « ne me contactez plus »), Q17 (carte scannée). Pires : Q15 et Q18 (confusion Code de déontologie, voir P-08), Q13 (hors objectif, zone déclarée à vérifier).

**E4-M1** (7 objectifs, 16 questions)

| Objectif | Questions | Couverture |
|---|---|---|
| O1 valeur, prix, estimation, avis, expertise | Q1, Q2, Q3 | Oui |
| O2 ce que la loi encadre, gratuité | Q3, Q4 | Oui |
| O3 obligation de moyens, protections | Q6, Q7, Q8 | Oui |
| O4 article 15 | Q9, Q10, Q16 | Oui |
| O5 vendeur qui cite une estimation plus haute | Q11, Q12, Q13 | Oui |
| O6 contenu minimal, trois couches de dossier | Q14 | Oui |
| O7 actualiser un avis ancien | Q15 | Oui |

Meilleures : Q4 (qui engage l'avis), Q11 (pression de concurrent), Q15 (avis de six semaines). Pires : Q16 (étiquetée 3, résolue par élimination), Q10 (trois absurdes, doublon de Q9), Q9 (nom du Code ambigu, distracteurs B et C hors sujet).

**E4-M4** (7 objectifs, 16 questions)

| Objectif | Leçon | Questions | Couverture |
|---|---|---|---|
| O1 sept étapes, ajustements | 4.4.1 | Q1 | Partielle (étapes non testées) |
| O2 lire les lignes de La Loupe | 4.4.2 | Q2, Q3, Q4, Q16 | Oui |
| O3 synthèse pondérée | 4.4.2 | Q5, Q6 | Oui |
| O4 comparables et poids | 4.4.3 | Q7, Q8, Q9 | Oui |
| O5 fourchette, trois prix | 4.4.4 | Q15 | Partielle (trois prix absents) |
| O6 honoraires inclus, net vendeur | 4.4.4 | Q10, Q11, Q12, Q13 | Oui |
| O7 contrôle des données | 4.4.5 | Q14 | Oui |

Meilleures : Q5 et Q6 (calculs corrects, distracteurs réalistes), Q8 (pression sur les poids). Pires : Q2 (identifiant technique d'écran), Q7 (distracteurs absolus), Q16 (dépend de la description de l'outil).

**E4-M5** (7 objectifs, 16 questions)

| Objectif | Leçon | Questions | Couverture |
|---|---|---|---|
| O1 préparer, conversion de prix | 4.5.5 | Q14 | Oui |
| O2 ordre de présentation | 4.5.2 | Q2, Q10 | Oui |
| O3 avis écrit conforme | 4.5.2 | Q1 | Oui |
| O4 justifier un prix | 4.5.3 | Q3 | Oui |
| O5 vendeur qui veut plus | 4.5.3 | Q4, Q7, Q5 | Oui |
| O6 promesses et pratiques à éviter | 4.5.4 | Q8, Q9, Q11 | Oui |
| O7 compte rendu, lien avec le mandat | 4.5.5 | Q12, Q6, Q13, Q16 | Oui |
| Hors objectif | | Q15 (confidentialité) | |

Meilleures : Q4 (cas Mme Régnier), Q9 (collègue qui gonfle de 15 000 €), Q11 (présentation sélective). Pires : Q1 (D la plus longue, A à C absurdes), Q2 (opinion), Q6 (double question).

## 9. Ce qui a été vérifié et ne donne lieu à aucun constat

- Linter : 0 erreur, 0 avertissement sur E1 à E4.
- Nombre d'objectifs : 5 à 8 par module, tous formulés « tu es capable de + verbe observable ».
- Banque de questions : 14 à 18, aucune question ne cite un marqueur `[À VÉRIFIER]` (recherche automatique, 0 occurrence).
- Leçons de 7 à 12 minutes annoncées, 3 à 7 leçons par module (3 pour le tutoriel d'outil E2-M7, autorisé).
- Tirets longs et demi-cadratins : 0. Constructions « Ce n'est pas X, c'est Y » et « Je ne fais pas X, je fais Y » : 0 sur Cours, Fiches de rappel et Quiz.
- « Toutes les réponses » ou « aucune des réponses » : 0.
- Données réelles : aucune relevée dans les quiz lus (noms fictifs : Lenoir, Lefèbvre, Marchand, Garnier, Berthelot, Régnier). Les mentions de Dunkerque (E3-M4) sont géographiques, pas des avantages de recrutement.
- Calculs des quiz E4-M4 et E4-M5 : exacts.
- Inclusion : exemples de discrimination (E2-M3 Q9, Q16) présentés comme contre-exemples avec la bonne conduite ; pas de stéréotype relevé dans les cas lus.

---

## Journal du correcteur (21/12/2026), périmètre E3 et E4

Seuls E3 et E4 ont été traités ici ; les statuts des constats portant aussi sur E1 et E2 sont donnés « pour E3/E4 », les autres modules restent à la charge de leur correcteur.

- P-04 : question Q19 ajoutée (reconnaître un SMS conforme, difficulté 3) et Q20 (quatre appels) ; banque E3-M6 à 20 questions, répartition 5/5/5/5. Objectif 7 reformulé « reconnaître et rédiger ».
- P-05 : `duree_minutes` E4-M1 et E4-M2 ramenées de 90 à 75 (bornes hautes 71 et 72 min). Durée attestée jamais gonflée. À confirmer sur 3 à 5 lecteurs tests (Dépend de Quentin).
- P-06, P-07 : E4-M1 (Q3, Q4, Q7, Q11, Q16) et E4-M5 (Q1, Q2, Q3, Q4, Q8, Q13) : bonne réponse raccourcie, distracteurs allongés ou rendus plausibles. E3-M6 Q12 non retouchée.
- P-08 : « Code de déontologie » remplacé par « Code QGI » dans les 46 fichiers E3 et E4 concernés ; définition rappelée en E4-M1 (à ne pas confondre avec le décret de 2015).
- P-12 : E3-M1 à M5 n'ont toujours aucune question de difficulté 3 (non traité).
- P-13 : E4-M1 Q16, E4-M4 Q11, E4-M5 Q5 et Q14 réétiquetées 2.
- P-15 : E3-M2 Q15 permutée (A 33 % devient 27 %).
- P-19 : E4-M1 Q9 remplacée (loi ou règle interne).
- P-20 : identifiant d'écran retiré de E4-M4 Q2 ; marqueur de capture posé.
- P-22 : wikilinks E3-M6 pointés vers les cours existants de E2.
- P-23 : E4-M5 Q2 remplacée par un cas.
- Non traités (hors gain net ou hors périmètre) : P-11 (objectifs partiels E3-M1, E4-M4), P-14 (questions de mémoire E3-M1 Q6 et Q14), P-17 (banques de 15 questions E3-M1 à M5), P-18 (énoncés négatifs E3-M6 Q8 et Q10).
- Lint E3 et E4 : 0 erreur, 0 avertissement.

## Journal du correcteur E1 et E2 (21/12/2026)

- E1-M1, E1-M3 : P-03 (Bloquant, objectif 8 couvert par Q15 et Q20), P-06, P-07, P-13, P-14, P-15, P-16 corrigés. Durées : M1 75 min, M3 75 min (80 avant). v1.1.
- E1-M2 : P-08, P-12, P-13, P-14, P-18, P-22 corrigés ; Q11 remplacée ; P-10 écarté. 85 min conservées.
- E2-M1 : 75 min (120 avant), E2-M2 : 99 min (150 avant), déontologie 79 min. P-01 corrigé mais le complément pour atteindre 2 h de déontologie reste à arbitrer par Quentin. P-05, P-07, P-08, P-09, P-11, P-14, P-18 corrigés ; P-06 partiel (Q4, Q5, Q16 de M2) ; P-19 écarté.
- E2-M3 : durée 135 min, non-discrimination 120 min après ajout de 5 cas et exercices (hypothèse 200 mots par minute, mesure sur lecteurs tests à faire). P-02, P-05, P-06, P-07, P-11, P-13, P-14, P-18, P-21 corrigés.
- E2-M4 (120 min), E2-M5 (105 min) : P-06, P-07, P-11, P-12, P-14, P-21, P-22 corrigés.
- E2-M6 (105 min), E2-M7 (55 min) : P-05 à P-08, P-12 à P-14, P-18, P-22 corrigés ; objectifs sans question couverts (M6 Q19 et Q20, M7 Q17).
- Preuve : lint E1 et E2, 0 erreur, 0 avertissement.
