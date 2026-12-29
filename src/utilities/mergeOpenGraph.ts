import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

// Goldeneye: site name, text and share image of Pushpo Homes
const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Pushpo Homes Ltd. builds flats in New Eskaton, Malibagh, West Rampura and Bhuighar. See the buildings, the floor plans in 3D and book a site visit.',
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
