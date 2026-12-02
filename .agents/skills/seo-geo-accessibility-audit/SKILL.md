---
name: seo-geo-accessibility-audit
description: 'Auditer le site Astro en SEO, GEO et accessibilité à partir du constat utilisateur et du dépôt.'
---

# seo-geo-accessibility-audit

Lire `../seo-geo-accessibility/rules.md` et seulement les règles détaillées liées au périmètre. Utiliser le constat de l'utilisateur comme point de départ. Ne pas ouvrir localhost, un navigateur, une page déployée ni un outil externe de score. Ne pas lire ni modifier `todo.md` sauf demande explicite.

1. Limiter l'audit aux pages, parcours et problèmes cités. Lire les routes, composants et HTML généré dans le dépôt si utile, sans juger le rendu dans un navigateur.
2. Identifier les problèmes SEO, GEO ou accessibilité démontrables dans le code et les distinguer des éléments que seul l'utilisateur peut observer ou vérifier.
3. Utiliser les contrôles locaux pertinents sans installer de dépendance, envoyer de formulaire, publier, ni chercher un score externe.
4. Rapporter les problèmes, leur impact, les corrections proposées et les limites. L'audit n'est ni une correction ni une certification.
