import React from 'react'

import type {
  ConstructionProgressBlock,
  FaqBlock,
  GalleryBlock,
  HoldPlotBlock,
  LocationBlock,
  MasterPlanBlock,
  PaperworkBlock,
  PaymentPlansBlock,
  PlotLayoutsBlock,
  WhyBuyBlock,
} from '@/payload-types'

import type { BaseType } from '@/lib/property/constants'
import type { ResolvedSection } from '@/lib/resolveSections'

import type { LeadFormIds } from '../leads'
import type { PropertyStrings } from '../strings'
import {
  GallerySection,
  HoldPlotSection,
  MasterPlanSection,
  PlotLayoutsSection,
} from './ClientSections'
import {
  FaqSection,
  LocationSection,
  PaperworkSection,
  PaymentPlansSection,
  ProgressSection,
  WhyBuySection,
} from './ServerSections'

/**
 * Goldeneye: draws the page sections in template order (from resolveSections()).
 * "Related projects" is drawn separately, full width under the content.
 */
export const RenderSections: React.FC<{
  sections: ResolvedSection[]
  projectTitle: string
  availableCount: number
  availableByCategory: Record<string, number>
  forms: LeadFormIds
  baseType: BaseType | null
  t: PropertyStrings
}> = ({ sections, projectTitle, availableCount, availableByCategory, forms, baseType, t }) => (
  <>
    {sections.map(({ type, data }, i) => {
      const key = `${type}-${i}`
      switch (type) {
        case 'masterPlan':
          return (
            <MasterPlanSection
              block={data as unknown as MasterPlanBlock}
              brochureFormId={forms.brochure}
              key={key}
              projectTitle={projectTitle}
              baseType={baseType}
            />
          )
        case 'plotLayouts':
          return (
            <PlotLayoutsSection
              availableByCategory={availableByCategory}
              block={data as unknown as PlotLayoutsBlock}
              key={key}
              baseType={baseType}
            />
          )
        case 'gallery':
          return (
            <GallerySection baseType={baseType} block={data as unknown as GalleryBlock} key={key} />
          )
        case 'constructionProgress':
          return (
            <ProgressSection block={data as unknown as ConstructionProgressBlock} key={key} t={t} />
          )
        case 'location':
          return (
            <LocationSection
              block={data as unknown as LocationBlock}
              key={key}
              projectTitle={projectTitle}
              t={t}
            />
          )
        case 'paperwork':
          return <PaperworkSection block={data as unknown as PaperworkBlock} key={key} t={t} />
        case 'paymentPlans':
          return <PaymentPlansSection block={data as unknown as PaymentPlansBlock} key={key} />
        case 'whyBuy':
          return <WhyBuySection block={data as unknown as WhyBuyBlock} key={key} />
        case 'holdPlot':
          return (
            <HoldPlotSection
              availableCount={availableCount}
              block={data as unknown as HoldPlotBlock}
              formId={forms.hold}
              key={key}
              projectTitle={projectTitle}
              baseType={baseType}
            />
          )
        case 'faq':
          return <FaqSection block={data as unknown as FaqBlock} key={key} />
        default:
          return null
      }
    })}
  </>
)

/** Section type → in-page anchor id (for the sticky "On this page" bar). */
export const SECTION_ANCHORS: Record<string, string> = {
  masterPlan: 'masterplan',
  plotLayouts: 'layouts',
  gallery: 'gallery',
  constructionProgress: 'progress',
  location: 'location',
  paperwork: 'documents',
  paymentPlans: 'payment',
  faq: 'faq',
}
