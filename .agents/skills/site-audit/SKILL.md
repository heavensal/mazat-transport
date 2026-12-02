---
name: site-audit
description: Audit the finished Astro site across technical SEO, GEO, and accessibility, then create one evidence-based report for later fixes. Use only when the user explicitly requests a full final-site audit.
---

# Site audit

Use this workflow only after the requested site development is complete and the user explicitly asks for a complete audit. Read [the audit contract](references/audit-contract.md), then the three domain checklists it links.

Audit every indexable route, shared template, and relevant interactive journey through repository source and generated output. Check redirects, error routes, and intentional `noindex` pages separately for correct routing and exclusion. Do not modify website code, `tasks.md`, or `todo.md`; do not open localhost, a browser, a deployed page, or an external score tool.

Create `docs/audits/YYYY-MM-DD-site-audit.md` from the report template. Report only demonstrated issues, with evidence and a concrete verification criterion. That report is the input for the `site-audit-fix` workflow; ordinary requested site changes remain separate work.
