# Forge CMS imports

- Use Forge CMS only when the requested Blog, FAQ, or Reviews feature selects it as a source. It reuses the project's Forge token.
- Fetch CMS data during the build or on the server, never from browser code.
- Create environment variables only for the resources actually enabled by the project. Secrets belong in `.env` and deployment secrets, never in source or public client variables.
- Validate and normalize the remote response in the integration. The integration returns data or a clear failure; it does not render UI or decide a fallback.
- Blog, FAQ, and Reviews own source selection, fallback, route creation, and visible error behavior.
- A content change needs a rebuild trigger only when the project actually imports that resource at build time. Do not assume that a webhook exists or is provisioned.

## FAQ contract

When a FAQ feature is requested, fetch its published locale with:

```js
await fetch('https://forge.1344.fr/api/v1/faqs?locale=fr', {
  headers: {
    Authorization: 'Bearer <FORGE_TOKEN>',
    Accept: 'application/json',
  },
});
```

The response is a JSON array of FAQ objects with `id`, `question`, `slug`, `locale`, `answer`, `position`, and `published_at`.

- A valid non-empty list replaces the fallback list entirely; do not merge sources.
- A valid empty list uses the complete fallback list.
- A failed request or invalid response also uses the complete fallback list. Report the limitation during implementation or verification; never leave the FAQ section empty solely because Forge is unavailable.
