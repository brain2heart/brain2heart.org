# AGENTS.md

## What this project is

brain2heart.org: a static Astro site with a locally hosted Keystatic CMS.

- Public site: `src/pages/index.astro` and `src/pages/[slug].astro`.
- Deploy: GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main`.
  CI uses Node 24, npm and `npm run build`.
- The production build is fully static. Keystatic admin routes are only mounted
  when `NODE_ENV !== "production"` (see `astro.config.mjs`).
- Design: soft pink/blush/stone palette, Cormorant display type, Outfit body
  type, circular photos. Preserve it unless the task explicitly asks otherwise.

## Commands

```bash
npm ci                 # install from package-lock.json
npm run cms            # astro dev --host 0.0.0.0; admin at /keystatic/
npm run dev            # same dev server, without implying CMS work
npm run build          # production static build; must pass before finishing
npm run preview        # preview the static build
```

There is no test suite. `npm run build` is the main automated check.

## Local Keystatic

Keystatic is configured in `keystatic.config.ts`.

- With `PUBLIC_KEYSTATIC_LOCAL=1`, storage is the local filesystem and no
  GitHub sign-in is needed. This is developer mode; put it in the untracked
  `.env`, never commit that file.
- Without that flag, storage is GitHub (`jayjxon/brain2heart.org` by default,
  overridable with `PUBLIC_KEYSTATIC_GITHUB_REPO`). Saves become commits.
- GitHub App sign-in is not configured in this repository yet. It requires a
  GitHub App installed on the repository/org and:
  `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
  `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
  Editors need GitHub accounts with write access to the repository. Never put
  these values in source or commit them.
- Do not reintroduce Pages CMS or Keystatic Cloud.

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
- Events: `src/content/events/*.yaml` (currently empty; the build warning is
  expected).
- Keystatic fields for every page/collection live in `keystatic.config.ts`.
- MDX content components are defined in `src/lib/content-components.ts`, mapped
  to Astro in `src/components/mdx.ts`, and implemented under
  `src/components/blocks/` and `src/components/content/`.
- Images use `public/assets/photos` and `/assets/photos/...` paths. Use the
  Keystatic image fields; do not hotlink external images.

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
- Keystatic requires the dev server for admin routes. A static `build` or
  `preview` does not include the admin.
- Vite host allowlisting is configured from `ASTRO_ALLOWED_HOSTS`
  (comma-separated). Use that for cloud/preview hosts; do not hardcode hosts in
  tracked config.
- `import.meta.env.PUBLIC_*` values are read by `keystatic.config.ts`; restart
  the dev server after changing `.env`.
- Do not add AI attribution or `Co-Authored-By` trailers to commits. The user
  asked for none.

## Debugging checklist

1. **Editor link is 404**: confirm the dev server is running with `npm run cms`,
   `NODE_ENV` is not `production`, and `trailingSlash` is still `"ignore"`.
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
   and restore it afterward.
5. **Build fails after content edits**: run `npm run build`; Astro reports the
   file and line. Check frontmatter against `src/content.config.ts` and image
   paths under `public/assets/photos`.
6. **Cloud preview returns a host error**: bind to `0.0.0.0` (the npm scripts
   do) and set `ASTRO_ALLOWED_HOSTS` to the exact preview hostname. A 403 host
   rejection is not a working preview.
7. **Verify a CMS change**: load every page editor above, confirm no
   `Field validation failed` text, open at least one nested component (for
   example Hero, Numbered steps or Button) and check its fields, then run
   `npm run build`. A save round-trip should be tested on one page with a
   backup, and the backup restored afterward.
