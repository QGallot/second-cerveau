---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

> [!warning] Brouillon à faire relire par un juriste ou avocat avant usage

# Test de positionnement et questionnaire de satisfaction

Deux questionnaires pour L'Académie QGI. Liens : [[Livret d'accueil]], [[Politique de données personnelles]], [[Politique d'accessibilité et adaptations]], [[00 Sommaire des documents socles]], [[01 Grille de conformité ALUR et NDA]] (A4 et A5).

## Format lisible par l'application

Chaque item tient sur **une ligne** : `- [id] énoncé (échelle 1-5)` ou `- [id] énoncé (texte libre)`. Les identifiants sont stables : `P01` à `P20` pour le positionnement, `S01` à `S13` pour la satisfaction. Les sections `### Étape n` et `### Satisfaction` structurent le fichier. Toute autre ligne est ignorée par l'application. Ne jamais renuméroter un item déjà utilisé : les réponses enregistrées renvoient à l'identifiant.

**Légende des échelles.** Positionnement : 1 = « pas du tout à l'aise », 2 = « peu à l'aise », 3 = « moyennement à l'aise », 4 = « à l'aise », 5 = « très à l'aise, je pourrais l'expliquer à un collègue ». Satisfaction : 1 = « pas du tout d'accord », 5 = « tout à fait d'accord ».

---

# 1. Test de positionnement (20 questions, une étape après l'autre)

> [!info] Consigne affichée à l'agent
> Ce test ne note pas tes connaissances et ne bloque rien. Il nous aide à adapter ton accompagnement et il est conservé avec ton dossier (voir la politique de données personnelles). Réponds honnêtement. L'application affiche une étape à la fois, du début à la fin du parcours, et permet de reprendre plus tard. Elle propose les 9 étapes en une seule session de 10 minutes environ `[À VALIDER PAR QUENTIN : un test unique à l'entrée du parcours ou un mini-test à l'entrée de chaque étape (indicateurs 4 et 8 de Qualiopi)]`.

### Étape 1 : Onboarding

- [P01] Je sais ce qu'est une carte professionnelle, une attestation d'habilitation et ce que j'ai le droit de faire avec (échelle 1-5)
- [P02] Ce que j'attends de cette formation et ce qui me ferait dire qu'elle m'a servi (texte libre)

### Étape 2 : Juridique niveau 1

- [P03] Je sais expliquer à un client ce qu'est une discrimination à l'accès au logement et ce que je dois refuser de faire (échelle 1-5)
- [P04] Je suis à l'aise avec mes devoirs d'information et de conseil envers un client vendeur ou acquéreur (échelle 1-5)
- [P05] Je sais ce qu'est un document d'information précontractuelle et dans quels cas je dois le remettre (échelle 1-5)

### Étape 3 : Deviens la REF, partie 1

- [P06] Je sais me présenter en rendez-vous et expliquer ma façon de travailler en quelques phrases (échelle 1-5)
- [P07] Je suis à l'aise pour prospecter (appels, courriers, réseaux) en respectant les règles sur le démarchage (échelle 1-5)

### Étape 4 : Estimation

- [P08] Je sais préparer une estimation avec des références de ventes comparables (échelle 1-5)
- [P09] Je sais présenter un avis de valeur à un vendeur et traiter l'objection « le prix est trop bas » (échelle 1-5)
- [P10] Mon expérience avec les estimations jusqu'à présent : combien en ai-je faites, sur quels types de biens (texte libre)

### Étape 5 : Juridique niveau 2 (mandat de vente)

- [P11] Je sais quelles mentions rendent un mandat valable et quelles conséquences en cas d'oubli (échelle 1-5)
- [P12] Je sais expliquer à un vendeur la différence entre un mandat simple et un mandat exclusif (échelle 1-5)

### Étape 6 : Juridique niveau 3 (compromis)

- [P13] Je sais expliquer à un acquéreur ce qu'est une condition suspensive et ce qu'elle protège (échelle 1-5)
- [P14] Je sais quelles pièces et quels diagnostics rassembler avant la signature d'un compromis (échelle 1-5)

### Étape 7 : Deviens la REF, partie 2

- [P15] Je suis à l'aise pour mener un rendez-vous de découverte et de closing (échelle 1-5)
- [P16] Je sais organiser mon suivi client et mes relances (échelle 1-5)

### Étape 8 : Gestion locative

- [P17] Je connais les grandes obligations d'un bailleur (décence, dépôt de garantie, état des lieux) (échelle 1-5)
- [P18] Je sais présenter à un propriétaire l'intérêt d'une gestion locative déléguée (échelle 1-5)

### Étape 9 : Location

- [P19] Je sais constituer et analyser un dossier de candidat locataire sans discriminer (échelle 1-5)
- [P20] Ce qui me gênerait pour suivre une formation en ligne (temps, matériel, concentration, accessibilité) et ce qui m'aiderait (texte libre)

**Exploitation.** Les moyennes par étape alimentent un tableau pour le formateur ; une réponse à 1 ou 2 déclenche une proposition de ressource complémentaire, jamais un blocage. P20 alimente une proposition d'adaptation (voir [[Politique d'accessibilité et adaptations]]).

**Contrôle de cohérence.** Chacune des 9 étapes est couverte (2 ou 3 items), aucun item ne teste une connaissance précise ou secrète, les thèmes correspondent aux modules du parcours (voir le cahier des charges).

---

# 2. Questionnaire de satisfaction à chaud (à la fin de chaque module)

> [!info] Consigne affichée à l'agent
> Quelques minutes pour nous dire ce qui a fonctionné. Tes réponses servent à améliorer le module. Elles sont conservées avec ta session et regroupées dans des statistiques anonymisées. Le questionnaire est facultatif pour obtenir ton attestation `[À VALIDER PAR QUENTIN : questionnaire obligatoire ou facultatif pour l'attestation]`.

### Satisfaction

- [S01] Les objectifs du module ont été clairs dès le début (échelle 1-5)
- [S02] Le contenu correspond à mon activité réelle d'agent (échelle 1-5)
- [S03] Les explications sont compréhensibles et les exemples m'ont aidé (échelle 1-5)
- [S04] La durée annoncée correspond au temps réellement nécessaire (échelle 1-5)
- [S05] Le quiz mesure bien ce qui a été enseigné et les corrections m'ont aidé à comprendre (échelle 1-5)
- [S06] La plateforme est facile à utiliser, sans bug gênant (échelle 1-5)
- [S07] Je peux appliquer dès maintenant ce que j'ai appris (échelle 1-5)
- [S08] Les supports (fiche de rappel, checklist) sont utiles au quotidien (échelle 1-5)
- [S09] Le contenu est accessible : lisible, utilisable sans gêne, avec les adaptations dont j'ai besoin (échelle 1-5)
- [S10] Je recommanderais ce module à un collègue (échelle 1-5)
- [S11] Ce qui m'a le plus servi dans ce module (texte libre)
- [S12] Ce qui manque, est confus ou à corriger (texte libre)
- [S13] Si je dois signaler un problème de comportement, de discrimination ou de climat pendant la formation, j'indique ici que je souhaite être contacté (texte libre)

**Exploitation.**
- Taux de satisfaction d'un module : moyenne de S01 à S10, ramenée sur 5, avec le nombre de répondants et la période (jamais présentée sans le nombre de répondants). Il n'existe pas de seuil légal ; seuil d'alerte proposé : moyenne inférieure à 3,5 sur un item, ou S09 inférieur à 4 `[À VALIDER PAR QUENTIN : seuils d'alerte]`.
- S11 à S13 sont lus par le responsable qualité ; S13 déclenche une prise de contact selon la [[Procédure de signalement]] si la personne l'a demandé.
- Résultats utilisés dans le plan d'amélioration trimestriel (voir [[Procédure de réclamation]]).
- Un questionnaire « à froid » (3 mois après) peut être ajouté `[À VALIDER PAR QUENTIN : opportunité d'un questionnaire à froid avec 3 items, par exemple application en rendez-vous, difficulté rencontrée, besoin de rappel]`.

---

## Sources vérifiées

| Texte | Référence précise | URL | Consulté le | Fiabilité |
|---|---|---|---|---|
| Cadre interne Qualiopi et ALUR | Test de positionnement (ind. 4 et 8), questionnaire de satisfaction (ind. 30), amélioration continue (ind. 32) | [[Cadre Qualiopi et loi Alur]] | 21/12/2026 | B |
| Référentiel Qualiopi 2026 | Statut des indicateurs 12, 26, 31 | https://www.data.gouv.fr/datasets/referentiel-national-qualite-qualiopi-les-33-indicateurs-en-vigueur-depuis-le-1er-novembre-2026 | 21/12/2026 | B |
| Cahier des charges contenu | Étapes et thèmes du parcours | [[00 Cahier des charges contenu]] | 21/12/2026 | A (document interne) |

## Points à vérifier

1. Les énoncés des items P03 à P19 renvoient à des thèmes de modules qui n'étaient pas encore tous rédigés au 21/12/2026 : à relire avec le contenu final (cohérence).
2. Texte exact des indicateurs 4, 8 et 30 (modalités de preuve) dans le guide de lecture V10.
3. Décision sur le test unique ou par étape, sur le caractère facultatif de la satisfaction et sur le questionnaire à froid.
