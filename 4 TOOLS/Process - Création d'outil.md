---
type: process
status: active
---

# Process - Création d'outil

Cadre à appliquer à chaque nouvel outil (application, portail, cockpit). À relire avant de commencer et à suivre dans l'ordre. Ne pas passer au design avant que les points 1 à 7 soient tranchés.

1. **Objectif** : à quoi sert l'outil, pour qui, avec quelle valeur ? Un outil, une fonction principale.
2. **Fonctionnalités** : lesquelles choisir, lesquelles éviter. Chaque fonction ajoutée est à maintenir. Écrire aussi la liste des exclusions.
3. **Contenu** : chapitres, menus, sous-menus. Où il est stocké (séparé du code), comment il se supprime, s'archive (statuts : brouillon, publié, archivé), comment il est versionné.
4. **Architecture** : organisation de la navigation la plus agréable à utiliser. Trois niveaux maximum.
5. **Sécurité** : l'espace est-il sûr pour Quentin et pour les utilisateurs ? Qui peut voir et modifier quoi. Ce qui a une valeur de preuve se valide côté serveur. RGPD pour les données personnelles.
6. **Mises à jour** : modifier l'outil sans perdre données ni progression. Données séparées de l'interface, sauvegardes.
7. **Accessibilité** : mobile d'abord, connexion simple, reprise de session sans discontinuité.
8. **Design et esthétique** : en dernier. Motion design inclus.
9. **Partage** : qui accède à quoi, comment on invite, comment on retire un accès.
10. **Pilotage** : comment Quentin voit l'usage (qui a fait quoi, quand), preuves exportables.

## Règles transverses

- Challenger chaque besoin : le plus simple qui fonctionne l'emporte.
- Dépendances : ne pas lier l'outil à un prestataire que Quentin va quitter (ex. APIMO, mai 2027). Le domaine et les comptes appartiennent à Quentin.
- Prototype HTML autonome acceptable pour valider une idée. Il n'est pas une version de production dès qu'il y a des comptes ou des preuves.
- Valider les noms propres, domaines et chiffres avec Quentin avant de les écrire dans un document contractuel.

## Projets concernés

- [[Plateforme Formation QGI]]
- [[Cockpit Financier Agence]]
