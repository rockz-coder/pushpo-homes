import { PRIVACY, TERMS } from './legal'
import { PEOPLE } from './people'
import { type Files, rich } from './tools'

/*
 * Pushpo: all pages of the website. The texts follow pushpohomes.com and the brochures.
 * *word* in a heading = the second colour. Afterwards edit everything in the admin: Pages.
 */
export const PHONE = '01332-842398'
export const EMAIL = 'info@pushpohomes.com'
export const OFFICE =
  'Gemcon Business Center, Level 7 and 8\n255 New Circular Road, Malibagh Moor\nDhaka-1217'

type Kit = { pic: Files; visit: number; message: number }
type Def = {
  slug: string
  title: string
  meta: { title: string; description: string; image: string }
  layout: (k: Kit) => object[]
}

const qa = (title: string, text: string) => ({ title, text })

/* ---------------- sections that are on more than one page ---------------- */
const visit = ({ visit: form }: Kit, heading = 'Come and see\n*where you will live.*') => ({
  blockType: 'geVisitForm',
  form,
  anchor: 'visit',
  eyebrow: '',
  heading,
  points: [
    { title: 'Walk around the site', text: 'With someone who knows the building.' },
    { title: 'Take the plans home', text: 'The brochure with every flat type and size.' },
    { title: 'Ask about the price', text: 'And how you want to pay.' },
  ],
  phoneLabel: 'Call or WhatsApp',
  phone: PHONE,
  phoneNote: OFFICE,
  submitLabel: 'Book my visit',
  successTitle: 'Thank you, {name}.',
  successText: 'We will call you to fix the time.',
})
const plans = (heading: string, list = false) => ({
  blockType: 'gePlans',
  heading,
  text: 'Choose a flat and its real plan stands up in 3D. Turn it, look into the rooms and check every size.',
  note: 'Drawn from the plans in our brochures. Sizes are approximate and can change. Flats are sold without furniture.',
  list,
})
const end = (heading: string, text: string, links: [string, string][], image?: number) => ({
  blockType: 'geCtaBand',
  style: image ? 'banner' : 'plain',
  eyebrow: '',
  image,
  heading,
  text,
  links: links.map(([label, url], i) => ({ label, url, style: i ? 'outline' : 'solid' })),
})

const WHERE = qa(
  'Where can I buy a Pushpo Homes flat in Dhaka?',
  'We have four projects: The Eskaton Imperium in New Eskaton, City Green Palace on New Circular Road in Malibagh, Dubai Garden City on DIT Road in West Rampura, and Pushpo City in Bhuighar, Narayanganj, near the Dhaka–Narayanganj Link Road.',
)
const SIZE = qa(
  'How big are the flats?',
  'From 1,177 to 2,070 square feet. All 28 types have three bedrooms and three bathrooms. The smallest are the classic flats in Pushpo City, the largest is type F in The Eskaton Imperium.',
)
const READY = qa(
  'Are the buildings ready?',
  'All four are ongoing projects. Call us for the stage of each building and the planned handover, or visit the site and see it for yourself.',
)
const PRICE = qa(
  'What does a flat cost?',
  'The price depends on the building, the floor and the type. Send us the flat you like and we answer with the current price and the payment plan.',
)
const CARS = qa(
  'Does every flat get a car park?',
  'There are 74 car parks for 72 flats in The Eskaton Imperium, 80 for 91 in City Green Palace, 249 for 248 in Pushpo City and 58 in Dubai Garden City. Ask us what is still free.',
)
const PAPERS = qa(
  'Can I see the papers before I book?',
  'Ask for the land papers and the approved plan when you visit our office. We suggest that your own lawyer reads them before you pay.',
)

export const PAGES: Def[] = [
  {
    slug: 'home',
    title: 'Home',
    meta: {
      title: 'Flats for sale in Dhaka, three-bedroom apartments',
      description:
        'Three-bedroom apartments in Eskaton, Malibagh, Rampura and Bhuighar, 1,177 to 2,070 sft. See 28 floor plans in 3D and book a site visit with Pushpo Homes.',
      image: 'eskaton-day',
    },
    layout: (k) => [
      {
        blockType: 'geHomeHero',
        image: k.pic['eskaton-day'],
        heading: 'Building dreams,\n*creating legacies.*',
        text: 'Three-bedroom flats in Eskaton, Malibagh, Rampura and Bhuighar, from 1,177 to 2,070 sft. Four projects are going up now.',
        buttons: [
          { label: 'Find your flat', url: '#plans', style: 'solid' },
          { label: 'Book a site visit', url: '#visit', style: 'outline' },
        ],
      },
      {
        blockType: 'geImageText',
        image: k.pic['pushpo-city-courtyard'],
        heading: 'A home should give you\n*more than space.*',
        text: 'Pushpo Homes Ltd. is a real estate developer in Dhaka. We plan apartment buildings for families: sound construction, sensible layouts, daylight and air in every room, and clear information before you decide.\n\nWe believe buying a home is a long-term decision. That is why we work to make each step clearer, from the first visit to the day you get your keys.',
        link: { label: 'About the company', url: '/company-profile' },
        stats: [
          { value: '4', label: 'projects going up' },
          { value: '456', label: 'flats in all' },
          { value: '28', label: 'flat plans to choose from' },
          { value: '1,177–2,070', label: 'square feet' },
        ],
      },
      {
        blockType: 'geTowers',
        heading: 'Four projects,\n*four ways to live.*',
        text: 'See each one by day and at night, from the street and from the air.',
      },
      plans('Stand inside\n*your floor plan.*'),
      {
        blockType: 'geLife',
        heading: 'Your whole day,\n*under one roof.*',
        text: 'Swim before work, let the children play outside, and meet the neighbours on the roof in the evening.',
        items: [
          [
            'Rooftop pool',
            'In all four projects',
            'On the roof, with the city around you.',
            'city-green-pool',
          ],
          [
            'Reception and lounge',
            'In all four projects',
            'A high, bright hall for you and your guests.',
            'city-green-lounge',
          ],
          [
            'Gym',
            'Eskaton, Pushpo City, Dubai Garden City',
            'Machines and weights behind large windows.',
            'pushpo-city-gym',
          ],
          [
            'Roof garden',
            'City Green Palace, Pushpo City, Dubai Garden City',
            'Green seats high above the street.',
            'city-green-roof-garden',
          ],
          [
            'Play zone',
            'Pushpo City, Dubai Garden City',
            'Room to run, away from the cars.',
            'pushpo-city-play-zone',
          ],
          [
            'Prayer room',
            'Eskaton, Pushpo City, Dubai Garden City',
            'A quiet, bright room for everyone.',
            'pushpo-city-prayer-room',
          ],
          [
            'BBQ evenings',
            'In all four projects',
            'A long table, a grill and the sunset.',
            'city-green-bbq',
          ],
        ].map(([title, place, text, image]) => ({ title, place, text, image: k.pic[image] })),
        tableHeading: 'Which building has what',
      },
      {
        blockType: 'geVideo',
        image: k.pic['pushpo-city-lounge'],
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
          qa(
            'Land and planning',
            'We choose the place first: good roads, schools and shops close by.',
          ),
          qa('Architectural design', 'Every flat is drawn for daylight, moving air and privacy.'),
          qa('Construction', 'The plans become foundations, columns and floors.'),
          qa('Quality inspection', 'The work is checked at every stage before it goes on.'),
          qa('Completion', 'Glass, tiles, lifts and gardens finish the building.'),
          qa('Handover', 'You get your keys, and the lights go on.'),
        ],
      },
      {
        blockType: 'geFeaturePanel',
        heading: 'What we promise\n*on every site.*',
        eyebrow: '',
        image: k.pic['city-green-roof-night'],
        features: [
          qa(
            'Good materials',
            'Sound materials and modern building methods, in the parts you see and the parts you don’t.',
          ),
          qa('Safety first', 'On every site while we build, and in every home after that.'),
          qa('By the rules', 'We follow the legal and industry regulations for your assurance.'),
          qa('Still there after handover', 'Maintenance and support go on after you move in.'),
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
        blockType: 'gePlaces',
        heading: 'Close to school, work\n*and the doctor.*',
        text: 'What is around each building.',
      },
      {
        blockType: 'geNews',
        heading: 'Before you\n*choose a home.*',
        count: 3,
        link: { label: 'All articles', url: '/media' },
      },
      {
        blockType: 'geAccordion',
        heading: 'Questions\n*families ask us.*',
        numbered: false,
        items: [WHERE, SIZE, READY, PRICE, CARS, PAPERS],
      },
      visit(k),
    ],
  },
  {
    slug: 'projects',
    title: 'Projects',
    meta: {
      title: 'Ongoing apartment projects in Dhaka and Narayanganj',
      description:
        'Compare the four projects of Pushpo Homes side by side: The Eskaton Imperium, City Green Palace, Pushpo City and Dubai Garden City. Flats, sizes, floors, parking.',
      image: 'city-green-day',
    },
    layout: () => [
      {
        blockType: 'geLineup',
        heading: 'Four projects,\n*side by side.*',
        text: 'Choose what matters to you, and the buildings line up in that order.',
        tableHeading: 'All facts next to each other',
      },
      {
        blockType: 'geTowers',
        heading: 'A closer\n*look.*',
        text: 'All four are ongoing. When a new project starts or one is handed over, you find it here.',
      },
      end(
        'Not sure *which one?*',
        'Tell us how many you are, where you work and where the children go to school. We help you compare.',
        [
          ['Talk to us', '/contact'],
          ['Compare the floor plans', '/floor-plans'],
        ],
      ),
    ],
  },
  {
    slug: 'floor-plans',
    title: 'Floor plans',
    meta: {
      title: 'Floor plans of 28 flat types in 3D, 1,177 to 2,070 sft',
      description:
        'Every flat type of Pushpo Homes with its room sizes. Turn the 3D floor plans, look into the rooms and compare three-bedroom apartments in Dhaka.',
      image: 'eskaton-living-room',
    },
    layout: () => [
      plans('28 floor plans.\n*Which one is yours?*', true),
      end(
        'Seen one *you like?*',
        'Ask for its price and the floors that are still free, or stand in the building yourself.',
        [
          ['Book a site visit', '/book-a-site-visit'],
          ['Ask about a flat', '/contact'],
        ],
      ),
    ],
  },
  {
    slug: 'company-profile',
    title: 'Company profile',
    meta: {
      title: 'About Pushpo Homes Ltd., real estate developer in Dhaka',
      description:
        'Pushpo Homes Ltd. plans and builds apartments and mixed-use buildings in Dhaka and Narayanganj. How we work, what we build and who leads the company.',
      image: 'pushpo-city-courtyard',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'Building spaces for today,\n*creating value for tomorrow.*',
        text: 'Pushpo Homes Ltd. is a real estate development company in Bangladesh. We plan homes, communities and mixed-use buildings for modern families.',
        sky: 'morning',
        street: 'all',
      },
      {
        blockType: 'geImageText',
        image: k.pic['pushpo-city-from-above'],
        heading: 'It begins with\n*a simple idea.*',
        text: 'A property should offer more than space. It should provide security, comfort, practical design and lasting value.\n\nSo we put quality construction, functional planning, useful amenities and transparent processes first. From a condominium for hundreds of families to a tower with shops below and homes above, a building has to answer to the way people live and work today.\n\nBuying a home is a long-term decision. We work to make each step clearer, more dependable and more rewarding.',
      },
      {
        blockType: 'geFeaturePanel',
        heading: 'What we build\n*and how.*',
        eyebrow: '',
        image: k.pic['dubai-garden-day'],
        imagePosition: 'left',
        features: [
          qa(
            'Condominiums',
            'Homes with shared courtyards, pools and halls, like Pushpo City with its six buildings.',
          ),
          qa(
            'Mixed-use buildings',
            'Shops and a food court below, homes above, like Dubai Garden City.',
          ),
          qa(
            'Layouts for daylight',
            'Rooms get light and moving air from more than one side wherever the plot allows it.',
          ),
          qa(
            'Structure by the code',
            'Designed to the Bangladesh National Building Code, after a soil test on the site.',
          ),
        ],
        rows: [
          { label: 'Eskaton', value: '72 flats in the middle of Dhaka, 1,960 to 2,070 sft.' },
          { label: 'Malibagh', value: '91 flats with green balconies, 1,620 to 1,883 sft.' },
          { label: 'Bhuighar', value: '248 flats in six buildings, 1,177 to 1,889 sft.' },
          { label: 'West Rampura', value: '45 flats above a shopping centre, 1,181 to 1,966 sft.' },
        ],
      },
      end(
        'Meet the people *behind the buildings.*',
        'Advisors, the chairman, the managing directors and the directors of Pushpo Homes.',
        [
          ['Our leadership', '/our-leadership'],
          ['Mission and vision', '/mission-vision'],
        ],
        k.pic['eskaton-night'],
      ),
    ],
  },
  {
    slug: 'mission-vision',
    title: 'Mission and vision',
    meta: {
      title: 'Mission, vision and values of Pushpo Homes Ltd.',
      description:
        'Quality residential developments through thoughtful planning, responsible building and transparent relationships: the mission, vision and core values of Pushpo Homes.',
      image: 'city-green-day',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'A better tomorrow,\n*one community at a time.*',
        text: 'Why we build, where we want to go, and what we do not give up on the way.',
        sky: 'sunset',
        street: 'cgp',
      },
      {
        blockType: 'geCards',
        cards: [
          {
            label: 'Our mission',
            style: 'white',
            text: 'Deliver quality residential developments through thoughtful planning, responsible development practices, customer-focused service, and transparent business relationships.',
          },
          {
            label: 'Our vision',
            style: 'navy',
            text: 'To become a trusted and respected real estate development company in Bangladesh, recognized for quality, innovation, customer satisfaction and sustainable development.',
          },
        ],
      },
      {
        blockType: 'geWords',
        heading: 'Our core\n*values.*',
        dark: false,
        items: [
          qa(
            'Integrity and trust',
            'Honesty, accountability and transparent relationships in every agreement and handshake.',
          ),
          qa(
            'Quality',
            'Good materials, precise engineering and careful finishing in every development.',
          ),
          qa(
            'Customer first',
            'We listen to what you need, from the first question to the handover and after it.',
          ),
          qa(
            'Innovation',
            'Modern ideas and thoughtful architecture, without losing the comfort of a well-planned room.',
          ),
          qa(
            'Sustainability',
            'Responsible building, green roofs and solar panels where the project allows them.',
          ),
          qa(
            'Partnership',
            'Lasting relationships with landowners, homeowners and architects. Success is shared.',
          ),
        ],
      },
      {
        blockType: 'geImageText',
        image: k.pic['city-green-roof-garden'],
        heading: 'What it means\n*in a building.*',
        text: 'Daylight and moving air in the rooms. Balconies you can really use. A roof that belongs to everyone.\n\nCity Green Palace shows it best: plants on the balconies, a garden on the roof and solar panels above it.',
        link: { label: 'See City Green Palace', url: '/projects/city-green-palace-malibagh' },
      },
      end(
        'See it *for yourself.*',
        'Walk around a site with us and ask everything you want to know.',
        [
          ['Book a site visit', '/book-a-site-visit'],
          ['Why Pushpo Homes', '/why-us'],
        ],
      ),
    ],
  },
  {
    slug: 'why-us',
    title: 'Why us',
    meta: {
      title: 'Why buy a flat from Pushpo Homes',
      description:
        'Homes in established parts of Dhaka, plans drawn for daylight and privacy, named materials in writing and support after handover. Six reasons to look closer.',
      image: 'eskaton-lobby',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'Good reasons\n*to look closer.*',
        text: 'A home is more than concrete and glass. Here is what you get from us, and how you can check it.',
        sky: 'day',
        street: 'esk',
      },
      {
        blockType: 'geWords',
        heading: 'Six reasons\n*to build your life here.*',
        dark: true,
        items: [
          qa(
            'Location',
            'New Eskaton, Malibagh, West Rampura and Bhuighar. Each has schools, hospitals and markets in the neighbourhood.',
          ),
          qa(
            'Construction',
            'Structures designed to the national building code, first-class bricks and named brands or their equals, all in the brochure.',
          ),
          qa(
            'Clear steps',
            'You see the plans, the sizes and the materials before you decide. Ask for the papers and take your time.',
          ),
          qa(
            'Leadership',
            'A team of advisors and directors stands behind the company, with names and faces.',
          ),
          qa(
            'Care for you',
            'We listen first, show you the site, and go on helping after the handover.',
          ),
          qa(
            'Green ideas',
            'Roof gardens, solar panels and balconies for plants, where people can enjoy them.',
          ),
        ],
      },
      {
        blockType: 'geFeaturePanel',
        heading: 'Check us\n*before you trust us.*',
        eyebrow: '',
        image: k.pic['eskaton-lobby'],
        features: [
          qa(
            'Ask for the land papers',
            'And for the approved plan of the building. Let your own lawyer read both.',
          ),
          qa(
            'Measure the plan',
            'All room sizes are on this website and in the brochure. Compare them with your furniture.',
          ),
          qa(
            'Stand on the site',
            'Look at the road, the neighbours and the daylight, and come back at another hour.',
          ),
          qa(
            'Get it in writing',
            'Price, payment plan, handover and materials belong in the agreement.',
          ),
        ],
        rows: [],
      },
      {
        blockType: 'geImageText',
        image: k.pic['pushpo-city-lounge'],
        heading: 'After\n*the handover.*',
        text: 'The keys are not the end. The buildings are planned with guards, cameras and an intercom at the entrance, with generators for the lifts and the water, and with rooms where neighbours meet.\n\nWhen something needs repair after you have moved in, you know whom to call.',
        checklist: [
          { text: 'Guards and cameras, day and night' },
          { text: 'Generator for lifts, water pump and essential lights' },
          { text: 'Maintenance and support after you move in' },
        ],
      },
      end(
        'Ask us *anything.*',
        'By phone, in our office or on the site.',
        [
          ['Contact us', '/contact'],
          ['Questions and answers', '/faq'],
        ],
        k.pic['pushpo-city-night'],
      ),
    ],
  },
  {
    slug: 'our-leadership',
    title: 'Our leadership',
    meta: {
      title: 'Leadership of Pushpo Homes Ltd., advisors and directors',
      description:
        'The people behind Pushpo Homes: the chief advisor and advisors, the chairman, the managing director and the directors of the company.',
      image: 'eskaton-lobby',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'The people behind\n*Pushpo Homes.*',
        text: 'Advisors, chairman, managing directors and directors.',
        sky: 'morning',
        street: 'psc',
      },
      {
        blockType: 'geTeam',
        eyebrow: '',
        leader: { signature: false },
        members: PEOPLE.map(([name, role, bio, photo]) => ({
          name,
          role,
          bio,
          photo: photo ? k.pic[`up_${photo}`] : undefined,
        })),
      },
      end('Come and *meet us.*', 'Our office is at Malibagh Moor, close to City Green Palace.', [
        ['Contact us', '/contact'],
        ['Company profile', '/company-profile'],
      ]),
    ],
  },
  {
    slug: 'media',
    title: 'Media',
    meta: {
      title: 'Articles for home buyers in Dhaka',
      description:
        'Practical articles from Pushpo Homes: how to choose an apartment, what to check before you buy a home, how to compare listings and read a floor plan.',
      image: 'eskaton-living-room',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'Read first,\n*choose later.*',
        text: 'Short articles that help you compare flats, read a plan and ask the right questions.',
        sky: 'day',
        street: 'dgc',
      },
      { blockType: 'geNews', heading: '', count: 60 },
      {
        blockType: 'geVideo',
        image: k.pic['pushpo-city-lounge'],
        videoUrl: '/homes/tour.mp4',
        eyebrow: '',
        heading: 'The film\n*of Pushpo City.*',
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact',
    meta: {
      title: 'Contact Pushpo Homes, office at Malibagh Moor, Dhaka',
      description:
        'Call or WhatsApp 01332-842398, write to info@pushpohomes.com or send a message. Office: Gemcon Business Center, 255 New Circular Road, Malibagh Moor, Dhaka-1217.',
      image: 'city-green-night',
    },
    layout: (k) => [
      {
        blockType: 'geHero',
        heading: 'Talk to\n*a person.*',
        text: `Call or WhatsApp ${PHONE}, or write to us below. We would love to hear from you.`,
        sky: 'sunset',
        street: 'all',
      },
      {
        blockType: 'geContactForm',
        form: k.message,
        heading: 'Send us a message',
        submitLabel: 'Send message',
        note: 'We use your number only to answer you.',
        successTitle: 'Thank you, {name}.',
        successText: 'We will call you back soon.',
        offices: [
          { tab: 'Office', name: 'Our office', address: OFFICE, phone: PHONE },
          { tab: 'Eskaton', name: 'The Eskaton Imperium', phone: '01332-842344' },
          { tab: 'City Green', name: 'City Green Palace', phone: '01332-842372' },
        ],
      },
      {
        blockType: 'gePlaces',
        heading: 'Or meet us\n*on a site.*',
        text: 'The addresses of the four projects.',
      },
      end('Book a *site visit.*', 'Choose a building and a day. We call you to fix the time.', [
        ['Choose a day', '/book-a-site-visit'],
      ]),
    ],
  },
  {
    slug: 'book-a-site-visit',
    title: 'Book a site visit',
    meta: {
      title: 'Book a site visit to an apartment project in Dhaka',
      description:
        'See The Eskaton Imperium, City Green Palace, Pushpo City or Dubai Garden City with someone who knows the building. Choose a day, we call you to fix the time.',
      image: 'pushpo-city-day',
    },
    layout: (k) => [
      visit(k),
      {
        blockType: 'geAccordion',
        heading: 'Before\n*you come.*',
        numbered: false,
        items: [
          qa(
            'What happens on a site visit?',
            'Someone from our team meets you at the building, walks around it with you, explains the plans and answers your questions. You can take the brochure home.',
          ),
          qa(
            'What should I look at?',
            'The width of the road, the distance to the next building, where the sun comes from, and the way to work and school. Bring your questions about papers and payment too.',
          ),
          qa(
            'Can my family come along?',
            'Yes, please do. It is easier to decide when everyone has seen the place.',
          ),
          qa(
            'Do I have to decide on the same day?',
            'No. A visit is not a booking. Take the plans home and talk about it.',
          ),
        ],
      },
      {
        blockType: 'gePlaces',
        heading: 'Where\n*to find us.*',
        text: 'Choose a building to see its address and the map.',
      },
    ],
  },
  {
    slug: 'faq',
    title: 'Questions and answers',
    meta: {
      title: 'Buying a flat from Pushpo Homes, questions and answers',
      description:
        'Prices, sizes, car parks, papers, handover and materials: answers to the questions families ask before they buy a flat from Pushpo Homes in Dhaka.',
      image: 'city-green-day',
    },
    layout: () => [
      {
        blockType: 'geHero',
        heading: 'You ask,\n*we answer.*',
        text: 'About the projects, the flats, the money and the papers.',
        sky: 'day',
        street: 'none',
      },
      {
        blockType: 'geAccordion',
        heading: 'The projects\n*and the flats*',
        numbered: false,
        items: [
          WHERE,
          SIZE,
          READY,
          CARS,
          qa(
            'What is included in a flat?',
            'Tiled floors, a solid teak main door, sliding windows with grilles, a kitchen with a gas point and sink, bathrooms with fittings, concealed wiring and provision for air conditioners. The full list is on each project page. Furniture is not included.',
          ),
          qa(
            'Which project has a gym, a pool or a playground?',
            'All four have a pool on the roof. The gym is in The Eskaton Imperium, Pushpo City and Dubai Garden City, and the playground is in Pushpo City. The table on the projects page shows everything.',
          ),
          qa(
            'Can the plans change?',
            'Yes, small changes are possible while a building goes up. Sizes are approximate and pictures show the idea. What counts is the signed agreement and its drawings.',
          ),
        ],
      },
      {
        blockType: 'geAccordion',
        heading: 'Money, papers\n*and handover*',
        numbered: false,
        items: [
          PRICE,
          qa(
            'Can I pay in instalments?',
            'Ask us for the payment plan of the building you like. The plan is part of the written agreement.',
          ),
          PAPERS,
          qa(
            'When do I get the keys?',
            'Each building has its own planned handover. We tell you the current date for the flat you choose, and it belongs in your agreement.',
          ),
          qa(
            'I live abroad. How can I look at a flat?',
            'Look at the 3D floor plans here, then call or WhatsApp us. Somebody you trust can visit the site for you.',
          ),
          qa(
            'Is a message on this website a booking?',
            'No. A message or a visit binds nobody. A booking is made only with a written agreement.',
          ),
        ],
      },
      end('Your question *is not here?*', `Call or WhatsApp ${PHONE}.`, [
        ['Send a message', '/contact'],
      ]),
    ],
  },
  {
    slug: 'privacy-and-policy',
    title: 'Privacy policy',
    meta: {
      title: 'Privacy policy',
      description:
        'How Pushpo Homes Ltd. collects, uses and protects the information you share on this website.',
      image: 'city-green-day',
    },
    layout: () => [
      {
        blockType: 'geHero',
        heading: 'Privacy *policy*',
        text: 'How we collect, use and protect the information you share with us.',
        sky: 'day',
        street: 'none',
      },
      { blockType: 'geText', note: 'Last updated: 26 December 2026', content: rich(PRIVACY) },
    ],
  },
  {
    slug: 'terms-conditions',
    title: 'Terms and conditions',
    meta: {
      title: 'Terms and conditions',
      description:
        'The terms for using the website of Pushpo Homes Ltd.: project information, inquiries, bookings and copyright.',
      image: 'city-green-day',
    },
    layout: () => [
      {
        blockType: 'geHero',
        heading: 'Terms *and conditions*',
        text: 'Please read these terms before you use the website.',
        sky: 'day',
        street: 'none',
      },
      { blockType: 'geText', note: 'Last updated: 30 December 2026', content: rich(TERMS) },
    ],
  },
]

/* ---------------- header and footer ---------------- */
const link = (label: string, url: string) => ({ link: { type: 'custom', url, label } })
export const header = (pic: Files) => ({
  topBar: { enabled: false },
  contact: { phone: PHONE, email: EMAIL, whatsapp: '8801332842398' },
  navItems: [
    {
      ...link('Projects', '/projects'),
      opensProjectsMenu: true,
      panelText: 'Four projects in Dhaka and Narayanganj. Choose one and its lights go on.',
      subItems: [
        { label: 'All projects', url: '/projects' },
        { label: 'Compare them', url: '/projects#compare' },
        { label: 'Floor plans in 3D', url: '/floor-plans' },
      ],
    },
    link('Floor plans', '/floor-plans'),
    {
      ...link('Company', '/company-profile'),
      panelText: 'Building spaces for today, creating value for tomorrow.',
      subItems: [
        {
          label: 'Company profile',
          url: '/company-profile',
          text: 'Who we are and what we build',
          image: pic['pushpo-city-from-above'],
        },
        {
          label: 'Mission and vision',
          url: '/mission-vision',
          text: 'And our six values',
          image: pic['city-green-roof-garden'],
        },
        {
          label: 'Why us',
          url: '/why-us',
          text: 'Six reasons, and how to check them',
          image: pic['dubai-garden-day'],
        },
        {
          label: 'Our leadership',
          url: '/our-leadership',
          text: 'Advisors and directors',
          image: pic['eskaton-lobby'],
        },
      ],
    },
    link('Media', '/media'),
    link('Contact', '/contact'),
  ],
  cta: { label: 'Book a site visit', url: '/book-a-site-visit' },
})
export const footer = {
  newsletter: { enabled: false },
  about: 'Building dreams, creating legacies. Three-bedroom flats in Dhaka and Narayanganj.',
  social: [
    { platform: 'facebook', url: 'https://www.facebook.com/pushpohomes' },
    { platform: 'instagram', url: 'https://www.instagram.com/pushpohomeslimited' },
    { platform: 'youtube', url: 'https://www.youtube.com/@PUSHPOHOMESLTD' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/company/pushpohomes' },
  ],
  columns: [
    {
      title: 'Company',
      links: [
        link('Company profile', '/company-profile'),
        link('Mission and vision', '/mission-vision'),
        link('Why us', '/why-us'),
        link('Our leadership', '/our-leadership'),
      ],
    },
    {
      title: 'Your flat',
      links: [
        link('Compare the projects', '/projects'),
        link('Floor plans in 3D', '/floor-plans'),
        link('Book a site visit', '/book-a-site-visit'),
        link('Questions and answers', '/faq'),
        link('Articles', '/media'),
        link('Contact', '/contact'),
      ],
    },
  ],
  headOffice: { title: 'Office', address: OFFICE, phone: PHONE, email: EMAIL, hours: '' },
  copyright: '© 2026 Pushpo Homes Ltd.',
  wordmark: '',
  navItems: [
    link('Privacy policy', '/privacy-and-policy'),
    link('Terms and conditions', '/terms-conditions'),
  ],
}
export const NAV_MARK = '/floor-plans'
