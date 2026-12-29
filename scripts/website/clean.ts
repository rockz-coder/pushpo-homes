/**
 * Pushpo: removes the first demo of the website from the database.
 *
 *   npm run website:clean               only lists what would be removed
 *   npm run website:clean -- --delete   removes it. This cannot be undone: make a backup first.
 *
 * Stays: users, messages from visitors with their forms, the projects, pages, articles and files of
 * scripts/website, and every article somebody wrote by hand. Pages made by hand are listed too:
 * look at the list before you use --delete.
 */
import config from '@payload-config'
import { type CollectionSlug, getPayload } from 'payload'

import { FILES } from './files'
import { PAGES } from './pages'
import { context } from './tools'

const really = process.argv.includes('--delete')
const NEW_PAGES = new Set(PAGES.map((p) => p.slug))
const NEW_FILES = new Set(Object.values(FILES).map((f) => f[1]))
const FORMS = new Set(['Site visit request', 'Contact message', 'Brochure request'])

type Doc = {
  id: number
  title?: string
  name?: string
  alt?: string
  slug?: string
  homeDesign?: string
}

const run = async () => {
  const payload = await getPayload({ config })
  const all = async (collection: CollectionSlug) =>
    (await payload.find({ collection, limit: 2000, depth: 0, draft: true, pagination: false }))
      .docs as unknown as Doc[]
  const messages = (await payload.find({
    collection: 'form-submissions',
    limit: 5000,
    depth: 0,
    pagination: false,
  })) as unknown as { docs: { form: number }[] }
  const used = new Set(messages.docs.map((m) => m.form))
  console.log(`Messages from visitors: ${messages.docs.length} (all stay)`)

  const old: [CollectionSlug, Doc[]][] = [
    ['projects', await all('projects')],
    ['property-types', await all('property-types')],
    ['property-categories', await all('property-categories')],
    ['gallery-tags', await all('gallery-tags')],
    [
      'pages',
      (await all('pages')).filter((p) => !(NEW_PAGES.has(p.slug!) && p.homeDesign === 'skyline')),
    ],
    ['forms', (await all('forms')).filter((f) => !FORMS.has(f.title!) && !used.has(f.id))],
    ['media', (await all('media')).filter((m) => !NEW_FILES.has(m.alt!))],
  ]
  for (const [collection, docs] of old) {
    console.log(`\n${collection}: ${docs.length}`)
    for (const d of docs) {
      console.log(`  ${d.id}  ${d.slug ? `/${d.slug}  ` : ''}${d.title || d.name || d.alt || ''}`)
      if (really) await payload.delete({ collection, id: d.id, context: { ...context } })
    }
  }
  console.log(really ? '\nRemoved.' : '\nNothing was removed. Add "-- --delete" to remove it.')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
