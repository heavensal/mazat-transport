# Media and styles reference

## Styles

- `src/styles/global.css` is the single global style entry point. It imports
  Tailwind and holds the theme and genuinely global rules.
- Build interfaces primarily with Tailwind utilities. Read `DESIGN.md` before
  creating a new visual system.
- Use component-scoped CSS only for a pseudo-element, complex selector or
  behavior Tailwind cannot express clearly. It supplements, not replaces,
  ordinary utility classes.

## Images and videos

- Store view-specific media in `src/assets/images/<view>/` and
  `src/assets/videos/<view>/`, using the English view name. For example, the
  home hero belongs under `images/home/`.
- Use `shared/` only for media reused across views. Do not duplicate a file for
  each page or import another view's private media.
- Dynamic pages share a view folder; create article-specific subfolders only
  for media that actually exists.
- Import assets from components to use Astro processing where applicable.
  Videos in `assets/` are not automatically compressed or transcoded.
- `public/` is only for files that need stable, unchanged public URLs, such as
  favicons or downloads. It never protects confidential material.

## Project tree

```text
src/
├── pages/                    # Public routes
├── views/
│   ├── components/           # Shared UI
│   └── <view>/components/    # Private view UI
├── layouts/                  # Document shells
├── integrations/             # External APIs
├── site/company.js           # Confirmed company facts
├── lib/                      # Reusable local logic
├── assets/images/<view>/     # Imported images by view
├── assets/videos/<view>/     # Imported videos by view
└── styles/global.css         # Theme and global styles
```

Tool-managed `node_modules/`, `.astro/` and `dist/` never hold authored source.
Create media, translation and test folders only when the project needs them.
