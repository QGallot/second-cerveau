# MASTER BRIEF TECHNIQUE, DESIGN & RÉFÉRENCEMENT (SEO & GEO)
## Refonte du site quentin-gallot-immobilier.fr – APIMO (Bento) & REALTIX

Ce document constitue le cahier des charges officiel transmis à **APIMO** pour la refonte et l'optimisation globale du site `https://quentin-gallot-immobilier.fr/fr/` (CMS Bento) et le pilotage du blog **REALTIX**. 

Il regroupe l'ensemble des exigences graphiques, les corrections de bugs, l'optimisation du taux de conversion (CRO), le SEO local et la préparation aux moteurs d'intelligence artificielle (GEO).

---

## 🎨 1. IDENTITÉ VISUELLE & POLICES (DESIGN SYSTEM)

Pour asseoir notre positionnement d'agence moderne, familiale et d'excellence, nous déployons notre nouvelle charte graphique :

### Palette Chromatique Officielle

| Rôle sur le site | Couleur | Code HEX | Usage technique APIMO |
| :--- | :--- | :--- | :--- |
| **Fond principal (60%)** | Blanc Éclatant | `#fdfcfd` | Fonds de page, conteneurs de lecture, aération globale. |
| **Structure & Titres (30%)** | Bleu Pétrole Profond | `#1a5873` | Menus, titres (H1, H2, H3), pied de page, boutons secondaires. Remplace le noir. |
| **Accentuation & Focus** | Jaune Doré Pop | `#fdb92e` | Encarts de mise en valeur, survols (hovers), badges d'autorité. |
| **Impulsion & CTA prioritaires (10%)** | Rose Fuchsia | `#ff68c4` | Boutons d'action majeurs ("Estimer mon bien", "Nous contacter"), badges "Exclusivité". |

### Déclaration Typographique (Google Fonts)

*   **Titres principaux (H1, H2 de la Home) :** `Shrikand` (poids normal). Donne une identité chaleureuse, rétro-moderne et marquante dès la première seconde.
*   **Sous-titres & En-têtes :** `Poppins` (Bold 700 / Semi-Bold 600) pour une lisibilité parfaite.
*   **En-têtes intermédiaires :** `Lato` (Bold 700).
*   **Corps de texte & Paragraphes :** `Open Sans` (Regular 400 / Light 300) pour un grand confort de lecture sur smartphone et ordinateur.

### Intégration des Logos & Favicon

1.  **Logo Header standard (fond clair) & Footer :** Version badge complète (texte jaune `#fdb92e` sur fond bleu pétrole `#1a5873` avec liseré rose fuchsia `#ff68c4`). *Format : SVG ou PNG HD transparent.*
2.  **Logo Header transparent (sur le visuel Héro) :** Version monochrome blanche (texte blanc sans fond avec arcs de cercle).
3.  **Favicon :** Version badge simplifiée et centrée.

---

## 🛠️ 2. CORRECTION DES BUGS ET ERGONOMIE (RECENSEMENT)

| Réf | Zone concernée | Problème constaté | Correction technique exigée |
| :--- | :--- | :--- | :--- |
| **BUG-01** | Section Conseillers / Équipe | Les adresses e-mail longues des conseillers (ex: Louis-Dominique) débordent de la carte blanche et se coupent. | Appliquer en CSS `overflow-wrap: break-word;` ou `word-wrap: break-word;` sur les conteneurs d'e-mail. |
| **BUG-02** | Menu Navigation Principal (Desktop & Mobile) | Au survol sur PC ou au clic sur mobile sous "Notre équipe", seul "Recrutement" apparaît. Sur smartphone, "Notre équipe" n'a aucun lien href et ne sert que de bouton d'accordéon : **l'accès à la page `/notre-equipe` est 100% bloqué sur mobile**. | Rendre "Notre équipe" cliquable vers `/fr/notre-equipe` ou créer un menu à double entrée explicite :<br>1. **"Découvrir l'équipe"** (`/fr/notre-equipe`)<br>2. **"Nous rejoindre / Recrutement"** (`/fr/recrutement`). |
| **BUG-03** | Sélecteur de villes (Moteur) | Liste déroulante des communes trop longue (48 villes en vrac) et peu ergonomique sur smartphone. | Passer sur un champ avec autocomplétion intelligente par saisie de lettres ou regroupement par territoire. |
| **BUG-04** | Zone Héro sur Mobile | Le portrait photo de Quentin en arrière-plan se positionne directement sous les textes. Le contraste est insuffisant : le texte jaune ("Bergues et aux alentours") et le texte blanc sont illisibles sur le visage et la chemise claire. | Dissocier l'image du bloc de texte sur smartphone (placer la photo sous le texte dans son propre conteneur) ou appliquer un fond sombre opaque/dégradé (`background: rgba(26, 88, 115, 0.90);`) pour garantir une lisibilité absolue. |
| **BUG-05** | Balises H1 et Duplication Héro | Le code source HTML du CMS Bento génère deux fois le bloc Héro complet, créant une double balise H1 et un doublon de contenu pénalisant pour le SEO de la Home. | Supprimer la duplication du bloc Héro dans le template Bento et ne conserver qu'une seule balise H1 unique et propre. |

---

## 🏛️ 3. REFONTE BLOC PAR BLOC DE LA PAGE D'ACCUEIL (CRO & CONVERSION)

### Bloc 1 : Zone Héro / Header principal
*   **Correction :** Supprimer la répétition du titre en double ("Agence immobilière sur Bergues..." et "Quentin Gallot Immobilier"). Ne conserver qu'une seule balise H1 élégante.
*   **Visuel de fond :** Photo représentative des Flandres ou bien de prestige avec overlay sombre pour assurer un contraste net avec le logo blanc.
*   **Double Badge d'Autorité Immédiate :**
    *   Badge 1 : *"Vu sur M6 – Quentin Gallot, Chroniqueur 100% Immo"* (avec macaron discret).
    *   Badge 2 : *"⭐ Note de 5/5 sur Google"* (preuve sociale immédiate).

### Bloc 2 : Module de Recherche de Biens
*   Design compact en légère surélévation (box-shadow douce) chevauchant le bas du Héro.

### Bloc 3 : Le Tunnel d'Estimation (Lead Magnet Vendeur)
Remplacer le bouton unique actuel par une section valorisant notre savoir-faire :
*   **Titre :** *"Deux options pour connaître la valeur réelle de votre propriété"*
*   **Option 1 (Instantanée) :** *"L'Estimation Digitale"* : Obtenez une première tendance de prix indicative en 2 minutes via notre outil en ligne. [Bouton : Estimer en ligne]
*   **Option 2 (Sur-mesure) :** *"L'Étude Approfondie à Domicile"* : Un conseiller d'expérience se déplace chez vous pour analyser l'orientation, les matériaux et l'environnement réel de votre bien. [Bouton : Prendre rendez-vous]

### Bloc 4 : Carrousel "Nos Exclusivités & Derniers Biens"
*   Cartes épurées avec badges "Exclusivité" en rose fuchsia `#ff68c4`, prix nets mis en valeur et pictogrammes clairs (surface, chambres, DPE).

### Bloc 5 : Section "La Puissance de la Vidéo Immobilière"
Consacrer une section complète à notre avantage concurrentiel majeur :
*   **Titre :** *"Nous sublimons votre bien en vidéo professionnelle"*
*   **Texte :** *"Pour chaque bien en exclusivité, nous réalisons une présentation vidéo immersive. Diffusées sur YouTube, Instagram et TikTok auprès de milliers d'acquéreurs qualifiés, nos vidéos déclenchent le coup de cœur avant même la première visite."*
*   **Lecteur vidéo intégré :** Intégration soignée d'une vidéo YouTube de présentation de bien.

### Bloc 6 : L'Esprit de l'Agence & Rayonnement National
*   **Visuel :** Photo professionnelle chaleureuse de Quentin et Lydie (synergie familiale et rigueur de travail).
*   **Texte structuré :**
    *   **14 ans d'expérience terrain :** Quentin Gallot, actif dans l'immobilier depuis 2012 et chroniqueur officiel sur M6.
    *   **Une agence familiale indépendante :** Un accompagnement de proximité, transparent, honnête et sur-mesure.
    *   **Un ancrage local fort, un rayonnement national :** Née au cœur des Flandres, notre agence s'étend et accompagne ses clients dans plusieurs régions de France (Hauts-de-France, Bretagne, etc.) grâce à notre réseau de conseillers immobiliers indépendants d'élite.
*   **Avis Clients :** Widget Google Reviews affichant les avis vérifiés 5/5.

### Bloc 7 : Secteurs d'Intervention & Cartes Géographiques
Remplacer la liste brute de communes par 3 cartes ou onglets clairs :
1.  **Flandre Intérieure :** Bergues, Wormhout, Killem, Hondschoote, Rexpoëde, Cassel, etc.
2.  **Dunkerquois & Littoral :** Dunkerque, Malo-les-Bains, Rosendaël, Coudekerque-Branche, Grande-Synthe, Bray-Dunes, etc.
3.  **Présence Nationale :** Bretagne et autres secteurs couverts par nos conseillers indépendants.

---

## 🌐 4. NOUVELLES PAGES STRATÉGIQUES À INTÉGRER (ARBORESCENCE)

Nous demandons à APIMO la création ou l'activation des pages suivantes :

1.  **Page Chroniqueur M6 (`/chroniqueur-m6`) :**
    *   Galerie photo des tournages de l'émission *100% Immo*.
    *   Présentation de la rigueur d'analyse de Quentin Gallot.
    *   Liens vers les replays 6play et chroniques thématiques.
    *   Formulaire direct : *"Faire estimer mon bien par un expert reconnu par les médias"*.
2.  **Page Équipe & Conseillers Indépendants (`/notre-equipe`) :**
    *   **Correction SEO immédiate :** Remplacer le titre actuel en anglais (`About us – Quentin Gallot Immobilier`) par `Notre Équipe de Conseillers Immobiliers | Quentin Gallot Immobilier`.
    *   **Exactitude des rôles :** Mettre à jour l'intitulé de Lydie Sabiaux (actuellement notée "Gérant" par erreur, Quentin Gallot étant le Gérant unique titulaire de la carte professionnelle CPI).
    *   Trombinoscope haut de gamme avec secteur géographique de chaque conseiller (Flandres, Littoral, Bretagne, etc.).
    *   Bouton de contact direct et lien vers les biens pris en charge par chaque conseiller.
3.  **Page Biens Vendus (`/biens-vendus`) :**
    *   Historique des ventes réussies avec délais et photos pour prouver notre efficacité commerciale aux futurs vendeurs.
4.  **Page Location & Gestion Locative (`/gestion-locative`) :**
    *   Présentation de notre service de gestion rigoureux pour les bailleurs et candidats locataires.
5.  **Page Recrutement (`/recrutement`) :**
    *   Présentation de notre modèle d'accompagnement sans bureaucratie pour les conseillers immobiliers indépendants ayant la volonté de performer.
    *   Formulaire de candidature simplifié.
6.  **Page Estimation (`/estimation`) :**
    *   **Correction Title :** Remplacer le titre générique actuel (`Agence immobilière QUENTIN GALLOT IMMOBILIER`) par `Estimation Immobilière Gratuite & Précise | Quentin Gallot Immobilier`.
    *   **Réassurance :** Intégrer sur la page d'estimation le badge M6, la note Google 5/5 et un encart sur notre taux de satisfaction vendeur pour maximiser la complétion du formulaire.

---

## 🔍 5. EXIGENCES TECHNIQUES SEO & GEO (POUR GOOGLE ET LES MOTEURS IA)

### Balisage Schema.org JSON-LD (Données Structurées pour les IA)
Pour permettre à ChatGPT Search, Perplexity et Google Gemini d'identifier immédiatement l'agence comme source d'autorité, APIMO doit injecter le bloc JSON-LD suivant dans le `<head>` de la page d'accueil :

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://quentin-gallot-immobilier.fr/#agency",
      "name": "Quentin Gallot Immobilier",
      "url": "https://quentin-gallot-immobilier.fr",
      "logo": "https://quentin-gallot-immobilier.fr/logo.png",
      "telephone": "+33766165081",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "52 rue Saint Michel",
        "addressLocality": "Killem",
        "postalCode": "59122",
        "addressCountry": "FR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 50.9606,
        "longitude": 2.5667
      },
      "areaServed": [
        "Flandre Intérieure",
        "Dunkerquois",
        "Bergues",
        "Dunkerque",
        "Malo-les-Bains",
        "Rosendaël",
        "Wormhout",
        "Killem",
        "Bretagne"
      ],
      "founder": {
        "@id": "https://quentin-gallot-immobilier.fr/#quentin"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "50"
      }
    },
    {
      "@type": "Person",
      "@id": "https://quentin-gallot-immobilier.fr/#quentin",
      "name": "Quentin Gallot",
      "jobTitle": "Fondateur & Gérant, Chroniqueur TV M6",
      "worksFor": {
        "@id": "https://quentin-gallot-immobilier.fr/#agency"
      },
      "description": "Professionnel de l'immobilier depuis 2012 (14 ans d'expérience). Titulaire de la carte professionnelle CPI. Chroniqueur officiel sur le Dunkerquois pour l'émission 100% Immo sur M6.",
      "sameAs": [
        "https://www.linkedin.com/in/quentin-gallot/",
        "https://www.instagram.com/quentingallot_immobilier/",
        "https://www.youtube.com/@quentingallotimmobilier"
      ]
    }
  ]
}
```

### Pages Piliers Territoires (SEO Local)
Création de 2 pages d'atterrissage géographiques pour capter les requêtes de vendeurs locaux :
*   `quentin-gallot-immobilier.fr/agence-immobiliere-flandre-interieure` (Mots-clés : estimation Bergues, agence immobilière Wormhout, vente maison Killem, Hondschoote).
*   `quentin-gallot-immobilier.fr/agence-immobiliere-dunkerque-littoral` (Mots-clés : estimation Dunkerque, agence immobilière Malo-les-Bains, vente maison Rosendaël).

---

## ✍️ 6. CHARTE RÉDACTIONNELLE DU BLOG REALTIX (ANTI-DÉTECTION IA & INFORMATION GAIN)

Pour nos articles publiés via l'outil **REALTIX**, nous appliquons un protocole strict pour surpasser les algorithmes de Google et garantir des citations dans les moteurs d'intelligence artificielle :

1.  **L'Expérience vécue (E-E-A-T) :** Chaque article contient impérativement un cas concret issu du terrain (nom de commune, prix réel constaté, écueil évité, anecdote vécue par Quentin Gallot). Aucune banalité générique.
2.  **Format Snippet-Ready pour le GEO :** Dès le premier titre H2, intégrer une réponse directe, concise et chiffrée de 40 à 50 mots. Ce format est conçu pour être extrait mot pour mot par Google AI Overviews et Perplexity.
3.  **Suppression radicale des tics de langage IA :** Bannissement total des connecteurs mécaniques ("En effet", "De plus", "Par ailleurs", "Force est de constater", "Dans un monde en constante évolution") au profit d'un rythme percutant (phrases courtes de 11 mots en moyenne, assertions directes).
4.  **Intégration Vidéo Obligatoire :** Chaque article de blog intègre la vidéo YouTube correspondante de la chaîne, renforçant le temps passé sur la page (*Dwell Time*) et le maillage sémantique multicanal.
