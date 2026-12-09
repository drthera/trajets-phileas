# Les Trajets de Philéas – Site vitrine

Site vitrine d'une entreprise **fictive** de transport frigorifique à Orléans, réalisé dans le cadre de mon apprentissage du développement web.

**Site en ligne :** https://drthera.github.io/trajets-phileas/

## Aperçu

| Ordinateur | Mobile |
|---|---|
| ![Site sur ordinateur](docs/site-ordinateur.png) | ![Site sur mobile](docs/site-mobile.png) |

## Démarche

1. **Analyse** de 3 sites de transporteurs (Lomatrans, Le Roy Logistique, Géodis) pour en tirer des règles de conception.

### Analyse de sites existants (novembre 2026)

| Critère | Lomatrans | Le Roy Logistique | Géodis |
|---|:---:|:---:|:---:|
| Activité comprise en 5 secondes | Non (slogan ambigu) | Oui | Non (actualités en premier) |
| Devis accessible depuis l'accueil | Non (via « Contact ») | Non (bouton « Contact ») | Oui (onglet dédié) |
| Adapté au mobile | Oui | Oui | Oui |
| Signaux de confiance | Partiel (pas de copyright, label expiré) | Oui (avis, certifications, chiffres) | Oui (chiffres, contacts par agence) |
| Lisibilité et contraste | Non (texte clair sur fond jaune) | Oui | Oui |
| **Note globale** | **3/5** | **4/5** | **3/5** |

**Ce que j'en ai retenu pour mon site :**

| Constat | Règle appliquée |
|---|---|
| Un slogan ne remplace pas une description | Titre principal = activité + zone géographique |
| Le devis est l'action principale d'un transporteur | Bouton « Devis gratuit » visible sur toutes les pages |
| Un contraste faible gêne la lecture | Couleurs contrastées, vérifiées par Lighthouse |
| La confiance se construit avec des preuves | Avis, chiffres concrets, coordonnées complètes |
| Une info sans date sème le doute | Informations datées et à jour |

2. **Maquettes** ordinateur et mobile sur Excalidraw.
3. **Développement** en HTML, CSS et JavaScript, sans framework.
4. **Contrôle qualité** : validation W3C et audit Lighthouse.

| Maquette | Résultat |
|---|---|
| ![Maquette ordinateur](docs/maquette-ordinateur.png) | ![Site sur ordinateur](docs/site-ordinateur.png) |
| ![Maquette mobile](docs/maquette-mobile.png) | ![Site sur mobile](docs/site-mobile.png) |

## Résultats Lighthouse (mobile)

| Performance | Accessibilité | Bonnes pratiques | SEO |
|:---:|:---:|:---:|:---:|
| 89 | 100 | 100 | 100 |

*Mesuré sur le site en ligne, en mode mobile (décembre 2026).*

## Technologies et points clés

- HTML sémantique (`header`, `main`, `section`, `footer`) et accessibilité (ARIA, textes alternatifs)
- CSS : Flexbox, Grid, subgrid, variables, media queries (responsive)
- JavaScript : menu mobile accessible
- Images optimisées (WebP, `srcset`) : de 8,95 Mo à 242 Ko
- Déploiement continu avec GitHub Pages

## Pistes d'amélioration

- Mutualiser l'en-tête et le pied de page entre les pages (générateur de site statique)
- Ajouter les en-têtes de sécurité HTTP (CSP, HSTS) via un hébergeur qui les permet
- Référencement local : Google Search Console, sitemap.xml, données structurées

---

*Projet d'apprentissage : l'entreprise, les avis clients et les coordonnées sont fictifs.*
