# Comparatif Outils QR Codes

Cette note synthétise les recherches et analyses pour le choix d'un générateur de QR codes dynamiques performant, économique et sans publicité intermédiaire, destiné aux campagnes de l'agence.

## Critères de sélection
- **Traçabilité d'élite :** Analytics détaillés (géolocalisation, types d'appareils, navigateurs, UTM, historique de suivi long).
- **Zéro publicité intermédiaire :** Redirection instantanée et invisible pour l'utilisateur final.
- **Rapport quantité-prix optimal :** Solution la plus économique évitant le piège de la captivité tarifaire.

---

## 1. Solution Recommandée : [[Dub.co]] (ou [[Short.io]])

Plutôt qu'un générateur de QR codes classique, l'approche moderne consiste à utiliser un réducteur de liens professionnel. Chaque lien généré dispose automatiquement d'un QR code dynamique haute résolution (SVG/PNG/PDF).

### Avantages
- **Redirection instantanée :** Aucune page intermédiaire ni publicité, vitesse de redirection de niveau entreprise.
- **Domaine de marque :** Possibilité de lier un sous-domaine de l'agence (ex: `qr.quentin-gallot-immobilier.fr/calendrier`) gratuitement. Cela augmente le taux de scan de 30 % et professionnalise la communication.
- **Garantie à vie :** Si l'abonnement s'arrête ou en version gratuite, les QR codes restent actifs à vie. Seul l'accès à l'historique des statistiques est restreint.
- **Analytics d'élite :** Graphiques en temps réel extrêmement fins (villes, pays, navigateurs, appareils, référents, tags de campagne UTM).

### Tarifs (Dub.co)
- **Plan Gratuit (0 $) :** Idéal pour démarrer. 25 liens (QR codes) par mois, 1 000 scans suivis par mois, 3 domaines personnalisés et 30 jours d'historique de statistiques.
- **Plan Pro (24 $ / mois ou 19 $ / mois en annuel) :** 1 000 liens par mois, 50 000 scans suivis par mois, domaines illimités et 1 an d'historique de statistiques.

---

## 2. Alternatives analysées

### QR.io
- **Tarif :** Flat-rate à 9.99 $ / mois.
- **Avantages :** QR codes et scans illimités, pas de publicité intermédiaire.
- **Inconvénients :** Analytics beaucoup moins précis que Dub.co. Moins adapté pour l'image de marque (pas d'utilisation gratuite de domaine personnalisé).

### Hovercode
- **Tarif :** Gratuit pour 3 codes, puis 12 $ / mois (Pro, 100 codes) ou 32 $ / mois (Business, 600 codes).
- **Avantages :** Très esthétique, personnalisation poussée du design du QR code.
- **Inconvénients :** Devient vite cher si le nombre de campagnes augmente.

### QR Planet
- **Tarif :** Starter à 5 $ / mois.
- **Avantages :** Le QR dynamique gratuit reste actif, historique annoncé de 5 ans.
- **Inconvénients :** Interface datée, fonctionnalités de personnalisation limitées.

---

## 3. Le piège des outils classiques à éviter (ex: Bitly, QR Code Generator Pro, QR TIGER)
- **Captivité tarifaire :** Si l'abonnement est résilié, les QR codes imprimés cessent immédiatement de fonctionner et renvoient vers une page d'erreur. Les supports imprimés (calendriers, flyers) deviennent inutilisables.
- **Lenteur et publicités :** Bitly ou ME-QR affichent régulièrement des pages intermédiaires ou des publicités intrusives qui dégradent l'expérience utilisateur et font chuter les conversions de scan.

---

## Plan d'action pour l'agence

1. **Phase de test (Immédiate) :** Créer un compte gratuit sur Dub.co et tester la redirection avec le domaine par défaut `dub.sh` en 4G.
2. **Mise en production professionnelle :** Envoyer un e-mail au prestataire informatique de l'agence pour configurer un enregistrement CNAME pour le sous-domaine `qr.quentin-gallot-immobilier.fr` pointant vers `cname.dub.co`.
3. **Déploiement des campagnes :** Générer le QR code du calendrier avec ce domaine et suivre les statistiques en temps réel.
