import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

// Goldeneye: site name, text and share image of Pushpo Homes
const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Pushpo Homes Ltd. — The Art of Living. RAJUK-approved apartments in Dhaka, ready and under construction.',
  images: [
    {
      url: `${getServerSideURL()}/pushpo-og.png`,
    },
  ],
  siteName: 'Pushpo Homes',
  title: 'Pushpo Homes',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
