---
name: video-voyage
description: Monter un film souvenir de voyage ou de vacances à partir d'un dossier de cuts vidéo : chapitres par jour, lieux écrits à l'écran, musique du pays, durée libre, format vertical. À utiliser pour "vidéo voyage", "film de vacances", "souvenir de voyage", "monte les vidéos de notre voyage". Validé le 29/11/2026 (film de 13 min, 141 cuts). Pour un bien immobilier, voir video-bien ; pour un conseil face cam, voir video-conseil.
---

# Skill : Vidéo voyage

Moteur : dossier `voyage/` à la racine du workspace (Python du `venv`, ffmpeg de `bin/`). Uniquement sur le Mac.

Un film de famille est confidentiel : rien n'en sort dans un contenu ou un message destiné à quelqu'un d'autre. Ce skill reste générique : aucun prénom ni détail de voyage dans ce fichier.

## Entrées à réunir (demander ce qui manque, ne rien inventer)

1. Le dossier des cuts vidéo. Originaux seulement lus.
2. L'itinéraire ou la préparation du voyage (conversation, planning, PDF).
3. Format : regarder les rushs puis recommander (vertical si filmés au téléphone en vertical).
4. Musique : le style (par défaut, la musique traditionnelle du pays).
5. Personnes présentes, pour les cartons de début et de fin. Ne jamais associer un prénom à un visage.
6. Les moments sensibles (santé, imprévus) : les inclure ou non.
7. Récit : texte à l'écran par défaut. Une voix off sur 15 à 25 min fatigue ; au plus 2 ou 3 phrases dites.

Défauts validés : **vidéos seules** (aucune photo sauf demande), durée non limitée, son réel conservé.

## Étapes

### 1. Annoncer ce qui est faisable
Dire en quelques lignes ce qu'on peut faire à partir de ce qui est fourni, puis faire valider les choix ci-dessus.

### 2. Inventaire
```bash
venv/bin/python3 voyage/inventaire.py "<dossier des cuts>" "videos/AAAA-MM-JJ-sujet-court"
```
Produit `videos.json` (tri par date de prise, durée, GPS, volume) et `planches/`. Si des cuts HDR sont signalés, régler les couleurs avant de monter (le moteur ne les convertit pas).

### 3. Identifier ce qu'on voit
- Regarder **toutes** les planches.
- Lieux : GPS des fichiers, panneaux à l'image, itinéraire. Ne pas envoyer les positions GPS à un service extérieur.
- Paroles : transcription locale (Whisper) pour repérer qui parle.
- Un lieu ou un fait incertain : le dire, ne pas le deviner.

### 4. Essai court
Environ 1 minute sur une journée, avec les titres et une musique. Faire valider le style avant le film complet.

### 5. Découpage
Copier `voyage/decoupage_exemple.py` en `videos/…/decoupage.py`.
- Un chapitre par jour, ordre chronologique, ouverture et fin.
- Écarter les cuts ratés et en donner la liste.
- `parle(i)` quand quelqu'un parle, `pub(i)` pour un concert (son réel seul).
- Titres : surtitre doré, ligne en italique, grand titre. Noms de lieux et de villes en MAJUSCULES.
- Un titre ne couvre jamais un visage (régler `hauteur`). Plan titré d'au moins 3,5 s (sinon `ralenti=1.5`).
- Une heure ou une date écrite à l'écran doit correspondre à celle du fichier.
- Petit clip avec bandes noires ou filigrane : `rogne="l:h:x:y"` et `hauteur=1620`.

### 6. Rendu
```bash
venv/bin/python3 videos/AAAA-MM-JJ-sujet-court/decoupage.py
venv/bin/python3 voyage/monter_film.py videos/AAAA-MM-JJ-sujet-court
```
Long métrage : lancer en arrière-plan. Fondus enchaînés dans une journée, passage au noir entre deux journées.

### 7. Musique
- Source utilisée : Pixabay (rubrique musique), vérifier la licence affichée sur la page.
- Un morceau par chapitre. Présenter la liste (titre, durée, lien, poids estimé) et **attendre l'accord avant de télécharger**. Dire que les morceaux sont choisis sans les avoir écoutés.
- Le lien du fichier figure dans la page (`contentUrl`). Si le site bloque, demander à Quentin de télécharger lui-même.
- Ranger les MP3 dans un dossier `Musique/` à côté des rushs.
- Changer de musique ne recalcule pas l'image : relancer `decoupage.py` puis `monter_film.py <dossier> son`.
- Un même morceau sur deux chapitres voisins continue sans repartir. Un morceau trop court est bouclé : le signaler.

### 8. Contrôle
```bash
venv/bin/python3 voyage/controle.py videos/AAAA-MM-JJ-sujet-court
```
Attendu : aucune erreur de décodage, volume proche de -15 LUFS, pas de silence anormal. Regarder la planche des titres. Dire honnêtement ce qui n'a été ni visionné en continu ni écouté.

### 9. Livraison
- Copier l'export dans `Vidéos finies/AAAA-MM-JJ Sujet court/`. Film privé : pas de `descriptions.md`.
- Donner les minutages des chapitres et la liste des textes à vérifier (surtout ceux qu'on a formulés soi-même).
- Le film complet est trop lourd (plus de 30 Mo) pour être envoyé à distance : visionnage sur le Mac, AirDrop, ou version téléphone découpée si demandée.
- Dossier `build/` (plusieurs Go) : supprimer seulement après validation et avec l'accord de Quentin.

## Pièges connus

- Certains fichiers iPhone ont une seconde piste audio spatiale : toujours prendre la première (le moteur le fait).
- Le dossier des rushs peut être déplacé après coup : son chemin est écrit dans `decoupage.py`, à corriger avant toute retouche.
- Mélanger des photos à un dossier de vidéos partagé a surpris Quentin : demander avant.
