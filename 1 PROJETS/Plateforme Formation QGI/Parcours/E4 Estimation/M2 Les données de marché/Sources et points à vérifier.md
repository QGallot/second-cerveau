---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

# Sources et points à vérifier : E4-M2 Les données de marché

Droit et données en vigueur au 21/12/2026. Consultations faites le 21/12/2026. Fiabilité : A texte officiel consolidé ou site d'administration ; B jurisprudence ou doctrine officielle ; C source professionnelle ou commerciale à recouper ; D non vérifié.

| Texte ou source | Référence précise | URL | Consulté le | Fiabilité |
|---|---|---|---|---|
| Demandes de valeurs foncières (DVF), DGFiP | Producteur DGFiP ; mise à jour semestrielle (avril, octobre), remplacement des fichiers ; dernière mise à jour 12 octobre 2026 ; exclusion Alsace, Moselle, Mayotte ; Licence Ouverte 2.0 ; interdiction de ré-identifier les personnes et d'indexer par les moteurs ; décret n° 2018-1350 du 28 décembre 2018 cité | https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/ | 21/12/2026 | A |
| DVF géolocalisées | Version normalisée et enrichie ; cinq années glissantes ; livraisons d'avril et d'octobre ; décalage d'environ un semestre ; coordonnées au centre de la parcelle ; limites listées (lignes sans coordonnées, identifiant de mutation non stable) | https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres-geolocalisees/ | 21/12/2026 | A |
| Natures de mutation DVF (Vente, VEFA, Adjudication, Échange, Vente de terrain à bâtir, Expropriation) ; VEFA non toujours repérées ; mutations multi-lots à prix global ; expropriation avec indemnité | Documentation DV3F du Cerema (résultat de recherche, texte intégral non ouvert) | https://doc-datafoncier.cerema.fr/doc/export/2 | 21/12/2026 | B |
| Indices Notaires-Insee des prix des logements anciens | Bases BIEN (Île-de-France) et Perval (province) ; méthode hédonique ; révision 2018 ; labellisation de l'Autorité de la statistique publique en mars 2018 ; note méthodologique de mai 2025 | https://www.insee.fr/fr/metadonnees/source/fichier/Methodo_Indices-notaires-Insee-mai2025.pdf | 21/12/2026 | B |
| La Loupe Immo : champs de DVF (prix, prix au m², année de construction, classe DPE, `multipleObjects`, prix actualisé), annonces (historique de prix, particulier ou professionnel, exclusivité), DPE, copropriétés (registre national non tenu à jour en continu), localisation d'annonce par parcelle probable | Descriptions des outils de recherche (aucune donnée client lue) | Outils de La Loupe Immo | 21/12/2026 | C (documentation de l'outil) |
| Code QGI | Article 15 (rigueur des estimations), article 17 (fiabilité des annonces) | Vault : `2 CASQUETTES/Chef d'entreprise & Management/Code de Deontologie et de Bonnes Pratiques.md` | 21/12/2026 | A (règle interne) |

## Incertitudes restantes

1. Le prix DVF est-il hors honoraires d'agence et hors frais de notaire ? Point non confirmé sur un texte officiel : marqué à vérifier dans la leçon 4.2.1 et non utilisé dans le quiz.
2. Le plan cadastral comme preuve de la contenance d'un terrain : non confirmé, marqué à vérifier dans la leçon 4.2.2.
3. Durée d'exclusivité de trois mois indiquée par la documentation de La Loupe : à rapprocher de la loi (aucune durée légale imposée, voir E5-M1). Marqué à vérifier dans la leçon 4.2.3.
4. Le texte intégral des décrets et de la documentation DV3F n'a pas été relu : la source officielle utilisée est la page data.gouv.fr de la DGFiP. Le décret n° 2018-1350 est cité tel que la page le mentionne.
5. La date de diffusion de l'indice Notaires-Insee le plus récent n'est pas citée dans le cours (elle évolue chaque trimestre).

## Apports demandés à Quentin (dans ce module)

- Apport attendu : méthode d'actualisation d'un prix ancien dans La Loupe et manière de l'expliquer à un vendeur.
- Apport attendu : écart habituel entre prix demandé et prix de vente observé sur ton secteur.
- Apport attendu : indices et observatoires que tu consultes et fréquence.
- Apport attendu : zone et période par défaut d'un comparable en secteur urbain et rural.
- Captures attendues : recherche DVF dans La Loupe (zone, type de bien, période, lecture d'une ligne).

## Corrections du 21/12/2026

Correcteur (suite aux contrôles juridique et pédagogique du 21/12/2026). Sources consultées le 21/12/2026 par le correcteur : DGCCRF (fiche démarchage téléphonique, niveau B), CNIL (téléphone, e-mail et SMS, niveau B), service-public F23224 et F32061 (niveau B), ANIL et notaires (niveau B ou C), miroir LawPlayer du décret du 20/07/1972 (niveau C). Légifrance reste inaccessible (403) : aucun article n'a été relu sur son texte consolidé.

| Constat | Correction | Source |
|---|---|---|
| JE4-03 | Ajout « Ne republie pas les ventes DVF » (adresse plus prix, petites communes) ; ventes de l'agence avec accord des clients ou anonymisées | data.gouv.fr DVF |
| JE4-08 | Prix DVF et honoraires : une partie des prix peut inclure les honoraires, prudence ; non tranché | data.gouv.fr (silence) |
| JE4-09 | Exclusivité : la loi ne limite pas la durée, les trois mois sont la période initiale puis résiliation avec préavis ; article 78 du décret marqueur « à vérifier » | Non relu sur Légifrance |
| P-05 | `duree_minutes` ramenée de 90 à 75 (borne haute : 72 min) | Contrôle pédagogique |

## Corrections du 22/12/2026

| Constat | Correction |
|---|---|
| C-05 | durées recalculées avec la méthode du cahier des charges (150 mots par minute, minimum 5 min par leçon, quiz 10 min), sans gonfler : durée de module et durées de leçons ramenées à la mesure. Calcul sur le contenu du 22/12/2026, à confirmer par un test de lecture chronométré (aucune durée n'est promise en heures ALUR). |
