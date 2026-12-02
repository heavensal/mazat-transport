# SEO, GEO et accessibilité — construire, auditer, corriger

Nom du workflow : `seo-geo-accessibility`. Ce document relie les règles `../technical-seo/rules.md`, `../accessibility/rules.md` et `../geo/rules.md`, qui restent les références détaillées.

## 1. Déclenchement explicite

Ne pas lancer SEO, GEO ou accessibilité lorsqu'une section, un texte, une image ou une interaction est simplement construite. Ce workflow commence uniquement à la demande explicite d'un audit ou d'une optimisation d'une page, d'un parcours ou de tout le site.

À ce moment, appliquer les exigences pertinentes : médias adaptés, alternatives, HTML natif et sémantique, titres hiérarchisés, landmarks, liens et boutons appropriés, labels, clavier, focus, contrastes, contenu HTML lisible, langue correcte, métadonnées et URLs cohérentes, faits vérifiables et données structurées conformes au contenu visible. Lire uniquement les règles détaillées pertinentes. Ne pas confondre GEO et SEO géographique.

Cette passe n'autorise pas à migrer tout le site ni à ajouter une fonctionnalité absente. Elle ne garantit ni conformité, ni classement, ni citation IA.

Travailler à partir du constat exprimé par l'utilisateur et du dépôt. Ne pas ouvrir localhost, un navigateur, une page déployée ou un outil de score pour juger le rendu. Une demande d'optimisation comprend deux phases dans cet ordre : audit ciblé, puis réalisation des corrections pertinentes. Une demande d'audit seule reste en lecture seule.

## 2. Audit du site actuel

Skill : `seo-geo-accessibility-audit`. Agent : `seo-geo-accessibility-auditor`.

Inventorier toutes les routes publiées et langues, puis contrôler chaque gabarit, les pages particulières et les parcours interactifs. Distinguer vérifications exhaustives et échantillonnage. Examiner code, HTML généré et production si accessible ; annoncer les limites. Consigner date, révision/contexte, URLs, outils, états testés et contrôles non réalisables. Pas de score inventé ni de conclusion « complet » si des contrôles nécessaires restent indisponibles.

Ne pas lire ni modifier `todo.md` sans demande explicite. Ne pas transformer une absence d'accès ou de preuve en problème affirmé.

## 3. Corrections et vérification

Skill : `seo-geo-accessibility-fix`. Agent : `seo-geo-accessibility-fixer`.

Exécuter les corrections issues de l'audit demandé, dans son périmètre. Vérifier d'abord que le problème existe toujours dans le code. Une modification locale ne prouve ni déploiement ni résolution en production.

Continuer les tâches indépendantes lorsqu'une information manque. Documenter les blocages précis ; ne pas inventer horaires, identité, témoignages, accès ou secrets. Une demande de correction du dépôt n'autorise ni achat, ni publication, ni modification de comptes externes. Respecter les autorisations déjà données sans les redemander.

Une nouvelle passe d'audit peut vérifier les corrections sans les modifier. Ne pas lancer automatiquement des agents supplémentaires : utiliser le rôle demandé ou le skill dans la session courante selon les capacités du client.

## Documents de suivi

- `tasks.md` : document personnel du propriétaire, ignoré sauf demande explicite de sa part.
- `todo.md` : document personnel du propriétaire, ignoré sauf demande explicite de sa part.
- `../build/commands.md` : invocations et exemples en français.
