# Foundation reference

## Source language

- Use Astro components (`.astro`), JavaScript modules (`.js`) and JSON files
  (`.json`). Do not create TypeScript source files.
- Do not add TypeScript annotations, interfaces or type-only files. Use clear
  names, small modules and runtime validation for external data.
- Existing TypeScript requires an explicit migration request before conversion.

## Verification

- Projects provide package commands for `build`, `format` and `lint`.
- `build` catches route, import and rendering failures. `format` applies source
  formatting. `lint` checks JavaScript and Astro quality rules.
- These local checks do not prove SEO, accessibility or GEO quality. The final
  audit is a separate explicit workflow.
- Add tests only when behavior merits them, such as form logic or external-data
  transformations. Do not create empty test scaffolding.

## Owner documents

- `tasks.md` and `todo.md` are French owner documents. They are outside agent
  context unless the user explicitly asks about the exact file.

## Utilities

- `src/lib/` holds reusable local logic with no markup and no direct external
  API request: validation, calculations, formatting or client-side file
  handling.
- Create a utility only when the logic is shared, complex or worth testing.
  Keep short component-only JavaScript in its `.astro` component.
- Utilities never import views or components. API access belongs in
  `src/integrations/`.
