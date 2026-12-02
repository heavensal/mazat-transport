# Routes and views reference

## Routes and page views

- `src/pages/` defines public URLs through Astro file-based routing. Keep a
  route file small: route-specific data and rendering of its matching view.
- Public route names follow the published language. For example,
  `a-propos.astro` produces `/a-propos/`; `index.astro` produces `/`.
- `src/views/` contains page implementations using English folders such as
  `home`, `about` and `offers`.
- Each view has `Page.astro`, which assembles its sections, and a `components/`
  directory for components used only by that view.
- Use PascalCase for Astro components and camelCase for JavaScript modules.
  Never place private components under `src/pages/`.

## Private and shared components

- `src/views/<page>/components/` belongs to that view and is never imported by
  another view.
- `src/views/components/` holds UI reused by two or more views. Do not create a
  competing `src/components/` directory.
- When a private component becomes reusable, move its implementation to
  `src/views/components/` as part of the requested change and update imports.
- A private page section owns its title, introductory copy, spacing,
  configuration and surrounding links. It can import a shared implementation;
  do not copy the shared implementation into each view.
- Shared components never import private components or page views.

Example: `views/home/components/Offers.astro` imports
`views/components/Offers.astro`. The home section controls its local copy and
placement.

## Layouts

- `src/layouts/` holds document shells, beginning with `SiteLayout.astro`.
- The site layout owns `html`, `head`, `body`, metadata, global style imports,
  skip link and main content container. It assembles the shared navbar, a slot
  and shared footer.
- `Navbar.astro` and `Footer.astro` remain in `src/views/components/`: they are
  UI, not document shells.
- Apply the document layout once per route. Add another layout only for a
  genuinely different requested shell.
