# AGENTS.md

## What this project is

brain2heart.org: an Astro site with a Keystatic CMS, deployed as one Vercel
project.

- Public site: `src/pages/index.astro` and `src/pages/[slug].astro`.
- Deploy: Vercel via its Git integration. `npm run build` emits a Vercel Build
  Output through `@astrojs/vercel`, with `/keystatic` and `/api/keystatic` as
  serverless routes. GitHub Pages is retired.
- Public pages are prerendered; the Keystatic admin and API run on demand.
- Design: soft pink/blush/stone palette, Cormorant display type, Outfit body
  type, circular photos. Preserve it unless the task explicitly asks otherwise.

## Commands

```bash
npm ci                 # install from package-lock.json
npm run cms            # astro dev --host 0.0.0.0; admin at /keystatic/
npm run dev            # same dev server, without implying CMS work
PUBLIC_KEYSTATIC_LOCAL=0 npm run build  # production-equivalent Vercel build
npm run preview        # local preview; does not emulate Vercel routing
```

`npm run build` uses the local Keystatic storage if `.env` sets
`PUBLIC_KEYSTATIC_LOCAL=1`. Override it with `PUBLIC_KEYSTATIC_LOCAL=0` when
checking the build that Vercel will produce.

There is no test suite. `npm run build` is the main automated check.

## Local Keystatic

Keystatic is configured in `keystatic.config.ts`.

- The admin is mounted in every build. Local development can use the
  filesystem by setting `PUBLIC_KEYSTATIC_LOCAL=1` in the untracked `.env`;
  never commit that file.
- On Vercel, leave `PUBLIC_KEYSTATIC_LOCAL` unset so storage is GitHub
  (`jayjxon/brain2heart.org` by default, overridable with
  `PUBLIC_KEYSTATIC_GITHUB_REPO`). Saves become commits.
- GitHub App sign-in is not configured in this repository yet. It requires a
  GitHub App installed on the repository/org and these Vercel environment
  variables:
  `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
  `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
  Editors need GitHub accounts with write access to the repository. Never put
  these values in source or commit them.
- The GitHub App callback URL must be
  `https://<your-Vercel-domain>/api/keystatic/github/oauth/callback`.
- Do not reintroduce Pages CMS, Keystatic Cloud or the GitHub Pages workflow.

Vercel project settings:

- Import the GitHub repo as an Astro project; keep the default build command
  `npm run build`. The adapter writes `.vercel/output`; do not set a custom
  output directory.
- Add the four Keystatic variables above to Production (and Preview if you use
  preview deployments). Do not add `PUBLIC_KEYSTATIC_LOCAL`.
- Add `brain2heart.org` and `www.brain2heart.org` in Vercel, then follow its
  DNS instructions. Vercel can use records at an external DNS provider; moving
  nameservers is not required.
- Vercel Hobby is limited to personal/non-commercial use under Vercel's terms;
  use Pro if the organisation's use does not fit that definition.

Admin routes:

- Dashboard: `/keystatic`
- Page editors: `/keystatic/singleton/home`, `/about`, `/mentorship`,
  `/chapters`, `/join`, `/partner`
- Fixed page editors: `/keystatic/singleton/meetPage`, `/faqPage`,
  `/contactPage`, `/donatePage`, `/eventsPage`
- Collections: `/keystatic/collection/team`, `/chapters`, `/faqs`, `/events`
- Entry editors: `/keystatic/collection/<collection>/item/<slug>`

## Content and component structure

- Page bodies: `src/content/pages/*.mdx`.
  Frontmatter needs `title` and `description`; `src/content.config.ts` is the
  Astro content schema. `home.mdx` renders at `/`; the rest render through
  `[slug].astro`.
- Fixed pages: `src/content/fixed-pages/*.yaml`.
- Team and chapters: `src/content/team/*.yaml`, `src/content/chapters/*.yaml`.
- FAQs: `src/content/faqs/*/index.mdx`.
- Events: `src/content/events/*.yaml`. The April Jeopardy fundraiser is kept
  as a past event. Each event's optional **Event details** field (Markdown)
  renders at `/events/<slug>/`.
- Keystatic fields for every page/collection live in `keystatic.config.ts`.
- MDX content components are defined in `src/lib/content-components.ts`, mapped
  to Astro in `src/components/mdx.ts`, and implemented under
  `src/components/blocks/` and `src/components/content/`.
- Images use `public/assets/photos` and `/assets/photos/...` paths. Use the
  Keystatic image fields; do not hotlink external images. Render content photos
  with `src/components/Photo.astro`: it maps those paths through
  `src/lib/photos.ts` to Astro's `<Image>`, so the build emits hashed,
  immutably cached copies under `/_astro/`. A plain `<img>` loses that cache.
- Photos owned by a **collection** entry (team, chapters) live in a per-entry
  folder, `public/assets/photos/<entry-slug>/<file>`, and the field value is
  `/assets/photos/<entry-slug>/<file>`. Keystatic's image field always appends
  the entry slug to its `directory` (`directory/<slug>/<file>`); a flat file
  there cannot be loaded by the editor. Photos used by page MDX or singletons
  have no entry slug, so they stay flat: `public/assets/photos/<file>` with
  `/assets/photos/<file>`.
- SEO metadata lives in `src/layouts/BaseLayout.astro` (canonical, Open Graph,
  Twitter, Organization/WebSite JSON-LD). Page-specific JSON-LD is passed via
  the `jsonLd` prop. `@astrojs/sitemap` generates `sitemap-index.xml`;
  `public/robots.txt` points to it and excludes Keystatic.

## Keystatic MDX rule: keep children as blocks

Nested content components are supported and intended. Buttons are children of
a `ButtonGroup`, and `ButtonGroup` is a child of `Hero`, `PageHeader`,
`CtaBand`, `Steps`, `Units`, `Split`, `Feature` or `Column`. Do not flatten
buttons into section props or move them out of their section.

Keystatic's editor schema (`getCustomNodeSpecs` in
`node_modules/@keystatic/core/dist/index-*.js`) gives:

- `block` components no content;
- `wrapper` components `content: "block+"`;
- `repeating` components `content: "(ChildA | ChildB){min,max}"`.

MDX parses a JSX element/text with no block separation as an inline
`mdxJsxTextElement`. That cannot satisfy `block+`, so the editor fails with:

```
Field validation failed: content: Unexpected error: Error: mdxJsxTextElement has unexpected children
```

Keep blank lines between sibling components and between wrapper tags and their
text. This is valid and intentional:

```mdx
<Hero ...>

  <ButtonGroup>

    <Button href="/mentorship/">

      Join the mentorship program

    </Button>

  </ButtonGroup>

</Hero>
```

Rules of thumb:

- Text inside `Card`, `Step`, `Column`, `Unit`, `Split`, `Feature`, `Button`
  must be separated from the tags by blank lines so it becomes a paragraph.
- Put a blank line between adjacent components, including adjacent `Card` or
  `Button` children.
- Keep the nesting allowed by `children` in `content-components.ts`. Adding a
  new child type requires changing that schema.
- The editor may rewrite the file with slightly different blank-line placement
  when saving. That is normal; do not "tidy" it back into inline JSX.
- Do not edit files in `node_modules` to fix parser errors. A temporary patch
  is acceptable only for diagnosis and must be reverted.

## Other non-obvious constraints

- `astro.config.mjs` sets `trailingSlash: "ignore"`. Keystatic admin links do
  not use trailing slashes; changing this to `"always"` makes editor links 404.
- Keep the Vercel adapter and the Keystatic integration in the build. A
  static-only build without the adapter cannot serve `/keystatic`.
- `public/CNAME` was removed with the GitHub Pages setup. Do not re-add it.
- Vite host allowlisting is configured from `ASTRO_ALLOWED_HOSTS`
  (comma-separated). Use that for cloud/preview hosts; do not hardcode hosts in
  tracked config.
- `import.meta.env.PUBLIC_*` values are read by `keystatic.config.ts`; restart
  the dev server after changing `.env`.
- Do not add AI attribution or `Co-Authored-By` trailers to commits. The user
  asked for none.

## Debugging checklist

1. **Editor link is 404**: confirm the Vercel deployment built with
   `@astrojs/vercel`, `trailingSlash` is still `"ignore"`, and the GitHub App
   callback matches the deployed domain. Locally, use `npm run cms`.
2. **Editor says `Field validation failed`**:
   - Read the full error; it includes the MDX source line.
   - Open that page in `src/content/pages/*.mdx` and check the component at that
     line. Add blank lines between its tags and child text/components.
   - Verify the child component is listed in the parent's `children` in
     `src/lib/content-components.ts`, and that the tag name exactly matches the
     key in `src/components/mdx.ts`.
   - Check the browser body text for `Unexpected error` before assuming a schema
     bug. A successful editor shows section labels and `Edit` buttons.
3. **Component renders blank on the site**: check the tag name in
   `src/components/mdx.ts`, then the Astro component and its slot handling.
   `Unit`, `Button` and other wrappers may receive block `<p>` children now.
4. **Save fails in local mode**: confirm `PUBLIC_KEYSTATIC_LOCAL=1` is visible
   to the dev server (restart after editing `.env`). Keystatic writes directly
   to the tracked MDX/YAML file. Back up the file before a save round-trip test
   and restore it afterward. On Vercel, a save failure usually means a missing
   GitHub App variable or `PUBLIC_KEYSTATIC_LOCAL` is set.
5. **Build fails after content edits**: run `npm run build`; Astro reports the
   file and line. Check frontmatter against `src/content.config.ts` and image
   paths under `public/assets/photos`. A successful build prints
   `adapter: @astrojs/vercel` and creates `.vercel/output`; verify
   `/keystatic` and `/api/keystatic` appear in `.vercel/output/config.json`.
6. **Cloud preview returns a host error**: bind to `0.0.0.0` (the npm scripts
   do) and set `ASTRO_ALLOWED_HOSTS` to the exact preview hostname. A 403 host
   rejection is not a working preview.
7. **Save fails with `[GraphQL] A path was requested for deletion which does
   not exist as of commit oid ...`** (GitHub mode): the editor loaded an asset
   file that is not where the image field expects it, so the save includes a
   deletion for a path that has never existed. For a collection image field,
   check that the `photo:` value is `/assets/photos/<entry-slug>/<file>` and
   that the file exists at `public/assets/photos/<entry-slug>/<file>`. A flat
   file with a slug-less value causes this on every save of that entry.
8. **Verify a CMS change**: load every page editor above, confirm no
   `Field validation failed` text, open at least one nested component (for
   example Hero, Numbered steps or Button) and check its fields, then run
   `npm run build`. A save round-trip should be tested on one page with a
   backup, and the backup restored afterward.
