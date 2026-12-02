# Languages and content reference

## One published language

- Write local interface and editorial copy directly in the component that
  renders it. Do not create translation keys or `content.js` files.
- Keep text easy to find: a home hero title belongs in its home hero component,
  not in an unrelated data module.
- A shared component owns text common to all uses. Pass page-specific copy from
  its private view component through props when needed.

## Multiple published languages

- Use translation keys in components and dictionaries by locale and view:
  `src/i18n/<locale>/<view>.json`.
- Use `shared.json` only for interface text genuinely shared across views.
- Decide published languages before writing content. Do not add a translation
  library or migrate existing content without an explicit request.
- Read the language workflow for locale-aware URLs and implementation details.

## External editorial content

- CMS articles, reviews and FAQs remain owned by their external source.
- Consume them through integrations; do not copy their content into local
  translation dictionaries.
- Translate the surrounding interface separately.
