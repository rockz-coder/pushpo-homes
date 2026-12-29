export type Pic = { src: string; w: number; h: number; alt: string; label: string }
export type FlatType = {
  type: string
  size: number
  beds: number
  baths: number
  verandas: number
  plan: string
  rooms: [string, string][]
}
export type Building = {
  code: string
  id: string
  name: string
  area: string
  address: string
  line: string
  text: string
  facts: [string, string][]
  homes: number
  pictures: Pic[]
  flats: FlatType[]
  amenities: string[]
  near: [string, string[]][]
}
export const nf = (n: number) => n.toLocaleString('en-US')
export const sizeRange = (b: Building) => {
  const s = b.flats.map((f) => f.size)
  return `${nf(Math.min(...s))}–${nf(Math.max(...s))}`
}
export const flatName = (b: Building, f: FlatType) =>
  `${b.name}, type ${f.type} (${nf(f.size)} sft)`
