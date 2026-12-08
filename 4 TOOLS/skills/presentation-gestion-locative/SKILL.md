---
name: presentation-gestion-locative
description: Créer la présentation HTML mobile et animée qui propose la mise en location et la gestion locative à un propriétaire, à partir de son avis de valeur locatif. Pose d'abord les questions sur les propriétaires (tutoiement, personnalité, statut fiscal, objectif). À utiliser quand Quentin dit "présentation gestion locative", ou partage un avis de valeur et demande "présentation de gestion", "présente nos services de location à ce propriétaire", "comparatif de gestion", "récupérer ce mandat de gestion".
---

# Présentation gestion locative

> **Socle d'abord :** charger le socle (skill `communication`, étape 1). La [[Charte éditoriale]] prime sur ce skill en cas de conflit (adresse vous ou tu, hashtags, statut légal, ancrage local, appel à l'action).


## Entrée et sortie

- **Entrée :** l'avis de valeur locatif (PDF) du dossier
- **Sortie :** `Documents créés/Gestion locative/<numéro et rue - ville>/Proposition_Gestion_<adresse>.html` (un dossier par bien), fichier autonome, pensé pour le téléphone
- **Modèles** (dans ce dossier), choisis selon le niveau de connaissance du propriétaire (question 15) : `modele-niveau-1.html` pour le niveau 1, `modele.html` pour les niveaux 2 et 3. Copier le bon modèle puis le remplir, sans repartir de zéro et sans jamais le modifier pour un dossier

## Étape 1 : lire les sources

1. L'avis de valeur : adresse, type de bien, surface habitable, meublé ou nu, loyer conseillé, CC ou HC, atouts, point de vigilance, date. Si la lecture du PDF échoue sur Mac, extraire le texte avec PDFKit (petit script swift lancé depuis le scratchpad)
2. Le barème officiel `Documents créés/Barème des honoraires/Bareme_Honoraires_Quentin_Gallot_Immobilier.html` : seule référence pour les taux, honoraires, formules et garanties. En cas d'écart avec une ancienne proposition ou avec le modèle, le barème gagne et l'écart est signalé
3. `mandat-et-assurances.md` (dans ce dossier) : durée et clauses du mandat, frais de dossier, prestations offertes, assurance PNO. Demander à Quentin si une copie plus récente du mandat existe quand une clause pose question. En cas d'écart entre mandat et barème, suivre le mandat et le signaler. Ne jamais reprendre une ancienne proposition client comme source de tarifs ou de garanties

L'avis sert de base de calcul. La présentation parle de **gestion et de location** : aucun graphique de marché, comparable ni détail d'estimation.

## Étape 2 : poser les questions (obligatoire à chaque dossier)

Ne rien rédiger avant les réponses. Utiliser l'outil de questions à choix s'il existe, par séries de 4 maximum, avec possibilité de réponse libre. Ne pas reposer une question dont la réponse a déjà été donnée.

### Série 1 : les propriétaires
1. **Identité** (réponse libre) : prénoms et noms, seul ou en couple, qui décide
2. **Relation :** client déjà (vendeur ou acquéreur) / famille ou proche / prospect / recommandation
3. **Tutoiement ou vouvoiement**
4. **Personnalité** (plusieurs choix) : analytique (chiffres) / pressé (synthèse) / prudent (inquiet du risque) / relationnel (confiance) / sceptique ou négociateur
5. **Statut fiscal ou juridique :** LMNP / nom propre / SCI à l'IR / SCI à l'IS / plusieurs / je ne sais pas. Préciser réel ou micro si connu

### Série 2 : la mission
6. **Objectif :** obtenir la gestion d'un propriétaire autonome / reprendre un bien géré ailleurs (comparatif) / première mise en location / location seule sans gestion / obtenir plusieurs biens
7. **Offre :** aucune / frais d'entremise offerts / autre avantage à préciser. Conditions et date de validité
8. **Lien de partage de l'avis de valeur** (facultatif)
9. **Signataire :** Quentin et Lydie par défaut, sinon le collaborateur, son téléphone et son email
10. **À mettre en avant ou à éviter** (réponse libre)
11. **GLI :** OK / non / pas encore décidé
12. **PNO :** OK / non / pas encore décidé
13. **Location :** qui s'occupe de la partie location (annonce, visites, dossiers, bail, état des lieux) ?
14. **Gestion :** qui s'occupe de la partie gestion (loyers, rapports, travaux, sinistres) ?

15. **Niveau de connaissance** de la gestion locative : 1/3 découvre tout / 2/3 a des bases / 3/3 averti

Les questions 13 à 15 sont posées à chaque dossier, sans valeur par défaut. Les réponses remplissent `{{REFERENT_LOCATION}}` et `{{REFERENT_GESTION}}`, et le téléphone et l'email affichés doivent leur correspondre (les demander pour un collaborateur).

### Relances selon les réponses
- **Géré ailleurs :** honoraires actuels, garanties actuelles, services rendus, reproches exprimés, échéance et préavis du mandat, citer l'agence ou non
- **Plusieurs biens :** nombre, surfaces, lesquels sont déjà loués
- **Statut inconnu :** aucune relance, la présentation montre tous les cas

Puis reformuler en 7 lignes (destinataires, ton, angle, offre, statut, référents location et gestion, niveau) et attendre la validation.

## Étape 3 : adapter

### Selon le niveau de connaissance

| Niveau | Modèle | Rédaction |
|---|---|---|
| 1/3 découvre | `modele-niveau-1.html` | Version validée le 26/11/2026. Mots simples, chaque terme technique expliqué, un seul exemple chiffré, aucun simulateur fiscal |
| 2/3 a des bases | `modele.html` | Version complète avec les termes expliqués au passage |
| 3/3 averti | `modele.html` | Version complète |

Niveau 1, ordre à conserver : relation, la gestion locative c'est quoi, ce qu'il y a à perdre sans agence, les trois soucis et nos réponses, agence familiale, l'impayé et la garantie en évidence, déroulé, puis **les coûts à la fin** (frais de mise en location détaillés avec leur gain, frais de gestion avec leur gain, ce qui revient sur 1, 2 et 10 ans), questions et contact. Garder le design et les emojis : seule la manière d'expliquer se simplifie. Les blocs "Selon la personnalité" ne changent pas cet ordre.

Champs propres au niveau 1 : `{{SEUL}}` (seul, seule, seuls, seules), `{{LOYERS_AFFICHES}}`, `{{TYPE_LOCATION_EXEMPLE}}` (ex. location nue), `{{DPE}}`, `{{REPONSE_NUE_MEUBLEE}}`. L'objet `DOSSIER` calcule tous les montants. Avec la GLI "non", relire le comparatif, les questions et la réponse sur l'impayé : aucune promesse de garantie.

### Selon l'objectif

| Objectif | Comparatif | Angle | Blocs |
|---|---|---|---|
| Propriétaire autonome | Aujourd'hui seul / Avec nous | Temps, vacance, impayé, rigueur juridique. Reconnaître sa compétence | Tous |
| Géré ailleurs | Aujourd'hui / Avec nous | Écarts factuels fournis par Quentin, sans dénigrer. Ajouter les étapes de transfert | Tous |
| Première location | Sans accompagnement / Avec nous | Partir du bon pied | Tous |
| Location seule | Seul / Avec nous | Mise en location | Retirer le simulateur de gestion si hors sujet |
| Plusieurs biens | Selon la situation | Un interlocuteur pour tout le parc | Offre avec calculateur |

Géré ailleurs : une information inconnue sur l'agence actuelle reste absente. Un tableau comparatif ne contient que des données fournies.

### Selon la personnalité

| Profil | Rédaction |
|---|---|
| Analytique | Chiffres d'abord, simulateur mis en avant, phrases factuelles |
| Pressé | Texte divisé par deux, 3 blocs forts, appel visible tôt |
| Prudent | Risques et garanties avant le prix, ton rassurant |
| Relationnel | Bloc relation en tête, interlocuteur unique, ton chaleureux |
| Sceptique | Honoraires clairs, objections franches, aucune formule creuse |

### Selon la GLI et la PNO
Renseigner `gli` et `pno` dans `DOSSIER` ("oui", "non", "indecis"). Les tarifs diffèrent selon le choix de la GLI :

| GLI | Formule affichée | Tarifs | Textes à adapter |
|---|---|---|---|
| OK | Gestion Confort + GLI seule | Taux avec GLI, sans frais de dossier | Comparatif et FAQ avec la garantie |
| Non | Gestion Courante seule, section risque masquée | Taux courant, frais de dossier possibles affichés | Aucune promesse de garantie dans le comparatif, la FAQ ni les formules |
| Indécis | Les deux | Les deux | Comparaison claire |

**PNO :** seule Lydie est habilitée à présenter le contrat. La page n'affiche ni garanties, ni exclusions, ni tarif. Si la personne est OK, la page propose un rendez-vous dédié sans nommer personne, et le message de livraison rappelle à Quentin que cet échange revient à Lydie. Si non, le bloc disparaît.

### Selon le statut fiscal
- **Connu :** `statuts` ne contient que les statuts du dossier, texte et titre fiscaux ciblés
- **Inconnu :** les cinq statuts restent, titre du type "Choisissez votre structure"

Taux fiscaux : ils sont à `null` dans le modèle. À chaque dossier, rechercher les taux en vigueur (prélèvements sociaux meublé et foncier, abattements micro, IS et seuil), les présenter à Quentin avec la source, puis renseigner `DOSSIER` après sa validation.

### Remplissage
- Remplacer tous les `{{...}}`, y compris dans l'objet `DOSSIER` du script
- Supprimer les blocs `BLOC:` inutiles. Le calculateur ne vaut que pour une offre d'entremise offerte sur plusieurs biens
- Bloc offre : uniquement les avantages validés. Un service déjà inclus au barème n'est jamais présenté comme un cadeau
- Tutoiement : réécrire tous les textes du modèle, titres, boutons, simulateur et script compris

## Règles de rédaction (retours de Quentin)

- La page est écrite **aux propriétaires** par l'agence, en "nous" du début à la fin. Aucune phrase à la troisième personne qui les décrit comme si on parlait à Quentin
- Aucune phrase à la troisième personne sur l'équipe ("Lydie et Quentin suivent...", "on s'occupe de"). Les prénoms n'apparaissent que dans le bloc "Votre agence" (référents) et la signature
- Toujours mettre en avant l'**agence familiale disponible pour ses clients** : garder le bloc "Votre agence" et reprendre cet angle dans la relation ou l'appel final. Aucun horaire ni délai de réponse inventé
- Jamais d'invitation à vérifier les tarifs ou les calculs ("tout est sur la table", "ligne par ligne"). La troisième carte du bloc relation porte sur un atout du bien tiré de l'avis
- Couple : s'adresser aux deux
- Proche ou famille : angle confiance et transparence, avec une phrase qui laisse libre de refuser, sans culpabiliser
- **Aucun coût de gestion par mois.** Utiliser "Sur 100 € de loyer, X € vous arrivent", un coût net annuel dans le simulateur et les jours de vacance pour l'amortir
- Toujours mettre en avant **le gain du propriétaire** à passer par nous. Tout coût affiché est suivi de son gain : loyers encaissés sur 1, 2 ou 10 ans, délai pour couvrir la mise en location, protection, temps gagné. Calculs exacts avec leurs hypothèses écrites (loyer inchangé, sans vacance, avant impôts et charges), aucun gain inventé
- Répondre clairement aux **trois soucis du propriétaire** : impayés, dégradations, gestion du temps. La couverture de la garantie loyers impayés est mise en évidence dans un encart fort, quand la GLI est OK ou indécise
- Visuel, aéré, arrondi, animé, lisible sur téléphone. Pas de grands tableaux ni de listes de champs
- Aucun tiret long, aucune tournure "pas X, mais Y", aucun fait, chiffre ou promesse inventé

## Étape 4 : vérifier avant de livrer

1. Aucun `{{` restant dans le fichier
2. **Relire tout le texte visible et les textes du script**, phrase par phrase : destinataire, tutoiement cohérent, noms, adresse
3. Aucune donnée d'un autre dossier
4. Honoraires recalculés sur la surface, conformes au barème et à la zone du bien. Frais de dossier, durée du mandat et préavis affichés : jamais de formule du type "sans engagement" ou "essai" pour la gestion
5. Ouvrir la page en largeur téléphone : aucun débordement horizontal, simulateur et boutons fonctionnels, lien de l'avis correct
6. Livrer avec la liste des points à valider, sans prétendre avoir vérifié ce qui ne l'a pas été

## Collaborateurs sous Google Workspace

Le dossier `gemini/` contient l'équivalent pour un Gem Google Gemini. Après toute évolution des modèles, du barème ou de ces règles, mettre à jour `gemini/instructions-gem.md`, recopier `modele.html` vers `gemini/modele-presentation.txt` et `modele-niveau-1.html` vers `gemini/modele-presentation-niveau1.txt`.
