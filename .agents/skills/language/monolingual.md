# One published language

- Do not add an i18n library, dictionaries, translation keys, a locale prefix, or a language switcher.
- Write visible copy directly in the Astro component that displays it, in the published language.
- Use English names for internal views, components, JavaScript modules, and identifiers. Public route filenames and slugs use the published language.
- Keep confirmed company facts in `src/site/company.js`; do not duplicate them in components.
- Do not prepare an unpublished second language. Adding one later is a separate feature.
