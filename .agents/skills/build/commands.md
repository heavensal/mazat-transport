# Commandes de fonctionnalités

Les messages `/build-*` sélectionnent un seul workflow de fonctionnalité. Ce ne sont pas des commandes terminal : ils ne compilent pas, ne déploient pas et ne démarrent pas une autre fonctionnalité.

L’assistant demande si une fonctionnalité est souhaitée. L’utilisateur la confirme avec la commande correspondante et son périmètre.

```text
Assistant : Veux-tu une FAQ sur ce site ?
Utilisateur : /build-faq Ajoute une FAQ sous les services.
```

## Sélection de la fonctionnalité

| Commande               | Fonctionnalité sélectionnée | Suite du workflow                                                                        |
| ---------------------- | --------------------------- | ---------------------------------------------------------------------------------------- |
| `/build-faq`           | FAQ                         | Utilise le skill FAQ et son fallback Forge.                                              |
| `/build-reviews`       | Avis                        | Demande ou utilise la source choisie : Google Places, Forge ou avis locaux authentiques. |
| `/build-blog`          | Blog                        | Utilise les articles Forge statiques uniquement lorsqu’un blog est demandé.              |
| `/build-forge`         | Forge                       | Modifie l’envoi de formulaire ou une connexion CMS Forge.                                |
| `/build-language`      | Langues                     | Ajoute ou migre des langues publiées, traductions ou URLs localisées.                    |
| `/build-seo`           | SEO technique               | Audite le périmètre demandé, puis réalise ses corrections.                               |
| `/build-accessibility` | Accessibilité               | Audite le périmètre demandé, puis réalise ses corrections.                               |
| `/build-geo`           | GEO                         | Audite le périmètre demandé, puis réalise ses corrections.                               |

Chaque workflow réalise son périmètre, restitue le résultat, puis demande quelle fonctionnalité traiter ensuite.

Pour SEO, GEO et accessibilité, le constat de l’utilisateur sert de point de départ : l’assistant inspecte le dépôt, sans ouvrir localhost ni navigateur. Une commande d’optimisation passe d’abord par un audit ciblé, puis applique les corrections trouvées.

## Commandes terminal

Les commandes terminal restent distinctes de ces sélecteurs. Par exemple, `pnpm run build` génère le site, tandis que `/build-faq` sélectionne le workflow FAQ.
