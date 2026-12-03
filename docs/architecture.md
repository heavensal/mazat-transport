# Architecture rules

Read this short rule before placing a new source file. Read
`project-structure.md` only for an explicit migration, a structural exception,
or a decision that this rule does not answer.

## Core placement

- `src/pages/` defines public URLs. Keep route files small: route data and the
  matching view only.
- `src/views/<view>/` implements one page pattern. `Page.astro` assembles that
  view; `components/` contains components used only by that view.
- `src/views/components/` contains UI shared by two or more views. A private
  view component must not be imported by another view.
- `src/layouts/` contains document shells, not ordinary UI. `SiteLayout.astro`
  owns the document structure and composes shared navigation and footer.
- `src/integrations/` contains external API access, authentication, response
  validation and mapping. It never contains markup or browser DOM code.
- `src/lib/` contains reusable local logic with no markup and no external API
  request. Keep short, component-only JavaScript in its `.astro` component.
- `src/site/company.js` is the single source for confirmed, stable company
  facts. Do not duplicate or guess those facts.

## Source and presentation

- Use `.astro`, `.js` and `.json`; do not add TypeScript.
- Put public text in the component that renders it on a one-language site. Do
  not create translation keys unless multiple published languages are requested.
- A route owns URL generation. An integration may return a CMS slug but never
  creates Astro routes itself.
- Views present data; integrations fetch it. Keep this boundary in both
  directions.

## Media and styles

- Store private view media under `src/assets/images/<view>/` or
  `src/assets/videos/<view>/`, using the English view name. Use `shared/` only
  for assets reused across views.
- Use `public/` only for files that need an unchanged stable URL. It is public,
  not a place for confidential material.
- Build interfaces primarily with Tailwind classes. `src/styles/global.css`
  holds the theme and truly global rules; component-scoped CSS is an exception.

## Decision rule

Create only the files the requested feature needs. Preserve the current
structure unless the user explicitly requests a migration. For dynamic CMS
routes, multilingual architecture, or a move of existing source files, read
`project-structure.md` before acting.
