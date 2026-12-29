export type Pic = { src: string; w: number; h: number; alt: string; label: string; text?: string }
export type FlatType = {
  type: string
  size: number
  beds: number
  baths: number
  verandas: number
  plan: string
  /** a picture of the plan for flats without a 3D plan file */
  planPic: string
  rooms: [string, string][]
}
export type Storey = { name: string; kind: string; count: number; text: string; pic: Pic | null }
export type Building = {
  /** the cut-out picture: public/homes/<code>-day.webp, "" when there is none */
  code: string
  slug: string
  /** address of the page */
  url: string
  name: string
  stage: 'upcoming' | 'ongoing' | 'handover'
  area: string
  address: string
  line: string
  text: string
  about: string
  facts: [string, string][]
  homes: number
  levels: number
  parking: number
  land: string
  pictures: Pic[]
  film: string
  storeys: Storey[]
  flats: FlatType[]
  amenities: string[]
  placeText: string
  near: [string, string[]][]
  specs: [string, string][]
  questions: [string, string][]
  brochure: { url: string; size: string } | null
}
/** What the header and the footer need: small, because it is on every page. */
export type Stop = Pick<Building, 'code' | 'slug' | 'url' | 'name' | 'area'> & {
  sizes: string
  pic: string
}

export const STAGE = { upcoming: 'Upcoming', ongoing: 'Ongoing', handover: 'Handed over' }
export const nf = (n: number) => n.toLocaleString('en-US')
export const sizeRange = (b: Building) => {
  const s = b.flats.map((f) => f.size)
  if (!s.length) return ''
  const [min, max] = [Math.min(...s), Math.max(...s)]
  return min === max ? nf(min) : `${nf(min)}–${nf(max)}`
}
export const flatName = (b: Building, f: FlatType) =>
  `${b.name}, type ${f.type} (${nf(f.size)} sft)`
