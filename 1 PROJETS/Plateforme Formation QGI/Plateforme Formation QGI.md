---
type: project
status: active
created: 2026-11-07
---

# Plateforme Formation QGI (L'Académie)

Portail interne de formation et d'habilitation des conseillers, inspiré de l'ergonomie de La Fabrik AI, en dark mode charte QGI (Bleu Pétrole `#1a5873`, Jaune Doré `#fdb92e`, Rose Fuchsia `#ff68c4`).

Cadre de travail : [[Process - Création d'outil]]. Contexte : [[Recrutement Dunkerque]], [[Code de Deontologie et de Bonnes Pratiques]] (Art. 4, habilitation CRM).

## Décisions (09/11/2026)

- **Objectif** : habiliter et intégrer les agents, puis les former en continu. Usage interne uniquement.
- **Taille** : moins de 10 agents à 12 mois.
- **Sécurité** : validation côté serveur. L'agent ne peut pas s'auto-valider. Le déblocage final de l'habilitation CRM reste une validation manuelle de Quentin ou Lydie.
- **Pilotage** : journal daté par agent et par module, exportable comme preuve des 14h ALUR.
- **Vidéos** : YouTube non répertorié, intégré sans afficher les liens. Migration possible plus tard vers Bunny ou Vimeo avec restriction de domaine.
- **Fonctionnalités exclues** : communauté/chat, gamification, IA intégrée, paiement, inscriptions publiques.
- **Domaine** : `quentin-gallot-immobilier.fr`. APIMO gère le DNS actuel et Quentin quitte APIMO en mai 2027, donc aucune dépendance à APIMO : démarrage sur l'adresse gratuite de l'hébergeur, sous-domaine branché après récupération du contrôle du DNS.
- **Stack** : Supabase (comptes, données, droits), Vercel ou Cloudflare Pages (hébergement), Resend (e-mails de connexion).

## Modèle de contenu (13/11/2026)

Structure : **Parcours → Étapes → Leçons → Quiz**, plus **Accès** (outils verrouillés) et **Journal** (preuve datée).

| # | Étape | Débloque |
|---|---|---|
| 1 | Onboarding | Tableau de bord |
| 2 | Juridique N1 (+ 2.1 formations CRM) | Apimo |
| 3 | Deviens la REF partie 1 | La Loupe, Canva Pro |
| 4 | Estimation | Première estimation sur La Loupe |
| 5 | Juridique N2 (mandat de vente) | Modelo, partie contrats (validation manuelle) |
| 6 | Juridique N3 (compromis) | Prérédaction des compromis |
| 7 | Deviens la REF partie 2 | Reste de la formation |
| 8 | Gestion locative | Vente du produit gestion locative |
| 9 | Location | Prise de biens en location |

- **Enchaînement** : 3 → 4 et 5 → 6 → 7 en séquence. 8 et 9 en parallèle, accessibles après un palier (à affiner à l'usage).
- **Étapes 4 et 5 obligatoires** : la plateforme ne contrôle pas Apimo, La Loupe ni Modelo. Le vrai verrou est que Quentin ne crée le compte ou la licence qu'après validation. Notification à Quentin dès qu'un agent valide.
- **Étape 5** : deux formations au choix (celle de Quentin ou la gratuite de Modelo), une seule à réussir.
- **Leçons** : vidéo, document, lien externe, replay.
- **Quiz** : banque de questions par étape, tirage différent à chaque essai.
  - Seuil de réussite : **80 % minimum**.
  - Essais : **3 par jour** (validé 13/11). Retentative immédiate autorisée dans la limite du quota quotidien, sinon attente de 24 h.
- **Phasage** : V1 = tableau d'onboarding, parcours, quiz, accès verrouillés, journal. V2 = replays, calculateurs (frais d'agence, gestion locative, location), cours IA et prompts. V3 = tableau de bord d'objectifs (actions jour, semaine, mois, trimestre, année).
- **À traiter à part, après la V1** : certification des formations pour valider les heures des agents (Qualiopi, confirmé par Quentin le 13/11). Lourd pour moins de 10 agents, à vérifier avant toute promesse.

## Module Mandat de vente et reconnaissance des heures (08/12/2026)

Premier module produit entièrement par GÉRARD (cours, fiches de rappel, checklists de pièces, quiz), pour l'étape 5. Conçu dès le départ aux exigences de reconnaissance, la bascule se fera plus tard.

- Recherche juridique : [[Recherche juridique - Mandat de vente]] (brouillon, références notées selon leur fiabilité, à faire relire par un avocat ou la garantie financière avant diffusion)
- Cadre de reconnaissance : [[Cadre Qualiopi et loi Alur]] (brouillon)
- Constat clé (à confirmer) : une formation purement interne ne valide aucune heure Alur (art. 4 décret 2016-173). Le numéro de déclaration d'activité (NDA) suffit, **Qualiopi n'est pas exigé** pour l'Alur. Qualiopi seulement si l'agence vend ses formations à l'extérieur
- À vérifier avant décision : DREETS Hauts-de-France (NDA via conventions avec les agents commerciaux), CCI, avocat (risque de requalification), OPCO EP pour les salariés
- Atout (dit par Quentin le 08/12/2026) : l'objet social des statuts de la société inclut déjà la formation, utile pour la déclaration d'activité
- IAD et Safti valident des heures Alur via leur propre organisme de formation déclaré (Safti : formations certifiées Qualiopi), ce qui confirme le scénario déclaration d'activité
- **Nouvelle formation produite le 09/12/2026** : 8 modules (cours, fiches de rappel, checklists, quiz de 137 questions, sources), brouillon à relire par un juriste. Plan et décisions attendues : [[00 Programme et conventions]]. Contenu : `Module Mandat de vente/Contenu/`
- Formation actuelle de Quentin : Google Classroom, thème « Le mandat de vente », 10 vidéos YouTube non répertoriées (environ 105 min). Transcrites en local le 09/12/2026. Transcriptions **privées** (elles contiennent des biens réels) : `3 RESSOURCES/Transcriptions formation mandat de vente/`
- Audit des 10 leçons : [[Audit de la formation actuelle]] (11 erreurs critiques, lacunes, points Modelo à revérifier). Anonymiser les biens réels montrés dans les leçons 1.03, 1.05 et 1.10 dans la nouvelle version

## État au 21/12/2026 : formation complète et application construites

Verdict de l'audit : prête pour relecture juridique et essai fermé en démo, pas prête pour de vrais agents. Détail : [[Audit final 2026-12-21]].

- **Contenu** : 53 modules, 9 étapes, 984 questions, 274 000 mots de cours. Lint : 0 erreur. Dossiers : `Parcours/E1 à E9` et `Module Mandat de vente/Contenu/`. Documents socles : `Parcours/Documents socles/`. Cahier des charges : [[00 Cahier des charges contenu]]. Conformité ALUR et NDA : [[01 Grille de conformité ALUR et NDA]]. Décisions à trancher : [[Décisions et hypothèses]]
- **Application** : `Académie QGI/` (espaces agent et administrateur, adaptateur démo et adaptateur Supabase, 48 fonctions serveur). 128 tests, 78 tests SQL, contraste 0 défaut. Guide : `Académie QGI/docs/` (ARCHITECTURE, DEPLOIEMENT, ECRANS-AGENT, ECRANS-ADMIN)
- **Contrôle** : équipe de contrôleurs (skills `formation-controleur-*`, `formation-correcteur`, `formation-audit-final`), 12 rapports et 3 revérifications dans `Parcours/Contrôles/`. 17 Bloquants trouvés, tous corrigés. Il reste des Majeurs ouverts (voir l'audit)
- **Ce que seul Quentin peut débloquer** : [[Registre des apports de Quentin]] (à fournir, à valider, à vérifier, captures), avec en tête : déclaration du NDA (sans lui, aucune heure ne vaut ALUR), création des comptes Supabase et Resend, hébergement, relecture juridique sur Légifrance, décisions de conception
- **Limite connue** : Légifrance inaccessible pendant tout le travail, donc aucun texte de niveau A relu. Tout le droit est à reconfirmer par un juriste

## Architecture et navigation (13/11/2026)

- **Espace agent** : Mon tableau (accueil : progression, prochaine étape, grille d'outils actifs ou verrouillés), Mon parcours (9 étapes), Mon journal (export). V2 : Replays, Outils (calculateurs, cours IA, prompts). V3 : Mes objectifs.
- **Espace admin** : Équipe, Validations (file des déblocages manuels avec notification), Contenu (leçons, quiz, versions), Journal global (export par agent).
- **Outils** : Gmail actif dès le début. Systeme.io optionnel, abonnement à la charge de l'agent. Menu latéral gauche : Ma formation (tableau, parcours, journal), Pour travailler (replays, calculateurs, IA et prompts, V2), Mes résultats (objectifs, V3). Maquette : `Maquette_Espace_Agent.html`.
- **Droits** : Quentin et Lydie ont exactement les mêmes droits admin.
- **Connexion** : lien magique par e-mail (Resend), sans mot de passe.
- **Édition du contenu** : à trancher après la maquette `Maquette_Admin_Contenu.html` (éditeur intégré ou fichiers gérés par GÉRARD).

## Fichiers

- `Plateforme_Formation_QGI.html` : prototype d'interface (LocalStorage). Sert de maquette, pas de version de production.

## Roadmap

- [x] Prototype d'interface
- [x] Cadre en 10 points
- [x] Modèle de contenu (parcours, étapes, leçons, quiz, accès, journal)
- [x] Versionnage simple en V1 : chaque validation enregistre dans le journal le numéro de version de la leçon et du quiz passés. Pas d'historique complet ni de retour arrière (validé 13/11)
- [x] Architecture et navigation (maquettes `Maquette_Admin_Contenu.html` et `Maquette_Espace_Agent.html`)
- [ ] Récupérer le contrôle du DNS (voir ci-dessous). Mail envoyé à APIMO le 13/11/2026 (titulaire, renouvellement du 30/05/2027, procédure de restitution, ajout d'enregistrements DNS). En attente de réponse
- [x] Schéma de données et règles de sécurité rédigés : [[Schéma de données]] et `schema_supabase.sql` (non testé)
- [ ] Création du compte Supabase, exécution du schéma, fonctions serveur (`start_attempt`, `submit_attempt`)
- [ ] Tests mobile et reprise de session
- [ ] Design et motion design (en dernier)

## Indépendance vis-à-vis d'APIMO (échéance mai 2027)

Risque : domaine, DNS et e-mails dépendent d'APIMO. À sécuriser avant le départ :
1. Identifier le **registrar** du domaine et le titulaire (doit être Quentin, pas APIMO).
2. Obtenir l'accès à la zone DNS ou le code de transfert.
3. Recenser ce qui passe par le domaine (site, boîtes mails, signatures).
   - **Whois du 13/11/2026** : registrar **Gandi**, titulaire masqué (anonyme), contacts admin et technique = **APIWORK** (société d'APIMO). Serveurs DNS chez Gandi, mails sur Google (MX Google). Création 30/05/2022, **expiration 30/05/2027**, soit le mois du départ d'APIMO. Correction de Quentin (13/11) : il a transféré le domaine à APIMO pour la gestion du site, un mail le prouve. Le domaine est donc géré chez Gandi par APIMO (APIWORK contact admin et technique), la zone DNS est entre leurs mains. Reste à savoir qui est titulaire (masqué au whois) et à relire le mail de transfert.
   - **Messagerie (console Google, 13/11)** : MX ancien format (fonctionne), SPF sans Google (« Attention »), DKIM manquant. À corriger dans la zone DNS, donc via APIMO tant qu'ils la gèrent. Pour l'académie : envoyer les liens Resend depuis un sous-domaine dédié pour ne pas toucher au SPF principal.
   - **Réponse d'APIMO (13/11/2026)** : le contact propriétaire du domaine est **Quentin GALLOT** (adresse mail du contact : alias anti-spam o2switch, pas sa vraie boîte, donc les avis de renouvellement ne lui arrivent pas). Le renouvellement est assuré par leur service administratif, sans changement des contacts. Restitution : demande à `corporate@apimo.com`, sans délai ni procédure précisés. DNS : APIMO intègre les enregistrements fournis par Quentin.
   - **Messagerie, correction** : le SPF contient déjà Google, APIMO et mailingwhise (le « Attention » de la console venait d'un format non standard, pas d'un manque). DMARC existe en `p=none` (surveillance). Seul le DKIM manque vraiment.
   - **Réponses d'APIMO (16/11/2026)** : adresse de contact du domaine modifiée, enregistrement DKIM `google._domainkey` ajouté et visible dans le DNS public (vérifié). Restitution : APIMO peut transmettre un **code Auth** (code de transfert) sur demande à corporate@apimo.com, pour lancer le transfert chez le futur prestataire. Code pas encore demandé : à faire au moment de quitter APIMO, après avoir choisi où héberger le domaine.
   - **À faire (statut)** : DKIM à activer dans la console Google (« Lancer l'authentification »). Les points ci-dessous sont traités sauf le transfert. Avant : faire mettre à jour l'adresse de contact du domaine vers une vraie boîte de Quentin, obtenir par écrit la procédure et le délai de restitution avant mai 2027, faire ajouter le DKIM. Pour l'académie : sous-domaine dédié à Resend, à faire ajouter par APIMO.
   - **16/12/2026** : domaine suspendu quelques heures (adresse du contact propriétaire non validée), réglé. Au moment du transfert hors APIMO, valider aussitôt le mail de Gandi ou du nouveau prestataire. Détail : [[Refonte Site Web]].
4. Ne pas lier l'académie au DNS d'APIMO tant que ce n'est pas fait.
