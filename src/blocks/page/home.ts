import type { Block } from 'payload'

import {
  buttonsField,
  eyebrowField,
  headingField,
  plainText,
  simpleLink,
  textField,
} from './fields'

/*
 * Goldeneye: page blocks from the Home design (01 · Home). Reusable on any page.
 * Blocks that show properties read them live (image, price, master plan, progress).
 */

const propertyPicker = (name: string, label: string, hasMany = false, required = false) =>
  ({
    name,
    type: 'relationship',
    relationTo: 'projects',
    hasMany,
    required,
    label,
  }) as const

/* ---------------- Home hero with search ---------------- */
export const GeHomeHeroBlock: Block = {
  slug: 'geHomeHero',
  interfaceName: 'GeHomeHeroBlock',
  labels: { singular: 'Big hero with search', plural: 'Big heroes with search' },
  fields: [
    // Pushpo: new hero design (HomeHeroNew.tsx); unticked = the classic hero
    {
      name: 'newDesign',
      type: 'checkbox',
      label: 'Use the new hero design',
      admin: {
        description:
          'Ticked = light background with two round photos. Unticked = the classic hero (large photo with the text on top).',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Photo (large round photo in the new design)',
      required: true,
    },
    {
      name: 'image2',
      type: 'upload',
      relationTo: 'media',
      label: 'Small round photo (new design only)',
    },
    eyebrowField('Since 2009 · 12 projects handed over'),
    headingField('Home, and the *art* of living in it.', true),
    textField('text', 'Text', undefined, 3),
    // Pushpo: buttons under the text (Bay Icon style hero)
    buttonsField('buttons', 'Buttons under the text'),
    {
      type: 'collapsible',
      label: 'Search bar',
      fields: [
        {
          name: 'showSearch',
          type: 'checkbox',
          label: 'Show the search bar',
          defaultValue: true,
        },
        {
          name: 'locations',
          type: 'array',
          label: 'Locations in the list',
          admin: {
            initCollapsed: true,
            description:
              'The visitor’s choice is searched in the property title, location and card label.',
          },
          fields: [plainText('label', 'Location', { required: true, placeholder: 'Purbachal' })],
        },
        {
          name: 'budgets',
          type: 'array',
          label: 'Budgets in the list',
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                plainText('label', 'Text', {
                  required: true,
                  width: '60%',
                  placeholder: 'Up to ৳1.5 Crore',
                }),
                {
                  name: 'max',
                  type: 'number',
                  label: 'Highest price (৳)',
                  required: true,
                  min: 0,
                  admin: { width: '40%', placeholder: '15000000' },
                },
              ],
            },
          ],
        },
        plainText('searchLabel', 'Search button text', { placeholder: 'Search' }),
      ],
    },
    {
      type: 'collapsible',
      label: 'Small "Now building" card (optional)',
      admin: { initCollapsed: true },
      fields: [
        propertyPicker('featured', 'Property'),
        {
          type: 'row',
          fields: [
            plainText('featuredLabel', 'Small label', {
              width: '50%',
              placeholder: 'Now building',
            }),
            plainText('featuredNote', 'Line under the name', {
              width: '50%',
              placeholder: 'Purbachal · Floor 11 of 18 cast',
            }),
          ],
        },
      ],
    },
  ],
}

/* ---------------- Properties slider ---------------- */
export const GeProjectsBlock: Block = {
  slug: 'geProjects',
  interfaceName: 'GeProjectsBlock',
  labels: { singular: 'Properties slider', plural: 'Properties sliders' },
  fields: [
    eyebrowField('Flagship projects'),
    headingField('Five addresses across Dhaka'),
    simpleLink('link', 'Link next to the heading (optional)'),
    {
      type: 'row',
      fields: [
        {
          name: 'count',
          type: 'number',
          label: 'How many',
          defaultValue: 5,
          min: 1,
          max: 12,
          admin: { width: '30%' },
        },
        {
          name: 'showTypeFilter',
          type: 'checkbox',
          label: 'Show type buttons (only when there is more than one type)',
          defaultValue: true,
          admin: { width: '70%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      ...propertyPicker('properties', 'Pick properties (optional)', true),
      admin: {
        description: 'Empty = the newest published properties. Same cards as the Properties page.',
      },
    },
  ],
}

/* ---------------- Bento tiles ---------------- */
export const BENTO_ICONS = [
  'dumbbell',
  'shield',
  'bolt',
  'car',
  'home',
  'child',
  'tree',
  'water',
  'wifi',
  'lift',
] as const

export const GeBentoBlock: Block = {
  slug: 'geBento',
  interfaceName: 'GeBentoBlock',
  labels: { singular: 'Tiles (amenities)', plural: 'Tiles (amenities)' },
  fields: [
    headingField('Everything you need, a lift ride away.'),
    textField('text', 'Text next to the heading (optional)', undefined, 2),
    {
      name: 'tiles',
      type: 'array',
      label: 'Tiles',
      minRows: 1,
      maxRows: 12,
      admin: {
        initCollapsed: true,
        description: 'A tile with an image shows the image with the text on it.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('title', 'Title', { required: true, width: '50%' }),
            {
              name: 'size',
              type: 'select',
              label: 'Size',
              defaultValue: 'normal',
              admin: { width: '25%' },
              options: [
                { label: 'Normal', value: 'normal' },
                { label: 'Wide', value: 'wide' },
                { label: 'Tall', value: 'tall' },
                { label: 'Big (wide + tall)', value: 'big' },
              ],
            },
            {
              name: 'color',
              type: 'select',
              label: 'Colour',
              defaultValue: 'white',
              admin: { width: '25%' },
              options: [
                { label: 'White', value: 'white' },
                { label: 'Sand', value: 'sand' },
                { label: 'Navy', value: 'navy' },
              ],
            },
          ],
        },
        {
          name: 'text',
          type: 'textarea',
          label: 'Text',
          localized: true,
          admin: { rows: 2 },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Image (optional)',
              admin: { width: '50%' },
            },
            {
              name: 'icon',
              type: 'select',
              label: 'Icon (tiles without image)',
              defaultValue: 'home',
              admin: { width: '50%' },
              options: BENTO_ICONS.map((v) => ({ label: v, value: v })),
            },
          ],
        },
      ],
    },
  ],
}

/* ---------------- Master plan teaser ---------------- */
export const GeMasterPlanBlock: Block = {
  slug: 'geMasterPlan',
  interfaceName: 'GeMasterPlanBlock',
  labels: { singular: 'Master plan teaser', plural: 'Master plan teasers' },
  fields: [
    {
      ...propertyPicker('property', 'Property', false, true),
      admin: {
        description:
          'Its Master plan image and hotspots, and its live flat numbers, are shown. Edit them on the property / template.',
      },
    },
    eyebrowField('Master plan · Pushpo Riviera'),
    headingField('Every flat planned around light and air.'),
    textField('text', 'Text', undefined, 3),
    {
      type: 'row',
      fields: [
        plainText('extraLabel', 'Third number: label (optional)', {
          width: '50%',
          placeholder: 'Open space',
        }),
        plainText('extraValue', 'Third number: value', {
          width: '50%',
          placeholder: '38%',
          localized: false,
        }),
      ],
    },
    buttonsField(),
  ],
}

/* ---------------- Video banner ---------------- */
export const GeVideoBlock: Block = {
  slug: 'geVideo',
  interfaceName: 'GeVideoBlock',
  labels: { singular: 'Video banner', plural: 'Video banners' },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Background image',
      required: true,
    },
    {
      name: 'videoUrl',
      type: 'text',
      label: 'Video link (YouTube or other)',
      admin: {
        description: 'YouTube links play in a pop-up; other links open in a new tab.',
      },
    },
    eyebrowField('Virtual tour · 4 min'),
    headingField('Walk through your future home before it’s built.'),
    {
      name: 'chips',
      type: 'array',
      label: 'Small labels (optional)',
      maxRows: 6,
      admin: { initCollapsed: true },
      fields: [plainText('text', 'Text', { required: true })],
    },
    simpleLink('link', 'Button (optional)'),
  ],
}

/* ---------------- Construction tracker ---------------- */
export const GeTrackerBlock: Block = {
  slug: 'geTracker',
  interfaceName: 'GeTrackerBlock',
  labels: { singular: 'Construction tracker', plural: 'Construction trackers' },
  fields: [
    eyebrowField('Live construction tracker'),
    headingField('See exactly where your home stands.'),
    {
      ...propertyPicker('properties', 'Properties', true, true),
      admin: {
        description:
          'Their "Construction progress" section is shown (percent, stages, latest photos). Properties without it are skipped.',
      },
    },
    plainText('note', 'Small note at the bottom (optional)'),
    // Pushpo: photo strip + small tracker card (home page look)
    {
      name: 'style',
      type: 'select',
      label: 'Look',
      defaultValue: 'full',
      options: [
        { label: 'Full tracker (tabs, stages, photo updates)', value: 'full' },
        { label: 'Photo strip + small tracker card', value: 'strip' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Photo strip + quote (look "Photo strip" only)',
      admin: { initCollapsed: true, condition: (_, s) => s?.style === 'strip' },
      fields: [
        textField('text', 'Text next to the heading (optional)', undefined, 2),
        {
          name: 'photos',
          type: 'array',
          label: 'Photos (4 look best)',
          maxRows: 8,
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                  admin: { width: '50%' },
                },
                plainText('caption', 'Caption (optional)', { width: '50%' }),
              ],
            },
          ],
        },
        textField('quote', 'Quote in the tracker card (optional)', undefined, 2),
        plainText('quoteBy', 'Quote by (optional)', { placeholder: 'Name · Riviera owner' }),
      ],
    },
  ],
}

/* ---------------- EMI calculator ---------------- */
export const GeEmiBlock: Block = {
  slug: 'geEmi',
  interfaceName: 'GeEmiBlock',
  labels: { singular: 'EMI calculator', plural: 'EMI calculators' },
  fields: [
    eyebrowField('EMI & payment plan'),
    headingField('Know your *monthly* number first.'),
    // Pushpo: text + tick list on the left of the calculator
    textField('text', 'Text (optional)', undefined, 3),
    {
      name: 'points',
      type: 'array',
      label: 'Tick list (optional)',
      maxRows: 6,
      admin: { initCollapsed: true },
      fields: [plainText('text', 'Text', { required: true })],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
          label: 'Start price (৳)',
          defaultValue: 12000000,
          admin: { width: '25%' },
        },
        {
          name: 'down',
          type: 'number',
          label: 'Start down payment (%)',
          defaultValue: 20,
          admin: { width: '25%' },
        },
        {
          name: 'years',
          type: 'number',
          label: 'Start years',
          defaultValue: 15,
          admin: { width: '25%' },
        },
        {
          name: 'rate',
          type: 'number',
          label: 'Start rate (%)',
          defaultValue: 10,
          admin: { width: '25%', step: 0.25 },
        },
      ],
    },
    plainText('note', 'Small note (optional)', {
      placeholder: 'Indicative only. Partner bank rates 9.0–11.5%.',
    }),
    simpleLink('link', 'Button (optional)'),
  ],
}

/* ---------------- Comparison table ---------------- */
export const GeCompareBlock: Block = {
  slug: 'geCompare',
  interfaceName: 'GeCompareBlock',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  fields: [
    eyebrowField('The Pushpo Homes promise'),
    headingField('What’s in writing, not in the brochure.'),
    textField('text', 'Text', undefined, 2),
    {
      type: 'row',
      fields: [
        plainText('colA', 'Middle column title', {
          width: '50%',
          placeholder: 'Typical market practice',
        }),
        plainText('colB', 'Highlighted column title', {
          width: '50%',
          placeholder: 'Pushpo Homes',
        }),
      ],
    },
    {
      name: 'rows',
      type: 'array',
      label: 'Rows',
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('label', 'Row title', { required: true, width: '25%' }),
            plainText('a', 'Middle column', { width: '37%' }),
            plainText('b', 'Highlighted column', { width: '38%' }),
          ],
        },
      ],
    },
  ],
}

/* ---------------- Testimonials ---------------- */
export const GeTestimonialsBlock: Block = {
  slug: 'geTestimonials',
  interfaceName: 'GeTestimonialsBlock',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  fields: [
    plainText('heading', 'Small heading', { placeholder: 'What our homeowners say' }),
    {
      name: 'items',
      type: 'array',
      label: 'Testimonials',
      minRows: 1,
      maxRows: 6,
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          label: 'Quote',
          localized: true,
          required: true,
          admin: { rows: 3 },
        },
        {
          type: 'row',
          fields: [
            plainText('name', 'Name', { required: true, width: '50%' }),
            plainText('meta', 'Home / city', {
              width: '50%',
              placeholder: 'Owner, Pushpo Heights',
            }),
          ],
        },
        { name: 'photo', type: 'upload', relationTo: 'media', label: 'Photo (optional)' },
      ],
    },
  ],
}

/* ---------------- Moving strip ---------------- */
export const GeMarqueeBlock: Block = {
  slug: 'geMarquee',
  interfaceName: 'GeMarqueeBlock',
  labels: { singular: 'Moving text strip', plural: 'Moving text strips' },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Texts',
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('text', 'Text', { required: true, width: '80%' }),
            {
              name: 'star',
              type: 'checkbox',
              label: 'Gold star',
              defaultValue: false,
              admin: { width: '20%', style: { alignSelf: 'flex-end' } },
            },
          ],
        },
      ],
    },
  ],
}

/* ---------------- Enquiry / site-visit form ---------------- */
export const GeVisitFormBlock: Block = {
  slug: 'geVisitForm',
  interfaceName: 'GeVisitFormBlock',
  labels: { singular: 'Enquiry form (site visit)', plural: 'Enquiry forms (site visit)' },
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      label: 'Form',
      required: true,
      admin: {
        description:
          'Messages arrive in Form Submissions. Special field names: "property" = list of Properties, "date" = the next days as buttons, a required checkbox = consent.',
      },
    },
    plainText('anchor', 'Link name', {
      localized: false,
      placeholder: 'visit',
    }),
    eyebrowField('Schedule a visit'),
    headingField('See it in person. We’ll pick you up.'),
    {
      name: 'points',
      type: 'array',
      label: 'Ticked points (left side)',
      maxRows: 5,
      admin: { initCollapsed: true },
      fields: [plainText('title', 'Title', { required: true }), plainText('text', 'Text')],
    },
    {
      type: 'row',
      fields: [
        plainText('phoneLabel', 'Phone box: small text', {
          width: '33%',
          placeholder: 'Rather talk now?',
        }),
        plainText('phone', 'Phone', {
          width: '33%',
          placeholder: '+880 1700-000000',
          localized: false,
        }),
        plainText('phoneNote', 'Phone box: hours', {
          width: '34%',
          placeholder: 'Sat–Thu, 10am–7pm',
        }),
      ],
    },
    plainText('submitLabel', 'Button text', { placeholder: 'Confirm my visit' }),
    {
      type: 'row',
      fields: [
        plainText('successTitle', 'After sending: title', {
          width: '40%',
          placeholder: 'Visit requested.',
        }),
        plainText('successText', 'After sending: text', {
          width: '60%',
          placeholder: 'Your relationship manager will call you within 2 hours.',
        }),
      ],
    },
  ],
}

/* ---------------- Latest news (posts) ---------------- */
export const GeNewsBlock: Block = {
  slug: 'geNews',
  interfaceName: 'GeNewsBlock',
  labels: { singular: 'Latest news', plural: 'Latest news' },
  fields: [
    headingField('Latest from Pushpo Homes'),
    simpleLink('link', 'Link next to the heading (optional)'),
    {
      name: 'count',
      type: 'number',
      label: 'How many posts',
      defaultValue: 3,
      min: 1,
      max: 60, // Pushpo: the page /media shows all of them
      admin: { description: 'The newest published Articles. Hidden when there are no posts.' },
    },
  ],
}

/* ---------------- Flat sizes (Pushpo) ---------------- */
export const GeFlatSizesBlock: Block = {
  slug: 'geFlatSizes',
  interfaceName: 'GeFlatSizesBlock',
  labels: { singular: 'Flat sizes', plural: 'Flat sizes' },
  fields: [
    eyebrowField('Flat sizes'),
    headingField('Choose the size of your *life*.'),
    textField('text', 'Text next to the heading (optional)', undefined, 2),
    {
      name: 'sizes',
      type: 'array',
      label: 'Size cards',
      minRows: 1,
      maxRows: 6,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('size', 'Size', { required: true, width: '25%', placeholder: '1,500' }),
            plainText('unit', 'Unit', { width: '15%', placeholder: 'sqft' }),
            plainText('tag', 'Short line', { width: '35%', placeholder: 'Most chosen' }),
            {
              name: 'plan',
              type: 'select',
              label: 'Floor-plan drawing',
              defaultValue: '1',
              admin: { width: '25%' },
              options: [
                { label: 'Plan 1', value: '1' },
                { label: 'Plan 2', value: '2' },
                { label: 'Plan 3', value: '3' },
                { label: 'Plan 4 (duplex)', value: '4' },
              ],
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'beds',
              type: 'number',
              label: 'Bedrooms',
              min: 0,
              admin: { width: '25%' },
            },
            {
              name: 'baths',
              type: 'number',
              label: 'Bathrooms',
              min: 0,
              admin: { width: '25%' },
            },
            plainText('price', 'Price from', { width: '25%', placeholder: '৳1.2Cr' }),
            {
              name: 'highlight',
              type: 'checkbox',
              label: 'Highlight this card',
              admin: { width: '25%', style: { alignSelf: 'flex-end' } },
            },
          ],
        },
        {
          name: 'url',
          type: 'text',
          label: 'Link (optional)',
          admin: { placeholder: '/projects?beds=3' },
        },
      ],
    },
    {
      name: 'perks',
      type: 'array',
      label: 'Small list under the cards (optional)',
      maxRows: 6,
      admin: { initCollapsed: true },
      fields: [plainText('text', 'Text', { required: true })],
    },
  ],
}

export const goldeneyeHomeBlocks: Block[] = [
  GeHomeHeroBlock,
  GeProjectsBlock,
  GeBentoBlock,
  GeMasterPlanBlock,
  GeVideoBlock,
  GeTrackerBlock,
  GeEmiBlock,
  GeFlatSizesBlock,
  GeCompareBlock,
  GeTestimonialsBlock,
  GeMarqueeBlock,
  GeVisitFormBlock,
  GeNewsBlock,
]
