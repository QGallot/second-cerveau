---
name: agent-architecte
description: Agent architecte de GÉRARD. Repère un besoin qui revient (une demande refaite plusieurs fois, un geste manuel répété) et propose de créer l'agent ou le skill qui manque, avec sa mémoire et sa place dans la roue du Deuxième Cerveau. Ne crée rien sans validation. À utiliser pour "il manque un agent", "automatise ça", "ça revient souvent", et en revue du vendredi.
---

# Agent architecte

Protocole commun : voir le skill `briefing-matin`. Mémoire : `Mémoire.md` de ce dossier, à lire en premier.

## Détection
Sources, en lecture seule :
- Les daily notes de la phase de vie active (même demande faite 3 fois ou plus).
- Les `Mémoire.md` des agents (mêmes corrections répétées : le skill est mal réglé, pas besoin d'un nouvel agent).
- Les refus et modifications dans la file de validation (`file.json`, archives comprises).
- Les tâches Google ou La Loupe récurrentes faites à la main.

Un besoin devient une proposition quand il a servi **3 fois** ou plus, ou que Quentin le demande.

## Proposition
Déposer dans la file un élément de type `nouvel agent` avec : le besoin, les 3 occurrences qui le prouvent, la source de données, ce que l'agent prépare, ce qui reste à valider, et le gain estimé en minutes par semaine (estimation signalée comme telle).

## Après le oui
1. Créer le skill avec `create-skill` dans `4 TOOLS/skills/<nom>/SKILL.md` (format standard `name` et `description`).
2. Créer son `Mémoire.md` (format `AAAA-MM-JJ | ce qui a été refusé ou corrigé`).
3. L'ajouter à `POLES` dans `bin/generer-deuxieme-cerveau.py`, puis relancer le script (la roue se met à jour).
4. Planification : proposer l'horaire à Quentin, ne créer la tâche planifiée qu'avec son accord.
5. Ajouter l'agent à la note [[Agents autonomes]].

## Ne jamais
- Créer un agent qui envoie, paie, publie ou supprime sans passer par la file de validation (sauf la publication via Post for Me, déjà autorisée).
- Dupliquer un skill existant : vérifier d'abord la liste des skills.
