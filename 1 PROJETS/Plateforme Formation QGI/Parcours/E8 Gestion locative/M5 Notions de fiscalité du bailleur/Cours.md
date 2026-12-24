---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Cours E8-M5 : Notions de fiscalité du bailleur

Durée totale de lecture : environ 36 minutes (6 leçons, à 150 mots par minute). Version 1.3 du 22/12/2026. Droit et chiffres vérifiés sur les sites de l'administration au 21/12/2026 (voir [[E8 Gestion locative/M5 Notions de fiscalité du bailleur/Sources et points à vérifier|Sources et points à vérifier]]).

> [!info] Comment lire ce cours
> Trois étiquettes reviennent partout. **Loi** : un texte que tu peux retrouver sur Légifrance, ou la doctrine officielle de l'administration fiscale (impots.gouv.fr, BOFiP). **Jurisprudence** : ce que les juges ont décidé dans un cas. **Règle interne QGI** ou **offre QGI** : ce que l'agence te demande ou propose, sans que la loi l'impose. Dans ce module tu vas surtout croiser de la **Loi** (le code général des impôts, noté CGI) et de l'**offre QGI** (le Guide de formation interne et le barème du 10/11/2026). Garde la distinction : un propriétaire doit savoir ce qui vient de l'administration fiscale et ce que l'agence propose.

> [!warning] Ce module ne fait pas de toi un conseiller fiscal
> Tu apprends des notions générales pour comprendre les questions et répondre juste. Choisir un régime, optimiser un impôt, calculer ce que paiera un propriétaire précis relève d'un expert-comptable ou d'un conseiller habilité. La leçon 8.5.6 te dit exactement où s'arrête ton rôle. Le skill `presentation-gestion-locative` de l'agence laisse d'ailleurs les taux fiscaux à `null` (vide) dans ses modèles tant que Quentin n'a pas validé ceux d'un dossier : même prudence pour toi.

---

## Leçon 8.5.1 : Deux univers fiscaux : location nue et location meublée (lecture : 5 min)

**Objectif :** savoir dans quelle catégorie d'impôt tombent les loyers d'un bailleur, et nommer les formulaires de chacune.

### Les loyers sont un revenu, donc ils sont imposés

Un propriétaire qui loue son logement perçoit un revenu. Il le déclare chaque printemps avec sa déclaration de revenus. Deux grandes familles existent, et la différence tient d'abord à ce que le bailleur loue : un logement **nu** (vide, sans meubles) ou un logement **meublé**.

| | Location nue | Location meublée |
|---|---|---|
| Catégorie d'impôt | **Revenus fonciers** | **Bénéfices industriels et commerciaux (BIC)** |
| Régime simplifié | **Micro-foncier** | **Micro-BIC** |
| Régime détaillé | **Régime réel** (déclaration 2044) | **Régime réel** (déclaration 2031-SD) |
| Où se reportent les revenus | Déclaration 2042 (cases 4BE ou 4BA) | Déclaration 2042 C-PRO |
| Prélèvements sociaux au 21/12/2026 | 17,2 % | 18,6 % |

**Loi.** L'administration fiscale précise que les locations en meublé relèvent des bénéfices industriels et commerciaux, y compris lorsqu'elles sont exercées à titre occasionnel. Les revenus fonciers, eux, sont les loyers des propriétés bâties et non bâties qui ne sont pas inclus dans les bénéfices d'une activité commerciale (brochure pratique de l'impôt sur le revenu, rubrique « Revenus fonciers », consultée le 21/12/2026).

### Les trois mots à connaître

- **Revenu brut :** les loyers encaissés dans l'année, charges non comprises.
- **Revenu net imposable :** ce qui reste après application du régime (abattement forfaitaire ou déduction des charges réelles). C'est lui qui est soumis au barème de l'impôt sur le revenu, selon la situation personnelle du bailleur.
- **Prélèvements sociaux :** CSG, CRDS et prélèvement de solidarité. Ils s'ajoutent à l'impôt sur le revenu et sont dus même si le bailleur n'est pas imposable à l'impôt sur le revenu. **Loi** : ces taux découlent de la loi de financement de la sécurité sociale pour 2026 (loi n° 2025-1403, art. 12, d'après des sources secondaires du 21/12/2026). impots.gouv.fr indique 17,2 % pour la location nue (CSG 9,2 %, CRDS 0,5 %, prélèvement de solidarité 7,5 %) et 18,6 % pour la location meublée (CSG 10,6 %, CRDS 0,5 %, prélèvement de solidarité 7,5 %). Ils s'appliquent au revenu net, c'est-à-dire après l'abattement du micro ou après les charges déduites au réel. Cette différence de taux est récente, elle vient de la loi de financement de la sécurité sociale pour 2026 selon service-public.gouv.fr : vérifie la page à jour avant de citer un chiffre à un client.

Le **bien lui-même** ne change pas. Ce sont les modalités de location (nue ou meublée) et le statut du bailleur qui décident du régime. Un même propriétaire peut avoir un logement loué nu et un autre loué meublé : il aura alors deux catégories à déclarer.

### Exemple de rendez-vous (fictif)

> M. Gaétan Marchal possède un studio à Dunkerque. Pendant que tu présentes la gestion, il demande : « Mon voisin dit que le meublé n'est pas imposé comme le nu. C'est vrai ? »
>
> **Ce que tu réponds :** « Les deux sont imposés, mais pas dans la même catégorie : les loyers d'un logement nu sont des revenus fonciers, ceux d'un meublé sont des bénéfices industriels et commerciaux. Les règles de calcul diffèrent. Pour savoir ce qui vous convient, c'est avec un expert-comptable qu'il faut regarder votre situation. Moi, je peux vous expliquer la mécanique générale. »

> [!warning] Erreur fréquente
> Dire « le meublé est moins taxé » ou « le nu est plus avantageux ». Aucune des deux phrases n'est vraie en général : tout dépend de la situation du bailleur, de ses charges, de ses autres revenus. Tu ne compares jamais les deux pour un client.

> [!tip] À retenir
> - Location nue : revenus fonciers, formulaires 2042 (4BE ou 4BA) et 2044.
> - Location meublée : BIC, formulaires 2042 C-PRO et 2031-SD au réel.
> - Prélèvements sociaux au 21/12/2026 : 17,2 % en nu, 18,6 % en meublé (impots.gouv.fr).
> - Tu n'affirmes jamais qu'une catégorie est « meilleure » qu'une autre.

### Exercice

Un propriétaire te dit : « Je loue mon appartement meublé, je le déclare comme des revenus fonciers, c'est bon ? » Que réponds-tu ?

**Corrigé :** une location meublée relève des bénéfices industriels et commerciaux. Tu ne tranches pas sa situation (statut, déclaration passée), tu lui indiques que la catégorie est différente et tu l'orientes vers un expert-comptable ou le centre des finances publiques pour vérifier sa déclaration.

---

## Leçon 8.5.2 : Micro-foncier ou régime réel : le mécanisme (lecture : 5 min)

**Objectif :** expliquer sans conseiller comment fonctionnent les deux régimes de la location nue.

### Le micro-foncier : un abattement forfaitaire

**Loi** (CGI, art. 32 ; BOI-RFPI-DECLA-10 ; brochure pratique de l'impôt sur le revenu, consultée le 21/12/2026). Si le montant brut des revenus fonciers perçus par l'ensemble du **foyer fiscal** n'excède pas **15 000 €** (charges non comprises), le propriétaire relève de plein droit du micro-foncier, quelle que soit la durée de location dans l'année. Le seuil n'est pas calculé au prorata du temps.

Dans ce régime :

- le bailleur ne dépose pas de déclaration annexe ;
- il reporte simplement le montant brut de ses loyers ligne **4BE** de la déclaration 2042 ;
- l'administration applique automatiquement un **abattement de 30 %**, qui représente de façon forfaitaire l'ensemble des frais ;
- aucune charge réelle n'est déduite, quel que soit son montant : ni honoraires de gestion, ni primes d'assurance, ni intérêts d'emprunt, ni travaux ;
- aucun déficit foncier ne peut se créer, puisque le revenu net est calculé par l'abattement.

Le seuil de 15 000 € s'apprécie sur le **foyer** et tient compte, le cas échéant, de la quote-part de revenus de sociétés immobilières dont le bailleur est associé. Certains immeubles ou dispositifs particuliers excluent le micro-foncier (monuments historiques, nue-propriété, réduction Loc'Avantages, déductions spécifiques liées à certains dispositifs d'investissement, par exemple). Si un propriétaire évoque l'un d'eux, tu ne tranches pas : tu renvoies.

### Le régime réel : on déduit les charges payées

Au régime réel, le revenu net foncier est la différence entre les loyers encaissés et les charges **réellement payées et justifiées**. Le bailleur remplit la déclaration annexe **2044** (ou la 2044 spéciale) et reporte le résultat sur la déclaration 2042, à partir de la ligne 4BA.

Il est **obligatoire** dès que les revenus fonciers bruts dépassent 15 000 €. Sous ce seuil, il est **optionnel** :

- le bailleur y accède en déposant la déclaration 2044 ;
- l'option est **irrévocable pendant trois ans** ;
- au-delà de ces trois ans, le dépôt d'une 2044 vaut option pour le réel pour l'année concernée.

### La comparaison mécanique

La documentation de l'ANIL illustre la logique : le réel devient mathématiquement plus favorable quand les charges déductibles dépassent 30 % des loyers, et le micro l'est quand elles restent en dessous. Cette règle de lecture est utile pour comprendre les questions, pas pour décider à la place du bailleur : il faut aussi tenir compte des charges des années suivantes, de l'engagement de trois ans, du déficit éventuel, de la complexité de la déclaration, et de sa situation personnelle.

### Exemple chiffré (fictif, pédagogique)

> Mme Léa Dumortier loue un T2 nu et encaisse **7 200 €** de loyers dans l'année, charges récupérables exclues. Voici deux hypothèses de charges réelles, entièrement inventées pour l'illustration.

| | Hypothèse A (beaucoup de charges) | Hypothèse B (peu de charges) |
|---|---|---|
| Loyers bruts | 7 200 € | 7 200 € |
| Charges déductibles au réel | 3 131,20 € | 1 000 € |
| Revenu net au **micro-foncier** (7 200 − 30 %) | 5 040 € | 5 040 € |
| Revenu net au **réel** (7 200 − charges) | 4 068,80 € | 6 200 € |

Dans l'hypothèse A le revenu net est plus bas au réel, dans l'hypothèse B il est plus bas au micro-foncier. Ce tableau montre un mécanisme. Il ne dit pas quel régime choisir, car l'impôt réel dépend du taux marginal du bailleur et d'éléments que tu ne connais pas. La décision appartient au propriétaire avec son expert-comptable.

### Exemple de rendez-vous (fictif)

> M. Théo Wallaert te dit : « Je suis au micro-foncier mais j'ai fait faire une grosse toiture. Je passe au réel, non ? »
>
> **Ce que tu réponds :** « Je ne peux pas décider à votre place. Je peux vous dire comment ça marche : au micro-foncier, aucun frais n'est déduit, l'administration applique 30 % d'abattement. Au réel, on déduit les frais payés, mais l'option engage pour trois ans. Cette décision se prend avec un expert-comptable, avant la date limite de déclaration. »

> [!warning] Erreur fréquente
> Annoncer qu'« au réel, on paie toujours moins ». C'est faux dès que les charges sont inférieures à 30 % des loyers, et l'option engage pour trois ans.

> [!tip] À retenir
> - Micro-foncier : revenus fonciers bruts du foyer jusqu'à 15 000 €, abattement de 30 %, case 4BE, aucune charge déduite, pas de déficit.
> - Réel : obligatoire au-dessus de 15 000 €, sur option en dessous (déclaration 2044, case 4BA), option irrévocable trois ans.
> - Tu expliques le mécanisme, jamais le choix.

### Exercice

Un bailleur a perçu 12 000 € de loyers bruts dans l'année et deux autres logements non meublés loués par son conjoint, 5 000 € de loyers bruts supplémentaires pour le même foyer fiscal. Peut-il relever du micro-foncier ?

**Corrigé :** le seuil de 15 000 € s'apprécie sur l'ensemble du foyer fiscal : 12 000 € + 5 000 € = 17 000 €. Le seuil est dépassé, le régime réel s'applique de plein droit. Tu le signales comme une règle générale et tu l'invites à voir un expert-comptable pour sa déclaration.

---

## Leçon 8.5.3 : Charges déductibles, honoraires de gestion et TEOM (lecture : 8 min)

**Objectif :** dire avec exactitude ce qui se déduit au régime réel, corriger la phrase « tout est déductible » du Guide interne et ne jamais présenter la déduction comme un remboursement.

### Ce que dit le Guide interne, et ce qu'il faut préciser

Le Guide de formation interne de l'agence (règle interne QGI) affirme que tous les frais de gestion et d'assurance souscrits par le propriétaire sont entièrement déductibles de ses revenus fonciers (article 31 du CGI). Le barème des honoraires du 10/11/2026 reprend l'idée et précise « au régime réel d'imposition (Déclaration Cerfa n° 2044) ». Cette précision est essentielle et le Guide ne la porte pas. Voici la version complète :

- **Au régime réel** des revenus fonciers, les honoraires de gestion versés à un tiers et les primes d'assurance couvrant les risques dont le propriétaire est responsable sont des charges déductibles pour leur montant réel.
- **Au micro-foncier**, aucune charge n'est déduite : l'abattement de 30 % remplace tous les frais. Les honoraires de gestion de l'agence n'ont donc aucun effet sur l'impôt.
- **En location meublée**, les frais de gestion et les assurances se déduisent au régime réel des BIC, pas au micro-BIC (abattement forfaitaire de 50 % sans déduction des charges).

`[À VALIDER PAR QUENTIN : ajouter la précision « au régime réel uniquement » dans le Guide de formation interne et dans toute présentation client, qui parlent aujourd'hui de frais « entièrement déductibles » sans condition]`

### La liste des charges au réel (revenus fonciers)

D'après la doctrine de l'administration (BOFiP, impots.gouv.fr, consultés le 21/12/2026), les charges déductibles comprennent notamment :

- les frais d'administration et de gestion : honoraires et commissions versés à un tiers pour la gestion de l'immeuble, rémunération des gardiens, frais de procédure ; les autres frais de gestion sont déductibles au forfait de **20 € par local** ;
- les primes d'assurance couvrant les risques dont le propriétaire est responsable (par exemple incendie) ;
- la **taxe foncière**, payée dans l'année ;
- les provisions de charges de copropriété versées au syndic ;
- les dépenses de réparation, d'entretien et d'amélioration sous conditions, les intérêts d'emprunt.

Cette liste n'est pas exhaustive et chaque ligne a ses conditions (travaux de construction ou d'agrandissement non déductibles, par exemple). Tu ne la récites pas comme un catalogue, tu en cites quelques exemples à titre général.

`[À VÉRIFIER : valeur du forfait de 20 € par local et liste détaillée des charges, à recouper sur la notice 2044 en vigueur et sur Légifrance (CGI art. 31)]`

### La TEOM : récupérable sur le locataire, donc non déductible

La **taxe d'enlèvement des ordures ménagères (TEOM)** figure sur l'avis de taxe foncière, mais elle peut être récupérée de plein droit par le propriétaire sur le locataire, à l'exclusion des frais de gestion (impots.gouv.fr, consulté le 21/12/2026 ; liste des charges récupérables annexée au décret du 26 août 1987). Conséquence côté impôt : la TEOM n'est **pas déductible** des revenus fonciers, puisque le locataire la rembourse. Les frais de gestion afférents à l'avis de taxe foncière restent déductibles.

Pour toi, le geste utile est de savoir que la **taxe foncière** (hors TEOM) reste à la charge du propriétaire et que la TEOM se récupère sur le locataire au titre des charges, dans le décompte annuel vu au [[E8 Gestion locative/M3 Bailleur et ses obligations/Fiche programme|M3 Bailleur et ses obligations]].

### Les honoraires de l'agence au réel : ce que tu peux dire

Selon l'offre QGI (barème du 10/11/2026), la gestion courante est à 6,60 % TTC des sommes encaissées et l'assurance garantie des loyers impayés (GLI) à 3,00 % TTC. Ces deux postes sont, selon le barème, déductibles des revenus fonciers au régime réel, et l'agence remet chaque début d'année un état fiscal préparatoire qui récapitule le montant à reporter.

Tu peux donc dire : « Au régime réel, les honoraires de gestion et la prime de l'assurance loyers impayés se déduisent des revenus fonciers. L'agence vous remet un état récapitulatif chaque début d'année. Au micro-foncier, cette déduction n'existe pas, l'abattement est forfaitaire. »

### Déductible ne veut pas dire remboursé

Une déduction diminue le revenu net imposable. Elle ne rembourse pas le montant de la charge. L'économie réelle dépend du taux d'imposition du bailleur et des prélèvements sociaux. Le bandeau du barème « Vos frais de gestion ne vous coûtent presque rien ! » et la mention « 100 % déductible » peuvent donc induire en erreur si le client les lit comme « remboursé à 100 % ». Un propriétaire non imposable, ou au micro-foncier, n'en tire aucun avantage.

`[À VALIDER PAR QUENTIN : reformuler dans le barème la phrase « Vos frais de gestion ne vous coûtent presque rien » (risque de pratique commerciale trompeuse, voir M6) et préciser que la déduction vaut au régime réel uniquement]`

### Aide à la déclaration : ce que l'offre dit et ne dit pas

Le Guide indique une aide à la déclaration des revenus fonciers à 75 € TTC par an, déductible. Le mandat de référence fourni par Quentin mentionne seulement une aide à la déclaration en option payante, sans tarif.

`[À VALIDER PAR QUENTIN : tarif de l'aide à la déclaration des revenus fonciers (75 € TTC par an dans le Guide, non confirmé dans le mandat), périmètre exact (régime réel uniquement ? micro-foncier ? meublé ?) et conditions]`

Tant que ce tarif n'est pas confirmé, tu ne l'annonces pas à un client.

### Exemple de rendez-vous (fictif)

> Mme Alice Coppens hésite : « Vos 6,60 %, ça me fait beaucoup. Heureusement que c'est déductible, non ? »
>
> **Ce que tu réponds :** « Au régime réel, oui : les honoraires de gestion se déduisent des loyers imposables, et l'agence vous remet un état chaque début d'année pour votre déclaration. Au micro-foncier, l'abattement de 30 % est forfaitaire, il n'y a pas de déduction des frais réels. Quel régime vous concerne, c'est votre expert-comptable ou le centre des finances publiques qui le confirme. »

> [!warning] Erreur fréquente
> Dire « vos frais de gestion sont gratuits grâce aux impôts ». Une déduction réduit l'impôt d'une fraction seulement, jamais de la totalité, et elle n'existe pas au micro-foncier.

> [!tip] À retenir
> - Honoraires de gestion et primes d'assurance : déductibles au **réel** uniquement.
> - TEOM : récupérable sur le locataire, donc non déductible.
> - Taxe foncière hors TEOM : déductible au réel, payée dans l'année.
> - Déductible ne veut pas dire remboursé.
> - Tarif de l'aide à la déclaration : à valider avant de l'annoncer.

### Exercice

Reprends l'hypothèse A de la leçon 8.5.2 (charges 3 131,20 €). Détail fictif : taxe foncière 900 € ; assurance du propriétaire 120 € ; honoraires de gestion 6,60 % de 7 200 € soit 475,20 € ; GLI 3 % de 7 200 € soit 216 € ; charges de copropriété non récupérables 600 € ; réparation 800 € ; forfait de gestion 20 €. Vérifie la somme, puis dis ce que représente la part des honoraires de gestion et de la GLI dans les charges.

**Corrigé :** 900 + 120 + 475,20 + 216 + 600 + 800 + 20 = 3 131,20 €. Honoraires de gestion + GLI = 691,20 €, soit environ 22 % des charges de l'exemple. Pour simplifier, les honoraires sont calculés ici sur 7 200 € de loyers, alors que l'offre QGI les calcule sur toutes les sommes encaissées, charges comprises. L'exemple n'est pas une promesse d'économie.

---

## Leçon 8.5.4 : Le déficit foncier (lecture : 6 min)

**Objectif :** décrire le mécanisme du déficit foncier, ses plafonds et ses conditions, sans jamais encourager un propriétaire à engager des travaux pour des raisons fiscales.

### Quand y a-t-il un déficit ?

Au régime réel, si les charges déductibles dépassent les loyers de l'année, le résultat est négatif : c'est un **déficit foncier**. Au micro-foncier il ne peut pas exister, puisque l'abattement est forfaitaire.

### Que devient le déficit ?

**Loi** (BOFiP BOI-RFPI-BASE-30-20, version du 16/09/2025, consulté le 21/12/2026). Le déficit se divise en deux parts.

1. **La part liée aux intérêts d'emprunt** (et frais accessoires) n'est **jamais imputable sur le revenu global**. Elle se reporte sur les revenus fonciers des **dix années suivantes**.
2. **La part hors intérêts** peut s'imputer sur le **revenu global** du bailleur, dans la limite de **10 700 € par an**. Le surplus se reporte, lui aussi, sur les revenus fonciers des dix années suivantes. Si le revenu global est insuffisant, la fraction du déficit imputée sur le revenu global peut se reporter sur les six années suivantes.

Deux limites particulières (15 300 € pour certains dispositifs spécifiques) existent : tu ne les détailles pas, tu renvoies.

### La condition de maintien en location

L'imputation sur le revenu global oblige le bailleur à **maintenir le logement en location jusqu'au 31 décembre de la troisième année suivant celle de l'imputation**. Exemple : déficit imputé au titre de l'année N, location à maintenir jusqu'au 31 décembre N+3. À défaut, l'administration remet en cause l'imputation.

### Le plafond majoré de 21 400 € pour travaux énergétiques

Le plafond de 10 700 € a été porté à 21 400 € par an, sous conditions, pour les travaux de rénovation énergétique. D'après l'ANIL, ce relèvement est en vigueur en 2026. Les sources professionnelles consultées (LegiFiscal, WebLex) indiquent que la loi de finances pour 2026 (loi n° 2026-103 du 19 février 2026, article 47) l'a reconduit pour les dépenses payées du 1er janvier 2026 au 31 décembre 2027, avec un décret d'application du 17 novembre 2026. Le passage du logement d'une classe énergétique E, F ou G vers une classe A, B, C ou D est une condition. Le BOFiP consulté (version du 16/09/2025) vise encore la période 2023 à 2025.

Le relèvement à 21 400 € pour les travaux payés du 1er janvier 2026 au 31 décembre 2027 est confirmé par l'article 47, I, 4° de la loi n° 2026-103 du 19 février 2026 d'après trois sources secondaires concordantes (Que Choisir, LegiFiscal, Lextenso), le BOFiP n'étant pas encore mis à jour. Ce cours ne donne aucun conseil fiscal : tu renvoies vers l'expert-comptable.

`[À VÉRIFIER : texte consolidé de l'article 47 de la loi n° 2026-103 et du décret n° 2026-1062 sur Légifrance, non lu le 21/12/2026 ; ne figure pas dans le quiz]`

Quelle que soit la valeur exacte du plafond, retiens ceci : ce dispositif relève du conseil. Tu ne dis **jamais** « faites des travaux pour baisser vos impôts ».

### Exemple chiffré (fictif, pédagogique)

> Un bailleur encaisse 6 000 € de loyers. Ses charges hors intérêts s'élèvent à 16 000 € (travaux compris) et ses intérêts d'emprunt à 1 500 €.

- Déficit hors intérêts : 6 000 − 16 000 = **10 000 €**. Il est inférieur à 10 700 € : il est imputable sur le revenu global (sous les conditions du texte).
- Intérêts d'emprunt : **1 500 €**, reportables sur les revenus fonciers des dix années suivantes, jamais sur le revenu global.
- Déficit total de l'année : 11 500 €.

Variante : avec 18 000 € de charges hors intérêts, le déficit hors intérêts est de 12 000 €. Seuls 10 700 € s'imputent sur le revenu global, les 1 300 € de surplus se reportent sur les revenus fonciers des dix années suivantes. Dans les deux cas, l'économie d'impôt éventuelle dépend du taux d'imposition du bailleur : tu ne la calcules pas.

### Exemple de rendez-vous (fictif)

> M. Hugo Delattre : « Mon voisin a fait refaire sa maison et il paie moins d'impôts. Je peux faire pareil ? »
>
> **Ce que tu réponds :** « Il existe un mécanisme qu'on appelle déficit foncier, avec des plafonds et une obligation de garder le logement loué plusieurs années. Je ne peux pas vous dire si c'est adapté à vous. Pour un projet de travaux, parlez-en d'abord à un expert-comptable, avant de signer les devis. »

> [!warning] Erreur fréquente
> Dire « les travaux sont déductibles de vos impôts ». Ils réduisent le résultat foncier au réel, ils peuvent créer un déficit sous conditions, et un déficit n'efface pas l'impôt. Les intérêts d'emprunt n'entrent jamais dans la part imputable sur le revenu global.

> [!tip] À retenir
> - Déficit foncier : régime réel uniquement.
> - Imputation sur le revenu global : jusqu'à 10 700 € par an hors intérêts d'emprunt.
> - Surplus et intérêts : reportables sur les revenus fonciers pendant dix ans.
> - Location à maintenir jusqu'au 31 décembre de la troisième année suivant l'imputation.
> - Jamais de conseil de travaux fiscal.

### Exercice

Un bailleur a des loyers de 5 000 €, des charges hors intérêts de 15 000 € et des intérêts d'emprunt de 2 000 €. Combien du déficit est imputable sur le revenu global, et que devient le reste ?

**Corrigé :** déficit hors intérêts : 5 000 − 15 000 = 10 000 €, imputable sur le revenu global car inférieur à 10 700 €, sous réserve des conditions. Les 2 000 € d'intérêts sont reportables sur les revenus fonciers des dix années suivantes. L'effet sur l'impôt dépend de sa situation, tu l'invites à voir un expert-comptable.

---

## Leçon 8.5.5 : La location meublée (LMNP) : les principes (lecture : 6 min)

**Objectif :** présenter les grands principes de la location meublée non professionnelle sans en vanter les avantages ni promettre un montant d'impôt.

### Qui est « non professionnel » ?

**Loi** (service-public.gouv.fr, fiche F32744, vérifiée le 15/04/2026, consultée le 21/12/2026). Un loueur est **non professionnel (LMNP)** si ses recettes annuelles de location meublée **ne dépassent pas** 23 000 € **ou** si elles sont inférieures à ses autres revenus d'activité du foyer fiscal. Au-delà, d'autres règles (location meublée professionnelle) s'appliquent : tu renvoies.

### Deux régimes : micro-BIC et réel

**Micro-BIC** pour la location meublée de longue durée :

- seuil de recettes de **77 700 €** pour les revenus 2025 et de **83 600 €** pour les revenus 2026 (déclarés au printemps 2027) ;
- abattement forfaitaire de **50 %**, les charges ne sont pas déductibles ;
- si le seuil est dépassé la première ou la deuxième année, le micro-BIC peut être conservé une année supplémentaire ;
- formulaire : **2042 C-PRO** avec le numéro SIRET.

**Régime réel** :

- le bailleur déduit ses frais et charges réels, ainsi que l'**amortissement** du prix d'achat du logement et des meubles, à condition de pouvoir le justifier ;
- l'option se fait avant la date limite de dépôt de la déclaration, elle est ensuite reconduite tacitement ;
- formulaire : **2031-SD**, reporté sur la 2042 C-PRO.

L'**amortissement** est une charge comptable qui étale le coût d'un bien sur sa durée d'utilisation. Tu n'as pas à calculer d'amortissement : c'est le métier de l'expert-comptable.

### Déficit et formalités

- Les déficits d'une location meublée non professionnelle ne s'imputent que sur les revenus de même nature, reportables pendant dix ans, jamais sur le revenu global (réservé au loueur professionnel).
- Le loueur doit s'immatriculer auprès du guichet des formalités des entreprises dans les 15 jours suivant le premier jour de location, pour obtenir un numéro SIRET.
- Les meublés de tourisme non classés ont des règles distinctes (seuil de 15 000 €, abattement de 30 %). Tu n'abordes pas ce cas.

### Plus-value à la revente : un point à connaître, pas à chiffrer

La loi de finances pour 2025 (loi n° 2025-127 du 14 février 2025, article 84) a modifié le calcul de la plus-value à la revente d'un meublé exploité au réel : les amortissements déduits sont réintégrés, pour les cessions à compter du 15 février 2025 selon les sources consultées. Le sujet est technique, plusieurs détails sont discutés. Tu ne détailles pas la règle, tu signales simplement qu'amortir a des conséquences à la revente et tu renvoies vers un notaire ou un expert-comptable.

`[À VÉRIFIER : portée exacte de la réintégration des amortissements dans la plus-value du loueur en meublé (champ, amortissements antérieurs à 2025, exclusions des résidences services), à recouper sur Légifrance (CGI art. 150 VB) et impots.gouv.fr ; non repris dans le quiz]`

Des projets de réforme de l'amortissement du meublé circulent (loi de finances pour 2027 en discussion). Tant qu'ils ne sont pas votés et publiés, ils ne sont pas du droit : tu ne les présentes jamais comme acquis.

`[À VÉRIFIER : sort des mesures LMNP du projet de loi de finances pour 2027 à la date de ta lecture]`

### Exemple chiffré (fictif, pédagogique)

> Un bailleur encaisse 9 000 € de recettes de location meublée longue durée.

- Au **micro-BIC** : abattement de 50 % soit 4 500 €, revenu imposable de 4 500 €.
- Au **réel** (hypothèse inventée) : charges 3 000 € + amortissement 2 500 € = 5 500 €, résultat de 3 500 €.
- Prélèvements sociaux sur 4 500 € à 18,6 % : 837 €. À titre de comparaison inventé, 5 040 € de revenu net foncier (leçon 8.5.2) à 17,2 % donnent 866,88 €.

Ces chiffres montrent des ordres de grandeur d'un calcul. Ils ne démontrent pas qu'un statut vaut mieux qu'un autre : le choix dépend de la fiscalité personnelle, des charges, du projet de revente, et c'est l'affaire du bailleur et de son conseil.

### Exemple de rendez-vous (fictif)

> Mme Margaux Lefebvre : « Un ami m'a dit que le LMNP, c'est zéro impôt. »
>
> **Ce que tu réponds :** « Je ne peux pas vous garantir ça. En location meublée, on peut au réel déduire des charges et amortir le logement, ce qui peut réduire le résultat imposable, mais il y a des règles, des formalités et des conséquences à la revente. Un expert-comptable vous fera une simulation personnalisée. »

> [!warning] Erreur fréquente
> Promettre « zéro impôt » ou « le LMNP est le meilleur statut ». Aucune règle générale ne le dit, et le droit du meublé évolue vite.

> [!tip] À retenir
> - Meublé : BIC, jamais revenus fonciers.
> - Micro-BIC : abattement de 50 %, aucune charge déduite. Réel : charges et amortissement, formulaire 2031-SD.
> - Déficit LMNP : jamais sur le revenu global.
> - Aucune promesse de « zéro impôt ». Orientation vers l'expert-comptable.

### Exercice

Un bailleur en location meublée de longue durée au micro-BIC dit : « Je vais déduire mes honoraires de gestion en plus de l'abattement de 50 %. » Qu'en penses-tu ?

**Corrigé :** au micro-BIC, l'abattement de 50 % remplace les charges, aucune ne se déduit en plus. La déduction des honoraires suppose le régime réel. Tu expliques le principe et tu renvoies vers l'expert-comptable pour la situation du bailleur.

---

## Leçon 8.5.6 : Ce que tu peux dire, ce que tu ne dis pas, et vers qui orienter (lecture : 6 min)

**Objectif :** tenir une ligne claire sur le terrain : informer sans conseiller, et orienter correctement.

### Pourquoi cette frontière

Conseiller un régime fiscal ou chiffrer un impôt personnalisé engage ta responsabilité et celle de l'agence. Tu n'as ni les éléments de la situation du bailleur (revenus du foyer, taux marginal, autres biens, patrimoine, projet de revente) ni, en général, la qualification pour le faire. Une mauvaise information peut coûter cher au client et être reprochée à l'agence. La frontière protège le propriétaire, l'agence et toi.

`[À VALIDER PAR QUENTIN : règle interne de périmètre fiscal des agents, proposition de GÉRARD ci-dessous ; à confirmer, à compléter ou à remplacer par ta pratique, après avis éventuel d'un juriste]`

### Ce que tu peux dire (information générale neutre)

- La **catégorie** : nu = revenus fonciers, meublé = BIC.
- Le **mécanisme général** du micro-foncier (seuil de 15 000 €, abattement de 30 %) et du réel (charges déduites, option de trois ans).
- Que les **honoraires de gestion** et les **primes d'assurance** se déduisent **au régime réel**, selon l'offre QGI, et que l'agence remet un état fiscal préparatoire chaque début d'année.
- Que la **TEOM** se récupère sur le locataire.
- Que des **prélèvements sociaux** s'ajoutent à l'impôt (17,2 % en nu, 18,6 % en meublé au 21/12/2026), en citant leur source.
- Qu'il existe un **déficit foncier** et un statut **LMNP**, sans les recommander.

### Ce que tu ne dis jamais

- « Prends le réel » ou « reste au micro ». Aucun conseil de régime.
- « Fais des travaux pour réduire ton impôt », « achète en LMNP », « passe en meublé ». Aucun conseil d'optimisation.
- « Tu paieras X € d'impôt », « tu vas économiser Y € ». Aucun montant personnalisé.
- « Zéro impôt », « presque gratuit », « 100 % remboursé ». Aucune promesse.
- Une règle chiffrée que tu n'as pas relue à la date du jour. Les seuils et les taux changent chaque année.
- Une phrase sur une réforme non votée, comme si elle s'appliquait.

### Comment orienter

Trois portes de sortie, dans cet ordre :

1. **L'expert-comptable** du propriétaire s'il en a un.
2. **Un expert-comptable ou un conseiller fiscal** indépendant sinon.
3. **Le conseiller de l'agence** pour les questions qui touchent à l'état fiscal préparatoire remis en début d'année et à l'aide à la déclaration (sous réserve de la validation de l'offre).

Le centre des finances publiques et le site impots.gouv.fr restent des sources officielles que le bailleur peut consulter lui-même.

`[À VALIDER PAR QUENTIN : trame de renvoi proposée par GÉRARD, à remplacer par ta méthode et par les coordonnées du partenaire ou de l'expert-comptable que l'agence recommande, s'il y en a un]`

Trame proposée : « Sur le principe, voici comment ça fonctionne. Pour savoir ce qui vous concerne, il faut regarder votre situation complète. Je vous invite à voir un expert-comptable. Si vous voulez, je vous remets la documentation officielle. »

### Les honoraires de l'agence : parle de l'offre, pas de l'impôt du client

Si le propriétaire demande « combien ça me coûte vraiment après impôt ? », tu donnes le coût brut des honoraires et la règle générale de déduction, pas le coût net. Le coût net dépend de choses que tu ne connais pas. Cette discipline protège aussi contre la pratique commerciale trompeuse (voir [[E8 Gestion locative/M6 Présenter et vendre la gestion locative/Fiche programme|M6 Présenter et vendre la gestion locative]]).

### Taux et chiffres : toujours relire la source

Les chiffres de ce module sont exacts au 21/12/2026. Avant d'en citer un à un client, relis la page officielle indiquée dans [[E8 Gestion locative/M5 Notions de fiscalité du bailleur/Fiche de rappel|Fiche de rappel]], car un seuil ou un taux peut avoir changé. Le skill `presentation-gestion-locative` fait pareil : les taux fiscaux y sont à `null` dans le modèle et ne sont renseignés pour un dossier qu'après vérification de la source et validation de Quentin.

### Exemple de rendez-vous (fictif)

> M. Julien Vandenbroucke, avocat de profession, te dit : « Combien je vais économiser avec votre gestion ? »
>
> **Ce que tu réponds :** « Je vous donne le coût brut : 6,60 % TTC des sommes encaissées pour la gestion courante, plus la garantie des loyers impayés si vous la choisissez. Au régime réel, ces montants se déduisent. L'économie réelle dépend de votre taux d'imposition, que je ne connais pas : votre expert-comptable la calculera. »

> [!warning] Erreur fréquente
> Répondre à un propriétaire « pressé » avec un chiffre d'économie d'impôt pour ne pas perdre le mandat. C'est un chiffre inventé, donc interdit, et il peut se retourner contre l'agence.

> [!tip] À retenir
> - Tu informes en général, tu ne conseilles pas, tu ne chiffres pas l'impôt d'un client.
> - Les honoraires de gestion se déduisent au réel : tu le dis avec cette condition.
> - Tu orientes vers l'expert-comptable, avec une trame propre.
> - Tu relis les chiffres officiels avant de les citer.

### Exercice

Un propriétaire te demande : « Je suis au micro-foncier, à 4 000 € de loyers par an. Avec votre gestion et les travaux que je prévois, vaut-il mieux que je passe au réel ? » Rédige ta réponse en trois phrases.

**Corrigé (exemple) :** « Je ne peux pas vous dire quel régime est le meilleur pour vous. Sur le principe : au micro-foncier, l'abattement de 30 % est forfaitaire, au réel on déduit les charges payées et l'option engage pour trois ans. Je vous invite à voir un expert-comptable avant de décider, idéalement avant le début des travaux. »
