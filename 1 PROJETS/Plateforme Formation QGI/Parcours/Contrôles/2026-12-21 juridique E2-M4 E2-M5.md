---
type: projet-note
status: rapport
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Contrôle juridique E2-M4 et E2-M5 (droit au 21/12/2026)

Aucune correction appliquée aux modules. Rapport du contrôleur juridique indépendant.

## Limites d'accès

- Légifrance non consultable : le navigateur intégré reste bloqué par le contrôle Cloudflare (403) et WebFetch reçoit aussi un 403. Pas de contournement. Aucune source de niveau A.
- Articles du CMF lus sur french-business-law.com (miroir en traduction anglaise de Légifrance, niveau C+). codes.droit.org : 404.
- Guide Tracfin/DGCCRF 2026 et PDF illisibles (binaires). Chiffres CNS 2023 et jurisprudence CNS : sources secondaires ou non retrouvés.
- Quiz : inventaire et revérification web faits avant d'ouvrir les Quiz. Les réponses annoncées sont dans le même fichier que les questions, donc vues à l'ouverture ; chaque question a été résolue sur les constats et le droit.
- « Non retrouvées » inclut les règles stables non reconsultées (RGPD art. 5, 6, 9, 28, 30, 33, 34 ; Code pénal 324-1, etc.), non jugées fausses.

## 1. Comptes d'affirmations

| Module | Inventoriées | Confirmées | Corrigées (ou précision nécessaire) | Non retrouvées |
|---|---|---|---|---|
| M4 | 65 | 33 | 9 | 23 (dont une règle interne QGI hors périmètre juridique) |
| M5 | 56 | 31 | 3 | 22 |

## 2. Constats

Statuts : à corriger / marqueur à lever / à confirmer / avocat.

### M4 : LCB-FT

| Id | Gravité | Fichier:ligne | Constat | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|
| M4-01 | Majeur | M4/Cours.md:186 et 214 ; Fiche de rappel.md:28 ; Checklist:24 | Le client « non présent physiquement » est rattaché à L. 561-10 et classé « complémentaire ». L. 561-10 (version du 24/12/2025) ne vise que 3 cas : PPE, produit ou opération à risque, État des listes GAFI ou Commission européenne. La non-présence relève de L. 561-5, R. 561-5-1 (présence physique de principe) et R. 561-5-2. Le renvoi à R. 561-20 est faux ou périmé. | Remplacer par « si le client n'est pas présent, au moins deux mesures parmi six (R. 561-5-2) » : copie d'un document ou extrait ; copie certifiée par un tiers indépendant ; premier paiement depuis un compte au nom du client chez un établissement assujetti UE/EEE ; confirmation par un tiers (L. 561-7) ; service certifié ANSSI niveau substantiel ; signature ou cachet électronique qualifié ou envoi recommandé électronique qualifié. « Une pièce supplémentaire » n'est pas dans la liste. « Complémentaire » reste pour la PPE. | R. 561-5-2 : « au moins deux des mesures suivantes ». L. 561-10 : PPE, produits à risque, listes GAFI/CE. french-business-law.com/rench-legislation-art/article-r561-5-2-of-the-french-monetary-and-financial-code ; /french-legislation-art/article-l561-10-of-the-french-monetary-and-financial-code | Corrigé |
| M4-02 | Majeur | M4/Cours.md:341 ; Quiz Q12 (l.143) ; Fiche de rappel.md:42 | « Obligatoirement sur ERMES » et « jamais par téléphone ou courriel » trop absolus. R. 561-31 : déclaration écrite sur formulaire, électronique seulement si un arrêté l'impose (ERMES non nommé), verbale en présence du déclarant. R. 561-23 III : déclaration exceptionnelle en urgence par un non-habilité, confirmée ensuite. Page Tracfin « obligations déclaratives » : Internet ou courrier. Guide 2026 : « prioritairement » ERMES. | Écrire « par le déclarant désigné, via ERMES (voie attendue) ». Retirer « obligatoirement » tant que l'arrêté n'est pas retrouvé. Garder « jamais seul de ton côté » comme règle interne. | R. 561-31 I-II et R. 561-23 III (french-business-law.com) ; economie.gouv.fr/tracfin/les-obligations-declaratives ; résumé de la page Tracfin du guide 2026 | Corrigé (ERMES « voie attendue ») |
| M4-03 | Majeur | M4/Cours.md:345 et 384 | La déclaration après coup est présentée comme valable si « l'opération a déjà eu lieu ». Tracfin la limite à 3 cas : impossibilité de surseoir, report faisant obstacle aux investigations, soupçon apparu après. Hors de ces cas, exécuter avant de déclarer est un manquement. | Écrire « avant l'exécution ; après seulement dans 3 cas, avec information de Tracfin sans délai ». | economie.gouv.fr/tracfin/les-obligations-declaratives : « la déclaration peut intervenir après réalisation de l'opération dans les trois cas suivants » | Corrigé |
| M4-04 | Majeur | M4/Cours.md:49 | Marqueur sur la responsabilité personnelle de l'agent commercial partiellement levable. CNS, décision du 22/04/2026 n° 2023-63 : le contrat de mandat soumettait « personnellement » le mandataire au dispositif LCB-FT, l'agent ne pouvait invoquer son réseau et a été sanctionné (délégation restreinte, faute de dispositif propre). Le cours dit seulement « ta pratique engage l'agence ». | Ajouter que l'agent commercial peut être sanctionné personnellement par la CNS. Citer la décision après lecture sur le site de la CNS. Garder le marqueur pour l'étendue exacte. | Résumé de cabinet : simonnetavocat.fr/tracfin-dans-limmobilier-vos-obligations-les-controles-de-la-dgccrf-et-les-sanctions/ (niveau C). Décision non lue. | Dépend de Quentin (loi L. 561-40 ajoutée ; décision CNS non lue, marqueur conservé) |
| M4-05 | Majeur | M4/Cours.md:174 | « Le décret 2026-310 maintient l'accès des professionnels assujettis » est inexact. Le décret refond l'accès au registre des bénéficiaires effectifs : intérêt légitime à démontrer, certificat d'accès valable 3 ans, réponse sous 12 jours ouvrables, révocation possible, liste d'autorités élargie. Impact sur la case « registre consulté si nécessaire » de la checklist. | Réécrire « l'accès passe par un certificat d'accès fondé sur l'intérêt légitime (R. 561-58-1 s.) ». Prévoir une procédure agence. Garder le marqueur jusqu'à lecture du JO. | monimmeuble.com/actualite/lutte-contre-le-blanchiment-formation-et-registre-imposes-aux-agents-immobiliers (niveau C) | Corrigé (marqueur conservé ; procédure de l'agence : Dépend de Quentin) |
| M4-06 | Mineur | M4/Cours.md:24 | « Art. 324-1 du Code pénal, 5 ans et 375 000 €, selon les lignes directrices de la DGCCRF et de Tracfin » : la peine est celle du Code pénal, l'attribution aux lignes directrices est erronée. Chiffres non reconsultés. | Citer l'art. 324-1 seul. | Non retrouvé en session | Corrigé |
| M4-07 | Mineur | M4/Cours.md:11, 80, 208 | « Guide Tracfin de janvier 2026 » : date officielle de la publication Tracfin/DGCCRF : 2 février 2026 (communiqués des 9 et 11 février). | Harmoniser en « février 2026 ». | Résultats de recherche economie.gouv.fr (niveau B, non lus en détail) | Corrigé (« 2026 », date exacte non tranchée) |
| M4-08 | Mineur | M4/Cours.md:55 | Chiffres CNS 2023 (28 décisions ; 500 à 50 000 € personnes morales ; 500 à 8 000 € personnes physiques) non retrouvés. Une décision CNS du 27/05/2026 cite 210 000 € cumulés pour un réseau : fourchette trompeuse. | Supprimer ou sourcer au rapport exact. Renvoyer aux décisions publiées. | Non retrouvé ; simonnetavocat.fr (C) | Corrigé (chiffres supprimés) |
| M4-09 | Mineur | M4/Cours.md:345 | L. 561-24 : le report de 10 jours ouvrables court à compter de la notification de l'opposition par Tracfin, prorogeable par le président du tribunal judiciaire de Paris. Le cours laisse entendre un report automatique. L'opposition ne doit pas être révélée (L. 574-1). | Préciser. | french-business-law.com/french-legislation-art/article-l561-24-of-the-french-monetary-and-financial-code | Corrigé |
| M4-10 | Mineur | M4/Cours.md:226 ; Quiz Q8 ; Fiche:34 | PPE : proches sans concubin ni partenaire de PACS ; « personnes étroitement associées » omises. La fiche écrit « exercée ou exercée depuis moins d'un an » (formule fautive). | Compléter ; corriger en « ou ayant cessé de l'exercer depuis moins d'un an ». | R. 561-18. french-business-law.com/rench-legislation-art/article-r561-18-of-the-french-monetary-and-financial-code | Corrigé |
| M4-11 | Mineur | M4/Cours.md:166-170 | Bénéficiaire effectif : omission du repli sur les représentants légaux si aucune personne physique n'est identifiée et sans soupçon. Contrôle par référence à L. 233-3 I 3° et 4° du Code de commerce. | Ajouter une phrase. | R. 561-1. french-business-law.com/rench-legislation-art/article-r561-1-of-the-french-monetary-and-financial-code | Corrigé |
| M4-12 | Mineur | M4/Cours.md:427 | Marqueur sanctions : plafond 5 M€ ou jusqu'au double de l'avantage retiré si déterminé ; interdiction temporaire jusqu'à 5 ans ; dirigeants et personnes physiques agissant pour l'assujetti sanctionnables. | Lever le marqueur et compléter. | L. 561-40. french-business-law.com/rench-legislation-art/article-l561-40-of-the-french-monetary-and-financial-code | Corrigé (marqueur levé) |
| M4-13 | Mineur | M4/Cours.md:353 | Marqueur L. 574-1 : l'amende de 22 500 € est confirmée (vise L. 561-18, L. 561-24, L. 561-26). | Lever le marqueur. | french-business-law.com/french-legislation-art/article-l574-1-of-the-french-monetary-and-financial-code | Corrigé (marqueur levé) |
| M4-14 | Suggestion | M4/Cours.md:446 | AMLR : règlement (UE) 2024/1624 applicable à partir du 10/07/2027 ; AMLA : règlement (UE) 2024/1620 ; couvre les agents immobiliers, location comprise à partir de 10 000 € de loyer mensuel ; vérification des deux parties selon un cabinet. | Lever le marqueur de date. Garder « contenu pour QGI à reverifier ». | dudkowiak.com/blog/real-estate-agents-under-the-amlr-from-10-july-2027-verification-of-both-buyer-and-seller/ (C) ; KPMG (C) | Corrigé (date levée ; contenu pour l'immobilier reste à vérifier) |
| M4-15 | Mineur | M4/Cours.md:159 | « La version des textes que nous avons consultés... » : formule de rédacteur, pas une référence. | Remplacer par « R. 561-5-1, version en vigueur ». | R. 561-5-1 : original, photographie, copie ; extrait de registre de moins de 3 mois. french-business-law.com/rench-legislation-art/article-r561-5-1-of-the-french-monetary-and-financial-code | Corrigé |
| M4-16 | Mineur | M4/Quiz.md:11 ; Fiche de rappel.md:53 ; Cours.md:442 | L'en-tête du quiz dit « aucune question ne porte sur un point marqué à vérifier », or Q17 repose sur le décret 2026-310 marqué [À VÉRIFIER]. La fiche cite ce décret sans réserve. Contenu cohérent avec 3 sources secondaires : décret n° 2026-310 du 24/04/2026, art. D. 561-38-1-1, formation à l'embauche puis régulière, volet sanctions, justificatifs pendant les fonctions puis 5 ans ; loi n° 2025-532 du 13/06/2025 (narcotrafic). | Corriger l'en-tête ou lever le marqueur après lecture du JO. | centre-inffo.fr, monimmeuble.com, mysweetimmo.com (C) | Corrigé (Q17 retirée, marqueur du décret conservé) |
| M4-17 | Mineur | M4/Cours.md:180, 54, 224, 409 | Renvois non retrouvés : arrêté du 2 septembre 2009 ; R. 561-40 (DGCCRF) ; R. 561-24 (correspondant) ; arrêté du 17 mars 2023 (liste PPE nationale) ; « déclarer immédiatement » à la DG Trésor (R. 562-3 II dit seulement que les opérations de contournement sont signalées au ministre) ; décision du responsable pour PPE (R. 561-20-2 ?). | Vérifier sur Légifrance. | Non retrouvés | Corrigé (renvois non retrouvés supprimés) |
| M4-18 | Suggestion | M4/Cours.md:300 | « Refus des espèces (règle générale de la loi Hoguet) » imprécis : Hoguet vise le maniement de fonds et la garantie financière ; le plafond d'espèces relève du CMF (L. 112-6, non vérifié ici). | Citer le texte exact après vérification. | Non vérifié | Corrigé |
| M4-19 | Suggestion | M4/Cours.md:40, 302 | QGI fait de la gestion locative. Le champ L. 561-2 8° pour la location est limité au mandat de transaction (plaquette du 4/9/26 et article juridique). Dire que le mandat de gestion ne déclenche pas à lui seul le dispositif, et soumettre le point. | Ajouter une ligne. | adrianleeds.com/wp-content/uploads/4-9-26_plaquette-immo_012026_def.pdf (via résumé de recherche, C) | Dépend de Quentin (marqueur À VÉRIFIER, avocat) |
| M4-20 | Mineur | M4/Cours.md:341, 349 ; 143 | R. 561-31 V : déclaration non conforme régularisable sous un mois avant décision d'irrecevabilité. Le cours dit « sous peine d'irrecevabilité » sans cette nuance. | Compléter. | R. 561-31 V | Corrigé |

### M5 : Données personnelles, prospection, démarchage

| Id | Gravité | Fichier:ligne | Constat | Correction proposée | Source ou preuve | Statut |
|---|---|---|---|---|---|---|
| M5-01 | Majeur | M5/Cours.md:317-319 ; Fiche de rappel.md:53 ; Checklist:28-30 ; Quiz Q16 | Règles du démarchage téléphonique omises : pas plus de 4 appels au même consommateur en 30 jours ; numéro masqué interdit ; horaires du fuseau du consommateur ; jours fériés exclus (dits dans le cours, pas dans la fiche ni la checklist) ; consentement expiré après 1 an (à tracer). | Ajouter dans le cours, la fiche, la checklist, et une question de quiz. | DGCCRF : « plus de quatre fois au cours d'une période de trente jours » ; « interdit de contacter un consommateur depuis un numéro masqué ». economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises | Corrigé (numéro masqué et sanctions : à recouper) |
| M5-02 | Mineur | M5/Cours.md:345 | Marqueur sanctions : DGCCRF confirme jusqu'à 75 000 € d'amende par appel (personne physique) et 375 000 € (personne morale), publication systématique ; abus de faiblesse par démarchage : 5 ans et 500 000 € ou 10 % du CA. Le plafond de 375 000 € du Code de déontologie est exact pour l'agence. | Lever le marqueur et préciser « par appel ». | Même fiche DGCCRF | Dépend de Quentin (montants non relus, marqueur conservé) |
| M5-03 | Mineur | M5/Cours.md:313 | Marqueur sur la conservation de la preuve : DGCCRF et CNIL disent « au moins 3 ans ». Texte du décret n° 2026-662 non lu. | Lever le marqueur, citer la DGCCRF. | economie.gouv.fr/dgccrf (même fiche) ; cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles | Corrigé (marqueur levé, CNIL relue) |
| M5-04 | Mineur | M5/Cours.md:252 | Marqueur art. 14 RGPD : en collecte indirecte, information « dès que possible » et au plus tard dans un mois, notamment au premier contact. | Lever et préciser. | cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence | Corrigé (marqueur levé, CNIL relue) |
| M5-05 | Mineur | M5/Cours.md:389-391 ; Quiz Q17 (l.198) | L'accord écrit est attribué à l'art. 9 du Code civil. L'art. 9 consacre le droit à l'image ; l'exigence d'écrit vient de service-public.fr et de la prudence probatoire. Dans Q17, la réponse B (accord oral devant témoins) est juridiquement défendable. | Écrire « service-public.fr exige un accord écrit ; c'est aussi la seule preuve solide ». Reformuler B (par exemple « sans trace ») ou ajuster l'explication. | service-public.fr/particuliers/vosdroits/F32103 : « Un accord écrit est nécessaire... » | Corrigé |
| M5-06 | Mineur | M5/Cours.md:393 | Peines (1 an et 45 000 € captation en lieu privé ; 1 an et 15 000 € publication) citées sans article ; service-public cite les plages 226-1 à 226-7 et 226-8 à 226-9 sans rattacher chaque peine. | Citer service-public comme source, sans attribuer d'article. | service-public.fr/particuliers/vosdroits/F32103 | Dépend de Quentin (article de chaque peine, avocat) |
| M5-07 | Mineur | M5/Quiz.md:154 (Q13) | « le décret du 23 juillet 2026 interdit le démarchage » : le décret n° 2026-662 fixe le recueil, la conservation et le retrait du consentement ; l'interdiction vient de la loi (L. 223-1). | Corriger l'explication. | cnil.fr (page téléphone) | Corrigé |
| M5-08 | Mineur | M5/Cours.md:138 ; Quiz Q5 (l.66) | « L'ouverture d'un courriel ne compte pas, un clic oui » : la CNIL cite le clic en exemple, mais la page lue ne tranche pas l'ouverture. | Retirer ou sourcer. | cnil.fr/fr/questions-reponses-sur-les-referentiels-relatifs-la-gestion-des-activites-commerciales-et-des | Corrigé |
| M5-09 | Mineur | M5/Cours.md:141 ; 370 | « Devis sans suite : 1 an » et « 6 mois pour les salariés » non retrouvés. | Sourcer ou supprimer. | Non retrouvés | Corrigé (phrases supprimées) |
| M5-10 | Mineur | M5/Cours.md:86 | Le tableau range « rappeler un propriétaire » sous « consentement exigé par le CPCE et le Code de la consommation ». Pour le téléphone, la source est L. 223-1 du Code de la consommation ; L. 34-5 CPCE vise e-mail et SMS. | Séparer les deux lignes. | CNIL (L. 223-1 cité) | Corrigé |
| M5-11 | Mineur | M5/Cours.md:335-337 | Marqueur sur les horaires pour un appel lié à un contrat en cours : non tranché par la DGCCRF (la fiche ne traite que le démarchage). La ligne « samedi matin » est juridiquement incertaine. | Garder le marqueur. Recommander les créneaux en règle interne. | DGCCRF (même fiche) | Dépend de Quentin (avocat, marqueur conservé) |
| M5-12 | Suggestion | M5/Cours.md:184 ; 252-254 | Non retrouvés : 33700 pour signaler un SMS ; adresses génériques « contact@ » ; « Stop Pub » ; art. 226-1 du Code pénal pour l'enregistrement d'un appel et valeur probante. | Vérifier un à un. | Non retrouvés | Corrigé (partiel : 226-1 reste en marqueur) |

## 3. Quiz, question par question

### M4

- Q1 à Q5 : OK (Q5 : une seule bonne réponse, B).
- Q6 OK (D, explication exacte R. 561-5-1). Q7 OK.
- Q8 OK (l'explication omet concubin et PACS, M4-10).
- Q9 OK pour la réponse B ; explication non sourcée (M4-17).
- Q10 OK. Q11 OK.
- Q12 PROBLÈME sur l'explication : C reste la meilleure réponse (A, B, D fausses) mais « obligatoirement » n'est pas confirmé (M4-02).
- Q13 OK pour B (voir M4-03). Q14 OK (A ; L. 561-18 bon article).
- Q15 OK, « le guide Tracfin précise » non relu. Q16 OK. Q18 OK.
- Q17 réponse B probablement exacte, mais dépend d'un point marqué et de sources secondaires (M4-16).

### M5

- Q1 à Q4 OK.
- Q5 OK pour C ; retirer la phrase sur l'ouverture d'un courriel (M5-08).
- Q6 à Q12 OK.
- Q13 OK pour C ; l'explication attribue l'interdiction au décret (M5-07).
- Q14 OK. Q15 OK.
- Q16 OK pour B mais incomplet (fériés, 4 appels par 30 jours, numéro non masqué, M5-01).
- Q17 A défendable ; B (accord oral devant témoins) peut être jugée valable (M5-05).
- Q18 OK (C).

## 4. Cohérence cours, fiche, checklist

**M4.** Le niveau « complémentaire » reprend l'erreur de non-présence (M4-01) dans la fiche (l.28) et la checklist (l.24). La fiche cite le décret 2026-310 sans le marqueur du cours. Chiffres identiques cohérents : 25 %, 3 mois, 5 ans, 10 jours ouvrables, 10 000 €. La checklist écrit « 5 ans après la fin de la relation » ; le cours distingue aussi 5 ans après l'exécution de l'opération (omission mineure). « Registre des bénéficiaires effectifs consulté si nécessaire » est à relier à la nouvelle procédure (M4-05).

**M5.** Durées 3 ans, 10 ans, 5 ans, 72 heures identiques partout ; preuve 3 ans et délai d'un mois cohérents. La fiche et la checklist omettent fériés, 4 appels par 30 jours, numéro masqué et expiration du consentement à 1 an (M5-01).

## 5. Note de solidité juridique

- **M4 : 3/5.** Structure saine et chiffres clés exacts (seuil de loyer, 25 %, 10 jours, 22 500 €, 5 M€, PPE, R. 561-5-1). Corrections nécessaires : non-présence rattachée à tort à L. 561-10, ERMES « obligatoire », déclaration après coup trop large, registre des bénéficiaires effectifs mal décrit, responsabilité personnelle de l'agent à compléter.
- **M5 : 4/5.** Règles du démarchage téléphonique et du consentement confirmées par des sources officielles (DGCCRF, CNIL, service-public). Restent des omissions utiles (4 appels, numéro masqué, fériés) et des attributions imprécises (art. 9 pour l'écrit, rôle du décret).

## 6. Points à soumettre à un avocat ou à la garantie financière (non tranchés)

1. Responsabilité personnelle de l'agent commercial en LCB-FT (CNS n° 2023-63 du 22/04/2026) et partage avec le titulaire de la carte.
2. Champ de L. 561-2 8° pour la gestion locative (mandat de gestion hors mandat de transaction) et calcul du seuil de 10 000 € au prorata.
3. Répartition RGPD entre agence et agents commerciaux (responsables distincts ou conjoints) et clause de responsabilité financière du conseiller pour les amendes (article 17 du Code de déontologie).
4. Emport des contacts par un conseiller sortant (RGPD).
5. Politique d'enregistrement des appels : art. 226-1 du Code pénal et valeur probante en litige.
6. Horaires pour un appel lié à un contrat en cours et appels à un ancien client.
7. Sanctions pour atteinte à l'image (articles exacts) et exigence d'un écrit.
8. Accès de l'agence au registre des bénéficiaires effectifs (certificat d'accès, intérêt légitime).
9. Décret 2026-310 (texte exact du JO) et contenu précis de l'obligation de formation.
10. Pays à risque (GAFI/CE) : vigilance complémentaire ou renforcée.

## 7. URL consultées (21/12/2026) et fiabilité

**Niveau A :** aucune (Légifrance 403 Cloudflare, non contourné).

**Niveau B**
- https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises (navigateur, page du 27/07/2026)
- https://www.economie.gouv.fr/tracfin/les-obligations-declaratives (navigateur)
- https://www.economie.gouv.fr/tracfin/la-lutte-contre-blanchiment-et-le-financement-du-terrorisme-dans-le-secteur-de-limmobilier (navigateur : « loi du 2 juillet 1998 »)
- https://www.service-public.gouv.fr/particuliers/actualites/A19003
- https://www.service-public.gouv.fr/particuliers/vosdroits/F32103
- https://cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles
- https://cnil.fr/fr/questions-reponses-sur-les-referentiels-relatifs-la-gestion-des-activites-commerciales-et-des
- https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence

**Niveau C+ (miroir non officiel, traduction anglaise de Légifrance) :** https://french-business-law.com/ pages L. 561-18, L. 561-19, L. 561-24, L. 561-40, L. 574-1, L. 561-10, L. 561-10-1, L. 561-10-2, R. 561-1, R. 561-5, R. 561-5-1, R. 561-5-2, R. 561-18, R. 561-23, R. 561-31, R. 562-3.

**Niveau C**
- https://monimmeuble.com/actualite/lutte-contre-le-blanchiment-formation-et-registre-imposes-aux-agents-immobiliers
- https://www.simonnetavocat.fr/tracfin-dans-limmobilier-vos-obligations-les-controles-de-la-dgccrf-et-les-sanctions/
- Résultats de recherche non lus en détail : actu-juridique.fr, centre-inffo.fr, mysweetimmo.com, journaldunet.com, adrianleeds.com (plaquette PDF), dudkowiak.com, KPMG.

**Non retrouvé ou illisible :** Légifrance (tous articles) ; codes.droit.org (404) ; guide Tracfin/DGCCRF 2026 et lignes directrices 2018 (PDF binaires) ; texte intégral des décrets n° 2026-310 et n° 2026-662 ; arrêté imposant ERMES ; art. 72 du décret du 20/07/1972 (confirmé seulement par résultat de recherche de cabinet, niveau C).


## Journal du correcteur (21/12/2026)

Fichiers modifiés : les 6 fichiers de E2-M4 et les 6 de E2-M5 (version 1.1, `date_version` 2026-12-21). Sources relues par le correcteur : french-business-law.com (miroir de Légifrance, niveau C+) pour L. 561-10, L. 561-16, L. 561-24, L. 561-40, L. 574-1, R. 561-1, R. 561-5-2, R. 561-18, R. 561-31 ; CNIL (preuve de consentement 3 ans, collecte indirecte, durée du consentement, jours fériés) ; service-public.fr F32103 et A19003. Légifrance, economie.gouv.fr et la fiche DGCCRF restent en 403 : les règles « quatre appels en trente jours » et « numéro non masqué » reposent sur la lecture du contrôleur.

| Constat | Fichiers | Preuve |
|---|---|---|
| M4-01 | Cours (2.4.3, 2.4.4), Fiche de rappel, Checklist, Quiz Q8, Q10 | R. 561-5-2 (2 mesures sur 6) et L. 561-10 (3 cas) relus |
| M4-02, M4-03, M4-09, M4-20 | Cours (2.4.6), Fiche de rappel, Quiz Q14, Q15 | R. 561-31, L. 561-16, L. 561-24 relus |
| M4-04, M4-19 | Cours (2.4.1) | L. 561-40 relu ; marqueurs `[À VÉRIFIER]` conservés (décision CNS, gestion locative) |
| M4-05, M4-11 | Cours (2.4.3), Checklist | R. 561-1 relu ; accès au registre : marqueurs `[À VÉRIFIER]` et `[À FOURNIR PAR QUENTIN]` |
| M4-06, M4-07, M4-08, M4-15, M4-17, M4-18 | Cours | Renvois et chiffres non retrouvés supprimés |
| M4-10 | Cours (2.4.4), Fiche, Quiz Q9 | R. 561-18 relu |
| M4-12, M4-13, M4-14 | Cours (2.4.6, 2.4.7), Quiz Q18 | L. 561-40, L. 574-1 relus ; marqueurs levés |
| M4-16 | Quiz (en-tête, Q17 supprimée, Q20 ajoutée), Fiche programme (objectif 8), Fiche de rappel | Aucune question sur un point `[À VÉRIFIER]` |
| M5-01 | Cours (2.5.6), Fiche de rappel, Checklist, Quiz Q17 | service-public.fr A19003, CNIL |
| M5-03, M5-04 | Cours | CNIL relue ; marqueurs levés |
| M5-05, M5-06, M5-07, M5-08, M5-09, M5-10, M5-12 | Cours, Quiz Q5, Q13, Q19 | service-public.fr F32103 ; phrases non retrouvées supprimées |
| M5-02, M5-11 | Cours | Marqueurs conservés (montants et horaires hors démarchage) |

Lint : `lint-contenu.mjs E2-M4` : 20 questions, 7 354 mots, 0 erreur, 0 avertissement. `E2-M5` : 20 questions, 5 857 mots, 0 erreur, 0 avertissement. Répartition des bonnes réponses 5 / 5 / 5 / 5 dans les deux quiz.
