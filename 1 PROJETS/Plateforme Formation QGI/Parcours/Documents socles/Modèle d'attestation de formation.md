---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

> [!warning] Brouillon à faire relire par un juriste ou avocat avant usage

# Modèle d'attestation de formation

Document généré par la plateforme pour chaque module validé (et par période). Liens : [[Modèle de convention de formation]], [[Livret d'accueil]], [[Parcours d'obtention du NDA]], [[00 Sommaire des documents socles]], [[01 Grille de conformité ALUR et NDA]] (exigences A7, A8, A15).

## Ce que les textes exigent (vérification du 21/12/2026)

- **Décret 2016-173 du 18/02/2016, art. 5 :** l'organisme de formation (art. 4) délivre à la personne qui a accompli l'activité une attestation « mentionnant les objectifs, le contenu, la durée et la date de réalisation de l'activité ». Pour un colloque, le document atteste la présence. L'art. 4 impose un organisme **enregistré** ou ayant déposé une déclaration d'activité en cours d'enregistrement.
- **Code du travail :** l'attestation de fin de formation doit porter sur les objectifs, la nature, la durée de l'action et le résultat de l'évaluation des acquis ; la fiche de la DREETS Auvergne-Rhône-Alpes la rattache à l'article L. 6353-1 alinéa 2, alors que la page officielle de L. 6353-1 (version du 01/01/2019) ne comporte qu'un alinéa sur la convention : `[À VÉRIFIER : article actuel qui impose l'attestation et sa liste de mentions]`.
- **Mentions de la grille de conformité ALUR :** organisme et NDA, identité du stagiaire, intitulé, objectifs, contenu, durée en heures, dates, modalité à distance, résultat de l'évaluation, thèmes déontologie et non-discrimination s'ils sont traités, signature du responsable.
- **Conséquence pour l'ALUR :** un stagiaire transmet ses attestations au titulaire de la carte qui l'a habilité après chaque formation (art. 6). La CCI exige, au renouvellement, 42 heures dont 2 h de non-discrimination et 2 h de déontologie.

## Règle du filigrane

| Situation | Rendu de l'attestation |
|---|---|
| NDA non renseigné dans les paramètres de la plateforme | Filigrane diagonal « **NON VALABLE** tant que le NDA n'est pas renseigné » sur toutes les pages, mention « Document de travail, ne valide pas l'obligation de formation continue » |
| NDA renseigné et module effectué après la date d'enregistrement | Aucun filigrane, mention du NDA |
| NDA renseigné mais module effectué **avant** la date d'enregistrement | Filigrane maintenu : « Formation réalisée avant l'enregistrement de la déclaration d'activité » `[À VÉRIFIER : valeur des heures antérieures à l'enregistrement]` |
| Module non validé ou temps actif insuffisant | Pas d'attestation de réussite. Une « attestation de suivi » peut indiquer le temps réel `[À VALIDER PAR QUENTIN : délivrer ou non une attestation de suivi]` |

La date d'enregistrement du NDA (`[À FOURNIR PAR QUENTIN : date d'enregistrement de la déclaration]`) est un paramètre de la plateforme.

## Durée portée

Durée du programme du module si le module est validé et si le temps actif atteint 100 % de la durée annoncée, sinon temps actif réel arrondi à la minute `[À VALIDER PAR QUENTIN : seuil de 100 % appliqué par défaut par l'application]`. La durée est exprimée en heures et minutes.

---

## Texte de l'attestation (à imprimer ou à exporter en PDF)

> **[Filigrane éventuel : NON VALABLE tant que le NDA n'est pas renseigné]**
>
> ### ATTESTATION DE FORMATION
>
> **Organisme de formation :** `[Raison sociale, forme juridique, adresse, SIREN]`
> **Déclaration d'activité enregistrée sous le numéro :** `[À FOURNIR PAR QUENTIN : numéro de déclaration d'activité (NDA)]` auprès du préfet de région de `[région]` (cet enregistrement ne vaut pas agrément de l'État)
>
> Le soussigné, `[nom, qualité du responsable de l'organisme]`, atteste que :
>
> **Stagiaire :** `[Nom, prénom]` `[le cas échéant : numéro de carte professionnelle du titulaire ou référence de l'attestation d'habilitation ; entreprise de rattachement]`
>
> a suivi l'action de formation suivante :
>
> | Rubrique | Contenu |
> |---|---|
> | Intitulé du module | `[Intitulé et identifiant, par exemple E2-M3]` |
> | Version du module suivie | `[1.0, date]` |
> | Nature de l'action | Action de formation au sens de l'article L. 6313-1 du code du travail, formation continue des professionnels de l'immobilier (décret n° 2016-173 du 18 février 2016) |
> | Modalité | À distance, asynchrone (100 %) |
> | Objectifs opérationnels | `[Liste reprise de la fiche programme]` |
> | Contenu | `[Plan des leçons repris de la fiche programme]` |
> | Domaines du décret | `[themes_alur : juridique, déontologie, etc.]` |
> | Dont non-discrimination à l'accès au logement | `[X h XX min]` |
> | Dont autres règles déontologiques | `[X h XX min]` |
> | Dont lutte contre le blanchiment et le financement du terrorisme | `[X h XX min, si le module la traite]` |
> | Dates de réalisation | Du `[date de première connexion utile]` au `[date de validation]` |
> | Durée suivie | `[X h XX min]` (durée du programme : `[X h XX min]`) |
> | Évaluation des acquis | Quiz du `[date]`, `[score]` %, seuil de réussite 80 %, `[nombre d'essais]` essai(s) : **résultat : acquis / non acquis** |
> | Test de positionnement | Réalisé le `[date]` |
>
> Fait à `[ville]`, le `[date d'émission]`
> `[Nom, qualité, signature (manuscrite scannée ou signature électronique)]`
>
> Référence de l'attestation : `[identifiant unique]`. Données de suivi disponibles sur demande auprès de l'organisme, conservées `[6 ans]`.
>
> Conservation par le stagiaire : à transmettre au titulaire de la carte professionnelle (décret 2016-173, art. 6).

## Règles de génération côté application

1. Une attestation par module validé, plus une attestation de synthèse par période (année ou triennale) qui additionne les heures et distingue déontologie et non-discrimination.
2. L'attestation reprend le **gel de version** : texte du programme tel qu'au moment du suivi (exigence A15).
3. Signature : `[À FOURNIR PAR QUENTIN : image de signature ou signature électronique, et qui signe (Quentin, Lydie)]`.
4. Numérotation unique et vérification : une page publique de contrôle de l'authenticité par référence `[À VALIDER PAR QUENTIN : opportunité d'une page de vérification]`.
5. Seul le responsable de l'organisme peut paramétrer le NDA ; toute modification est tracée.
6. Aucune attestation ne porte « validé ALUR » sans NDA renseigné.
7. Accessibilité du PDF : texte sélectionnable, contrastes, balises `[À COMPLÉTER avec captures : rendu PDF final]`.

---

## Sources vérifiées

| Texte | Référence précise | URL | Consulté le | Fiabilité |
|---|---|---|---|---|
| Décret 2016-173 du 18/02/2016 | Art. 4 (organisme enregistré), art. 5 (attestation : objectifs, contenu, durée, date de réalisation, présence pour un colloque), art. 6 | https://www.dalloz-actualite.fr/document/decr-n-2016-173-18-fevr-2016-jo-21-fevr | 21/12/2026 | B (reproduction du JO, Légifrance non accessible) |
| Décret 2016-173, texte consolidé | Dernière modification : décret 2020-1259 du 14/10/2020 | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000032080616 | 08/12/2026 (consulté par la recherche du cadre), non réaccessible le 21/12/2026 | A pour le 08/12, D pour le 21/12 |
| DREETS Auvergne-Rhône-Alpes, fiche « obligations vis-à-vis des stagiaires » | Attestation : objectifs, nature, durée, résultat de l'évaluation, L. 6353-1 al. 2 | https://auvergne-rhone-alpes.dreets.gouv.fr/sites/auvergne-rhone-alpes.dreets.gouv.fr/IMG/pdf/fiche_-_les_obligations_vis-a-vis_des_stagiaires.pdf | 21/12/2026 | B (vue en résultat de recherche) |
| Réponse ministérielle (AN) | Attestation, évaluation encouragée | https://www.assemblee-nationale.fr/dyn/13/questions/QANR5L13QE91021.pdf | 21/12/2026 | B |
| Cadre interne | Mentions de la grille A7 | [[01 Grille de conformité ALUR et NDA]] | 21/12/2026 | B |

## Points à vérifier

1. Article actuel de l'attestation et liste exacte des mentions.
2. Valeur des heures réalisées avant l'enregistrement du NDA.
3. Seuil de 100 %, attestation de suivi, signataire.
4. Compatibilité des mentions avec ce que la CCI territoriale compétente accepte `[À FOURNIR PAR QUENTIN : retour de la CCI sur sa pratique de contrôle]`.
