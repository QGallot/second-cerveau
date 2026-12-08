---
type: context
status: active
deadline: 2026-10-31
---

# Scalabilité - Vidéos Immo

## Description

Ce projet vise à industrialiser et automatiser le processus de création de descriptions textuelles pour mes vidéos de présentation de biens immobiliers. En développant une méthodologie claire (fiche process) et un outil IA performant (un skill dédié), je souhaite réduire le temps de rédaction de 45 minutes à moins de 5 minutes par vidéo, tout en garantissant un niveau d'excellence rédactionnelle et une parfaite conformité légale.

## Contexte

- **Problématique actuelle :** Rédiger manuellement ou via une IA non configurée prend trop de temps (jusqu'à 45 min de retouches par vidéo) en raison de l'oubli des mentions légales, d'une mauvaise mise en page, et de l'inadaptation aux formats des différents réseaux sociaux.
- **Enjeu :** Protéger mon activité des risques de sanctions légales tout en maximisant l'impact commercial des vidéos.

## Road Map

- [x] Définir et formaliser le process de structuration et de conformité légale.
- [x] Créer la fiche de process de référence : `[[Process - Texte video immo]]`.
- [x] Concevoir et valider le skill IA de rédaction : `/texte-video-immo`.
- [x] Pipeline local `monteur-immo/` : Whisper, dérushage, rendu Remotion (split-screen animé, sous-titres, emojis, SFX, musique CC0).
- [x] Validé visuellement sur une vidéo facecam réelle (frames inspectées le 27/10).
- [x] Banque de B-rolls vidéo via l'API Pixabay (clé dans `monteur-immo/.env`, `src/fetch_stock.py`). Règle : un B-roll seulement s'il sert le propos.
- [ ] Musique : l'API Pixabay ne couvre pas la musique. Quentin télécharge 2 ou 3 morceaux sur pixabay.com/music et les dépose dans `monteur-immo/assets/music/`.
- [ ] Valider la musique de fond (CC0, choisie sans l'écouter) et l'audio des SFX.
- [ ] Tester le mode visite avec de vraies photos de bien.
- [x] 18-19/11/2026 : montage conseil via La Fabrik (`~/Documents/Mes vidéos/`, skill `montage-reel-conseil`), descriptions ([[Process - Description video conseil]]), miniatures (skill `miniature-video`), skill unique `video-avant-premiere`. Exports dans `Vidéos finies/AAAA-MM-JJ Sujet/`.
- [x] 26/11/2026 : montage conseil enrichi (panneau haut pour les cartes motion, zooms, musique gravée à départ énergique), skill `video-conseil` en point d'entrée.
- [x] Méthode de montage de la visite complète : skill `video-presentation-complete` (validé le 23/11/2026 sur THYRA, enrichi le 27/11/2026 sur ÉRABLE : maison à l'image les trois quarts du temps, sous-titres complets, titres au-dessus de la tête, mur prolongé sans effet miroir).
- Workflow actuel : l'agent lit la transcription et écrit `input/plan.json` (panneaux ancrés sur des mots) avant le rendu.

## Key Notes

- [[Process - Texte video immo]]
- [[Communication]]
- `monteur-immo/monteur_immo.py` (Script de montage vidéo automatisé)
