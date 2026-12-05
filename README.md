# brain2heart.org

The website for **brain2heart**, a student-led nonprofit that spreads health and medical awareness and connects students to free mentorship, chapters, and healthcare opportunities.

## Stack

- [Astro](https://astro.build/) with MDX and React components
- [Keystatic](https://keystatic.com/) for editing pages, events, team members, chapters, and FAQs
- Deployed on Vercel through its Git integration

## Local development

Requires Node.js `>=22.23.4`.

```bash
npm ci
npm run cms
```

Open <http://localhost:4321>. For the local CMS, set `PUBLIC_KEYSTATIC_LOCAL=1` in `.env`, then open <http://localhost:4321/keystatic>.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro dev server |
| `npm run cms` | Start the dev server for CMS work |
| `npm run build` | Build the production site |
| `npm run preview` | Preview the production build locally |

Use `PUBLIC_KEYSTATIC_LOCAL=0 npm run build` to check the production-equivalent build that Vercel runs.

## Content

- Pages: `src/content/pages/*.mdx`
- Event listings and details: `src/content/events/*.yaml`
- Team, chapters, FAQs, and fixed page settings: `src/content/`
- Keystatic field definitions: `keystatic.config.ts`

Each event can include a Markdown **Event details** field, which renders at `/events/<slug>/`.

## Deployment

Pushing to `main` triggers the Vercel deployment. Public pages are prerendered; `/keystatic` and `/api/keystatic` run on demand.

See [AGENTS.md](AGENTS.md) for the full project structure, CMS configuration, and deployment constraints.

## Links

- Website: <https://brain2heart.org>
- Events: <https://brain2heart.org/events/>
- Sitemap: <https://brain2heart.org/sitemap-index.xml>
