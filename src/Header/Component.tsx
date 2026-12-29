import React from 'react'

import { picture, getBuildings, toStop } from '@/components/skyline/data'
import { SiteHeader } from '@/components/skyline/Header'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { linkHref, telHref } from '@/utilities/linkHref'

/** Pushpo: the header of the website (Admin → Header, buildings from Admin → Projects). */
export async function Header() {
  const [data, buildings] = await Promise.all([getCachedGlobal('header', 1)(), getBuildings()])
  const phone = data?.contact?.phone || ''
  return (
    <SiteHeader
      cta={{
        label: data?.cta?.label || 'Book a site visit',
        url: data?.cta?.url || '/book-a-site-visit',
      }}
      items={(data?.navItems || []).map((n) => ({
        label: n.link.label,
        url: linkHref(n.link),
        text: n.panelText || '',
        street: !!n.opensProjectsMenu,
        subs: (n.subItems || []).map((s) => ({
          label: s.label,
          url: s.url,
          text: s.text || '',
          pic: picture(s.image)?.src,
        })),
      }))}
      phone={phone}
      stops={buildings.map(toStop)}
      tel={telHref(phone)}
    />
  )
}
