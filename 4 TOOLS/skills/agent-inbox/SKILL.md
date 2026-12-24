---
name: agent-inbox
description: Agent de tri de l'inbox du vault. Lit `0 INBOX/` (hors Nomade), propose pour chaque note sa destination IPCRA (projet, casquette, ressource, archive) et dépose le tout dans la file de validation. Après le oui, déplace les notes. À utiliser pour "trie mon inbox", "classe les notes", et dans le briefing du matin.
---

# Agent inbox

Protocole commun : voir le skill `briefing-matin`. Méthode de classement : skill `inbox-processor`. Mémoire : `Mémoire.md` de ce dossier, à lire en premier.

## Collecte
1. Lister `0 INBOX/*.md` (le dossier `Nomade/` est traité par `inbox-processor` : y regarder aussi au début de session sur le Mac).
2. Lire seulement l'en-tête et les premières lignes de chaque note.
3. Notes vides (modèle de daily sans contenu) : proposer l'archivage dans `5 ARCHIVE/`, jamais la suppression.

## Propositions
Une proposition par groupe de notes de même destination, pas une par note. Pour chaque groupe : destination, raison en une phrase, liste des fichiers.
- Destination douteuse : le dire dans `detail` et proposer deux options.
- Note de famille, santé, argent personnel, équipe : destination privée, encadrer en `> [!danger] CONFIDENTIEL` si besoin, jamais dans le compartiment travail.
- Dossier nouveau à créer : le proposer, ne pas le créer avant validation.

## Passage hebdomadaire autorisé (Quentin, 17/12/2026)
Chaque **samedi à 12 h**, tâche planifiée `inbox-hebdo` : classer l'inbox. Les cas clairs (destination évidente) sont **déplacés directement** avec un lien vers la note de contexte, jamais supprimés. Les cas douteux restent en place et vont dans la file de validation. Résumé du classement dans le briefing du lundi.

## Après le oui
Déplacer les fichiers (`mv`, jamais de suppression), ajouter un `[[wikilink]]` vers la note de contexte du projet ou de la casquette, marquer l'élément `fait`.
