---
name: sante-cerveau
description: Contrôle de santé du second cerveau (vault Obsidian) : liens cassés, notes orphelines, projets et casquettes sans note de contexte, contradictions et informations périmées, concepts à relier. À utiliser pour "santé du cerveau", "contrôle le vault", "nettoie mon second cerveau", et en revue hebdomadaire.
---

# Santé du cerveau

Idée reprise de l'opération « lint » (vérification) du LLM Wiki d'Andrej Karpathy, adaptée au vault.

## Règles
- **Lecture seule** jusqu'au oui de Quentin. Rien n'est supprimé : au pire, déplacé dans `5 ARCHIVE/`.
- Le rapport cite des notes privées : il s'écrit dans `0 INBOX/Santé du cerveau AAAA-MM-JJ.md` (privé), jamais dans `4 TOOLS/` ni ailleurs dans le compartiment travail.
- Ne jamais recopier le contenu d'un passage confidentiel dans le rapport.

## Étape 1 : contrôle automatique
Lancer le script du skill (il ne fait que lire), avec le chemin complet :

`python3 "<workspace>/Second Cerveau/4 TOOLS/skills/sante-cerveau/controle.py"`

Il rend : liens `[[...]]` cassés, notes orphelines (aucun lien ne pointe vers elles), dossiers de projet ou de casquette sans note de contexte, notes en attente dans l'inbox.

## Étape 2 : relecture de fond
Sur un seul domaine par passage (un projet ou une casquette), pour rester sobre :
- contradictions entre deux notes (chiffre, date, décision) ;
- information périmée (échéance passée, statut « en cours » sans trace récente) ;
- idée citée plusieurs fois sans note permanente dans `6 GARDEN/` (skill `notes-permanentes`) ;
- notes qui devraient être liées.

Noter le domaine traité dans le rapport pour passer au suivant la fois d'après.

## Étape 3 : rapport
Dix propositions maximum, les plus utiles d'abord, chacune avec la note, le problème et la correction proposée. Une contradiction se tranche par Quentin, jamais par GÉRARD.

Après son oui : appliquer, puis supprimer les lignes traitées du rapport.
