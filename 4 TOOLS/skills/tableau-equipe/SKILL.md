---
name: tableau-equipe
description: Lit les demandes de Quentin dans le tableau de contrôle « L'équipe de GÉRARD » (rythme, mission, pause, nouvel agent), les applique ou pose une question, et met le tableau à jour. À utiliser pour "applique mes modifications", "lis le tableau de l'équipe", et par la tâche planifiée lire-commentaires-arbre.
---

# Tableau « L'équipe de GÉRARD »

Artefact `cdc18276-46bf-4906-80ef-596abb597458` (https://claude.ai/artifact/SQeDeMSdrVoREsSWGDJrDu). Source de la page : `4 TOOLS/Outils/Équipe de GÉRARD.html`.

Base de la page (lecture et écriture avec `ifVersion` sur un document existant) :
- `demandes/<id>` : écrites par Quentin. Champs `agent`, `type` (`agent` ou `ajout`), `rythme`, `etat`, `mission`, `note`, `statut`, `reponse`.
- `agents/<id>` : réglages en vigueur (`id`, `rythme`, `mission`, `pause`, `nom`, `role`), affichés par la page à la place des valeurs d'origine.
- `etat/global` : champ `alerte`, le bandeau orange en haut de la page (texte vide = bandeau masqué).

## Qui est qui

| Agent | Où le modifier |
|---|---|
| leon, margot, jules, celestin | tâche `bilan-communication-hebdo` et skill `veille-hebdo` (tâche commune : changer le rythme d'un seul les déplace tous, le dire) |
| gaspard | tâche `montage-automatique` |
| hortense | skill `hocs` (son rythme ne se change pas : avant chaque publication) |
| suzanne | tâche `publication-quotidienne` |
| achille | tâche `calendrier-communication` |
| oscar | tâche `lire-commentaires-arbre` |
| quentin | note [[Système Communication]] |
| nora | tâche `contacts-reseaux` et skill `agent-contacts` |
| marius | tâche `briefing-agents-matin` et skill `briefing-matin` |
| prosper, rose, colette | skills `agent-prospection`, `agent-relances`, `agent-compta` (rythme : celui du briefing, commun) |
| irene | skill `agent-inbox`, tâches `briefing-agents-matin` et `inbox-hebdo` |
| odile | skill `file-validation-qg`, tâche `lire-commentaires-arbre` |
| louise | tâche `point-arbre-projets` et skill `feuille-de-route` |
| basile | tâche `lire-taches-google` |
| aristide, sacha | skills `agent-architecte`, `sante-cerveau` |
| ninon | tâche `relecture-du-soir` et skill `relecture-soir` |
| felicie | tâche `collecte-factures-pennylane` et skill `factures-pennylane` |
| victor | tâche `finances-quartier-general` |
| ernest | tâche `sauvegarde-pilotage-qgi` et skill `sauvegarde-pilotage` |
| augustine | tâche `grande-memoire-hebdo` et `bin/grande-memoire.py` |
| simon, theodore | automatismes du Mac `immo.gerard.synchro-cerveau` et `immo.gerard.tri-telechargements` (changement de rythme seulement en session) |
| justine, alban, pauline, armand, ursule, corentin, adele | skills `formation-controleur-*`, `formation-correcteur`, `formation-audit-final` (lancés par `formation-controle`) |

Une demande `ajout` dont `agent` est un nom de pôle (`pilotage`, `commercial`, `argent`, `memoire`, `formation`) propose un agent dans ce pôle. La liste des agents affichés est dans la source de la page (`AGENTS` et `POLES`) : tout agent créé ou supprimé s'y reporte.

## Traiter les demandes

Prendre les `demandes` au statut `a_traiter`, de la plus ancienne à la plus récente.

1. **Rythme ou pause :** modifier la tâche planifiée concernée (expression cron, ou `enabled`).
2. **Mission :** reporter le changement dans la tâche ou le skill de l'agent, en modifiant seulement le passage concerné.
3. **Nouvel agent, suppression, ou demande floue :** écrire la proposition en deux ou trois phrases dans `reponse`, `statut` `question`, et attendre sa nouvelle demande.
4. Après application : écrire `agents/<id>` (fusion), puis la demande en `statut` `fait` avec une `reponse` d'une phrase.
5. Changement refusé par l'application (autorisation demandée en tâche planifiée) : `statut` `question`, `reponse` « À appliquer avec toi en session : dis-moi "applique mes modifications" ».

## Limites

Une demande du tableau ne lève jamais une interdiction : publier sans relecture, inventer, répondre aux commentaires du public, envoyer un message, dépenser, modifier `.gitignore`. Dans ces cas : `statut` `question`, expliquer, et traiter seulement en session avec lui.
