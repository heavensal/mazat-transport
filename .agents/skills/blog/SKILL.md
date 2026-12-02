---
name: blog
description: Create or change an optional static blog generated from Forge articles.
---

# Blog workflow

- Build a blog only when the user requests it. Otherwise create no blog route, navigation link, article fetch, or sitemap entry.
- Read [articles.md](articles.md) and `../forge/cms.md` before implementing a requested blog.
- A valid non-empty Forge article list generates one blog index and one static page per supplied slug. A valid empty list generates no blog pages.
- Use `src/pages/blog/index.astro` and `src/pages/blog/[slug].astro` for routes; use `src/views/blog/` and `src/views/article/` for their implementations.
- Preserve Forge slugs. Do not derive, translate, or silently change them.
- For a multilingual blog, read `../language/multilingual.md`. Do not implement same-article language switching until Forge supplies a verified translation relationship.
