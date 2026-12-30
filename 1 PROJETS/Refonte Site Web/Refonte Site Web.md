---
type: context
status: active
deadline: 2026-10-15
---

# Refonte Site Web

## Description

Ce projet vise à planifier, structurer et piloter la refonte et l'optimisation globale du site internet de l'agence `https://quentin-gallot-immobilier.fr/fr/` géré par notre prestataire CRM APIMO (via leur CMS Bento) et le blog REALTIX. L'objectif est de moderniser le rendu visuel, d'optimiser l'expérience utilisateur (UX) pour la capture de leads vendeurs, de valoriser nos éléments de réassurance exclusifs (14 ans d'expérience, M6, vidéo pro) et de structurer le référencement naturel et génératif (SEO & GEO).

## Objectifs clés (Roadmap Pas à Pas)

1. **Charte graphique & Logo :** Changement de logo et intégration de la nouvelle charte couleur (avec explications techniques claires pour APIMO).
2. **Mise en avant M6 "100% Immo" :** Valorisation forte de l'émission avec photos, liens et intégration de replays pour asseoir l'autorité.
3. **Résolution des bugs du site :** Établir une liste claire et documentée des bugs graphiques/techniques (avec captures).
4. **Nouvelle page Location & Gestion :** Création d'une vraie page dédiée à nos services de gestion locative et mise en location.
5. **Nouvelle section / page "Biens Vendus" :** Valoriser notre historique de réussite commerciale auprès des futurs vendeurs.
6. **Nouvelle page Recrutement & Équipe :** Une vraie page pour attirer de nouveaux conseillers indépendants et valoriser notre équipe nationale (Flandres, Dunkerquois, Bretagne, etc.).
7. **Silos SEO & Données structurées GEO :** Balisage Schema.org JSON-LD (RealEstateAgent, Person, Review) et création des pages piliers territoires pour dominer Google et les moteurs IA (ChatGPT, Perplexity).

## Documents liés

- [[Process - Texte video immo]]
- [[Communication]]
- `1 PROJETS/Refonte Site Web/Brief Refonte APIMO.md` *(Master Brief complet consolidé)*

## Retour APIMO (18/11/2026)

Brief envoyé, réponse de Guillaume FONT (APIMO) :

- **Partie 2 (BUG-01 à BUG-05) :** annoncée corrigée. Vérifié en ligne : un seul H1 sur l'accueil (BUG-05 ok), JSON-LD en place. BUG-01 à 04 à contrôler sur mobile.
- **JSON-LD (partie 5) :** posé sur l'accueil. Point à corriger : les liens `sameAs` (Instagram, LinkedIn, YouTube) ne correspondent pas aux vrais comptes du site, et le téléphone est celui de la page équipe (07 48 80 82 35). Adresse, coordonnées GPS et `priceRange` à valider.
- **Reste du brief (charte, blocs accueil, nouvelles pages, piliers territoires) :** hors abonnement, **devis** à venir d'un expert APIMO. À attendre puis arbitrer.
- **Encore en place sur le site :** titre `About us` sur `/notre-equipe`, Lydie notée « Gérant », titre générique sur `/estimation`, texte `[votre email de contact]` sur `/recrutement`.

## DNS et messagerie (diagnostic du 03/12/2026)

Depuis la reprise du domaine par APIMO, certains destinataires reçoivent mal les mails. Diagnostic : la configuration mail est saine (MX Google, SPF valide incluant APIMO et Whise, DKIM Google publié, DMARC `p=none`, aucune liste noire). Les mails sont acceptés puis classés en indésirables chez les destinataires aux filtres stricts (ex. hébergement OVH).

- APIMO a ajouté un enregistrement générique `*` : tout sous-domaine (`mail.`, `smtp.`) pointe vers son serveur web. À garder en tête pour tout paramétrage de messagerie
- Les mails envoyés depuis APIMO ou Whise ne portent pas de signature DKIM au nom du domaine
- À faire : vérifier que le DKIM est « actif » dans Google Admin, puis passer le DMARC en `p=quarantine`

## Panne du domaine (16/12/2026)

- Site et mails hors service : domaine suspendu par Gandi (`clientHold`) à 11 h 03, l'adresse du contact propriétaire (Gmail personnel de Quentin, mise en place par APIMO le 16/11) n'ayant pas été validée
- Réglé par le lien de validation reçu sur ce Gmail (expéditeur `noreply@domainnameverification.net`) : suspension levée à 13 h 18, service rétabli à 15 h 26
- À retenir : après tout changement de contact ou transfert du domaine, valider aussitôt le mail de Gandi

## Prototype hors APIMO : « Votre maison » (25/12/2026)

Demande de Quentin : un site exceptionnel, sans se fier au site ni au style actuels, sans rien inventer. Prototype local, **rien n'est publié**. Dossier `site-agence/` à la racine du workspace.

- **Page phare** `http://localhost:5210/maison/` : le visiteur tape son adresse, sa maison apparaît en 3D (bâtiments IGN, cadastre), avec sa lumière heure par heure et les maisons vendues autour, puis l'invitation à faire venir Quentin ou Lydie. Image à garder, lien à partager
- **Première version** `http://localhost:5210/` : carte 3D des prix de 29 communes, une page de prix par commune, carnet de vente (validité des diagnostics)
- **Relancer l'aperçu :** configuration `site-agence` de `.claude/launch.json`. **Refabriquer :** `node source/construire.mjs` et `node source/maison/construire.mjs` depuis `site-agence/`

**Piste proposée par GÉRARD, à valider :** « Votre maison » en accueil, pages de prix et carnet refaits dans ce style, APIMO gardé pour les annonces.

**Questions ouvertes pour Quentin :**
- [x] Refaire tout le site autour de « Votre maison » ? Non (28/12/2026) : jolie mais gadget, peu d'informations utiles, pas de retour à l'accueil. Voir la section suivante
- [ ] Chaque vendeur a-t-il son groupe WhatsApp ou Messenger ? « 23 ventes pour le duo au 3 décembre » est-il juste ?
- [ ] Quel numéro garder : 07 48 80 82 35 ou 07 66 16 50 81 (les deux sont sur le site actuel) ?
- [ ] Demander à APIMO si les annonces peuvent alimenter un site externe, et à quel prix

**Avant une mise en ligne :** brancher le formulaire, copier les ventes chez nous (le service du Cerema utilisé est un serveur de test), vérifier les conditions de réutilisation des ventes et la page de confidentialité, héberger les polices, tester sur un vrai téléphone.

## Prototype orienté vendeurs (28/12/2026)

**Décision de Quentin :** la priorité absolue du site est de trouver des vendeurs. Les acheteurs attirent des visiteurs, et selon lui un sur deux ou trois est aussi vendeur. Prototype local, **rien n'est publié**.

- **Accueil** `http://localhost:5210/` : six phrases de vendeurs (issues de [[Offres Acquisition Meta]]), une maison dessinée qui change selon la phrase, un outil gratuit derrière chacune
- **Outils :** deux calendriers (vendre avant d'avoir trouvé), second avis sur les ventes réelles (bien qui ne se vend pas), table de famille (succession), qui doit dire oui (séparation), ventes année par année (bon moment)
- **Carte** `/carte/` : 7 384 ventes d'une seule maison, 2021 à 2025, 29 communes. Relief par commune, section du cadastre, puis maison vendue. Mode budget du rouge au vert. Écoles, commerces, santé, gares
- « Votre maison en 3D » est gardée comme outil secondaire. Menu identique partout
- **Règle DVF :** pas de réidentification ni d'indexation par les moteurs. La carte montre la rue et l'année, sans numéro ; `/donnees/` est fermé dans `robots.txt`
- **Fabriquer :** `node source/construire.mjs`, puis `node source/maison/construire.mjs`. Données : `donnees/preparer.mjs`. Version du 25/12 gardée dans `site-agence/versions/`. Captures : `site-agence/apercus/2026-12-28 vendeurs/`

**À valider par Quentin :**
- [x] Style du 28/12 rejeté (« incroyablement moche », couleurs criardes, blocs façon jeu vidéo). Refait le 29/12, à valider
- [ ] Les conseils du « second avis » (prix, annonce, visites, offres, financement)
- [x] Le rappel sous 24 h annoncé sur les pages de situation (oui de Quentin, 29/12/2026)
- [ ] Les textes de droit (succession, séparation), sources officielles lues le 28/12/2026
- [ ] Ajouter les ventes du 1er semestre 2026 (publiées en octobre, sans position sur la carte)

## Refonte visuelle « Les lumières » (29/12/2026)

Retour de Quentin : couleurs criardes, rien de moderne, pas notre direction artistique, maisons en relief ratées. Tout le visuel est refait selon [[Identité visuelle]], **rien n'est publié**.

- **Idée :** la vraie photo aérienne de l'IGN, assombrie au crépuscule (bleu pétrole, horizon doré comme les miniatures). Chaque maison vendue entre 2021 et 2025 est une lumière allumée. Une vue par commune (29)
- **Carte :** plus de blocs en relief. La lumière est plus claire quand le m² est plus cher. En mode budget, les maisons trop chères s'éteignent (remplace le rouge et vert)
- **Deux situations ajoutées, validées par Quentin :** parent en maison de retraite (qui peut signer), mutation (calendrier à rebours)
- **À retenir :** pour vendre avec une habilitation familiale, le juge demande au moins deux avis de valeur (service-public.gouv.fr, F33367). Porte d'entrée pour l'agence
- La page 3D « Votre maison » est retirée des menus (fichier gardé)
- **Sur téléphone, même Wi-Fi que le Mac, aperçu lancé :** `http://192.168.1.16:5210` (l'adresse peut changer)
- Fabrication des vues : `site-agence/donnees/vues/`. Version précédente : `site-agence/versions/2026-12-28-source`
