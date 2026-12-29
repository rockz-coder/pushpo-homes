import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { SimpleFormField } from '@/components/pageBlocks/LeadForm'
import { PushpoLogo } from '@/components/PushpoLogo'
import type { Form, Page } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getServerSideURL } from '@/utilities/getURL'
import { telHref } from '@/utilities/linkHref'

import { asMedia, HeadingText, Paragraphs } from '../pageBlocks/text'
import { Build } from './Build'
import { SkyHeader } from './Header'
import { Life } from './Life'
import { Places } from './Places'
import { Plans } from './Plans'
import { Rise } from './Rise'
import { Street } from './Street'
import { Tower } from './Tower'
import { type Building, type Pic, sizeRange } from './types'
import { Visit } from './Visit'
import { Walk } from './Walk'

/*
 * Pushpo: home design "Skyline, day and night" (Pages → sidebar "Home page design").
 * The four real buildings stand on one street and the visitor moves the sun. The floor plans of the
 * brochures stand up in 3D. Every text comes from the blocks of the page; the facts of the
 * buildings are in the block "Our buildings". Styles: src/app/(frontend)/home-skyline.css.
 */
type LayoutBlock = Page['layout'][number]
type Block<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>

const EMAIL = 'info@pushpohomes.com'
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/pushpohomes'],
  ['Instagram', 'https://www.instagram.com/pushpohomeslimited'],
  ['YouTube', 'https://www.youtube.com/@PUSHPOHOMESLTD'],
  ['LinkedIn', 'https://www.linkedin.com/company/pushpohomes'],
]

const H2: React.FC<{ text?: string | null }> = ({ text }) =>
  text ? (
    <h2>
      <HeadingText goldClass="sk-em" text={text} />
    </h2>
  ) : null
const plain = (s?: string | null) => (s || '').replace(/\*/g, '').replace(/\s*\n\s*/g, ' ')
const rows = (s?: string | null) =>
  (s || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const picture = (value: unknown, label = ''): Pic | null => {
  const m = asMedia(value)
  return m?.url
    ? {
        src: getMediaUrl(m.url),
        w: m.width || 1600,
        h: m.height || 1000,
        alt: m.alt || label,
        label,
      }
    : null
}

const toBuildings = (block?: Block<'geTowers'>): Building[] =>
  (block?.projects || []).flatMap((p) => {
    const pictures = (p.pictures || []).flatMap((x) => picture(x.image, x.label) || [])
    if (!pictures.length || !p.flats?.length) return []
    const facts: [string, string | null | undefined][] = [
      ['Floors', p.levels ? `${p.floors} (${p.levels} levels)` : p.floors],
      ['Car parks', p.parking ? String(p.parking) : null],
      ['Land', p.land],
      ['Facing', p.facing],
      ['Also', p.extra],
    ]
    return [
      {
        code: p.building,
        id: slug(p.name),
        name: p.name,
        area: p.area || '',
        address: p.address || '',
        line: p.line || '',
        text: p.text || '',
        homes: p.homes || 0,
        facts: facts.filter((f): f is [string, string] => !!f[1]),
        pictures,
        flats: p.flats.map((f) => ({
          type: f.type,
          size: f.size,
          beds: f.beds || 0,
          baths: f.baths || 0,
          verandas: f.verandas || 0,
          plan: f.plan || '',
          rooms: rows(f.rooms).map((r) => {
            const [name, size = ''] = r.split('|').map((x) => x.trim())
            return [name, size] as [string, string]
          }),
        })),
        amenities: rows(p.amenities),
        near: (
          [
            ['Schools and colleges', rows(p.schools)],
            ['Hospitals', rows(p.hospitals)],
            ['Groceries', rows(p.groceries)],
            ['Shopping', rows(p.shops)],
          ] as [string, string[]][]
        ).filter((x) => x[1].length),
      },
    ]
  })

const Table: React.FC<{ buildings: Building[]; heading?: string | null }> = ({
  buildings,
  heading,
}) => {
  const all = [...new Set(buildings.flatMap((b) => b.amenities))]
  // what most buildings have comes first
  const count = (a: string) => buildings.filter((b) => b.amenities.includes(a)).length
  all.sort((a, b) => count(b) - count(a))
  return (
    <div className="sk-table" data-rise>
      <table>
        <caption>{heading}</caption>
        <thead>
          <tr>
            <td />
            {buildings.map((b) => (
              <th key={b.code} scope="col">
                {b.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {all.map((a) => (
            <tr key={a}>
              <th scope="row">{a}</th>
              {buildings.map((b) => {
                const yes = b.amenities.includes(a)
                return (
                  <td className={yes ? 'yes' : ''} key={b.code}>
                    <span className="sr-only">{yes ? 'Yes' : 'No'}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const HomeSkyline: React.FC<{ blocks: Page['layout'] }> = ({ blocks }) => {
  const get = <T extends LayoutBlock['blockType']>(type: T) =>
    blocks.find((b) => b.blockType === type) as Block<T> | undefined
  const hero = get('geHomeHero')
  const about = get('geImageText')
  const towers = get('geTowers')
  const life = get('geLife')
  const film = get('geVideo')
  const build = get('geSteps')
  const promise = get('geFeaturePanel')
  const faq = get('geAccordion')
  const visit = get('geVisitForm')
  const buildings = toBuildings(towers)
  const phone = visit?.phone || ''
  const tel = telHref(phone) || '#visit'
  const address = visit?.phoneNote || ''
  const aboutPic = picture(about?.image)
  const promisePic = picture(promise?.image)
  const filmPic = picture(film?.image)
  const form = visit?.form && typeof visit.form === 'object' ? (visit.form as Form) : null
  // the notes in brackets ("Free pickup …") belong to the older pages
  const fields = ((form?.fields || []) as SimpleFormField[]).map((f) =>
    f.name === 'visitType'
      ? {
          ...f,
          options: f.options?.map((o) => ({ ...o, label: o.label.replace(/\s*\(.*\)$/, '') })),
        }
      : f,
  )
  const url = getServerSideURL()

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: 'Pushpo Homes Ltd.',
      url,
      telephone: phone,
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: address,
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      areaServed: 'Dhaka',
      sameAs: SOCIAL.map((s) => s[1]),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: buildings.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'ApartmentComplex',
          name: b.name,
          address: { '@type': 'PostalAddress', streetAddress: b.address, addressCountry: 'BD' },
          numberOfAccommodationUnits: b.homes,
          image: new URL(b.pictures[0].src, url).href,
          description: b.text,
        },
      })),
    },
    ...(faq?.items?.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.items.map((q) => ({
              '@type': 'Question',
              name: q.title,
              acceptedAnswer: { '@type': 'Answer', text: q.text },
            })),
          },
        ]
      : []),
  ]

  return (
    <div className="sk" id="top">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        type="application/ld+json"
      />
      <Rise />
      <SkyHeader buildings={buildings} phone={phone} tel={tel} />

      {hero && (
        <Street buildings={buildings}>
          <h1>
            <HeadingText goldClass="sk-em" text={hero.heading} />
          </h1>
          {hero.text && <p>{hero.text}</p>}
          <div className="sk-row">
            {(hero.buttons || []).map((b, i) => (
              <a className={i ? 'sk-link' : 'sk-btn'} href={b.url} key={b.id || i}>
                {b.label}
              </a>
            ))}
          </div>
        </Street>
      )}

      {about && (
        <section className="sk-about">
          <div className="sk-wrap sk-about-in">
            <div data-rise>
              <H2 text={about.heading} />
            </div>
            <div className="sk-about-t" data-rise>
              <Paragraphs text={about.text} />
            </div>
            {aboutPic && (
              <figure data-rise>
                <Image
                  alt={aboutPic.alt}
                  height={aboutPic.h}
                  quality={82}
                  sizes="(max-width: 1000px) 100vw, 66vw"
                  src={aboutPic.src}
                  width={aboutPic.w}
                />
              </figure>
            )}
            <dl data-rise>
              {(about.stats || []).map((s) => (
                <div key={s.id || s.label}>
                  <dd>{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {towers && buildings.length > 0 && (
        <>
          <section className="sk-towers" id="projects">
            <div className="sk-wrap sk-head" data-rise>
              <H2 text={towers.heading} />
              <p>{towers.text}</p>
            </div>
            {buildings.map((b, i) => (
              <Tower b={b} index={i} key={b.code} />
            ))}
          </section>

          <section className="sk-plans" id="plans">
            <div className="sk-wrap">
              <div className="sk-head" data-rise>
                <H2 text={towers.plansHeading} />
                <p>{towers.plansText}</p>
              </div>
              <Plans buildings={buildings} note={towers.plansNote} />
            </div>
          </section>
        </>
      )}

      {life && (
        <section id="life">
          <Life
            items={(life.items || []).flatMap((x) => {
              const pic = picture(x.image)
              return pic ? [{ title: x.title, place: x.place, text: x.text, pic }] : []
            })}
          >
            <H2 text={life.heading} />
            <p>{life.text}</p>
          </Life>
          <div className="sk-wrap">
            <Table buildings={buildings} heading={life.tableHeading} />
          </div>
        </section>
      )}

      {film?.videoUrl && filmPic && (
        <section aria-label={plain(film.heading)}>
          <Walk poster={filmPic.src} src={film.videoUrl}>
            <H2 text={film.heading} />
          </Walk>
        </section>
      )}

      {build && (
        <section id="build">
          <Build steps={(build.steps || []).map((s) => ({ title: s.title, text: s.text }))}>
            <H2 text={build.heading} />
            <p className="sk-build-p">{build.text}</p>
          </Build>
        </section>
      )}

      {promise && (
        <section className="sk-promise">
          <div className="sk-wrap">
            <div className="sk-promise-in">
              <div>
                <div data-rise>
                  <H2 text={promise.heading} />
                </div>
                <ul>
                  {(promise.features || []).map((f) => (
                    <li data-rise key={f.id || f.title}>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {promisePic && (
                <figure data-rise>
                  <Image
                    alt={promisePic.alt}
                    height={promisePic.h}
                    quality={82}
                    sizes="(max-width: 1000px) 100vw, 42vw"
                    src={promisePic.src}
                    width={promisePic.w}
                  />
                </figure>
              )}
            </div>
            <dl>
              {(promise.rows || []).map((r) => (
                <div data-rise key={r.id || r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {towers && buildings.length > 0 && (
        <section className="sk-where" id="places">
          <div className="sk-wrap">
            <div className="sk-head" data-rise>
              <H2 text={towers.placesHeading} />
              <p>{towers.placesText}</p>
            </div>
            <Places buildings={buildings} />
          </div>
        </section>
      )}

      {faq && (
        <section className="sk-faq" id="questions">
          <div className="sk-wrap sk-faq-in">
            <div data-rise>
              <H2 text={faq.heading} />
            </div>
            <div>
              {(faq.items || []).map((q, i) => (
                <details key={q.id || i} name="sk-faq" open={i === 0}>
                  <summary>{q.title}</summary>
                  <p>{q.text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {visit && (
        <section className="sk-visit" id="visit">
          <div className="sk-wrap sk-visit-in">
            <div data-rise>
              <H2 text={visit.heading} />
              <ul>
                {(visit.points || []).map((p) => (
                  <li key={p.id || p.title}>
                    <b>{p.title}</b>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
              <a className="sk-call" href={tel}>
                <span>{visit.phoneLabel}</span>
                {phone}
              </a>
            </div>
            <div className="sk-form">
              <Visit
                fields={fields}
                formId={form?.id ?? null}
                properties={buildings.map((b) => b.name)}
                submitLabel={visit.submitLabel}
                successText={visit.successText}
                successTitle={visit.successTitle}
              />
            </div>
          </div>
        </section>
      )}

      <footer className="sk-foot">
        <div className="sk-wrap sk-foot-in">
          <div>
            <PushpoLogo height={58} variant="light" />
            <address>
              {address}
              <a href={tel}>{phone}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </address>
          </div>
          <nav aria-label="Projects">
            <h2>Projects</h2>
            {buildings.map((b) => (
              <a href={`#${b.id}`} key={b.code}>
                {b.name}
                <span>
                  {b.area}, {sizeRange(b)} sft
                </span>
              </a>
            ))}
          </nav>
          <nav aria-label="On this page">
            <h2>On this page</h2>
            <a href="#plans">Floor plans in 3D</a>
            <a href="#life">Life in the building</a>
            <a href="#build">How we build</a>
            <a href="#places">Addresses</a>
            <a href="#questions">Questions</a>
            <a href="#visit">Book a site visit</a>
          </nav>
          <nav aria-label="Social media">
            <h2>Follow us</h2>
            {SOCIAL.map(([n, u]) => (
              <a href={u} key={n} rel="noopener noreferrer" target="_blank">
                {n}
              </a>
            ))}
          </nav>
        </div>
        <div aria-hidden="true" className="sk-foot-street">
          {['psc', 'esk', 'cgp', 'dgc'].map((c) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className={c} key={c} loading="lazy" src={`/homes/${c}-night.webp`} />
          ))}
          <span />
        </div>
        <div className="sk-foot-end">
          <div className="sk-wrap">
            <p>© {new Date().getFullYear()} Pushpo Homes Ltd.</p>
            <p>Pictures are computer images. Sizes are approximate and can change.</p>
            <Link href="/privacy-policy">Privacy policy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
