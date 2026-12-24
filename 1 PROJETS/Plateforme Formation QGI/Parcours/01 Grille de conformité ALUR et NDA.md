---
type: projet-note
status: actif
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Grille de conformité ALUR et NDA

Tire de [[Cadre Qualiopi et loi Alur]] (recherche du 08/12/2026, brouillon) les exigences qu'une formation à distance doit prouver pour compter dans les heures de formation continue de la loi ALUR (décret 2016-173 du 18/02/2016) et pour pouvoir, plus tard, être déclarée sous un numéro de déclaration d'activité (NDA). Sert de **grille d'audit** : chaque ligne reçoit un statut (✅ couvert, 🟡 partiel, ❌ manquant, 🔴 dépend de Quentin) avec la preuve.

**Rappel essentiel :** tant que l'agence n'a pas de NDA et d'attestations conformes, **aucune heure de ces modules ne valide l'obligation ALUR**. L'application et les documents le disent clairement et ne promettent jamais « validé ALUR » sans NDA renseigné.

## A. Contenu (rédaction des modules)

| Id | Exigence | Base | Où se prouve |
|---|---|---|---|
| C1 | Une fiche programme par module : intitulé, objectifs opérationnels mesurables, prérequis, public, contenu détaillé, durée estimée en heures, modalité « à distance, asynchrone », modalités d'évaluation, moyens d'assistance, version et date | L. 6353-1 s., D. 6313-3-1, programme préétabli (NDA) | `Fiche programme.md` de chaque module |
| C2 | Rattachement à un ou plusieurs domaines du décret (juridique, économique, commercial, déontologie, technique, transition énergétique) | art. 3 décret 2016-173 | frontmatter `themes_alur` |
| C3 | Lien direct avec l'activité exercée (négociation, entremise, engagement pour le compte de l'agence) | art. 3 | cours, exemples de rendez-vous |
| C4 | Séparation nette entre formation continue et tutoriels d'outil ou accueil (`formation_continue: false`) | bonne pratique de preuve | frontmatter |
| C5 | Parcours contenant, pour chaque agent sur 3 ans, **au moins 2 h de non-discrimination à l'accès au logement** et **au moins 2 h sur les autres règles déontologiques**, minutes réellement dispensées | art. 3 | somme des `non_discrimination_minutes` et `deontologie_minutes` |
| C6 | Évaluation des acquis par module (quiz, seuil 80 %), banque assez large pour des tirages différents (14 questions minimum), correction commentée | D. 6313-3-1 (évaluations qui jalonnent ou concluent), L. 6353-1 (résultats de l'évaluation sur l'attestation) | `Quiz.md` |
| C7 | Versionnage : chaque module a une version et une date, l'ancienne version est conservée, la version suivie est inscrite dans le journal | preuve de veille, bonne pratique | frontmatter, journal |
| C8 | Sources citées avec date de consultation et fiabilité ; veille juridique datée | Qualiopi ind. 23 s. (futur), qualité du contenu | `Sources et points à vérifier.md` |
| C9 | Transcription et accessibilité des contenus : tout contenu est du texte (pas de vidéo sans transcription), tableaux lisibles, pas d'information portée par la couleur seule | Qualiopi ind. 26 (futur), obligation d'accessibilité | cours en texte |
| C10 | Exactitude juridique au 21/12/2026 et distinction loi / jurisprudence / règle interne | qualité, responsabilité | relecture juridique |
| C11 | Relecture par un juriste ou avocat ou la garantie financière avant diffusion | prudence | 🔴 Quentin |

## B. Application (espace de formation)

| Id | Exigence | Base | Preuve attendue |
|---|---|---|---|
| A1 | Journal horodaté côté serveur, non modifiable par l'agent : connexion, déconnexion, temps actif par leçon, progression, résultats de quiz, **adresse IP** | D. 6313-3-1, critères AGEFICE e-learning, ind. 19 | table de journal + export |
| A2 | Mesure du temps réel : détection d'inactivité, durée de visionnage ou de lecture réellement active, durée minimale cohérente avec la durée annoncée | idem | pulsations serveur plafonnées |
| A3 | Évaluations tracées : date, nombre d'essais, questions posées, réponses, score, version du module | L. 6353-1 | tables de tentatives |
| A4 | Test de positionnement à l'entrée du parcours et par étape | ind. 4 et 8 (futur) | enregistré par agent |
| A5 | Questionnaire de satisfaction à la fin de chaque module, résultats stockés | ind. 30 (futur) | table + synthèse admin |
| A6 | Assistance technique et pédagogique tracée : canal, délai de réponse annoncé, historique | D. 6313-3-1 | demandes d'assistance |
| A7 | Génération d'attestation par module et par période avec les mentions de l'article 5 du décret : organisme et NDA, identité du stagiaire, intitulé, objectifs, contenu, durée en heures, date de réalisation, modalité, résultat de l'évaluation, thèmes déontologie et non-discrimination, signature. **Filigrane « non valable » tant que le NDA n'est pas renseigné** | art. 5 décret, L. 6353-1 | PDF ou page imprimable |
| A8 | Compteur ALUR par agent : heures par année civile et sur un cycle fixe de 3 ans à partir de la date d'habilitation (règle appliquée par le code ; fenêtre de 3 ans glissants non retenue) `[À VÉRIFIER : lecture exacte de la période de 3 ans du décret n° 2016-173 auprès de la DREETS]`, dont déontologie et non-discrimination, date de départ de l'obligation | art. 2 et 3 | écran agent et admin |
| A9 | Export de preuve par agent et par période (CSV et PDF) | contrôle CCI, DREETS | bouton export |
| A10 | Conservation des données de suivi au moins 6 ans, information RGPD de l'agent (collecte de l'IP et du temps), base légale, droits | RGPD, bonne pratique | politique + page |
| A11 | Accessibilité : navigation clavier, contrastes en thème clair et sombre, sous-titres ou transcription, champ « besoin d'adaptation » à l'inscription | ind. 26 (futur) | tests |
| A12 | Réclamation et signalement (violences, harcèlement, discriminations) tracés, avec procédure écrite | ind. 12 et 31 (futur) | formulaires + registre |
| A13 | Règlement intérieur et livret d'accueil consultables, acceptation tracée | L. 6352-3 s. [À VÉRIFIER : portée en formation à distance] | acceptation en journal |
| A14 | Sécurité : l'agent ne peut ni s'auto-valider ni lire les bonnes réponses ni modifier son journal ; aucune inscription publique ; Quentin et Lydie mêmes droits admin | décision 09/11/2026 | schéma, politiques RLS, tests |
| A15 | Attestations et journal conservent la version du module suivie | C7 | champs de version |
| A16 | Étape 5 : validation manuelle de Quentin ou Lydie avant déblocage de Modelo contrats ; notification | décision 13/11/2026 | file de validations |

## C. Organisation (hors code, dépend de Quentin)

| Id | Exigence | Statut attendu |
|---|---|---|
| Q1 | Déclaration d'activité (NDA) auprès du SRC de la DREETS Hauts-de-France, sur MAF, après une première convention signée avec un tiers | 🔴 Quentin |
| Q2 | Modèle de convention de formation entre l'agence (organisme) et l'entreprise de l'agent, relu | 🟡 modèle à fournir par GÉRARD, 🔴 relecture |
| Q3 | Bilan pédagogique et financier annuel (BPF) avec activité réelle | 🔴 Quentin |
| Q4 | Intervenants déclarés (titres, qualités, lien contractuel) : CV de Quentin et Lydie | 🔴 Quentin |
| Q5 | Règlement intérieur applicable aux stagiaires validé | 🟡 projet à fournir, 🔴 validation |
| Q6 | Avis d'un avocat : risque de requalification du contrat d'agent commercial par une formation obligatoire | 🔴 Quentin |
| Q7 | Attestation CFP de chaque agent (AGEFICE ou FIF PL) pour la question du financement | 🔴 Quentin |
| Q8 | CCI : pratique actuelle de contrôle des attestations des collaborateurs | 🔴 Quentin |
| Q9 | Référent handicap nommé | 🔴 Quentin |
| Q10 | Comptabilité distincte de l'activité de formation si elle est accessoire [À VÉRIFIER : seuils] | 🔴 Quentin |
| Q11 | Création du projet Supabase, du dépôt, de l'hébergement, du domaine ou sous-domaine, de Resend | 🔴 Quentin |
| Q12 | Choix : formation gratuite ou payante pour les agents (impact sur la déclaration d'activité) | 🔴 Quentin |
| Q13 | Qualiopi : non nécessaire pour l'ALUR, à envisager seulement si vente à l'extérieur | décision déjà prise (cadre) |

## D. Réponses par défaut proposées (à valider)

- Attestation : durée portée = durée du programme du module **si** module validé **et** temps actif suivi supérieur ou égal au seuil paramétré (défaut 100 % depuis la correction du 21/12/2026, ancien seuil de 60 % abandonné) ; sinon le temps suivi réel. [À VALIDER PAR QUENTIN : seuil]
- Conservation du journal : 6 ans. [À VÉRIFIER : durée exacte requise par l'ALUR, non fixée par le décret]
- Validation par module avec quiz de 10 questions tirées dans la banque (au moins 14).
