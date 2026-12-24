---
type: projet-note
status: rapport
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Audit final de L'Académie QGI : 21/12/2026

Auditeur indépendant (n'a ni rédigé ni corrigé). Méthode : skills `formation-audit-final` et `formation-controle`. Rapports consolidés : [[2026-12-21 alur]], [[2026-12-21 architecture]], [[2026-12-21 ux]], les 6 rapports juridiques (E2-M1 E2-M2, E2-M3, E2-M4 E2-M5, E2-M6 E2-M7 E1-M2, E3 E4 E7, E5 et E6, E8 et E9), les 2 rapports de pédagogie, et les 3 revérifications ([[2026-12-21 reverification E1-E4]], [[2026-12-21 reverification E5-E9]], [[2026-12-21 reverification code et ALUR]]), avec leurs « Journal du correcteur ». Documents lus : [[Décisions et hypothèses]], [[01 Grille de conformité ALUR et NDA]], [[Registre des apports de Quentin]] (régénéré par moi), [[00 Cahier des charges contenu]].

**Limites.** Légifrance et Firecrawl sont indisponibles : je n'ai relu aucun texte de loi sur source officielle, et aucun contrôleur non plus (miroirs codes.droit.org, ANIL, service-public, presse juridique, niveau B ou C). Je n'ai pas relancé les deux builds (démo et `build:prod`) : je reprends l'état annoncé. J'ai relancé moi-même : lint, `npm test`, `npm run test:sql`, `npm run contraste`.

## 1. Verdict global

**Prêt pour la relecture par un juriste et pour un essai fermé avec 1 agent en mode démonstration. Pas prêt pour la mise en service avec de vrais agents, et aucune heure ne peut être présentée comme valable ALUR.**

| Catégorie | Contenu |
|---|---|
| **Prêt** | Les 9 étapes et 53 modules existent (984 questions, 274 009 mots de cours). Lint : 0 erreur, 1 avertissement (E2-M3, 9 leçons). `npm test` 128 sur 128, `test:sql` 78 sur 78, contraste 84 paires et 0 insuffisante (relancés par moi, tous verts). Attaques de sécurité principales fermées (réponses du quiz, élévation de droits, falsification du journal, pulsations en parallèle). Aucune fausse promesse « validé ALUR » trouvée dans le contenu, les écrans et les documents socles. |
| **Prêt sous réserve** | Contenu juridique : plus aucun Bloquant connu ouvert, mais la plupart des règles corrigées sont « à confirmer » (niveau B ou C, Légifrance jamais lu). Durées et heures de non-discrimination et de déontologie : cibles atteintes sur le papier (calcul à 150 mots par minute), jamais mesurées sur de vrais lecteurs. Application : testée sur une base simulée (pglite), jamais sur un vrai projet Supabase. |
| **Bloque la mise en service** | Aucun compte Supabase, Resend ni hébergement. Aucun NDA, aucune convention. Relecture juridique sur Légifrance et par un avocat non faite. 384 éléments « à fournir par Quentin » (contacts, signataire, référent handicap, consignes d'agence, etc.). Quiz : le score exact renvoyé après un échec permet encore de sonder les questions (A-03 résiduel). |

**Rappel à lire en premier : les durées d'heures ALUR ne valent rien sans NDA.** Tant que l'organisme n'a ni numéro de déclaration d'activité ni convention, une heure suivie ici ne valide rien de l'obligation de 14 h par an ou 42 h sur 3 ans, ni des 2 h de déontologie et 2 h de non-discrimination. L'application l'affiche (« heures suivies », filigrane « Non valable », « 0 h validées ALUR »). Les durées annoncées (52,3 h) et soutenues (34,9 h, environ 43 h avec 30 % de temps de réflexion) ne comptent qu'après le NDA, et seulement pour les modules suivis après la déclaration (règle AL-05 : un module commencé avant le NDA reste « non valable » et est à refaire). Le total soutenu (34,9 à 43 h) est proche des 42 h sur 3 ans : zéro marge, et chaque module ne s'attribue qu'une fois.

## 2. Notes par axe (sur 5)

| Axe | Note | Justification chiffrée |
|---|---|---|
| Contenu juridique | **3** | 17 Bloquants et 101 Majeurs relevés dans les 12 rapports sources (comptés par moi), tous traités ou requalifiés ; 0 Bloquant ouvert connu. Mais 479 marqueurs `[À VÉRIFIER]` au registre, 24 corrections « à confirmer » rien qu'en E1 à E4 et 14 en E5 à E9, aucun texte lu sur Légifrance, 3 jurisprudences encore non confirmées (voir §4). Environ 23 500 mots juridiques écrits après les contrôles (E2-M3 et E9-M3) n'ont pas eu de contrôle juridique indépendant (C-02). |
| ALUR et NDA, en l'état | **2** | Aucune heure valable (pas de NDA). Honnête dans les écrans : point positif. |
| ALUR et NDA, après actions de Quentin | **3,5** (provisoire) | Règles d'attestation corrigées et testées (AL-03 à AL-10). Durées : annoncé 52,3 h contre soutenu 34,9 h (écart de 1,5 contre 2 à 3 au départ), non-discrimination 158 min (2,63 h) et déontologie 160 min (2,67 h) au calcul, marge de 23 min sur 2 h 15, sans mesure réelle. Fenêtre de 3 ans et seuil à valider par Quentin. |
| Pédagogie | **3,5** | Quiz à réponse unique sur l'échantillon résolu (environ 55 questions refaites par les contrôleurs, aucune ambiguïté retrouvée hors E5-M9 Q1). Biais de longueur de la bonne réponse corrigé en E3-M6 et E2-M7. Restes : 9 à 10 questions de difficulté 1 sur 19 ou 20 en E7 M1, M2, M3, M5 (P06), objectif E3-M6 « rédiger » mal aligné sur le quiz, durées sans test de lecteur. |
| Architecture et sécurité | **4** | Attaques refaites par la revérification : fuite par `ok` fermée, `attempt_answers` vide pour l'agent, 22 tentatives d'élévation refusées, journal immuable (hors propriétaire de la base), CSP sans script en ligne, 0 réponse dans le dist de production sur 5 321 extraits. Reste : A-03 résiduel (Majeur), jamais testé sur Supabase réel, A-10 assumé. |
| Ergonomie et accessibilité | **4** | Mesure sur 30 écrans, deux thèmes. 0 Bloquant. Contraste de « Verrouillé » 5,97 : 1 clair et 6,38 sombre. Restes : U-07, U-10, U-11, U-12 ouverts ; cibles tactiles et en-tête mobile corrigés en CSS mais non remesurés à 375 px. |
| Complétude du parcours (9 étapes) | **4** | 9 étapes, 53 modules, 4 modules hors formation continue correctement isolés. Manque : 68 à 70 captures, voie B de l'étape 5 non tranchée, éléments propres à QGI absents (méthode « Deviens la REF », circuit de validation des compromis, offre de gestion). |
| Dépendance à Quentin | **1** (très forte) | 384 à fournir, 410 à valider, 479 à vérifier, 70 captures (Registre régénéré par moi). Voir §7. |

## 3. Inventaire

- **Constats par gravité** (12 rapports sources, hors revérifications) : 17 Bloquants, 101 Majeurs, 180 Mineurs, 35 Suggestions, soit 333 constats. Un Bloquant nouveau a été ouvert puis corrigé en revérification (N-01, `verifier-dist.mjs` refusait tout build de production).
- **Statuts** : le gros des Bloquants et Majeurs est « Corrigé » ; 33 mentions « Écarté » ; 92 mentions « Dépend de Quentin » dans les rapports.
- **Contenu** : 53 modules, 984 questions, 274 009 mots. Seed régénéré (hash `60381f29…`, 984 questions) : cohérent avec le lint. La revérification « code et ALUR » citait 962 questions et le hash `04e0a63c…` : elle a donc porté sur un contenu antérieur aux ajouts d'E2-M3 et E9-M3 (22 questions de plus). Les tests du jour sont repassés au vert sur le contenu actuel.
- **Marqueurs** : le lint compte 259 à fournir, 343 à valider, 414 à vérifier, 68 captures ; le Registre compte 384, 410, 479, 70. Deux méthodes de comptage non réconciliées (voir C-08).

## 3 bis. Passage de correction du 22/12/2026 (après cet audit)

Traités : C-01 (le score exact n'est plus renvoyé après un échec), C-02 (contrôle juridique indépendant du contenu neuf : 0 Bloquant, 7 Majeurs corrigés, voir `Contrôles/2026-12-22 juridique contenu neuf E2-M3 E9-M3 ERMES.md`), C-03 et C-04 (marqueurs posés partout), C-05 (22 modules recalculés), C-07 à C-10, C-11 (sauf U-07 non vérifié à l'écran), C-12, C-13 (procédure et fonction d'effacement RGPD). Vérifié le 22/12 : lint 0 erreur et 1 avertissement, 130 tests, 79 tests SQL, contraste 0 défaut, build démo OK. Reste ouvert : texte officiel non lu (Légifrance), durées jamais mesurées sur de vrais lecteurs (C-05), décisions de Quentin (C-06), corrections de ce passage non revérifiées par un second contrôleur. Les tableaux ci-dessous restent l'état du 21/12.

## 4. Constats ouverts, classés (rien n'est réduit au silence)

### Majeurs

| Id | Axe | Constat | Preuve | Propriétaire |
|---|---|---|---|---|
| C-01 | Sécurité, quiz | `correct_count` (score exact) toujours renvoyé après un échec : un agent patient sonde les questions une à une. Plafond de 9 essais par 30 jours ajouté, mais le sondage aboutit sur longue période. Banque fixe, pas de variantes d'énoncés. Contredit en partie la décision « l'agent ne voit pas la bonne réponse après un échec » ([[Décisions et hypothèses]], ligne 17). | `supabase/functions.sql:550` (`'correct_count', v_a.correct_count` renvoyé dans la réponse de résultat) ; revérification code : module validé après 29 tentatives sur 10 jours | Agent (correction), Quentin (valeur du plafond 9 sur 30 jours) |
| C-02 | Juridique | Contenu neuf non contrôlé de façon indépendante : leçons 2.3.8 et 2.3.9 d'E2-M3 (discrimination indirecte, loi 2008-496 art. 1er « version consolidée de 2018, vigueur non relue »), E9-M3 réécrit (9 792 mots, quiz de 32), correction M4-02 (ERMES, arrêté du 23/01/2025, niveau C). Rédigés au « second passage » par le correcteur, sans revérification par un contrôleur autre. | Journal du correcteur de [[2026-12-21 reverification E1-E4]] ; Sources E2-M3 « Second passage » | Agent contrôleur juridique, puis avocat |
| C-03 | Juridique | R-02 déclaré « Corrigé » mais la règle « 2 ans et 30 000 € (art. 16) » reste enseignée sans marqueur à 5 endroits, à partir de sources de niveau C (sites d'avocats, DGCCRF en recherche web). La valeur est plausible, la source officielle n'a jamais été lue. | `Module Mandat de vente/Contenu/M1/Cours.md:139, 154` ; `M1/Quiz.md:33` ; E6-M6 `Cours.md:427, 439` ; E6-M6 `Quiz.md:66` ; E7-M1 `Quiz.md:66` ; journal R-02 : « Niveau C : Légifrance indisponible » | Avocat ou juriste (relecture), agent (marqueur d'ici là) |
| C-04 | Juridique | Jurisprudences non confirmées ou mal attribuées : Cass. 15/05/2015 n° 14-15.993 (solution non confirmée), 19/12/2024 n° 23-12.652 (usage en E7-M4 à confirmer), 07/05/2026 n° 24-10.637 (numéro à contrôler sur Judilibre), 14/11/2019 n° 18-21.971 (contexte mérule, description « titre de propriété non demandé » encore dans E6 M1 et M2 sous marqueur). Arrêté du 9 octobre 2026 et « notice depuis le 18 octobre » introuvables, mais E9-M1 Fiche:46 l'énonce sans réserve. | Revérification E5-E9, tableau « Jurisprudence » et J05 | Avocat ou juriste (Judilibre, Légifrance) |
| C-05 | ALUR | AL-01 et AL-02 : durées corrigées au calcul (150 mots par minute plus 10 min de quiz), jamais mesurées. 49 modules, annoncé 52,3 h. Les modules sans minute thématique « restent à recalculer » (journal). Les minutes de leçon annoncées (34,1 h) dépassent la lecture à 150 mots par minute (26,7 h). Chaque heure ALUR repose sur une mesure indirecte. | Revérification code et ALUR, tableau « Durées » et « Journal du correcteur AL-01, AL-02 » | Agent (recalcul des modules restants), Quentin (test de lecture chronométré par 3 à 5 lecteurs) |
| C-06 | ALUR | Règles ALUR à valider par Quentin, déjà codées : seuil d'attestation (désormais 100 % du temps annoncé), cycle fixe de 3 ans à partir de l'habilitation, module commencé avant le NDA jamais valable, plafond de 9 essais, signataire de l'attestation. Cas non tranché en droit : valeur d'heures faites avant le NDA, NDA obtenu après une formation (`[À VÉRIFIER]`). | AL-03, AL-05, AL-08, AL-09 ; `Décisions et hypothèses.md:28` | Quentin, organisme NDA ou DREETS pour la règle de fond |
| C-07 | Documentation | Documents socles désalignés avec le code : [[Décisions et hypothèses]] ligne 25 et [[01 Grille de conformité ALUR et NDA]] section D (ligne 72) parlent encore de « durée du programme dès 60 % du temps », alors que le défaut est maintenant 100 % (`constantes.js:16`, `schema.sql:51`, `functions.sql:413`) ; Grille A8 dit « 3 ans glissants », le code applique un cycle fixe. Un lecteur qui se fie aux documents se trompe de règle. | Lectures des fichiers cités | Agent |

### Mineurs

| Id | Constat | Preuve | Propriétaire |
|---|---|---|---|
| C-08 | Registre (384, 410, 479, 70) et lint (259, 343, 414, 68) donnent des totaux différents sans explication écrite. Cause probable : le Registre compte aussi les fichiers Sources et Checklists. Non vérifiée. | Sorties de `registre-apports.mjs` et `lint-contenu.mjs` rejouées par moi | Agent |
| C-09 | Deux documents de recherche anciens affirment « vérifié Légifrance » pour l'arrêt 19-17.925 (introuvable) : `Module Mandat de vente/Audit de la formation actuelle.md` et `Recherche juridique - Mandat de vente.md`. Hors parcours des agents, mais une relecture future pourrait les croire. | `grep -rl "19-17.925"` hors Contrôles | Agent (ajouter un bandeau « non retrouvé le 21/12/2026 ») |
| C-10 | Rapports de revérification à statuts internes contradictoires ou périmés : [[2026-12-21 reverification code et ALUR]] (A-08 « Partiel » en titre de ligne, « Corrigé » dans le statut ; AL-02 « Non corrigé » en synthèse, « Corrigé » ensuite) ; [[2026-12-21 reverification E1-E4]] (synthèse : « Non corrigés : 4, introduit une erreur : 1 » alors que le tableau les marque corrigés au second passage). | Lecture des tableaux de synthèse | Agent (mise à jour des synthèses) |
| C-11 | UX : U-07 (avertissement « Non valable » absent sous « Module validé »), U-10 (thème sombre par défaut), U-11 et U-12 (tabulation, `aria-modal`) ouverts ; U-03 sans message sous le bouton inactif ; U-08 et U-09 corrigés en CSS mais non remesurés à 375 px. | [[2026-12-21 ux]], journal du correcteur | Agent (U-07, U-11, U-12, remesure), Quentin (U-10) |
| C-12 | Pédagogie : P06 (trop de questions de difficulté 1 en E7), objectif « rédiger » d'E3-M6 à reformuler en « reconnaître », 22 avertissements « leçon sous 5 min » en E7 (réduits depuis : lint actuel à 1 avertissement). | Revérification E5-E9 (P04 à P06), revérification E1-E4 (P-04) | Agent |
| C-13 | Sécurité : A-10 (propriétaire de la base peut désactiver les déclencheurs, assumé), A-12 écarté (aucune durée minimale de réponse), A-07 (IP prise dans `x-forwarded-for` sans `cf-connecting-ip`), A-15 (aucune procédure d'effacement RGPD). | [[2026-12-21 architecture]] | Agent ; Quentin pour la procédure RGPD |

## 5. Vérification par sondage des affirmations des rapports de correction

Au moins 15 corrections prises dans les journaux et les statuts « Corrigé », revérifiées dans les fichiers ou en exécution. 22 contrôles, dont 5 Bloquants (N-01, A-01, A-03, A-04, AL-02, plus AL-01 en partie).

| # | Correction affirmée (gravité) | Vérifié dans | Résultat |
|---|---|---|---|
| 1 | N-01 (Bloquant) : motif `sb_secret_` remplacé par clé de 20 caractères ou plus | `outils/verifier-dist.mjs:32-52` (`contientSecret`, regex `sb_secret_[A-Za-z0-9_-]{20,}`) | Vrai |
| 2 | A-01 (Bloquant) : `vercel.json` demande `build:prod`, garde-fou refuse la démo avec variables Supabase ou sous hébergeur | `vercel.json` ; `vite.config.js` (appel `raisonsDeRefus`) ; `garde-build.mjs` (liste VERCEL, NETLIFY, etc.) | Vrai |
| 3 | A-02 : `dist/`, `outils/.build/`, `src/data/*.json` ignorés | `Académie QGI/.gitignore` | Vrai |
| 4 | A-03 (Bloquant, partiel) : plafond 9 essais sur 30 jours | `constantes.js:26-27` ; `functions.sql:190, 861-869` (`QUOTA_ATTEINT`) | Vrai ; reste ouvert (C-01) : `correct_count` toujours renvoyé (`functions.sql:550`) |
| 5 | A-04 (Bloquant) : minuteur unique par agent `profiles.last_beat_at` | `functions.sql:750-756` | Vrai |
| 6 | A-06 : CSP sans `unsafe-inline` pour les scripts, `theme.js` externe | `vercel.json` (`script-src 'self'`) ; `index.html:10-11` ; `public/theme.js` | Vrai |
| 7 | A-08 : révocation sur `lesson_time` pour `service_role` | `schema.sql:593` | Vrai |
| 8 | U-03 : opacité des boutons inactifs à 0,8 | `app.css:51` | Vrai |
| 9 | AL-03 : seuil d'attestation à 100 % par défaut | `constantes.js:16`, `schema.sql:51`, `functions.sql:413-414` (attesté = durée du programme si temps suivi atteint 100 %, sinon temps suivi) | Vrai (mais Décisions et Grille disent encore 60 %, C-07) |
| 10 | AL-05 : validité jugée à la première leçon ouverte | `functions.sql:415-418` (`v_from` = min des `first_at`) | Vrai |
| 11 | AL-06 : plafond unique de 30 minutes pour les quiz du module | `functions.sql:407-408` (`least(..., 1800)`) | Vrai |
| 12 | AL-09 : signataire configurable, marqueur « À FOURNIR » | `functions.sql:446-448` | Vrai |
| 13 | AL-02 (Bloquant) : E2-M3 à 102 min de non-discrimination, E9-M3 à 46 min | `E2-M3/Fiche programme.md:9-12` (102 min) ; `E9-M3/Fiche programme.md:9-12` (75 min dont 46 de non-discrimination, 3 de déontologie) ; 9 792 mots E9-M3 écrits dans la fiche | Vrai sur les fiches ; la mesure est un calcul, pas un test de lecteur (C-05) |
| 14 | AL-01 : durées recalculées (E2-M2 52, E2-M4 61, E4-M1 37) | Fiches programme : 52, 61, 37 min | Vrai |
| 15 | R-01 : numéro 19-17.925 retiré des cours et quiz E5 | `grep` sur tout `Parcours/` et `Module Mandat de vente/Contenu/` | Vrai pour cours, quiz, fiches et Sources (seulement mentions « retirée »). Faux pour deux anciens documents de recherche (C-09) |
| 16 | R-02 : « art. 16, 2 ans et 30 000 € » corrigé et propagé | M1 Cours:139, 154 ; M1 Quiz:33 ; E6-M6 Cours:427, 439 ; Quiz:66 ; E7-M1 Quiz:66 | **Écart** : la règle est maintenue sans marqueur, sources de niveau C (C-03). Le journal parle de « texte confirmé » |
| 17 | R-03 : « texte intégral lu » retiré pour 18-21.971 | E6 M1 `Cours.md:54`, M2 `Cours.md:36` | Vrai (« texte intégral non lu » et formule non enseignée) ; la description des faits reste tirée de résumés (C-04) |
| 18 | E7 M2 : « prix seul » supprimé, mention de la charge exigée | `E7 M2/Cours.md:158` | Vrai |
| 19 | Offre de prêt : acceptation à 10 jours, exemple reçu le lundi 19/04/2027 | `E6 M1 Cours.md` ; calendrier recalculé par moi : 19/04/2027 est un lundi, acceptation à partir du 30/04 | Vrai |
| 20 | M9 Q2 et Q18 : dates (14/12/2026 plus 15 jours, 21/04/2027 plus 15 jours, 28/10/2026 plus 14 jours avec férié du 11/11) | Calcul de calendrier par moi : 29/12/2026 ; jeudi 06/05/2027 ; 12/11/2026 | Vrai |
| 21 | AL-04 et AL-07 : « heures suivies » additionnent le temps suivi, avec prorata | Tests SQL (78 sur 78, dont S42) et domaine ; `functions.sql:331` cité par la revérification | Vrai par les tests (relancés par moi) ; non relu ligne à ligne |
| 22 | Lint et tests annoncés : 0 erreur 1 avertissement, 128, 78, 0 défaut de contraste | Relancés par moi : lint 0 erreur et 1 avertissement, 128 sur 128, 78 sur 78, 84 paires et 0 insuffisante | Vrai |

**Écarts à signaler** : #16 (statut « Corrigé » sans marqueur, source C), #15 (résidu dans 2 vieux documents), #9 (documents socles périmés), et la contradiction interne de statuts dans les revérifications (C-10). Aucun écart qui contredit un chiffre de test ou une ligne de code.

**Qualité du contrôle** : aucun défaut non vu trouvé dans les 22 sondages, hors les écarts de propagation ci-dessus. Cause récurrente : une correction faite à un endroit n'est pas propagée à tous les modules qui enseignent la même règle (R-01, R-02, déjà vu par le contrôleur). Risque systémique : les corrections du « second passage » (M4-02, AL-01 partiel, AL-02, P-06, P-08, P-11, JE3-06) n'ont pas été revérifiées par un contrôleur autre que le correcteur, ce que la chaîne exige.

## 6. Risques résiduels principaux

| Risque | Probabilité | Impact |
|---|---|---|
| 1. Une règle de droit enseignée comme certaine est fausse ou périmée (aucune lecture de Légifrance, 479 `[À VÉRIFIER]`, plusieurs jurisprudences et références en suspens) | Moyenne | Élevé (agent mal formé, responsabilité de l'agence) |
| 2. Des heures sont présentées ou imprimées comme valables alors qu'elles ne le sont pas (NDA absent, règle de 3 ans et d'avant NDA non tranchée, durées jamais mesurées) | Faible aujourd'hui (garde-fous testés), moyenne à la mise en service | Élevé (contrôle CCI, DREETS, fausse attestation) |
| 3. Mise en ligne bloquée ou fragile : jamais testée sur un vrai Supabase, build de production vérifié seulement avec des variables factices, quiz sondable à la longue | Moyenne | Moyen (retard, preuve de quiz affaiblie) |

## 7. Plan de correction restant

Périmètres exclusifs, aucun chevauchement de fichiers.

| Ordre | Propriétaire | Tâche | Fichiers |
|---|---|---|---|
| 1 | Agent correcteur code | C-01 : ne renvoyer que « réussi ou non » et les thèmes après un échec ; limite par module sur 7 jours ; variantes d'énoncés (avec accord de Quentin sur les valeurs) | `Académie QGI/supabase/functions.sql`, `src/domain/quiz.js`, `src/api/local/`, `docs/CONTRAT-API.md`, tests |
| 2 | Agent correcteur code | C-11 : U-07, U-11, U-12, U-03 (message), remesure UX à 375 px ; C-13 : A-07 | `Académie QGI/src/ui/`, `src/styles/`, `functions.sql` (A-07 seulement, après l'ordre 1) |
| 3 | Agent contrôleur juridique (autre que le correcteur) | C-02 : contrôle juridique indépendant d'E2-M3 (leçons 2.3.8 et 2.3.9), E9-M3 entier, E2-M4 (ERMES) ; revérification des corrections du second passage | `Parcours/E2…/M3`, `E2…/M4`, `E9 Location/M3` en lecture, rapport seul |
| 4 | Agent correcteur contenu | C-03 : poser le marqueur `[À VÉRIFIER]` sur la peine de l'art. 16 et L. 271-2 partout, jusqu'à relecture ; C-04 : alignement des citations restantes (E9-M1 Fiche:46, E5 M1 « art. 72 et 73 », E7-M4) ; C-09 : bandeaux sur deux documents de recherche | `Module Mandat de vente/Contenu/M1`, `M5`, `M9`, `E6…/M6`, `E7…/M1`, `E9…/M1`, deux notes de recherche |
| 5 | Agent correcteur contenu | C-05 : recalculer `duree_minutes` et minutes thématiques des modules restants avec une seule métrique ; reformuler l'objectif E3-M6 ; C-12 | Fiches programme E1 à E4, E6 à E9 hors fichiers de l'ordre 4 |
| 6 | Agent correcteur documents | C-07 et C-10 : aligner Décisions, Grille (section D, A8) et synthèses des revérifications ; C-08 : expliquer ou réconcilier les comptages du Registre et du lint | `Décisions et hypothèses.md`, `01 Grille…`, rapports de revérification, `outils/registre-apports.mjs` |
| 7 | Quentin (avec 3 à 5 lecteurs) | C-05 : test de lecture chronométré | Deux modules longs en premier : E2-M3, E9-M3 |
| 8 | Avocat ou juriste | C-02, C-03, C-04 : relecture sur Légifrance et Judilibre des règles listées ; Q6 de la grille (requalification du contrat d'agent commercial par une formation obligatoire) ; clause « l'agent supporte l'amende », estimation facturée, offres d'achat rédigées par les conseillers, art. 78 du décret de 1972 | Liste des 10 points du rapport de revérification E1-E4 et des 8 points de celui d'E5-E9 |
| 9 | Organisme NDA, DREETS ou CCI | C-06 : règle sur les heures antérieures au NDA, fenêtre de 3 ans, valeur de l'attestation d'une formation interne | Questions à poser, pas de fichier |

## 8. Actions de Quentin, par urgence et par déblocage

Chaque ligne renvoie au [[Registre des apports de Quentin]] (section indiquée). Temps estimés, à titre indicatif.

| Ordre | Action | Débloque | Temps | Registre |
|---|---|---|---|---|
| 1 | **Valider ou corriger les décisions de conception** de [[Décisions et hypothèses]] (validation par module, quiz 10 sur 14 à 80 %, politique de correction, seuil d'attestation à 100 %, plafond de 9 essais par 30 jours, cycle de 3 ans, module commencé avant le NDA, conservation 6 ans, gratuit ou payant, voie B de l'étape 5) | Tout le reste : les correcteurs ne peuvent pas avancer sur C-01, C-06 sans ces réponses | 1 h 30 | 🟠 À VALIDER |
| 2 | **Relecture juridique** : trouver un avocat ou la garantie financière avec accès à Légifrance, lui remettre le [[Registre des apports de Quentin]] (479 `[À VÉRIFIER]`) en commençant par les 10 points de [[2026-12-21 reverification E1-E4]] et les 8 de [[2026-12-21 reverification E5-E9]] | Risque 1, diffusion du contenu | 1 h pour le brief, délai externe | 🟡 À VÉRIFIER |
| 3 | **Créer le compte Supabase** (projet, base, authentification par lien magique) puis **Resend** (envoi des liens de connexion, domaine d'expédition) et **l'hébergement** (Vercel avec `build:prod`) avec un sous-domaine. Suivre `Académie QGI/docs/DEPLOIEMENT.md` et `docs/A-FOURNIR-APPLICATION.md` | Essai réel de l'application (aujourd'hui jamais testée hors base simulée), tests des liens magiques | 2 h 30 | 🔴 À FOURNIR (application) |
| 4 | **Fournir ce qui rend les modules utilisables** : contact et délai de l'assistance, référent handicap, canal de signalement et de réclamation, responsable des données et prestataires, signataire des attestations (nom et qualité), consignes de l'agence (agent qui n'a pas fini l'étape 5, règlement par un acquéreur ou locataire, offres rédigées par les conseillers, rétrocommissions) | Version utilisable des modules E1 et suivants, attestation complète | 3 à 4 h | 🔴 À FOURNIR (384) |
| 5 | **Fournir vos méthodes** : « Deviens la REF » parties 1 et 2, méthode d'estimation, circuit de validation d'un compromis, offre de gestion, zone tendue de Dunkerque (simulateur officiel) | Remplace les trames proposées par GÉRARD (Décisions, section Contenu) | Sessions vocales de 3 à 4 h | 🔴 À FOURNIR |
| 6 | **NDA et convention** : première convention de formation signée avec un tiers (entreprise de l'agent), puis déclaration d'activité sur MAF auprès du SRC de la DREETS Hauts-de-France (parcours dans [[Parcours d'obtention du NDA]]), CV de Quentin et Lydie, règlement intérieur validé, avis de l'avocat sur la requalification du contrat d'agent commercial (Q6), questions à la CCI sur le contrôle des attestations (Q8) | Seule étape qui rend une heure valable ALUR (rappel §1) | Plusieurs semaines, 3 à 5 h de votre temps | Grille section C : Q1 à Q10 |
| 7 | **Tests de lecture chronométrés** (3 à 5 lecteurs, commencer par E2-M3 et E9-M3) | Mesure réelle des heures de non-discrimination et de déontologie (C-05) | 2 h plus la disponibilité des lecteurs | Plan §7, ordre 7 |
| 8 | **Insérer les captures d'écran** des outils (Apimo, La Loupe, Canva, Modelo) | Modules de tutoriel d'outil complets | 2 à 3 h | 🖼️ CAPTURES (70) |
| 9 | **Choix d'ergonomie** : thème par défaut (U-10), recharger Firecrawl avant le 28/12/2026 si une nouvelle vague de recherche juridique est voulue | Confort, recherche juridique | 15 min | Décisions, Limites |

## 9. Contrôle des faux positifs de cet audit

| Point que j'avance | Risque de me tromper | Contre-vérification |
|---|---|---|
| C-03 : « 2 ans et 30 000 € » à l'art. 16 peut être exact | Oui : je ne dis pas que c'est faux, seulement que le statut « Corrigé » ne repose pas sur un texte officiel. Plusieurs sources secondaires concordent (DGCCRF, sites d'avocats, ALUR42). | Classé Majeur pour la preuve, pas pour le fond. Un juriste peut le clore en 5 minutes. |
| C-01 : le score exact permet de sonder | Le score reste utile pédagogiquement et le plafond limite l'attaque (une seconde exécution de 120 tentatives n'a pas abouti, résultat aléatoire). | Gravité Majeur, pas Bloquant, comme l'a retenu la revérification. |
| C-02 : contenu neuf non contrôlé indépendamment | Les journaux disent « par fork, contrôlés » sans nommer le contrôleur : il a pu y avoir un contrôle que je n'ai pas vu. Les marqueurs et la vigueur de la loi 2008-496 sont traités honnêtement dans les Sources. | À confirmer en trouvant un rapport du contrôleur ; sinon lancer l'ordre 3 du plan. |
| C-07 et C-10 : documents périmés | Mineurs et sans effet sur le code, qui est juste. | Corriger les textes, pas le code. |
| C-08 : Registre et lint différents | Ce sont peut-être deux définitions légitimes (occurrences par fichier contre marqueurs distincts). Je n'ai pas lu le code des scripts. | Faible gravité ; explication à écrire. |
| §2, notes de pédagogie | L'échantillon de questions résolues est celui des contrôleurs (environ 55), pas le mien. | Je n'ai pas refait de quiz moi-même : je note par recoupement des rapports. |
| Faux négatifs possibles | Je n'ai pas relu les 53 modules, ni les 12 documents socles ligne à ligne, ni lancé les deux builds, ni testé sur Supabase réel. Les documents [[Parcours d'obtention du NDA]], [[Politique de données personnelles]] et [[Procédure de signalement]] n'ont pas été sondés. | Un second auditeur devrait les prendre pour le prochain passage. |
| Date de mesure | Les chiffres de §2 à §5 datent du 21/12/2026 sur le contenu actuel (984 questions). La revérification code et ALUR portait sur 962. | Le plan §7 inclut un nouveau contrôle d'E2-M3, E9-M3. |

## 10. Annexes : rapports

[[2026-12-21 alur]] · [[2026-12-21 architecture]] · [[2026-12-21 ux]] · [[2026-12-21 juridique E2-M1 E2-M2]] · [[2026-12-21 juridique E2-M3]] · [[2026-12-21 juridique E2-M4 E2-M5]] · [[2026-12-21 juridique E2-M6 E2-M7 E1-M2]] · [[2026-12-21 juridique E3 E4 E7]] · [[2026-12-21 juridique E5 et E6]] · [[2026-12-21 juridique E8 et E9]] · [[2026-12-21 pedagogie E1 a E4]] · [[2026-12-21 pedagogie E5 a E8]] · [[2026-12-21 reverification E1-E4]] · [[2026-12-21 reverification E5-E9]] · [[2026-12-21 reverification code et ALUR]] · [[Registre des apports de Quentin]] (régénéré le 21/12/2026 : 384, 410, 479, 70).
