import type { Metadata } from 'next'

import { draftMode } from 'next/headers'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { EnquiryCard } from '@/components/property/EnquiryCard'
// Goldeneye: remembers this property for "Recently viewed" on /projects
import { TrackRecentlyViewed } from '@/components/listing/TrackRecentlyViewed'
import { InPageNav } from '@/components/property/InPageNav'
import { KeyFacts } from '@/components/property/KeyFacts'
import { MobileCta } from '@/components/property/MobileCta'
import { Overview } from '@/components/property/Overview'
import { PlotExplorer } from '@/components/property/PlotExplorer'
import { PlotSelectionProvider } from '@/components/property/PlotSelection'
import { PropertyHero } from '@/components/property/PropertyHero'
import { RenderSections, SECTION_ANCHORS } from '@/components/property/sections/RenderSections'
import { RelatedSection } from '@/components/property/sections/ServerSections'
import { getPropertyStrings } from '@/components/property/strings'
import {
  getLeadFormIds,
  getProjectPageData,
  getPublishedProjectSlugs,
  getRelatedProjects,
} from '@/lib/property/pageData'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getCachedGlobal } from '@/utilities/getGlobals'

/*
 * Goldeneye: single property page, e.g. /projects/goldeneye-green-valley
 * Hero → key facts → overview → Pick your plot → Price & instalments → the template's page
 * sections (Master plan … FAQ, with this property's own versions where set) → You may also like.
 */

/** Nav order of the design: Overview, Plots, Calculator, Gallery, Location, Documents, FAQ */
const NAV_SECTIONS = ['gallery', 'location', 'paperwork', 'faq']

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

type Args = { params: Promise<{ slug?: string }> }

export default async function ProjectPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await params
  const decodedSlug = decodeURIComponent(slug)
  const url = `/projects/${decodedSlug}`

  const data = await getProjectPageData(decodedSlug, draft)
  if (!data) return <PayloadRedirects url={url} />

  const { project, baseType, plotTabs, sections, availableByCategory } = data
  const t = getPropertyStrings(baseType)
  const [header, forms] = await Promise.all([getCachedGlobal('header', 1)(), getLeadFormIds()])

  const related = sections.find((s) => s.type === 'relatedProjects')
  const relatedCards = related
    ? await getRelatedProjects(project.id, baseType, Number(related.data.count) || 3)
    : []

  const hasPlots = plotTabs.some((tab) =>
    tab.rows.some((row) => row.cells.some((cell) => cell.kind === 'box')),
  )
  const hasOverview = Boolean(
    project.secondSection?.title ||
    project.secondSection?.text ||
    project.secondSection?.facts?.length ||
    project.secondSection?.amenities?.length,
  )

  const navItems = [
    ...(hasOverview ? [{ id: 'overview', label: t.nav.overview }] : []),
    ...(hasPlots
      ? [
          { id: 'plots', label: t.nav.plots },
          { id: 'calc', label: t.nav.calc },
        ]
      : []),
    ...NAV_SECTIONS.filter((type) => sections.some((s) => s.type === type)).map((type) => ({
      id: SECTION_ANCHORS[type],
      label: t.nav[type],
    })),
  ]

  return (
    <article className="bg-ge-paper pb-24 font-body text-ge-ink min-[861px]:pb-0">
      <PayloadRedirects disableNotFound url={url} />
      {!draft && <TrackRecentlyViewed slug={decodedSlug} />}
      {draft && <LivePreviewListener />}

      <PropertyHero baseType={baseType} hasPlots={hasPlots} project={project} />
      <KeyFacts baseType={baseType} project={project} />
      <InPageNav items={navItems} />

      <PlotSelectionProvider>
        <div className="ge-wrap flex flex-wrap items-start gap-10 pt-12">
          <main className="flex min-w-0 flex-[999_1_640px] flex-col gap-16 md:gap-[88px]">
            <Overview project={project} />
            {hasPlots && <PlotExplorer baseType={baseType} tabs={plotTabs} />}
            <RenderSections
              availableByCategory={availableByCategory}
              availableCount={project.availableCount || 0}
              baseType={baseType}
              forms={forms}
              projectTitle={project.title}
              sections={sections}
              t={t}
            />
          </main>
          <div className="min-w-0 flex-[1_1_340px] lg:max-w-[420px]">
            <EnquiryCard
              baseType={baseType}
              contact={header?.contact}
              cta={header?.cta}
              formId={forms.enquiry}
              project={project}
            />
          </div>
        </div>
      </PlotSelectionProvider>

      {related ? (
        <RelatedSection cards={relatedCards} heading={related.data.heading as string} t={t} />
      ) : (
        <div className="h-24" />
      )}
      <MobileCta startingPrice={project.startingPrice} t={t} whatsapp={header?.contact?.whatsapp} />
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await params
  const data = await getProjectPageData(decodeURIComponent(slug), draft)
  const project = data?.project
  if (!project) return { title: 'Pushpo Homes' }

  const title = `${project.title} | Pushpo Homes`
  const description = (project.secondSection?.text || project.location || '').slice(0, 160)
  const image =
    project.featuredImage && typeof project.featuredImage === 'object'
      ? project.featuredImage.sizes?.og?.url || project.featuredImage.url
      : null

  return {
    title,
    description,
    openGraph: mergeOpenGraph({
      title,
      description,
      url: `/projects/${project.slug}`,
      ...(image ? { images: [{ url: getServerSideURL() + image }] } : {}),
    }),
  }
}
