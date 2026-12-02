# Checklist de finition d’un site

Checklist générique, en français, pour se rapprocher d’un site terminé. Les cases restent dans ce fichier une fois cochées : elles permettent de voir ce qui a été fait ou non sur chaque projet.

`tasks.md` sert aux rappels génériques et aux modes d’emploi réutilisables. Une action, décision ou blocage propre à un seul client appartient à [todo.md](todo.md).

## Projet

- [ ] Nom de domaine
- [ ] Hébergement
- [ ] Langue principale
- [ ] Langues supplémentaires
- [ ] Pages et parcours
- [ ] Mentions légales
- [ ] Politique de confidentialité
- [ ] Politique cookies
- [ ] Conditions générales
- [ ] Médiation
- [ ] Consentement cookies

## Design

- [ ] Références visuelles
- [ ] Couleurs
- [ ] Typographies
- [ ] Logo
- [ ] Icônes et favicon
- [ ] Photos et droits
- [ ] Image de partage
- [ ] Mobile

## Contenu

- [ ] Informations entreprise
- [ ] Textes de pages
- [ ] Offres et tarifs
- [ ] Appels à l’action
- [ ] Validation client

## CMS Forge

- [ ] Website Forge
- [ ] Email destinataire
- [ ] Token Forge
- [ ] Formulaire
  - [ ] Champs
  - [ ] Validation
  - [ ] Envoi réel
  - [ ] Réception email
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

- [ ] Branche de publication
- [ ] GitHub Action de déploiement
- [ ] GitHub Pages
- [ ] Domaine personnalisé
- [ ] DNS
- [ ] HTTPS
- [ ] Variables et secrets
- [ ] Site publié

### GitHub Action de déploiement

Le template contient `.github/workflows/deploy.yml`. Le workflow se déclenche sur chaque `push` vers `main` : un merge dans `main` déploie donc automatiquement le site.

À vérifier pour chaque projet :

- [ ] Déclencheur `push` sur `main`
- [ ] Build Astro réussi
- [ ] Déploiement GitHub Pages réussi
- [ ] Site mis à jour après un merge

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

- [ ] Audit SEO demandé
- [ ] Audit GEO demandé
- [ ] Audit accessibilité demandé
- [ ] Corrections réalisées
- [ ] Score ou contrôle refait par le propriétaire

## Livraison

- [ ] Accès et propriétaires
- [ ] Factures
- [ ] Renouvellements
- [ ] Services tiers
- [ ] Actions restantes dans `todo.md`
