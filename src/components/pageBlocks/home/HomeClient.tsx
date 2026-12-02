'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useMemo, useRef, useState } from 'react'

import { Media } from '@/components/Media'
import type { ListingCard } from '@/lib/property/listingData'
import type { BaseType } from '@/lib/property/constants'
import { projectStatusOptions } from '@/lib/property/constants'
import { formatTaka } from '@/lib/property/section'
import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'

import { Arrow } from '../buttons'
import { HeadingText } from '../text'

/* Goldeneye: interactive parts of the Home blocks (client components). */

/* ------------------------------ Hero search ------------------------------ */

export const HomeSearch: React.FC<{
  locations: string[]
  budgets: { label: string; max: number }[]
  projects: { title: string; slug: string }[]
  searchLabel?: string | null
}> = ({ locations, budgets, projects, searchLabel }) => {
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [project, setProject] = useState('')
  const [budget, setBudget] = useState('')

  const go = (e: React.FormEvent) => {
    e.preventDefault()
    if (project) {
      router.push(`/projects/${project}`)
      return
    }
    const params = new URLSearchParams()
    if (location) params.set('q', location)
    if (budget) params.set('max', budget)
    const qs = params.toString()
    router.push(`/projects${qs ? `?${qs}` : ''}`)
  }

  const cell =
    'flex min-w-0 flex-1 flex-col justify-center gap-0.5 border-ge-line px-5 py-2.5 md:border-r'
  const label = 'text-xs font-semibold tracking-[.04em] text-ge-muted'
  const select =
    'w-full cursor-pointer appearance-none border-0 bg-transparent p-0 text-[15.5px] font-semibold text-ge-ink outline-offset-4'

  return (
    <form
      aria-label="Find a property"
      className="flex flex-col items-stretch gap-1 rounded-[22px] bg-white p-2.5 text-ge-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)] md:flex-row"
      onSubmit={go}
    >
      {locations.length > 0 && (
        <label className={cell}>
          <span className={label}>Location</span>
          <select className={select} onChange={(e) => setLocation(e.target.value)} value={location}>
            <option value="">All of Dhaka</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className={cell}>
        <span className={label}>Project</span>
        <select className={select} onChange={(e) => setProject(e.target.value)} value={project}>
          <option value="">Any project</option>
          {projects.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title}
            </option>
          ))}
        </select>
      </label>
      {budgets.length > 0 && (
        <label className={cn(cell, 'md:border-r-0')}>
          <span className={label}>Budget</span>
          <select className={select} onChange={(e) => setBudget(e.target.value)} value={budget}>
            <option value="">Any budget</option>
            {budgets.map((b) => (
              <option key={b.max} value={b.max}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <button
        className="ge-btn inline-flex min-h-[60px] shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-0 bg-ge-ink px-[30px] text-[15.5px] font-semibold text-white"
        type="submit"
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          stroke="currentColor"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
          width="18"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        {searchLabel || 'Search'}
      </button>
    </form>
  )
}

/* ------------------------------ Properties slider ------------------------------ */

const TYPE_LABEL: Record<BaseType, string> = { land: 'Land', flat: 'Flat', hotel: 'Hotel share' }
const STATUS_CLS: Record<string, string> = {
  ready: 'bg-ge-ok-bg text-ge-ok',
  construction: 'bg-ge-warn-bg text-ge-warn',
  upcoming: 'bg-white text-ge-ink',
}

/** Drag with the mouse to scroll sideways (touch screens scroll by themselves). */
const useDragScroll = () => {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    drag.current = { down: true, x: e.clientX, left: ref.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.down || !ref.current) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    ref.current.scrollLeft = d.left - dx
  }
  const end = () => {
    drag.current.down = false
  }
  // A drag must not open the card link
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }
  return {
    ref,
    onPointerDown,
    onPointerMove,
    onPointerUp: end,
    onPointerLeave: end,
    onClickCapture,
  }
}

export const ProjectsSlider: React.FC<{
  cards: ListingCard[]
  showTypeFilter?: boolean | null
  eyebrow?: string | null
  heading?: string | null
  link?: { label?: string | null; url?: string | null } | null
}> = ({ cards, showTypeFilter, eyebrow, heading, link }) => {
  const [type, setType] = useState<BaseType | 'all'>('all')
  const drag = useDragScroll()
  const types = useMemo(
    () =>
      (['land', 'flat', 'hotel'] as BaseType[]).filter((b) => cards.some((c) => c.baseType === b)),
    [cards],
  )
  const shown = cards.filter((c) => type === 'all' || c.baseType === type)

  const scrollBy = (dir: 1 | -1) => {
    const el = drag.ref.current
    if (el) el.scrollBy({ left: dir * Math.min(424, el.clientWidth * 0.85), behavior: 'smooth' })
  }

  if (!cards.length) return null

  const chip = (on: boolean) =>
    cn(
      'h-[42px] cursor-pointer rounded-full border px-[18px] text-sm font-semibold',
      on ? 'border-ge-ink bg-ge-ink text-white' : 'border-ge-line bg-white text-ge-ink',
    )

  return (
    <section className="pb-20 pt-16 md:pb-24 md:pt-20">
      <div className="ge-wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          {eyebrow && (
            <p className="m-0 mb-3 text-xs font-bold uppercase tracking-[.16em] text-ge-gold-ink">
              {eyebrow}
            </p>
          )}
          {heading && (
            <h2 className="ge-disp m-0 text-[36px] font-semibold leading-none md:text-[56px]">
              <HeadingText text={heading} />
            </h2>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {showTypeFilter !== false && types.length > 1 && (
            <div aria-label="Filter properties" className="flex flex-wrap gap-2" role="group">
              <button
                aria-pressed={type === 'all'}
                className={chip(type === 'all')}
                onClick={() => setType('all')}
                type="button"
              >
                All <span className="ml-1 opacity-60">{cards.length}</span>
              </button>
              {types.map((t) => (
                <button
                  aria-pressed={type === t}
                  className={chip(type === t)}
                  key={t}
                  onClick={() => setType(t)}
                  type="button"
                >
                  {TYPE_LABEL[t]}{' '}
                  <span className="ml-1 opacity-60">
                    {cards.filter((c) => c.baseType === t).length}
                  </span>
                </button>
              ))}
            </div>
          )}
          <div className="hidden gap-2 md:flex">
            <button
              aria-label="Previous"
              className="grid size-[42px] cursor-pointer place-items-center rounded-full border border-ge-line bg-white"
              onClick={() => scrollBy(-1)}
              type="button"
            >
              ‹
            </button>
            <button
              aria-label="Next"
              className="grid size-[42px] cursor-pointer place-items-center rounded-full border border-ge-line bg-white"
              onClick={() => scrollBy(1)}
              type="button"
            >
              ›
            </button>
          </div>
        </div>
      </div>
      <div
        className="ge-noscroll mt-10 cursor-grab snap-x snap-mandatory overflow-x-auto active:cursor-grabbing"
        onClickCapture={drag.onClickCapture}
        onPointerDown={drag.onPointerDown}
        onPointerLeave={drag.onPointerLeave}
        onPointerMove={drag.onPointerMove}
        onPointerUp={drag.onPointerUp}
        ref={drag.ref}
      >
        <div className="flex w-max gap-6 px-5 pb-5 pt-1 md:px-[max(40px,calc((100vw-1280px)/2))]">
          {shown.map((c) => (
            <SliderCard card={c} key={c.id} />
          ))}
        </div>
      </div>
      {link?.label && link.url && (
        <div className="ge-wrap mt-4">
          <Link className="font-semibold text-ge-navy" href={link.url}>
            {link.label}
          </Link>
        </div>
      )}
    </section>
  )
}

const SliderCard: React.FC<{ card: ListingCard }> = ({ card }) => {
  const href = `/projects/${card.slug}`
  const status = card.status
    ? projectStatusOptions.find((o) => o.value === card.status)?.label
    : null
  return (
    <article className="ge-lift flex w-[400px] max-w-[82vw] snap-start flex-col overflow-hidden rounded-[22px] border border-ge-line bg-white">
      <Link
        className="ge-zoom relative block aspect-[5/4] bg-ge-navy"
        draggable={false}
        href={href}
        tabIndex={-1}
      >
        {card.image && (
          <Media
            fill
            imgClassName="object-cover pointer-events-none"
            resource={card.image}
            size="400px"
          />
        )}
        <span className="absolute left-4 top-4 flex gap-1.5">
          {status && card.status && (
            <span
              className={cn('rounded-full px-3 py-1.5 text-xs font-bold', STATUS_CLS[card.status])}
            >
              {status}
            </span>
          )}
          {card.baseType && (
            <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ge-ink">
              {TYPE_LABEL[card.baseType]}
            </span>
          )}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3.5 px-6 pb-6 pt-[22px]">
        <div>
          {card.cardLabel && (
            <p className="m-0 mb-1.5 text-[12.5px] font-bold uppercase tracking-[.06em] text-ge-gold-ink">
              {card.cardLabel}
            </p>
          )}
          <h3 className="ge-disp m-0 text-[26px] font-semibold leading-[1.1]">
            <Link
              className="text-ge-ink no-underline hover:underline"
              draggable={false}
              href={href}
            >
              {card.title}
            </Link>
          </h3>
          {card.location && (
            <p className="m-0 mt-1.5 flex items-center gap-1.5 text-[14.5px] text-ge-muted">
              <svg
                aria-hidden="true"
                className="shrink-0"
                fill="none"
                height="14"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="14"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="line-clamp-1">{card.location}</span>
            </p>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between border-t border-ge-paper-2 pt-3.5">
          <div>
            <span className="block text-xs text-ge-muted">Starting from</span>
            <span className="ge-disp text-2xl font-semibold tabular-nums">
              {card.minPrice !== null ? formatTaka(card.minPrice) : card.startingPrice || '—'}
            </span>
          </div>
          <Link
            className="ge-btn inline-flex h-11 items-center gap-2 rounded-full bg-ge-ink px-[18px] text-sm font-semibold text-white no-underline"
            draggable={false}
            href={href}
          >
            View
            <Arrow size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}

/* ------------------------------ Master plan hotspots ------------------------------ */

export type Spot = {
  id: string
  n: string
  label: string
  note: string | null
  x: number
  y: number
}

export const MasterPlanViewer: React.FC<{
  image: MediaType
  spots: Spot[]
  tag?: string | null
}> = ({ image, spots, tag }) => {
  const [active, setActive] = useState(0)
  const spot = spots[active]
  return (
    <div className="relative aspect-[480/382] min-w-0 flex-[1_1_640px] overflow-hidden rounded-[28px] bg-white">
      <Media
        fill
        imgClassName="object-cover"
        resource={image}
        size="(max-width: 860px) 100vw, 60vw"
      />
      {spots.map((s, i) => (
        <button
          aria-label={s.label}
          aria-pressed={i === active}
          className={cn(
            'ge-pulse absolute -ml-[15px] -mt-[15px] grid size-[30px] cursor-pointer place-items-center rounded-full border-[3px] border-white text-xs font-bold text-white',
            i === active ? 'bg-ge-cta text-white' : 'bg-ge-ink',
          )}
          key={s.id}
          onClick={() => setActive(i)}
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          type="button"
        >
          {s.n}
        </button>
      ))}
      {spot && (
        <div className="absolute bottom-5 left-5 hidden max-w-[300px] rounded-2xl bg-ge-ink px-5 py-[18px] text-white sm:block">
          {tag && (
            <p className="m-0 text-xs font-bold uppercase tracking-[.12em] text-ge-gold">{tag}</p>
          )}
          <p className="ge-disp m-0 mb-1.5 mt-1 text-[22px] font-semibold">{spot.label}</p>
          {spot.note && <p className="m-0 text-sm leading-normal text-[#c5c9da]">{spot.note}</p>}
        </div>
      )}
    </div>
  )
}

/* ------------------------------ Video banner play button ------------------------------ */

const youTubeEmbed = (url: string): string | null => {
  const m = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/.exec(url)
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` : null
}

export const VideoPlay: React.FC<{ url: string; title: string }> = ({ url, title }) => {
  const [open, setOpen] = useState(false)
  const embed = youTubeEmbed(url)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const button = (
    <span className="ge-btn ge-pulse absolute left-1/2 top-[42%] -ml-14 -mt-14 grid size-28 place-items-center rounded-full bg-white">
      <svg aria-hidden="true" fill="#17205a" height="34" viewBox="0 0 24 24" width="34">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  )

  if (!embed) {
    return (
      <a aria-label={`Play: ${title}`} href={url} rel="noopener noreferrer" target="_blank">
        {button}
      </a>
    )
  }
  return (
    <>
      <button
        aria-label={`Play: ${title}`}
        className="cursor-pointer border-0 bg-transparent p-0"
        onClick={() => setOpen(true)}
        type="button"
      >
        {button}
      </button>
      {open && (
        <div
          aria-label={title}
          aria-modal="true"
          className="fixed inset-0 z-[95] grid place-items-center bg-[rgba(23,32,90,.85)] p-4"
          onClick={() => setOpen(false)}
          role="dialog"
        >
          <div
            className="relative aspect-video w-full max-w-[1100px]"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full rounded-2xl border-0"
              src={embed}
              title={title}
            />
            <button
              aria-label="Close video"
              className="absolute -top-12 right-0 grid size-10 cursor-pointer place-items-center rounded-full border-0 bg-white text-xl text-ge-ink"
              onClick={() => setOpen(false)}
              type="button"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  )
}

/* ------------------------------ Construction tracker ------------------------------ */

export type TrackerProject = {
  id: string
  name: string
  location: string | null
  slug: string
  percent: number
  note: string | null
  stages: { id: string; title: string; status: string; date: string | null }[]
  photos: { id: string; image: MediaType; date: string | null; title: string | null }[]
}

export const TrackerTabs: React.FC<{ projects: TrackerProject[]; note?: string | null }> = ({
  projects,
  note,
}) => {
  const [active, setActive] = useState(0)
  const p = projects[active]
  if (!p) return null
  const R = 52
  const C = 2 * Math.PI * R
  const dash = `${(C * Math.max(0, Math.min(100, p.percent))) / 100} ${C}`
  return (
    <>
      {projects.length > 1 && (
        <div
          className="mb-6 flex flex-wrap gap-1 self-start rounded-full bg-ge-paper-2 p-[5px]"
          role="tablist"
        >
          {projects.map((x, i) => (
            <button
              aria-selected={i === active}
              className={cn(
                'h-[42px] cursor-pointer rounded-full border-0 px-[18px] text-sm font-semibold',
                i === active ? 'bg-ge-ink text-white' : 'bg-transparent text-ge-ink',
              )}
              key={x.id}
              onClick={() => setActive(i)}
              role="tab"
              type="button"
            >
              {x.name.replace(/^(Pushpo|GCL)\s+/i, '')}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-6">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-9 rounded-[26px] border border-ge-line bg-white p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-8">
            <div className="relative size-40 shrink-0">
              <svg
                aria-label={`${p.percent} percent complete`}
                height="160"
                role="img"
                viewBox="0 0 120 120"
                width="160"
              >
                <circle cx="60" cy="60" fill="none" r={R} stroke="#edeff5" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  fill="none"
                  r={R}
                  stroke="#ec5a62"
                  strokeDasharray={dash}
                  strokeLinecap="round"
                  strokeWidth="8"
                  style={{ transition: 'stroke-dasharray .9s cubic-bezier(.22,1,.36,1)' }}
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-center">
                <span>
                  <span className="ge-disp block text-[40px] font-semibold leading-none tabular-nums">
                    {p.percent}%
                  </span>
                  <span className="text-xs text-ge-muted">complete</span>
                </span>
              </span>
            </div>
            <div className="min-w-[220px] flex-[1_1_260px]">
              <h3 className="ge-disp m-0 text-[30px] font-semibold">
                <Link
                  className="text-ge-ink no-underline hover:underline"
                  href={`/projects/${p.slug}`}
                >
                  {p.name}
                </Link>
              </h3>
              {p.location && (
                <p className="m-0 mb-3.5 mt-1.5 text-[15px] text-ge-muted">{p.location}</p>
              )}
              {p.note && (
                <p className="m-0 inline-flex items-center gap-2 rounded-full bg-ge-ok-bg px-3.5 py-2 text-[13.5px] font-semibold text-ge-ok">
                  <span className="size-2 rounded-full bg-ge-ok" />
                  {p.note}
                </p>
              )}
            </div>
          </div>
          {p.stages.length > 0 && (
            <ol
              className="m-0 grid list-none gap-3 p-0"
              style={{
                gridTemplateColumns: `repeat(${Math.min(p.stages.length, 5)}, minmax(0, 1fr))`,
              }}
            >
              {p.stages.slice(0, 5).map((s) => (
                <li className="flex flex-col gap-2.5" key={s.id}>
                  <span
                    className={cn(
                      'mr-1 h-1 rounded',
                      s.status === 'done'
                        ? 'bg-ge-ink'
                        : s.status === 'inProgress'
                          ? 'bg-ge-gold'
                          : 'bg-ge-paper-2',
                    )}
                  />
                  <span
                    className={cn(
                      'text-sm font-semibold',
                      s.status === 'upcoming' ? 'text-ge-muted' : 'text-ge-ink',
                    )}
                  >
                    {s.title}
                  </span>
                  {s.date && <span className="text-[12.5px] text-ge-muted">{s.date}</span>}
                </li>
              ))}
            </ol>
          )}
          {note && <p className="m-0 text-[13.5px] text-ge-muted">{note}</p>}
        </div>
        {p.photos.length > 0 && (
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
            <p className="m-0 font-semibold">Latest photo updates</p>
            {p.photos.map((ph) => (
              <figure
                className="ge-lift ge-zoom m-0 flex items-center gap-4 rounded-[18px] border border-ge-line bg-white p-2.5"
                key={ph.id}
              >
                <span className="relative block h-[88px] w-[120px] shrink-0 overflow-hidden rounded-xl bg-ge-navy">
                  <Media fill imgClassName="object-cover" resource={ph.image} size="120px" />
                </span>
                <figcaption>
                  {ph.date && (
                    <span className="block text-[12.5px] font-bold text-ge-gold-ink">
                      {ph.date}
                    </span>
                  )}
                  {ph.title && <span className="mt-0.5 block font-semibold">{ph.title}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

/* ------------------------------ EMI calculator ------------------------------ */

const taka = (n: number) => `৳${Math.round(n).toLocaleString('en-IN')}`

const Slider: React.FC<{
  id: string
  label: string
  value: number
  shown: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  hint?: [string, string]
}> = ({ id, label, value, shown, min, max, step, onChange, hint }) => (
  <div className="flex flex-col gap-1.5">
    <div className="flex items-baseline justify-between gap-3">
      <label className="font-semibold" htmlFor={id}>
        {label}
      </label>
      <span className="ge-disp text-[22px] font-semibold tabular-nums">{shown}</span>
    </div>
    <input
      className="w-full accent-ge-ink"
      id={id}
      max={max}
      min={min}
      onChange={(e) => onChange(Number(e.target.value))}
      step={step}
      type="range"
      value={value}
    />
    {hint && (
      <div className="flex justify-between text-[12.5px] text-ge-muted">
        <span>{hint[0]}</span>
        <span>{hint[1]}</span>
      </div>
    )}
  </div>
)

export const EmiCalculator: React.FC<{
  start: { price: number; down: number; years: number; rate: number }
  note?: string | null
  link?: { label?: string | null; url?: string | null } | null
}> = ({ start, note, link }) => {
  const [price, setPrice] = useState(start.price)
  const [down, setDown] = useState(start.down)
  const [years, setYears] = useState(start.years)
  const [rate, setRate] = useState(start.rate)

  const loan = price * (1 - down / 100)
  const r = rate / 12 / 100
  const n = years * 12
  const emi = r === 0 ? loan / n : (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  const total = emi * n
  const interest = Math.max(0, total - loan)
  const pPct = total > 0 ? Math.round((loan / total) * 100) : 100

  return (
    <div className="flex flex-wrap gap-14">
      <div className="flex flex-[1_1_520px] flex-col gap-8">
        <Slider
          hint={['৳30 Lakh', '৳5 Crore']}
          id="ge-emi-price"
          label="Property price"
          max={50_000_000}
          min={3_000_000}
          onChange={setPrice}
          shown={formatTaka(price)}
          step={500_000}
          value={price}
        />
        <Slider
          id="ge-emi-down"
          label="Down payment"
          max={60}
          min={10}
          onChange={setDown}
          shown={`${down}% · ${formatTaka((price * down) / 100)}`}
          step={5}
          value={down}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-7">
          <Slider
            id="ge-emi-years"
            label="Tenure"
            max={25}
            min={5}
            onChange={setYears}
            shown={`${years} yrs`}
            step={1}
            value={years}
          />
          <Slider
            id="ge-emi-rate"
            label="Interest rate"
            max={14}
            min={7}
            onChange={setRate}
            shown={`${rate}%`}
            step={0.25}
            value={rate}
          />
        </div>
        {note && <p className="m-0 text-[13.5px] text-ge-muted">{note}</p>}
      </div>
      <div className="flex flex-[1_1_420px] flex-col gap-7 rounded-[28px] bg-ge-ink p-8 text-white md:p-10">
        <div>
          <p className="m-0 text-sm text-[#c5c9da]">Estimated monthly instalment</p>
          <p
            aria-live="polite"
            className="ge-disp m-0 mt-1.5 text-[52px] font-semibold leading-none tabular-nums md:text-[76px]"
          >
            {taka(emi)}
          </p>
        </div>
        <div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-ge-navy-2">
            <span className="bg-ge-gold" style={{ width: `${pPct}%` }} />
            <span className="flex-1 bg-[#6F7BB8]" />
          </div>
          <div className="mt-2.5 flex gap-5 text-[13px] text-[#c5c9da]">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] bg-ge-gold" />
              Principal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] bg-[#6F7BB8]" />
              Interest
            </span>
          </div>
        </div>
        <dl className="m-0 flex flex-col">
          {[
            ['Loan amount', formatTaka(loan)],
            ['Total interest', formatTaka(interest)],
            ['Total payable', formatTaka(total)],
          ].map(([k, v], i) => (
            <div className="flex justify-between border-t border-white/10 py-3.5" key={k}>
              <dt className="text-[#c5c9da]">{k}</dt>
              <dd className={cn('m-0 font-semibold tabular-nums', i === 2 && 'text-ge-gold-soft')}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
        {link?.label && link.url && (
          <Link
            className="ge-btn mt-auto inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-ge-cta font-bold text-white no-underline"
            href={link.url}
          >
            {link.label}
            <Arrow />
          </Link>
        )}
      </div>
    </div>
  )
}

/* ------------------------------ Testimonials ------------------------------ */

export type Testimonial = {
  id: string
  quote: string
  name: string
  meta: string | null
  photo: MediaType | null
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export const TestimonialsSwitcher: React.FC<{ heading?: string | null; items: Testimonial[] }> = ({
  heading,
  items,
}) => {
  const [active, setActive] = useState(0)
  const t = items[active]
  if (!t) return null
  const avatar = (x: Testimonial, big: boolean) =>
    x.photo ? (
      <span
        className={cn(
          'relative block shrink-0 overflow-hidden rounded-full',
          big ? 'size-14' : 'size-10',
        )}
      >
        <Media fill imgClassName="object-cover" resource={x.photo} size="56px" />
      </span>
    ) : (
      <span
        className={cn(
          'ge-disp grid shrink-0 place-items-center rounded-full font-semibold',
          big ? 'size-14 bg-ge-ink text-xl text-ge-gold' : 'size-10 bg-ge-paper-2 text-sm',
        )}
      >
        {initialsOf(x.name)}
      </span>
    )
  return (
    <section className="ge-wrap py-16 md:py-[120px]">
      {heading && (
        <h2 className="m-0 mb-10 text-xs font-bold uppercase tracking-[.16em] text-ge-gold-ink">
          {heading}
        </h2>
      )}
      <div className="flex flex-wrap items-start gap-14">
        <figure className="m-0 flex-[2_1_620px]">
          <svg aria-hidden="true" height="44" viewBox="0 0 56 44" width="56">
            <path
              d="M0 44V26C0 11 8 2 22 0l2 6c-8 2-12 8-12 16h10v22zm32 0V26c0-15 8-24 22-26l2 6c-8 2-12 8-12 16h10v22z"
              fill="#ec5a62"
            />
          </svg>
          <blockquote
            aria-live="polite"
            className="ge-disp m-0 mt-6 text-[28px] font-medium leading-[1.18] tracking-[-0.025em] md:text-[40px]"
          >
            {t.quote}
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            {avatar(t, true)}
            <span>
              <span className="block font-semibold">{t.name}</span>
              {t.meta && <span className="text-sm text-ge-muted">{t.meta}</span>}
            </span>
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div
            aria-label="Choose a testimonial"
            className="flex flex-[1_1_320px] flex-col gap-2.5"
            role="tablist"
          >
            {items.map((x, i) => (
              <button
                aria-selected={i === active}
                className={cn(
                  'flex cursor-pointer items-center gap-3.5 rounded-[18px] border px-5 py-[18px] text-left',
                  i === active ? 'border-ge-ink bg-white' : 'border-ge-line bg-transparent',
                )}
                key={x.id}
                onClick={() => setActive(i)}
                role="tab"
                type="button"
              >
                {avatar(x, false)}
                <span>
                  <span className="block font-semibold">{x.name}</span>
                  {x.meta && <span className="text-[13.5px] text-ge-muted">{x.meta}</span>}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
