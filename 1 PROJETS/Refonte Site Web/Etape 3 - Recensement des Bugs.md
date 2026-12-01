# Étape 3 : Recensement des Bugs du Site – Quentin Gallot Immobilier

Pour qu'APIMO traite et corrige rapidement les dysfonctionnements du site, nous leur fournissons une liste étayée avec des instructions techniques précises de résolution.

## Tableau des Bugs Constatés

| Réf Bug | Page / URL concernée | Description du bug | Support (Mobile / PC) | Comportement attendu (Correction) | Fichier de preuve | Statut |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-01** | Section Conseillers / Équipe | L'adresse email longue des conseillers (ex: Louis-Dominique) dépasse de la carte blanche vers la droite et se coupe de manière inesthétique. | PC & Mobile | Appliquer la propriété CSS `word-wrap: break-word;` ou `overflow-wrap: break-word;` pour forcer le retour à la ligne de l'adresse e-mail, ou adapter dynamiquement la taille de la police (`font-size`). | `bug_depassement_email.png` | Corrigé par APIMO (18/11/2026, à revérifier sur mobile) |
| **BUG-02** | Menu de Navigation Principal | Au survol de l'onglet "Notre équipe", seul le lien "Recrutement" apparaît en sous-menu déroulant. Cela induit l'utilisateur en erreur qui pense qu'il n'y a pas de page de présentation de la team et n'ose pas cliquer sur le bouton parent. | PC & Mobile | Créer un menu déroulant structuré à double entrée sous l'onglet "Notre équipe" :<br>1. **"Découvrir l'équipe"** (qui pointe vers la liste des conseillers)<br>2. **"Nous rejoindre / Recrutement"** (qui pointe vers la future page recrutement). | `bug_menu_notre_equipe.png` | Corrigé par APIMO (18/11/2026, à revérifier sur mobile) |

---

## 📂 Organisation du dossier :
- Les captures d'écran de preuve correspondantes ont été classées dans le dossier : `Second Cerveau/1 PROJETS/Refonte Site Web/Captures Bugs/`.
