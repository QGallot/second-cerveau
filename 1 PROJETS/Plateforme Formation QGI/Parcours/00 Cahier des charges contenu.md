---
type: projet-note
status: actif
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Cahier des charges du contenu de L'Académie QGI

Document de référence pour **tout agent qui écrit ou corrige un module**. À lire en entier avant d'écrire une ligne. Complété par [[01 Grille de conformité ALUR et NDA]] (ce que les modules et l'application doivent prouver) et par [[00 Programme et conventions]] (conventions d'origine du module Mandat de vente, toujours valables).

## 1. Le parcours (9 étapes) et la règle de validation

| Étape | Titre | Débloque | Dossier de contenu |
|---|---|---|---|
| E1 | Onboarding | Tableau de bord | `Parcours/E1 Onboarding/` |
| E2 | Juridique niveau 1 (dont 2.1 formations CRM) | Apimo (CRM) | `Parcours/E2 Juridique niveau 1/` |
| E3 | Deviens la REF, partie 1 | La Loupe, Canva Pro | `Parcours/E3 Deviens la REF partie 1/` |
| E4 | Estimation | Première estimation sur La Loupe | `Parcours/E4 Estimation/` |
| E5 | Juridique niveau 2 (mandat de vente) | Modelo, partie contrats (validation manuelle de Quentin ou Lydie) | `Module Mandat de vente/Contenu/` (existant, M1 à M8, plus M9 à écrire) |
| E6 | Juridique niveau 3 (compromis) | Prérédaction des compromis | `Parcours/E6 Juridique niveau 3 (compromis)/` |
| E7 | Deviens la REF, partie 2 | Reste de la formation | `Parcours/E7 Deviens la REF partie 2/` |
| E8 | Gestion locative | Vente du produit de gestion locative | `Parcours/E8 Gestion locative/` |
| E9 | Location | Prise de biens en location | `Parcours/E9 Location/` |

**Décision de conception (à confirmer par Quentin) :** chaque étape est découpée en **modules**. Chaque module a son quiz (banque de questions, 10 tirées au hasard, seuil 80 %, 3 essais par fenêtre de 24 h). Une étape est validée quand **tous ses modules** sont validés. Raison : une attestation de formation continue porte sur une action précise (intitulé, objectifs, durée, résultat), donc la preuve doit exister module par module.

## 2. Arborescence d'un module

Un dossier par module, nommé `M<n> <titre court sans ponctuation>`, dans le dossier de son étape. Exemple : `Parcours/E2 Juridique niveau 1/M3 Non-discrimination à l'accès au logement/`. Six fichiers, noms exacts :

1. `Fiche programme.md` (frontmatter obligatoire, voir 3)
2. `Cours.md`
3. `Fiche de rappel.md`
4. `Checklist pièces et vérifications.md` (pour un module sans pièces à vérifier, c'est une checklist de gestes et de contrôles)
5. `Quiz.md`
6. `Sources et points à vérifier.md`

Chaque fichier commence par son frontmatter `type: projet-note`, `status: brouillon`, `created: 2026-12-21`, suivi du lien `[[Plateforme Formation QGI]]`. Les wikilinks `[[...]]` restent dans le vault.

## 3. Frontmatter de `Fiche programme.md` (lu par l'application)

```yaml
---
type: fiche-programme
step: 2                      # numéro d'étape (1 à 9)
module: E2-M3                # identifiant unique : E<étape>-M<module>
titre: Non-discrimination à l'accès au logement
version: 1.0
date_version: 2026-12-21
statut: brouillon            # brouillon | relu | validé
duree_minutes: 120           # durée estimée totale (lecture + exercices + quiz)
themes_alur: [juridique, deontologie]   # parmi : juridique, economique, commercial, deontologie, technique, transition-energetique
deontologie_minutes: 0       # minutes consacrées aux règles déontologiques (hors non-discrimination)
non_discrimination_minutes: 90   # minutes consacrées à la non-discrimination à l'accès au logement
lcb_ft: false                # true si le module traite la lutte contre le blanchiment
formation_continue: true     # false = tutoriel d'outil ou accueil, hors heures de formation continue
prerequis: [E1]              # étapes ou modules à valider avant
---
```

Règles : `formation_continue: false` pour tout tutoriel d'outil (Apimo, La Loupe, Canva, Modelo), tout accueil et toute réunion. Un module `formation_continue: true` doit avoir un **lien direct avec l'activité exercée** et une ou plusieurs thématiques du décret. `deontologie_minutes` et `non_discrimination_minutes` sont des **minutes réellement consacrées** au thème dans le cours, pas des étiquettes : elles doivent correspondre au contenu et se déduire des leçons.

Corps de la fiche : tableau récapitulatif (module, public, prérequis, modalité « à distance, asynchrone », thème, durée, évaluation, version, relecture), **objectifs opérationnels mesurables** (5 à 8, formulés « tu es capable de + verbe observable », chacun vérifiable par au moins une question du quiz), plan des leçons avec durée de lecture, liste des fichiers du module.

## 4. Format de `Cours.md` (lu par l'application)

- Titre `# Cours <module> : <titre>`, puis durée totale de lecture et version.
- Un encadré `> [!info] Comment lire ce cours` rappelant les étiquettes **Loi**, **Jurisprudence**, **Règle interne QGI** (ou **bonne pratique**).
- Une leçon = un titre exactement de la forme `## Leçon 2.3.1 : Titre (lecture : 8 min)` (numéro `étape.module.leçon`, durée entre 5 et 12 minutes). Sous chaque leçon : `**Objectif :** …`, sections `###`, un `### Exemple de rendez-vous (fictif)` ou une mise en situation, des encadrés `> [!warning] Erreur fréquente` et `> [!tip] À retenir`, et un `### Exercice` suivi de `**Corrigé :**` quand c'est utile.
- Tutoiement de l'apprenant, ton direct et concret, phrases courtes, termes juridiques expliqués à la première occurrence.
- **Durées (méthode unique, 21/12/2026) :** lecture comptée à **150 mots par minute** pour tous les modules (minimum 5 minutes par leçon, jamais de gonflement), plus la durée du quiz ; test de lecture chronométré à faire.
- Un cours de module de formation continue fait **au moins 3 000 mots** et **4 à 7 leçons**. Un module d'accueil ou d'outil peut être plus court.
- Schémas : décrits en texte ou en tableau markdown, jamais d'image à fournir (les images sont des apports de Quentin, à marquer).

## 5. Format de `Quiz.md` (lu par l'application)

- **14 questions minimum, 16 à 20 visées** par module. La plateforme en tire 10.
- Format strict de chaque question :

```
### Q7 [Thème court] [difficulté 1 à 3]
Énoncé : situation concrète de rendez-vous plutôt que du par cœur.

A. …
B. …
C. …
D. …

**Réponse :** C
**Explication :** 2 à 4 lignes, avec la référence du texte (article, jurisprudence) ou la règle interne.
```

- Une seule bonne réponse par défaut. Pour plusieurs bonnes réponses : écrire « (plusieurs réponses) » à la fin de l'énoncé et `**Réponse :** A, C` (maximum 2 questions de ce type par module).
- **Répartition des bonnes réponses équilibrée** : sur le module, chaque lettre A, B, C, D porte entre 20 % et 30 % des bonnes réponses. Le défaut du module Mandat de vente (B 66, C 44, A 12, D 11) est un défaut à ne pas reproduire. La plateforme mélange aussi l'ordre des propositions.
- Bonne réponse jamais systématiquement la plus longue ni la plus détaillée. Mauvaises réponses plausibles (erreurs réelles de débutants), jamais absurdes, jamais « toutes les réponses ».
- Aucune question sur un point marqué `[À VÉRIFIER]`.
- Chaque objectif opérationnel de la fiche programme est couvert par au moins une question.

## 6. Fiche de rappel, checklist, sources

- **Fiche de rappel** : une page, à garder sous la main (règles clés, chiffres, délais, pièges), sans nouveauté par rapport au cours.
- **Checklist** : cases `- [ ]`, utilisable avant et pendant un rendez-vous ou une tâche.
- **Sources et points à vérifier** : tableau `Texte | Référence précise | URL | Consulté le | Fiabilité`. Fiabilité : **A** texte officiel consolidé consulté sur Légifrance, service-public.fr ou un site d'administration ; **B** jurisprudence ou doctrine officielle (DGCCRF, DGFiP, Défenseur des droits, CNIL, ANIL, ADIL) ; **C** source professionnelle ou commerciale (à recouper) ; **D** non vérifié (donc marqué `[À VÉRIFIER]`). Sous le tableau : liste des incertitudes restantes.

## 7. Règles d'écriture (obligatoires, non négociables)

- Français, tous les accents, tutoiement de l'apprenant, **jamais de tiret long** (le caractère « — »), jamais de demi-cadratin « – » non plus : utiliser deux-points, virgule, parenthèses.
- Jamais la construction « Je ne fais pas X, je fais Y » ni « Ce n'est pas X, c'est Y » comme procédé d'emphase : dire directement.
- **Ne jamais inventer.** Aucun fait, chiffre, article, délai, montant, jurisprudence ou pratique de l'agence absent d'une source vérifiée ou de ce que Quentin a fourni. Un doute : le marquer (voir 8), ne pas le trancher.
- **Aucune donnée réelle** : exemples fictifs (prénoms, noms, adresses, montants inventés, villes réelles acceptées). Aucun client, bien, adresse, montant ou transaction réels de l'agence. Aucune information sur la famille de Quentin, ses litiges ou sa vie privée.
- **Distinguer toujours** ce que dit la **loi**, ce que dit la **jurisprudence**, ce que **recommande** l'agence (bonne pratique) et ce qui est une **règle interne QGI**. Une règle interne n'est écrite que si elle figure dans le vault (Code de déontologie, modèle de contrat d'agent commercial, Comparatif Modelo et gestion locative, notes de projet) ; sinon c'est une proposition à valider (`[À VALIDER PAR QUENTIN : …]`).
- **Aucune description d'écran de logiciel** (Apimo, La Loupe, Modelo, Canva) inventée : le contenu est juridique ou méthodologique et indépendant des écrans. Les gestes dans un outil sont renvoyés à un encart `[À FOURNIR PAR QUENTIN : captures ou vidéo du geste X dans <outil>]`.
- Recrutement Dunkerque : le palier secret, la communication prise en charge et les avantages propres à Dunkerque ne sont jamais cités ni appliqués.
- Les noms de bien et de ville dans un exemple fictif restent fictifs ou génériques.
- Droit en vigueur au **21/12/2026**. Vérifier systématiquement la version consolidée en vigueur (textes modifiés en 2025 et 2026 compris) et le noter dans la source.

## 8. Marqueurs visibles (pour que Quentin sache sur quoi travailler)

Quatre marqueurs, **exactement** sous cette forme, en ligne dans le texte (jamais en commentaire caché), avec une consigne précise de ce qui est attendu :

| Marqueur | Sens | Exemple |
|---|---|---|
| `[À FOURNIR PAR QUENTIN : …]` | Information, document, capture, vidéo, chiffre ou méthode que seul Quentin (ou Lydie) possède | `[À FOURNIR PAR QUENTIN : ta méthode pour qualifier un secteur type]` |
| `[À VALIDER PAR QUENTIN : …]` | Décision de choix (règle interne proposée, seuil, politique) | `[À VALIDER PAR QUENTIN : durée maximale de 12 mois pour un mandat]` |
| `[À VÉRIFIER : …]` | Point juridique ou factuel non confirmé sur source fiable (jamais utilisé dans un quiz) | `[À VÉRIFIER : article exact sur la durée de conservation]` |
| `[À COMPLÉTER avec captures : …]` | Capture d'écran ou illustration à insérer | `[À COMPLÉTER avec captures : écran de saisie d'un mandat dans Modelo]` |

Un marqueur est écrit **à l'endroit exact où le manque se voit**, avec ce qui est attendu et, si possible, la forme (document, vidéo de 2 minutes, capture, chiffre). Ne jamais « combler » un manque par une invention plausible. Un contenu qui dépend d'un apport de Quentin est quand même rédigé au mieux à partir des sources vérifiables, avec le marqueur en tête de la partie concernée. Une **trame proposée par GÉRARD** est autorisée si elle est annoncée comme telle (`[À VALIDER PAR QUENTIN : trame proposée par GÉRARD, à remplacer par ta méthode]`).

L'inventaire de ces marqueurs est produit automatiquement par `Académie QGI/outils/registre-apports.mjs` et alimente le Registre des apports de Quentin et l'écran « Reste à faire » de l'application. Les titres de colonne et les marqueurs ne changent donc jamais.

## 9. Méthode de recherche

1. Lire d'abord les sources du vault citées dans votre mission (Code de déontologie, contrat d'agent commercial, comparatifs, recherches déjà faites dans `Module Mandat de vente/`).
2. Chercher avec `firecrawl_search` (sans `scrapeOptions`), puis lire avec `firecrawl_scrape` les 2 à 4 pages utiles : Légifrance (`legifrance.gouv.fr`), service-public.fr, ANIL/ADIL, DGCCRF, CNIL, Défenseur des droits, economie.gouv.fr, notaires.fr, DGFiP, textes du JORF. Une source par règle citée.
3. Vérifier que l'article cité existe dans la **version en vigueur au 21/12/2026** et que la règle écrite correspond au texte. Noter date de consultation et URL.
4. En cas de désaccord entre sources, le dire dans `Sources et points à vérifier.md` et appliquer la source de niveau A.
5. La jurisprudence n'est citée que si la décision (juridiction, date, numéro) est retrouvée sur une source fiable ; sinon la règle est présentée sans décision ou marquée `[À VÉRIFIER]`.

## 10. Contrôle avant de rendre le travail

1. Lancer `node "/Users/quentingallot/Desktop/GÉRARD/Académie QGI/outils/lint-contenu.mjs"` (sans argument : contrôle tout le parcours, avec l'argument `E2` ou `E2-M3` : un périmètre). Corriger toute erreur (E) ; les avertissements (W) se traitent ou se justifient dans `Sources et points à vérifier.md`.
2. Relire la **cohérence** : chaque règle de la fiche de rappel figure dans le cours ; chaque question du quiz est traitable avec le cours ; la bonne réponse est juridiquement exacte dans le droit en vigueur au 21/12/2026 ; aucun élément copié d'une source ne contredit la façon de travailler de Quentin et Lydie (agents commerciaux indépendants, pas de salariés commerciaux).
3. Rendre un **compte rendu court** (moins de 250 mots) : fichiers produits, modules et durées, marqueurs ajoutés (nombre par type), points juridiques incertains. Les constats détaillés restent dans les fichiers `Sources et points à vérifier.md`.
