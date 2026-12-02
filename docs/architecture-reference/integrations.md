# Integrations reference

## External APIs

- Keep external access in `src/integrations/`, grouped by provider and then by
  resource, for example `forge/articles.js`.
- Integration modules own requests, authentication, response validation and
  mapping. They contain no markup, styling or browser DOM code.
- Views and components present returned data. Integrations never import views
  or UI components.
- State whether an integration runs at build time, on the server or in the
  browser. A shared directory does not make server-only code browser-safe.
- Keep private credentials out of browser code. Reuse provider connection logic
  rather than duplicating it for each resource.
- Provider-specific contracts, fallbacks and failure policies belong in the
  relevant feature or integration documentation, not in this general reference.

## Dynamic CMS routes

- Routes own URL generation. An integration may return a CMS slug but does not
  create Astro pages.
- A static article route such as `src/pages/blog/[slug].astro` uses
  `getStaticPaths()` to obtain articles, map slugs to URLs and pass each item to
  `src/views/article/Page.astro`.
- Preserve published CMS slugs and translation relationships. Reject invalid or
  duplicate paths instead of inventing replacements.

```text
External CMS
  → integrations/forge/articles.js
  → pages/blog/[slug].astro
  → views/article/Page.astro
  → views/article/components/
```

## Company information

- `src/site/company.js` is the source for confirmed, stable company facts:
  legal/display names, contacts, address, opening hours, public profiles and
  legal identifiers.
- Shared components, forms, metadata and structured data import it rather than
  duplicate facts.
- Navigation remains with the components that render it. Never add guessed or
  missing facts to the company module.
