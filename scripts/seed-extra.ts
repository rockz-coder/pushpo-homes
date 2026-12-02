/**
 * Pushpo: generator for MORE demo flat projects (Pushpo Homes), so the Properties page,
 * home slider and filters have plenty to show.
 *   npm run seed                      → the 3 detailed demo properties + 9 generated ones
 *   npm run seed -- --properties=20   → 3 + 20 generated (0–60)
 * Every generated property is marked "Demo content" and uses the demo templates and categories.
 */
import { type CategoryKey, demoCategories, img, l } from './seed-data'

type ImageKey = Parameters<typeof img>[0]

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'
const bn = (text: string | number) => String(text).replace(/\d/g, (d) => BN_DIGITS[Number(d)])

/** Names, areas and types of the generated properties (used in this order, then repeated). */
const POOL: { en: string; bn: string; area: [string, string] }[] = [
  {
    en: 'Heights',
    bn: 'হাইটস',
    area: ['Bashundhara R/A, Dhaka', 'বসুন্ধরা আ/এ, ঢাকা'],
  },
  { en: 'Orchid', bn: 'অর্কিড', area: ['Sector 4, Uttara', 'সেক্টর ৪, উত্তরা'] },
  {
    en: 'Sunrise Tower',
    bn: 'সানরাইজ টাওয়ার',
    area: ['Keraniganj, Dhaka', 'কেরানীগঞ্জ, ঢাকা'],
  },
  {
    en: 'Pearl Residence',
    bn: 'পার্ল রেসিডেন্স',
    area: ['Mohammadpur, Dhaka', 'মোহাম্মদপুর, ঢাকা'],
  },
  { en: 'Lakeview', bn: 'লেকভিউ', area: ['Gulshan 2, Dhaka', 'গুলশান ২, ঢাকা'] },
  { en: 'Garden View', bn: 'গার্ডেন ভিউ', area: ['Mirpur 2, Dhaka', 'মিরপুর ২, ঢাকা'] },
  { en: 'Skyline', bn: 'স্কাইলাইন', area: ['Banani, Dhaka', 'বনানী, ঢাকা'] },
  {
    en: 'Hillcrest',
    bn: 'হিলক্রেস্ট',
    area: ['Lalmatia, Dhaka', 'লালমাটিয়া, ঢাকা'],
  },
  { en: 'Palm Grove', bn: 'পাম গ্রোভ', area: ['Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা'] },
  {
    en: 'Riverbank',
    bn: 'রিভারব্যাংক',
    area: ['Purbachal Sector 22', 'পূর্বাচল সেক্টর ২২'],
  },
  {
    en: 'Meadows',
    bn: 'মেডোজ',
    area: ['Mirpur DOHS, Dhaka', 'মিরপুর ডিওএইচএস, ঢাকা'],
  },
  {
    en: 'Harbour View',
    bn: 'হারবার ভিউ',
    area: ['Khilgaon, Dhaka', 'খিলগাঁও, ঢাকা'],
  },
  {
    en: 'Gulshan Terrace',
    bn: 'গুলশান টেরেস',
    area: ['Gulshan 1, Dhaka', 'গুলশান ১, ঢাকা'],
  },
  { en: 'Green Acres', bn: 'গ্রিন একরস', area: ['Baridhara J Block, Dhaka', 'বারিধারা জে ব্লক, ঢাকা'] },
  {
    en: 'Banani Court',
    bn: 'বনানী কোর্ট',
    area: ['Banani DOHS, Dhaka', 'বনানী ডিওএইচএস, ঢাকা'],
  },
  {
    en: 'Kamini',
    bn: 'কামিনী',
    area: ['Sector 7, Uttara', 'সেক্টর ৭, উত্তরা'],
  },
  {
    en: 'Aftabnagar Homes',
    bn: 'আফতাবনগর হোমস',
    area: ['Aftabnagar, Dhaka', 'আফতাবনগর, ঢাকা'],
  },
  {
    en: 'Lake Park',
    bn: 'লেক পার্ক',
    area: ['Niketan, Gulshan', 'নিকেতন, গুলশান'],
  },
  {
    en: 'Bashundhara Grand',
    bn: 'বসুন্ধরা গ্র্যান্ড',
    area: ['Block G, Bashundhara R/A', 'ব্লক জি, বসুন্ধরা আ/এ'],
  },
  {
    en: 'Rajanigandha',
    bn: 'রজনীগন্ধা',
    area: ['Shantinagar, Dhaka', 'শান্তিনগর, ঢাকা'],
  },
]

const IMAGES: ImageKey[] = ['towers', 'tower', 'interior', 'villa']
const FLAT_STATUS = ['ready', 'construction', 'upcoming'] as const
const MONTHS: [string, string][] = [
  ['March', 'মার্চ'],
  ['June', 'জুন'],
  ['September', 'সেপ্টেম্বর'],
  ['December', 'ডিসেম্বর'],
]

const CAT_PRICE = Object.fromEntries(demoCategories.map((c) => [c.key, c.price])) as Record<
  CategoryKey,
  number
>
/** One floor of each generated building (the same row is used for every floor). */
const FLOOR_ROWS: CategoryKey[][] = [
  ['flat-1200', 'flat-1500', 'flat-1500', 'flat-1200'],
  ['flat-1500', 'flat-1800', 'flat-1500'],
  ['flat-1800', 'flat-1800'],
]
const SIZES: [string, string][] = [
  ['1,200 · 1,500 sqft', '১,২০০ · ১,৫০০ বর্গফুট'],
  ['1,500 · 1,800 sqft', '১,৫০০ · ১,৮০০ বর্গফুট'],
  ['1,800 sqft', '১,৮০০ বর্গফুট'],
]

/** Lakh / crore text in English and Bangla: 9600000 → ["৳96 Lakh", "৳৯৬ লাখ"]. */
const takaText = (n: number): [string, string] => {
  if (n >= 10_000_000) {
    const v = +(n / 10_000_000).toFixed(2)
    return [`৳${v} Crore`, `৳${bn(v)} কোটি`]
  }
  const v = Math.round(n / 100_000)
  return [`৳${v} Lakh`, `৳${bn(v)} লাখ`]
}

const STATUS = ['available', 'available', 'sold', 'available', 'reserved', 'available', 'sold']

let cellNo = 0
const cid = (p: string) => `x${p}${++cellNo}`

/** A flat grid with this property's own prices (category price × factor) and mixed statuses. */
const grid = (
  row: CategoryKey[],
  cats: Partial<Record<CategoryKey, number>>,
  factor: number,
  seed: number,
) => {
  let k = seed
  return {
    tabs: [
      {
        id: cid('tab'),
        name: 'Tower 1',
        prefix: 'T1',
        rows: Array.from({ length: 6 }, () => ({
          id: cid('row'),
          columns: row.length,
          isRoad: false,
          cells: row.map((key) => {
            const status = STATUS[k++ % STATUS.length]
            const overrides: Record<string, unknown> = {
              price: Math.round((CAT_PRICE[key] * factor) / 100_000) * 100_000,
            }
            if (status !== 'available') overrides.status = status
            return { id: cid('c'), kind: 'box', categoryId: String(cats[key]), overrides }
          }),
        })),
      },
    ],
  }
}

const WORDS: [string, string] = ['Apartments', 'অ্যাপার্টমেন্ট']

const SECOND: { title: [string, string]; text: [string, string]; amenities: [string, string][] } =
  {
    title: ['Bright homes, planned for daily life.', 'দৈনন্দিন জীবনের জন্য পরিকল্পিত আলো-ঝলমলে বাড়ি।'],
    text: [
      'Apartments with cross-ventilation, a rooftop garden and full generator backup. Every unit has its own parking bay.',
      'আড়াআড়ি বাতাস চলাচল, ছাদবাগান ও পূর্ণ জেনারেটর ব্যাকআপসহ অ্যাপার্টমেন্ট। প্রতিটি ইউনিটে নিজস্ব পার্কিং।',
    ],
    amenities: [
      ['Rooftop garden', 'ছাদবাগান'],
      ['Generator backup', 'জেনারেটর ব্যাকআপ'],
      ['Lift', 'লিফট'],
      ['Parking', 'পার্কিং'],
      ['CCTV & reception', 'সিসিটিভি ও রিসেপশন'],
    ],
  }

export type ExtraProperty = {
  slug: string
  type: 'flat'
  template: string
  tree: Record<string, unknown>
  propertySection: Record<string, unknown>
}

/** Reads "--properties=N" (default 9, 0–60). */
export const extraCountFromArgs = (argv: string[]) => {
  const arg = argv.find((a) => a.startsWith('--properties='))
  const n = arg ? Number(arg.split('=')[1]) : 9
  return Number.isFinite(n) ? Math.max(0, Math.min(60, Math.round(n))) : 9
}

export const extraProperties = (
  count: number,
  cats: Partial<Record<CategoryKey, number>>,
): ExtraProperty[] =>
  Array.from({ length: count }, (_, i) => {
    const p = POOL[i % POOL.length]
    const round = Math.floor(i / POOL.length)
    const en = `Pushpo ${p.en}${round ? ` ${round + 1}` : ''}`
    const bnName = `পুষ্প ${p.bn}${round ? ` ${bn(round + 1)}` : ''}`
    const slug = en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    const factor = 0.75 + ((i * 37) % 70) / 100 // 0.75 – 1.44: each property has its own prices
    const year = 2026 + (i % 4)
    const [mEn, mBn] = MONTHS[i % MONTHS.length]
    const row = FLOOR_ROWS[i % FLOOR_ROWS.length]
    const size = SIZES[i % SIZES.length]
    const minCat = Math.min(...row.map((k) => CAT_PRICE[k]))
    const [fromEn, fromBn] = takaText(Math.round((minCat * factor) / 100_000) * 100_000)
    const status = FLAT_STATUS[i % FLAT_STATUS.length]

    return {
      slug,
      type: 'flat',
      template: 'flat',
      propertySection: grid(row, cats, factor, i * 3),
      tree: {
        title: l(en, bnName),
        cardLabel: l(`${p.en} · ${WORDS[0]}`, `${p.bn} · ${WORDS[1]}`),
        projectStatus: status,
        location: l(p.area[0], p.area[1]),
        startingPrice: l(fromEn, fromBn),
        plotSizes: l(size[0], size[1]),
        plotHandover: l(`${mEn} ${year}`, `${mBn} ${bn(year)}`),
        featuredImage: img(IMAGES[i % IMAGES.length]),
        heroBadges: [{ text: l('Demo property', 'ডেমো প্রপার্টি') }, { text: l(WORDS[0], WORDS[1]) }],
        secondSection: {
          title: l(SECOND.title[0], SECOND.title[1]),
          text: l(SECOND.text[0], SECOND.text[1]),
          amenities: SECOND.amenities.map(([a, b]) => ({ text: l(a, b) })),
        },
      },
    }
  })
