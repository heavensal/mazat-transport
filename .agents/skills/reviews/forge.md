# Forge Reviews

- Choose Forge Reviews when the project wants CMS-managed reviews rather than Google Places.
- Fetch them through the Forge CMS contract at build time or on the server. Read `../forge/cms.md` and use only a verified reviews endpoint and response shape.
- A valid non-empty Forge list replaces the fallback list entirely. Never merge review sources inside the same cards.
- A missing, empty, failed, or invalid Forge response uses authentic client-supplied fallback reviews when available. Otherwise omit the public section.
- For multiple languages, select Forge or fallback reviews independently for each published locale. Do not translate reviews automatically.
