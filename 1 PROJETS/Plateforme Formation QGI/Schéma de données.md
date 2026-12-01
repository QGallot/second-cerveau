---
type: projet-note
status: brouillon
created: 2026-11-13
---

# Schéma de données (L'Académie QGI)

Note liée : [[Plateforme Formation QGI]]. SQL complet : `schema_supabase.sql` (non testé).

## Tables

| Groupe | Tables | Rôle |
|---|---|---|
| Comptes | `profiles` | Un agent ou un admin (Quentin, Lydie), lié à la connexion Supabase |
| Contenu | `steps`, `step_requires`, `lessons`, `questions`, `question_options`, `answer_keys` | Les 9 étapes, leur enchaînement, leçons, banque de questions et bonnes réponses |
| Accès | `tools`, `capabilities` | Outils (Apimo, La Loupe...) et autorisations (première estimation...) avec l'étape qui les ouvre |
| Suivi | `lesson_progress`, `quiz_attempts`, `attempt_answers`, `step_progress` | Ce que fait chaque agent |
| Pilotage | `approval_requests`, `journal` | Déblocages manuels et preuve datée |

## Règles de sécurité

- **L'agent ne peut pas s'auto-valider.** Il n'a aucun droit d'écriture sur ses tentatives, ses validations ni son journal. Tout passe par des fonctions côté serveur.
- **Les bonnes réponses sont dans une table réservée aux admins** (`answer_keys`). L'agent reçoit les questions et les réponses proposées, jamais la correction.
- **L'agent ne lit que les questions de ses propres tentatives**, pas toute la banque.
- **Un agent ne voit que ses données.** Quentin et Lydie voient tout et ont les mêmes droits.
- **Le journal est en lecture seule** : aucune modification ni suppression possible.
- **Pas d'inscription publique** : les comptes sont créés sur invitation (réglage Supabase à désactiver côté inscription).

## Fonctions serveur à écrire (étape suivante)

1. `start_attempt(step)` : vérifie que les étapes prérequises sont validées et que le quota de 3 essais n'est pas atteint, tire les questions au hasard, crée la tentative.
2. `submit_attempt(attempt, réponses)` : corrige côté serveur, calcule le score, valide l'étape si le score atteint le seuil (80 %), écrit le journal avec la version de l'étape, et crée une demande de déblocage manuel si l'étape en exige une (Modelo contrats, étape 5).

## Hypothèses à confirmer

- **Quota d'essais** : 3 sur une fenêtre glissante de 24 h (pas 3 par jour calendaire). C'est la lecture la plus simple de « 3 par jour, sinon attendre 24 h ».
- **Étapes 8 et 9** : ouvertes après la 7. Le palier exact reste à définir.
- **Étape 1 (Onboarding)** : comment se valide-t-elle ? Quiz comme les autres, ou simple confirmation de lecture ?
- **Étape 5** : deux formations au choix (celle de Quentin ou celle de Modelo), une seule à réussir. Le modèle le permet : il suffit de rattacher les deux contenus à l'étape 5.
