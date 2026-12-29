/**
 * Pushpo: writes the complete website into the database: pictures, brochures, projects, pages,
 * articles, header and footer. The forms that are there stay as they are.
 *
 *   npm run website                 only looks and says what it would do
 *   npm run website -- --write      creates what is missing. What exists is left alone.
 *   npm run website -- --write --replace=contact,header   writes these again (or --replace=all)
 *
 * Texts: scripts/website/{projects,pages,posts,people,legal}.ts. Pictures: .seed-images (not in git).
 */
import fs from 'fs'
import path from 'path'

import config from '@payload-config'
import { type CollectionSlug, getPayload } from 'payload'

import type { Building, Page, Post } from '@/payload-types'

import { FILES } from './files'
import { footer, header, NAV_MARK, PAGES } from './pages'
import { POSTS } from './posts'
import { PROJECTS, SPECS } from './projects'
import { context, type Files, uploaded } from './tools'

const write = process.argv.includes('--write')
const replace = (process.argv.find((a) => a.startsWith('--replace='))?.slice(10) || '').split(',')
const again = (slug: string) => replace.includes('all') || replace.includes(slug)
const log = (s: string) => console.log(`${write ? '' : '(would) '}${s}`)
const only = { depth: 0 } as const

const run = async () => {
  const payload = await getPayload({ config })
  const one = async (collection: CollectionSlug, field: string, value: string) =>
    (
      await payload.find({
        collection,
        where: { [field]: { equals: value } },
        limit: 1,
        depth: 0,
        ...(['pages', 'posts', 'buildings'].includes(collection) ? { draft: true } : {}),
      })
    ).docs[0] as { id: number } | undefined

  /* pictures and brochures: the same file is not uploaded twice */
  const pic: Files = {}
  for (const [name, [file, alt, mimetype]] of Object.entries(FILES)) {
    const have = await one('media', 'alt', alt)
    if (have) {
      pic[name] = have.id
      continue
    }
    log(`add file ${file}`)
    if (!write) continue
    const data = fs.readFileSync(path.resolve('.seed-images', file))
    const made = await payload.create({
      collection: 'media',
      context: { ...context },
      data: { alt },
      file: { data, name: path.basename(file), mimetype, size: data.length },
    })
    await uploaded([made.filename, ...Object.values(made.sizes || {}).map((s) => s?.filename)])
    pic[name] = made.id
  }

  const form = async (title: string) => {
    const f = await one('forms', 'title', title)
    if (!f) throw new Error(`The form "${title}" was not found.`)
    return f.id
  }
  const kit = {
    pic,
    visit: await form('Site visit request'),
    message: await form('Contact message'),
  }
  await form('Brochure request')

  /* two answers of the first demo forms promised something nobody confirmed, or did not fit */
  const CHOICES: Record<string, [old: string, now: string[]]> = {
    visitType: [
      'pickup',
      ['On-site visit (We meet you at the building)', 'Video tour (Live on WhatsApp)'],
    ],
    interest: [
      'Ready flat',
      [
        'Buying a flat',
        'Price and payment plan',
        'Buying from abroad',
        'After the handover',
        'Something else',
      ],
    ],
  }
  for (const id of [kit.visit, kit.message]) {
    const f = await payload.findByID({ collection: 'forms', id, depth: 0 })
    let changed = false
    const fields = (f.fields || []).map((x) => {
      const c = x.blockType === 'select' && CHOICES[x.name]
      if (!c || x.blockType !== 'select' || !x.options?.some((o) => o.label.includes(c[0])))
        return x
      changed = true
      return {
        ...x,
        options: c[1].map((label) => ({ label, value: label.replace(/ \(.*/, '') })),
      }
    })
    if (!changed) continue
    log(`form "${f.title}": new answers`)
    if (write)
      await payload.update({
        collection: 'forms',
        id,
        data: { fields },
        context: { ...context },
        ...only,
      })
  }

  const save = async (
    collection: 'pages' | 'posts' | 'buildings',
    slug: string,
    data: () => object,
  ) => {
    const old = await one(collection, 'slug', slug)
    if (old && !again(slug)) return console.log(`${collection} /${slug} is there, left alone`)
    log(`${old ? 'write again' : 'add'} ${collection} /${slug}`)
    if (!write) return
    const all = { ...data(), slug, generateSlug: false, _status: 'published' as const }
    if (old)
      await payload.update({
        collection,
        id: old.id,
        data: all as never,
        context: { ...context },
        ...only,
      })
    else await payload.create({ collection, data: all as never, context: { ...context }, ...only })
  }

  /* projects */
  for (const [i, p] of PROJECTS.entries()) {
    const { seo, brochure, pictures, storeys, questions, ...rest } = p
    const texts: Record<string, string> = Object.fromEntries(
      storeys.flatMap((s) => (s.image ? [[s.image, s.text]] : [])),
    )
    await save(
      'buildings',
      p.slug,
      () =>
        ({
          ...rest,
          stage: 'ongoing',
          order: (i + 1) * 10,
          pictures: pictures.map((x, n) => ({
            image: pic[x.image],
            label: x.label,
            // the rooms and the roof are shown large too, with their text
            text: n > 1 ? x.text || texts[x.image] : undefined,
          })),
          storeys: storeys.map((s) => ({ ...s, image: s.image ? pic[s.image] : undefined })),
          specs: SPECS(
            p.building === 'psc'
              ? 'Sigma, Fuji or equal, for eight passengers, in each tower.'
              : 'Two lifts, Sigma, Fuji or equal, for eight passengers each.',
            p.building === 'esk'
              ? 'Provision for air conditioners in two bedrooms and the drawing room.'
              : 'Provision for air conditioners in all three bedrooms.',
          ),
          questions,
          brochure: pic[brochure],
          meta: { ...seo, image: pic[pictures[0].image] },
        }) as unknown as Partial<Building>,
    )
  }

  /* pages */
  for (const p of PAGES)
    await save(
      'pages',
      p.slug,
      () =>
        ({
          title: p.title,
          hero: { type: 'none' },
          homeDesign: 'skyline',
          demo: false,
          layout: p.layout(kit),
          meta: { ...p.meta, image: pic[p.meta.image] },
        }) as unknown as Partial<Page>,
    )

  /* articles */
  for (const p of POSTS)
    await save(
      'posts',
      p.slug,
      () =>
        ({
          title: p.title,
          content: p.content,
          heroImage: pic[p.photo],
          publishedAt: `${p.date}T04:00:00.000Z`,
          meta: { title: p.title, description: p.description, image: pic[p.photo] },
        }) as unknown as Partial<Post>,
    )

  /* header and footer */
  for (const [slug, content] of [
    ['header', header(pic)],
    ['footer', footer],
  ] as const) {
    const now = await payload.findGlobal({ slug, depth: 0 })
    if (JSON.stringify(now).includes(NAV_MARK) && !again(slug)) {
      console.log(`${slug} is there, left alone`)
      continue
    }
    log(`write ${slug}`)
    if (write)
      await payload.updateGlobal({
        slug,
        data: content as never,
        context: { ...context },
        ...only,
      })
  }
  console.log(write ? 'Done.' : 'Nothing was changed. Add "-- --write" to do it.')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
