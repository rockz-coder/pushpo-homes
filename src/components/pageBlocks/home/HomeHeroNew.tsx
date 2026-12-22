import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { getListingCards } from '@/lib/property/listingData'
import { getProjectPageData } from '@/lib/property/pageData'
import type { GeHomeHeroBlock, Project } from '@/payload-types'

import { ButtonRow } from '../buttons'
import { HeadingText, Paragraphs, asMedia } from '../text'

/* Pushpo: new home hero — light background, two round photos and the project being built. */

const slugOf = (value: unknown): string | null =>
  value && typeof value === 'object' && 'slug' in value ? ((value as Project).slug ?? null) : null

export const HomeHeroNew: React.FC<GeHomeHeroBlock> = async (block) => {
  const photo = asMedia(block.image)
  const small = asMedia(block.image2)
  const cards = await getListingCards()
  const slug = slugOf(block.featured)
  const data = slug ? await getProjectPageData(slug, false) : null
  const card = cards.find((c) => c.slug === slug)
  const progress = data?.sections.find((s) => s.type === 'constructionProgress')?.data as
    | { overallPercent?: number }
    | undefined
  const percent = Math.min(100, Math.round(Number(progress?.overallPercent) || 0))
  const total = Number(data?.project.totalCount) || 0
  const free = card?.availableCount ?? Number(data?.project.availableCount) ?? 0
  // "December 2027" → Dec / 2027
  const handover = data?.project.plotHandover?.match(/^([A-Za-z]{3,})\s+(\d{4})$/)

  // Live numbers from the Projects list
  const ready = cards.filter((c) => c.status === 'ready').length
  const freeFlats = cards.reduce((sum, c) => sum + (Number(c.availableCount) || 0), 0)
  const numbers: [number, string][] = (
    [
      [cards.length, 'projects in Dhaka'],
      [ready, 'ready to move in'],
      [freeFlats, 'flats available now'],
    ] as [number, string][]
  ).filter(([n]) => n > 0)

  return (
    <section className="overflow-hidden bg-ge-paper text-ge-ink">
      <div className="ge-wrap grid items-center gap-12 py-14 md:py-[60px] lg:min-h-[760px] lg:grid-cols-[minmax(0,1fr)_minmax(0,50%)] lg:gap-10">
        <div>
          {block.eyebrow && (
            <p className="ge-rise m-0 inline-flex items-center gap-3.5 text-[12.5px] font-extrabold uppercase tracking-[.18em] text-ge-gold-ink">
              <span className="h-[1.5px] w-[34px] shrink-0 bg-current" />
              {block.eyebrow}
            </p>
          )}
          <h1 className="ge-disp ge-rise m-0 mt-6 text-[48px] leading-[1.02] sm:text-[66px] xl:text-[80px]">
            <HeadingText goldClass="italic text-ge-cta" text={block.heading} />
          </h1>
          {block.text && (
            <div className="ge-rise mt-[22px] max-w-[540px] text-[17px] leading-[1.6] text-ge-muted md:text-lg">
              <Paragraphs text={block.text} />
            </div>
          )}
          <ButtonRow arrow className="ge-rise mt-9" items={block.buttons} />
          {numbers.length > 0 && (
            <dl className="ge-rise m-0 mt-10 flex flex-wrap gap-x-9 gap-y-5">
              {numbers.map(([n, label]) => (
                <div className="flex flex-col-reverse" key={label}>
                  <dt className="text-[13.5px] text-ge-muted">{label}</dt>
                  <dd className="ge-disp m-0 text-[32px] leading-tight tabular-nums">
                    {n.toLocaleString('en-IN')}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[640px]">
          <span
            aria-hidden="true"
            className="absolute -right-[4%] top-[-1%] h-[94%] w-[94%] rounded-full border-[1.5px] border-dashed border-ge-gold/60"
          />
          <div className="absolute right-0 top-[3%] h-[84.5%] w-[84.5%] overflow-hidden rounded-full bg-ge-paper-2">
            {photo && (
              <Media
                fill
                imgClassName="ge-kb object-cover object-[50%_35%]"
                priority
                resource={photo}
                size="(max-width: 1024px) 130vw, 860px"
              />
            )}
          </div>
          {small && (
            <div className="absolute bottom-[1.5%] left-0 h-[39%] w-[39%] overflow-hidden rounded-full border-[6px] border-ge-paper bg-ge-paper-2 sm:border-8">
              <Media
                fill
                imgClassName="object-cover"
                resource={small}
                size="(max-width: 1024px) 60vw, 400px"
              />
            </div>
          )}
          {data && slug && (
            <Link
              className="ge-lift absolute left-0 top-[9%] block w-[176px] rounded-[18px] bg-white p-3.5 text-ge-ink no-underline shadow-[0_20px_40px_rgba(16,59,52,.18)] sm:left-[1.5%] sm:w-[250px] sm:px-[18px] sm:py-4"
              href={`/projects/${slug}`}
            >
              <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-ge-gold-ink">
                <span className="h-2 w-2 rounded-full bg-ge-gold shadow-[0_0_0_4px_rgba(140,197,64,.25)]" />
                {block.featuredLabel || 'Now building'}
              </span>
              <span className="ge-disp mb-2.5 mt-2 block text-[17px] leading-tight sm:text-[21px]">
                {data.project.title}
              </span>
              {percent > 0 && (
                <span className="block h-1.5 overflow-hidden rounded-full bg-ge-paper-2">
                  <span
                    className="block h-full rounded-full bg-ge-gold"
                    style={{ width: `${percent}%` }}
                  />
                </span>
              )}
              <span className="mt-2 flex flex-wrap justify-between gap-x-2 text-xs font-semibold text-ge-muted">
                {percent > 0 && <span>{percent}% built</span>}
                {total > 0 && (
                  <span>
                    {free} of {total} free
                  </span>
                )}
              </span>
            </Link>
          )}
          {handover && (
            <div className="absolute bottom-[5%] right-[5%] grid h-[88px] w-[88px] rotate-[10deg] place-items-center rounded-full bg-ge-gold text-center text-ge-ink sm:h-[120px] sm:w-[120px]">
              <span>
                <span className="ge-disp block text-[20px] leading-none sm:text-[26px]">
                  {handover[1].slice(0, 3)}
                </span>
                <span className="mt-0.5 block text-[9px] font-extrabold uppercase leading-[1.35] tracking-[.1em] sm:text-[10px]">
                  {handover[2]}
                  <br />
                  Handover
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
