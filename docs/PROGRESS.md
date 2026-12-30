# Progress — Pushpo Homes

| Phase | What | Status | Tag |
|---|---|---|---|
| 1 | New site from the GCL Property code: flats only, Pushpo logo + navy/red colours, texts, flats-only demo seed | Done | `phase-1` |
| 2 | Redesign in the Bay Icon style with wine + red colours, Playfair + Manrope fonts, new home page | Done | `phase-2` |
| – | New logo (green + lime) and the whole site recoloured to match it (2026-12-22) | Done | — |

## New logo and colours (2026-12-22)
- The owner sent the new Pushpo Homes logo: blocky dark-green "PUSHPO" with a lime roof, chimney and window over the H, and "HOMES" in lime.
- Logo redrawn as SVG (`src/components/PushpoLogo`, `public/brand/pushpo-logo.svg`); new favicon (green square, lime roof + window) and new share image `public/pushpo-og.png`.
- All colours changed from wine + red to the logo's green **#0d5f51** and lime **#8cc540**: page background, header, footer, buttons, cards, plot map, calculators, admin theme. Layout, fonts and texts are unchanged.
- Lime is light, so buttons with white text use a darker lime-green (#4c8a1f) and small lime text on white uses #4d7c1a — easy to read.
- Admin option "Wine band, red numbers" (Numbers block style) is now labelled "Green band, lime numbers" (same value, nothing to re-save).

## Phase 1 — Pushpo Homes setup (flats only)

**Built**
- Copied the finished GCL Property website (all 12 phases) into `D:\Pushpo Homes Ltd` and made it a new git repository.
- **Flats only:** the admin offers only Flat. The Base type field on Property Types and Property Categories is hidden and always "Flat". Project status (Ready / Under construction / Upcoming) shows on every property. Admin and website words say "flat" instead of "plot"; land and hotel texts removed.
- **Properties page:** Bedrooms + Status filters are always shown. New link filter `/projects?status=ready` (also `construction`, `upcoming`, or a comma list).
- **Logo:** redrawn in SVG from the shop-sign photo — red roof with chimney and gable window, red window frame, navy "PUSHPO / HOMES LTD.", red "The Art of Living" (`src/components/PushpoLogo`, `public/brand/pushpo-logo.svg`). Square icon for the admin and the favicon. New share image `public/pushpo-og.png`.
- **Colours** from the logo: navy (#1f2a6b) + red (#d7313b); buttons are red with white text; cool white backgrounds instead of cream.
- **Demo seed** (`npm run seed`): Flat template, 4 flat sizes (1,200 / 1,500 / 1,800 sqft, 2,400 sqft duplex), 3 detailed projects (Pushpo Green Valley — ready, Pushpo Riviera — under construction, Pushpo Shapla — upcoming) + 9 generated flat projects, and all pages (Home, About, Contact, Book a visit, EMI, Buyer's guide, After-sales, Stories, Privacy, Terms).

**Assumptions / notes**
- Phone numbers, emails (`info@pushpohomes.com` …), office addresses, prices, project names and testimonials are **placeholders** — replace them in the admin.
- The logo colours were corrected from the photo (the light box made them look bluer).
- A database is needed before the site can run: paste the Neon URL into `.env` (`DATABASE_URL`).

**After the first run (database connected)**
- Seed checked on a real database. Green Valley (ready) and Shapla (upcoming) now have their own site plan, location, "why buy" and FAQ sections; Green Valley hides the construction timeline. The Flat template's sections describe Riviera.
- Apartment layouts only show the sizes that are in the property's own flat grid.
- Demo photos showing empty land plots replaced with apartment / family photos.

---

# Inherited from the GCL Property site

| Phase | What | Status | Tag |
|---|---|---|---|
| 1 | Setup: Next.js 16 + Payload (website template) + PostgreSQL, en/bn localization, Header + Footer from the design | Done | `phase-1` |
| 2 | Property Categories + Property Types (templates) with section blocks | Done | `phase-2` |
| 3 | Properties collection + Property Section (plot grid) builder | Done | `phase-3` |
| 3b | Front end: single property page sections before "Master plan" | Done | `phase-3b` |
| 4 | Section overrides, resolver, demo seed, admin guide | Done | `phase-4` |
| 5 | Full property page, forms, complete templates, admin list | Done | `phase-5` |
| 6 | Admin redesign, hotspot dragging, gallery tags, paperwork PDFs | Done | `phase-6` |


## Phase 2 — Redesign (Bay Icon style, wine + red)

**Built**
- New look for the whole site, based on The Bay Icon layout but in **deep wine + logo red on warm linen** (no blue, so the two sites look different). Fonts: **Playfair Display** for headings, **Manrope** for text. Admin recoloured too.
- **Header**: wine top bar, white main bar, bigger logo, "Book a Site Visit" goes to /book-a-visit. **Footer**: wine, big italic "The Art of Living".
- **Home page** rebuilt like the approved picture: hero with a "Now building" card, wine numbers strip, project cards, EMI calculator (price slider, quick picks, dark result box), **Flat sizes** (dark, 4 floor-plan cards), **The Pushpo promise** (tall photo + 01–04 list), photo strip + small construction-tracker card with a quote, and a rounded "Walk through a show flat" box.
- New admin options (Pages → Content): block **Flat sizes**; Steps look **Promise: tall image + italic numbers**; Construction tracker look **Photo strip + small tracker card**; Call-to-action band look **Rounded box with image**; EMI calculator **Text** + **Tick list**; Home hero **Buttons**.
- All other pages (projects list, property page, About, Contact, …) use the new colours and fonts automatically.

**Notes**
- The old home blocks (amenities tiles, video, compare, testimonials, FAQ, visit form, news) still exist — add them back in Pages → Home if you want them.
- The purple dots on the demo site plan are part of the demo photo, not the website.

## Phase 1 — Setup

**Versions:** Next.js 16.4.6, Payload 3.94.0, React 19.2.9, `@payloadcms/db-postgres` 3.94.0. Node 24.22.3.

**Built**
- Payload **website** template scaffolded into the project root (Pages, Posts, Media, Categories, Users, Header/Footer globals, SEO / search / redirects / form-builder / nested-docs plugins, live preview, template seed button). Nothing removed.
- Localization in `src/payload.config.ts`: `en` (default), `bn`, fallback on. Link labels (`src/fields/link.ts`) are now localized.
- **Header** global (Admin → Globals → Header) split into tabs: Top bar (offer + contact), Navigation (menu items; one item can open the Projects dropdown), Projects dropdown (heading + project cards), Button. Defaults match the design.
- **Footer** global (Admin → Globals → Footer): Newsletter band, About & links (text, social links, link columns), Head office, Bottom bar (copyright, big word, bottom links).
- Front-end Header and Footer rebuilt from the design (`src/Header/*`, `src/Footer/Component.tsx`, `src/components/GoldeneyeLogo`), with a mobile full-screen menu.
- Design tokens + brand fonts (`src/app/(frontend)/globals.css`, `src/app/(frontend)/layout.tsx`).
- ESLint config fixed for `eslint-config-next` 16 (the template's version crashed). Two new React Compiler rules set to "warn" because some template files break them.

**Assumptions / notes**
- The template uses `DATABASE_URL` (not `DATABASE_URI`), so we keep that name.
- The language switch in the top bar shows EN / বাংলা, but বাংলা is disabled until the Bangla front end is built.
- Newsletter form and the wishlist (heart icon in the design) are not built yet.
- The template's search icon was removed from the header (the `/search` page still exists). The template's light/dark theme switch moved to the footer bottom bar.
- Template collections (Pages, Posts, Media alt text) are left as the template made them (not localized), except link labels.

## Phase 2 — Property Categories and Property Types

**Built**
- Admin sidebar group **Properties** with **Property Types** and **Property Categories** (Properties comes in Phase 3).
- **Property Categories** (`src/collections/PropertyCategories.ts`): base type (land / flat / hotel), title, chip label, status (Available / Reserved / Sold as coloured buttons), size (sq ft), facing, price (৳). Road (ft) and Corner premium only show for Land, and are cleared on save for other base types. List columns: title, base type, size, price, status.
- **Property Types** = page templates (`src/collections/PropertyTypes.ts`): title, base type, slug (sidebar, auto from title), and **Page sections** (blocks). A new template starts with all 11 sections in the design order. Drag to reorder, untick "Show this section" to hide one (the row then shows a "Hidden" tag). Duplicate is on; the copy gets a new unique slug.
- **11 section blocks** in `src/blocks/property/` (reusable for a future Pages collection): Master plan, Plot layouts, Gallery, Construction progress, Location and neighbourhood, Paperwork and legal, Payment plans, Why buy, Hold a plot form, FAQ, Related projects. All text is localized. Defaults from the Green Valley design (headings; paperwork list, payment plans, reasons, trust numbers, FAQ).
- Shared lists in `src/lib/property/constants.ts` (base types, plot statuses) for the builder and front end.
- Admin components: `ButtonGroupField` (button-style radio), `SectionRowLabel` (block row title).
- `src/utilities/slugify.ts`: clean slugs ("Land – Premium" → `land-premium`).

**Checked** (with a temporary script against the database, then deleted): Land keeps road + corner, Flat clears them; status defaults to Available; en / bn titles with fallback; template gets 11 enabled sections with FAQ defaults; reorder + hide saves; duplicate makes a new slug and keeps the order.
Not checked by Claude: the admin screens themselves (no admin user existed yet).

**Assumptions / notes**
- Category size is in sq ft; price in Taka (plain numbers).
- A few extra helpful fields beyond the brief: hotspot marker letter, brochure button text, gallery video title/text/cover, location "Get directions" link, paperwork document file + eyebrow, payment-plan label/highlight + note, why-buy trust numbers, hold-plot button text.
- Construction progress and Related projects use short database table names (`progress`, `related`) because of Postgres' 63-character name limit.

## Phase 3 — Properties and the Property Section builder

**Built**
- **Properties** collection (`projects`, `src/collections/Projects/`), in the Properties group. Drafts on (Save Draft / Publish).
  - List ("All Properties"): featured image, title, property type, location, starting price, total plots, available plots, status. Search by title or location; filter by property type with the Filters button.
  - Tabs: **Details**, **Property Section**, **Page sections (overrides)** (placeholder note, Phase 4).
  - Details: title, featured image, Property Type (buttons), location, starting price, plot sizes, plot handover, hero badges (extra, optional), Second section (title, text, key facts (extra, optional), amenities).
  - Sidebar: slug (from the English title; a Bangla edit keeps it), plot counts (automatic, read-only).
- **Property Type buttons** (`src/components/admin/PropertyTypeButtons`): one-select buttons. Changing to another base type while the builder has boxes asks first, then clears boxes and roads (tabs/rows are kept).
- **Property Section builder** (`src/components/admin/PropertySectionBuilder`, uses `@dnd-kit/core`):
  - Tabs (add / rename / prefix / move left-right / remove). Rows 1–6, columns 1–6, add/remove row, "Make this row a road" (Land only).
  - Chips on the right (loaded by base type) + Road chip for Land. Drag a chip into a cell, or click **+** to fill the next empty cell. Drag boxes to move or swap.
  - Box shows number (A-01…), title, status colour, blue dot = customized, gold diamond = corner premium. Edit panel stores only filled-in values (title and facing in English + Bangla); "Reset to category defaults".
  - Summary: total, available, reserved, sold, lowest available price.
- Shared logic for admin + future front end: `src/lib/property/section.ts` (types, `numberCells`, `resolveCell`, `countSection`, `validateSection`, `formatTaka`).
- Server checks on save (`validatePropertySection.ts`): data shape, rows/columns 1–6, cells = columns, roads only for Land, boxes must use existing categories of the same base type.
- `beforeChange` hook fills `totalCount`, `availableCount`, `reservedCount`, `soldCount`, `minPrice`.
- New package: `@dnd-kit/core` (allowed in the brief).

**Checked**
- Data script (then deleted): numbering skips roads/empty and restarts per tab, prefix "A-03"; edited box keeps its own price/title; counts; save + reload keeps the layout; Bangla title keeps the slug; flat + road rejected; land chip in a flat property rejected; cells ≠ columns rejected.
- In the browser (temporary test login, approved by the owner, then deleted): add tab, + buttons, drag chip into cell, move box, road cell, road row, edit box (price, corner, status), Block B numbering, Save Draft, reload, Publish, list columns, base-type change confirm (Cancel keeps, OK clears), Flat shows no Road chip; Phase 2 category form (Road/Corner hide for Flat).

**Notes**
- `minPrice` = lowest price of the **available** boxes (empty when none are available).
- Tab names are plain text (not translated); box title and facing overrides have English + Bangla.
- With the US-region Neon database, show/hide of fields and saving take a few seconds.

## Phase 3b — Property page, top sections (front end)

**Built** — page at `/projects/<slug>` (`src/app/(frontend)/projects/[slug]/page.tsx`), components in `src/components/property/`:
- **Hero**: featured image (slow zoom), breadcrumb, hero badges (1st gold, 2nd white, rest glass), big title, location, "Explore plots" / "Request a callback".
- **Key facts bar** overlapping the hero: starting price (text after " / " is shown small), plot sizes, availability (available of total + bar), plot handover. Empty items are hidden.
- **Sticky "On this page" bar**: Overview, Plots, Calculator (only sections that exist); the section in view is underlined gold.
- **Overview**: title, text, key facts grid, amenity pills.
- **Pick your plot**: block tabs, size filter (from the chips used in the block; others dim), plot grid exactly as built in the admin (road cells striped, road rows as a ROAD bar, empty cells as gaps), sold plots not clickable, legend, selected-plot card (number, title, status, size in katha + sq ft for land, facing, road, price, booking money).
- **Price & instalments**: corner premium checkbox (land), down payment 20–60%, period 6–48 months, monthly instalment, total, booking, down payment, balance.
- **Side card** "Interested in a plot?": sold/left bar, Call / WhatsApp (from Header contact), site-visit link. The callback form comes later.
- Server data loader `src/lib/property/pageData.ts` resolves every box (own values → category values) and numbers them with the shared `numberCells`.
- Admin **Preview** button on Properties (drafts too). Pages refresh on publish; all property pages refresh when a category or template changes.
- Fixed labels in `src/components/property/strings.ts` (ready for a Bangla copy later).

**Rules used (from the design)**
- Corner plot = price + 10%. Booking = 10%. 1 katha = 720 sq ft. (`src/lib/property/constants.ts`)
- The front end shows English content only for now.

**Checked in the browser** with TEST data: hero, facts bar, nav, overview, grid (Block A/B, roads, corner marks), picking plots, size filter, sold disabled, an edited box (own title/price), calculator maths (24 months: ৳3,93,750 like the design; with corner + 40% + 48 months: ৳1,54,688), phone width (no sideways scroll). `npm run build` pre-renders published property pages.

**Not built yet on this page**: Master plan and all later sections, gallery, callback / hold forms, wishlist / share / compare buttons, Bangla version.

## Phase 4 — Section overrides, resolver, demo content

**Built**
- Properties → **Page sections (overrides)** tab: a `sections` blocks field with the same 11 blocks as the templates.
  - Only section types that exist in the chosen Property Type are offered (blocks `filterOptions`) and accepted on save.
  - At most one block of each type per property (so one Gallery per property).
  - Note at the top: "If you do not add a section here, the template's default content is shown."
  - Read-only list at the top (`src/components/admin/ResolvedSections`): each section with "Using project content" / "Using template default" / "Hidden…", plus a warning for types not in the template.
- **Resolver** `src/lib/resolveSections.ts`: `resolveSections(project, propertyType)` → ordered `{ type, data, source }` list. Rules: template order; template-hidden sections skipped; a non-empty project block replaces the template block; a project block with "Show this section" off hides it for that property; project-only types ignored.
- **Checks**: `npm run check:resolver` (`scripts/check-resolver.ts`, 15 checks, runs with `tsx`, no test library).
- **Demo content**: `npm run seed` (`scripts/seed.ts`, content in `scripts/seed-data.ts`), English + Bangla, safe to run twice.
  - Templates **Land** (all 11 sections filled), **Flat** (apartment wording, Master plan hidden), **Hotel** (short page).
  - Categories: Land 3 / 5 / 10 Katha, Flat 1200 / 1500 sqft.
  - **Goldeneye Green Valley** (Land): Block A + Block B, road rows and road cells, corner plots, mixed statuses (box status values), one customized box (A-09 "10 Katha · lake view", own price), and its **own Gallery**.
  - **Goldeneye Riviera** (Flat): Building 1, 5 floors × 4 apartments, uses the **template Gallery**.
  - Marked with a **Demo content** tick (Filters → Demo content = true); images have alt text starting "Demo ·" and reuse the template's own seed images (no new image files).
- `docs/ADMIN-GUIDE.md` (how to create a category, a template, a property, use the builder, override a section, remove demo data).

**Fixed**
- Construction progress / Related projects blocks had a fixed table name (`progress`, `related`), so templates and properties would have shared one table. Now the name includes the collection (`property_types_blocks_progress`, `projects_blocks_progress`, …). The old tables only held TEST data and were dropped.

**Checked** (temporary script, then deleted): 5 / 3 / 2 demo documents after running the seed twice (no duplicates); Bangla titles and texts; counts; Green Valley resolves its own Gallery and everything else from the template; Riviera resolves the template Gallery and no Master plan; Land template has 11 sections; duplicating a template gives a new slug and is not marked demo; two FAQ sections rejected; a section type not in the template rejected. Website: both demo pages pre-render in `npm run build` and show their plot grids. Old TEST data from step 3b deleted.
Not checked by Claude in the browser: the new admin tab itself (no admin login for Claude this time).

## Phase 5 — Full property page, forms, complete templates

**Built**
- **Admin → Properties list**: the separate "Featured image" column (with the file name) is gone. The **Title** column shows the image thumbnail + the title as a link to the edit screen. New last column **Actions** with **View ↗** (opens the page; drafts too, via preview) and **Edit**. (`src/components/admin/ProjectListCells`)
- **Property page, all sections** (in template order, with the property's own versions where set): Master plan (hotspots, zoom, brochure pop-up), Plot layouts (tabs, drawn plot from front/depth or an image, "Available now" counted from the plot grid), Gallery (category filter, large/wide tiles, lightbox, video card), Construction progress (timeline with photos, site updates), Location (map image or drawn map, directions link, nearby places), Paperwork (dark panel, View links, checklist button), Payment plans, Why buy (+ testimonial and numbers), Hold a plot (gold band form), FAQ, You may also like (other published properties, same type first). Sticky nav: Overview, Plots, Calculator, Gallery, Location, Documents, FAQ. Phone bottom bar (price, WhatsApp, Enquire).
- **Forms** (template Form Builder, no new packages; saved in **Admin → Form Submissions**):
  - "Interested in a plot?" card → form **Property enquiry** (name, phone, message pre-filled with the chosen plot, property, plot, page).
  - Gold band → form **Hold a plot** ("Hold A-04" follows the chosen plot).
  - Master plan "Download brochure" → form **Brochure request**, then the brochure file opens (if uploaded).
  - Bangladeshi mobile number check; thank-you messages; errors fall back to Call / WhatsApp.
  - The three forms are created by `npm run seed` (once). If a form is missing, that form is simply hidden.
- **Words follow the base type**: plot (Land), apartment (Flat), room (Hotel) — e.g. "Pick your apartment.", "Hold a room for 72 hours".
- **Overview fact grid**: no grey filler box when the last row is not full.
- **New block fields**: Plot layouts (front/depth ft, buildable area, road label, typical home, FAR, linked category for "Available now"), Gallery photo size (normal / wide / large), Construction stage photo, Paperwork checklist file + button text, Master plan brochure pop-up text.
- **Demo content** (`npm run seed`): Land, Flat and Hotel templates fully filled from the design (English + Bangla); 7 categories (Land 3/5/10 katha, Flat 1200/1500 sqft, Hotel studio/suite); 3 demo properties: Goldeneye Green Valley (Land, own Gallery), Goldeneye Riviera (Flat), Goldeneye Bay Suites (Hotel). Demo photos come from the design files via a git-ignored `.seed-images/` folder (template photos are used if the folder is missing).

**Checked in the browser**: all sections on the three demo pages, the nav, the fact grid, picking a plot → enquiry message and "Hold A-03" follow it, phone validation, all three forms saved (201) and their thank-you messages (the TEST submissions were deleted), phone layout (no sideways scroll, bottom bar), `npm run build` pre-renders the 3 pages.
Not checked by Claude in the browser: the admin Properties list (no admin login) — please look at it.

## Phase 6 — Admin redesign, hotspots, gallery tags, paperwork PDFs

**Built**
- **Admin redesign** (design: `project-sources` A1–A4), same menu items, only regrouped:
  - Light theme (paper background, navy text/buttons, gold accents), brand fonts, white rounded cards for the edit screen and lists, pill-style tabs. Colours live in `src/app/(payload)/goldeneye-admin.scss` (imported by the template's `custom.scss`).
  - **Sidebar** `src/components/admin/Nav`: navy, logo, groups Overview · Properties · Leads · Content · Blog · Website · Settings, counts on "All properties" and "Form submissions", current page highlighted, user box with Log out. Keeps Payload's own mobile toggle.
  - **Dashboard** `src/components/admin/Dashboard`: greeting, 5 stat cards (new leads today, all leads, properties published, reserved units, units available), leads by property (30 days), leads by form, newest leads table, inventory by property, drafts + recent changes, quick actions. All real data.
  - **Login**: navy story panel + "Sign in" form (logo via `graphics.Logo`).
  - Payload rule: under 1440 px wide the sidebar starts closed (drawer); wider screens show it open.
  - The template's "Seed your database" welcome block is no longer shown on the dashboard (it would delete content). The config line is kept.
- **Hotspot dragging** `src/components/admin/HotspotEditor`: in the Master plan section, a preview of the image with the hotspots; drag a dot and its X % / Y % fill in.
- **Gallery Tags** (`gallery-tags`, Properties group): create / rename (en + bn) / delete / order the gallery filter buttons. Each gallery photo has a **Tag** field. The old fixed list is hidden but kept (no data lost); the website falls back to it for old photos.
- **Paperwork**: the file field is now called "PDF / file for the View button" with a help text; the website shows an underlined **View** for every document with a file. The seed adds a small demo PDF to all demo documents and checklists.

**Checked in the browser** (temporary login, approved, deleted after): login screen, sidebar, dashboard, Properties list, property edit screen, Gallery Tags list, dragging a hotspot (X/Y updated). Website: gallery buttons from tags, 6 View buttons + checklist, the PDF opens (application/pdf). `npm run build` passes.

## Phase 7 — All properties page (/projects)

**Built**
- **New property fields** (Details tab):
  - **Project status** — Ready to move / Under construction / Upcoming. Shows only when the Property Type is a Flat (cleared for Land and Hotel). Badge on the card + Status filter.
  - **Card label** — small gold text above the card title, e.g. "Horizon · Commercial".
  - Automatic (sidebar): **Handover year** read from the "Plot Handover" text ("June 2027" → 2027, Bangla digits too) and **Bedrooms offered** from the categories in the plot grid. A hidden **base type** (Land / Flat / Hotel) is copied from the Property Type.
- **Property Categories**: **Bedrooms** and **Bathrooms** (Flat and Hotel only; optional for Hotel).
- **Website → Properties page** (new global `properties-page`): heading, count text, no-results texts, Recently viewed on/off, trust strip numbers, bottom text + links, help box with button, page title + meta description. All texts en + bn.
- **Front end `/projects`**: breadcrumb, "Find your address." heading, live result count, Grid / List toggle.
  - Filters (sidebar on desktop, bottom sheet with "Show N results" on tablet / phone): keyword, category (All / Land / Flat / Hotel share), max price slider (lowest **available** price), **Bedrooms and Status only for Flat** (Bedrooms also for Hotel when a hotel category has bedrooms), Handover by (years from the properties). Active-filter chips with × and Clear all.
  - Cards: featured image only, status badge (Flats), card label, title, location, "From ৳…" (lowest available plot / flat price; falls back to the typed Starting Price), Details. List view adds the handover year.
  - Load more (9 at a time), no-results box, Recently viewed (from the visitor's browser), trust strip, bottom text + help box.
  - Links like `/projects?type=flat` or `?q=Purbachal` open with that filter.
  - Prices, availability and bedrooms are read live from the plot grid + categories, so a category price change shows without re-saving properties. The page refreshes when a property, category, template or the page texts are saved.
- Removed on purpose (owner): sort, map view, save search, wishlist, compare, quick view, image slider, RAJUK-only switch, facing / project / area / amenities filters.

## Phase 8 — About and Contact pages (reusable page blocks)

**Built**
- **15 reusable page blocks** for **Pages → Content → Add Block** (after the template's own blocks). Each works on any page. Settings: `src/blocks/page/index.ts`; website: `src/components/pageBlocks`.
  - **Page hero**: breadcrumb, big heading, text; with a big image + small image (About look) or without images (Contact look).
  - **Contact cards**: coloured cards (Call / WhatsApp / Email / Visit) + an optional bottom bar on phones.
  - **Contact form + offices**: any Form Builder form, with office tabs, map (Google Maps embed link or a drawn map), hours, phone, Get directions. Short selects show as buttons; "Morning (10am – 1pm)" gives a second line; a text field named `property` becomes a list of your Properties. After sending: "Reference GE-00012".
  - **Department contacts** (navy), **Timeline** (navy, click a year), **Statement cards** (Vision / Mission), **List with heading** (open / close — values or FAQ, numbered or not), **Numbers** (white or navy band), **Team** (leader quote + members, bio on hover, initials when no photo), **Steps** (line or cards), **Dark panel with list** (+ image), **Image with text** (+ small numbers, button), **Portfolio** (pick Properties or type older projects; All / Completed / Ongoing / Upcoming filter), **Awards, partners & press**, **Call-to-action band** (gold, navy or plain, any buttons).
  - Headings: a new line = new line; `*word*` = gold word. Texts: `**word**` = bold; an empty line = new paragraph.
- A page made only of these blocks with Hero type **None** gets the site look (cream background, full-width sections).
- **Pages** now have the **Demo content** mark (sidebar), like the other collections.
- **Seed**: the form **Contact message** (name, phone, email, project, interest, best time, message — not demo) and two demo pages **/about** and **/contact** (English + Bangla) filled from the designs. If you already have your own page at /about or /contact, the seed leaves it alone.

## Phase 9 — Home page

**Built**
- **12 new reusable page blocks** (`src/blocks/page/home.ts`, website `src/components/pageBlocks/home`), all usable on any page:
  - **Big hero with search**: background image, heading, text, a small "Now building" card (pick a property: its photo and construction percent are shown) and a search bar with **Location, Project and Budget** (no size, no Apartment / Plot / Commercial tabs — owner). Search → `/projects?q=…&max=…`, or straight to the chosen project.
  - **Properties slider**: the same cards as the Properties page, 5 by default (or picked ones), drag left / right with the mouse, swipe on phones, arrow buttons, optional All / Land / Flat / Hotel buttons.
  - **Tiles (amenities)**, **Master plan teaser** (pick a property: its master plan image, hotspots and live plot numbers), **Video banner** (YouTube plays in a pop-up), **Construction tracker** (pick properties: percent ring, stages, latest photos from their Construction progress section), **EMI calculator**, **Comparison table**, **Testimonials**, **Moving text strip**, **Enquiry form (site visit)**, **Latest news** (newest Posts; hidden when there are none).
- **Existing blocks got new looks**: Steps (big gold numbers / journey with round numbers, link next to the heading), Numbers (very big white numbers), Dark panel (features grid, buttons, image label), Image with text (second image, badge, ticked list), List with heading (text under the heading), Call-to-action band (full-width navy band with image). New button looks: White and Green (WhatsApp).
- **Enquiry form** = Form Builder form **"Site visit request"** (name, phone, email, project, visit type, date buttons for the next 7 days, time, consent tick box). Messages go to **Form Submissions**, so staff can call the visitor. The contact page form now uses the same form code.
- `/projects` also reads `?max=` (budget from the home search).
- **Seed**: demo **Home** page (slug `home` = the website's `/`), English + Bangla, and the "Site visit request" form.

## Phase 10 — Rebrand to GCL Property + small fixes

**Built**
- **New brand "GCL Property"** everywhere visitors and admin users look: logo (gold house mark on navy + "GCL / PROPERTY"), header, mobile menu, footer, login screen, admin sidebar, browser-tab icon (`public/favicon.svg` + `favicon.ico`), page titles ("… | GCL Property"), share preview (name, text and a navy image with the mark: `public/gcl-og.png`), emails (@gclproperty.com), demo projects (GCL Riviera, GCL Green Valley, GCL Bay Suites …), English and Bangla (জিসিএল প্রপার্টি).
- Saved content was updated by `scripts/rebrand-gcl.ts` (pages, properties, forms, Properties page texts; leads untouched). Old addresses `/projects/goldeneye-…` redirect to `/projects/gcl-…`.
- Code names stay (CSS `ge-…`, `// Goldeneye:` markers, folder name) — visitors never see them.
- **Home**: the search bar is hidden (the block's "Show the search bar" box is off; tick it to bring it back).
- **Plot grid**: a road box now shows the word **ROAD**.
- **Price & instalments**: no corner checkbox any more. A corner plot shows a gold "Corner (+10%)" label and its price already includes the premium, the same as the selected-plot card.

## Phase 11 — More pages

**Built** (all from the page blocks, English + Bangla headings and short texts; edit freely in Pages):
- **/book-a-visit** — Book a site visit: hero, the "Site visit request" form, what happens on the day, projects slider, FAQ.
- **/emi-calculator** — EMI calculator, how a home loan works, partner banks (placeholder names), loan FAQ, call-to-action.
- **/buyers-guide** — Buyer's guide: buying steps, documents to check (open / close list), costs besides the price, glossary (mouza, porcha, JV …).
- **/after-sales** — After-sales service: contact cards, the new **"Service request"** form (project list, flat / plot number, problem, urgency, description), warranty table, how a request is handled, FAQ.
- **/homeowner-stories** — Homeowner stories: testimonials, numbers, two stories, call-to-action.
- **/privacy-policy** and **/terms** — with the new **Text** block (rich text with headings and lists). The Bangla version shows a short note and the English text for now. **Have a lawyer check both texts.**
- Footer: new column **For buyers** (Book a site visit, EMI calculator, Buyer's guide, After-sales service, Homeowner stories) — shown while the Footer has not been saved with your own columns.
- Form reference numbers now start with **GCL-** (e.g. GCL-00012).
- `npm run seed` now creates pages only once: an existing page is never overwritten.

## Phase 12 — Demo generator and fresh install

**Built**
- `npm run seed` now also **generates 9 more demo properties** (Land, Flat and Hotel mixed: GCL Heights, Orchid, Sunrise Plots, Sea Pearl Suites, Lakeview, Garden City, Skyline, Hill Resort, Palm Grove …), each with its own prices, plot grid (available / reserved / sold, corner plots), area, handover date, project status (flats), image, English + Bangla texts. Choose the number: `npm run seed -- --properties=25` (0–60). Generator: `scripts/seed-extra.ts`.
- `npm run seed:remove` removes demo properties, templates, categories and gallery tags; `-- --all` also demo pages and images; `-- --dry-run` only lists. Demo templates / categories used by your own properties are kept. Forms, leads, users and your own documents are never touched.
- **README**: step-by-step install on a new computer (Node 24, empty PostgreSQL, `.env`, first admin user, seed).

## Projects menu
- The "Projects" dropdown in the header lists the published projects automatically (`src/Header/menuProjects.ts`, newest 12). Cards typed in Admin → Header → Projects dropdown replace the automatic list. The cache tag `header-projects` is cleared when a project is saved.

## Home hero redesign
- New home hero: light background with two round photos and live numbers (`HomeHeroNew.tsx`). The classic hero is still in `HomeBlocks.tsx` (`HomeHeroClassic`). Switch: Admin → Pages → Home → first block → "Use the new hero design".
- To get the old hero back with its own text and photo: Admin → Pages → Home → Versions → open the older version → Restore. Git tag of the code before the change: `hero-before-redesign`.
- `npm run hero:new` saves the new hero as a draft, `npm run hero:new -- --publish` publishes it.

## Second home page: "Ride the lift"
- New page **Home 2** (`/home-2`) with its own design. The page is a building cut open at the front. Every section is one furnished floor (3D, `rooms.js`, three.js r128 from CDN with checksum); a lift on the right shows the floor. `ROOMS` in `index.tsx` says which room belongs to which section. Heading font Gabarito. 
- Admin: **Pages → Home 2** (texts, photos), sidebar **Home page design** (Standard page / Ride the lift).
- Put it in a database: `npm run dev` once (adds the new field), then `npm run home:lift` (draft) or `npm run home:lift -- --publish`. It copies the sections of the Home page; run again = nothing changes.
- The first home page and all other pages are unchanged. Not on the live site yet: waits for the owner's review.

## Not built yet (plan the next steps)
- **Front end**: the Bangla front end and language switch; header over the home hero (transparent header); floating WhatsApp / back-to-top buttons; other pages (Services, NRB desk, Careers …) — they can be built from the page blocks.
- **Forms and leads**: newsletter, site-visit booking, email notifications for the property forms (needs an email service).
- **Email** (no email adapter yet), **analytics**, **maps**, **payments**.
- **Wishlist, share, compare** buttons and the listing map view from the design (removed for now by the owner).
- **Security packages / hardening**, backups, deployment and production database migrations (dev uses Payload's automatic schema push).
- **Multi-site** (not planned: single website).

## New home page live (27 Dec 2026)
- The new design is now the Home page `/`. The old home page is kept in Pages as **Home (old design)** (`/home-old`, not published).
- `npm run home:switch -- --back` puts the old one back; the website shows it after the next deploy.

## Third home page: "Skyline, day and night" (30 Dec 2026)
- New page **Home 3** (`/home-3`) with the real content of pushpohomes.com and the brochures: The Eskaton Imperium, City Green Palace, Pushpo City, Dubai Garden City. Not on the live site; waits for the owner's review.
- Admin: **Pages → Home 3**. The block **Our buildings (facts, flats, places)** holds every fact, flat type, room size, picture and nearby place. The block **Life in the building** holds the large pictures. The other blocks are the same as on other pages.
- Put it in a database: `npm run dev` once (adds the new tables), then `npm run home:skyline` (draft) or `-- --publish`.
- Next: the other pages in the same design, then the four projects move to Properties and this page becomes `/`.

## Complete new website (30 Dec 2026, tag `website-2`)
- All pages in the "Skyline, day and night" design with a new header and footer: Home, Projects (compare), 4 project pages, Floor plans, Company profile, Mission and vision, Why us, Our leadership, Media + 6 articles, Contact, Book a site visit, FAQ, Privacy, Terms, 404.
- Admin: **Projects** (facts, pictures, floor by floor, flats with room sizes, neighbourhood, what is included, brochure, SEO), **Pages**, **Articles**, **Header**, **Footer**, **Form Submissions**.
- The first demo (12 sample projects, old pages, sample pictures, 3 unused forms) is removed. Backup of the old live database and pictures: `project-sources/backup-2026-12-30` (only on this computer).
- The three forms stay from the first demo: Site visit request, Contact message, Brochure request. The content script needs them.

**Questions for the client**
- Pushpo City: 248 or 249 flats? City Green Palace type A: 1,883 or 1,873 sft? Dubai Garden City: 150 shops (text) or 135 (plans)?
- Name: "The Eskaton Imperium" or "The Imperium Eskaton"? Main phone number? Head office Malibagh Moor or Gulshan-1?
- Handover dates, prices and payment plans, papers a buyer can see at the office, year the company was founded.
- 80 car parks for 91 flats in City Green Palace: right?
- The last five articles only had a summary on the old website. The full texts are new: please read them.

## Pictures served from the site (30 Dec 2026)

Vercel Blob is blocked on the free (Hobby) plan until 29 Jan 2027: the account used more than 2,000 Blob "advanced operations" (uploads, lists) in 30 days. So every Media file the live site uses is also kept in `public/pictures` (same file names, committed). `next.config.ts` answers `/api/media/file/<name>` from that folder when the file is there (`SITE_PICTURES`); other files still go to Blob.
- A picture uploaded in the admin now will not work until Blob opens again (or the plan is upgraded). After a new upload, copy its files (all sizes) into `public/pictures` and redeploy.
- Brochure PDFs are not in git, so their downloads come back only with Blob.
- Avoid scripts that upload media again: each upload counts.
