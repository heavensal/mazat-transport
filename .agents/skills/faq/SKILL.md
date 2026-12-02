---
name: faq
description: Create or change an optional Astro FAQ that uses Forge when available and its integrated fallback otherwise.
---

# FAQ workflow

- Build a FAQ only when the user requests one. Do not add a section, fetch, or FAQ structured data merely because Forge is available.
- Keep the fallback questions and answers in `Faq.astro`, beside the section that renders them. They must be real, publishable answers based on confirmed client facts.
- `Faq.astro` fetches Forge FAQs for the published locale using `../forge/cms.md` and selects one list: a valid non-empty Forge response, otherwise its complete fallback list. Never merge the lists.
- For multiple published languages, each locale owns its own fallback and independently selects its own Forge response. Read `../language/multilingual.md` only in that case.
- Render the selected list through one accessible native accordion using `details` and `summary`. It must work without JavaScript.
- If FAQ structured data is requested, the Technical SEO skill uses exactly the selected visible questions and answers.
