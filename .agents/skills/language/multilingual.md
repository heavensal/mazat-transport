# Multiple published languages

## Decisions before implementation

- Confirm every published locale and the default locale.
- Confirm whether the site is new or whether existing URLs must be migrated. Never rename published URLs silently.
- Confirm the localized URL convention: default language at the root, additional languages under a locale prefix, unless the user specifies another approach.

## Content and routes

- Keep internal view, component, JavaScript, and identifier names in English. Public route filenames and slugs use the language of the public page.
- Keep reusable page components. Use translation keys for visible text, labels, errors, alternative text, page metadata, and accessible names.
- Store dictionaries by locale and view: `src/i18n/<locale>/<view>.json`. Use `shared.json` only for genuine shared interface copy.
- Keep business facts in `src/site/company.js`. Localize their formatting, not their underlying value.
- Every configured language must have every required key. Do not silently fall back to another language or display a key.
- Add a language switcher with normal links, native language names, an accessible current state, and only links to existing equivalent translations.

## External content and validation

- Do not copy Forge-managed articles, FAQs, or reviews into local dictionaries. Request the actual published locale through the relevant integration and report missing translations. Same-article links require a verified Forge translation relationship.
- Ask the Technical SEO skill to implement and verify `lang`, canonical URLs, sitemap entries, localized metadata, and hreflang.
- Verify route uniqueness, current-locale internal links, longer translated layouts, localized dates/numbers/currencies, and the switcher on mobile and desktop.
