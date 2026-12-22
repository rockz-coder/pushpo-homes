/**
 * Pushpo: puts the new hero design on the Home page.
 *
 *   npm run hero:new                 save as a DRAFT (the live page does not change)
 *   npm run hero:new -- --publish    publish it
 *
 * The page as it was stays in Admin → Pages → Home → Versions: open the older version and
 * click "Restore this version" to get the classic hero with its own text and photo back.
 */
import config from '@payload-config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

import type { Page } from '@/payload-types'

const publish = process.argv.includes('--publish')
const context = { disableRevalidate: true }

type Hero = Extract<Page['layout'][number], { blockType: 'geHomeHero' }>

const run = async () => {
  const payload = await getPayload({ config })
  // The two round photos (from .seed-images, added to Media once)
  const photo = async (file: string, alt: string) => {
    const found = await payload.find({
      collection: 'media',
      where: { alt: { equals: alt } },
      depth: 0,
      limit: 1,
    })
    if (found.docs[0]) return found.docs[0].id
    const filePath = path.resolve('.seed-images', file)
    if (!fs.existsSync(filePath)) throw new Error(`Missing ${filePath}`)
    const made = await payload.create({ collection: 'media', data: { alt }, filePath, context })
    return made.id
  }
  const image = await photo('hero-family.jpg', 'Demo · family in their new flat (hero)')
  const image2 = await photo('hero-interior.jpg', 'Demo · living room (hero)')

  const save = async (locale: 'en' | 'bn', change: (hero: Hero) => Hero) => {
    const found = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      depth: 0,
      limit: 1,
      locale,
      draft: false,
    })
    const page = found.docs[0]
    if (!page) throw new Error('No Home page')
    await payload.update({
      collection: 'pages',
      id: page.id,
      locale,
      draft: !publish,
      context,
      data: {
        _status: publish ? 'published' : 'draft',
        layout: page.layout.map((b) => (b.blockType === 'geHomeHero' ? change(b) : b)),
      },
    })
  }

  await save('en', (hero) => ({ ...hero, newDesign: true, image, image2 }))

  // give the photo uploads time to finish
  await new Promise((r) => setTimeout(r, 4000))
  console.log(publish ? 'Published.' : 'Saved as a draft. Add "-- --publish" to publish.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
