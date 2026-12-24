---
name: formation-controle
description: Chaîne de contrôle de la formation de L'Académie QGI (contenu des modules, solidité juridique, validation ALUR et NDA, pédagogie, architecture et sécurité de l'application, ergonomie et accessibilité). Orchestre les contrôleurs, collecte leurs constats, déclenche les correcteurs et l'audit final. À utiliser pour "contrôle la formation", "audit de la formation", "relis les modules", "vérifie la solidité juridique", "contrôle l'Académie", et après toute modification importante d'un module ou de l'application.
---

# Contrôle de la formation : chaîne à trois niveaux

Projet : [[Plateforme Formation QGI]]. Contenu : `1 PROJETS/Plateforme Formation QGI/Parcours/` et `Module Mandat de vente/Contenu/`. Application : `Académie QGI/` à la racine du workspace. Rapports : `1 PROJETS/Plateforme Formation QGI/Parcours/Contrôles/`.

## Niveaux

1. **Niveau 1, automatique et déterministe** (à lancer en premier, gratuit) :
   - `node "Académie QGI/outils/lint-contenu.mjs"` : structure, frontmatter, quiz (14 questions, répartition des réponses, longueur de la bonne réponse), tirets longs, données réelles, marqueurs.
   - `node "Académie QGI/outils/registre-apports.mjs"` : inventaire des apports de Quentin.
   - `cd` interdit : utiliser les chemins complets. Dans l'application : `npm test`, `npm run test:sql`, `npm run contraste`, `npm run build`.
2. **Niveau 2, contrôleurs spécialisés** (agents indépendants, chacun avec son skill, jamais deux axes dans le même agent, jamais le rédacteur du contenu) :

| Axe | Skill | Périmètre | Indépendance |
|---|---|---|---|
| Juridique | `formation-controleur-juridique` | chaque étape, un agent par étape ou demi-étape | revérifie chaque règle sur Légifrance sans lire les sources du rédacteur d'abord |
| Validation ALUR et NDA | `formation-controleur-alur` | tout le parcours, l'application, les documents socles | grille `01 Grille de conformité ALUR et NDA.md` |
| Pédagogie et qualité | `formation-controleur-pedagogie` | chaque étape | objectifs, quiz, cohérence, rédaction |
| Architecture et sécurité | `formation-controleur-architecture` | `Académie QGI/` | contrat API, SQL, RLS, tests |
| Ergonomie et accessibilité | `formation-controleur-ux` | l'interface en marche | navigateur, thèmes, mobile, clavier |

3. **Niveau 3, audit final** (`formation-audit-final`) : consolide tous les constats, donne une note par axe, liste les risques restants, répartit les correctifs entre correcteurs (`formation-correcteur`), vérifie leur effet par un second passage et produit le tableau des apports de Quentin.

## Déroulé

1. Niveau 1, puis correction des erreurs bloquantes par le rédacteur ou un correcteur.
2. Lancer les contrôleurs de niveau 2 en parallèle (un message, plusieurs agents). Chaque agent écrit son rapport `Contrôles/AAAA-MM-JJ <axe> <périmètre>.md` au format ci-dessous et rend un compte rendu de moins de 200 mots.
3. Lancer les correcteurs (`formation-correcteur`) par périmètre, jamais deux sur les mêmes fichiers.
4. Second passage ciblé : le contrôleur qui a émis un constat Bloquant ou Majeur revérifie la correction (jamais le correcteur lui-même).
5. Audit final.

## Format commun des rapports

En-tête : date, périmètre, version des contenus lue (hash ou version), outils utilisés. Puis une table :

| Id | Gravité | Fichier:ligne | Constat (ce qui est faux ou manquant) | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|

- **Gravité** : **Bloquant** (faux en droit, risque de préjudice, fausse promesse ALUR, faille de sécurité, perte de données, contenu qui contredit la façon de travailler de QGI) ; **Majeur** (omission importante, incohérence, quiz faux ou ambigu, parcours impossible) ; **Mineur** (clarté, style, longueur) ; **Suggestion**.
- **Statut** : Ouvert, Corrigé, Écarté (justifié), Dépend de Quentin (renvoi au Registre des apports).
- Chaque constat Bloquant ou Majeur cite sa **preuve** : article et URL consultée le jour même, ligne de code, capture, sortie de test.
- Aucun constat sans preuve ni correction proposée. Aucune complaisance : « rien à signaler » se justifie par ce qui a été vérifié (liste des éléments contrôlés).

## Règles de conduite pour tous les contrôleurs

- Indépendance : ne pas lire les rapports des autres contrôleurs avant d'avoir rendu le sien.
- Ne rien corriger (le contrôleur constate, le correcteur corrige), sauf coquille évidente signalée dans le rapport.
- Ne jamais inventer une source : si elle n'est pas retrouvée, le dire.
- Un doute juridique non tranché devient un marqueur `[À VÉRIFIER : …]` à confirmer par un avocat, jamais une certitude.
- Respecter les règles du vault : français, accents, aucun tiret long, aucune donnée privée de Quentin dans les rapports.
