# Checklist de finition d’un site

Checklist générique, en français, pour se rapprocher d’un site terminé. Les cases restent dans ce fichier une fois cochées : elles permettent de voir ce qui a été fait ou non sur chaque projet.

`tasks.md` sert aux rappels génériques et aux modes d’emploi réutilisables. Une action, décision ou blocage propre à un seul client appartient à [todo.md](todo.md).

## Projet

- [x] Nom de domaine
- [x] Hébergement
- [x] Langue principale
- [ ] Langues supplémentaires
- [x] Pages et parcours
- [ ] Mentions légales
- [ ] Politique de confidentialité
- [x] Politique cookies
- [ ] Conditions générales
- [ ] Médiation
- [x] Consentement cookies

## Design

- [x] Références visuelles
- [x] Couleurs
- [x] Typographies
- [x] Logo
- [x] Icônes et favicon
- [x] Photos et droits
- [x] Image de partage
- [x] Mobile

## Contenu

- [x] Informations entreprise
- [x] Textes de pages
- [x] Offres et tarifs
- [x] Appels à l’action
- [x] Validation client

## CMS Forge

- [x] Website Forge
- [x] Email destinataire
- [x] Token Forge
- [x] Formulaire
  - [x] Champs
  - [x] Validation
  - [x] Envoi réel
  - [x] Réception email
- [ ] FAQ
  - [ ] FAQ nécessaire
  - [ ] Contenu Forge ou fallback local
- [ ] Avis
  - [ ] Avis nécessaires
  - [ ] Source des avis
- [ ] Blog
  - [ ] Blog nécessaire
  - [ ] Premier article publié
  - [ ] Rebuild automatique

## Publication

- [x] Branche de publication
- [x] GitHub Action de déploiement
- [x] GitHub Pages
- [x] Domaine personnalisé
- [x] DNS
- [x] HTTPS
- [x] Variables et secrets
- [x] Site publié

### GitHub Action de déploiement

Le template contient `.github/workflows/deploy.yml`. Le workflow se déclenche sur chaque `push` vers `main` : un merge dans `main` déploie donc automatiquement le site.

À vérifier pour chaque projet :

- [x] Déclencheur `push` sur `main`
- [x] Build Astro réussi
- [x] Déploiement GitHub Pages réussi
- [x] Site mis à jour après un merge

### Connecter un domaine à GitHub Pages

1. GitHub → **Settings** → **Pages** → source **GitHub Actions**.
2. Dans **Custom domain**, saisir le domaine sans `https://`, puis enregistrer avant de modifier le DNS.
3. Chez le registrar, conserver les enregistrements MX et TXT ; remplacer seulement les enregistrements web incompatibles.

| Type  | Nom   | Valeur             |
| ----- | ----- | ------------------ |
| A     | `@`   | `185.199.108.153`  |
| A     | `@`   | `185.199.109.153`  |
| A     | `@`   | `185.199.110.153`  |
| A     | `@`   | `185.199.111.153`  |
| CNAME | `www` | `COMPTE.github.io` |

4. Après la propagation DNS, activer **Enforce HTTPS** dans GitHub Pages.
5. Vérifier le domaine avec et sans `www`, puis une page interne.

[Documentation GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Optimisation demandée

- [x] Audit SEO demandé
- [x] Audit GEO demandé
- [x] Audit accessibilité demandé
- [x] Corrections réalisées
- [x] Score ou contrôle refait par le propriétaire

## Livraison

- [x] Accès et propriétaires
- [ ] Factures
- [ ] Renouvellements
- [x] Services tiers
- [ ] Actions restantes dans `todo.md`
