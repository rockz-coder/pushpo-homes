import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Media } from '@/components/Media'
import { PushpoLogo } from '@/components/PushpoLogo'
import { projectStatusOptions } from '@/lib/property/constants'
import { getListingCards } from '@/lib/property/listingData'
import { getProjectPageData } from '@/lib/property/pageData'
import { formatTaka } from '@/lib/property/section'
import type { Page, Project } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { linkHref, telHref } from '@/utilities/linkHref'

import { type ButtonItem, linkProps } from '../pageBlocks/buttons'
import { HeadingText, Paragraphs } from '../pageBlocks/text'
import { LiftHeader, MonthNote, SizePicker } from './LiftClient'
import { LiftEngine } from './LiftEngine'

/*
 * Pushpo: home design "Ride the lift" (Pages → sidebar "Home page design").
 * The page is a building cut open at the front: the roof garden at the top, the car park at the
 * end. Every section is one furnished floor (3D: ./rooms.js), and a lift goes down with the page.
 * It uses the same sections and live prices as the classic home page.
 * Styles: src/app/(frontend)/home-lift.css.
 */

type LayoutBlock = Page['layout'][number]
type Block<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>
const HL = 'pl-hl'

/** Which room belongs to which section, and its name in the lift. */
const ROOMS: Partial<Record<LayoutBlock['blockType'], { room: string; name: string }>> = {
  geHomeHero: { room: 'roof', name: 'Roof garden' },
  geProjects: { room: 'living', name: 'Our projects' },
  geFlatSizes: { room: 'bedroom', name: 'Flat sizes' },
  geEmi: { room: 'kitchen', name: 'Monthly payment' },
  geTracker: { room: 'site', name: 'Building now' },
  geSteps: { room: 'study', name: 'Papers' },
  geCtaBand: { room: 'lobby', name: 'Visit us' },
}

const H2: React.FC<{ text?: string | null }> = ({ text }) =>
  text ? (
    <h2>
      <HeadingText goldClass={HL} text={text} />
    </h2>
  ) : null

const Buttons: React.FC<{ items?: ButtonItem[] | null }> = ({ items }) => {
  const list = (items || []).filter((b) => b.label && b.url)
  return list.length ? (
    <div className="pl-row">
      {list.map((b, i) => (
        <Link
          className={b.style === 'outline' || b.style === 'white' ? 'pl-link' : 'pl-btn'}
          href={b.url!}
          key={b.id || i}
          {...linkProps(b.url)}
        >
          {b.label}
        </Link>
      ))}
    </div>
  ) : null
}

const slugOf = (v: unknown) =>
  v && typeof v === 'object' && 'slug' in v ? ((v as Project).slug ?? null) : null

const Projects: React.FC<{ block: Block<'geProjects'> }> = async ({ block }) => {
  const cards = await getListingCards()
  const chosen = (block.properties || []).map(slugOf).filter(Boolean)
  const list = (
    chosen.length ? chosen.flatMap((s) => cards.filter((c) => c.slug === s)) : cards
  ).slice(0, 3)
  return (
    <>
      <H2 text={block.heading} />
      <ul className="pl-frames">
        {list.map((c) => (
          <li key={c.id}>
            <Link href={`/projects/${c.slug}`}>
              <span className="pl-frame">
                {c.image && (
                  <Media fill imgClassName="pl-cover" resource={c.image} size="(max-width: 900px) 80vw, 300px" />
                )}
              </span>
              <span className="pl-tag">
                <b>{c.title}</b>
                {c.location && <span>{c.location}</span>}
                <span>
                  {projectStatusOptions.find((o) => o.value === c.status)?.label}
                  {c.handoverYear && c.status !== 'ready' ? `, ${c.handoverYear}` : ''}
                </span>
                <strong>
                  {c.minPrice ? `From ${formatTaka(c.minPrice)}` : c.startingPrice || 'Price on request'}
                </strong>
                {c.availableCount > 0 && <em>{c.availableCount} flats left</em>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {block.link?.label && block.link.url && (
        <Link className="pl-link" href={block.link.url}>
          {block.link.label}
        </Link>
      )}
    </>
  )
}

const month = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : null

const Building: React.FC<{ block: Block<'geTracker'> }> = async ({ block }) => {
  const slug = (block.properties || []).map(slugOf).find(Boolean)
  const data = slug ? await getProjectPageData(slug, false) : null
  const s = data?.sections.find((x) => x.type === 'constructionProgress')?.data as
    | {
        overallPercent?: number
        stages?: { id?: string; title?: string; status?: string; date?: string }[]
      }
    | undefined
  // Oldest first; the list is drawn from the ground up
  const stages = [...(s?.stages || [])].sort((a, b) => (a.date || '9').localeCompare(b.date || '9'))
  return (
    <>
      <H2 text={block.heading} />
      {block.text && (
        <div className="pl-text">
          <Paragraphs text={block.text} />
        </div>
      )}
      {data && s && (
        <div className="pl-progress">
          <p className="pl-percent">
            <b>{Math.round(Number(s.overallPercent) || 0)}%</b>
            <span>
              of <Link href={`/projects/${slug}`}>{data.project.title}</Link> is built
            </span>
          </p>
          <ol>
            {stages.map((x, i) => (
              <li className={x.status} key={x.id || i}>
                <b>{x.title}</b>
                <span>
                  {x.status === 'done' ? 'Done' : x.status === 'inProgress' ? 'Working on it now' : 'Planned'}
                  {x.date ? `, ${month(x.date)}` : ''}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  )
}

const Content: React.FC<{ block: LayoutBlock }> = ({ block }) => {
  switch (block.blockType) {
    case 'geHomeHero':
      return (
        <>
          <h1>
            <HeadingText goldClass={HL} text={block.heading} />
          </h1>
          <div className="pl-text">
            <Paragraphs text={block.text} />
          </div>
          <Buttons items={block.buttons} />
        </>
      )
    case 'geProjects':
      return <Projects block={block} />
    case 'geFlatSizes': {
      const sizes = block.sizes || []
      return (
        <>
          <H2 text={block.heading} />
          <SizePicker
            sizes={sizes.map((s) => ({
              size: s.size,
              unit: s.unit ?? null,
              tag: s.tag ?? null,
              beds: s.beds ?? null,
              baths: s.baths ?? null,
              price: s.price ?? null,
              plan: s.plan || '1',
              url: s.url ?? null,
            }))}
            start={Math.max(0, sizes.findIndex((s) => s.highlight))}
          />
          {!!block.perks?.length && (
            <p className="pl-perks">{block.perks.map((p) => p.text).join(' · ')}</p>
          )}
        </>
      )
    }
    case 'geEmi':
      return (
        <div className="pl-emi">
          <div>
            <H2 text={block.heading} />
            <div className="pl-text">
              <Paragraphs text={block.text} />
            </div>
            <ul className="pl-ticks">
              {(block.points || []).map((p, i) => (
                <li key={p.id || i}>{p.text}</li>
              ))}
            </ul>
          </div>
          <MonthNote
            link={block.link}
            note={block.note}
            start={{
              price: block.price || 12_000_000,
              down: block.down ?? 20,
              years: block.years || 15,
              rate: block.rate ?? 10,
            }}
          />
        </div>
      )
    case 'geTracker':
      return <Building block={block} />
    case 'geSteps':
      return (
        <>
          <H2 text={block.heading} />
          <ul className="pl-papers">
            {(block.steps || []).map((s, i) => (
              <li key={s.id || i}>
                <h3>{s.title}</h3>
                <Paragraphs text={s.text} />
              </li>
            ))}
          </ul>
        </>
      )
    case 'geCtaBand':
      return (
        <>
          <H2 text={block.heading} />
          <div className="pl-text">
            <Paragraphs text={block.text} />
          </div>
          <Buttons items={block.links} />
        </>
      )
    default:
      return null
  }
}

export const HomeLift: React.FC<{ blocks: LayoutBlock[] }> = async ({ blocks }) => {
  const [header, footer] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('footer', 1)(),
  ])
  const links = (header?.navItems || []).flatMap(({ link }) => {
    const url = linkHref(link)
    return url && url !== '/' && link.label ? [{ label: link.label, url }] : []
  })
  const floors = blocks.filter((b) => ROOMS[b.blockType])
  /** R at the top, then the numbers down to G, and P for the car park */
  const code = (i: number) =>
    i === 0 ? 'R' : i === floors.length ? 'P' : i === floors.length - 1 ? 'G' : String(floors.length - 1 - i)

  return (
    <div className="pl">
      <div aria-hidden="true" className="pl-house" />
      <LiftHeader cta={header?.cta} links={links} phone={header?.contact?.phone} />

      <nav aria-label="Lift: go to a floor" className="pl-lift">
        <span aria-hidden="true" className="pl-car" />
        {[...floors.map((b) => ROOMS[b.blockType]!.name), 'Contact'].map((name, i) => (
          <a aria-label={name} data-lift href={`#floor-${code(i)}`} key={i}>
            {code(i)}
            <span>{name}</span>
          </a>
        ))}
      </nav>

      {blocks.map((block, n) => {
        const i = floors.indexOf(block)
        // Any other section keeps its normal look
        if (i < 0)
          return (
            <div className="pl-plain" key={block.id || n}>
              <RenderBlocks blocks={[block]} />
            </div>
          )
        const { room } = ROOMS[block.blockType]!
        return (
          <section
            className={`pl-f pl-${room}`}
            data-floor={code(i)}
            data-room={room}
            id={`floor-${code(i)}`}
            key={block.id || n}
          >
            <div className="pl-c">
              <Content block={block} />
            </div>
          </section>
        )
      })}

      <footer
        className="pl-f pl-parking"
        data-floor="P"
        data-room="parking"
        id={`floor-${code(floors.length)}`}
      >
        <div className="pl-c">
          <PushpoLogo height={64} variant="light" />
          {footer?.about && <p className="pl-text">{footer.about}</p>}
          <div className="pl-ft">
            {(footer?.columns || []).map((c, i) => (
              <nav aria-label={c.title} key={c.id || i}>
                <p>{c.title}</p>
                <ul>
                  {(c.links || []).map(({ link }, j) => {
                    const url = linkHref(link)
                    return url ? (
                      <li key={j}>
                        <Link href={url}>{link.label}</Link>
                      </li>
                    ) : null
                  })}
                </ul>
              </nav>
            ))}
            {footer?.headOffice && (
              <address>
                <p>{footer.headOffice.title}</p>
                {footer.headOffice.address && <span>{footer.headOffice.address}</span>}
                {footer.headOffice.phone && (
                  <a href={telHref(footer.headOffice.phone)}>{footer.headOffice.phone}</a>
                )}
                {footer.headOffice.email && (
                  <a href={`mailto:${footer.headOffice.email}`}>{footer.headOffice.email}</a>
                )}
                {footer.headOffice.hours && <span>{footer.headOffice.hours}</span>}
              </address>
            )}
          </div>
          <div className="pl-bar">
            <p>{footer?.copyright}</p>
            {(footer?.navItems || []).map(({ link }, i) => {
              const url = linkHref(link)
              return url ? (
                <Link href={url} key={i}>
                  {link.label}
                </Link>
              ) : null
            })}
          </div>
        </div>
      </footer>
      <LiftEngine />
    </div>
  )
}
