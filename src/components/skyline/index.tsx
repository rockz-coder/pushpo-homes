import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import RichText from '@/components/RichText'
import type { Form, Page } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { telHref } from '@/utilities/linkHref'

import { HeadingText, isExternal, Paragraphs } from '../pageBlocks/text'
import { ArticleCards, getArticles } from './articles'
import { Build } from './Build'
import { Contact } from './Contact'
import { getBuildings, picture } from './data'
import { Life } from './Life'
import { Lineup } from './Lineup'
import {
  complex,
  crumbs,
  EMAIL,
  Faq,
  ForGoogle,
  formFields,
  H2,
  Photo,
  plain,
  questions,
  SOCIAL,
  VisitSection,
} from './parts'
import { People } from './People'
import { Places } from './Places'
import { Plans } from './Plans'
import { Rise } from './Rise'
import { SkyTop } from './SkyTop'
import { Street } from './Street'
import { Compare, FlatList } from './Tables'
import { Tower } from './Tower'
import type { Building } from './types'
import { Walk } from './Walk'
import { Words } from './Words'

/*
 * Pushpo: the design of the website, "Skyline, day and night". Every page is made of sections
 * (Pages → Content); this file draws each of them. The facts of the buildings come from Projects.
 * Styles: src/app/(frontend)/skyline.css and skyline-pages.css, all inside .sk.
 */
type LayoutBlock = Page['layout'][number]
type Of<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>
type Section<T extends LayoutBlock['blockType']> = React.FC<{
  block: Of<T>
  buildings: Building[]
  /** the first section of the page has the h1 */
  first: boolean
}>

const Go: React.FC<{ url: string; className?: string; children: React.ReactNode }> = ({
  url,
  className,
  children,
}) =>
  isExternal(url) || /^(#|tel:|mailto:)/.test(url) ? (
    <a className={className} href={url}>
      {children}
    </a>
  ) : (
    <Link className={className} href={url}>
      {children}
    </Link>
  )
const Head: React.FC<{ heading?: string | null; text?: string | null; first?: boolean }> = ({
  heading,
  text,
  first,
}) => (
  <div className="sk-head" data-rise={first ? undefined : true}>
    <H2 first={first} text={heading} />
    {text && <p>{text}</p>}
  </div>
)

const HomeHero: Section<'geHomeHero'> = ({ block, buildings }) => (
  <Street buildings={buildings}>
    <h1>
      <HeadingText goldClass="sk-em" text={block.heading} />
    </h1>
    {block.text && <p>{block.text}</p>}
    <div className="sk-row">
      {(block.buttons || []).map((b, i) => (
        <Go className={i ? 'sk-link' : 'sk-btn'} key={b.id || i} url={b.url || '#'}>
          {b.label}
        </Go>
      ))}
    </div>
  </Street>
)

const Hero: Section<'geHero'> = ({ block }) => (
  <SkyTop sky={block.sky || 'day'} street={block.street || 'all'}>
    <h1>
      <HeadingText goldClass="sk-em" text={block.heading} />
    </h1>
    {block.text && <p>{block.text}</p>}
  </SkyTop>
)

const ImageText: Section<'geImageText'> = ({ block }) => {
  const pic = picture(block.image)
  const link = block.link
  return (
    <section className={`sk-about ${block.stats?.length ? '' : 'plain'}`}>
      <div className="sk-wrap sk-about-in">
        <div data-rise>
          <H2 text={block.heading} />
        </div>
        <div className="sk-about-t" data-rise>
          <Paragraphs text={block.text} />
          {block.checklist && block.checklist.length > 0 && (
            <ul>
              {block.checklist.map((c) => (
                <li key={c.id || c.text}>{c.text}</li>
              ))}
            </ul>
          )}
          {link?.url && link.label && (
            <Go className="sk-link" url={link.url}>
              {link.label}
            </Go>
          )}
        </div>
        {pic && <Photo pic={pic} sizes="(max-width: 1000px) 100vw, 66vw" />}
        {block.stats && block.stats.length > 0 && (
          <dl data-rise>
            {block.stats.map((s) => (
              <div key={s.id || s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

const Towers: Section<'geTowers'> = ({ block, buildings }) => (
  <section className="sk-towers" id="projects">
    <div className="sk-wrap">
      <Head heading={block.heading} text={block.text} />
    </div>
    {buildings.map((b) => (
      <Tower b={b} key={b.slug} />
    ))}
  </section>
)

const Compared: Section<'geLineup'> = ({ block, buildings, first }) => (
  <>
    <Lineup buildings={buildings}>
      {first ? (
        <h1>
          <HeadingText goldClass="sk-em" text={block.heading} />
        </h1>
      ) : (
        <H2 text={block.heading} />
      )}
      {block.text && <p>{block.text}</p>}
    </Lineup>
    <section className="sk-wrap" id="compare">
      <Compare buildings={buildings} facts heading={block.tableHeading} />
    </section>
  </>
)

const FloorPlans: Section<'gePlans'> = ({ block, buildings, first }) => {
  const list = buildings.filter((b) => b.flats.length)
  if (!list.length) return null
  return (
    <>
      <section className={`sk-plans ${first ? 'first' : ''}`} id="plans">
        <div className="sk-wrap">
          <Head first={first} heading={block.heading} text={block.text} />
          <Plans buildings={list} note={block.note} />
        </div>
      </section>
      {block.list && (
        <section aria-label="Every flat type" className="sk-list">
          <FlatList buildings={list} />
        </section>
      )}
    </>
  )
}

const Addresses: Section<'gePlaces'> = ({ block, buildings }) => (
  <section className="sk-where" id="places">
    <div className="sk-wrap">
      <Head heading={block.heading} text={block.text} />
      <Places buildings={buildings} />
    </div>
  </section>
)

const LifeInside: Section<'geLife'> = ({ block, buildings }) => (
  <section id="life">
    <Life
      items={(block.items || []).flatMap((x) => {
        const pic = picture(x.image)
        return pic ? [{ title: x.title, place: x.place, text: x.text, pic }] : []
      })}
    >
      <H2 text={block.heading} />
      <p>{block.text}</p>
    </Life>
    {block.tableHeading && (
      <div className="sk-wrap">
        <Compare buildings={buildings} heading={block.tableHeading} />
      </div>
    )}
  </section>
)

const Film: Section<'geVideo'> = ({ block }) => {
  const poster = picture(block.image)
  return block.videoUrl && poster ? (
    <section aria-label={plain(block.heading)}>
      <Walk label={plain(block.heading)} poster={poster.src} src={block.videoUrl}>
        <H2 text={block.heading} />
      </Walk>
    </section>
  ) : null
}

const Steps: Section<'geSteps'> = ({ block }) => (
  <section id="build">
    <Build steps={(block.steps || []).map((s) => ({ title: s.title, text: s.text }))}>
      <H2 text={block.heading} />
      <p className="sk-build-p">{block.text}</p>
    </Build>
  </section>
)

const Promise_: Section<'geFeaturePanel'> = ({ block }) => {
  const pic = picture(block.image)
  return (
    <section className={`sk-promise ${block.imagePosition === 'left' ? 'left' : ''}`}>
      <div className="sk-wrap">
        <div className="sk-promise-in">
          <div>
            <div data-rise>
              <H2 text={block.heading} />
            </div>
            <ul>
              {(block.features || []).map((f) => (
                <li data-rise key={f.id || f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
          {pic && <Photo pic={pic} sizes="(max-width: 1000px) 100vw, 42vw" />}
        </div>
        {block.rows && block.rows.length > 0 && (
          <dl>
            {block.rows.map((r) => (
              <div data-rise key={r.id || r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

const Values: Section<'geWords'> = ({ block }) => (
  <section>
    <Words dark={block.dark} items={block.items || []}>
      <H2 text={block.heading} />
    </Words>
  </section>
)

/** Mission and vision: two halves, the one under the mouse takes more room. */
const Cards: Section<'geCards'> = ({ block }) => (
  <section className="sk-halves">
    {(block.cards || []).map((c) => (
      <div key={c.id || c.label}>
        <h2>{c.label}</h2>
        <p>{c.text}</p>
      </div>
    ))}
  </section>
)

const Team: Section<'geTeam'> = ({ block }) => (
  <section id="people">
    <People
      people={(block.members || []).map((m) => ({
        name: m.name,
        role: m.role || '',
        text: m.bio || '',
        pic: picture(m.photo),
      }))}
    >
      {block.eyebrow && <Head heading={block.eyebrow} />}
    </People>
  </section>
)

const Questions: Section<'geAccordion'> = ({ block }) => {
  const items = (block.items || []).map((q): [string, string] => [q.title, q.text || ''])
  return (
    <>
      <ForGoogle data={items.length ? [questions(items)] : []} />
      <Faq heading={<H2 text={block.heading} />} items={items} />
    </>
  )
}

const News: Section<'geNews'> = async ({ block }) => {
  const posts = (await getArticles()).slice(0, block.count || 3)
  if (!posts.length) return null
  return (
    <section className="sk-news">
      <div className="sk-wrap">
        <div className="sk-head" data-rise>
          <H2 text={block.heading} />
          {block.link?.url && block.link.label && (
            <p>
              <Go className="sk-link" url={block.link.url}>
                {block.link.label}
              </Go>
            </p>
          )}
        </div>
        <ArticleCards posts={posts} />
      </div>
    </section>
  )
}

const ContactForm: Section<'geContactForm'> = ({ block, buildings, first }) => {
  const form = block.form && typeof block.form === 'object' ? (block.form as Form) : null
  return (
    <section className={`sk-contact ${first ? 'first' : ''}`} id="contact">
      <div className="sk-wrap">
        <Contact
          fields={formFields(form)}
          formId={form?.id ?? null}
          heading={block.heading}
          note={block.note}
          offices={(block.offices || []).map((o) => ({
            name: o.name || o.tab,
            address: o.address || '',
            hours: o.hours || '',
            phone: o.phone || '',
            tel: telHref(o.phone),
          }))}
          properties={buildings.map((b) => b.name)}
          submitLabel={block.submitLabel}
          successText={block.successText}
          successTitle={block.successTitle}
        />
      </div>
    </section>
  )
}

const VisitForm: Section<'geVisitForm'> = ({ block, buildings, first }) => (
  <VisitSection block={block} buildings={buildings} first={first} />
)

const End: Section<'geCtaBand'> = ({ block }) => {
  const pic = picture(block.image)
  return (
    <section className={`sk-end ${pic ? 'pic' : ''}`}>
      {pic && <Image alt="" fill quality={82} sizes="100vw" src={pic.src} />}
      <div className="sk-wrap" data-rise>
        <H2 text={block.heading} />
        <div>
          {block.text && <p>{block.text}</p>}
          <div className="sk-row">
            {(block.links || []).map((l, i) => (
              <Go className={i ? 'sk-link' : 'sk-btn'} key={l.id || l.label} url={l.url}>
                {l.label}
              </Go>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const Text: Section<'geText'> = ({ block }) => (
  <section className="sk-text">
    <div className="sk-wrap">
      {block.note && <p className="sk-text-n">{block.note}</p>}
      <RichText data={block.content} enableGutter={false} enableProse={false} />
    </div>
  </section>
)

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each section gets its own block
const SECTIONS: Partial<Record<LayoutBlock['blockType'], React.FC<any>>> = {
  geHomeHero: HomeHero,
  geHero: Hero,
  geImageText: ImageText,
  geTowers: Towers,
  geLineup: Compared,
  gePlans: FloorPlans,
  gePlaces: Addresses,
  geLife: LifeInside,
  geVideo: Film,
  geSteps: Steps,
  geFeaturePanel: Promise_,
  geWords: Values,
  geCards: Cards,
  geTeam: Team,
  geAccordion: Questions,
  geNews: News,
  geContactForm: ContactForm,
  geVisitForm: VisitForm,
  geCtaBand: End,
  geText: Text,
}

export const SkyPage = async ({
  blocks,
  slug,
  title,
}: {
  blocks: Page['layout']
  slug: string
  title: string
}) => {
  const buildings = await getBuildings()
  const url = getServerSideURL()
  const company = {
    '@type': 'RealEstateAgent',
    '@id': `${url}/#company`,
    name: 'Pushpo Homes Ltd.',
    url,
    telephone: '+8801332842398',
    email: EMAIL,
    logo: `${url}/brand/pushpo-logo.svg`,
    image: `${url}/pushpo-og.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gemcon Business Center, 255 New Circular Road, Malibagh Moor',
      addressLocality: 'Dhaka',
      postalCode: '1217',
      addressCountry: 'BD',
    },
    areaServed: 'Dhaka',
    sameAs: SOCIAL,
  }
  return (
    <main>
      <ForGoogle
        data={
          slug === 'home'
            ? [
                company,
                { '@type': 'WebSite', name: 'Pushpo Homes', url },
                {
                  '@type': 'ItemList',
                  itemListElement: buildings.map((b, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: complex(b),
                  })),
                },
              ]
            : [crumbs([[title, `/${slug}`]]), ...(slug === 'contact' ? [company] : [])]
        }
      />
      <Rise />
      {blocks.map((block, i) => {
        const S = SECTIONS[block.blockType]
        return S ? (
          <S block={block} buildings={buildings} first={i === 0} key={block.id || i} />
        ) : null
      })}
    </main>
  )
}
