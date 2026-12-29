import type { Block } from 'payload'

import { headingField, plainText, textField } from './fields'

/*
 * Pushpo: page sections of the design "Skyline, day and night" (src/components/skyline).
 * The facts of the buildings are not here: they come from Projects in the admin.
 */
export const GeTowersBlock: Block = {
  slug: 'geTowers',
  interfaceName: 'GeTowersBlock',
  labels: { singular: 'Projects, one by one', plural: 'Projects, one by one' },
  fields: [
    headingField('Four buildings,\n*four ways to live.*'),
    textField('text', 'Text under the heading', undefined, 2),
  ],
}

export const GeLineupBlock: Block = {
  slug: 'geLineup',
  interfaceName: 'GeLineupBlock',
  labels: { singular: 'Projects side by side (compare)', plural: 'Projects side by side' },
  fields: [
    headingField('Put them\n*side by side.*'),
    textField('text', 'Text under the heading', undefined, 2),
    plainText('tableHeading', 'Heading of the table'),
  ],
}

export const GePlansBlock: Block = {
  slug: 'gePlans',
  interfaceName: 'GePlansBlock',
  labels: { singular: 'Floor plans in 3D', plural: 'Floor plans in 3D' },
  fields: [
    headingField('Stand inside\n*your floor plan.*'),
    textField('text', 'Text under the heading', undefined, 2),
    textField('note', 'Small note', undefined, 2),
    {
      name: 'list',
      type: 'checkbox',
      label: 'Also show a table with every flat type',
      defaultValue: false,
    },
  ],
}

export const GePlacesBlock: Block = {
  slug: 'gePlaces',
  interfaceName: 'GePlacesBlock',
  labels: { singular: 'Addresses and what is close by', plural: 'Addresses' },
  fields: [
    headingField('Close to school, work\n*and the doctor.*'),
    textField('text', 'Text under the heading', undefined, 2),
  ],
}

export const GeLifeBlock: Block = {
  slug: 'geLife',
  interfaceName: 'GeLifeBlock',
  labels: { singular: 'Life in the building (pictures)', plural: 'Life in the building' },
  fields: [
    headingField('Everything your day needs,\n*without leaving home.*'),
    textField('text', 'Text under the heading', undefined, 2),
    {
      name: 'items',
      type: 'array',
      label: 'Pictures',
      minRows: 3,
      maxRows: 10,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('title', 'Name', { required: true, width: '40%' }),
            plainText('place', 'Which building', { width: '60%' }),
          ],
        },
        textField('text', 'Text', undefined, 2),
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Picture', required: true },
      ],
    },
    plainText('tableHeading', 'Heading of the table "which building has what"'),
  ],
}

export const GeWordsBlock: Block = {
  slug: 'geWords',
  interfaceName: 'GeWordsBlock',
  labels: { singular: 'Large words with a text (values)', plural: 'Large words' },
  fields: [
    headingField('What we\n*stand for.*'),
    {
      name: 'dark',
      type: 'checkbox',
      label: 'Dark background',
      defaultValue: false,
    },
    {
      name: 'items',
      type: 'array',
      label: 'Words',
      minRows: 2,
      maxRows: 10,
      admin: { initCollapsed: true },
      fields: [
        plainText('title', 'Word', { required: true, placeholder: 'Integrity' }),
        textField('text', 'Text', undefined, 2),
      ],
    },
  ],
}

export const skylineBlocks: Block[] = [
  GeTowersBlock,
  GeLineupBlock,
  GePlansBlock,
  GePlacesBlock,
  GeLifeBlock,
  GeWordsBlock,
]

/** The sections that can be added to a page: the ones of the website's design. */
export const SITE_BLOCKS = [
  'geHomeHero',
  'geHero',
  'geImageText',
  'geTowers',
  'geLineup',
  'gePlans',
  'gePlaces',
  'geLife',
  'geVideo',
  'geSteps',
  'geFeaturePanel',
  'geWords',
  'geCards',
  'geTeam',
  'geAccordion',
  'geNews',
  'geContactForm',
  'geVisitForm',
  'geCtaBand',
  'geText',
]
