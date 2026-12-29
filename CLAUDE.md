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

## Flats only
- `src/lib/property/constants.ts`: `SITE_BASE_TYPE = 'flat'`, `baseTypeOptions` = Flat only. The `BaseType` union still knows `land` / `hotel` so the shared code compiles — don't offer them in the admin.
- The **Base type** field on Property Types and Property Categories is hidden and always `flat`.
- **Project status** (Ready / Under construction / Upcoming) shows on every property. Listing: Bedrooms + Status filters always on (only one type exists); `/projects?status=ready` (comma list) pre-selects a status.
- Wording: "flat" everywhere in the admin and front end. Internal names (`plotSizes`, `holdPlot`, `plotLayouts`, `#plots` anchor, the `plot` form field) stay for compatibility.

## Data model / front end (inherited from the GCL site)
- Properties (`projects`), Property Types (templates), Property Categories (flat sizes, "chips"), Gallery tags. Flat grid builder (Property Section tab); hidden `baseType` + `handoverYear` set by `syncDerivedFields`.
- Single property page `/projects/<slug>` with enquiry / hold / brochure forms (Form Builder → Form Submissions). All properties page `/projects` (texts in global `properties-page`, data in `src/lib/property/listingData.ts`).
- Page blocks (slugs `ge…`, config `src/blocks/page`, front `src/components/pageBlocks`); home blocks in `src/blocks/page/home.ts` + `src/components/pageBlocks/home`; forms rendered by `src/components/pageBlocks/LeadForm.tsx`.
- Page sections: `resolveSections()` in `src/lib/resolveSections.ts`; grid logic in `src/lib/property/section.ts`.
- Interactive property sections are client components: pass `baseType`, never the labels object (it contains functions).
- Admin: light theme `src/app/(payload)/goldeneye-admin.scss`; custom sidebar `src/components/admin/Nav` (add new collections there); dashboard `src/components/admin/Dashboard`.
- Schema changes in dev: never drop and add a column/table in the same push (drizzle asks an interactive question and the dev server hangs).
- Block `dbName` must include the parent table (e.g. ``dbName: ({ tableName }) => `${tableName}_blocks_progress` ``).

## Demo data
- `npm run seed` (`scripts/seed.ts`, data `scripts/seed-data.ts`, pages `seed-home.ts` / `seed-pages.ts` / `seed-more.ts`, generated flat projects `seed-extra.ts`, `-- --properties=N`, default 9). Remove with `npm run seed:remove` (`-- --all`, `-- --dry-run`).
- One template (Flat), four flat sizes (1,200 / 1,500 / 1,800 sqft, 2,400 sqft duplex), three detailed projects: Pushpo Green Valley (ready, Bashundhara), Pushpo Riviera (under construction, Purbachal), Pushpo Shapla (upcoming, Uttara). Seed export names `greenValley…` / `baySuites…` are kept from the old site.
- **Placeholders the owner must replace:** phone numbers (+880 1700-00000x), `info@pushpohomes.com` and other emails, office addresses, prices, project facts, testimonials.

## Design
- Colours (new logo, 2026-12-22; layout still the Phase 2 Bay Icon style): **logo green #0d5f51 + logo lime #8cc540** on a soft green-white. Tokens in `src/app/(frontend)/globals.css` (class names stay `ge-*`; "navy" tokens hold the greens, "gold" tokens the lime): `ink` #103b34, `navy` #08352e, `navy-2` #0d5f51, `gold` #8cc540 (lime accent), `gold-light` #b5e07a (lime on dark), `gold-soft` #eaf5dc, `gold-ink` #4d7c1a (small lime-green text on light), `brass` #5a9223 (italic words, prices), `cta` #4c8a1f (white-text buttons), `paper` #f6f8f4, `paper-2` #eaf0e6, `line` #dde5d8. `*word*` in headings = italic lime. Lime #8cc540 is too light for white text or small text on white — use `cta` / `gold-ink`.
- Logo: `src/components/PushpoLogo` (`PushpoLogo`, `PushpoMark`) — the new logo (blocky green "PUSHPO", lime roof + chimney + 4-pane window over the H, lime "HOMES"), traced as SVG paths from the owner's 1600×504 file; `variant="light"` = white PUSHPO for dark backgrounds. Static copy `public/brand/pushpo-logo.svg`. Favicon `public/favicon.svg` + `.ico`, share image `public/pushpo-og.png`.
- Fonts: Playfair Display (display, lining numbers), Manrope (body), Hind Siliguri (Bangla) via `next/font/google`.
- Home-page looks added in Phase 2: block **Flat sizes** (`geFlatSizes`), Steps look **Promise**, Tracker look **Photo strip**, CTA band look **Rounded box with image**, EMI text + tick list, hero buttons.
- **The new design is the Home page since 27 Dec 2026** (owner: "make the new page as home page for all sites"): `npm run home:switch` gave it the slug `home`; the old home page is kept unpublished as `home-old`. `npm run home:switch -- --back` puts the old one back (then redeploy).
- **Home page design "Skyline, day and night"** (30 Dec 2026, page `/home-3`, waits for the owner's approval; `homeDesign` = `skyline`): the four real buildings on one street, the visitor moves the sun (sky = small WebGL shader `sky.ts`), building sheets, 28 floor plans in 3D (`planScene.ts`, three.js r128 from CDN), journey from drawing to keys, places, film. Facts, sizes and names come from pushpohomes.com and the four brochures: **never change the values**. They live in the block "Our buildings" (`geTowers`, `src/blocks/page/skyline.ts`), not in Properties. Code `src/components/homeSkyline`, styles `src/app/(frontend)/home-skyline.css`, content script `npm run home:skyline` (`-- --publish`, `-- --replace`; pictures from `.seed-images/skyline`, not in git). Cut-outs, plan pictures, wall data (`plans/<code>.json`, pixels, 28 px = 1 foot) and the film are in `public/homes`. Fonts: Mona Sans. Unproven claims of the old site (years, families, warranty, bank / ISO names) are left out on purpose.
- **Home page design "Ride the lift"** (Dec 2026, approved by the owner): page `/` (was `/home-2`), chosen in Pages → sidebar **Home page design** (`homeDesign` = `lift`). The page is a building cut open at the front. Every section is one furnished floor (3D, `rooms.js`, three.js r128 from CDN with checksum); a lift on the right shows the floor. `ROOMS` in `index.tsx` says which room belongs to which section. Heading font Gabarito. Code `src/components/homeLift`, styles `src/app/(frontend)/home-lift.css`, content script `npm run home:lift` (`-- --publish`). Own header and footer; the normal ones are hidden by `body:has(...)`. The first home page is not changed.
