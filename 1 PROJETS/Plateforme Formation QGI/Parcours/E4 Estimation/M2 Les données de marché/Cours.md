---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Cours E4-M2 : Les données de marché

Durée totale de lecture : environ 26 minutes (5 leçons). Version 1.2 du 22/12/2026.

> [!info] Comment lire ce cours
> Trois étiquettes reviennent partout. **Loi** : un texte que tu peux retrouver sur Légifrance. **Jurisprudence** : ce que les juges ont décidé dans un cas, qui guide la suite. **Règle interne QGI** ou **bonne pratique** : ce que l'agence te demande ou te recommande, sans que la loi l'impose. Les passages marqués « à fournir », « à valider » ou « à vérifier » entre crochets sont des points que Quentin ou Lydie doivent encore compléter ou confirmer.

> [!warning] Pas de promesse d'heures ALUR
> Tant que l'agence n'a pas de numéro de déclaration d'activité et d'attestations conformes, ce module te forme mais ne valide pas à lui seul ton obligation de formation continue.

---

## Leçon 4.2.1 : DVF, la base des ventes réelles (lecture : 5 min)

**Objectif :** dire ce que contient la base DVF, qui la produit, à quel rythme elle est mise à jour et ce qu'elle ne couvre pas.

### Ce que c'est

**DVF** signifie **demandes de valeurs foncières**. C'est un fichier public produit par la **direction générale des finances publiques (DGFiP)**. Il recense les transactions immobilières à partir des **actes notariés** et des informations du **cadastre**. Il est diffusé sur data.gouv.fr sous **Licence Ouverte 2.0**. Le décret n° 2018-1350 du 28 décembre 2018 est cité par la page officielle comme fondement de cette publication.

C'est la meilleure base de **prix réellement payés**. Quand tu parles à un vendeur, c'est elle qui transforme ton opinion en preuve : « Voici ce qui s'est vendu, à quel prix, à quelle date ».

### Ce qu'on y trouve

Pour chaque vente (appelée **mutation**), la version géolocalisée décrit notamment la date, la nature de la mutation, la valeur foncière (le prix), l'adresse, la commune, l'identifiant de parcelle, les lots, les surfaces, le type de local, la nature de culture et les coordonnées du centre de la parcelle.

La **nature de mutation** prend six libellés : Vente, Vente en l'état futur d'achèvement (VEFA), Adjudication, Échange, Vente de terrain à bâtir et Expropriation (documentation du Cerema, organisme public de référence sur les données foncières). Dans une expropriation, le prix comprend l'indemnité.

### Le rythme et la période

- La base est **mise à jour deux fois par an**, en **avril et en octobre**. Chaque mise à jour **remplace** l'ensemble des fichiers précédents. La dernière diffusion du fichier de la DGFiP date du 12 octobre 2026 (consultation du 21/12/2026).
- Elle couvre les **cinq dernières années glissantes**.
- Les données ont un **décalage d'environ un semestre** : une vente signée il y a trois mois n'y est généralement pas encore.

### Ce qu'elle ne couvre pas

L'**Alsace**, la **Moselle** et **Mayotte** ne sont pas dans la base. Le reste de la métropole et des DOM y est.

### La version qu'utilise La Loupe

Dans La Loupe, les ventes DVF se cherchent par zone (commune, quartier, département ou cercle autour d'une adresse). Chaque ligne indique la date, le type de bien, la surface, le nombre de pièces, le prix, le prix au m², l'adresse de la parcelle, l'année de construction et la dernière classe DPE connue. L'outil signale les ventes de plusieurs lots (`multipleObjects`) et peut afficher un **prix actualisé**, ramené au marché d'aujourd'hui. `[À FOURNIR PAR QUENTIN : comment La Loupe actualise un prix ancien (indice utilisé, date de référence) et comment tu l'expliques à un vendeur]` Les chiffres affichés sont ceux de l'outil : tu ne les recalcules pas.

[À COMPLÉTER avec captures : écran de recherche DVF dans La Loupe avec une zone, un type de bien et une période, et la lecture d'une ligne]

### Le prix de la base : brut ou net ?

Quand tu compares un prix DVF avec le prix d'une annonce, tu dois savoir si le montant inclut ou non les honoraires d'agence. `[À VÉRIFIER : la valeur foncière de la base DVF est-elle un prix hors honoraires d'agence et hors frais de notaire ?]` Tant que ce point n'est pas confirmé, compare avec prudence et dis-le au vendeur : une partie des prix peut inclure les honoraires d'agence. La page officielle de la base est muette sur ce point.

### Exemple de rendez-vous (fictif)

> Mme Camille Dufour te demande : « Mon voisin a vendu en juillet, vous trouvez ça où ? » Tu réponds : « La base publique des ventes (DVF) est mise à jour au printemps et à l'automne, avec un retard d'environ six mois. Une vente de juillet n'y apparaît peut-être pas encore. Je peux vous montrer toutes les ventes déjà publiées autour de chez vous. »

> [!warning] Erreur fréquente
> Dire à un vendeur « il n'y a pas eu de vente dans votre rue » parce que la base n'en montre pas. Elle a un retard, et elle exclut l'Alsace, la Moselle et Mayotte.

### Exercice

Nous sommes le 21 décembre 2026. Une maison a été signée chez le notaire le 15 septembre 2026. Une autre le 10 mars 2026. La dernière diffusion date d'octobre 2026. Laquelle a le plus de chances d'apparaître dans la base ?

**Corrigé :** celle de mars 2026, car environ six mois séparent la signature de la publication. Celle de septembre n'y est probablement pas encore. Les dates sont fictives.

> [!tip] À retenir
> - DVF : base publique de la DGFiP, actes notariés et cadastre, Licence Ouverte 2.0.
> - Deux mises à jour par an, en avril et en octobre ; cinq années glissantes ; retard d'environ un semestre.
> - Alsace, Moselle et Mayotte exclues.
> - Six natures de mutation, dont VEFA, terrain à bâtir et expropriation.

---

## Leçon 4.2.2 : Les limites de DVF et les biens atypiques (lecture : 6 min)

**Objectif :** repérer les lignes d'une base de ventes qui ne se comparent pas directement à ton bien.

### Ce que DVF ne dit pas

La liste des champs décrits plus haut ne contient ni l'**état intérieur**, ni l'**étage**, ni l'**exposition**, ni les **travaux récents**, ni les **atouts du terrain** : les photos, la vue, la luminosité, tout ce que tu ressens en visitant manque. La Loupe ajoute l'année de construction et la dernière classe DPE connue. Une vente à 2 300 € le m² peut être une maison refaite à neuf ou une maison à rénover : le chiffre seul ne le dit pas.

### Les ventes de plusieurs lots

Une même mutation peut porter sur **plusieurs locaux** : maison et dépendance, appartement et garage, deux appartements. Le **prix est alors global** et ne se divise pas simplement. La Loupe le signale (`multipleObjects`). Une ligne multi-lots ne se compare pas à ton bien tant que tu n'as pas retrouvé ce qu'elle contient.

### Natures de vente à manier avec précaution

- **VEFA** (vente d'un logement neuf sur plan) : le prix suit la logique du neuf, qui diffère de l'ancien. Le Cerema note que la base ne repère pas toujours toutes les VEFA.
- **Terrain à bâtir** : le prix d'un terrain n'a rien à voir avec celui d'une maison.
- **Expropriation** : le prix inclut une indemnité, il ne reflète pas un marché libre.
- **Adjudication** : une vente aux enchères suit des règles et un contexte qui ne sont pas ceux d'une vente amiable.

Ces natures ne sont pas à jeter, elles se lisent à part. Pour estimer une maison ancienne vendue à l'amiable, tu gardes en priorité des **ventes** de biens comparables.

### Les biens atypiques

Longère, corps de ferme, maison de maître, immeuble de rapport, local mixte, très grand terrain, bien à la limite de deux secteurs : peu de ventes ressemblent au tien. Le marché est étroit, le prix au m² perd son sens. Dans ce cas, tu élargis la zone et la période, tu le dis dans l'avis, et tu donnes une fourchette plus large.

### Les prix atypiques : bonne pratique

Certaines ventes donnent un prix qui ne représente pas le marché : vente entre proches, vente sous contrainte, vente avec particularité connue du seul notaire. Tu ne connais pas toujours la raison, mais tu reconnais le signe : **un prix au m² très éloigné des autres ventes similaires**. C'est une **bonne pratique** de le mettre de côté et de le noter, pas de l'inclure sans y réfléchir.

### Le cadastre et la parcelle

Chaque vente est rattachée à une ou plusieurs **parcelles cadastrales**. Un **code de parcelle** identifie chaque unité (dans La Loupe, il compte 14 caractères). Il sert à situer le bien, à rapprocher une annonce d'une adresse et à retrouver ce qui a été vendu sur la même parcelle. Attention : la surface de terrain portée au cadastre n'est pas forcément la surface réelle ou celle du titre de propriété. `[À VÉRIFIER : portée du plan cadastral comme preuve de la contenance d'un terrain]`

### La protection des personnes

Les fichiers DVF contiennent des données personnelles. La page officielle précise que la réutilisation **ne doit pas permettre de ré-identifier les personnes**, directement ou indirectement, et que les données ne doivent pas être indexées par les moteurs de recherche. Concrètement : tu cites une vente par son adresse, sa date, son prix et ses caractéristiques, **jamais** par le nom de l'ancien propriétaire ou de l'acheteur, et tu ne cherches pas à les retrouver.

**Ne republie pas les ventes DVF.** Tu les utilises dans l'avis remis au vendeur, mais tu ne les diffuses pas (adresse plus prix) sur un support public (réseaux sociaux, site, flyers, pages de présentation) : la page officielle interdit l'indexation par les moteurs de recherche et la ré-identification indirecte, ce qui est facile à faire dans une petite commune avec une adresse et un prix (article R. 112 A-3 du livre des procédures fiscales, cité par la page de la base). Les ventes propres à l'agence relèvent d'autres règles (accord des clients, RGPD) : elles ne se montrent qu'avec l'accord des clients concernés, sinon en données anonymisées (commune, type de bien, fourchette de prix). `[À VALIDER PAR QUENTIN : règle interne de diffusion des ventes de l'agence et des ventes DVF sur les supports publics]`

### Exemple de rendez-vous (fictif)

> Dans une recherche, tu vois une vente à 389 000 € pour 124 m², soit 3 137 €/m², dans une rue où les autres ventes tournent autour de 2 300 €/m². Tu ouvres la ligne : trois locaux sont vendus ensemble. Tu l'écartes, tu notes pourquoi, et tu le dis au vendeur s'il la cite.

> [!warning] Erreur fréquente
> Prendre la moyenne de toutes les lignes sans les ouvrir. Une seule vente multi-lots ou un terrain peut faire grimper la moyenne de plusieurs dizaines d'euros du m².

### Exercice

Quatre lignes d'une recherche (données fictives) : maison 100 m² à 230 000 € ; maison 95 m² à 218 000 € ; ensemble « maison et terrain constructible » 110 m² à 345 000 € ; maison 105 m² à 241 000 €. Calcule les prix au m² et dis quelle ligne tu mets à part.

**Corrigé :** 2 300 €/m², 2 295 €/m², 3 136 €/m² et 2 295 €/m². La troisième ligne s'écarte nettement et vend deux choses (maison et terrain constructible) : tu la mets à part et tu notes la raison.

> [!tip] À retenir
> - DVF ne donne ni état, ni étage, ni exposition, ni travaux.
> - Un prix multi-lots est global : il ne se compare pas tel quel.
> - VEFA, terrain à bâtir, expropriation, adjudication : à lire à part.
> - Prix au m² très éloigné des autres : tu l'écartes et tu notes pourquoi.
> - Jamais de nom de personne dans tes dossiers issus de DVF.

---

## Leçon 4.2.3 : Les annonces et la pige : ce qu'elles disent, ce qu'elles cachent (lecture : 5 min)

**Objectif :** utiliser les annonces comme indicateur de l'offre sans les confondre avec des prix de vente.

### Ce que sont les annonces de La Loupe

La **pige** de La Loupe collecte les annonces immobilières publiées sur les sites de diffusion, **en ligne ou retirées**. Pour chaque annonce, tu trouves le type de bien, le prix, la surface, le nombre de pièces, le DPE, l'annonceur (particulier ou professionnel), l'**historique de prix** et les sites de diffusion. La description, l'étage et les équipements se lisent dans le détail de l'annonce.

### Prix demandé et prix payé

Une annonce donne le **prix demandé**. Le prix payé est souvent différent. Elle montre ce que les vendeurs espèrent, pas ce que les acheteurs paient. Elle est précieuse pour deux choses :

1. **La concurrence que ton bien affrontera** : combien de biens comparables sont à vendre aujourd'hui, à quels prix, depuis combien de temps.
2. **Le niveau de prétention du marché** : un secteur où tous les biens ont baissé de prix en trois mois n'est pas un secteur où les vendeurs obtiennent leur prix demandé.

`[À FOURNIR PAR QUENTIN : l'écart habituel entre prix demandé et prix de vente que tu observes sur ton secteur, et comment tu le mesures]`

### Les biais à garder en tête

| Biais | Pourquoi | Ta parade |
|---|---|---|
| Prix affiché plus haut que le marché | Les vendeurs et certaines agences testent le marché ou surévaluent | Regarde l'historique de prix et la durée de mise en ligne |
| Annonce retirée n'est pas annonce vendue | Elle peut être retirée faute de succès, ou confiée à une autre agence | Ne la compte pas comme une vente |
| Doublons | Un même bien est parfois publié sur plusieurs sites ou par plusieurs agences | Vérifie l'adresse, la surface, les photos |
| Annonces de particuliers | Le prix est souvent celui qu'espère le vendeur, sans avis de professionnel | Compare avec les annonces de professionnels et les ventes |
| Localisation approximative | La pige place les annonces à partir d'indices, pas toujours exacts | Regarde le niveau de précision annoncé |
| Biens non représentatifs | Un bien avec défaut masqué ou particularité n'est pas ton bien | Lis la description |

### La localisation d'une annonce

La Loupe propose, pour une annonce, les **parcelles probables** avec une **probabilité en pourcentage** que ce soit la bonne et la distance à la position annoncée. Tu **cites toujours cette probabilité** : une annonce à 40 % de certitude n'est pas située. Si une parcelle a été **validée** par un collaborateur, elle prime sur les propositions.

### Les annonces à mandat exclusif

L'outil sait filtrer les annonces ayant un **mandat exclusif** et indique l'ancienneté de la publication : l'exclusivité dure trois mois à compter de la publication selon la documentation de l'outil. En réalité, la loi ne limite pas la durée du mandat exclusif ; la règle des trois mois est celle de la période initiale, après laquelle chaque partie peut mettre fin au mandat avec un préavis (voir E5-M1). Cette information sert à voir la pression sur un bien concurrent, pas à l'estimer. `[À VÉRIFIER : règle de résiliation après trois mois (article 78 du décret du 20 juillet 1972, préavis de quinze jours), à confirmer sur Légifrance, et durée affichée par La Loupe à rapprocher des mandats réels]`

### Règle interne : fiabilité avant tout

L'article 17 du Code QGI demande de vérifier toutes les informations d'une annonce avant publication (surface, DPE, charges, taxe foncière) et de signaler tout défaut ou nuisance connu : c'est une **règle interne QGI**. Les annonces de concurrents que tu regardes ne sont pas toujours aussi exactes. Ne reprends jamais leur surface ou leurs chiffres sans les vérifier.

### Exemple de rendez-vous (fictif)

> Mme Garnier te dit : « Le même type de maison est affiché à 320 000 € à côté de chez moi. » Tu ouvres La Loupe : l'annonce est en ligne depuis sept mois, avec trois baisses de prix successives, et elle apparaît sur deux sites. Tu lui montres l'historique : « Le prix demandé n'est pas le prix obtenu. Celui-ci n'a pas trouvé d'acheteur depuis sept mois. »

> [!warning] Erreur fréquente
> Construire une estimation sur la moyenne des prix affichés. Tu estimes un prix de vente, pas un prix d'espoir.

### Exercice

Dans un secteur, trois annonces comparables de 100 m² sont affichées à 255 000 €, 262 000 € et 270 000 €. Elles sont en ligne depuis cinq, six et neuf mois, avec deux baisses chacune. Les deux ventes réelles récentes sont à 232 000 € et 238 000 €. Que conclus-tu ?

**Corrigé :** la moyenne des annonces (262 333 €) est environ 12 % au-dessus de la moyenne des ventes (235 000 €). Les baisses et la durée montrent que le marché n'accepte pas ces prix. Tu t'appuies sur les ventes et tu utilises les annonces pour mesurer la concurrence. Les montants sont fictifs.

> [!tip] À retenir
> - La pige collecte les annonces, en ligne ou retirées, avec leur historique de prix.
> - Prix demandé n'est pas prix payé.
> - Annonce retirée n'est pas annonce vendue.
> - Cite toujours la probabilité de localisation.
> - Ne reprends jamais les chiffres d'une annonce concurrente sans vérifier.

---

## Leçon 4.2.4 : Notaires, indices, DPE, copropriétés : les autres sources (lecture : 5 min)

**Objectif :** savoir à quoi servent les indices des notaires, les données de DPE et le registre des copropriétés, et ce qu'ils ne remplacent pas.

### Les bases notariales

Les notaires gèrent deux bases de données : **BIEN**, pour l'Île-de-France, et **Perval**, pour la province. Elles alimentent des statistiques publiques. Tu ne les consultes pas toi-même comme agent, mais tu en lis les résultats : les **indices Notaires-Insee** et les notes de conjoncture des Notaires de France.

### Les indices Notaires-Insee

Chaque trimestre, l'Insee et les notaires publient des **indices de prix des logements anciens**. Ils sont calculés par une méthode **hédonique** : elle modélise le prix selon les caractéristiques des biens, de façon à suivre l'évolution à qualité constante. La méthodologie a été révisée en 2018, et les indices ont été labellisés par l'Autorité de la statistique publique en mars 2018.

**À quoi ils servent pour toi :** savoir si les prix montent ou baissent dans ta région ou ton département, donc si une vente d'il y a deux ans doit être ajustée avant de servir de comparable. **Ce qu'ils ne font pas :** estimer un bien précis. Ils parlent d'une tendance générale, pas de la maison de ton vendeur.

`[À FOURNIR PAR QUENTIN : quels indices ou observatoires tu consultes pour ton secteur et à quelle fréquence]`

### Les données de DPE

Les DPE publiés sont disponibles dans La Loupe par zone : classe énergie, classe climat, type de bien, surface, date du certificat. L'outil précise qu'un **DPE récent signale souvent un bien en préparation de vente**. Pour l'estimation, il sert à connaître la classe énergétique de biens voisins et à vérifier celle de ton bien. La classe du bien que tu estimes se lit sur **son** DPE, pas sur celui du voisin. Les règles du DPE sont traitées dans E5-M4 ([[1 PROJETS/Plateforme Formation QGI/Module Mandat de vente/Contenu/M4 Le bien désigner et informer/Cours|E5-M4 Le bien : désigner et informer]]) et le lien avec le prix dans le module suivant.

### Le registre des copropriétés

La Loupe interroge le **registre national des copropriétés** : nom, immatriculation, parcelle, adresse, syndic professionnel ou bénévole, mandat en cours. L'outil prévient que **le registre n'est pas tenu à jour en continu**. Pour estimer un appartement, il te donne une première idée de la taille de la copropriété (lots d'habitation, stationnements) et du syndic, mais les chiffres qui comptent (charges, travaux votés) sont dans les documents de la copropriété (voir module suivant).

### Les observatoires et études publiques

Les Notaires de France publient régulièrement des études de marché (prix par type de bien, valeur verte…). Les chambres de notaires, les observatoires locaux et les ADIL publient aussi des chiffres sur leur territoire. Ils situent ton avis dans un contexte, mais **un chiffre d'étude ne remplace jamais une vente comparable**.

### Les sources à éviter ou à manier avec prudence

- Un chiffre sans source citée (article de blog, réseau social).
- Une estimation en ligne automatique : elle n'a pas vu le bien, et tu ne maîtrises pas son calcul.
- Le chiffre d'un voisin ou d'un « ami agent ».

### Exemple de rendez-vous (fictif)

> Un vendeur t'annonce : « Les prix ont baissé de 10 % cette année, je l'ai lu. » Tu demandes la source. Il ne la retrouve pas. Tu réponds : « Je regarde les indices publiés par l'Insee et les notaires pour notre département, et surtout les ventes réelles de votre quartier : voici ce qu'elles disent. » Tu ne confirmes ni ne contredis le chiffre sans source.

> [!tip] À retenir
> - Deux bases notariales (BIEN pour l'Île-de-France, Perval pour la province) alimentent les indices.
> - Les indices Notaires-Insee suivent la tendance, pas un bien.
> - Le DPE du bien se lit sur son propre DPE.
> - Le registre des copropriétés n'est pas à jour en continu.
> - Un chiffre d'étude ne remplace jamais une vente comparable.

---

## Leçon 4.2.5 : Qualité et biais des comparables (lecture : 5 min)

**Objectif :** choisir, écarter et résumer des ventes comparables avec méthode, et reconnaître les biais courants.

### Qu'est-ce qu'un bon comparable ?

Un comparable est une vente (ou une annonce) d'un bien **assez proche du tien** pour qu'on puisse en tirer un prix. Plus il ressemble à ton bien, mieux c'est. Les critères, dans l'ordre où il est raisonnable de les regarder :

1. **Localisation** : même quartier ou même rue, pas la commune entière.
2. **Type de bien** : maison avec maison, appartement avec appartement.
3. **Date** : récente. Plus la vente est ancienne, plus tu dois l'ajuster ou la pondérer moins.
4. **Surface** : du même ordre de grandeur.
5. **État et énergie** : bien rénové ou à rénover, classe DPE.
6. **Caractéristiques** : terrain, étage, annexes, copropriété.

`[À FOURNIR PAR QUENTIN : la zone et la période que tu retiens par défaut pour un comparable en secteur urbain et en secteur rural]`

### Les biais qui faussent un avis

- **Un seul comparable** : une anecdote, pas un marché.
- **Biais de choix** : ne retenir que les ventes qui confirment le prix voulu par le vendeur ou par toi.
- **Biais de proximité** : la maison d'à côté peut être très différente (état, terrain).
- **Biais de surface** : le prix au m² ne reste pas identique quand la surface change beaucoup. Compare des surfaces du même ordre de grandeur (bonne pratique).
- **Biais de date** : un comparable de trois ans dans un marché qui a bougé.
- **Valeurs extrêmes** : une vente très haute ou très basse tire la moyenne.

### Moyenne et médiane

La **moyenne** additionne et divise. La **médiane** est la valeur du milieu quand on trie les prix au m². Quand une vente extrême perturbe la série, la médiane bouge peu, la moyenne beaucoup. Regarde les deux : si elles sont proches, la série est homogène.

### Procédure de tri (bonne pratique)

1. Fixer ta zone et ta période, **avant** de regarder les prix.
2. Lister toutes les ventes de cette zone pour ce type de bien.
3. Ouvrir chaque ligne douteuse (multi-lots, nature particulière, prix éloigné).
4. Écarter ce qui ne se compare pas, **en notant la raison**.
5. Calculer prix au m², moyenne et médiane.
6. Décider du poids de chaque comparable (voir module E4-M4).

### Exemple de rendez-vous (fictif)

> Un vendeur te dit : « Choisissez les trois ventes les plus chères, ce sont celles qui me ressemblent. » Tu réponds : « Je commence par toutes les ventes de la zone, puis j'écarte celles qui ne se comparent pas, et je vous dis pourquoi. Si votre bien a des atouts que les autres n'ont pas, je les chiffre séparément, mais je ne choisis pas les ventes pour arriver à un prix voulu. »

> [!warning] Erreur fréquente
> Choisir les comparables après avoir décidé du prix. L'avis devient une justification, pas une estimation. C'est exactement ce que l'article 15 du Code QGI interdit en pratique.

### Exercice chiffré (données fictives)

Sept ventes de maisons dans la même commune fictive :

| Vente | Surface | Prix | Observation |
|---|---|---|---|
| V1 | 92 m² | 214 000 € | RAS |
| V2 | 105 m² | 236 000 € | RAS |
| V3 | 88 m² | 205 000 € | RAS |
| V4 | 110 m² | 198 000 € | Vente entre membres d'une même famille |
| V5 | 97 m² | 228 000 € | RAS |
| V6 | 120 m² | 390 000 € | Prix global : maison et terrain constructible détaché |
| V7 | 101 m² | 231 000 € | RAS |

1. Calcule le prix au m² de chaque vente.
2. Calcule la moyenne et la médiane des sept ventes.
3. Écarte V4 et V6, en justifiant. Recalcule la moyenne et la médiane.
4. Applique le prix moyen obtenu à une maison de 100 m² et donne l'ordre de grandeur.

**Corrigé :**

1. V1 : 2 326 €/m² ; V2 : 2 248 ; V3 : 2 330 ; V4 : 1 800 ; V5 : 2 351 ; V6 : 3 250 ; V7 : 2 287 (arrondis).
2. Moyenne des sept : environ 2 370 €/m². Médiane : 2 326 €/m².
3. V4 est écartée car le prix d'une vente intrafamiliale peut ne pas refléter le marché ; V6 est écartée car son prix est global (maison et terrain détaché). Sur les cinq restantes : moyenne environ 2 308 €/m², médiane 2 326 €/m². La médiane n'a presque pas bougé, la moyenne est passée de 2 370 à 2 308.
4. Pour 100 m², l'ordre de grandeur est d'environ 231 000 €, avant ajustement pour l'état, le terrain et le DPE (module suivant). Tu en fais une fourchette, jamais un point.

> [!tip] À retenir
> - Un bon comparable : même zone, même type, date récente, surface voisine, état proche.
> - Un seul comparable n'est pas un marché.
> - Fixe zone et période avant de regarder les prix, écarte en notant pourquoi.
> - Médiane et moyenne proches : série homogène.
> - Ne choisis jamais les comparables pour arriver à un prix décidé d'avance.
