# Forge articles

Fetch the requested locale during the static build:

```js
await fetch('https://forge.1344.fr/api/v1/articles?locale=fr', {
  headers: {
    Authorization: 'Bearer <FORGE_TOKEN>',
    Accept: 'application/json',
  },
});
```

The list contains published articles only. Each article supplies `id`, `title`, `slug`, `locale`, `description`, `published_at`, `cover_image_url` (or `null`), and `content_html`.

- Validate the response array, required text fields, locale, and unique slugs before generating routes.
- Forge may return the website's default-language articles when the requested locale has no published articles. Treat that as a source fallback, not as a translation: generate pages only for items whose returned `locale` matches the requested locale.
- A valid non-empty list of matching-locale articles creates `/blog/` and `/blog/<slug>/` for every article. An empty list, or a list containing only another locale's fallback, creates neither for that locale.
- Sort index cards by `published_at`, newest first. Do not invent a date when it is absent or invalid.
- A failed or invalid response is not an empty list: fail the build with a clear diagnostic, so an incomplete deployment cannot replace an existing blog.
- Forge is responsible for sanitizing published `content_html`. The site renders that already-sanitized public HTML without rewriting it; do not fetch or display article HTML from another source as though it had the same guarantee.
- Use the supplied cover image URL only when it is valid and display an alternative text strategy appropriate to its editorial context. Handle `null` without a broken image.
- `GET /api/v1/articles/:slug?locale=<locale>` returns the same article shape. A missing, draft, unpublished, or absent slug returns `404`; a requested locale without that article can return the default-language version and must be rejected when its returned `locale` does not match.
