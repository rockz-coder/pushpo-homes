import Image from 'next/image'
import React from 'react'

import type { SimpleFormField } from '@/components/pageBlocks/LeadForm'
import type { Form, GeVisitFormBlock } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { telHref } from '@/utilities/linkHref'

import { HeadingText } from '../pageBlocks/text'
import type { Building, Pic } from './types'
import { Visit } from './Visit'

/* Pushpo: small parts that the pages share. */

export const EMAIL = 'info@pushpohomes.com'
export const SOCIAL = [
  'https://www.facebook.com/pushpohomes',
  'https://www.instagram.com/pushpohomeslimited',
  'https://www.youtube.com/@PUSHPOHOMESLTD',
  'https://www.linkedin.com/company/pushpohomes',
]

export const H2: React.FC<{ text?: string | null; first?: boolean }> = ({ text, first }) => {
  if (!text) return null
  const inside = <HeadingText goldClass="sk-em" text={text} />
  return first ? <h1 className="as-h2">{inside}</h1> : <h2>{inside}</h2>
}

export const plain = (s?: string | null) => (s || '').replace(/\*/g, '').replace(/\s*\n\s*/g, ' ')

/** Facts for Google (schema.org). */
export const ForGoogle: React.FC<{ data: object[] }> = ({ data }) =>
  data.length ? (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          data.map((d) => ({ '@context': 'https://schema.org', ...d })),
        ).replace(/</g, '\\u003c'),
      }}
      type="application/ld+json"
    />
  ) : null

export const crumbs = (list: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...list].map(([name, url], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: new URL(url, getServerSideURL()).href,
  })),
})
export const questions = (list: [string, string][]) => ({
  '@type': 'FAQPage',
  mainEntity: list.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  })),
})
export const complex = (b: Building) => {
  const base = getServerSideURL()
  return {
    '@type': 'ApartmentComplex',
    name: b.name,
    url: base + b.url,
    address: { '@type': 'PostalAddress', streetAddress: b.address, addressCountry: 'BD' },
    numberOfAccommodationUnits: b.homes,
    image: new URL(b.pictures[0].src, base).href,
    description: b.text,
    amenityFeature: b.amenities.map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name,
      value: true,
    })),
  }
}

export const Photo: React.FC<{ pic: Pic; sizes: string; rise?: boolean }> = ({
  pic,
  sizes,
  rise = true,
}) => (
  <figure data-rise={rise || undefined}>
    <Image alt={pic.alt} height={pic.h} quality={82} sizes={sizes} src={pic.src} width={pic.w} />
  </figure>
)

export const Faq: React.FC<{ heading: React.ReactNode; items: [string, string][] }> = ({
  heading,
  items,
}) => (
  <section className="sk-faq" id="questions">
    <div className="sk-wrap sk-faq-in">
      <div data-rise>{heading}</div>
      <div>
        {items.map(([q, a], i) => (
          <details key={q} name="sk-faq" open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
)

export const formFields = (form: Form | null) => (form?.fields || []) as SimpleFormField[]

/** "Come and see": the form for a site visit. Its texts are on the page "Book a site visit". */
export const VisitSection: React.FC<{
  block: GeVisitFormBlock
  buildings: Building[]
  first?: boolean
}> = ({ block, buildings, first }) => {
  const form = block.form && typeof block.form === 'object' ? (block.form as Form) : null
  const phone = block.phone || ''
  return (
    <section className={`sk-visit ${first ? 'first' : ''}`} id="visit">
      <div className="sk-wrap sk-visit-in">
        <div data-rise={first ? undefined : true}>
          <H2 first={first} text={block.heading} />
          <ul>
            {(block.points || []).map((p) => (
              <li key={p.id || p.title}>
                <b>{p.title}</b>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <a className="sk-call" href={telHref(phone)}>
            <span>{block.phoneLabel}</span>
            {phone}
          </a>
        </div>
        <div className="sk-form">
          <Visit
            fields={formFields(form)}
            formId={form?.id ?? null}
            properties={buildings.map((b) => b.name)}
            submitLabel={block.submitLabel}
            successText={block.successText}
            successTitle={block.successTitle}
          />
        </div>
      </div>
    </section>
  )
}
