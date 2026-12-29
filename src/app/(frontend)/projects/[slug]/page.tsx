import configPromise from '@payload-config'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { getBuildings, toBuilding } from '@/components/skyline/data'
import { ProjectPage } from '@/components/skyline/Project'
import type { GeVisitFormBlock } from '@/payload-types'
import { generateMeta } from '@/utilities/generateMeta'

/* Pushpo: one project, /projects/<slug>. Admin → Projects. The list /projects is a normal page. */

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getBuildings()).map(({ slug }) => ({ slug }))
}

const bySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'buildings',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return docs[0] || null
})

/** The visit form with its texts, as it is on the page "Book a site visit". */
const getVisit = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    limit: 1,
    overrideAccess: false,
    pagination: false,
    where: { slug: { equals: 'book-a-site-visit' } },
  })
  return docs[0]?.layout.find((b): b is GeVisitFormBlock => b.blockType === 'geVisitForm')
})

export default async function Page({ params }: Args) {
  const slug = decodeURIComponent((await params).slug)
  const url = `/projects/${slug}`
  const { isEnabled: draft } = await draftMode()
  const doc = await bySlug(slug)
  if (!doc || !doc.pictures?.length) return <PayloadRedirects url={url} />
  const all = await getBuildings()
  const at = all.findIndex((b) => b.slug === slug)
  const next = all.length > 1 ? all[(at + 1) % all.length] : undefined
  return (
    <>
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      <ProjectPage b={toBuilding(doc)} next={next} visit={await getVisit()} />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug)
  return {
    ...(await generateMeta({ doc: await bySlug(slug) })),
    alternates: { canonical: `/projects/${slug}` },
  }
}
