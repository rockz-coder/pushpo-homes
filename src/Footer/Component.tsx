import React from 'react'

import { getBuildings, toStop } from '@/components/skyline/data'
import { SiteFooter } from '@/components/skyline/Footer'
import { getCachedGlobal } from '@/utilities/getGlobals'

/** Pushpo: the footer of the website (Admin → Footer, buildings from Admin → Projects). */
export async function Footer() {
  const [data, buildings] = await Promise.all([getCachedGlobal('footer', 1)(), getBuildings()])
  return <SiteFooter data={data} stops={buildings.map(toStop)} />
}
