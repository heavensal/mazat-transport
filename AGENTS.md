# Mazat Transports & Déménagement — agent router

## Work one feature at a time

- Implement only the feature currently requested by the user.
- When that feature is complete, report the result and ask which feature to handle next. Do not start the next one autonomously.
- Read only the documents required by the current feature. Do not load rules, skills, source files, history, or client material speculatively.
- Preserve existing code and structure unless the request explicitly includes a migration.

## Read the smallest relevant source of truth

| Current task                                                                              | Read before acting                      |
| ----------------------------------------------------------------------------------------- | --------------------------------------- |
| Create, move, or organize source files                                                    | `docs/project-structure.md`             |
| Build or change an interface                                                              | `DESIGN.md`                             |
| Add, remove, or migrate a published language; translate content; change locale-aware URLs | `.agents/skills/language/SKILL.md`      |
| Create or change a blog or article route                                                  | `.agents/skills/blog/SKILL.md`          |
| Create or change a FAQ                                                                    | `.agents/skills/faq/SKILL.md`           |
| Create or change reviews                                                                  | `.agents/skills/reviews/SKILL.md`       |
| Change a Forge CMS import, form delivery, variables, authentication, or rebuild           | `.agents/skills/forge/SKILL.md`         |
| Change metadata, indexing, sitemap, or structured data                                    | `.agents/skills/technical-seo/SKILL.md` |
| Perform a dedicated accessibility audit or complex interaction change                     | `.agents/skills/accessibility/SKILL.md` |
| Perform a dedicated GEO request or audit                                                  | `.agents/skills/geo/SKILL.md`           |
| User sends `/build`                                                                       | `.agents/skills/build/SKILL.md`         |

Use the documented skill only when its subject is part of the request. Read linked reference files only when the selected skill requires them.

## Always preserve these project rules

- Public copy is French. Do not add languages, translation infrastructure, or localized routes unless explicitly requested.
- New source uses `.astro`, `.js`, and `.json`. Do not introduce TypeScript. Existing TypeScript remains until an explicit migration is requested.
- Do not invent client facts, testimonials, ratings, prices, contact details, legal information, or external-service behavior. Report missing publishable information to the user without adding it to a tracking file.
- Do not read, modify, check, or mention `tasks.md` unless the user explicitly asks about that file. It is the owner's personal checklist, not agent context or a delivery backlog.
- Do not read, modify, check, or mention `todo.md` unless the user explicitly asks about that file. It is the owner's personal action list, not agent context or a delivery backlog.
- Keep client API credentials and confidential documents out of browser code and public assets.
- Do not run SEO, GEO, or accessibility optimisation while building ordinary content or interface work. Run it only after an explicit request for an audit or optimisation of a named page or the site. That later pass may improve media formats, alternatives, contrast, semantics, metadata, performance, and robot policies.
- For SEO, GEO, or accessibility work, use the user's stated observations and inspect the repository only. Do not open localhost or a browser to judge the page. An explicit optimisation request follows two phases: audit first, then implement the relevant corrections.

## Project operations

- Start a development server only when requested, using `astro dev --background`.
- Manage that server with `astro dev status`, `astro dev logs`, and `astro dev stop`.
- Do not deploy, publish, send a request, or claim that a quote was received unless the user explicitly authorizes it and the relevant integration confirms it.

## Current scope

Mazat Transports & Déménagement is currently a French-only brochure site. Blog and English export remain P2. Production reception, administration, PDF quotes, and legal completion must be verified in the current integration before they are presented as available services.
