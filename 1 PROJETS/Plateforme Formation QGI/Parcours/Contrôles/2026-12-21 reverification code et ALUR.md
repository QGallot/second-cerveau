---
type: projet-note
status: rapport
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Revérification des corrections : code, sécurité, ALUR, UX (21/12/2026)

- **Contrôleur :** indépendant (n'a pas corrigé). Rapports revérifiés : [[2026-12-21 alur]], [[2026-12-21 architecture]], [[2026-12-21 ux]].
- **Périmètre :** constats Bloquants et Majeurs. Application `Académie QGI/`, contenu compilé du jour (53 modules, 962 questions, hash `04e0a63c…`, identique à l'en-tête de `supabase/seed.sql`).
- **Outils :** `npm test` (125 réussis sur 125), `npm run test:sql` (77 sur 77), `npm run contraste` (84 paires, 0 insuffisante), `npm run contenu:lint` (0 erreur, 22 avertissements), `build` démo, `build:prod` avec et sans variables, attaques réelles dans pglite (base Postgres en mémoire, schéma et fonctions réels, scripts dans le dossier temporaire de session), navigateur intégré (serveur à moi, port 5391, arrêté), calcul des durées sur `outils/.build/content.full.json`.
- **État laissé :** dist de test supprimé, `npm run build` démo relancé : `src/data/` contient `content.json` et `apports.json`, `dist/` est le build démo. Aucun fichier de l'application modifié.

## Synthèse

| Statut | Constats |
|---|---|
| Corrigé vérifié | A-01 (garde-fous), A-02, A-04, A-06, A-08 (corrigé le 21/12/2026), A-11, AL-02 (corrigé au second passage du 21/12/2026), AL-03, AL-04, AL-05, AL-06, AL-07, AL-08, AL-09, AL-10, U-01, U-02 |
| Partiel | A-03 (reste C-01 : `correct_count` renvoyé), A-05, AL-01 (contenu recalculé, mesure réelle par lecteurs à faire) |
| Non corrigé | Aucun (AL-02 est corrigé, voir le journal du correcteur) |
| Nouveau constat | N-01 (Bloquant) : `npm run build:prod` échoue toujours |

## Attaques refaites

| Attaque | Résultat |
|---|---|
| Déduction des bonnes réponses par `ok` par question, par `question_id`, par lecture directe de `attempt_answers` | **Fermée.** Un échec ne renvoie plus que `{score, correct_count, review: [{theme, lesson_hint}]}` dédoublonné par thème. `attempt_answers` : 0 ligne pour l'agent (33 tentatives faites). `quiz_attempts.questions` sans `correct`. |
| Déduction par le score seul (`correct_count`), une question sondée par tentative, 3 essais par 24 h | **Réussie malgré tout.** Module E3-M1 (banque de 14, tirage de 10) validé après 29 tentatives sur 10 jours par un attaquant naïf qui ignore les questions à réponses multiples. Une seconde exécution (tirage différent) n'a pas abouti en 120 tentatives : l'attaque dépend du hasard, elle n'est pas bloquée. Aucun plafond sur longue période, banque fixe. Voir A-03. |
| Pulsations en parallèle sur 3 leçons (40 tours de 16 s) | **Fermée.** 655 s créditées au total pour 640 s simulées, réparties sur une seule leçon (0 s sur les deux autres). Variante 3 onglets à tour de rôle toutes les 5 s : 671 s pour 640 s (+5 %, le premier crédit). Écart de 121 s avec 9999 s demandés : 20 s créditées par pulsation. 1e12 : plafonné. |
| Élévation de droits (22 essais : role admin, insert ou update direct sur profils, journal, validations, temps, attestations, fonctions admin, `private.*`, truncate, anon, lecture de B par A) | **Tous refusés** (42501 ou INTERDIT). Les lectures de B par A renvoient 0 ligne. |
| Journal : insert, update, delete, truncate par agent, admin, `service_role` et propriétaire | **Refusés** (déclencheur `QG001` pour le propriétaire). Reste ouvert : `alter table journal disable trigger all` accepté pour le propriétaire de la base (A-10, Suggestion, non corrigé, assumé). |
| `service_role` : delete ou update sur journal, attestations, heartbeats, quiz_attempts, module_validations, step_validations, attempt_answers | **Refusés.** Exception : `lesson_time` (temps par leçon) reste modifiable et supprimable par `service_role` (A-08 partiel). |
| Agent désactivé lit le journal et ses tentatives | 0 ligne (A-11 corrigé). |
| `build` démo avec `VITE_SUPABASE_*`, ou avec `VERCEL=1` | **Refusé** avec message clair (garde-fou de `vite.config.js`). |
| `build:prod` sans variables | Refusé (message clair). |
| `build:prod` avec `VITE_SUPABASE_URL=https://x.supabase.co VITE_SUPABASE_ANON_KEY=x` | La construction aboutit puis **`verifier-dist.mjs` refuse** (code 1) : voir N-01. |
| Réponses dans le dist de production (5 321 extraits : énoncés, propositions, explications, extraits de leçons) | **0 trouvé.** 8 fichiers, aucun contenu de cours. |

## Constats

| Id | Gravité d'origine | Statut | Preuve et reste à faire |
|---|---|---|---|
| **N-01** | **Bloquant (nouveau)** | **Corrigé** (21/12/2026, correcteur) | `npm run build:prod` échoue toujours, même avec des variables correctes. `outils/verifier-dist.mjs` cherche `sb_secret_` ; la bibliothèque `@supabase/supabase-js` embarque la chaîne littérale `lm=e=>e.startsWith("sb_publishable_")||e.startsWith("sb_secret_")` (elle sert à refuser une clé secrète dans un navigateur) dans `dist/assets/supabase-*.js`. Sortie : `REFUSÉ : 1 problème(s) - secret possible dans ./assets/supabase-DLrV0nop.js`, code 1. Conséquence : aucune mise en ligne possible tant que le garde-fou est faux (il échoue du bon côté, rien ne fuit, mais Vercel ne déploie pas). Correction : remplacer le motif `sb_secret_` par `sb_secret_[A-Za-z0-9_-]{20,}` (clé réelle) et ajouter un test sur un vrai build avec la bibliothèque. |
| A-01 | Bloquant | **Corrigé vérifié** (sous réserve de N-01) | `DEPLOIEMENT.md` et `vercel.json` demandent `npm run build:prod`. `vite.config.js` refuse la démo avec variables Supabase ou sous `VERCEL`. Le dist de production est vérifié par `verifier-dist`. N-01 empêche pourtant la sortie. |
| A-02 | Majeur | **Corrigé vérifié** | `.gitignore` : `dist/`, `outils/.build/`, `src/data/*.json`. Contrôle du dist de production en fin de build. (Un `dist/` démo existe encore sur le disque, comme avant : ignoré par git.) |
| A-03 | Bloquant | **Corrigé en partie** : plafond de 9 essais sur 30 jours ajouté (valeur à valider par Quentin) ; `correct_count` retiré du retour d'échec (corrigé le 22/12, C-01) ; variantes d'énoncés non traitées (contenu). | Fuite directe par `ok` et `question_id` : fermée (voir attaques). Reste : le retour du score exact (`correct_count`) permet de sonder question par question ; aucun plafond de tentatives sur longue période ; banque fixe, pas de variantes d'énoncés ; A-12 (durée minimale par question) écarté. Valeur de preuve du quiz encore affaiblie pour un agent patient (module validé en 10 jours dans l'attaque). Correction proposée : ne renvoyer que « réussi ou non » et les thèmes sur un échec (retirer `correct_count` hors correction autorisée), plafond de tentatives par module sur 7 jours, tirage qui varie l'ordre et les formulations. Sévérité résiduelle : **Majeur**. |
| A-04 | Bloquant | **Corrigé vérifié** | Minuteur unique `profiles.last_beat_at`. Voir attaque. |
| A-05 | Bloquant | **Partiel** | Le lint et `build:prod` appliquent maintenant la même règle (0 erreur au lint, `contenu:build:prod` strict : 0 erreur, 0 avertissement). `seed.sql` régénéré (53 modules, 962 questions, hash identique). Le build complet de production reste cassé à cause de N-01. |
| A-06 | Majeur | **Corrigé vérifié** | `vercel.json` présent avec CSP (`script-src 'self'`, plus de `unsafe-inline` pour les scripts), `theme.js` externe dans `public/`. `style-src` garde `'unsafe-inline'` (acceptable pour des styles). `_headers` identique. |
| A-08 | Mineur | **Corrigé** (21/12/2026) : `lesson_time` révoqué pour `service_role`. Ancien statut : Partiel | Révocation étendue aux tables de preuve ; `lesson_time` reste supprimable par `service_role`. |
| A-09, A-11 | Mineur | **Corrigés vérifiés** | `truncate heartbeats` refusé (propriétaire) ; agent désactivé : 0 ligne lue. |
| AL-01 | Bloquant | **Partiel** (contenu, hors code) | Durées recalculées depuis le dernier contenu : somme annoncée des 49 modules de formation continue **3 139 min = 52,3 h** (77,9 h avant ; E9 passé de 150-190 min à 40-45 min). Temps soutenu par le contenu à 150 mots par minute (240 651 mots de cours) plus un quiz de 10 min par module : **34,9 h**. Il reste donc **1,5 fois** plus d'heures annoncées que soutenues (avant : 2 à 3 fois). Les minutes de leçons annoncées (34,1 h) dépassent la lecture seule à 150 mots par minute (26,7 h). L'écart est surtout concentré en E2 (E2-M3 : 135 annoncées, 72 soutenues) et E4. |
| AL-02 | Bloquant | **Corrigé (contenu, second passage du 21/12/2026) : 158 min soutenues soit 2,63 h** ; ancien constat : | Non-discrimination annoncée : 141 min = **2,35 h** (dont E2-M3 seul : 120 min). Soutenu par le contenu, au prorata du temps réellement soutenu : **1,39 h**. Même en comptant la totalité du temps de E2-M3 (72 min) plus toutes les minutes annoncées des autres modules (21 min), le plafond est **1,55 h < 2 h**. E2-M3 annonce 120 min de non-discrimination dans un module que son contenu rend en 72 min au plus. L'écran affiche donc des valeurs que le contenu ne soutient pas. |
| AL-03 | Majeur | **Corrigé vérifié** | Défaut 1 (`schema.sql:51`, `constantes.js:16`) : durée attestée = temps suivi plafonné à la durée du programme (agent 30 min suivies : attesté 30 min, essai SQL). |
| AL-04 | Majeur | **Corrigé vérifié** | `private.alur` additionne `duree_suivie_minutes` (`functions.sql:331`). |
| AL-05 | Majeur | **Corrigé vérifié** | Validité jugée à la première leçon ouverte (`functions.sql`, `v_from`), SQL et domaine alignés. Règle à valider par Quentin. |
| AL-06 | Majeur | **Corrigé vérifié** | Plafond unique de 1 800 s pour les quiz du module (`functions.sql`). |
| AL-07 | Majeur | **Corrigé vérifié** | `src/ui/alur.js` applique le prorata (attesté ÷ programme). Limite : le prorata part des minutes déclarées, donc il hérite de l'inflation d'AL-01 et AL-02. |
| AL-08 | Majeur | **Corrigé vérifié** | Cycle de 3 ans fixe dans le SQL (`functions.sql:311-323`) et le domaine, libellé « Cycle de 3 ans » à l'écran. Lecture à valider par Quentin. |
| AL-09 | Majeur | **Corrigé vérifié** | Mention du décret si valable, signataire avec marqueur « À FOURNIR » (`functions.sql:398-413`). Dépend de Quentin (nom, qualité). |
| AL-10 | Mineur | **Corrigé vérifié** | `organisme_valide` exige NDA et date. |
| U-01 | Majeur | **Corrigé vérifié** | Mesure sur l'écran en marche (couleur, fond cumulé, opacité) de « 🔒 Verrouillé » : **5,97 : 1 en clair** (#425e6c sur #e8f0f4, opacité 1, était 4,28), **6,38 : 1 en sombre**. Plus aucune `opacity` sur du texte hors boutons désactivés et filigrane (`grep` de `src/styles`). |
| U-02 | Majeur | **Corrigé vérifié** | Règle de durée attestée : suivie plafonnée au programme (essai SQL : suivie 30, attestée 30, programme 30). |
| U-03 | Mineur | **Corrigé en partie** (21/12/2026) : opacité du bouton désactivé passée de 0,7 à 0,8 (« Passer le quiz » 3,78 vers 4,78 en clair) ; message sous le bouton non ajouté. Ancien statut : Partiel | Opacité 0,7 : « J'ai terminé la leçon » 5,02 (clair, calcul sur le fond de page 4,57) et 5,63 (sombre) ; « Précédent » 5,71 et 7,99 ; **« Passer le quiz » désactivé 3,78 en clair** (5,27 en sombre). Exempté (bouton désactivé), toujours sous 4,5. Le message sous le bouton n'a pas été ajouté. |

## Durées et validité des 2 h + 2 h (calcul du jour)

Données : contenu compilé du jour, 49 modules `formation_continue: true` (E1-M1, E1-M2, E1-M3, E2-M7 exclus à juste titre). Méthode : mots du cours (HTML nettoyé) ÷ 150 par minute, plus un quiz de 10 minutes (lecture des questions plus 15 s de réflexion par question, plancher 10 min). C'est une borne basse : le temps de réflexion des exercices est lisible comme un surcroît de 30 % sur la lecture, soit environ 43 h au lieu de 35 h.

| Mesure | Annoncé | Soutenu par le contenu |
|---|---|---|
| Durée totale de formation continue | 52,3 h | 34,9 h (environ 43 h avec 30 % de réflexion) |
| Déontologie | 244 min = 4,07 h | 2,45 h au prorata du temps soutenu |
| Non-discrimination | 141 min = 2,35 h | 1,39 h au prorata ; plafond théorique 1,55 h |

**Conclusion honnête :**
1. **Les 2 h de déontologie sont tenables** : 2,45 h soutenues pour 2 h exigées, marge faible (0,45 h) mais réelle.
2. **Les 2 h de non-discrimination ne sont pas tenables** avec ce contenu : au mieux 1,55 h. Il faut un module de non-discrimination de plus (au moins 45 minutes de contenu et d'exercices réels) ou renoncer à afficher 2 h.
3. **Les 42 h sur 3 ans ne sont atteignables qu'en faisant les 49 modules**, sans marge (34,9 h à 43 h soutenues, 52,3 h annoncées). Chaque module ne s'attribue qu'une fois : les années 2 et 3 n'ont pas de contenu nouveau. Les 14 h par an ne sont tenables qu'avec un rythme de plus de 14 h dès la première année, ou avec du contenu supplémentaire.
4. **Valeurs affichées :** l'écran « Mes heures ALUR » et l'attestation affichent des durées plausibles (durée attestée = temps suivi plafonné au programme, donc ne dépasse pas le temps passé sur la page). Mais le prorata de déontologie et de non-discrimination part des minutes déclarées par module (E2-M3 : 120 min), donc ces deux compteurs sont **surestimés** de 40 % environ pour la non-discrimination, et ne sont pas honnêtes tant que AL-02 est ouvert. Sans NDA, ils portent la mention « indicatif » : pas de fausse promesse, mais valeurs à corriger avant tout NDA.

## Actions restantes

1. **N-01** (Bloquant, développement) : corriger le motif de `verifier-dist.mjs`.
2. **AL-02** (Bloquant, contenu) : ajouter du contenu de non-discrimination (au moins 45 min réelles), ou ramener les minutes déclarées de E2-M3 à ce que le module soutient (72 min au plus, dont le quiz).
3. **AL-01** (contenu) : ramener `duree_minutes` des modules de E2 (E2-M3, E2-M4) à la mesure ; faire mesurer par un lecteur test.
4. **A-03** (Majeur, développement) : retirer `correct_count` du retour d'un échec, plafond sur 7 jours, variantes d'énoncés.
5. **A-08** : étendre la révocation à `lesson_time` pour `service_role`.
6. **U-03** : message sous le bouton désactivé du quiz.


## Journal du correcteur (21/12/2026)

| Constat | Fichiers modifiés (`Académie QGI/`) | Preuve |
|---|---|---|
| N-01 | `outils/verifier-dist.mjs` (fonction `contientSecret` : `service_role`, `sb_secret_` suivi de 20 caractères de clé ou plus, jeton JWT), `outils/garde-build.test.mjs` | Test : la chaîne de supabase-js ne déclenche plus, une vraie clé oui. `build:prod` avec `VITE_SUPABASE_URL=https://x.supabase.co VITE_SUPABASE_ANON_KEY=x` : va au bout, « dist vérifié : 9 fichiers, 5293 extraits de contenu cherchés, aucun trouvé ». Contrôles gardés : réponses du seed, `service_role`, JWT. Dist de test supprimé, `npm run build` démo relancé (`src/data` et `dist` remis en état démo). |
| A-03 (partiel) | `src/domain/constantes.js`, `src/domain/quiz.js` (`etatPlafond`), `src/api/local/serveur.js`, `supabase/functions.sql` (`private.attempt_cap`, contrôle dans `api_start_attempt`), `docs/A-FOURNIR-APPLICATION.md`, `docs/SCENARIOS.md` | Plafond de 9 tentatives par module sur 30 jours, code `QUOTA_ATTEINT`, message clair avec la date de libération. Tests : domaine, adaptateur local (10e refusée, libération à l'heure annoncée), SQL (`private.attempt_cap`). Valeur à valider par Quentin. Tests S10 adaptés (tentatives reculées dans le temps). Reste : retrait de `correct_count`, variantes d'énoncés. |
| A-08 | `supabase/schema.sql` | `revoke update, delete, truncate on lesson_time from service_role` ; test SQL : update, delete, truncate refusés (42501). |
| U-03 | `src/styles/app.css` | Calcul : texte blanc sur #1a5873 atténué à 0,8 sur #f4f8fa : 4,78 (avant 3,78). Sombre au-dessus de 5,27. |

Tests : `npm test` 128 réussis sur 128, `test:sql` 78 sur 78, `contraste` 84 paires, 0 insuffisante, `contenu:lint` 0 erreur, `npm run build` démo OK.

## Journal du correcteur (AL-01, AL-02, second passage du 21/12/2026)

- **AL-02 :** E2-M3 passe à 13 770 mots (102 min : 92 de lecture, 10 de quiz, toutes de non-discrimination) et E9-M3 à 9 792 mots (46 min de non-discrimination). Total avec E5 et E7 : 158 min = 2,63 h, soit 23 min de marge au-dessus de 2 h 15. Métrique : mots ÷ 150 plus part du quiz, exercices non comptés en plus.
- **AL-01 (partie E1 à E4 et E9-M3) :** durées de E2-M2 (52), E2-M4 (61), E3-M6 (44), E4-M1 (37), E4-M5 (37) ramenées à la mesure. Déontologie soutenue : 160 min = 2,67 h (cible 2 h 15 atteinte). Les durées des autres modules sans minute thématique restent à recalculer (hors périmètre de ce passage).
- Lint : 0 erreur. Registre des apports régénéré.

## Journal du correcteur (22/12/2026, C-01)

`score` et `correct_count` valent `null` après un échec sans correction autorisée (`supabase/functions.sql` `attempt_result`, `src/api/local/serveur.js`, `src/ui/quiz.js`) ; `best_score` ne compte que les essais réussis ; le journal personnel et son export masquent score et bonnes réponses d'un échec (`private.mask_my_journal`, `src/api/local/api.js`). Le tirage varie déjà (questions et propositions mélangées, 10 tirées dans au moins 14) : rien de plus ajouté. Scénario S98 (`docs/SCENARIOS.md`, `docs/CONTRAT-API.md`). Tests : SQL S13, S14 adaptés, local S98. Reste dépendant de Quentin : valeur du plafond 9 sur 30 jours.
