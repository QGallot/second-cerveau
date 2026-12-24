---
type: project
status: active
tags:
  - prospection
  - dpe
  - boitage
  - marketing
---

# Carte Prospection DPE

## Contexte & Objectif
Conception d'une carte postale de prospection A5 (format boîtage non adressé) ciblant les propriétaires venant de réaliser un DPE dans la région Dunkerquoise et les Flandres.

L'objectif est d'interpeller avec bienveillance, de rassurer (sans discours coercitif ni alarmiste sur le DPE) et d'inciter à contacter l'agence pour une estimation ou une gestion locative.

---

## Identité Visuelle & Style

- **Collection :** Cartes postales affiches de voyage vintage (style 1930s, inspiré de Roger Broders).
- **Format :** A5 Paysage (boîtage).
- **Recto :**
  - Visuel généré par Google Gemini : Maison flamande traditionnelle en brique rouge avec pignon à gradins, coucher de soleil doré/rose, peupliers et canal.
  - Élément central : Étiquette de valise rétro rectangulaire intégrée sur la façade en perspective avec l'échelle DPE (A à G) lisible.
  - Bandeau bas (bleu marine) : *"VOUS VENEZ DE FAIRE VOTRE DPE ?"* (jaune) / *"ET MAINTENANT ?"* (blanc grand format).
- **Verso :**
  - Fond bleu pétrole (`#1a5873`), titres jaunes (`#fdb92e`), corps de texte blanc.
  - Insert photo arrondi : Quentin & Lydie.
  - Badge M6 : *"100% Immo - Retrouvez Quentin tous les jours sur M6 et M6+"* (bas à droite).
  - Numéro de téléphone : `07 48 80 82 35`.
  - QR Code : Redirection vers l'outil d'estimation en 2 minutes (sur `qr.quentin-gallot-immobilier.fr`).

---

## Secteur de prospection (boîtage)

Communes ciblées uniquement : Killem, Hondschoote, Rexpoëde, West-Cappel, Oost-Cappel, Les Moëres, Warhem, Hoymille. Dunkerque, Gravelines et le reste : hors cible. Ne pas parler de "Flandre maritime" sur la carte.

## Refonte du visuel (12/11/2026)

- Diagnostic : le visuel Gemini initial (maison flamande + étiquette DPE collée) est générique, sans lieu reconnaissable, tons jaune/orange/rose sans contraste. Même défaut que la carte Taxe foncière (échec). Les cartes Bergues et Dunkerque marchent grâce au lieu reconnaissable et au contraste bleu/orange.
- Piste retenue : rue ancienne en brique à l'heure bleue, fenêtres allumées, méthode West-Capel (photo ancienne + prompt style Roger Broders). Photo source : carte postale ancienne "Hondschoote, la Rue de l'Ouest" (passants, vélo, clocher).
- Recto final (V3) : photo Hondschoote rue de l'Ouest en affiche Broders golden hour, titre blanc en haut ("DPE" en jaune), bandeau marine en bas, légende "Hondschoote, début du XXe siècle" (écrire XXe, pas XXème). Image générée sans texte, tout le texte ajouté dans Canva. QR avec lien Dub.co dédié pour comparer les scans aux autres cartes.
- Plus d'échelle DPE sur le recto. Bandeau bas : *Vous venez de faire votre DPE ?* / *Votre maison vaut plus qu'une lettre.*
- Prompt Gemini de base : voir la note du skill/collection cartes postales (titre en haut "NOM et LIEU / ANNEE", suppression des textes, tampons et rayures de la photo source).

---

## Contenu Verso (Texte Définitif)

Version V2 (12/11/2026, remplace la V1 : "bonne nouvelle" risqué si DPE F/G, texte trop long, astérisque sans note). Téléphone en aussi gros que le QR (public rural).

```markdown
**Le DPE vous donne une lettre. Nous, on regarde tout le reste.**

Jardin, emplacement, travaux réalisés, ventes récentes dans votre village : c'est tout cela qui fait le vrai prix de votre maison, pas une étiquette.

👉 **Vendre :** une estimation qui tient compte de votre DPE et de vos vrais atouts.
👉 **Louer :** on vérifie la faisabilité, le loyer idéal, et on s'occupe de la gestion.
👉 **Savoir où vous en êtes :** un café, un avis franc, zéro engagement.

Agence familiale depuis 2012 · Chroniqueur sur M6 (100% Immo) · 5/5 sur Google

**Scannez pour estimer votre maison en 2 minutes**
Gratuit et sans engagement. (Résultat immédiat en ligne, pas de délai de réponse à promettre.)
*ou appelez-nous : 07 48 80 82 35*

Killem · Hondschoote · Rexpoëde · West-Cappel · Oost-Cappel · Les Moëres · Warhem · Hoymille

Lydie et Quentin GALLOT, une famille au service de la vôtre
```

Ciblage : la carte est envoyée à l'adresse de ceux qui ont réalisé un DPE récemment, repérés chaque semaine par Quentin et Lydie dans la base publique ADEME (pas de nom, pas de lettre utilisée dans le texte).

Règles :
- Ne jamais citer la lettre (A à G) ni la date du DPE sur la carte : le recto reste une question.
- Boîtage non adressé et non nominatif : pas de mention de droit d'opposition. Respecter les autocollants Stop Pub. Option à tester, pas obligatoire : une ligne neutre "Un DPE vient d'être enregistré à votre adresse (base publique ADEME)".
- Envoyer la carte dans les 2 à 3 semaines suivant la date du DPE, sinon "Vous venez de faire" sonne faux.
- Un slug de lien QR par semaine de distribution pour mesurer les scans.

---

## Mentions Légales & Partenaire (Bandeau vertical gauche)

Version finale (12/11/2026) : la gestion locative est désormais assurée en interne, plus de mention du partenaire Le Service de Gestion.

`QUENTIN GALLOT IMMOBILIER (SIREN 914905963) - Création : canva.com et Google Gemini - Imprimé par OnlinePrinters.com. Ne pas jeter sur la voie publique.`
---

## Prochaines Étapes
- [x] Assembler le recto et le verso dans Canva aux dimensions A5 (version finale du 12/11/2026).
- [ ] Test papier A5 + scan sur deux téléphones, puis générer le QR code sur `qr.quentin-gallot-immobilier.fr` (vérifier la redirection Dub.co / CNAME).
- [ ] Exporter en PDF haute définition pour impression chez Onlineprinters / J'imprime en France.
- [ ] Définir les îlots/rues cibles pour le boîtage selon l'activité DPE récente de l'ADEME.

## À confirmer (13/11/2026)
- La gestion locative est maintenant faite en interne : la mention "en partenariat avec LE SERVICE DE GESTION" du bandeau légal est probablement à retirer. Voir [[Cartes Postales Patrimoine]].

## Suivi

- 14/12/2026 (commentaire Feuille de route) : commerçant de la carte n°2 (REXPOËDE) déjà choisi, Maison Ferrer.
