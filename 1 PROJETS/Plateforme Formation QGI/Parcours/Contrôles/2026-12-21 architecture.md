# Contrôle d'architecture et de sécurité : L'Académie QGI

- **Date** : 2026-12-21
- **Périmètre** : `Académie QGI/` (supabase/schema.sql, functions.sql, seed.sql, edge function invite-agent, src/api local et supabase, src/domain, src/ui, outils/, public/_headers, docs/)
- **Version lue** : contenu `ecb1f86f…` (50 modules en mode partiel, 849 questions) ; seed.sql du dépôt `22e2a950…` (49 modules, 833 questions, plus ancien)
- **Outils** : node 24.16 (`/usr/local/bin/node`), npm `--prefix`, pglite 0.6, attaques réelles via un script écrit dans le dossier temporaire de session (aucun fichier de l'application modifié)
- **Indépendance** : aucun autre rapport lu.
- **Précision d'environnement** : un autre agent a relancé des constructions pendant mon passage ; mon build de production partiel a supprimé `src/data/` quelques secondes avant qu'une construction démo ne le régénère. L'état final est celui d'une construction démo.

## 1. Sorties des commandes

| Commande | Résultat |
|---|---|
| `npm test` | 114 tests réussis sur 114 |
| `npm run test:sql` | 71 tests réussis sur 71 (pglite, adaptateur Supabase branché) |
| `npm run contraste` | 84 paires, 2 thèmes, 0 insuffisante |
| `npm run contenu:lint` | 53 modules, 901 questions, 0 erreur, 0 avertissement |
| `npm run build` (démo, tolérant et partiel) | OK, mais ignore E2-M1, E2-M2, E2-M3 (6 avertissements) ; chunk `local-*.js` de 4,3 Mo (1,05 Mo gzip) |
| `npm run build:prod` (strict) | **ÉCHEC** : 6 erreurs sur E2-M1 (Q10, Q15), E2-M2 (Q06, Q18), E2-M3 (Q06, Q18) « une seule bonne réponse attendue », rien n'est écrit |
| `npm run build:prod` avec `--partiel`, sortie dans le dossier temporaire | OK : 8 fichiers, 0 contenu de cours embarqué |
| `npm audit` | 0 vulnérabilité |

## 2. Recherche des bonnes réponses dans le build de production

- Méthode : 4 608 extraits de texte du contenu (énoncés, propositions, explications, corps de leçons) cherchés dans tous les fichiers du `dist` de production.
- **Résultat : 0 trouvé sur 4 608.** Aucune clé `service_role`, aucun jeton `eyJ…`, aucun `sb_secret` dans le build de production ni dans le code, les docs ou la graine (les mentions de `service_role` sont des explications et des commandes de test).
- Le `dist/` de démonstration contient les 4 608 extraits, bonnes réponses comprises (attendu par S81 : bannière « Mode démonstration »). Voir constat A-02 : ce dossier ne doit jamais être mis en ligne.

## 3. Tentatives d'attaque réalisées (pglite, schéma et fonctions réels)

| Attaque | Résultat |
|---|---|
| Agent : `update profiles set role='admin'`, `insert into profiles` | Refusé (42501) |
| Agent : `api_admin_update_agent` / `api_admin_update_settings` (soi-même ou autrui) | Refusé (INTERDIT) |
| Admin : patch `role` sur un agent | Refusé (« Champ non modifiable ») |
| Agent : appel direct de `private.log`, `private.apply_pass` | Refusé (permission denied for schema private) |
| Agent : `create function` dans public, `alter table journal disable trigger`, `grant all on journal` | Refusés (aucun privilège acquis, vérifié par `has_table_privilege`) |
| Agent : table temporaire `profiles` factice (admin) pour détourner une fonction | Sans effet : `search_path = public, pg_temp` ; `api_admin_list_agents` reste INTERDIT |
| Utilisateur non invité (`invited_at` nul) ou métadonnées `role: admin` | Aucun profil, ou rôle agent (suite de tests S63) |
| anon : appeler `api_get_session`, lire `answer_keys` | Refusé |
| Agent : lire `answer_keys`, `attempt_keys`, `questions`, `question_options`, `module_versions`, `heartbeats`, `organisme`, `platform_settings` | 0 ligne visible partout (RLS) |
| Agent : `quiz_attempts.questions` contient-il `correct` ? | Non |
| Agent : `api_get_attempt` d'une tentative non soumise | Refusé |
| Journal : insert, update, delete, truncate par agent, par admin | Refusés (42501) |
| `service_role` : update/truncate du journal, truncate de `heartbeats` | Refusés |
| Propriétaire (hors API) : update d'une tentative soumise, truncate du journal | Refusés par déclencheur |
| Lire le journal, les tentatives, les profils d'un autre agent (accès direct, filtre `user_id`) | 0 ligne |
| `api_get_attempt` / `api_submit_attempt` sur la tentative d'un autre agent | Refusé (TENTATIVE_INTROUVABLE) |
| Rejeu de `api_submit_attempt` ; réponses hors tentative ; JSON non objet | Refusés |
| 4e tentative dans la journée | Refusée (QUOTA_ATTEINT, avec heure) |
| Heartbeat sur module verrouillé, démarrage d'un module verrouillé | Refusés |
| Heartbeat négatif, 1e12 | 0 crédit ; plafonné à 20 s |
| Injection SQL dans `api_create_support` | Texte stocké tel quel, table `journal` intacte (aucun SQL dynamique dans les fonctions métier) |
| Agent désactivé : fonctions | Refusé (COMPTE_DESACTIVE) |
| Admin : se désactiver lui-même | Refusé |
| **Déduire les bonnes réponses grâce à `ok` par question** | **RÉUSSIE** (constat A-03) |
| **Pulsations en parallèle sur 3 leçons** | **RÉUSSIE** (constat A-04) |
| `service_role` : `delete from quiz_attempts` / `module_validations` | Accepté (aucune révocation) (constat A-08) |
| Propriétaire : `truncate heartbeats` ; désactiver le déclencheur du journal | Accepté (hors API) (constats A-09, A-10) |
| Faux en-tête `x-forwarded-for: 6.6.6.6, …` sans `cf-connecting-ip` | IP journalisée = 6.6.6.6 (constat A-07) |

## 4. Constats

| Id | Gravité | Fichier:ligne | Constat | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|
| A-01 | **Bloquant** | `docs/DEPLOIEMENT.md:85` ; `package.json` (scripts `build`, `build:prod`) | Le guide de mise en ligne demande à Vercel la commande `npm run build`, qui construit le mode **démonstration** (adaptateur local, tout le contenu et les bonnes réponses dans le bundle, aucune connexion Supabase). Suivre le guide met en ligne une application sans preuve valable et avec les réponses lisibles. De plus `npm run build:prod` (la bonne commande, qui exige `VITE_MODE=prod`) échoue aujourd'hui | Remplacer par `npm run build:prod` dans le guide ; faire échouer le build démo si les variables `VITE_SUPABASE_*` sont définies ; corriger la cause de l'échec (A-05) | Lecture du guide ; sortie `build:prod` (6 erreurs) ; `dist/` démo contient 4 608 extraits sur 4 608 | Corrigé (21/12) : guide exige `build:prod`, `vite.config.js` refuse la démo chez un hébergeur ou avec `VITE_SUPABASE_*`, `verifier-dist.mjs` en fin de `build:prod` |
| A-02 | Majeur | `dist/` (dossier présent dans l'arbre) | Le dossier `dist/` laissé dans le projet est le bundle démo avec toutes les réponses. Un dépôt GitHub ou un glisser-déposer sur l'hébergeur le publierait | Ajouter `dist/` aux fichiers ignorés, ne jamais le versionner ; vérifier à chaque mise en ligne par un test de présence de texte de quiz (S81 réel) | grep des 4 608 extraits dans `dist/` | Corrigé (21/12) : `.gitignore` (dist, outils/.build, src/data) ; contrôle du dist de production |
| A-03 | **Bloquant** | `supabase/functions.sql:489-515` (`private.attempt_result`, champ `ok` et `lesson_hint` null) ; `schema.sql:546-548` (`attempt_answers` lisible par son propriétaire avec `ok`) ; `src/domain/quiz.js:99-108` (adaptateur local identique) | Même avec `show_correction = after_pass`, un échec renvoie `ok` pour chaque question, et la table `attempt_answers` expose `ok` en lecture directe. Les identifiants de questions et de propositions sont stables d'une tentative à l'autre. Un agent déduit les bonnes réponses : **module validé en 5 tentatives sur 2 jours** dans le script d'attaque (banque de 14 questions, tirage de 10, quota 3 par 24 h), sans lire le cours (hors le temps de lecture exigé). Cela annule la valeur de preuve du quiz | En cas d'échec, ne renvoyer que les thèmes et la leçon à relire (pas de `ok` par question, pas de `lesson_hint` par question) ; retirer `ok` de `attempt_answers` pour l'agent (vue réservée aux admins) ; plafonner les tentatives par module sur une période longue (par exemple 6 par semaine) ; tirer parmi des variantes d'énoncés | Script d'attaque : scores 30, 50, 70, puis 80 le jour 2 ; extrait `review[0]` et lecture de `attempt_answers` | Corrigé (21/12) : plus de `ok` ni `question_id` hors correction autorisée (SQL, local, UI), `attempt_answers` réservée aux admins. Reste ouvert : plafond de tentatives sur longue période, variantes d'énoncés |
| A-04 | **Bloquant** | `supabase/functions.sql:696-740` (`api_track_heartbeat`, minuteur `last_beat_at` propre à chaque leçon) ; `src/api/local/api.js:156,163` (minuteur propre à l'agent, donc pas de faille en local) | Le temps crédité est borné par le temps écoulé depuis la dernière pulsation **de la même leçon**. Un agent qui envoie des pulsations à plusieurs leçons en même temps cumule du temps sur chacune. Mesuré : 640 s de temps réel simulé créditent 600 s à chacune des 3 leçons d'un module (30 minutes de programme pour environ 11 minutes réelles), les 3 leçons se terminent, le quiz s'ouvre. La durée attestée ALUR (60 % du temps annoncé) devient surestimée | Un seul minuteur par agent (`profiles.last_beat_at`) : une seule leçon crédite à la fois, ou crédit global borné par le temps écoulé tous modules confondus ; test SQL dédié ; ajouter le scénario au catalogue | Script d'attaque : `lesson_time` = 600 / 600 / 600 après 40 tours de 16 s ; `complete_lesson` accepté sur les trois | Corrigé (21/12) : minuteur unique par agent (`profiles.last_beat_at`), tests SQL et local |
| A-05 | **Bloquant** (build cassé) | `Parcours/…/E2-M1…E2-M3/Quiz.md` (Q10, Q15 ; Q06, Q18 ; Q06, Q18) ; `outils/lint-contenu.mjs` | `build:prod` strict échoue sur 6 questions à plusieurs bonnes réponses non annoncées, alors que le lint affiche « 0 erreur ». Les trois modules sont silencieusement exclus du build démo. Deux contrôles qui divergent : impossible de fiabiliser une mise en production. Le seed du dépôt (49 modules, 833 questions) est en retard sur le contenu (53 modules, 901 questions) | Annoncer « (plusieurs réponses) » dans les 6 énoncés ou corriger les bonnes réponses ; faire appliquer par le lint la même règle que le build ; régénérer `seed.sql` après correction ; un seul script `verifier` qui enchaîne lint, build:prod strict, seed, tests | Sortie `npm run build:prod` ; en-tête de `seed.sql` | Corrigé côté outil (21/12) : le lint applique la règle du build. Le contenu E2-M1 à M3 relève d'un autre agent ; `seed.sql` à régénérer |
| A-06 | Majeur | `docs/ARCHITECTURE.md:22` ; `public/_headers:1-6` | La documentation annonce un `vercel.json` qui n'existe pas. Le fichier `_headers` est lu par Cloudflare Pages et Netlify, **pas par Vercel** : sur Vercel, aucun en-tête de sécurité (CSP, anti-iframe, nosniff) n'est appliqué. Autre point : la CSP autorise `'unsafe-inline'` pour les scripts (script de thème dans `index.html`), ce qui réduit son effet contre une injection | Choisir l'hébergeur dans le guide et fournir la configuration d'en-têtes correspondante (`vercel.json` avec `headers` si Vercel) ; remplacer le script inline par un fichier ou une empreinte (`sha256-…`) et retirer `'unsafe-inline'` des scripts ; tester les en-têtes sur l'adresse déployée | Lecture des fichiers ; `ls` sans `vercel.json` | Corrigé (21/12) : `vercel.json` créé, script de thème externalisé, `unsafe-inline` retiré des scripts |
| A-07 | Mineur | `supabase/functions.sql:32-46` (`private.client_ip`) | Sans `cf-connecting-ip`, la première valeur de `x-forwarded-for` est journalisée ; ce premier élément est fourni par le client. Faux en-tête accepté dans le test : l'IP du journal devient 6.6.6.6. En production Supabase `cf-connecting-ip` est posé par le réseau, donc le risque reste faible, mais l'IP n'est qu'un indice | Si `cf-connecting-ip` est absent, journaliser `null` plutôt qu'une valeur déclarative ; dire dans l'attestation que l'IP est indicative | Script d'attaque (section IP) | Corrigé (22/12) : `cf-connecting-ip` prime, à défaut première valeur de `x-forwarded-for` (SQL `private.client_ip`, fonction `invite-agent`), vérifié par le test SQL S41 |
| A-08 | Mineur | `supabase/schema.sql:571-572` | Seuls `journal`, `attestations`, `heartbeats` sont protégés contre `update/delete/truncate` pour `service_role`. `quiz_attempts`, `module_validations`, `step_validations`, `approval_requests` restent modifiables par cette clé (suppression acceptée dans le test). La clé n'est dans aucun fichier et n'est lue que par la fonction d'invitation, donc le risque est celui d'une fuite de clé | Étendre la révocation (et un déclencheur `forbid_change`) aux tables de preuve ; documenter la rotation de la clé (déjà dans le guide) | Script d'attaque | Corrigé (21/12) : révocation étendue aux tables de preuve |
| A-09 | Mineur | `supabase/schema.sql:443-444` | `heartbeats` a un déclencheur d'update et delete mais pas de déclencheur `truncate` (le journal et les attestations en ont). Un `truncate` par le propriétaire de la base (console Supabase) efface la preuve de temps | Ajouter `heartbeats_no_truncate` | Script d'attaque (« vidé ») | Corrigé (21/12) : déclencheur `heartbeats_no_truncate` |
| A-10 | Suggestion | `supabase/schema.sql:429-440` | Le propriétaire de la base peut désactiver un déclencheur : l'ajout seul est garanti contre l'API, pas contre un administrateur de la base. L'export mensuel du guide (`DEPLOIEMENT.md` section 10) est la vraie sauvegarde de preuve | Empreinte chaînée (hash de chaque ligne du journal avec la précédente) et empreinte mensuelle conservée hors Supabase | Script d'attaque | Ouvert |
| A-11 | Mineur | `supabase/schema.sql:546-551` (politiques) | Un agent désactivé garde la lecture directe de ses lignes (journal, tentatives) : la RLS ne teste pas `active`. Sans effet sur la preuve, mais contraire à « ne peut plus rien faire » (S62) | Ajouter `and exists (select 1 from profiles where id = auth.uid() and active)` dans les politiques `own_or_admin` | Script d'attaque (B lit 7 lignes après désactivation) | Corrigé (21/12) : `is_active_agent()` dans les politiques de lecture |
| A-12 | Mineur | `supabase/functions.sql:853-905` | Aucune durée minimale de réponse ni durée maximale d'une tentative ouverte : un script soumet à la seconde, une tentative ouverte reste soumettable des jours après. Facilite A-03 | Rejeter une soumission plus rapide que, par exemple, 3 secondes par question ; expirer les tentatives ouvertes depuis plus de 2 h | Lecture du code | Écarté (21/12) : règle de durée minimale et d'expiration à valider avant de l'imposer |
| A-13 | Mineur | `docs/CONTRAT-API.md:155` ; `docs/ARCHITECTURE.md:22` | Décalages entre docs et code (`vercel.json` absent ; `getQuestionStats` documenté mais absent des deux adaptateurs) | Aligner les docs sur l'existant | Comparaison des listes de méthodes | Écarté (21/12) : `getQuestionStats` figure déjà comme demande d'arbitrage non implémentée, `vercel.json` créé |
| A-14 | Mineur | `src/api/local/` (chunk démo 4,3 Mo) ; `outils/.build/content.full.json` | Le bundle démo embarque tout le contenu en un seul chunk (1,05 Mo gzip) ; la sortie intermédiaire `.build/` contient les réponses (hors dist, à ne pas publier) | Charger le contenu à la demande en démo ; exclure `outils/.build/` et `dist/` des dépôts | Sortie de build | Partiel (21/12) : `outils/.build/` et `dist/` exclus ; chargement à la demande du contenu non fait |
| A-15 | Suggestion | `docs/DEPLOIEMENT.md` section 10 ; schéma `on delete restrict` | RGPD : pas de procédure écrite pour une demande d'effacement ou d'export complet d'un agent (seul l'export du journal existe), alors que les preuves ont 6 ans de conservation. La désactivation sans suppression est cohérente, mais la réponse à donner à l'agent n'est pas documentée | Rédiger la procédure (ce qui est conservé, base légale, délai, export complet d'un agent) | Lecture de `docs/` | Corrigé (22/12) : procédure `docs/PROCEDURE-RGPD.md`, fonction `api_admin_erase_agent` (admin seul, agent désactivé) et bouton, tests SQL « A-15 » et local S99. Dépend de Quentin : durée de conservation et point de départ (marqueur dans `docs/A-FOURNIR-APPLICATION.md`) |

## 5. Matrice des scénarios (S01 à S82, 45 scénarios numérotés)

- **SQL (pglite)** : couverts par un test nommé : 44 sur 45. Non couvert en SQL : **S81** (il concerne le build, testé dans `outils/build-contenu.test.mjs` : la cible prod n'écrit rien dans `src/data/`).
- **Local (`node --test`)** : couverts par un test nommé : 45 sur 45.
- **Vérification manuelle S81 par moi** : bundle de production, 0 extrait de contenu sur 4 608. Aucun test automatique ne lit le `dist/` construit : à ajouter (A-02).

| Famille | Scénarios | SQL | Local |
|---|---|---|---|
| Déblocage et progression | S01 à S07 | couverts | couverts |
| Quiz | S10 à S20 | couverts | couverts |
| Validation, outils, approbations | S30 à S33 | couverts | couverts |
| Journal et preuve | S40 à S43 | couverts | couverts |
| Attestations et ALUR | S50 à S55 | couverts | couverts |
| Droits | S60 à S65 | couverts | couverts |
| Assistance et qualité | S70 à S73 | couverts | couverts |
| Contenu | S80, S82 | couverts | couverts |
| Contenu | S81 | build seulement | couvert (build) |

**Scénarios manquants (à ajouter au catalogue)** :
1. Pulsations simultanées sur plusieurs leçons (A-04) : le test S42 vérifie la vitesse pour une seule leçon.
2. Déduction des bonnes réponses par `ok` sur plusieurs jours (A-03).
3. Deux soumissions simultanées de la même tentative, deux onglets, deux démarrages en même temps : le code verrouille les lignes (`for update` sur le profil et sur la tentative), mais pglite n'a qu'une connexion et ne peut pas le prouver ; test à rejouer sur un vrai Postgres.
4. Soumission instantanée et tentative ouverte très ancienne (A-12).
5. Agent désactivé : lecture directe (A-11).
6. Troncature de `heartbeats` et suppression par `service_role` (A-08, A-09).
7. Build de production : refus de publier si le `dist/` contient du texte de quiz (A-01, A-02).

## 6. Parité des adaptateurs

- **Surface** : mêmes 52 méthodes (le local ajoute `reset`, `advanceTime`, `addActiveSeconds`, `now`, outils de démo). Aucune méthode manquante côté Supabase.
- **Divergences de comportement** :
  1. **Minuteur de pulsation** : local par agent, SQL par leçon (A-04). L'adaptateur local est le plus sûr des deux ; la production est la plus faible.
  2. **Pulsation après un long silence** : SQL crédite jusqu'à 20 s sans borne par le temps écoulé quand l'écart dépasse 120 s ; le local borne toujours par le temps écoulé plus une tolérance.
  3. **Rapport d'échec** : identique dans les deux (`ok` par question), donc la même faiblesse A-03.
  4. **Module déjà validé** : le SQL ne crédite plus de temps sur un module validé (fonction `api_track_heartbeat`) ; la fonction locale `crediterPulsation` ne contient pas ce garde-fou (non vérifié au niveau de l'API locale).
- Conclusion : parité de surface et de contrat, divergence sur un point de preuve.

## 7. Notes par domaine

| Domaine | Note /5 | Justification |
|---|---|---|
| Droits | 4 | RLS sur 31 tables, aucune écriture directe, toutes les fonctions `security definer` avec `search_path` fixé et fermées à anon, élévation et lecture directe impossibles dans toutes les tentatives. Retrait pour A-03 (fuite par déduction) et A-11 |
| Preuve | 2,5 | Journal et attestations en ajout seul réels contre l'API ; mais temps cumulable en parallèle (A-04), `heartbeats` sans protection de vidage (A-09), tables de preuve modifiables par `service_role` (A-08) |
| Parité | 3 | Même surface, mêmes erreurs, même quiz ; divergence du minuteur (A-04) et pas de test de parité automatique entre les deux |
| Front | 3,5 | Aucun `innerHTML`, double assainissement (build puis navigateur), pas de script externe, lien magique sans création de compte, 0 vulnérabilité ; retrait pour les en-têtes non appliqués sur Vercel et `unsafe-inline` (A-06) |
| Maintenabilité | 3 | Séparation domaine, API, UI nette, tests nombreux (185 au total) et utiles ; retrait pour lint et build qui divergent (A-05), docs décalées (A-13), seed en retard |
| Exploitation | 2,5 | Guide détaillé et pédagogique, sauvegardes et clés bien traitées ; retrait pour la commande de build erronée (A-01), le `dist/` démo à portée de main (A-02), l'absence de procédure RGPD (A-15) et de supervision décrite |

## 8. Éléments contrôlés sans constat

Fonctions `api_*` (45 ou plus) toutes `security definer`, `search_path` fixé, `revoke` du public et d'anon ; aucun SQL dynamique hors boucle de droits ; schéma `private` fermé ; création de profil réservée aux comptes invités et rôle jamais lu des métadonnées ; `attempt_keys` et `answer_keys` réservés aux admins ; instantané de tentative figé par déclencheur ; seuil inclusif, quota glissant avec heure ; fonction d'invitation (`verify_jwt = true`, contrôle admin par la base avec le jeton de l'appelant, clé de service lue dans l'environnement de la fonction, CORS restreint à `SITE_URL`) ; `signInWithOtp` avec `shouldCreateUser: false` et réponse neutre pour un e-mail inconnu ; aucun secret dans le code ni les docs.

## Journal du correcteur (21/12/2026)

| Constat | Fichiers modifiés | Preuve |
|---|---|---|
| A-01, A-02 | `docs/DEPLOIEMENT.md`, `package.json` (`build:prod` + `verifier-dist.mjs`), `vite.config.js`, `outils/garde-build.mjs`, `outils/verifier-dist.mjs`, `vercel.json`, `.gitignore` | `outils/garde-build.test.mjs` (3 tests) ; `npm run build` démo passe en local |
| A-03 | `src/domain/quiz.js`, `src/ui/quiz.js`, `supabase/functions.sql` (`attempt_result`), `supabase/schema.sql` (politique `attempt_answers`), `docs/CONTRAT-API.md` | tests domaine, local S19, SQL « A-03 » (5 échecs, aucun `ok`) |
| A-04 | `supabase/schema.sql` (`profiles.last_beat_at`), `functions.sql` (`api_track_heartbeat`), parité locale (module validé) | SQL « A-04 » (20 tours x 3 leçons ≤ temps réel), local « A-04 » |
| A-05 | `outils/lint-contenu.mjs` | `build-contenu.test.mjs` : lint et build strict refusent pareil ; lint réel : 0 erreur après correction du contenu par l'autre agent |
| A-06 | `index.html`, `public/theme.js`, `public/_headers`, `vercel.json` | build démo OK |
| A-08, A-09, A-11 | `supabase/schema.sql` | SQL « A-08 / A-09 / A-11 » |
| Scénarios manquants | 1, 2, 5, 6, 7 couverts (S90 à S97 dans `docs/SCENARIOS.md`) ; 3 (concurrence réelle) et 4 (A-12) non couverts, voir ce fichier | |

Résultats : `npm test` 125 réussis, `test:sql` 77 sur 77, `contraste` 84 paires 0 insuffisante, `build` OK. Non traités : A-07, A-10, A-12, A-15 (Quentin), plafond de tentatives longue période, chargement du contenu à la demande.

## Journal du correcteur (22/12/2026, C-13)

A-07 : déjà conforme dans le code, vérifié. A-15 : `supabase/functions.sql` (`api_admin_erase_agent`), `src/api/local/api.js`, `src/api/supabase.js`, `src/admin/equipe.js`, `docs/PROCEDURE-RGPD.md`, `docs/CONTRAT-API.md`, `docs/SCENARIOS.md` (S99). `test:sql` 79 sur 79, `npm test` 130.
