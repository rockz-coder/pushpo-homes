/**
 * Pushpo: the page "Home 3" (/home-3) with the home design "Skyline, day and night".
 * Facts, flat types and room sizes come from pushpohomes.com and the four brochures (December 2026).
 *
 *   npm run home:skyline                   save the page as a DRAFT
 *   npm run home:skyline -- --publish      publish it
 *   npm run home:skyline -- --replace      write the texts again over a page that is there
 *
 * The pictures are taken from .seed-images/skyline (not in git). No other page is changed.
 */
import fs from 'fs'
import path from 'path'

import config from '@payload-config'
import { getPayload } from 'payload'

import type { GeTowersBlock, Page } from '@/payload-types'

import rooms from './home-skyline-rooms.json'

const publish = process.argv.includes('--publish')
const replace = process.argv.includes('--replace')
const context = { disableRevalidate: true }
const DIR = path.resolve('.seed-images/skyline')

type Tower = NonNullable<GeTowersBlock['projects']>[number]
type Flat = NonNullable<Tower['flats']>[number]

const flat = (plan: string, type: string, size: number, verandas: number): Flat => ({
  type,
  size,
  beds: 3,
  baths: 3,
  verandas,
  plan,
  rooms: ((rooms as Record<string, string[]>)[plan] || []).join('\n'),
})
const lines = (...l: string[]) => l.join('\n')

const ALT: Record<string, string> = {
  'eskaton-day':
    'The Eskaton Imperium, apartment building in New Eskaton, Dhaka, seen from the front by day',
  'eskaton-night': 'The Eskaton Imperium in New Eskaton at night with lit balconies',
  'eskaton-from-above': 'The Eskaton Imperium from above with its roof terrace',
  'eskaton-lobby': 'Double-height reception and lobby of The Eskaton Imperium',
  'eskaton-pool': 'Rooftop swimming pool of The Eskaton Imperium at sunset',
  'eskaton-roof-deck': 'Leisure deck on the roof of The Eskaton Imperium',
  'eskaton-living-room': 'Living room of a flat in The Eskaton Imperium',
  'eskaton-bedroom': 'Main bedroom of a flat in The Eskaton Imperium',
  'city-green-day':
    'City Green Palace, apartment building on New Circular Road, Malibagh, Dhaka, by day',
  'city-green-night': 'City Green Palace in Malibagh at night',
  'city-green-roof-night': 'Roof of City Green Palace with pool, gardens and solar panels at night',
  'city-green-lounge': 'Reception and lounge of City Green Palace, Malibagh',
  'city-green-pool': 'Rooftop swimming pool of City Green Palace, Malibagh',
  'city-green-community-room': 'Community room of City Green Palace with windows over the city',
  'city-green-roof-garden': 'Roof garden with seats at City Green Palace, Malibagh',
  'city-green-bbq': 'Barbecue zone on the roof of City Green Palace in the evening',
  'city-green-bedroom': 'Bedroom with plants in a flat of City Green Palace',
  'pushpo-city-day': 'Pushpo City, apartment buildings in Bhuighar, Narayanganj, by day',
  'pushpo-city-night': 'Pushpo City in Bhuighar in the evening with lit balconies',
  'pushpo-city-from-above':
    'Pushpo City from above: six buildings with pools and gardens on the roofs',
  'pushpo-city-courtyard': 'Green courtyard between the buildings of Pushpo City',
  'pushpo-city-pool': 'Rooftop swimming pool of Pushpo City, Bhuighar',
  'pushpo-city-gym': 'Gym with large windows in Pushpo City, Bhuighar',
  'pushpo-city-play-zone': 'Play zone for children with swings at Pushpo City',
  'pushpo-city-prayer-room': 'Prayer room of Pushpo City, Bhuighar',
  'pushpo-city-lounge': 'Lounge of Pushpo City with neighbours talking',
  'pushpo-city-living-room': 'Living room of a flat in Pushpo City',
  'dubai-garden-day':
    'Dubai Garden City, tower with shops and flats on DIT Road, West Rampura, Dhaka, by day',
  'dubai-garden-night': 'Dubai Garden City on DIT Road at night',
  'dubai-garden-roof': 'Roof of Dubai Garden City with a glass pool and a garden terrace',
  'dubai-garden-from-above': 'Dubai Garden City from above next to Hatirjheel lake',
  'dubai-garden-mall': 'Shopping floor of Dubai Garden City with escalators',
  'dubai-garden-food-court': 'Food court on the fourth floor of Dubai Garden City',
  'dubai-garden-gym': 'Gym of Dubai Garden City with a view over Dhaka',
  'dubai-garden-community-hall': 'Community hall of Dubai Garden City',
}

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

  const old = await find('home-3')
  if (old && !replace) {
    console.log('Home 3 is already there. Use --replace to write it again.')
    process.exit(0)
  }

  // pictures: used again when they are in Media already
  const pic: Record<string, number> = {}
  for (const [name, alt] of Object.entries(ALT)) {
    const file = `${name}.jpg`
    const have = await payload.find({
      collection: 'media',
      where: { filename: { equals: file } },
      limit: 1,
      depth: 0,
    })
    if (have.docs[0]) {
      pic[name] = have.docs[0].id
      continue
    }
    const data = fs.readFileSync(path.join(DIR, file))
    const doc = await payload.create({
      collection: 'media',
      context: { ...context },
      data: { alt },
      file: { data, name: file, mimetype: 'image/jpeg', size: data.length },
    })
    pic[name] = doc.id
    console.log('picture', file)
  }
  const p = (name: string, label: string) => ({ image: pic[name], label })

  const form = (
    await payload.find({
      collection: 'forms',
      where: { title: { equals: 'Site visit request' } },
      limit: 1,
      depth: 0,
    })
  ).docs[0]
  if (!form) throw new Error('The form "Site visit request" was not found.')

  const towers: Tower[] = [
    {
      building: 'esk',
      name: 'The Eskaton Imperium',
      area: 'New Eskaton, Dhaka',
      address: 'Plot 39, New Eskaton, Dhaka',
      line: 'Modern living, timeless value',
      text: 'A calm home in the middle of Dhaka. Six flats on each floor face the city from behind deep balconies, with schools, hospitals and supermarkets in the neighbourhood.',
      floors: 'B+G+M+12',
      levels: 15,
      homes: 72,
      parking: 74,
      land: '20.84 katha',
      facing: 'South-east',
      extra: 'Six flats on each floor',
      pictures: [
        p('eskaton-day', 'By day'),
        p('eskaton-night', 'At night'),
        p('eskaton-from-above', 'From above'),
        p('eskaton-lobby', 'Lobby'),
        p('eskaton-pool', 'Pool'),
        p('eskaton-living-room', 'Living room'),
        p('eskaton-bedroom', 'Bedroom'),
      ],
      flats: [
        flat('esk-A', 'A', 1980, 2),
        flat('esk-B', 'B', 1960, 3),
        flat('esk-C', 'C', 1960, 2),
        flat('esk-D', 'D', 1960, 3),
        flat('esk-E', 'E', 1970, 2),
        flat('esk-F', 'F', 2070, 2),
      ],
      amenities: lines(
        'Swimming pool',
        'Gym',
        'Community hall',
        'Prayer room',
        'Reception and lounge',
        'BBQ space',
        'Jogging loop',
        'Indoor games',
        'Leisure zone',
        'Generator',
        'CCTV and 24-hour security',
      ),
      schools: lines(
        'BIAM Model School and College',
        'Ispahani Girls’ School and College',
        'Eskaton Garden High School',
        'Stamford University Bangladesh',
        'Sonargaon University',
      ),
      hospitals: lines(
        'Abeer General Hospital',
        'Neuro Care and Research Foundation',
        'Holy Family Red Crescent Medical College Hospital',
        'Rushmono Specialized Hospital',
      ),
      groceries: lines(
        'Shwapno',
        'Meena Bazar, Mogbazar',
        'Sultan Family Bazar',
        'Agora, Mogbazar',
      ),
      shops: lines(
        'Navana Zohura Square',
        'Bashundhara City Shopping Complex',
        'Eastern Plaza Shopping Complex',
      ),
    },
    {
      building: 'cgp',
      name: 'City Green Palace',
      area: 'Malibagh, Dhaka',
      address: '244, New Circular Road, Malibagh, Dhaka-1217',
      line: 'A greener way to live',
      text: 'Balconies full of plants, a garden on the roof and solar panels above it. Seven flats on each floor, close to Mouchak, Moghbazar, Shantinagar and Kakrail.',
      floors: 'B+G+13',
      levels: 15,
      homes: 91,
      parking: 80,
      land: '22.13 katha',
      facing: 'East',
      extra: 'Seven flats on each floor',
      pictures: [
        p('city-green-day', 'By day'),
        p('city-green-night', 'At night'),
        p('city-green-roof-night', 'From above'),
        p('city-green-lounge', 'Lounge'),
        p('city-green-pool', 'Pool'),
        p('city-green-roof-garden', 'Roof garden'),
        p('city-green-bedroom', 'Bedroom'),
      ],
      flats: [
        flat('cgp-A', 'A', 1883, 3),
        flat('cgp-B', 'B', 1860, 3),
        flat('cgp-C', 'C', 1850, 3),
        flat('cgp-D', 'D', 1620, 2),
        flat('cgp-E', 'E', 1860, 3),
        flat('cgp-F', 'F', 1840, 3),
        flat('cgp-G', 'G', 1710, 2),
      ],
      amenities: lines(
        'Swimming pool',
        'Community hall',
        'Reception and lounge',
        'BBQ space',
        'Leisure zone',
        'Roof garden',
        'EV charging',
        'Generator',
        'CCTV and 24-hour security',
      ),
      schools: lines(
        'Viqarunnisa Noon School and College',
        'Siddheswari College',
        'Willes Little Flower School and College',
      ),
      hospitals: lines(
        'Ad-Din Medical College Hospital',
        'Holy Family Red Crescent Medical College Hospital',
        'Islami Bank Central Hospital',
      ),
      groceries: lines('Shwapno', 'Meena Bazar', 'Agora'),
      shops: lines('Mouchak Market', 'Fortune Shopping Mall', 'Shantinagar Plaza'),
    },
    {
      building: 'psc',
      name: 'Pushpo City',
      area: 'Bhuighar, Narayanganj',
      address: 'Bhuighar, Fatullah, Narayanganj',
      line: 'Elevated living, built to last',
      text: 'Six buildings around green courtyards, with a playground, a library and two pools on the roofs. Choose a premium flat or a smaller classic one, near the Dhaka–Narayanganj Link Road.',
      floors: 'B+G+9',
      levels: 11,
      homes: 248,
      parking: 249,
      land: '86.90 katha',
      facing: 'South',
      extra: 'Six buildings, two pools',
      pictures: [
        p('pushpo-city-day', 'By day'),
        p('pushpo-city-night', 'At night'),
        p('pushpo-city-from-above', 'From above'),
        p('pushpo-city-courtyard', 'Courtyard'),
        p('pushpo-city-pool', 'Pool'),
        p('pushpo-city-play-zone', 'Play zone'),
        p('pushpo-city-living-room', 'Living room'),
      ],
      flats: [
        flat('psc-A', 'Premium A', 1889, 2),
        flat('psc-B', 'Premium B', 1889, 2),
        flat('psc-C', 'Premium C', 1879, 2),
        flat('psc-D', 'Premium D', 1879, 2),
        flat('psc-E', 'Premium E', 1889, 2),
        flat('psc-F', 'Premium F', 1889, 2),
        flat('psc-G', 'Classic A', 1213, 2),
        flat('psc-H', 'Classic B', 1177, 2),
        flat('psc-I', 'Classic C', 1395, 2),
        flat('psc-J', 'Classic D', 1213, 2),
      ],
      amenities: lines(
        'Swimming pool',
        'Gym',
        'Community hall',
        'Prayer room',
        'Reception and lounge',
        'BBQ space',
        'Roof garden',
        'Jogging loop',
        'Children’s play zone',
        'Playground',
        'Library',
        'Coffee corner',
        'EV charging',
        'Car wash',
        'Generator',
        'CCTV and 24-hour security',
      ),
      schools: lines(
        'Bangladesh Innovation School and College',
        'Cherry Blossom Academy',
        'Pagla High School',
      ),
      hospitals: lines(
        'Bangladesh Nobojatok Hospital',
        'Islamia Eye Hospital',
        'Pro-Active Medical College and Hospital',
      ),
      groceries: lines('Kazi Abdul Kadir Super Market', 'Bhuighor Super Shop', 'Metro Super Shop'),
      shops: lines('Kazi Abdul Kadir Tower Shopping Mall', 'Shimanto Tower', 'Sufia Shopping Mall'),
    },
    {
      building: 'dgc',
      name: 'Dubai Garden City',
      area: 'West Rampura, Dhaka',
      address: 'Plot 261, 262, 262/1, DIT Road, West Rampura, Hatirjheel, Dhaka-1219',
      line: 'Two worlds, one address',
      text: 'Shops from the ground to the third floor, a food court on the fourth, and homes from the fifth to the thirteenth. The pool, the gym and a garden are on the roof.',
      floors: '2B+G+13',
      levels: 16,
      homes: 45,
      parking: 58,
      land: '16.50 katha',
      facing: '',
      extra: '150 shops and a food court',
      pictures: [
        p('dubai-garden-day', 'By day'),
        p('dubai-garden-night', 'At night'),
        p('dubai-garden-from-above', 'From above'),
        p('dubai-garden-roof', 'Roof'),
        p('dubai-garden-mall', 'Shops'),
        p('dubai-garden-food-court', 'Food court'),
        p('dubai-garden-gym', 'Gym'),
      ],
      flats: [
        flat('dgc-A', 'A', 1588, 3),
        flat('dgc-B', 'B', 1181, 2),
        flat('dgc-C', 'C', 1435, 2),
        flat('dgc-D', 'D', 1850, 4),
        flat('dgc-E', 'E', 1966, 4),
      ],
      amenities: lines(
        'Swimming pool',
        'Gym',
        'Community hall',
        'Prayer room',
        'Reception and lounge',
        'BBQ space',
        'Roof garden',
        'Children’s play zone',
        'Shops',
        'Food court',
        'Generator',
        'CCTV and 24-hour security',
      ),
      schools: lines(
        'East Rampura High School',
        'Quality Learner’s High School',
        'Rampura Ekramunnesa Degree College',
      ),
      hospitals: lines('Delta Health Care, Rampura', 'Better Life Hospital'),
      groceries: lines('Rampura Bazar', 'Rampura Bou Bazar', 'Shwapno, East Hazipara'),
      shops: lines('Molla Tower Shopping Complex', 'Abu Sayeed Super Market'),
    },
  ]

  const layout = [
    {
      blockType: 'geHomeHero',
      image: pic['eskaton-day'], // for sharing; the street itself is made from "Our buildings"
      heading: 'Building dreams,\n*creating legacies.*',
      text: 'Three-bedroom flats in Eskaton, Malibagh, Rampura and Bhuighar, from 1,177 to 2,070 sft. Four buildings are going up now.',
      buttons: [
        { label: 'Find your flat', url: '#plans', style: 'solid' },
        { label: 'Book a site visit', url: '#visit', style: 'outline' },
      ],
    },
    {
      blockType: 'geImageText',
      image: pic['pushpo-city-courtyard'],
      heading: 'A home should give you\n*more than space.*',
      text: 'Pushpo Homes Ltd. is a real estate developer in Dhaka. We plan apartment buildings for families: sound construction, sensible layouts, daylight and air in every room, and clear information before you decide.\n\nWe believe buying a home is a long-term decision. That is why we work to make each step clearer, from the first visit to the day you get your keys.',
      stats: [
        { value: '4', label: 'buildings going up' },
        { value: '456', label: 'flats in all' },
        { value: '28', label: 'flat plans to choose from' },
        { value: '1,177–2,070', label: 'square feet' },
      ],
    },
    {
      blockType: 'geTowers',
      heading: 'Four buildings,\n*four ways to live.*',
      text: 'See each one by day and at night, from the street and from the air.',
      projects: towers,
      plansHeading: 'Stand inside\n*your floor plan.*',
      plansText:
        'Choose a flat and its real plan stands up in 3D. Turn it, look into the rooms and check every size.',
      plansNote:
        'Drawn from the plans in our brochures. Sizes are approximate and can change. Flats are sold without furniture.',
      placesHeading: 'Close to school, work\n*and the doctor.*',
      placesText: 'What is around each building.',
    },
    {
      blockType: 'geLife',
      heading: 'Your whole day,\n*under one roof.*',
      text: 'Swim before work, let the children play outside, and meet the neighbours on the roof in the evening.',
      items: [
        {
          title: 'Rooftop pool',
          place: 'In all four buildings',
          text: 'On the roof, with the city around you.',
          image: pic['city-green-pool'],
        },
        {
          title: 'Reception and lounge',
          place: 'In all four buildings',
          text: 'A high, bright hall for you and your guests.',
          image: pic['city-green-lounge'],
        },
        {
          title: 'Gym',
          place: 'Eskaton, Pushpo City, Dubai Garden City',
          text: 'Machines and weights behind large windows.',
          image: pic['pushpo-city-gym'],
        },
        {
          title: 'Roof garden',
          place: 'City Green Palace, Pushpo City, Dubai Garden City',
          text: 'Green seats high above the street.',
          image: pic['city-green-roof-garden'],
        },
        {
          title: 'Play zone',
          place: 'Pushpo City, Dubai Garden City',
          text: 'Room to run, away from the cars.',
          image: pic['pushpo-city-play-zone'],
        },
        {
          title: 'Prayer room',
          place: 'Eskaton, Pushpo City, Dubai Garden City',
          text: 'A quiet, bright room for everyone.',
          image: pic['pushpo-city-prayer-room'],
        },
        {
          title: 'BBQ evenings',
          place: 'In all four buildings',
          text: 'A long table, a grill and the sunset.',
          image: pic['city-green-bbq'],
        },
      ],
      tableHeading: 'Which building has what',
    },
    {
      blockType: 'geVideo',
      image: pic['pushpo-city-lounge'],
      videoUrl: '/homes/tour.mp4',
      eyebrow: '',
      heading: 'A short walk\n*through Pushpo City.*',
    },
    {
      blockType: 'geSteps',
      style: 'journey',
      heading: 'From a drawing\n*to your keys.*',
      text: 'Dubai Garden City, step by step.',
      steps: [
        {
          title: 'Land and planning',
          text: 'We choose the place first: good roads, schools and shops close by.',
        },
        {
          title: 'Architectural design',
          text: 'Every flat is drawn for daylight, moving air and privacy.',
        },
        { title: 'Construction', text: 'The plans become foundations, columns and floors.' },
        {
          title: 'Quality inspection',
          text: 'The work is checked at every stage before it goes on.',
        },
        { title: 'Completion', text: 'Glass, tiles, lifts and gardens finish the building.' },
        { title: 'Handover', text: 'You get your keys, and the lights go on.' },
      ],
    },
    {
      blockType: 'geFeaturePanel',
      heading: 'What we promise\n*on every site.*',
      image: pic['city-green-roof-night'],
      features: [
        {
          title: 'Good materials',
          text: 'Sound materials and modern building methods, in the parts you see and the parts you don’t.',
        },
        {
          title: 'Safety first',
          text: 'On every site while we build, and in every home after that.',
        },
        {
          title: 'By the rules',
          text: 'We follow the legal and industry regulations for your assurance.',
        },
        {
          title: 'Still there after handover',
          text: 'Maintenance and support go on after you move in.',
        },
      ],
      rows: [
        {
          label: 'Quality',
          value: 'Careful workmanship in every home, from the structure to the tiles.',
        },
        { label: 'Customers', value: 'We listen first. A good home starts with how you live.' },
        { label: 'Integrity', value: 'Honest answers and open papers in every deal.' },
        {
          label: 'Community',
          value: 'Buildings where neighbours meet and children play together.',
        },
      ],
    },
    {
      blockType: 'geAccordion',
      heading: 'Questions\n*families ask us.*',
      numbered: false,
      items: [
        {
          title: 'Where can I buy a Pushpo Homes flat in Dhaka?',
          text: 'We have four buildings: The Eskaton Imperium in New Eskaton, City Green Palace on New Circular Road in Malibagh, Dubai Garden City on DIT Road in West Rampura, and Pushpo City in Bhuighar, Narayanganj, near the Dhaka–Narayanganj Link Road.',
        },
        {
          title: 'How big are the flats?',
          text: 'From 1,177 to 2,070 square feet. All 28 types have three bedrooms and three bathrooms. The smallest are the classic flats in Pushpo City, the largest is type F in The Eskaton Imperium.',
        },
        {
          title: 'Are the buildings ready?',
          text: 'All four are ongoing projects. Call us for the stage of each building and the planned handover, or visit the site and see it for yourself.',
        },
        {
          title: 'What does a flat cost?',
          text: 'The price depends on the building, the floor and the type. Send us the flat you like and we answer with the current price and the payment plan.',
        },
        {
          title: 'Does every flat get a car park?',
          text: 'There are 74 car parks for 72 flats in The Eskaton Imperium, 80 for 91 in City Green Palace, 249 for 248 in Pushpo City and 58 in Dubai Garden City. Ask us what is still free.',
        },
        {
          title: 'Can I see the papers before I book?',
          text: 'Ask for the land papers and the approved plan when you visit our office. We suggest that your own lawyer reads them before you pay.',
        },
      ],
    },
    {
      blockType: 'geVisitForm',
      form: form.id,
      anchor: 'visit',
      eyebrow: '',
      heading: 'Come and see\n*where you will live.*',
      points: [
        { title: 'Walk around the site', text: 'With someone who knows the building.' },
        { title: 'Take the plans home', text: 'The brochure with every flat type and size.' },
        { title: 'Ask about the price', text: 'And how you want to pay.' },
      ],
      phoneLabel: 'Call or WhatsApp',
      phone: '01332-842398',
      phoneNote:
        'Gemcon Business Center, Level 7 and 8, 255 New Circular Road, Malibagh Moor, Dhaka-1217',
      submitLabel: 'Book my visit',
      successTitle: 'Thank you, {name}.',
      successText: 'We will call you to fix the time.',
    },
  ] as unknown as Page['layout']

  const data = {
    title: 'Home 3',
    slug: 'home-3',
    generateSlug: false,
    hero: { type: 'none' as const },
    homeDesign: 'skyline' as const,
    layout,
    meta: {
      title: 'Flats for sale in Dhaka, three-bedroom apartments',
      description:
        'Three-bedroom apartments in Eskaton, Malibagh, Rampura and Bhuighar, 1,177 to 2,070 sft. See 28 floor plans in 3D and book a site visit with Pushpo Homes.',
      image: pic['eskaton-day'],
    },
    _status: publish ? ('published' as const) : ('draft' as const),
  }
  if (old) await payload.update({ collection: 'pages', id: old.id, context, draft: !publish, data })
  else await payload.create({ collection: 'pages', context, draft: !publish, data })
  console.log(`Home 3 is saved as a ${publish ? 'published page' : 'draft'}: /home-3`)
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
