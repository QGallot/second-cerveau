---
name: briefing-matin
description: Briefing du matin de Quentin et chef d'orchestre des agents. Rassemble agenda, tâches, mails à traiter, La Loupe, publication du jour et file de validation en une page, lance les agents de la nuit (prospection, relances, compta, inbox) et range leurs propositions dans la file de validation unique. À utiliser pour "briefing", "fais-moi le point", "ma journée", "qu'est-ce qui m'attend", "file de validation", "traite ma file", et pour la tâche planifiée du matin.
---

# Briefing du matin et file de validation

Principe : les agents préparent, Quentin valide en bloc, GÉRARD exécute. Rien de ce qui sort (mail, message, publication, écriture dans un outil tiers) ne part sans son oui dans la conversation, sauf publication via Post for Me qu'il a déjà autorisée.

## Protocole commun à tous les agents
1. Lire la `Mémoire.md` du dossier de l'agent (erreurs déjà vues) avant de travailler.
2. Collecter en lecture seule.
3. Rédiger avec le socle : skill `communication` pour tout texte destiné à un tiers (vouvoiement clients, rien d'inventé).
4. Passer le HOCS (skill `hocs`) sur chaque texte ou action externe. NO-GO : corriger ou signaler, jamais masquer.
5. Déposer dans la file : `python3 bin/file-validation.py ajouter --agent … --type … --titre … --detail … --preuve … --action … --cle … [--brouillon …] [--hocs GO|NO-GO]`. La clé unique évite les doublons d'une nuit à l'autre.
6. Après le oui de Quentin : exécuter l'action décrite, puis `python3 bin/file-validation.py statut <id> fait`.
7. Après un refus ou une correction de Quentin : noter la leçon dans la `Mémoire.md` de l'agent (`AAAA-MM-JJ | ce qui a été refusé ou corrigé et pourquoi`).

## Étapes du briefing
1. **Agenda du jour et de demain** : Google Agenda. Les événements de famille ne sont jamais détaillés (« indisponible » suffit). Les événements `FOCUS_TIME` avec un `taskId` sont des tâches Google.
2. **La Loupe** (`onlyMine: true`) : tâches en retard et du jour, leads des 7 derniers jours. Les statuts du CRM ne servent à rien (règle de Quentin).
3. **Mails** : non lus de la boîte de réception hors promotions et réseaux sociaux, 10 maximum, expéditeur et objet seulement. Ne lire un corps que si nécessaire.
4. **Communication** : publication du jour (dossiers datés de `À poster/` et `Vidéos finies/`), état du Calendrier Communication.
5. **Agents de la nuit** : lancer `agent-prospection`, `agent-compta`, `agent-inbox` (dans cet ordre) si demandé ou si la tâche planifiée est active. `agent-relances` est à l'arrêt depuis le 23/12/2026 (Quentin s'occupe des relances) : ne pas le lancer, même si la tâche planifiée le cite.
6. **File de validation** : envoyer les nouveautés dans la page « À valider » du Quartier Général (skill `file-validation-qg`, section 3) et donner son lien : https://claude.ai/artifact/EMVEJkfknCFdQ4sEuC6SEt#validation
7. **Écrire le briefing** dans `2 CASQUETTES/Chef d'entreprise & Management/Briefings/AAAA-MM-JJ Briefing.md` (privé par défaut, contient des noms de clients).

## Format de la réponse (15 lignes maximum)
- Aujourd'hui : rendez-vous et créneaux importants
- À faire en priorité (3 maximum)
- File de validation : nombre de propositions par agent, chemin de la page
- Alerte : tout ce qui est en retard ou risqué

## Validation
Quentin répond avec le texte copié depuis la page (`12 oui`, `13 non`, `14 modifier : …`) ou à l'oral. GÉRARD exécute ligne par ligne, marque l'élément `fait`, et signale ce qui n'a pas pu l'être.

## Ne jamais
- Envoyer quoi que ce soit à un tiers sans oui explicite.
- Copier des données clients dans `4 TOOLS/Outils/` ou tout fichier du compartiment travail.
- Écrire dans La Loupe, Pennylane ou Gmail avant validation (hors lecture).
- Présenter un chiffre qui ne vient pas d'une source lue pendant la session.
