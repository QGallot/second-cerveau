---
name: visuel-canva
description: Créer ou adapter un visuel de Quentin Gallot Immobilier dans Canva à partir de ses modèles (flyer, carte de prospection DPE, carte postale, courrier de démarchage, story, photos d'annonce avec filigrane, première image de carrousel, couverture Facebook ou LinkedIn, carte de visite, signature mail). À utiliser pour "fais un flyer", "carte DPE", "carte postale", "visuel pour la story", "photos de l'annonce", "courrier de démarchage", "couverture", "adapte le visuel". Pour une miniature de vidéo, voir miniature-video.
---

# Skill : Visuel Canva

Tous les visuels partent des modèles Canva de Quentin, jamais d'une page blanche. Projet : [[Système Communication]].

## Étape 1 : Charger le socle

Skill `communication`, étape 1, avec [[Identité visuelle]] obligatoire (couleurs, polices, logos, liste des modèles, règles visuelles, mention de l'agence). **Aucune règle du socle n'est répétée ici.**

## Étape 2 : Choisir le modèle

Prendre le modèle qui correspond dans le tableau « Canva » de [[Identité visuelle]]. Aucun modèle ne convient : chercher dans Canva (`search-designs`) avec le mot du format, puis proposer à Quentin d'en faire un modèle. Une miniature de vidéo : skill `miniature-video`.

## Étape 3 : Réunir le texte et les éléments (ne rien inventer)

- Le texte vient de Quentin ou de `rediger-reseaux` (jamais écrit directement dans Canva sans passer par le socle).
- Projet lié : lire sa note ([[Carte Prospection DPE]], [[Cartes Postales Patrimoine]], etc.). Elle porte les choix déjà faits (verso, QR code, cible).
- Photos, QR code, chiffres, avis Google : seulement ceux que Quentin fournit ou qui sont dans la note du projet.
- Ce qui manque : le demander en une seule fois.

## Étape 4 : Produire dans Canva

1. **Copier** le modèle (`copy-design`), ne jamais modifier l'original. Nommer la copie `AAAA-MM-JJ Format Sujet`.
2. Remplacer textes et images (`edit-design`, `upload-asset-from-url` pour une photo locale via `create-upload-url`).
3. Changer de format si besoin (`resize-design`), sans toucher à la copie d'origine.
4. Exporter (`export-design`) : PNG pour les réseaux, PDF qualité impression pour un imprimé (flyer, carte, courrier).
5. Ranger l'export : `Documents créés/` dans le bon sous-dossier (voir `AGENTS.md`), ou à côté de la vidéo dans `Vidéos finies/` si c'est un visuel de publication.

## Étape 5 : Relire avant de rendre

- Règles visuelles de [[Identité visuelle]] (lisibilité téléphone, rien sur les yeux, jamais la façade ni l'adresse d'un bien).
- Imprimé : mention de l'agence en pied, statut légal exact (Quentin gérant, Lydie sans « gérant »), aucune faute, marges de coupe.
- Donner à Quentin le lien d'édition Canva et le chemin exact de l'export.

## Ce que tu ne fais PAS

- Modifier un modèle original.
- Lancer une impression ou une commande : Quentin valide et commande lui-même.
- Inventer un chiffre, un avis, une promesse ou un lieu sur un visuel.
- Recopier ici une règle du socle.
