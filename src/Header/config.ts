import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    // Goldeneye: the header settings are split into tabs. Unnamed tabs keep the data flat,
    // so the template's original `navItems` field keeps the same name.
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top bar',
          fields: [
            {
              name: 'topBar',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'enabled',
                  type: 'checkbox',
                  label: 'Show the dark top bar',
                  defaultValue: true,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'offerBadge',
                      type: 'text',
                      label: 'Offer badge',
                      localized: true,
                      defaultValue: 'OFFER',
                      admin: { width: '20%' },
                    },
                    {
                      name: 'offerText',
                      type: 'text',
                      label: 'Offer text',
                      localized: true,
                      defaultValue:
                        'Book a Pushpo Riviera apartment before 31 Dec and save up to 10%',
                      admin: { width: '80%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'offerLinkLabel',
                      type: 'text',
                      label: 'Offer link text',
                      localized: true,
                      defaultValue: 'See details',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'offerLinkUrl',
                      type: 'text',
                      label: 'Offer link URL',
                      admin: { width: '50%', placeholder: '/projects/pushpo-riviera' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'contact',
              type: 'group',
              label: 'Contact',
              admin: {
                description: 'Shown in the top bar and in the mobile menu.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'phone',
                      type: 'text',
                      label: 'Phone',
                      defaultValue: '+880 1700-000000',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'email',
                      type: 'email',
                      label: 'Email',
                      defaultValue: 'info@pushpohomes.com',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'whatsapp',
                      type: 'text',
                      label: 'WhatsApp number',
                      defaultValue: '8801700000000',
                      admin: {
                        width: '33%',
                        description: 'Digits only, with country code (used for wa.me link).',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navItems',
              type: 'array',
              fields: [
                link({
                  appearances: false,
                }),
                // Goldeneye: an item can open the Projects dropdown instead of being a plain link.
                {
                  name: 'opensProjectsMenu',
                  type: 'checkbox',
                  label: 'Open the Projects dropdown (instead of going to the link)',
                  defaultValue: false,
                },
              ],
              maxRows: 8,
              // Goldeneye: starting menu from the design (edit freely in the admin).
              defaultValue: [
                { link: { type: 'custom', url: '/', label: 'Home' } },
                {
                  link: { type: 'custom', url: '/projects', label: 'Projects' },
                  opensProjectsMenu: true,
                },
                { link: { type: 'custom', url: '/about', label: 'About' } },
                { link: { type: 'custom', url: '/services', label: 'Services' } },
                { link: { type: 'custom', url: '/posts', label: 'News' } },
                { link: { type: 'custom', url: '/careers', label: 'Careers' } },
                { link: { type: 'custom', url: '/contact', label: 'Contact' } },
              ],
              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: '@/Header/RowLabel#RowLabel',
                },
              },
            },
          ],
        },
        {
          label: 'Projects dropdown',
          fields: [
            {
              name: 'projectsMenu',
              type: 'group',
              label: false,
              admin: {
                description:
                  'The panel that opens from the "Projects" menu item. It lists your published projects automatically.',
              },
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Small label',
                  localized: true,
                  defaultValue: 'Our projects',
                },
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Heading',
                  localized: true,
                  defaultValue: 'Five addresses. One standard of care.',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'linkLabel',
                      type: 'text',
                      label: 'Link text',
                      localized: true,
                      defaultValue: 'Browse all properties',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'linkUrl',
                      type: 'text',
                      label: 'Link URL',
                      defaultValue: '/projects',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  name: 'items',
                  type: 'array',
                  label: 'Project cards',
                  maxRows: 6,
                  admin: {
                    initCollapsed: true,
                    description:
                      'Leave empty = your published projects are listed automatically. Add cards only to show your own list instead.',
                  },
                  fields: [
                    {
                      name: 'image',
                      type: 'upload',
                      relationTo: 'media',
                    },
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'name',
                          type: 'text',
                          label: 'Name',
                          localized: true,
                          required: true,
                          admin: { width: '34%' },
                        },
                        {
                          name: 'area',
                          type: 'text',
                          label: 'Area',
                          localized: true,
                          admin: { width: '33%', placeholder: 'Purbachal' },
                        },
                        {
                          name: 'status',
                          type: 'text',
                          label: 'Status text',
                          localized: true,
                          admin: { width: '33%', placeholder: 'Flats selling' },
                        },
                      ],
                    },
                    {
                      name: 'url',
                      type: 'text',
                      label: 'Link URL',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Button',
          fields: [
            {
              name: 'cta',
              type: 'group',
              label: 'Main button (right side)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      type: 'text',
                      label: 'Button text',
                      localized: true,
                      defaultValue: 'Book a Site Visit',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'url',
                      type: 'text',
                      label: 'Button URL',
                      defaultValue: '/book-a-visit',
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
