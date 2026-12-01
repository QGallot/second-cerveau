---
type: tool
status: active
tags: [ia, openrouter, gemini, claude, process, outils, cout]
updated: 2026-11-09
---

# Comparatif des IA : OpenRouter et Google Gemini (novembre 2026)

Guide d'aiguillage coût/performance pour [[Moi]]. Prix en $ par million de tokens (entrée / sortie), relevés le 09/11/2026 sur OpenRouter, Google et Anthropic. Les lignes marquées (?) n'ont pas été revérifiées.

---

## 1. Grille tarifaire

| Modèle | ID OpenRouter | Entrée / Sortie | Contexte | Usage type |
| :--- | :--- | :--- | :--- | :--- |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` | 4 $ / 20 $ | 1M | Litiges, négociation tendue |
| Claude Sonnet 5.5 | `anthropic/claude-sonnet-5.5` | 2 $ / 10 $ | 1M | Copywriting, scripts, HTML, code |
| Gemini 4 Argon | `google/gemini-4-argon` | 2 $ / 10 $ (tarif d'intro jusqu'au 30/11/2026, puis 4 $ / 20 $) | 1M, sortie jusqu'à 1M | Gros dossiers, analyse juridique et financière |
| Gemini 3.8 Flash | `google/gemini-3.8-flash` | 0,75 $ / 3,75 $ | 1M | Routine, triage, quotidien |
| GPT-6 Astra | `openai/gpt-6-astra` | 10 $ / 50 $ | 1,1M | Trop cher pour ton usage |
| GPT-6.1 Sol | `openai/gpt-6.1-sol` | 2 $ / 10 $ | 1,1M | Alternative généraliste |
| GPT-6 Luna | `openai/gpt-6-luna` | 0,10 $ / 0,50 $ | 1,1M | Tâches triviales |
| DeepSeek V4.1 Flash | `deepseek/deepseek-v4.1-flash` | 0,05 $ / 0,57 $ | 1M | Sous-agents, gros volumes |
| GLM 5.3 Flash | `z-ai/glm-5.3-flash` | 0,15 $ / 0,50 $ | 1M | Routine low-cost |
| Qwen3.8 Max (?) | `qwen/qwen3.8-max` | non relevé | non relevé | Code, automatisations |

Frais OpenRouter : 5,5 % sur chaque recharge de crédits (100 $ rechargés = 94,50 $ utilisables). Les tarifs par token sont ceux des fournisseurs, sans surcoût.

Variantes `:batch` (moitié prix, traitement différé) : utiles pour du traitement non urgent en volume, pas pour le chat.

---

## 2. Performances comparées (sources externes, à relativiser)

- Indice Artificial Analysis : Opus 5.5 environ 57 à 59, Sonnet 5.5 environ 54 à 56, Argon environ 50 à 53. Opus mène en raisonnement général, Argon ne prend pas la tête.
- Vals Index (finance, droit, code, fiscal) : Argon 68,9 %, Opus 5.5 67,0 %. Chiffres publiés par Google, non reproduits par un tiers au lancement.
- Argon : taux d'hallucination 15 % contre 51 % pour GPT-6 Astra, mais exactitude factuelle 50 % contre 63 %. Il s'abstient plus souvent qu'il n'invente.
- Codage agentique : résultats partagés. Argon devant sur DeepSWE, Opus 5.5 devant sur Terminal-Bench.
- Qualité d'écriture : pas de benchmark fiable. Le choix Claude pour le copywriting reste un retour d'expérience, à confirmer par tes propres tests.

---

## 3. Aiguillage par tâche

| Tâche | Modèle | Effort de réflexion |
| :--- | :--- | :--- |
| Triage inbox, daily, classement de notes | Gemini 3.8 Flash | low |
| Copywriting, scripts vidéo, posts | Claude Sonnet 5.5 | low à medium |
| Création d'outils HTML, code Remotion | Claude Sonnet 5.5 | medium |
| Analyse d'un gros dossier (diagnostics, compromis, preuves) | Gemini 4 Argon | medium |
| Litige, réponse diplomatique sensible | Claude Opus 5.5 | high, une seule session ciblée |
| Sous-agents, extraction en volume | DeepSeek V4.1 Flash | low |

---

## 4. Comprendre pourquoi la facture grimpe

Constat du 09/11/2026 : 4,91 $ en une journée (DeepSeek V4 Pro 2,38 $, Opus 5.5 1,48 $, Gemini 3.5 Flash 0,60 $, Sonnet 5.5 0,45 $) pour quelques questions.

Causes dans un agent comme OpenCode :
1. Prompt système et schémas MCP renvoyés à chaque échange. Ordre de grandeur plausible : 20 000 à 30 000 tokens (estimation, non mesurée).
2. Historique de session renvoyé en entier à chaque message : le coût d'une session croît plus vite que le nombre de questions.
3. Réflexion interne facturée au tarif de sortie, 5 fois plus cher que l'entrée.
4. Modèles haut de gamme (Opus, DeepSeek Pro) utilisés pour des questions simples.

---

## 5. Règles d'économie

1. Une tâche = une session. `/new` dès que le sujet change ou après une quinzaine d'échanges.
2. Modèle par défaut : Gemini 3.8 Flash. Monter vers Sonnet 5.5 seulement pour écrire ou coder. Opus 5.5 réservé aux litiges.
3. Réflexion : `Ctrl+T` pour changer le niveau d'effort du modèle courant. Rester en `low` sauf besoin réel.
4. Compaction automatique activée dans `opencode.json` (garde 8 000 tokens récents, compacte à 75 % du contexte).
5. Serveur MCP GitHub désactivé (`enabled: false`). Le réactiver seulement si besoin.
6. Surveiller le tableau de bord OpenRouter chaque fin de semaine.
7. Argon : profiter du tarif d'intro avant le 30/11/2026, puis réévaluer contre Sonnet 5.5 au même prix qu'avant.

---

## 6. Abonnement Claude Pro ou OpenRouter

- Claude Pro : 20 $/mois (17 $ en annuel), Claude Code inclus. L'abonnement ne fournit pas de clé API et ne se branche pas sur OpenCode (usage prévu : Claude Code et claude.ai).
- À rythme actuel (environ 5 $/jour de travail), le forfait Claude Pro + Claude Code devient plus rentable que le paiement au token si tu fais surtout du copywriting, du HTML et du code avec Claude.
- Décision à prendre après une semaine de mesure avec les réglages de la section 5. Seuil de bascule : plus de 25 $/mois de dépense Claude sur OpenRouter.

Correction d'une estimation antérieure : j'avais chiffré une session type à 0,07 $. Ce chiffre ignorait le poids du prompt système, du contexte cumulé et de la réflexion. La dépense réelle observée est 20 à 70 fois supérieure.
