# Final site-audit contract

Read this file only for an explicit full-site audit.

## Scope

- Inspect every indexable route, every distinct layout/view pattern, shared navigation and footer, and each relevant form or interactive component. Check redirects, error routes and intentional `noindex` pages separately; they are not SEO-audit content targets.
- Use repository source and generated `dist/` HTML. Run the existing local build and relevant repository checks when they help establish evidence.
- Do not use localhost, a browser, a deployed page, or a third-party score tool. State these limits in the report.
- `tasks.md` and `todo.md` are owner-only documents. Do not read or modify them.

## Domains

Read all three checklists for this full audit:

- [Technical SEO](seo.md): metadata, canonical URLs, indexability, robots, sitemap, links, social metadata, JSON-LD and visible HTML content.
- [Accessibility](accessibility.md): semantic structure, headings, names, labels, keyboard/focus implementation, form errors, images and motion.
- [GEO](geo.md): source-backed company information, concise citable answers, AI crawler policy when requested, and separation from SEO.

## Evidence and priority

Every finding must include a severity, domain, route or source location, reproducible evidence, user consequence, proposed correction, and verification criterion.

- `P0`: publishing, indexing, critical user journey, or legal exposure is blocked.
- `P1`: significant discoverability, accessibility, or trust issue.
- `P2`: meaningful quality improvement without an immediate blocker.
- `P3`: optional improvement.

Do not invent scores, production behavior, ranking, citations, legal compliance, or visual results that require a browser. Do not list a missing feature as a defect unless it is required by the project or a stated goal.

## Report

Create `docs/audits/YYYY-MM-DD-site-audit.md` only after the user explicitly requests this audit. Use [the report template](report-template.md). Keep it factual and short enough to drive the later correction pass.
