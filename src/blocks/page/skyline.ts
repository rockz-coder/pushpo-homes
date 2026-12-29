import type { Block, Field, TextareaField } from 'payload'

import { headingField, plainText, textField } from './fields'

/*
 * Pushpo: blocks of the home design "Skyline, day and night" (src/components/homeSkyline).
 * "Our buildings" holds the facts of every project: the street at the top of the page, the project
 * pages on the home page, the flat plans and the addresses are all made from it.
 */

/** A list with one thing on each line: easier to fill in than an array. */
const linesField = (name: string, label: string, description?: string): TextareaField => ({
  name,
  type: 'textarea',
  label,
  localized: true,
  admin: { rows: 4, description: description || 'One on each line.' },
})

const num = (name: string, label: string, width = '25%'): Field => ({
  name,
  type: 'number',
  label,
  min: 0,
  admin: { width },
})

/** The buildings that are cut out for the street (public/homes/<code>-day.webp and -night.webp). */
export const BUILDINGS = [
  { label: 'The Eskaton Imperium', value: 'esk' },
  { label: 'City Green Palace', value: 'cgp' },
  { label: 'Pushpo City', value: 'psc' },
  { label: 'Dubai Garden City', value: 'dgc' },
]

export const GeTowersBlock: Block = {
  slug: 'geTowers',
  interfaceName: 'GeTowersBlock',
  labels: { singular: 'Our buildings (facts, flats, places)', plural: 'Our buildings' },
  fields: [
    headingField('Four buildings,\n*one standard.*'),
    textField('text', 'Text under the heading', undefined, 2),
    {
      name: 'projects',
      type: 'array',
      label: 'Buildings',
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            plainText('name', 'Name', { required: true, width: '40%' }),
            plainText('area', 'Area', { width: '30%', placeholder: 'New Eskaton, Dhaka' }),
            {
              name: 'building',
              type: 'select',
              label: 'Picture on the street',
              required: true,
              options: BUILDINGS,
              admin: { width: '30%' },
            },
          ],
        },
        plainText('address', 'Address'),
        plainText('line', 'One line', { placeholder: 'Modern living, timeless value' }),
        textField('text', 'Text', undefined, 3),
        {
          type: 'row',
          fields: [
            plainText('floors', 'Floors', { width: '25%', placeholder: 'B+G+M+12' }),
            num('levels', 'Levels in all'),
            num('homes', 'Number of flats'),
            num('parking', 'Car parks'),
          ],
        },
        {
          type: 'row',
          fields: [
            plainText('land', 'Land', { width: '25%', placeholder: '20.84 katha' }),
            plainText('facing', 'Facing', { width: '25%', placeholder: 'South-east' }),
            plainText('extra', 'One more fact', { width: '50%', placeholder: '150 shops' }),
          ],
        },
        {
          name: 'pictures',
          type: 'array',
          label: 'Pictures',
          admin: {
            initCollapsed: true,
            description: 'The first two are the day picture and the night picture.',
          },
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Picture',
              required: true,
            },
            plainText('label', 'Name', { required: true, placeholder: 'Swimming pool' }),
          ],
        },
        {
          name: 'flats',
          type: 'array',
          label: 'Flat types',
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                plainText('type', 'Type', { required: true, width: '25%', placeholder: 'A' }),
                {
                  name: 'size',
                  type: 'number',
                  label: 'Size (sft)',
                  required: true,
                  admin: { width: '25%' },
                },
                num('beds', 'Bedrooms', '16%'),
                num('baths', 'Bathrooms', '17%'),
                num('verandas', 'Verandas', '17%'),
              ],
            },
            linesField(
              'rooms',
              'Rooms',
              'One room on each line: name | size. Example: Kitchen | 8\'-9" x 11\'-6"',
            ),
            plainText('plan', 'Plan file', {
              localized: false,
              placeholder: 'esk-A',
            }),
          ],
        },
        linesField('amenities', 'What the building has'),
        {
          type: 'collapsible',
          label: 'Close by',
          admin: { initCollapsed: true },
          fields: [
            linesField('schools', 'Schools and colleges'),
            linesField('hospitals', 'Hospitals'),
            linesField('groceries', 'Groceries'),
            linesField('shops', 'Shopping'),
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Section "Flat plans"',
      admin: { initCollapsed: true },
      fields: [
        textField('plansHeading', 'Heading', undefined, 2),
        textField('plansText', 'Text', undefined, 2),
        textField('plansNote', 'Small note', undefined, 2),
      ],
    },
    {
      type: 'collapsible',
      label: 'Section "Addresses"',
      admin: { initCollapsed: true },
      fields: [
        textField('placesHeading', 'Heading', undefined, 2),
        textField('placesText', 'Text', undefined, 2),
      ],
    },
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

export const skylineBlocks: Block[] = [GeTowersBlock, GeLifeBlock]
