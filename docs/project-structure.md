# Project structure

## Structure to follow

This document records the agreed target structure for Astro brochure websites. It is not a description of every existing file and does not authorize reorganizing an existing project. Apply it to new work; request a separate migration before moving existing files.

### Source language

- Use Astro components (`.astro`), JavaScript modules (`.js`), and JSON files (`.json`). Do not create TypeScript source files in a project following this structure.
- Do not add TypeScript annotations, interfaces, or type-only files. Keep component props, local data, and integration results understandable through clear names, small modules, and runtime validation where external data is involved.
- Existing TypeScript files require an explicit migration request before conversion. This convention does not authorize a repository-wide rewrite.

### Verification

- Every project provides package commands for `build`, `format`, and `lint`. They are baseline checks, not optional maintenance work.
- `build` generates the site and catches route, import, and rendering failures.
- `format` applies the agreed source formatting. `lint` checks code-quality rules. Configure both for Astro and JavaScript; do not add TypeScript-only tooling.
- SEO, accessibility, and GEO are separate verification workflows. They inspect the generated site and the relevant user journeys, record evidence and limitations, and create or update concrete findings when needed.
- Do not claim a full SEO, accessibility, or GEO result solely because `build`, `format`, or `lint` succeeds.
- Keep automated checks close to the project root through package commands. Add dedicated test files only when the site has behavior worth testing, such as form logic or an external-data transformation.

### Project checklists

- `tasks.md` is a French reusable guide for the user. It is outside agent context: do not read, modify, check, or mention it unless the user explicitly asks about `tasks.md`.
- `todo.md` is a French, site-specific list of actions and blockers for the user. It is outside agent context: do not read, modify, check, or mention it unless the user explicitly asks about `todo.md`.

### Styles and design

- `src/styles/global.css` is the single global style entry point. It imports Tailwind and contains only the theme and rules that must apply across the site.
- Build interfaces primarily with Tailwind utility classes in Astro components. Do not create page-level CSS files or a parallel utility system.
- `DESIGN.md` is the design reference for colors, typography, spacing, responsive behavior, and component appearance. Read the relevant part before implementing a new interface or visual system.
- Add component-scoped CSS only when Tailwind cannot express a necessary rule clearly, such as a browser pseudo-element, a complex selector, or an animation detail. Keep it next to the component and do not use it to replace normal Tailwind layout classes.

### Routes and page views

- `src/pages/` defines public URLs through Astro's file-based routing. Keep these files small: route-specific data and rendering of the corresponding view.
- Public route names follow the page language: `a-propos.astro` produces `/a-propos/`. `index.astro` produces `/`.
- `src/views/` contains page implementations. Use English folder names such as `home`, `about`, and `offers`.
- Each view has a `Page.astro` that assembles its sections and a `components/` directory for its private components.
- Use PascalCase for Astro component filenames, including `Page.astro`, `Hero.astro`, and `Offers.astro`. Use camelCase for JavaScript module filenames.
- Do not place private components under `src/pages/`: Astro would treat eligible component files there as routes.

### Private and shared components

- `src/views/<page>/components/` belongs to that view. Never import its components from another view.
- `src/views/components/` holds reusable interface components shared across views. Do not create a competing `src/components/` directory in a new project using this convention.
- When a private component becomes needed by another view, move the reusable implementation to `src/views/components/` as part of the requested change. Update its existing imports.
- A view-specific section imports the shared implementation and owns the local title, introduction, spacing, configuration, and surrounding links. Do not copy the shared implementation into each view.
- Example: `views/home/components/Offers.astro` imports `views/components/Offers.astro`. The home section controls how the offers are presented on the homepage.
- Shared components must not import private view components or page views.
- Keep JavaScript that serves only one component inside that component's `.astro` file, in a normal `<script>` block. Extract a `.js` module only when the logic is shared, substantially complex, or independently testable; put reusable non-UI logic in `src/lib/`.

These boundaries are project conventions, not restrictions enforced by Astro. Agents must preserve them.

### Layouts

- `src/layouts/` contains page shells, starting with `SiteLayout.astro`.
- The site layout owns the document structure (`html`, `head`, `body`), page metadata, global style imports, skip link, and main content container.
- It assembles `Navbar`, the page content through a slot, and `Footer`.
- `Navbar.astro` and `Footer.astro` belong in `src/views/components/`, not `src/layouts/`. They are shared interface components, not page shells.
- Apply the document layout once per route. Page views contain page content, not another HTML document or another main landmark.
- Add a second layout only when a requested page genuinely needs a different shell. Do not create speculative `BaseLayout`, `MainLayout`, and `DefaultLayout` layers.

### External integrations

- Keep external API access in one directory: `src/integrations/`. Group files by provider, then by resource when needed, for example `forge/articles.js`.
- Integration modules handle requests, authentication, response validation, and mapping external data into usable application data. They contain no page markup, styling, or DOM manipulation.
- Reuse the provider's connection code rather than duplicating it for each resource. Create only the integrations required by the requested features.
- Views and components consume the returned data and control its presentation. Integration modules must not import views or UI components.
- Specify whether each integration runs at build time, on the server, or in the browser. Sharing a directory does not make server-only modules safe to import into browser scripts. Keep private API credentials out of client code.
- Route files own URL generation. An integration can return an article's CMS slug, but it does not create Astro pages and views do not register URLs.
- For a static blog, `src/pages/blog/[slug].astro` uses `getStaticPaths()` to obtain articles from the integration, map their slugs to routes, and pass each article to `src/views/article/Page.astro`. One route template generates multiple article URLs; do not write a source file or view folder per article.
- Preserve published CMS slugs and translation relationships. Validate route parameters and reject duplicate or invalid paths rather than silently inventing replacement URLs.

Example data flow for a requested static blog:

```text
External CMS
  → integrations/forge/articles.js     # Fetch and validate article data
  → pages/blog/[slug].astro            # Generate URLs and pass article data
  → views/article/Page.astro           # Compose the article page
  → views/article/components/          # Render its sections
```

An API does not necessarily produce routes. Data used inside an existing page follows the same integration/presentation separation without adding route files. Provider-specific contracts and failure policies belong in that integration's documentation, not in this structure guide.

### Text and languages

- For a monolingual site, write local interface and editorial text directly in the component that displays it, in the site's language. Do not introduce translation keys or extract page copy into `content.js` files.
- Keep text easy to locate: edit the home hero title in `src/views/home/components/Hero.astro`, not in an unrelated data file. `Page.astro` assembles sections; each section owns its visible copy.
- A shared component owns text common to all its uses. Pass page-specific text from the private view component through props when needed.
- For a multilingual site, use translation keys in components and dictionaries organized by locale and view: `src/i18n/<locale>/<view>.json`. Use `shared.json` only for interface text genuinely shared across views. Do not mix language variants directly into component markup.
- Decide the published languages before writing content. Do not add a translation library or migrate an existing site unless the feature explicitly requires it.
- External editorial content remains owned by its source. Consume it through integrations; do not copy CMS articles, reviews, or FAQs into local translation dictionaries. Translate the surrounding interface separately.

### Company information

- Store confirmed, stable company facts in one module: `src/site/company.js`.
- It may contain the legal and display name, contacts, address, opening hours, social profiles, public business links, and legal identifiers when confirmed.
- Shared components, forms, metadata, and structured data import this module instead of duplicating the same fact.
- Navigation is not company information. Keep menu and footer navigation with the shared navigation components that render it.
- Do not add missing or guessed facts to this file. Ask the user for missing information when it becomes necessary.

### Utilities

- `src/lib/` contains reusable local logic with no markup and no direct external API request: validation, calculations, formatting, or client-side file handling are typical examples.
- Create a utility only when its logic is shared, sufficiently complex, or worth testing independently. Keep short component-specific code in its `.astro` component instead.
- Utilities do not import views or components. API access belongs in `src/integrations/`, even when its result is later formatted by a utility.

### Images and videos

- Store page-specific media by view: `src/assets/images/<view>/` and `src/assets/videos/<view>/`. Match the English view folder name, not the literal public URL: `/` maps to `home`, `/a-propos/` maps to `about`.
- Example: the home hero imports `src/assets/images/home/abc.jpeg`.
- Use `src/assets/images/shared/` and `src/assets/videos/shared/` for media reused across views. Do not duplicate a file for each page or import another view's private media.
- Dynamic pages share a view folder: article media belongs under `article/`, with optional article-specific subfolders when needed. Do not create folders for every possible URL in advance.
- Import assets from components. Images can use Astro's image processing; placing videos in `assets/` does not automatically compress or transcode them.
- Use `public/` for files that require stable public paths or must be served unchanged, such as favicons and downloadable documents. Neither location protects confidential files.
- Create media folders only when they contain resources needed by the project.

### Other folders

- `src/assets/`: assets imported by source code, including images that can use Astro's asset processing.
- `src/styles/`: global styles. Keep styles specific to a component with that component when practical.
- `public/`: files served unchanged at public URLs, such as favicons. Never place confidential files here.
- `node_modules/`, `.astro/`, and `dist/` are tool-managed directories, not locations for authored source code.
- Translation dictionary and test folders still need placement decisions. Do not create either as empty scaffolding. Propose the relevant location when the need arises.

Create only the pages and components the project needs. The tree below illustrates placement; it is not a mandatory feature list. Language routing beyond the examples still needs a separate decision for a multilingual project.

## Project tree

```text
project/
├── public/
│   └── favicon.svg
├── src/
│   ├── pages/                      # Public routes, named in the page language
│   │   ├── index.astro             # /
│   │   ├── a-propos.astro          # /a-propos/
│   │   ├── formules.astro          # /formules/
│   │   └── blog/                   # Only when a blog is requested
│   │       └── [slug].astro        # One generated URL per published article
│   ├── integrations/              # External API access, no presentation
│   │   └── forge/                 # Example provider, only if used
│   │       └── articles.js
│   ├── site/
│   │   └── company.js              # Confirmed stable company facts
│   ├── lib/                        # Reusable local logic, no markup or API access
│   ├── layouts/
│   │   └── SiteLayout.astro        # Shared document shell
│   ├── views/
│   │   ├── components/             # Shared interface implementations
│   │   │   ├── Navbar.astro
│   │   │   ├── Footer.astro
│   │   │   └── Offers.astro
│   │   ├── home/
│   │   │   ├── Page.astro
│   │   │   └── components/         # Used only by the home view
│   │   │       ├── Hero.astro
│   │   │       └── Offers.astro    # Imports the shared Offers component
│   │   ├── about/
│   │   │   ├── Page.astro
│   │   │   └── components/
│   │   │       └── Team.astro
│   │   ├── article/                # Shared page template for blog articles
│   │   │   ├── Page.astro
│   │   │   └── components/
│   │   │       └── ArticleBody.astro
│   │   └── offers/
│   │       ├── Page.astro
│   │       └── components/
│   │           └── Offers.astro    # Imports the shared Offers component
│   ├── assets/
│   │   ├── images/
│   │   │   ├── home/
│   │   │   │   └── abc.jpeg        # Home hero image
│   │   │   ├── about/
│   │   │   └── shared/            # Images reused across views
│   │   └── videos/
│   │       ├── home/
│   │       └── shared/            # Videos reused across views
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── jsconfig.json                    # Optional editor configuration
```
