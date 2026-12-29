'use client'

import React, { useState } from 'react'

import type { Building } from './types'

/** What is around each building. The map is loaded only when the visitor asks for it. */
export const Places: React.FC<{ buildings: Building[] }> = ({ buildings }) => {
  const [on, setOn] = useState(0)
  const [map, setMap] = useState(false)
  const b = buildings[on]
  const query = encodeURIComponent(`${b.name}, ${b.address}`)
  return (
    <div className="sk-places">
      <div aria-label="Choose a building" className="sk-places-l" role="group">
        {buildings.map((x, i) => (
          <button
            aria-pressed={i === on}
            key={x.code}
            onClick={() => {
              setOn(i)
              setMap(false)
            }}
            type="button"
          >
            <b>{x.area}</b>
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="sk-places-b" key={b.code}>
        <div className="sk-places-pic">
          {map ? (
            <iframe
              allowFullScreen
              loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(b.address)}&output=embed`}
              title={`Map of ${b.name}`}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- transparent cut-out
            <img alt={`${b.name} in ${b.area}`} loading="lazy" src={`/homes/${b.code}-day.webp`} />
          )}
        </div>
        <div>
          <p className="sk-places-a">{b.address}</p>
          <div className="sk-row">
            <button className="sk-btn" onClick={() => setMap(!map)} type="button">
              {map ? 'Show the building' : 'Show the map'}
            </button>
            <a
              className="sk-link"
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in Google Maps
            </a>
          </div>
          <dl>
            {b.near.map(([k, list]) => (
              <div key={k}>
                <dt>{k}</dt>
                {list.map((x) => (
                  <dd key={x}>{x}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
