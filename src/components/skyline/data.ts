import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Building as Doc, Form } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import { asMedia } from '../pageBlocks/text'
import type { Building, Pic, Stop } from './types'
import { sizeRange } from './types'

/* Pushpo: reads Projects from the admin (collection "buildings") for the website. */

const rows = (s?: string | null) =>
  (s || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)

export const picture = (value: unknown, label = '', text?: string | null): Pic | null => {
  const m = asMedia(value)
  return m?.url
    ? {
        src: getMediaUrl(m.url),
        w: m.width || 1600,
        h: m.height || 1000,
        alt: m.alt || label,
        label,
        ...(text ? { text } : {}),
      }
    : null
}

export const toBuilding = (p: Doc): Building => {
  const facts: [string, string | null | undefined][] = [
    ['Floors', p.levels ? `${p.floors} (${p.levels} levels)` : p.floors],
    ['Car parks', p.parking ? String(p.parking) : null],
    ['Land', p.land],
    ['Facing', p.facing],
    ['Front road', p.road],
    ['Also', p.extra],
  ]
  const pdf = asMedia(p.brochure)
  return {
    code: p.building || '',
    slug: p.slug,
    url: `/projects/${p.slug}`,
    name: p.title,
    stage: p.stage,
    area: p.area || '',
    address: p.address || '',
    line: p.line || '',
    text: p.text || '',
    about: p.about || p.text || '',
    homes: p.homes || 0,
    levels: p.levels || 0,
    parking: p.parking || 0,
    land: p.land || '',
    facts: facts.filter((f): f is [string, string] => !!f[1]),
    pictures: (p.pictures || []).flatMap((x) => picture(x.image, x.label, x.text) || []),
    film: p.filmUrl || '',
    storeys: (p.storeys || []).map((s) => ({
      name: s.name,
      kind: s.kind,
      count: s.count,
      text: s.text || '',
      pic: picture(s.image, s.name),
    })),
    flats: (p.flats || []).map((f) => ({
      type: f.type,
      size: f.size,
      beds: f.beds || 0,
      baths: f.baths || 0,
      verandas: f.verandas || 0,
      plan: f.plan || '',
      planPic: picture(f.planImage)?.src || (f.plan ? `/homes/plans/${f.plan}.webp` : ''),
      rooms: rows(f.rooms).map((r) => {
        const [name, size = ''] = r.split('|').map((x) => x.trim())
        return [name, size] as [string, string]
      }),
    })),
    amenities: rows(p.amenities),
    placeText: p.placeText || '',
    near: (
      [
        ['Schools and colleges', rows(p.schools)],
        ['Hospitals', rows(p.hospitals)],
        ['Groceries', rows(p.groceries)],
        ['Shopping', rows(p.shops)],
      ] as [string, string[]][]
    ).filter((x) => x[1].length),
    specs: (p.specs || []).map((s) => [s.title, s.text || '']),
    questions: (p.questions || []).map((q) => [q.title, q.text || '']),
    brochure: pdf?.url
      ? {
          url: getMediaUrl(pdf.url),
          size: pdf.filesize ? `${Math.max(1, Math.round(pdf.filesize / 1048576))} MB` : '',
        }
      : null,
  }
}

/** All published projects, in the order of the admin. */
export const getBuildings = cache(async (): Promise<Building[]> => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'buildings',
    depth: 1,
    limit: 60,
    overrideAccess: false,
    pagination: false,
    sort: 'order',
  })
  return docs.map(toBuilding).filter((b) => b.pictures.length > 0)
})

export const toStop = (b: Building): Stop => ({
  code: b.code,
  slug: b.slug,
  url: b.url,
  name: b.name,
  area: b.area,
  sizes: sizeRange(b),
  pic: b.pictures[0].src,
})

/** A form of the admin by its title. */
export const getForm = cache(async (title: string): Promise<Form | null> => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'forms',
    where: { title: { equals: title } },
    limit: 1,
    depth: 0,
  })
  return docs[0] || null
})
