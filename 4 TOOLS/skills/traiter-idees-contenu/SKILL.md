---
name: traiter-idees-contenu
description: Gérer la session « 📥 INBOX COMMUNICATION » de Quentin : noter chaque idée de contenu dans le Google Sheet « Idées de contenu », puis produire les livrables demandés (script, description réseaux, carrousel, miniature, article de blog) avec les skills existants. À utiliser pour toute idée de contenu donnée au fil de l'eau, "traite mes idées", "regarde mon tableau d'idées", "ajoute cette idée", "pour l'idée X fais le script".
---

# Skill : Traiter les idées de contenu

Le tableau vit dans Google Sheets : https://docs.google.com/spreadsheets/d/13rBfrszHIJnvdNXs0twY5CIRpcLJShaSQ95Nf9RYm_g/edit
ID : `13rBfrszHIJnvdNXs0twY5CIRpcLJShaSQ95Nf9RYm_g`, onglet `Idées`.

## Mode INBOX COMMUNICATION

La session « 📥 INBOX COMMUNICATION » sert d'inbox à idées. Le Sheet est la mémoire : rien ne dépend de l'historique de la conversation.

**Quand Quentin envoie une idée** (texte, vocal transcrit, lien, article) :
1. Ajouter une ligne à la première ligne vide de `Idées` (colonnes Date, Idée, Description, Catégorie, Format, Statut, Notes) : date du jour (AAAA-MM-JJ), idée principale courte, description reformulée à partir de ses seuls mots, catégorie et format déduits, statut « Idée ». Priorité et « Gérard doit » vides.
2. Catégorie ou format impossible à déduire : poser une question courte avant d'écrire. Ne rien compléter à sa place, ne rien inventer.
3. Un lien ou un article : noter la source dans « Notes », et ne résumer que ce qui est lu.
4. Confirmer en une ligne : numéro de ligne, idée, catégorie, format. Ne rien produire sans demande.
5. Plusieurs idées dans un même message : les ajouter toutes en une seule écriture, puis lister.

**Quand Quentin demande du contenu sur une idée** (« pour l'idée X, fais le script et le carrousel ») :
1. Retrouver la ligne (par son titre ou son numéro). Doute entre deux lignes : demander.
2. Cocher les livrables demandés (Script, Description réseaux, Carrousel, Miniature), mettre « Gérard doit » sur « À traiter », puis suivre le process ci-dessous.

**Quand Quentin modifie une idée** (priorité, précision, abandon) : mettre à jour la cellule concernée uniquement.

**Reprise dans une nouvelle session** : relire `Idées!A:O`, résumer en trois lignes l'état (nombre d'idées, lignes « À traiter », dernières ajoutées) et continuer. À partir d'une quinzaine d'échanges, proposer d'ouvrir une nouvelle session qui reprend celle-ci.

## Calendrier et dates

- La colonne « Date » est la date de création de l'idée. « Date de publication » (colonne A) est la date prévue : c'est elle qui alimente l'onglet `Calendrier` (liste « À travailler maintenant » et grille du mois choisi en B16).
- Une idée sans date de publication n'apparaît pas dans le calendrier. Ne mettre une date en M que si Quentin la donne ou demande de planifier. Proposer alors un créneau libre (regarder les dates déjà prises) et le lui annoncer.
- La série « Série immeuble · » (COUDEKERQUE-BRANCHE) compte 18 publications : 8 vidéos clés environ toutes les 3 semaines (03/12/2026 au 29/04/2027), des carrousels entre elles, 2 avis face caméra et un article de blog. Dates provisoires, à décaler selon l'avancement réel du chantier.
- Le Sheet est en locale fr_FR : écrire les formules avec « ; » entre les arguments (pas de virgule) et citer l'onglet `'Idées'!`. Ne pas utiliser de littéraux de tableau `{a,b}`.

## Colonnes (ligne 1 = en-têtes, données dès la ligne 2)

Ordre actuel (Quentin a déplacé « Date de publication » en premier) : A Date de publication · B Date (création) · C Idée principale · D Description · E Catégorie · F Format · G Priorité · H Statut · I Gérard doit · J Script · K Description réseaux · L Carrousel · M Miniature (cases à cocher) · N Lien du contenu · O Notes

**Toujours relire la ligne 1 avant d'écrire** : Quentin peut déplacer des colonnes. Se repérer aux en-têtes, jamais aux lettres de ce fichier.

Catégories : Conseil, Présentation de bien, Humour, Avis tranché, Daily news, Weekly news, Monthly news, Analyse d'article, Anecdote, Autre.
Formats : Vidéo, Carrousel, Article de blog, Vidéo + Carrousel, Post photo / texte.
Statuts : Idée, À développer, Script prêt, Tourné / créé, Monté, Publié, Abandonné.

## Process de production (lignes « À traiter »)

1. Lire `Idées!A:O` (outil de lecture de valeurs Google Sheets). Garder les lignes où « Gérard doit » = « À traiter ». Aucune ligne : le dire en une phrase et s'arrêter.
2. Présenter la liste à Quentin (idée, catégorie, format, livrables cochés) et lancer sans redemander si c'est clair. Une idée trop vague, ou une info manquante : poser la question avant d'écrire (règle « ne jamais inventer »).
3. Pour chaque ligne, produire uniquement les livrables cochés :
   - **Script** : skill `script-video`, en tenant compte de la catégorie (Humour, Avis tranché, Conseil, news, anecdote).
   - **Description réseaux** : skill `description-video-conseil` (conseil), `texte-video-immo` ou `annonce-bien` (bien). Pour un carrousel : `carrousel/legende-et-manychat.md`.
   - **Carrousel** : machine à carrousel dans `carrousel/` (voir `carrousel/LISEZMOI.md`).
   - **Miniature** : skill `miniature-video`, seulement une fois la vidéo montée.
   - **Article de blog** (colonne Format) : rédiger dans le style de Quentin (`Second Cerveau/2 CASQUETTES/Sur ma vie/Moi.md`), sans skill dédié pour l'instant.
   - **Daily / weekly / monthly news** et **analyse d'article** : chercher les sources, les lui présenter, ne rien affirmer qui ne soit sourcé.
4. Enregistrer chaque livrable dans un fichier du workspace (vidéos : `Vidéos finies/AAAA-MM-JJ Sujet court/`). Un contenu texte court peut aller dans un doc ou un fichier `.md` à côté.
5. Mettre à jour la ligne : lien ou chemin du contenu dans « Lien du contenu », « Statut » (« Script prêt » après un script, etc.), « Gérard doit » = « Fait » seulement quand tous les livrables cochés sont produits. Écrire en valeur de cellule, sans toucher aux autres lignes.
6. Résumer en quelques lignes ce qui a été produit et ce qui reste à valider.

## Règles

- Jamais de tiret long, accents français, tutoiement de Quentin, style direct (voir `AGENTS.md`).
- Ne jamais inventer un chiffre, un fait ou une promesse.
- Ne pas supprimer de ligne ni de tableau. Une idée à abandonner : statut « Abandonné », sur demande de Quentin.
- Nom de bien ou de ville dans les vidéos : en MAJUSCULES.
- Ajout de nouvelles catégories ou colonnes : l'ajouter ici aussi.
