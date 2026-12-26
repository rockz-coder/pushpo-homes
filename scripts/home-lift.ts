/**
 * Pushpo: the page "Home 2" (/home-2) with the home design "Ride the lift".
 * It copies the sections, texts and photos of the Home page, so nothing has to be typed again.
 *
 *   npm run home:lift                 save the page as a DRAFT
 *   npm run home:lift -- --publish    publish it
 *
 * The Home page and all other pages are not changed. Run again: a page that is there is left alone.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import type { Page } from '@/payload-types'

const publish = process.argv.includes('--publish')
const context = { disableRevalidate: true }

/** From the roof down; the numbers strip is left out. */
const ORDER = ['geHomeHero', 'geProjects', 'geFlatSizes', 'geEmi', 'geTracker', 'geSteps', 'geCtaBand']
const TEXTS: Record<string, { heading?: string; text?: string }> = {
  geHomeHero: {
    heading: 'Come home,\n*one floor at a time.*',
    text: 'Flats in Bashundhara, Purbachal and Uttara: ready to move in, under construction and launching soon. Take the lift down and look around.',
  },
  geProjects: { heading: 'Three homes\n*on our wall.*' },
  geFlatSizes: { heading: 'How big is *your family?*' },
  geEmi: {
    heading: 'What it costs *every month.*',
    text: 'Move the price to your budget. You see the first payment and the monthly payment before you call anyone.',
  },
  geTracker: {
    heading: 'This floor is\n*not finished yet.*',
    text: 'So you can see how far we are. Visit the building site or a show flat any day of the week.',
  },
  geSteps: { heading: 'Four papers to check\n*before you pay.*' },
  geCtaBand: { heading: 'Ground floor.\n*The door is open.*' },
}

/** Without the ids of the copied sections, so the new page gets its own. */
const copy = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(copy)
    : v && typeof v === 'object'
      ? Object.fromEntries(
          Object.entries(v)
            .filter(([k]) => k !== 'id')
            .map(([k, x]) => [k, copy(x)]),
        )
      : v

const run = async () => {
  const payload = await getPayload({ config })
  const find = async (slug: string) =>
    (
      await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        depth: 0,
        limit: 1,
        draft: true,
      })
    ).docs[0]

  // after `npm run home:switch` this page is the Home page itself
  if ((await find('home'))?.homeDesign === 'lift') {
    console.log('This page is the Home page now, nothing to add.')
    process.exit(0)
  }
  const old = await find('home-2')
  if (old) {
    if (publish && old._status !== 'published') {
      await payload.update({ collection: 'pages', id: old.id, context, data: { _status: 'published' } })
      console.log('Home 2 was a draft, now it is published.')
    } else console.log('Home 2 is already there, nothing changed.')
    process.exit(0)
  }

  const home = await find('home')
  if (!home) throw new Error('The Home page was not found.')
  const layout = ORDER.flatMap((type) => {
    const block = home.layout.find((b) => b.blockType === type)
    return block ? [{ ...(copy(block) as object), ...TEXTS[type] }] : []
  }) as Page['layout']

  await payload.create({
    collection: 'pages',
    context,
    draft: !publish,
    data: {
      title: 'Home 2',
      slug: 'home-2',
      hero: { type: 'none' },
      homeDesign: 'lift',
      layout,
      meta: {
        title: 'Pushpo Homes: flats in Dhaka',
        description:
          'Flats in Bashundhara, Purbachal and Uttara: see the projects, the plans and the monthly payment.',
      },
      _status: publish ? 'published' : 'draft',
    },
  })
  console.log(`Home 2 is saved as a ${publish ? 'published page' : 'draft'}: /home-2`)
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
