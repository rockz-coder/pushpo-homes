import Link from 'next/link'
import React from 'react'

import { type Building, nf, sizeRange, STAGE } from './types'

const Scroll: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="sk-table" data-rise>
    {children}
  </div>
)

/** Which building has what. facts = also the numbers of each building. */
export const Compare: React.FC<{
  buildings: Building[]
  heading?: string | null
  facts?: boolean
}> = ({ buildings, heading, facts }) => {
  const all = [...new Set(buildings.flatMap((b) => b.amenities))]
  // what most buildings have comes first
  const count = (a: string) => buildings.filter((b) => b.amenities.includes(a)).length
  all.sort((a, b) => count(b) - count(a))
  const rows: [string, (b: Building) => string][] = [
    ['Stage', (b) => STAGE[b.stage]],
    ['Flats', (b) => String(b.homes)],
    ['Flat sizes', (b) => `${sizeRange(b)} sft`],
    ['Floors', (b) => b.facts.find((f) => f[0] === 'Floors')?.[1] || ''],
    ['Car parks', (b) => String(b.parking)],
    ['Land', (b) => b.land],
    ['Facing', (b) => b.facts.find((f) => f[0] === 'Facing')?.[1] || ''],
    ['Address', (b) => b.address],
  ]
  return (
    <Scroll>
      <table className={facts ? 'facts' : undefined}>
        {heading && <caption>{heading}</caption>}
        <thead>
          <tr>
            <td />
            {buildings.map((b) => (
              <th key={b.slug} scope="col">
                <Link href={b.url}>{b.name}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {facts &&
            rows.map(([name, say]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {buildings.map((b) => (
                  <td key={b.slug}>{say(b) || 'Ask us'}</td>
                ))}
              </tr>
            ))}
          {all.map((a) => (
            <tr key={a}>
              <th scope="row">{a}</th>
              {buildings.map((b) => {
                const yes = b.amenities.includes(a)
                return (
                  <td className={yes ? 'yes' : ''} key={b.slug}>
                    <span className="sr-only">{yes ? 'Yes' : 'No'}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
  )
}

/** Every flat type with its main rooms. */
export const FlatList: React.FC<{ buildings: Building[] }> = ({ buildings }) => {
  const room = (rooms: [string, string][], want: RegExp) =>
    rooms.find((r) => want.test(r[0]))?.[1].replace(' x ', ' × ') || ''
  return (
    <div className="sk-wrap">
      {buildings.map((b) => (
        <Scroll key={b.slug}>
          <table className="flats">
            <caption>
              Flat sizes in <Link href={b.url}>{b.name}</Link>, {b.area}
            </caption>
            <thead>
              <tr>
                {[
                  'Type',
                  'Size',
                  'Bedrooms',
                  'Bathrooms',
                  'Verandas',
                  'Main bedroom',
                  'Kitchen',
                ].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.flats.map((f) => (
                <tr key={f.type}>
                  <th scope="row">{f.type}</th>
                  <td>{nf(f.size)} sft</td>
                  <td>{f.beds}</td>
                  <td>{f.baths}</td>
                  <td>{f.verandas}</td>
                  <td>{room(f.rooms, /main|master|^bed\w*( 1)?$/i)}</td>
                  <td>{room(f.rooms, /kitchen/i)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      ))}
    </div>
  )
}
