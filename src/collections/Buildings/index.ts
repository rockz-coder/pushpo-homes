import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { CollectionConfig, Field, TextareaField } from 'payload'
import { slugField } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { plainText, textField } from '../../blocks/page/fields'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'

/*
 * Pushpo: Projects. One document = one building with its own page /projects/<slug>.
 * The street on the home page, the header, the 3D floor plans, the comparison and the addresses are
 * all made from these documents, so a number is changed in one place only.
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
export const CUT_OUTS = [
  { label: 'The Eskaton Imperium', value: 'esk' },
  { label: 'City Green Palace', value: 'cgp' },
  { label: 'Pushpo City', value: 'psc' },
  { label: 'Dubai Garden City', value: 'dgc' },
]

/** The projects are on almost every page (header, footer, street), so all pages are made again. */
const revalidateAll = ({ context }: { context: Record<string, unknown> }) => {
  if (context.disableRevalidate) return
  revalidatePath('/', 'layout')
  revalidateTag('pages-sitemap', 'max')
}

export const Buildings: CollectionConfig<'buildings'> = {
  slug: 'buildings',
  labels: { singular: 'Project', plural: 'Projects' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    group: 'Projects',
    useAsTitle: 'title',
    defaultColumns: ['title', 'area', 'stage', 'order', '_status', 'updatedAt'],
    description:
      'Each project has its own page on the website. The same facts are used in the header, on the home page, in the floor plans and in the comparison.',
    preview: (data, { req }) =>
      generatePreviewPath({ collection: 'buildings', slug: data?.slug as string, req }),
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({ collection: 'buildings', slug: data?.slug, req }),
    },
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Name',
      required: true,
      localized: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Facts',
          fields: [
            {
              type: 'row',
              fields: [
                plainText('area', 'Area', { width: '40%', placeholder: 'New Eskaton, Dhaka' }),
                plainText('address', 'Address', { width: '60%' }),
              ],
            },
            plainText('line', 'One line', { placeholder: 'Modern living, timeless value' }),
            textField('text', 'Short text', undefined, 3),
            textField('about', 'Longer text on the project page', undefined, 6),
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
                plainText('road', 'Front road', { width: '25%', placeholder: '20 feet' }),
                plainText('extra', 'One more fact', { width: '25%', placeholder: '150 shops' }),
              ],
            },
            linesField('amenities', 'What the building has'),
          ],
        },
        {
          label: 'Pictures',
          fields: [
            {
              name: 'pictures',
              type: 'array',
              label: 'Pictures',
              admin: {
                initCollapsed: true,
                description:
                  'The first two are the day picture and the night picture. A picture with a text is also shown large in "Life in the building".',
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
                textField('text', 'Text (optional)', undefined, 2),
              ],
            },
            {
              name: 'filmUrl',
              type: 'text',
              label: 'Film (address of an mp4 file, optional)',
            },
          ],
        },
        {
          label: 'Floor by floor',
          fields: [
            {
              name: 'storeys',
              type: 'array',
              label: 'From the roof down to the basement',
              admin: {
                initCollapsed: true,
                description:
                  'The drawing on the project page is made from this list: every row lights up its own floors.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    plainText('name', 'Name', { required: true, width: '40%' }),
                    {
                      name: 'kind',
                      type: 'select',
                      label: 'What is there',
                      required: true,
                      defaultValue: 'homes',
                      options: [
                        { label: 'Roof', value: 'roof' },
                        { label: 'Flats', value: 'homes' },
                        { label: 'Shared rooms', value: 'hall' },
                        { label: 'Shops', value: 'shops' },
                        { label: 'Food court', value: 'food' },
                        { label: 'Ground floor', value: 'ground' },
                        { label: 'Basement', value: 'parking' },
                      ],
                      admin: { width: '30%' },
                    },
                    {
                      name: 'count',
                      type: 'number',
                      label: 'How many floors',
                      required: true,
                      defaultValue: 1,
                      min: 1,
                      max: 40,
                      admin: { width: '30%' },
                    },
                  ],
                },
                textField('text', 'Text', undefined, 2),
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Picture (optional)',
                },
              ],
            },
          ],
        },
        {
          label: 'Flats',
          fields: [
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
                plainText('plan', 'Plan file', { localized: false, placeholder: 'esk-A' }),
                {
                  name: 'planImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Plan picture (for flats without a 3D plan file)',
                },
              ],
            },
          ],
        },
        {
          label: 'Neighbourhood',
          fields: [
            textField('placeText', 'About the neighbourhood', undefined, 4),
            linesField('schools', 'Schools and colleges'),
            linesField('hospitals', 'Hospitals'),
            linesField('groceries', 'Groceries'),
            linesField('shops', 'Shopping'),
          ],
        },
        {
          label: 'What is included',
          fields: [
            {
              name: 'specs',
              type: 'array',
              label: 'Materials and equipment',
              admin: { initCollapsed: true },
              fields: [plainText('title', 'Title', { required: true }), textField('text', 'Text')],
            },
            {
              name: 'questions',
              type: 'array',
              label: 'Questions about this project',
              admin: { initCollapsed: true },
              fields: [
                plainText('title', 'Question', { required: true }),
                textField('text', 'Answer'),
              ],
            },
          ],
        },
        {
          label: 'Brochure',
          fields: [
            {
              name: 'brochure',
              type: 'upload',
              relationTo: 'media',
              label: 'Brochure (PDF)',
              admin: { description: 'Visitors get it after they leave their name and number.' },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'stage',
      type: 'select',
      label: 'Stage',
      required: true,
      defaultValue: 'ongoing',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Ongoing', value: 'ongoing' },
        { label: 'Handed over', value: 'handover' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'building',
      type: 'select',
      label: 'Cut-out picture for the street',
      options: CUT_OUTS,
      admin: {
        position: 'sidebar',
        description:
          'The building without its background, by day and at night. A project without one is shown everywhere except on the street.',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Place in the list',
      defaultValue: 10,
      index: true,
      admin: { position: 'sidebar', description: 'Small numbers come first.' },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        revalidateAll(req)
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        revalidateAll(req)
        return doc
      },
    ],
  },
  versions: { drafts: true, maxPerDoc: 30 },
}
