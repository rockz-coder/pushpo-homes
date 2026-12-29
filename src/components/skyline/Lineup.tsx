'use client'

import Link from 'next/link'
import React, { useRef, useState } from 'react'

import { Cut, Garden } from './Cut'
import { type Building, nf } from './types'
import { HOURS, useSun } from './useSun'

/** The buildings next to each other in their true height. A click on a fact puts them in that order. */
type Fact = {
  key: string
  label: string
  of: (b: Building) => number
  say: (b: Building) => string
}
const max = (b: Building) => Math.max(...b.flats.map((f) => f.size))
const FACTS: Fact[] = [
  { key: 'levels', label: 'Height', of: (b) => b.levels, say: (b) => `${b.levels} levels` },
  { key: 'homes', label: 'Number of flats', of: (b) => b.homes, say: (b) => `${b.homes} flats` },
  { key: 'size', label: 'Largest flat', of: max, say: (b) => `${nf(max(b))} sft` },
  { key: 'land', label: 'Land', of: (b) => parseFloat(b.land) || 0, say: (b) => b.land },
  { key: 'cars', label: 'Car parks', of: (b) => b.parking, say: (b) => `${b.parking} car parks` },
]

export const Lineup: React.FC<{ buildings: Building[]; children: React.ReactNode }> = ({
  buildings,
  children,
}) => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useSun(root, canvas, 0.16, HOURS.day, 2600)
  const [on, setOn] = useState(0)
  const fact = FACTS[on]
  const row = buildings.filter((b) => b.code)
  const order = [...row].sort((a, b) => fact.of(a) - fact.of(b))
  const top = Math.max(...row.map((b) => b.levels), 1)
  return (
    <section className="sk-hero sk-in sk-lineup" data-night="false" ref={root}>
      <canvas aria-hidden="true" className="sk-sky" ref={canvas} />
      <div className="sk-wrap sk-in-t">
        {children}
        <div aria-label="Put the buildings in order by" className="sk-order" role="group">
          {FACTS.map((f, i) => (
            <button aria-pressed={i === on} key={f.key} onClick={() => setOn(i)} type="button">
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="sk-in-row">
        {row.map((b) => (
          <Link
            className="sk-in-b"
            href={b.url}
            key={b.slug}
            style={
              {
                '--t': (b.levels / top) * 100,
                '--p': `${((order.indexOf(b) + 0.5) / row.length) * 100}%`,
                '--w': `${100 / row.length}%`,
              } as React.CSSProperties
            }
          >
            <Cut alt={`${b.name}, ${b.area}`} code={b.code} first />
            <strong key={fact.key}>{fact.say(b)}</strong>
            <span className="sk-b-name">
              <b>{b.name}</b>
              <span>{b.area}</span>
            </span>
          </Link>
        ))}
        <Garden trees={[]} />
      </div>
    </section>
  )
}
