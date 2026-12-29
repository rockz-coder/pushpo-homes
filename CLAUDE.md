# Pushpo Homes — website

Website + admin for **Pushpo Homes Ltd.** ("The Art of Living"), Dhaka. The company sells **flats only** (apartments and duplexes) — no land, no hotel shares.

Next.js 16 + Payload CMS 3 + PostgreSQL (Neon). Copied from the GCL Property website (`D:\goldeneye-website`, itself built from the Payload **website** template) and turned into a flats-only site. "Goldeneye" stays only as the internal code name (`ge-` classes, `// Goldeneye:` markers); new changes are marked `// Pushpo:`.

## Rules
- Work in phases (see `docs/PROGRESS.md`). After each phase: stop, commit, tag `phase-N`, wait for "go on".
- Report in short, easy English: what was built, where to click in the admin, what was assumed. The owner is a WordPress developer.
- **Keep everything from the default template** (Pages, Posts, Media, Categories, Users, Header/Footer, plugins, folder layout). Only ADD. Mark changes inside template files with a `// Pushpo:` comment.
- **No extra packages** without asking. Allowed: `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` (builder). Also allowed: `@payloadcms/storage-vercel-blob` (Vercel deploy; Media in Blob when `BLOB_READ_WRITE_TOKEN` is set, `npm run media:to-blob` copies `public/media` there).
- Demo on Vercel: https://pushpo-homes-ltd.vercel.app (project `pushpo-homes`; pushpo-homes.vercel.app belongs to someone else, Blob store `pushpo-homes-blob`, region Singapore). Every push to `main` redeploys. On a `*.vercel.app` or local address every page sends `X-Robots-Tag: noindex` (`next.config.ts`). The live site does not change database tables by itself: run schema changes from local `npm run dev` first (same Neon database).
- Single website. No multi-site, no `SITE_ID`.
- Localization: `en` (default) and `bn`, fallback to `en`. All human-readable text fields `localized: true`. Numbers, images, status and codes are not localized. Bangla front end not built yet.
- TypeScript. After changing collections/fields/admin components run `npm run generate:types` and `npm run generate:importmap`; `npm run build` must pass, `npm run lint` must have no errors.
- Windows, npm. Node `^22.23.5 || ^24.22.3` (Payload requirement).
- `project-sources/` = design files and prompts. Git-ignored. Read only for ideas, never commit.
- Git: commit + tag each phase on `main`. **Never push unless the owner asks.** Never commit `.env`.
- Env var names come from the template: `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `CRON_SECRET`, `PREVIEW_SECRET`. The owner pastes the database URL into `.env` — never ask for it in chat.
- Never touch the owner's own documents; prefix temporary test data with TEST and delete it.

## The website (new design "Skyline, day and night", complete since 30 Dec 2026)
- Content comes from pushpohomes.com and the four brochures: **never change the values** (flats, sizes, floors, car parks, names, roles). Do not claim what nobody confirmed (company age, approvals, warranties, handover dates, prices). Open questions for the client: `docs/PROGRESS.md`.
- Pages (Pages in the admin): `home`, `projects`, `floor-plans`, `company-profile`, `mission-vision`, `why-us`, `our-leadership`, `media`, `contact`, `book-a-site-visit`, `faq`, `privacy-and-policy`, `terms-conditions`. Projects `/projects/<slug>` = collection **Projects** (`buildings`, `src/collections/Buildings`), articles `/media/<slug>` = Posts. Old addresses: `redirects.ts`.
- One project document feeds the header, home page, floor plans, comparison and its own page. `building` (esk / cgp / psc / dgc) picks the cut-out pictures in `public/homes`; a project without one is shown everywhere except on the street.
- Front end: `src/components/skyline` (`index.tsx` maps blocks to sections, `data.ts` reads, `Project.tsx` = project page, `Header.tsx`, `Footer.tsx`, `sky.ts` WebGL sky, `planScene.ts` 3D plans with three.js r128 from CDN + checksum). Styles `src/app/(frontend)/skyline.css`, `skyline-pages.css`, `site-header.css`. These styles are not in a Tailwind layer: element resets use `:where()`. Forms: `src/components/pageBlocks/LeadForm.tsx` (Form Builder → Form Submissions).
- Blocks of this design: `src/blocks/page/skyline.ts`; the list the editor offers = `SITE_BLOCKS`. `*word*` in a heading = second colour.
- Header: floating green slab, white logo plate, lime plate that slides to the link, a sun that travels along the header while you scroll (moon at the end), Projects panel = the street at night where the project you point at lights up. Texts: Admin → Header.
- Wall data of the plans: `public/homes/plans/<code>.json`, pixels, 28 px = 1 foot.
- Content script: `npm run website` (looks only), `-- --write` (adds what is missing), `-- --write --replace=contact,header` (writes again, **also over changes from the admin**). Texts in `scripts/website`, pictures in `.seed-images` (not in git). `npm run website:clean` lists the first demo, `-- --delete` removes it.
- Caches are tied to the deploy (`src/utilities/deployKey.ts`), so a new deploy never shows old menus.
- No clock times and no invented reviews on the pages.

## Old parts that are only hidden
- Collections Properties (`projects`), Property Types, Property Categories, Gallery tags and the global `properties-page` belong to the first demo. They are hidden and empty; the tables stay so that nothing breaks. Do not build on them.
- Schema changes in dev: never drop and add a column/table in the same push (drizzle asks an interactive question and the dev server hangs). Block `dbName` must include the parent table.
- Admin: light theme `src/app/(payload)/goldeneye-admin.scss`; sidebar `src/components/admin/Nav` (add new collections there); dashboard `src/components/admin/Dashboard`.

## Design
- Colours: logo green #0d5f51, logo lime #8cc540, deep green #06302a, tokens at the top of `skyline.css` (admin and forms use the `ge-*` tokens in `globals.css`). Lime is too light for white text or small text on white.
- Logo: `src/components/PushpoLogo` (`variant="light"` for dark backgrounds). Favicon `public/favicon.svg` + `.ico`, share image `public/pushpo-og.png`.
- Fonts: Mona Sans (variable width) and Hind Siliguri (Bangla) via `next/font/google`. Bangla front end not built yet.
