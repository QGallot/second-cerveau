# Process : Texte video immo

**Fréquence :** À la demande (lors de chaque mise en ligne d'une vidéo immobilière)
**Déclencheur :** Dès qu'une vidéo de présentation de bien immobilier est prête à être publiée sur les réseaux sociaux.
**Temps estimé :** < 5 minutes (via le skill IA) au lieu de 45 minutes d'ajustements manuels.
**Casquettes / projets :** [[Communication]], [[Scalabilité - Vidéos Immo]]
**Skill lié :** `4 TOOLS/skills/rediger-reseaux/` (fiche `formats/bien.md`). Règles communes : [[Charte éditoriale]]
**Process voisin :** skill `rediger-reseaux`, fiche `video-conseil` (vidéos de conseil, sans bien ni mentions légales)

---

## Input

Pour que l'IA rédige une description parfaite et conforme, elle a besoin de deux éléments en entrée :
1. **La fiche technique complète du bien** (DPE, prix, localisation, caractéristiques, copropriété, etc.).
2. **Le texte publicitaire déjà rédigé** pour les portails immobiliers classiques (SeLoger, Leboncoin, etc.) afin d'en extraire le ton et les arguments de vente phares.

### Approche Éditoriale Hybride : Storytelling & Rigueur Légale

Nos descriptions ne doivent pas être de simples listes froides de caractéristiques. Elles fusionnent notre force en copywriting et storytelling avec notre rigueur juridique :
1. **La Plume "Storytelling de terrain" (La StorIA / PostIA) :** Commencer par une narration fluide, vivante, sensorielle (activation du VAKOG, usage d'Adjectifs Visuels Puissants - PVA, phrases courtes de 11 mots en moyenne, Slippery Connectors). On décrit "la vie dans le bien", le potentiel de plus-value (comme le grenier aménageable) ou la sérénité d'une excellente étiquette DPE.
2. **Le Verrou Juridique :** Une fois le lecteur captivé par l'histoire, insérer le bloc de contact, le budget stylisé et l'ensemble compact de toutes les mentions légales d'usage (DPE, Géorisques, RSAC) pour une conformité de 100 %.

### Règle d'or de traitement de l'Input :
- **Interdiction de supposer ou d'extrapoler :** L'IA ne doit faire aucune supposition ou itération basée sur d'autres biens (ex: ne pas assumer que c'est un semi-plain-pied ou qu'il y a un garage si ce n'est pas écrit).
- **Obligation de questionner :** S'il manque une information technique ou réglementaire essentielle (ex: DPE manquant, montant des charges, statut exact, etc.), l'IA doit s'arrêter et poser la question de manière ciblée au lieu d'inventer ou de laisser des placeholders génériques par défaut (sauf accord spécifique ou champs complexes comme les estimations min/max du DPE).

---

## Mentions Légales Obligatoires (France)

L'absence de ces mentions expose à des sanctions juridiques et administratives lourdes. L'IA doit impérativement les générer de manière automatique et exacte en fin de texte.

### 1. Pour un bien en VENTE
- **Règle d'or de l'affichage du prix (Frais d'agence) :**
  - **Si les honoraires sont à la charge du VENDEUR :** Afficher uniquement le Prix de vente brut (ex: `-> 169 600€ <-`). **Interdiction stricte** d'écrire "frais d'agence inclus", "F.A.I.", "H.A.I." ou de mentionner le montant ou le pourcentage des honoraires dans le texte ou les mentions légales. Préciser uniquement "Honoraires à la charge du vendeur" en fin de texte.
  - **Si les honoraires sont à la charge de l'ACQUÉREUR :** Afficher le prix honoraires inclus, et préciser obligatoirement dans les mentions légales : le prix de vente hors honoraires (net vendeur), le montant des honoraires TTC et le pourcentage des honoraires par rapport au prix net vendeur.
- **Géorisques (obligatoire depuis 2023) :** La mention exacte : 
  > Les informations sur les risques auxquels ce bien est exposé sont disponibles sur le site Géorisques : www.georisques.gouv.fr
- **DPE (Diagnostic de Performance Énergétique) :** Indiquer la classe énergie (A à G) et la classe climat (A à G). Ajouter la mention : 
  > Montant estimé des dépenses annuelles d'énergie pour un usage standard : entre [Montant Min] € et [Montant Max] € par an (prix moyens des énergies indexés au 1er janvier [Année]).
  - *Si le bien est classé F ou G (passoire thermique), ajouter obligatoirement la mention : "Logement à consommation énergétique excessive".*
- **Copropriété (si applicable) :** Préciser que le bien est soumis au statut de la copropriété, indiquer le nombre total de lots, le montant annuel de la quote-part de charges courantes du vendeur, et préciser si le syndicat fait l'objet d'une procédure en cours (sinon écrire : "Pas de procédure en cours").
- **Carte professionnelle / Statut :** le statut exact du rédacteur. Pour Quentin : gérant de Quentin Gallot Immobilier, carte professionnelle n° CPI 5908 2022 000 000 003 délivrée par la CCI Littoral Hauts-de-France (texte de référence : [[Charte éditoriale]], section 7). Jamais « agent commercial mandataire » ni RSAC pour Quentin. Bien présenté par Lydie : mention à valider avec Quentin.

### 2. Pour un bien en LOCATION
- **Loyer mensuel :** Loyer charges comprises (C.C.), en détaillant le loyer de base hors charges et le montant exact des charges récupérables mensuelles (ainsi que leur mode de règlement : "provision mensuelle avec régularisation annuelle" ou "forfait de charges").
- **Dépôt de garantie :** Indiquer le montant du dépôt de garantie (limité à 1 mois de loyer hors charges pour une location vide, 2 mois pour du meublé).
- **Meublé ou Non Meublé :** Préciser explicitement le type de bail.
- **Honoraires locataire :** Détailler le montant total des honoraires TTC à la charge du locataire, et spécifier la part exacte dédiée à la réalisation de l'état des lieux d'entrée (plafonnée à 3 €/m²).
- **Encadrement des loyers (si zone soumise) :** Mentionner le loyer de référence et le loyer de référence majoré.
- **DPE & Géorisques :** Mêmes mentions obligatoires que pour la vente (classement DPE, dépenses énergétiques estimées, lien Géorisques).

---

## Règles d'Or par Réseau Social (Tendances 2026)

L'IA doit adapter le style, l'aération et la longueur de la description selon chaque réseau, tout en garantissant la conformité légale.

| Réseau Social | Longueur Idéale | Troncature (Fold) | Règle d'Or de Mise en Page | Stratégie Hashtags |
| :--- | :--- | :--- | :--- | :--- |
| **Instagram** | 100 à 250 mots | ~125 caractères | Hook impactant en ligne 1. Lignes de listes à puces resserrées (sans ligne vide entre les puces d'une même section). Mentions légales denses en fin. | **5 hashtags max**. Inclure obligatoirement `#quentingallotimmobilier` et `#100pour100immo`. |
| **TikTok** | < 100 caractères | 1 ligne à l'écran | Ultra-court. Le texte se superpose à la vidéo. Mettre le mot-clé principal au début pour le SEO TikTok. | Inclure obligatoirement `#quentingallotimmobilier` et `#100pour100immo`. |
| **Shorts (YT)** | < 150 caractères | ~60 caractères | Très court et percutant. Titre ultra-accrocheur (émojis, MAJUSCULES, ponctuation forte). Rediriger vers l'espace commentaire ou lien bio. | Inclure obligatoirement `#quentingallotimmobilier` et `#100pour100immo`. |
| **Facebook** | < 2500 caractères | ~400 caractères | Hook chaleureux. Mise en page très aérée (puces émojis séparées par une ligne vide pour une mise à la ligne nette). Mentions légales en bas. Max 2500 caractères. | Inclure obligatoirement `#quentingallotimmobilier` et `#100pour100immo`. |
| **LinkedIn** | 150 à 250 mots | ~140 caractères | Ton pro, dynamique et orienté opportunité/investissement. Hook axé sur la valeur financière. Puces aérées. Mentions légales à la fin. | Inclure obligatoirement `#quentingallotimmobilier` et `#100pour100immo`. |

---

## Structure du Texte Commun (Style Visuel de Référence)

Pour garantir une esthétique agréable, aérée et homogène (adaptée de tes meilleurs exemples), la structure doit suivre ce schéma précis :

0. **Triple hook** ([[Nectar appliqué]] section 2) : trois lignes en tête, avant le header.

1. **Le Header (après le triple hook) :**
   - Émojis de maison encadrant le titre de l'agence (ou de l'exclusivité uniquement si mandat exclusif) : `🏠 Quentin Gallot Immobilier 🏠` ou `🏠 Exclusivité Quentin Gallot Immobilier 🏠`.
   - Titre du type de bien en majuscules (ex : `MAISON SEMI-PLAIN-PIED`).
2. **L'Accroche :**
   - Une phrase d'accroche chaleureuse reprenant l'atout phare du bien (ne jamais mentionner 100% IMMO / M6 sauf si explicitement stipulé dans le texte source/fiche).
3. **La Localisation :**
   - Ligne dédiée avec l'émoji `📍` : `📍 Située sur la commune de « [NOM DE COMMUNE] » elle vous offre :`
4. **Le Corps (Divisions Thématiques Aérées) :**
    - Espacement rigoureux : pour Facebook et LinkedIn, **chaque puce de la liste doit impérativement être séparée de la suivante par un saut de ligne vide** (double retour à la ligne `\n\n`) pour une mise à la ligne nette et aérée. Pour Instagram, resserrer impérativement les lignes en supprimant ce saut de ligne vide entre les puces d'une même section (afin d'éviter que la liste ne s'allonge trop sur mobile).
   - Utilisation de listes à puces thématiques avec des émojis visuels et cohérents :
     - `Au Rez de chaussée` (puces `🔷` bleues)
     - `À l'étage` (puces `🔷` bleues)
     - `Côté jardin` (émojis thématiques comme `🌳`, `🏖️`, `🚗`, `🛠️`)
     - `Côté technique` (puces `➕` grises)
5. **La Transition Action :**
   - Phrases d'appel à la visite (ex : `Une seule chose à faire : venir la visiter !`).
6. **Le Bloc BUDGET :**
   - Écrit en lettres espacées majuscules : `B U D G E T`
   - Le montant écrit sur la ligne suivante sous cette forme :
     - Si honoraires charge acquéreur : `-> [Prix]€ frais d'agence inclus €<-`
     - Si honoraires charge vendeur : `-> [Prix]€ <-` (interdiction stricte de mentionner les frais).
- **Contact :** "Vous souhaitez en savoir plus ? Ou alors vous souhaitez la visiter ?"
   - "Contactez [Prénom Nom] au [Téléphone]" (Attention : si le bien est présenté par Lydie Sabiaux, ne jamais écrire "Contactez-moi" car la communication globale est faite sous la voix de Quentin Gallot. Utiliser "Contactez Lydie Sabiaux au...").
8. **Le Bloc Légal (Dense, compact et rigoureux) :**
   - Toutes les mentions obligatoires regroupées sans espace superflu pour ne pas encombrer le visuel.

---

## Exemples Typiques

### Bon Exemple (Vente)
> 🏠 Exclusivité IAD France 🏠
>
> MAISON SEMI-PLAIN-PIED
>
> Cette jolie maison en briques bâtie sur plus de 500 m2 de terrain n’attend que vous !
>
> 📍 Située sur la commune de « BLARINGHEM » elle vous offre :
>
> Au Rez de chaussée
> 🔷 Un séjour ouvert avec cheminée centrale
> 🔷 Cuisine équipée
> 🔷 Chambre avec dressing
> 🔷 Salle d’eau
> 🔷 Cellier
> 🔷 WC
>
> À l'étage
> 🔷 3 chambres
> 🔷 1 bureau
>
> Côté jardin
> 🌳 Un jardin
> 🏖️ Terrasse
> 🚗 Garage
> 🛠️ Chalet de jardin
>
> Côté technique :
> ➕ Chauffage au gaz de ville
> ➕ Cheminée feu de bois
> ➕ Tout à l'égout
>
> Aucun travaux à prévoir pour cette jolie maison.
> 📞 Une seule chose à faire : venir la visiter !
> Elle pourrait bien être votre prochain chez-vous...
>
> B U D G E T
> -> 295 000€ frais d'agence inclus €<-
>
> Vous souhaitez en savoir plus ? Ou alors vous souhaitez la visiter ?
> Contactez moi : Vanessa Verbrugghe 06 08 69 32 72
>
> Honoraires d'agence à la charge du vendeur. DPE : Classe Énergie D (210 kWh/m²/an), Classe Climat D (40 kg CO2/m²/an). Montant estimé des dépenses annuelles d'énergie pour un usage standard : entre 1 200 € et 1 650 € par an (prix moyens des énergies indexés au 1er janvier 2021). Les informations sur les risques auxquels ce bien est exposé sont disponibles sur le site Géorisques : www.georisques.gouv.fr. La présente annonce immobilière a été rédigée sous la responsabilité éditoriale de Mlle Verbrugghe Vanessa (ID 53841), Agent Commercial mandataire en immobilier immatriculé au Registre Spécial des Agents Commmerciaux (RSAC) du Tribunal de Commerce de BOULOGNE SUR MER sous le numéro 893 183 043.

---

## Douleur principale résolue
- Évite les oublis de mentions légales qui engagent la responsabilité professionnelle.
- Supprime les retouches manuelles liées à des descriptions trop longues ou mal formatées pour TikTok, Instagram Reels, etc. en générant directement les versions prêtes à copier-coller.
