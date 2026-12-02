/**
 * Goldeneye: demo content + the property page forms.  Run:  npm run seed
 *
 * - Safe to run more than once: demo documents are found again (by their key and the
 *   "Demo content" mark) and updated, never duplicated.
 * - Everything it creates has "Demo content" ticked (Filters → Demo content = true),
 *   and demo images have alt text starting with "Demo ·". Delete them by hand any time.
 * - It also creates (once) the three Form Builder forms the property page uses:
 *   "Property enquiry", "Hold a flat", "Brochure request". These are NOT demo content.
 * - It never changes or deletes your own (non-demo) documents.
 */
import config from '@payload-config'
import fs from 'node:fs'
import path from 'node:path'
import { type CollectionSlug, getPayload, type Payload, type Where } from 'payload'

import { LEAD_FORM_TITLES } from '../src/lib/property/constants'
import {
  type CategoryKey,
  type ImageKey,
  type L,
  baySuitesDetails,
  demoCategories,
  demoGalleryTags,
  demoImages,
  demoTypes,
  greenValleyDetails,
  greenValleyGallery,
  greenValleySections,
  shaplaSections,
  rivieraDetails,
} from './seed-data'
import { extraCountFromArgs, extraProperties } from './seed-extra'
import { VISIT_FORM_TITLE, homePage, visitForm } from './seed-home'
import { SERVICE_FORM_TITLE, morePages, serviceForm } from './seed-more'
import { CONTACT_FORM_TITLE, aboutPage, contactForm, contactPage } from './seed-pages'

type Locale = 'en' | 'bn'
type Doc = Record<string, unknown> & { id: number }
type Cell = Record<string, unknown>
type Refs = {
  images: Record<ImageKey, number>
  cats: Partial<Record<CategoryKey, number>>
  tags: Record<string, number>
  pdf: number | null
}

const DEMO_PDF_ALT = 'Demo · sample document (PDF)'

/** A tiny one-page PDF (used for the paperwork “View” buttons in the demo). */
const makeDemoPdf = (): Buffer => {
  const text = 'Pushpo Homes demo document - replace it with the real PDF in the admin.'
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    null,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  const stream = 'BT /F1 16 Tf 60 760 Td (' + text + ') Tj ET'
  const NL = String.fromCharCode(10)
  objects[3] =
    '<< /Length ' + stream.length + ' >>' + NL + 'stream' + NL + stream + NL + 'endstream'
  let out = '%PDF-1.4' + NL
  const offsets: number[] = []
  objects.forEach((body, i) => {
    offsets.push(out.length)
    out += i + 1 + ' 0 obj' + NL + body + NL + 'endobj' + NL
  })
  const xref = out.length
  out += 'xref' + NL + '0 ' + (objects.length + 1) + NL + '0000000000 65535 f ' + NL
  for (const o of offsets) out += String(o).padStart(10, '0') + ' 00000 n ' + NL
  out += 'trailer' + NL + '<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>' + NL
  out += 'startxref' + NL + xref + NL + '%%EOF'
  return Buffer.from(out, 'latin1')
}

const context = { disableRevalidate: true } // no website cache to refresh from a script
const DESIGN_IMAGES = path.resolve(process.cwd(), '.seed-images')
const TEMPLATE_IMAGES = path.resolve(process.cwd(), 'src/endpoints/seed')

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const isL = (v: unknown): v is L => !!v && typeof v === 'object' && (v as L).__l === true
const has = (v: unknown, key: string) => !!v && typeof v === 'object' && key in (v as object)

/** Content tree → plain data for one language (image / category keys become ids). */
const forLocale = (value: unknown, locale: Locale, refs: Refs): unknown => {
  if (isL(value)) return value[locale]
  if (has(value, '__img')) return refs.images[(value as { __img: ImageKey }).__img]
  if (has(value, '__cat')) return refs.cats[(value as { __cat: CategoryKey }).__cat] ?? null
  if (has(value, '__tag')) return refs.tags[(value as { __tag: string }).__tag] ?? null
  if (has(value, '__pdf')) return refs.pdf
  if (Array.isArray(value)) return value.map((v) => forLocale(v, locale, refs))
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, forLocale(v, locale, refs)]),
    )
  return value
}

/**
 * Copies row ids from the saved English document into the Bangla data, so the Bangla
 * update fills the SAME array rows / blocks instead of creating new ones.
 */
const withIds = (bn: unknown, saved: unknown): unknown => {
  if (Array.isArray(bn))
    return bn.map((item, i) => withIds(item, Array.isArray(saved) ? saved[i] : undefined))
  if (bn && typeof bn === 'object') {
    const s = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(bn)) out[k] = withIds(v, s[k])
    if (!('id' in out) && typeof s.id === 'string') out.id = s.id
    return out
  }
  return bn
}

/** Create or update one demo document in English, then fill in Bangla. */
const upsert = async (
  payload: Payload,
  collection: CollectionSlug,
  key: Where,
  tree: Record<string, unknown>,
  refs: Refs,
  extra: Record<string, unknown> = {},
): Promise<Doc> => {
  const en = { ...(forLocale(tree, 'en', refs) as Record<string, unknown>), ...extra, demo: true }
  const bn = { ...(forLocale(tree, 'bn', refs) as Record<string, unknown>), ...extra }

  const found = (await payload.find({
    collection,
    where: { and: [{ demo: { equals: true } }, key] },
    limit: 1,
    depth: 0,
    locale: 'en',
    draft: false,
    context,
  } as never)) as unknown as { docs: Doc[] }
  const existing = found.docs[0]

  const saved = (existing
    ? await payload.update({
        collection,
        id: existing.id,
        data: en,
        locale: 'en',
        depth: 0,
        context,
      } as never)
    : await payload.create({
        collection,
        data: en,
        locale: 'en',
        depth: 0,
        context,
      } as never)) as unknown as Doc

  await payload.update({
    collection,
    id: saved.id,
    data: withIds(bn, saved),
    locale: 'bn',
    depth: 0,
    context,
  } as never)

  return saved
}

/* ------------------------------------------------------------------ */
/* Forms (Form Builder) used by the property page                      */
/* ------------------------------------------------------------------ */

const richText = (text: string) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [
          { type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 },
        ],
      },
    ],
  },
})

const textField = (name: string, label: string, required = false, blockType = 'text') => ({
  blockType,
  name,
  label,
  required,
  width: 100,
})

const leadForms = [
  {
    title: LEAD_FORM_TITLES.enquiry,
    submitButtonLabel: 'Request a callback',
    confirmation: 'Thank you — we will call you shortly.',
    fields: [
      textField('name', 'Full name', true),
      textField('phone', 'Phone', true),
      textField('message', 'Message', false, 'textarea'),
      textField('property', 'Property'),
      textField('plot', 'Flat / unit'),
      textField('page', 'Page'),
    ],
  },
  {
    title: LEAD_FORM_TITLES.hold,
    submitButtonLabel: 'Hold',
    confirmation: 'Thanks — the flat is on hold. We will call you shortly.',
    fields: [
      textField('name', 'Name', true),
      textField('phone', 'Phone', true),
      textField('property', 'Property'),
      textField('plot', 'Flat / unit'),
      textField('holdHours', 'Hold hours'),
    ],
  },
  {
    title: LEAD_FORM_TITLES.brochure,
    submitButtonLabel: 'Download PDF',
    confirmation: 'Thank you! Your download is starting.',
    fields: [
      textField('name', 'Name', true),
      textField('phone', 'Phone / WhatsApp', true),
      textField('property', 'Property'),
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Flat grids                                                          */
/* ------------------------------------------------------------------ */

let cellNo = 0
const cid = (prefix: string) => `${prefix}${++cellNo}`

const STATUS_PATTERN = [
  'available',
  'sold',
  'available',
  'reserved',
  'available',
  'sold',
  'sold',
  'available',
]

const makeGrid = (
  cat: Partial<Record<CategoryKey, number>>,
  tabs: { name: string; prefix?: string; rows: (string[] | 'ROAD')[] }[],
) => {
  let i = 0
  return {
    tabs: tabs.map((tab) => ({
      id: cid('tab'),
      name: tab.name,
      ...(tab.prefix ? { prefix: tab.prefix } : {}),
      rows: tab.rows.map((row) => {
        if (row === 'ROAD') {
          return {
            id: cid('row'),
            columns: 6,
            isRoad: true,
            cells: Array.from({ length: 6 }, () => ({ id: cid('c'), kind: 'empty' })),
          }
        }
        return {
          id: cid('row'),
          columns: row.length,
          isRoad: false,
          cells: row.map((code): Cell => {
            if (code === 'road') return { id: cid('c'), kind: 'road' }
            if (code === '-') return { id: cid('c'), kind: 'empty' }
            // code: "<categoryKey>[!]"  ! = the one customized box (* = corner, Land only — not used here)
            const corner = code.includes('*')
            const custom = code.includes('!')
            const key = code.replace(/[*!]/g, '') as CategoryKey
            const status = STATUS_PATTERN[i++ % STATUS_PATTERN.length]
            const overrides: Record<string, unknown> = {}
            if (status !== 'available') overrides.status = status
            if (corner) overrides.cornerPremium = true
            if (custom) {
              overrides.status = 'available'
              overrides.price = 19500000
              overrides.title = { en: 'Top floor · park view', bn: 'টপ ফ্লোর · পার্ক ভিউ' }
            }
            return {
              id: cid('c'),
              kind: 'box',
              categoryId: String(cat[key]),
              ...(Object.keys(overrides).length ? { overrides } : {}),
            }
          }),
        }
      }),
    })),
  }
}

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

const run = async () => {
  const payload = await getPayload({ config })
  const log = (msg: string) => console.log(`  ${msg}`)
  console.log('Pushpo Homes demo seed')

  // 0. Forms for the property page + contact page (created once, never overwritten)
  for (const form of [...leadForms, contactForm, visitForm, serviceForm]) {
    const found = await payload.find({
      collection: 'forms',
      where: { title: { equals: form.title } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) continue
    await payload.create({
      collection: 'forms',
      data: {
        title: form.title,
        fields: form.fields,
        submitButtonLabel: form.submitButtonLabel,
        confirmationType: 'message',
        confirmationMessage: richText(form.confirmation),
      } as never,
      context,
    })
  }
  log(
    `forms: ${[...leadForms, contactForm, visitForm, serviceForm].map((f) => f.title).join(', ')}`,
  )

  // 1. Images (design photos from .seed-images/ if present, else template images)
  const images = {} as Record<ImageKey, number>
  for (const [key, { file, fallback, alt }] of Object.entries(demoImages) as [
    ImageKey,
    { file: string; fallback: string; alt: string },
  ][]) {
    const found = await payload.find({
      collection: 'media',
      where: { alt: { equals: alt } },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) {
      images[key] = found.docs[0].id as number
      continue
    }
    const designPath = path.join(DESIGN_IMAGES, file)
    const source = fs.existsSync(designPath) ? designPath : path.join(TEMPLATE_IMAGES, fallback)
    const data = fs.readFileSync(source)
    const ext = path.extname(source).slice(1)
    const media = await payload.create({
      collection: 'media',
      data: { alt },
      file: {
        data,
        mimetype: ext === 'webp' ? 'image/webp' : 'image/jpeg',
        name: `demo-${key}.${ext}`,
        size: data.length,
      },
      context,
    })
    images[key] = media.id as number
  }
  log(
    `images: ${Object.keys(images).length}${fs.existsSync(DESIGN_IMAGES) ? ' (design photos)' : ' (template photos)'}`,
  )

  // 1b. Demo PDF for the paperwork View buttons
  let pdf: number | null = null
  const foundPdf = await payload.find({
    collection: 'media',
    where: { alt: { equals: DEMO_PDF_ALT } },
    limit: 1,
    depth: 0,
  })
  if (foundPdf.docs[0]) pdf = foundPdf.docs[0].id as number
  else {
    const data = makeDemoPdf()
    const doc = await payload.create({
      collection: 'media',
      data: { alt: DEMO_PDF_ALT },
      file: { data, mimetype: 'application/pdf', name: 'demo-document.pdf', size: data.length },
      context,
    })
    pdf = doc.id as number
  }
  log('demo PDF: ready')

  // 1c. Gallery tags
  const tags: Record<string, number> = {}
  for (const { key, ...tree } of demoGalleryTags) {
    const doc = await upsert(
      payload,
      'gallery-tags',
      { title: { equals: tree.title.en } },
      tree as never,
      {
        images,
        cats: {},
        tags: {},
        pdf: null,
      },
    )
    tags[key] = doc.id
  }
  log(`gallery tags: ${Object.keys(tags).length}`)

  // 2. Property Categories
  const cats: Partial<Record<CategoryKey, number>> = {}
  const refs: Refs = { images, cats, tags, pdf }
  for (const { key, ...tree } of demoCategories) {
    const doc = await upsert(
      payload,
      'property-categories',
      { and: [{ title: { equals: tree.title.en } }, { baseType: { equals: tree.baseType } }] },
      tree as Record<string, unknown>,
      refs,
    )
    cats[key] = doc.id
  }
  log(`property categories: ${Object.keys(cats).length}`)

  // 3. Property Types (templates)
  const types: Record<string, number> = {}
  for (const type of demoTypes) {
    const doc = await upsert(
      payload,
      'property-types',
      { slug: { equals: type.slug } },
      type as never,
      refs,
    )
    types[type.slug] = doc.id
  }
  log(`property types: ${Object.keys(types).join(', ')}`)

  // 4. Properties (all flats)
  const greenValley = await upsert(
    payload,
    'projects',
    { slug: { equals: 'pushpo-green-valley' } },
    {
      ...greenValleyDetails,
      slug: 'pushpo-green-valley',
      featuredImage: { __img: 'tower' },
      propertyType: types.flat,
      sections: [greenValleyGallery, ...greenValleySections],
    },
    refs,
    {
      _status: 'published',
      propertySection: makeGrid(cats, [
        {
          name: 'Floors 2–6',
          prefix: 'A',
          rows: [
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
          ],
        },
        {
          name: 'Floors 7–12',
          prefix: 'B',
          rows: [
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800'],
            ['flat-1200', 'flat-1500', 'flat-1800!'],
          ],
        },
      ]),
    },
  )
  log(`property: Pushpo Green Valley (id ${greenValley.id}) — ready flats, own Gallery`)

  const flatRow = ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200']
  const riviera = await upsert(
    payload,
    'projects',
    { slug: { equals: 'pushpo-riviera' } },
    {
      ...rivieraDetails,
      slug: 'pushpo-riviera',
      featuredImage: { __img: 'towers' },
      propertyType: types.flat,
    },
    refs,
    {
      _status: 'published',
      sections: [],
      propertySection: makeGrid(cats, [
        { name: 'Building 1', prefix: 'T1', rows: [flatRow, flatRow, flatRow, flatRow, flatRow] },
      ]),
    },
  )
  log(`property: Pushpo Riviera (id ${riviera.id}) — flats under construction`)

  const bigRow = ['flat-1800', 'flat-1800']
  const bay = await upsert(
    payload,
    'projects',
    { slug: { equals: 'pushpo-shapla' } },
    {
      ...baySuitesDetails,
      slug: 'pushpo-shapla',
      featuredImage: { __img: 'villa' },
      propertyType: types.flat,
      sections: shaplaSections,
    },
    refs,
    {
      _status: 'published',
      propertySection: makeGrid(cats, [
        {
          name: 'Floors 2–10',
          prefix: 'S',
          rows: [['flat-2400', 'flat-2400'], bigRow, bigRow, bigRow, bigRow, bigRow],
        },
      ]),
    },
  )
  log(`property: Pushpo Shapla (id ${bay.id}) — upcoming flats`)

  // 4a. More generated demo properties (npm run seed -- --properties=N, default 9)
  const extraCount = extraCountFromArgs(process.argv)
  for (const extra of extraProperties(extraCount, cats)) {
    const doc = await upsert(
      payload,
      'projects',
      { slug: { equals: extra.slug } },
      { ...extra.tree, slug: extra.slug, propertyType: types[extra.template] },
      refs,
      { _status: 'published', sections: [], propertySection: extra.propertySection },
    )
    log(`property: ${extra.slug} (id ${doc.id}) — ${extra.type}, generated`)
  }

  // 4b. All properties page texts — only when nobody has saved that page yet
  const pp = await payload.findGlobal({ slug: 'properties-page', depth: 0, locale: 'en' })
  if (!pp?.updatedAt) {
    const link = (label: string, url: string) => ({ link: { type: 'custom', url, label } })
    const saved = await payload.updateGlobal({
      slug: 'properties-page',
      locale: 'en',
      context,
      data: {
        seoLinks: [
          link('Ready flats', '/projects?status=ready'),
          link('Flats under construction', '/projects?status=construction'),
          link('Upcoming projects', '/projects?status=upcoming'),
        ],
        cta: { enabled: true, link: { type: 'custom', url: '/contact', label: 'Get a shortlist' } },
      } as never,
    })
    await payload.updateGlobal({
      slug: 'properties-page',
      locale: 'bn',
      context,
      data: {
        heading: 'আপনার ঠিকানা খুঁজুন',
        countText: 'টি ফ্ল্যাট প্রকল্প ঢাকায়',
        emptyTitle: 'এই ফিল্টারে কোনো ফ্ল্যাট পাওয়া যায়নি।',
        emptyText: 'বাজেট বাড়িয়ে দেখুন অথবা একটি ফিল্টার সরান।',
        recentlyViewedHeading: 'সম্প্রতি দেখা',
        trust: (saved.trust || []).map((row, i) => ({
          id: row.id,
          value: row.value,
          text:
            [
              'রাজউক অনুমোদিত প্রকল্প, প্রতিটি লিস্টিংয়ে অনুমোদন নম্বর',
              'প্রকল্প চুক্তির তারিখে বা তার আগে হস্তান্তর',
              'কোনো গোপন খরচ নেই — প্রাইস শিটে সব খরচ লেখা',
              'ফিটিংসে ওয়ারেন্টি, কাঠামোতে ১০ বছর',
            ][i] || row.text,
        })),
        seoHeading: 'ঢাকায় অ্যাপার্টমেন্ট বিক্রয়',
        seoLinks: (saved.seoLinks || []).map((row, i) => ({
          id: row.id,
          link: {
            ...row.link,
            label: ['রেডি ফ্ল্যাট', 'নির্মাণাধীন ফ্ল্যাট', 'আসন্ন প্রকল্প'][i],
          },
        })),
        cta: {
          enabled: true,
          heading: 'কোথা থেকে শুরু করবেন বুঝতে পারছেন না?',
          text: 'আপনার বাজেট ও পরিবারের কথা বলুন। একজন রিলেশনশিপ ম্যানেজার আপনার জন্য তিনটি অপশন বাছাই করে দেবেন।',
          link: { ...saved.cta?.link, label: 'শর্টলিস্ট নিন' },
        },
        metaTitle: 'ঢাকায় ফ্ল্যাট বিক্রয়',
      } as never,
    })
    log('properties page texts: filled (English + Bangla)')
  } else {
    log('properties page texts: already saved by someone — not changed')
  }

  // 4c. About + Contact pages (Pages collection, made of the reusable page blocks)
  const contactFormDoc = await payload.find({
    collection: 'forms',
    where: { title: { equals: CONTACT_FORM_TITLE } },
    limit: 1,
    depth: 0,
  })
  const visitFormDoc = await payload.find({
    collection: 'forms',
    where: { title: { equals: VISIT_FORM_TITLE } },
    limit: 1,
    depth: 0,
  })
  const serviceFormDoc = await payload.find({
    collection: 'forms',
    where: { title: { equals: SERVICE_FORM_TITLE } },
    limit: 1,
    depth: 0,
  })
  const pageTrees = [
    homePage(
      { greenValley: greenValley.id, riviera: riviera.id, bay: bay.id },
      (visitFormDoc.docs[0]?.id as number) ?? null,
    ),
    aboutPage({ greenValley: greenValley.id, riviera: riviera.id, bay: bay.id }),
    contactPage((contactFormDoc.docs[0]?.id as number) ?? null),
    ...morePages(
      { greenValley: greenValley.id, riviera: riviera.id, bay: bay.id },
      {
        visit: (visitFormDoc.docs[0]?.id as number) ?? null,
        service: (serviceFormDoc.docs[0]?.id as number) ?? null,
      },
    ),
  ]
  for (const { slug, ...tree } of pageTrees) {
    const own = await payload.find({
      collection: 'pages',
      // Pages are created once: an existing page (yours or an earlier demo) is never overwritten
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      draft: true,
    })
    if (own.docs[0]) {
      log(`page /${slug}: already exists — not changed`)
      continue
    }
    const page = await upsert(
      payload,
      'pages',
      { slug: { equals: slug } },
      { ...tree, slug } as never,
      { images, cats: {}, tags: {}, pdf: null },
      { _status: 'published', publishedAt: new Date().toISOString() },
    )
    log(`page: /${slug} (id ${page.id})`)
  }

  // 5. Remove demo images from older seed runs that are no longer used
  const keep = new Set<string>([...Object.values(demoImages).map((d) => d.alt), DEMO_PDF_ALT])
  const old = await payload.find({
    collection: 'media',
    where: { alt: { like: 'Demo ·' } },
    limit: 100,
    depth: 0,
  })
  const unused = old.docs.filter((m) => !keep.has(m.alt as string))
  for (const m of unused) await payload.delete({ collection: 'media', id: m.id, context })
  if (unused.length) log(`removed ${unused.length} old demo image(s)`)

  console.log('Done. In the admin use Filters → "Demo content" is true to find demo documents.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
