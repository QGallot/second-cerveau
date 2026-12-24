---
type: projet-note
status: brouillon
created: 2026-12-21
---

[[Plateforme Formation QGI]]

> [!warning] Brouillon à faire relire par un juriste ou avocat avant usage

# Politique de données personnelles (information des stagiaires)

Information des agents au titre de l'article 13 du RGPD, à présenter avant la première connexion. Documents liés : [[Livret d'accueil]], [[Règlement intérieur]], [[Procédure de réclamation]], [[Procédure de signalement]], [[Modèle de convention de formation]], [[00 Sommaire des documents socles]], [[01 Grille de conformité ALUR et NDA]] (A1, A2, A10).

> [!info] Rappel de cadrage
> Le suivi du temps et de l'adresse IP est une donnée personnelle. La plateforme n'est utilisée que par un petit nombre d'agents. Un contrôle de proportionnalité est à documenter : la collecte de l'IP et du temps actif est justifiée par la preuve d'une formation à distance (D. 6313-3-1 pour le suivi, et critères de preuve de l'AGEFICE pour une éventuelle prise en charge) mais il convient de ne collecter rien d'autre.

---

## 1. Responsable du traitement

`[À FOURNIR PAR QUENTIN : raison sociale, adresse, représentant, contact données personnelles]`. Délégué à la protection des données : non désigné `[À VÉRIFIER : absence d'obligation de désigner un DPO]`.

## 2. Finalités et bases légales (proposition)

| Finalité | Données | Base légale proposée |
|---|---|---|
| Gérer ton inscription et ton accès à la plateforme | Identité, adresse e-mail, entreprise, numéro de carte ou d'habilitation `[À VÉRIFIER : utilité de cette donnée]` | Exécution du contrat ou de la convention de formation (art. 6.1.b) |
| Dérouler la formation et suivre ta progression | Progression, leçons consultées, temps actif, réponses aux quiz, scores, versions du module | Exécution de la convention (6.1.b) et obligations de suivi d'une formation à distance (6.1.c) `[À VÉRIFIER : D. 6313-3-1 comme obligation légale de suivi]` |
| Prouver la réalité de la formation (journal de connexion, adresse IP, date et heure de connexion et de déconnexion) | Journal horodaté, adresse IP | Intérêt légitime de l'organisme (6.1.f) de prouver la réalité de la formation et de se prémunir contre la fraude, et obligation de preuve vis-à-vis des autorités de contrôle `[À VALIDER PAR QUENTIN : base retenue, test de mise en balance à documenter]` |
| Délivrer l'attestation et le compteur d'heures ALUR | Résultats, durées, thèmes, signature | Exécution de la convention (6.1.b), obligation légale du décret 2016-173 art. 5 (6.1.c) |
| Assistance technique et pédagogique | Messages, historique des demandes | Exécution de la convention (6.1.b) |
| Qualité : test de positionnement, satisfaction, réclamations | Réponses | Intérêt légitime (6.1.f), amélioration de la formation |
| Signalement de violences, harcèlement, discrimination | Contenu du signalement | Intérêt légitime et obligation de prévention `[À VÉRIFIER]` |
| Sécurité de la plateforme | Journaux techniques | Intérêt légitime (6.1.f) |

Aucune décision automatisée n'est prise à ton sujet : une validation d'étape peut dépendre de ton score, mais une personne contrôle l'étape 5 (validation manuelle). `[À VÉRIFIER : article 22 RGPD, caractère de décision individuelle automatisée du seuil de 80 %]`.

## 3. Données que nous ne collectons pas

Pas de données de santé (sauf si tu en précises toi-même dans une demande d'adaptation : voir [[Politique d'accessibilité et adaptations]]), pas de géolocalisation précise, pas de photographie ni de contrôle par webcam, pas de numéro de sécurité sociale.

## 4. Destinataires

- Les personnes habilitées de l'organisme (Quentin et Lydie, mêmes droits d'administration).
- Le titulaire de la carte professionnelle qui t'a habilité (tu transmets toi-même tes attestations, art. 6 du décret 2016-173).
- L'entreprise partie à la convention (résultats et durée, jamais le détail de tes réponses sauf nécessité) `[À VALIDER PAR QUENTIN : données communiquées à l'entreprise]`.
- Les autorités de contrôle (DREETS, CCI) sur demande dans leur cadre.
- Sous-traitants : hébergeur de base de données Supabase, service d'envoi d'e-mails (Resend), hébergeur du site `[À FOURNIR PAR QUENTIN : liste confirmée des sous-traitants et contrats]`.

## 5. Hébergement et transferts

Hébergeur : Supabase. Région d'hébergement : `[À FOURNIR PAR QUENTIN : région d'hébergement et DPA signé]`. Choisir une région de l'Union européenne `[À VALIDER PAR QUENTIN : région UE retenue]`. Supabase est une société établie hors de l'UE `[À VÉRIFIER]` : prévoir un accord de traitement (DPA) avec clauses contractuelles types et vérifier l'absence de transfert hors UE du contenu. Même exigence pour Resend et l'hébergeur du site.

## 6. Durée de conservation

| Donnée | Durée proposée | Justification |
|---|---|---|
| Journal de suivi, résultats, attestations, versions de module | **6 ans** à compter de la fin de la formation `[À VÉRIFIER : durée exigée pour les preuves ALUR, le décret 2016-173 n'en fixe pas ; la note interne retient 6 ans par prudence]` | Preuve en cas de contrôle ou de litige ; la carte professionnelle se renouvelle tous les 3 ans |
| Compte inactif | Suppression ou anonymisation après la fin de la relation de formation + conservation de preuve ci-dessus | |
| Messages d'assistance | 2 ans après la dernière réponse `[À VALIDER PAR QUENTIN]` | Qualité |
| Réclamations et signalements | 6 ans, accès restreint `[À VÉRIFIER]` | Litige |
| Journaux techniques de sécurité | 12 mois `[À VÉRIFIER : durée appropriée]` | Sécurité |

Conformément à l'approche de la CNIL : les données restent en base active pendant l'utilité du traitement, puis sont archivées séparément avec accès restreint pour la durée nécessaire à la preuve, puis supprimées.

## 7. Tes droits

Accès, rectification, effacement (dans les limites de l'obligation de conserver les preuves), limitation, opposition (pour les traitements fondés sur l'intérêt légitime), portabilité (pour les données fournies, traitées par contrat). Retrait du consentement quand celui-ci est la base. Réponse sous 1 mois, prolongeable de 2 mois dans certains cas (service-public). Contact : `[À FOURNIR PAR QUENTIN : adresse données personnelles]`. Réclamation possible auprès de la CNIL (www.cnil.fr). Une demande d'effacement d'une donnée de preuve pendant la durée de conservation peut être refusée, avec motivation.

## 8. Cookies et stockage local

La plateforme n'utilise que des **traceurs strictement nécessaires** : session de connexion, sécurité, mémorisation de ta progression et de ton thème (clair ou sombre) dans le stockage local de ton navigateur. Aucun traceur publicitaire ni mesure d'audience tierce `[À VÉRIFIER : exemption de consentement pour ces traceurs selon les lignes directrices de la CNIL, et confirmation qu'aucun outil d'analyse ou police externe n'est chargé]`. Si un outil de mesure d'audience est ajouté, la politique et le bandeau sont mis à jour avant.

## 9. Sécurité

Authentification individuelle, comptes créés par l'organisme (pas d'inscription publique), journal non modifiable par le stagiaire, droits d'accès limités par ligne (politiques RLS), chiffrement en transit, sauvegardes `[À FOURNIR PAR QUENTIN : mesures de sauvegarde et de restauration retenues]`. Notification des violations de données dans les conditions du RGPD (72 heures à la CNIL si risque) `[À VÉRIFIER]`.

## 10. Registre et analyse

Un registre des activités de traitement est tenu `[À VÉRIFIER : obligation pour une petite structure dont le traitement n'est pas occasionnel]`. Une analyse d'impact n'est pas attendue pour ce traitement de petite échelle `[À VÉRIFIER : liste CNIL des traitements soumis à AIPD]`.

## 11. Information et acceptation

La plateforme affiche cette politique avant la première connexion et enregistre la date de prise de connaissance. Elle est rappelée dans le [[Livret d'accueil]].

---

## Sources vérifiées

| Texte | Référence précise | URL | Consulté le | Fiabilité |
|---|---|---|---|---|
| RGPD (règlement UE 2016/679) | Art. 6, 13, 15 à 22, 30, 32, 33 | https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679 | non consulté | D (références de mémoire, à contrôler) |
| Service-public F2024 | Droits des personnes, délai de réponse d'un mois, réclamation CNIL | https://www.service-public.gouv.fr/particuliers/vosdroits/F2024 | 21/12/2026 | A |
| CNIL, durées de conservation | Base active, archivage intermédiaire, archivage définitif | https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees | 21/12/2026 | A |
| Code du travail | D. 6313-3-1 (suivi d'une formation à distance) | https://code.travail.gouv.fr/code-du-travail/d6313-3-1 | 21/12/2026 | A |
| AGEFICE, critères 2026 | Suivi des temps de connexion avec adresse IP pour le e-learning asynchrone | https://communication-agefice.fr/les-criteres-de-financement-2026/ | 08/12/2026 | C |

## Points à vérifier

1. Durée de conservation pour les preuves ALUR (aucune source officielle trouvée).
2. Bases légales retenues (test de mise en balance pour l'adresse IP).
3. Région d'hébergement, DPA et transferts hors UE.
4. Traceurs et exemption de consentement.
5. Registre des traitements, AIPD, DPO.
