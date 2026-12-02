---
name: forge
description: Connect the optional Forge CMS or Forge form-delivery API to an Astro site.
---

# Forge workflow

Use this skill only when creating or changing a Forge connection, its authentication, environment variables, data mapping, form delivery, or rebuild behavior.

- Forge form delivery is a baseline integration: every site has a form. The form feature owns its fields, validation, UI, attachment limits, and messages.
- Forge CMS resources are optional. Blog, FAQ, and Reviews decide whether they use Forge and how their data is rendered or replaced.
- Read [cms.md](cms.md) for a CMS import and [forms.md](forms.md) for form delivery. Read only the relevant file.
- Keep data transport separate from page markup. Do not expose private credentials to browser code.
- Use the verified Forge contract or existing integration. Do not invent endpoints, fields, response shapes, or rebuild behavior.
