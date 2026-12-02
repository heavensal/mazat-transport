# Astro brochure website

Reusable starting point for a static Astro brochure website.

## Requirements

- Node.js version required by `package.json`
- pnpm

## Quick start

```sh
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev -- --background
```

The development server runs in the background. Open the site through the local URL shown by Astro.

## Commands

| Command                          | Purpose                                                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Install exactly the dependencies recorded in the lockfile. Use after cloning or pulling dependency changes. |
| `pnpm dev -- --background`       | Start the Astro development server in the background.                                                       |
| `pnpm exec astro dev status`     | Check whether the background server is running.                                                             |
| `pnpm exec astro dev logs`       | Read the development-server logs.                                                                           |
| `pnpm exec astro dev stop`       | Stop the background development server.                                                                     |
| `pnpm build`                     | Generate the production site in `dist/`.                                                                    |
| `pnpm preview`                   | Serve the last production build locally. Run `pnpm build` first.                                            |
| `pnpm test`                      | Run the repository's generated-site checks.                                                                 |
| `pnpm test:quote`                | Run the quote-form logic tests, when that feature is present.                                               |
| `pnpm lint`                      | Check JavaScript and Astro source for likely code errors and unused variables.                              |
| `pnpm format`                    | Format the repository with Prettier. This changes files.                                                    |
| `pnpm format:check`              | Check formatting without changing files.                                                                    |
| `pnpm assets:brand`              | Regenerate favicons and social images from the approved brand asset, when configured.                       |
| `pnpm run`                       | List every command available in this project.                                                               |

## Environment variables

Copy `.env.example` to `.env` for local development. Never commit `.env` or a real secret.

- `SITE_URL`: public canonical origin, without a path.
- Browser-visible keys must be restricted at their provider by origin and API scope.
- Private tokens stay in GitHub Actions secrets or the deployment provider's secret store.
- A token intentionally exposed to browser code must be narrowly scoped for that single use; it is not private.

After a variable change, restart the development server or create a new build.

## Project map

- `src/pages/`: public Astro routes only.
- `src/views/`: page views and their private components.
- `src/views/components/`: interface components shared by multiple views.
- `src/layouts/`: document shells.
- `src/integrations/`: external API access, grouped by provider.
- `src/lib/`: reusable local logic without markup or API access.
- `src/site/`: stable company facts, publication settings and page metadata.
- `src/assets/`: imported images and videos.
- `public/`: files served unchanged at stable URLs.

Read [the architecture rules](docs/architecture.md) before placing new source files. Read [the detailed architecture reference](docs/project-structure.md) only for a structural migration or an exception the short rule does not answer.

## Working with the project

- [AGENTS.md](AGENTS.md) routes an AI to the smallest relevant rule or workflow.
- [DESIGN.md](DESIGN.md) defines the visual system.
- [tasks.md](tasks.md) is the reusable French completion checklist for the site owner. It is not agent context unless the owner explicitly requests it.
- [todo.md](todo.md) is the short French list of project-specific actions and blockers. It is not agent context unless the owner explicitly requests it.
- `docs/client-brief.md` is client-specific input; read it only when the current feature needs client facts.

## Deployment

The included GitHub Actions workflow builds and deploys the `main` branch to GitHub Pages. It does not run formatting, linting or tests: run those locally when you want to verify your work before a commit. Configure repository secrets and variables before deployment, then verify the production domain, HTTPS, `robots.txt`, sitemap and contact flows after the first release.

## Keep this README generic

Do not put client names, legal facts, API payloads, price grids, credentials, feature decisions or active project todos here. Put those in the relevant view, integration, client brief, `todo.md` or feature skill instead.
