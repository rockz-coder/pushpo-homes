import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { Media } from '@/components/Media'
import { getListingCards } from '@/lib/property/listingData'
import { formatTaka } from '@/lib/property/section'
import { getProjectPageData } from '@/lib/property/pageData'
import type {
  Form,
  GeBentoBlock,
  GeCompareBlock,
  GeEmiBlock,
  GeFlatSizesBlock,
  GeHomeHeroBlock,
  GeMarqueeBlock,
  GeMasterPlanBlock,
  GeNewsBlock,
  GeProjectsBlock,
  GeTestimonialsBlock,
  GeTrackerBlock,
  GeVideoBlock,
  GeVisitFormBlock,
  Post,
  Project,
} from '@/payload-types'
import { cn } from '@/utilities/ui'

import { Arrow, ButtonRow, linkProps } from '../buttons'
import { LeadForm, type SimpleFormField } from '../LeadForm'
import { Eyebrow, HeadingText, Paragraphs, asMedia } from '../text'
import {
  EmiCalculator,
  HomeSearch,
  MasterPlanViewer,
  ProjectsSlider,
  type Spot,
  TestimonialsSwitcher,
  type TrackerProject,
  TrackerTabs,
  VideoPlay,
} from './HomeClient'
import { HomeHeroNew } from './HomeHeroNew'

/* Goldeneye: Home design blocks (server side: data + static parts). */

const slugOf = (value: unknown): string | null =>
  value && typeof value === 'object' && 'slug' in value ? ((value as Project).slug ?? null) : null

const idOf = (value: unknown): string | null =>
  value && typeof value === 'object' && 'id' in value
    ? String((value as Project).id)
    : value !== null && value !== undefined
      ? String(value)
      : null

const monthYear = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : null
const dayMonth = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : null

/** The resolved section of a property page (template + property's own version). */
const sectionOf = async (slug: string | null, type: string) => {
  if (!slug) return null
  const data = await getProjectPageData(slug, false)
  if (!data) return null
  return {
    project: data.project,
    section: data.sections.find((s) => s.type === type)?.data ?? null,
  }
}

/* ------------------------------ Big hero (Pushpo: Bay Icon style) ------------------------------ */

/** Pushpo: "Use the new hero design" in the admin decides which hero is shown. */
export const HomeHeroBlock: React.FC<GeHomeHeroBlock> = (block) =>
  block.newDesign ? <HomeHeroNew {...block} /> : <HomeHeroClassic {...block} />

const HomeHeroClassic: React.FC<GeHomeHeroBlock> = async (block) => {
  const img = asMedia(block.image)
  const cards = await getListingCards()
  const featuredSlug = slugOf(block.featured)
  const featured = featuredSlug ? await sectionOf(featuredSlug, 'constructionProgress') : null
  const fCard = featuredSlug ? cards.find((c) => c.slug === featuredSlug) : undefined
  const project = featured?.project
  const percent = Number(featured?.section?.overallPercent) || 0
  const total = Number(project?.totalCount) || 0
  const available = fCard?.availableCount ?? Number(project?.availableCount) ?? 0
  const beds = fCard?.bedrooms?.length
    ? Math.min(...fCard.bedrooms) === Math.max(...fCard.bedrooms)
      ? `${fCard.bedrooms[0]} beds`
      : `${Math.min(...fCard.bedrooms)}–${Math.max(...fCard.bedrooms)} beds`
    : null
  const facts: [string, string | null | undefined][] = [
    ['Flats available', total ? `${available} of ${total}` : String(available)],
    ['Price from', fCard?.minPrice ? formatTaka(fCard.minPrice) : project?.startingPrice],
    ['Sizes', project?.plotSizes],
    ['Bedrooms', beds],
  ]

  return (
    <section className="relative overflow-hidden bg-ge-navy text-white">
      {img && (
        <div className="absolute inset-0">
          <Media
            fill
            imgClassName="ge-kb object-cover object-[center_40%]"
            priority
            resource={img}
            size="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,40,35,.93)_0%,rgba(8,53,46,.74)_42%,rgba(8,53,46,.12)_75%),linear-gradient(0deg,rgba(6,40,35,.65),transparent_40%)]" />
          {/* phones: darker so the text stays readable */}
          <div className="absolute inset-0 bg-[rgba(8,53,46,.35)] md:hidden" />
        </div>
      )}
      <div className="ge-wrap relative z-[2] flex min-h-[620px] flex-wrap items-end justify-between gap-10 pb-12 pt-24 md:min-h-[760px] md:pb-[88px]">
        <div className="max-w-[720px] flex-[1_1_560px]">
          {block.eyebrow && (
            <p className="ge-rise m-0 inline-flex items-center gap-3.5 text-[12.5px] font-extrabold uppercase tracking-[.18em] text-ge-gold-light">
              <span className="h-[1.5px] w-[34px] bg-current" />
              {block.eyebrow}
            </p>
          )}
          <h1 className="ge-disp ge-rise m-0 mt-[22px] text-[50px] leading-[1.02] sm:text-[70px] lg:text-[92px] lg:leading-none">
            <HeadingText goldClass="text-ge-gold-light" text={block.heading} />
          </h1>
          {block.text && (
            <div className="ge-rise mt-[26px] max-w-[520px] text-lg leading-[1.6] text-[#e2eee9]">
              <Paragraphs text={block.text} />
            </div>
          )}
          <ButtonRow arrow className="ge-rise mt-[38px]" dark items={block.buttons} />
        </div>

        {project && featuredSlug && (
          <div className="ge-rise w-full rounded-[26px] border-t-4 border-ge-gold bg-white p-[30px] text-ge-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] sm:w-[400px] sm:shrink-0">
            <p className="m-0 flex items-center gap-[9px] text-xs font-extrabold uppercase tracking-[.16em] text-ge-gold-ink">
              <span className="h-[9px] w-[9px] rounded-full bg-ge-ok shadow-[0_0_0_5px_rgba(31,107,74,.18)]" />
              {block.featuredLabel || 'Now building'}
            </p>
            <h2 className="ge-disp m-0 mt-2.5 text-[34px] leading-tight">{project.title}</h2>
            <p className="m-0 mb-[18px] mt-1 text-[14.5px] text-ge-muted">
              {block.featuredNote || project.location}
            </p>
            {percent > 0 && (
              <>
                <span className="block h-1.5 overflow-hidden rounded-full bg-ge-paper-2">
                  <span
                    className="block h-full rounded-full bg-[linear-gradient(90deg,var(--color-ge-gold),var(--color-ge-gold-light))]"
                    style={{ width: `${percent}%` }}
                  />
                </span>
                <span className="mb-[18px] mt-2 flex justify-between text-[12.5px] font-bold text-ge-muted">
                  <span>{percent}% built</span>
                  {project.plotHandover && <span>Handover {project.plotHandover}</span>}
                </span>
              </>
            )}
            <dl className="m-0 grid grid-cols-2 gap-x-5 gap-y-[18px] border-t border-ge-line pt-5">
              {facts
                .filter(([, v]) => v)
                .map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[12.5px] font-semibold text-ge-muted">{label}</dt>
                    <dd className="ge-disp m-0 mt-0.5 text-[21px] leading-snug">{value}</dd>
                  </div>
                ))}
            </dl>
            <Link
              className="ge-btn mt-6 inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-ge-navy-2 font-bold text-white no-underline"
              href={`/projects/${featuredSlug}#plots`}
            >
              Pick your flat <Arrow />
            </Link>
          </div>
        )}
      </div>
      {block.showSearch !== false && (
        <div className="ge-wrap relative z-[3] w-full pb-8 md:pb-12">
          <HomeSearch
            budgets={(block.budgets || []).map((b) => ({ label: b.label, max: b.max }))}
            locations={(block.locations || []).map((l) => l.label).filter(Boolean)}
            projects={cards.map((c) => ({ title: c.title, slug: c.slug }))}
            searchLabel={block.searchLabel}
          />
        </div>
      )}
    </section>
  )
}

/* ------------------------------ Properties slider ------------------------------ */

export const ProjectsBlock: React.FC<GeProjectsBlock> = async (block) => {
  const all = await getListingCards()
  const picked = (block.properties || []).map(idOf).filter(Boolean) as string[]
  const cards = picked.length
    ? (picked.map((id) => all.find((c) => String(c.id) === id)).filter(Boolean) as typeof all)
    : all.slice(0, block.count || 5)
  return (
    <ProjectsSlider
      cards={cards}
      eyebrow={block.eyebrow}
      heading={block.heading}
      link={block.link}
      showTypeFilter={block.showTypeFilter}
    />
  )
}

/* ------------------------------ Tiles (amenities) ------------------------------ */

const ICON_PATHS: Record<string, React.ReactNode> = {
  dumbbell: <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />,
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  car: (
    <>
      <rect height="10" rx="3" width="18" x="3" y="7" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
    </>
  ),
  home: (
    <>
      <path d="M3 21V9l9-6 9 6v12" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M5 22v-4a7 7 0 0 1 14 0v4" />
    </>
  ),
  tree: (
    <>
      <path d="M12 22v-6" />
      <path d="M12 2 5 12h4l-3 5h12l-3-5h4z" />
    </>
  ),
  water: <path d="M12 2s7 7.6 7 12.5A7 7 0 0 1 5 14.5C5 9.6 12 2 12 2z" />,
  wifi: (
    <>
      <path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
      <circle cx="12" cy="19.5" r="1" />
    </>
  ),
  lift: (
    <>
      <rect height="20" rx="2" width="14" x="5" y="2" />
      <path d="m9 9 3-3 3 3M9 15l3 3 3-3" />
    </>
  ),
}

const TILE_SIZE: Record<string, string> = {
  normal: '',
  wide: 'sm:col-span-2',
  tall: 'row-span-2',
  big: 'sm:col-span-2 row-span-2',
}
const TILE_COLOR: Record<string, { box: string; text: string; icon: string }> = {
  white: { box: 'border border-ge-line bg-white', text: 'text-ge-muted', icon: '#4d7c1a' },
  sand: { box: 'bg-ge-gold-soft', text: 'text-[#24413b]', icon: '#0a2f29' },
  navy: { box: 'bg-ge-ink text-white', text: 'text-[#c5d8d1]', icon: '#b5e07a' },
}

export const BentoBlock: React.FC<GeBentoBlock> = ({ heading, text, tiles }) => {
  const list = tiles || []
  if (!list.length) return null
  return (
    <section className="ge-wrap py-16 md:py-[120px]">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
        {heading && (
          <h2 className="ge-disp m-0 max-w-[640px] text-[36px] font-semibold leading-none md:text-[56px]">
            <HeadingText text={heading} />
          </h2>
        )}
        {text && (
          <div className="max-w-[380px] text-base leading-[1.6] text-ge-muted">
            <Paragraphs text={text} />
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 [grid-auto-rows:240px] sm:grid-cols-2 lg:grid-cols-4">
        {list.map((t, i) => {
          const img = asMedia(t.image)
          const size = TILE_SIZE[t.size || 'normal']
          if (img) {
            return (
              <article
                className={cn(
                  'ge-zoom group relative overflow-hidden rounded-[24px] bg-ge-navy text-white',
                  size,
                )}
                key={t.id || i}
              >
                <Media
                  fill
                  imgClassName="object-cover"
                  resource={img}
                  size="(max-width: 860px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,53,46,0)_40%,rgba(8,53,46,.85))]" />
                <div className="absolute inset-x-6 bottom-6">
                  <h3
                    className={cn(
                      'ge-disp m-0 font-semibold',
                      t.size === 'big' ? 'text-[34px]' : 'text-[26px]',
                    )}
                  >
                    {t.title}
                  </h3>
                  {t.text && (
                    <p className="m-0 mt-2 max-w-[420px] text-[15px] text-white/90">{t.text}</p>
                  )}
                </div>
              </article>
            )
          }
          const c = TILE_COLOR[t.color || 'white'] || TILE_COLOR.white
          return (
            <article
              className={cn('flex flex-col justify-between rounded-[24px] p-[26px]', c.box, size)}
              key={t.id || i}
            >
              <svg
                aria-hidden="true"
                fill="none"
                height="34"
                stroke={c.icon}
                strokeWidth="1.6"
                viewBox="0 0 24 24"
                width="34"
              >
                {ICON_PATHS[t.icon || 'home'] || ICON_PATHS.home}
              </svg>
              <div>
                <h3 className="ge-disp m-0 text-2xl font-semibold">{t.title}</h3>
                {t.text && <p className={cn('m-0 mt-1.5 text-[14.5px]', c.text)}>{t.text}</p>}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------ Master plan teaser ------------------------------ */

export const MasterPlanTeaserBlock: React.FC<GeMasterPlanBlock> = async (block) => {
  const slug = slugOf(block.property)
  const found = await sectionOf(slug, 'masterPlan')
  if (!found) return null
  const { project, section } = found
  const image = asMedia(section?.image)
  const hotspots =
    (section?.hotspots as
      | { id?: string; marker?: string; label?: string; note?: string; x?: number; y?: number }[]
      | undefined) || []
  const spots: Spot[] = hotspots.map((h, i) => ({
    id: h.id || String(i),
    n: h.marker || String(i + 1),
    label: h.label || '',
    note: h.note || null,
    x: Number(h.x) || 50,
    y: Number(h.y) || 50,
  }))
  const stats: { label: string; value: string; green?: boolean }[] = [
    { label: 'Total flats', value: String(project.totalCount ?? 0) },
    { label: 'Available', value: String(project.availableCount ?? 0), green: true },
    ...(block.extraLabel && block.extraValue
      ? [{ label: block.extraLabel, value: block.extraValue }]
      : []),
  ]
  return (
    <section className="bg-ge-paper-2">
      <div className="ge-wrap flex flex-wrap items-center gap-14 py-16 md:py-[112px]">
        {image && <MasterPlanViewer image={image} spots={spots} tag={project.title} />}
        <div className="flex flex-[1_1_380px] flex-col gap-[22px]">
          <Eyebrow className="mb-0" text={block.eyebrow} />
          {block.heading && (
            <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[52px]">
              <HeadingText text={block.heading} />
            </h2>
          )}
          {block.text && (
            <div className="text-[16.5px] leading-[1.65] text-ge-muted">
              <Paragraphs text={block.text} />
            </div>
          )}
          <dl
            className="m-0 grid border-t border-[#d2ddd5]"
            style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
          >
            {stats.map((s) => (
              <div className="py-4" key={s.label}>
                <dt className="text-[13px] text-ge-muted">{s.label}</dt>
                <dd
                  className={cn(
                    'ge-disp m-0 mt-0.5 text-[30px] font-semibold tabular-nums',
                    s.green && 'text-ge-ok',
                  )}
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <ButtonRow
            arrow
            items={
              block.buttons?.length
                ? block.buttons
                : [{ label: 'Explore flats', url: `/projects/${slug}#plots`, style: 'solid' }]
            }
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Video banner ------------------------------ */

export const VideoBannerBlock: React.FC<GeVideoBlock> = (block) => {
  const img = asMedia(block.image)
  return (
    <section className="relative flex min-h-[560px] items-end overflow-hidden bg-ge-ink text-white md:min-h-[680px]">
      {img && <Media fill imgClassName="object-cover" resource={img} size="100vw" />}
      <div className="absolute inset-0 bg-[rgba(8,53,46,.55)]" />
      {block.videoUrl && <VideoPlay title={block.heading || 'Video'} url={block.videoUrl} />}
      <div className="ge-wrap relative flex w-full flex-wrap items-end justify-between gap-7 pb-12 md:pb-16">
        <div className="max-w-[640px]">
          <Eyebrow className="text-ge-gold-soft" text={block.eyebrow} />
          {block.heading && (
            <h2 className="ge-disp m-0 text-[38px] font-semibold leading-[.98] md:text-[60px]">
              <HeadingText goldClass="text-ge-gold-light" text={block.heading} />
            </h2>
          )}
        </div>
        <div className="flex flex-col items-start gap-3.5">
          {block.chips && block.chips.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {block.chips.map((c, i) => (
                <span
                  className="rounded-full bg-white/15 px-3.5 py-2 text-[13.5px]"
                  key={c.id || i}
                >
                  {c.text}
                </span>
              ))}
            </div>
          )}
          {block.link?.label && block.link.url && (
            <ButtonRow
              arrow
              items={[{ label: block.link.label, url: block.link.url, style: 'white' }]}
            />
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Construction tracker ------------------------------ */

export const TrackerBlock: React.FC<GeTrackerBlock> = async (block) => {
  const slugs = (block.properties || []).map(slugOf).filter(Boolean) as string[]
  const projects: TrackerProject[] = []
  for (const slug of slugs) {
    const found = await sectionOf(slug, 'constructionProgress')
    if (!found?.section) continue
    const s = found.section as {
      overallPercent?: number
      statusNote?: string
      stages?: { id?: string; title?: string; status?: string; date?: string }[]
      updates?: { id?: string; date?: string; text?: string; photos?: unknown[] }[]
    }
    const photos: TrackerProject['photos'] = []
    for (const u of s.updates || []) {
      for (const p of u.photos || []) {
        const m = asMedia(p)
        if (m && photos.length < 3)
          photos.push({
            id: `${u.id}-${m.id}`,
            image: m,
            date: dayMonth(u.date),
            title: u.text ? u.text.split('\n')[0].slice(0, 80) : null,
          })
      }
    }
    projects.push({
      id: String(found.project.id),
      name: found.project.title,
      location: found.project.location ?? null,
      slug,
      percent: Math.round(Number(s.overallPercent) || 0),
      note: s.statusNote || null,
      stages: (s.stages || []).map((st, i) => ({
        id: st.id || String(i),
        title: st.title || '',
        status: st.status || 'upcoming',
        date: monthYear(st.date),
      })),
      photos,
    })
  }
  if (block.style === 'strip') return <TrackerStrip block={block} project={projects[0] ?? null} />
  if (!projects.length) return null
  return (
    <section className="ge-wrap flex flex-col py-16 md:py-[120px]">
      <div className="mb-8">
        <Eyebrow className="mb-3" text={block.eyebrow} />
        {block.heading && (
          <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[56px]">
            <HeadingText text={block.heading} />
          </h2>
        )}
      </div>
      <TrackerTabs note={block.note} projects={projects} />
    </section>
  )
}

/** Pushpo: heading on the left, short text on the right (draft ".head"). */
const HeadRow: React.FC<{
  eyebrow?: string | null
  heading?: string | null
  text?: string | null
  dark?: boolean
}> = ({ eyebrow, heading, text, dark }) => (
  <div className="relative mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14 lg:flex-nowrap lg:gap-[60px]">
    <div>
      <Eyebrow className={cn('mb-4', dark && 'text-ge-gold-light')} text={eyebrow} />
      {heading && (
        <h2
          className={cn(
            'ge-disp m-0 text-[40px] leading-[1.04] md:text-[60px]',
            dark ? 'text-white' : 'text-ge-navy-2',
          )}
        >
          <HeadingText goldClass={dark ? 'text-ge-gold-light' : undefined} text={heading} />
        </h2>
      )}
    </div>
    {text && (
      <div
        className={cn(
          'max-w-[430px] text-[17px] leading-[1.65]',
          dark ? 'text-[#cfe0d8]' : 'text-ge-muted',
        )}
      >
        <Paragraphs text={text} />
      </div>
    )}
  </div>
)

/** Small tracker card: ring, three stages, quote. */
const TrackerStrip: React.FC<{ block: GeTrackerBlock; project: TrackerProject | null }> = ({
  block,
  project: p,
}) => {
  const photos = (block.photos || [])
    .map((ph) => ({ id: ph.id, image: asMedia(ph.image), caption: ph.caption }))
    .filter((ph) => ph.image)
  if (!photos.length && !p) return null
  // last finished stage, the stage in progress, and the last stage (handover)
  const stages = p?.stages || []
  const done = [...stages].reverse().find((s) => s.status === 'done')
  const now = stages.find((s) => s.status === 'inProgress')
  const last = stages[stages.length - 1]
  const three = [done, now, last].filter(
    (s, i, all): s is NonNullable<typeof s> => !!s && all.indexOf(s) === i,
  )
  const word = (s: { status: string }) =>
    s.status === 'done' ? 'Done' : s.status === 'inProgress' ? 'Now' : 'Target'
  const pct = Math.max(0, Math.min(100, p?.percent ?? 0))
  return (
    <section className="bg-ge-paper-2 py-20 md:py-[120px]">
      <div className="ge-wrap">
        <HeadRow heading={block.heading} text={block.text} />
        {photos.length > 0 && (
          <div className="grid grid-cols-2 gap-3.5 md:gap-[18px] lg:grid-cols-4">
            {photos.map((ph, i) => (
              <figure
                className="ge-zoom relative m-0 h-[180px] overflow-hidden rounded-[24px] bg-ge-navy md:h-[250px]"
                key={ph.id || i}
              >
                <Media fill imgClassName="object-cover" resource={ph.image!} size="(max-width: 1024px) 50vw, 25vw" />
                {ph.caption && (
                  <figcaption className="absolute bottom-4 left-4 rounded-full bg-[rgba(8,53,46,.82)] px-3.5 py-2 text-[13px] font-bold text-white">
                    {ph.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
        {p && (
          <div className="mt-7 grid items-center gap-8 rounded-[28px] border border-ge-line bg-white p-6 md:px-[34px] md:py-[30px] lg:grid-cols-[170px_1fr_300px] lg:gap-10">
            <div
              aria-label={`${p.name}: ${pct} percent built`}
              className="grid size-[150px] place-items-center rounded-full"
              role="img"
              style={{
                background: `conic-gradient(var(--color-ge-gold) 0 ${pct}%, var(--color-ge-paper-2) ${pct}% 100%)`,
              }}
            >
              <span className="grid size-[118px] place-items-center rounded-full bg-white text-center">
                <span>
                  <b className="ge-disp block text-[38px] leading-none tabular-nums text-ge-navy-2">
                    {pct}%
                  </b>
                  <small className="block text-xs font-bold text-ge-muted">
                    {p.name.replace(/^(Pushpo|GCL)\s+/i, '')} built
                  </small>
                </span>
              </span>
            </div>
            <div>
              <Eyebrow className="mb-4" text={block.eyebrow} />
              {three.length > 0 && (
                <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-3">
                  {three.map((s) => (
                    <li
                      className={cn(
                        'border-t-[3px] pt-3.5',
                        s.status === 'done'
                          ? 'border-ge-navy-2'
                          : s.status === 'inProgress'
                            ? 'border-ge-gold'
                            : 'border-ge-paper-2',
                      )}
                      key={s.id}
                    >
                      <b className="block text-[15px]">{s.title}</b>
                      <span className="text-[13px] text-ge-muted">
                        {word(s)}
                        {s.date ? ` · ${s.date}` : ''}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <Link
                className="mt-4 inline-block text-sm font-bold text-ge-gold-ink"
                href={`/projects/${p.slug}`}
              >
                See {p.name} →
              </Link>
            </div>
            {block.quote && (
              <blockquote className="m-0 lg:border-l lg:border-ge-line lg:pl-[34px]">
                <p className="ge-disp m-0 text-xl italic leading-[1.4] text-ge-navy-2">
                  “{block.quote}”
                </p>
                {block.quoteBy && (
                  <span className="mt-3 block text-[13.5px] font-bold text-ge-muted">
                    {block.quoteBy}
                  </span>
                )}
              </blockquote>
            )}
          </div>
        )}
        {block.note && <p className="m-0 mt-4 text-[13.5px] text-ge-muted">{block.note}</p>}
      </div>
    </section>
  )
}

/* ------------------------------ Flat sizes ------------------------------ */

const PLAN_PATHS: Record<string, { w: number; d: string }> = {
  '1': { w: 120, d: 'M60 4v50M4 54h70M74 54v38M90 4v30h26' },
  '2': { w: 128, d: 'M52 4v46M4 50h80M84 50v42M84 30h40M104 4v26' },
  '3': { w: 136, d: 'M46 4v44M4 48h86M90 48v44M90 28h42M112 4v24M46 70h44' },
  '4': { w: 136, d: 'M4 48h128M50 4v44M86 48v44M100 4v44M24 66h20M24 76h20M24 86h20' },
}

export const FlatSizesBlock: React.FC<GeFlatSizesBlock> = (block) => {
  const sizes = block.sizes || []
  if (!sizes.length) return null
  return (
    <section className="relative overflow-hidden bg-ge-navy py-20 text-white md:py-[120px]">
      <span
        aria-hidden="true"
        className="absolute -right-[180px] -top-[180px] size-[620px] rounded-full border border-[rgba(181,224,122,.18)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[90px] -top-[90px] size-[440px] rounded-full border border-[rgba(181,224,122,.12)]"
      />
      <div className="ge-wrap relative">
        <HeadRow dark eyebrow={block.eyebrow} heading={block.heading} text={block.text} />
        <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {sizes.map((s, i) => {
            const plan = PLAN_PATHS[s.plan || '1'] || PLAN_PATHS['1']
            const card = (
              <>
                <span className="mb-[22px] grid h-[150px] place-items-center rounded-[14px] border border-dashed border-white/20 bg-white/[.04]">
                  <svg
                    aria-hidden="true"
                    fill="none"
                    height="96"
                    stroke={s.highlight ? 'rgba(255,255,255,.65)' : 'rgba(255,255,255,.55)'}
                    strokeWidth="2"
                    viewBox={`0 0 ${plan.w} 96`}
                    width={plan.w}
                  >
                    <rect height="88" width={plan.w - 8} x="4" y="4" />
                    <path d={plan.d} />
                  </svg>
                </span>
                <span className="ge-disp block text-[38px] leading-none">
                  {s.size}
                  <small className="ml-1.5 font-sans text-[15px] font-bold text-[#bfd3ca]">
                    {s.unit || 'sqft'}
                  </small>
                </span>
                {s.tag && (
                  <span className="mt-2.5 block text-[12.5px] font-extrabold uppercase tracking-[.1em] text-ge-gold-light">
                    {s.tag}
                  </span>
                )}
                <span className="mt-[18px] flex justify-between border-t border-white/10 pt-3.5 text-[12.5px] text-[#c3d6cd]">
                  {s.beds != null && (
                    <span>
                      <b className="ge-disp block text-[23px] font-medium text-white">{s.beds}</b>
                      beds
                    </span>
                  )}
                  {s.baths != null && (
                    <span>
                      <b className="ge-disp block text-[23px] font-medium text-white">{s.baths}</b>
                      baths
                    </span>
                  )}
                  {s.price && (
                    <span>
                      <b className="ge-disp block text-[23px] font-medium text-white">{s.price}</b>
                      from
                    </span>
                  )}
                </span>
              </>
            )
            const cls = cn(
              'block rounded-[24px] border px-[26px] pb-[26px] pt-7 text-white no-underline',
              s.highlight
                ? 'border-[rgba(181,224,122,.55)] bg-[linear-gradient(180deg,rgba(181,224,122,.2),rgba(181,224,122,.04))]'
                : 'border-white/10 bg-white/5',
              s.url && 'ge-lift',
            )
            return s.url ? (
              <Link className={cls} href={s.url} key={s.id || i}>
                {card}
              </Link>
            ) : (
              <div className={cls} key={s.id || i}>
                {card}
              </div>
            )
          })}
        </div>
        {!!block.perks?.length && (
          <ul className="m-0 mt-14 flex list-none flex-wrap gap-x-10 gap-y-3 border-t border-white/[.12] p-0 pt-[34px] text-[15px] font-semibold text-[#d6e5de]">
            {block.perks.map((p, i) => (
              <li key={p.id || i}>
                <span aria-hidden="true" className="mr-2.5 text-[11px] text-ge-gold-light">
                  ◆
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/* ------------------------------ EMI calculator ------------------------------ */

export const EmiBlock: React.FC<GeEmiBlock> = (block) => (
  <section className="bg-white" id="emi">
    <div className="ge-wrap grid items-center gap-12 py-20 md:py-[120px] lg:grid-cols-[1fr_640px] lg:gap-20">
      <div>
        <Eyebrow className="mb-4" text={block.eyebrow} />
        {block.heading && (
          <h2 className="ge-disp m-0 text-[40px] leading-[1.04] md:text-[60px]">
            <HeadingText text={block.heading} />
          </h2>
        )}
        {block.text && (
          <div className="mb-[30px] mt-6 text-lg leading-[1.65] text-ge-muted">
            <Paragraphs text={block.text} />
          </div>
        )}
        {!!block.points?.length && (
          <ul className="m-0 grid list-none gap-3.5 p-0">
            {block.points.map((p, i) => (
              <li className="flex items-center gap-3 font-semibold" key={p.id || i}>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ge-gold-soft text-[13px] font-extrabold text-ge-gold-ink">
                  ✓
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        )}
      </div>
      <EmiCalculator
        link={block.link}
        note={block.note}
        start={{
          price: block.price || 12_000_000,
          down: block.down || 20,
          years: block.years || 15,
          rate: block.rate || 10,
        }}
      />
    </div>
  </section>
)

/* ------------------------------ Comparison table ------------------------------ */

export const CompareBlock: React.FC<GeCompareBlock> = (block) => {
  const rows = block.rows || []
  if (!rows.length) return null
  return (
    <section className="bg-ge-paper-2">
      <div className="ge-wrap flex flex-wrap gap-14 py-16 md:py-[112px]">
        <div className="flex flex-[1_1_340px] flex-col gap-5">
          <Eyebrow className="mb-0" text={block.eyebrow} />
          {block.heading && (
            <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[52px]">
              <HeadingText text={block.heading} />
            </h2>
          )}
          {block.text && (
            <div className="text-[16.5px] leading-[1.65] text-ge-muted">
              <Paragraphs text={block.text} />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-[2_1_640px] overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-[22px] bg-white">
            <thead>
              <tr className="text-left text-[13px] text-ge-muted">
                <th className="px-6 py-5 font-semibold" scope="col" />
                <th className="px-6 py-5 font-semibold" scope="col">
                  {block.colA}
                </th>
                <th className="bg-ge-gold-soft px-6 py-5 font-bold text-ge-ink" scope="col">
                  {block.colB}
                </th>
              </tr>
            </thead>
            <tbody className="text-[15px]">
              {rows.map((r, i) => (
                <tr className="border-t border-ge-paper-2" key={r.id || i}>
                  <th className="px-6 py-[18px] text-left font-semibold" scope="row">
                    {r.label}
                  </th>
                  <td className="px-6 py-[18px] text-ge-muted">{r.a}</td>
                  <td className="bg-[#eef7e4] px-6 py-[18px] font-semibold">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Testimonials ------------------------------ */

export const TestimonialsBlock: React.FC<GeTestimonialsBlock> = ({ heading, items }) => (
  <TestimonialsSwitcher
    heading={heading}
    items={(items || []).map((t, i) => ({
      id: t.id || String(i),
      quote: t.quote,
      name: t.name,
      meta: t.meta ?? null,
      photo: asMedia(t.photo),
    }))}
  />
)

/* ------------------------------ Moving text strip ------------------------------ */

export const MarqueeBlock: React.FC<GeMarqueeBlock> = ({ items }) => {
  const list = items || []
  if (!list.length) return null
  // The list is shown twice so the strip can loop without a gap
  const row = (copy: number) =>
    list.map((it, i) => (
      <span
        aria-hidden={copy > 0 || undefined}
        className="inline-flex items-center gap-2.5 pr-16"
        key={`${copy}-${it.id || i}`}
      >
        {it.star && <span className="text-ge-gold">★</span>}
        {it.text}
      </span>
    ))
  return (
    <section
      aria-label="Awards and partners"
      className="overflow-hidden border-y border-ge-line bg-white py-[30px]"
    >
      <div className="ge-marquee whitespace-nowrap text-[17px] font-semibold text-ge-muted">
        {row(0)}
        {row(1)}
      </div>
    </section>
  )
}

/* ------------------------------ Enquiry form (site visit) ------------------------------ */

const getPropertyTitles = cache(async () => (await getListingCards()).map((c) => c.title))

const FIELD_TYPES = ['text', 'email', 'textarea', 'select', 'number', 'checkbox']

export const toFormFields = (form: Form): SimpleFormField[] =>
  (form.fields || [])
    .filter((f) => FIELD_TYPES.includes(f.blockType) && 'name' in f && f.name)
    .map((f) => {
      const field = f as {
        blockType: string
        name: string
        label?: string | null
        required?: boolean | null
        defaultValue?: unknown
        options?: { label: string; value: string }[] | null
      }
      return {
        blockType: field.blockType,
        name: field.name,
        label: field.label ?? null,
        required: field.required ?? false,
        defaultValue:
          typeof field.defaultValue === 'string' || typeof field.defaultValue === 'number'
            ? String(field.defaultValue)
            : null,
        options: field.options?.map((o) => ({ label: o.label, value: o.value })) ?? null,
      }
    })

export const VisitFormBlock: React.FC<GeVisitFormBlock> = async (block) => {
  const form = block.form && typeof block.form === 'object' ? (block.form as Form) : null
  const fields = form ? toFormFields(form) : []
  const properties = fields.some((f) => f.name === 'property') ? await getPropertyTitles() : []
  const phoneHref = block.phone ? `tel:${block.phone.replace(/[^\d+]/g, '')}` : null
  return (
    <section className="ge-wrap scroll-mt-6 py-16 md:py-[120px]" id={block.anchor || 'visit'}>
      <div className="flex flex-col overflow-hidden rounded-[32px] border border-ge-line bg-white md:flex-row">
        <div className="flex flex-[0_1_440px] flex-col gap-7 bg-ge-ink px-8 py-10 text-white md:px-11 md:py-[52px]">
          <Eyebrow className="mb-0 text-ge-gold" text={block.eyebrow} />
          {block.heading && (
            <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[46px]">
              <HeadingText goldClass="text-ge-gold-light" text={block.heading} />
            </h2>
          )}
          {block.points && block.points.length > 0 && (
            <ul className="m-0 flex list-none flex-col gap-[18px] p-0">
              {block.points.map((p, i) => (
                <li className="flex gap-3" key={p.id || i}>
                  <svg
                    aria-hidden="true"
                    className="shrink-0"
                    fill="none"
                    height="22"
                    stroke="#8cc540"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="22"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                  <span>
                    <strong className="block font-semibold">{p.title}</strong>
                    {p.text && <span className="text-sm text-[#c5d8d1]">{p.text}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {block.phone && phoneHref && (
            <div className="mt-auto rounded-[18px] bg-ge-navy p-5">
              {block.phoneLabel && (
                <p className="m-0 text-[13px] text-[#c5d8d1]">{block.phoneLabel}</p>
              )}
              <a
                className="ge-disp mt-1 block text-[26px] font-semibold text-white no-underline"
                href={phoneHref}
              >
                {block.phone}
              </a>
              {block.phoneNote && (
                <p className="m-0 mt-1 text-[13px] text-[#c5d8d1]">{block.phoneNote}</p>
              )}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-[1_1_560px] px-6 py-10 md:px-12 md:py-[52px]">
          <LeadForm
            fields={fields}
            formId={form?.id ?? null}
            properties={properties}
            submitLabel={block.submitLabel}
            successText={block.successText}
            successTitle={block.successTitle}
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Latest news ------------------------------ */

export const NewsBlock: React.FC<GeNewsBlock> = async (block) => {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'posts',
    draft: false,
    overrideAccess: false,
    depth: 1,
    limit: block.count || 3,
    sort: '-publishedAt',
    select: {
      title: true,
      slug: true,
      heroImage: true,
      meta: true,
      categories: true,
      publishedAt: true,
    },
  })
  const posts = res.docs as Post[]
  if (!posts.length) return null
  return (
    <section className="ge-wrap pb-16 md:pb-[120px]">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        {block.heading && (
          <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[52px]">
            <HeadingText text={block.heading} />
          </h2>
        )}
        {block.link?.label && block.link.url && (
          <Link
            className="font-semibold text-ge-navy"
            href={block.link.url}
            {...linkProps(block.link.url)}
          >
            {block.link.label}
          </Link>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
        {posts.map((post) => {
          const img = asMedia(post.heroImage) || asMedia(post.meta?.image)
          const cat = (post.categories || []).find((c) => typeof c === 'object')
          const label = [
            cat && typeof cat === 'object' ? cat.title : null,
            dayMonth(post.publishedAt),
          ]
            .filter(Boolean)
            .join(' · ')
          return (
            <Link
              className="ge-lift flex flex-col gap-4 rounded-[20px] text-ge-ink no-underline"
              href={`/posts/${post.slug}`}
              key={post.id}
            >
              <span className="ge-zoom relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-ge-navy">
                {img && (
                  <Media
                    fill
                    imgClassName="object-cover"
                    resource={img}
                    size="(max-width: 860px) 100vw, 33vw"
                  />
                )}
              </span>
              {label && (
                <span className="text-[13px] font-bold uppercase tracking-[.06em] text-ge-gold-ink">
                  {label}
                </span>
              )}
              <span className="ge-disp text-2xl font-semibold leading-[1.15]">{post.title}</span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
