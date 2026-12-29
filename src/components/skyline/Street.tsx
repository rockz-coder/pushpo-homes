'use client'

import Link from 'next/link'
import React, { useRef, useState } from 'react'

import { CUT, Cut, Garden } from './Cut'
import { SunArc } from './Sun'
import { type Building, sizeRange } from './types'
import { NOON, useSun } from './useSun'

/*
 * Pushpo: the real buildings on one street. The visitor moves the sun: first light, day,
 * sunset, night (the windows go on). Pictures: public/homes/<code>-day.webp and -night.webp.
 */
// x = middle on the street (of 100), h = height (of 1000)
const SPOTS: Record<string, { x: number; h: number }> = {
  psc: { x: 16.5, h: 400 },
  esk: { x: 42, h: 545 },
  cgp: { x: 65, h: 575 },
  dgc: { x: 87.5, h: 640 },
}
const ORDER = ['psc', 'esk', 'cgp', 'dgc']
const TREES: [number, number, number][] = [
  [1, 3.5, 230],
  [3, 28, 150],
  [2, 31.5, 130],
  [1, 53.5, 235],
  [2, 57, 120],
  [3, 76, 170],
  [1, 98, 215],
]

export const Street: React.FC<{ buildings: Building[]; children: React.ReactNode }> = ({
  buildings,
  children,
}) => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  // the day begins when the page opens
  const sun = useSun(root, canvas, 0, NOON, 3600)
  const [on, setOn] = useState<string | null>(null)

  const list = ORDER.map((c) => buildings.find((b) => b.code === c)).filter(Boolean) as Building[]
  return (
    <section className="sk-hero" data-night="false" ref={root}>
      <canvas aria-hidden="true" className="sk-sky" ref={canvas} />
      <div className="sk-hero-t">{children}</div>
      <SunArc sun={sun} />
      <div className="sk-street" data-on={on || undefined}>
        <div className="sk-line">
          {list.map((b, i) => {
            const s = SPOTS[b.code]
            return (
              <Link
                className={`sk-b ${on === b.code ? 'on' : ''}`}
                href={b.url}
                key={b.code}
                onBlur={() => setOn(null)}
                onFocus={() => setOn(b.code)}
                onMouseEnter={() => setOn(b.code)}
                onMouseLeave={() => setOn(null)}
                style={
                  {
                    '--x': `${s.x}%`,
                    '--h': s.h,
                    '--ar': CUT[b.code].day[0] / CUT[b.code].day[1],
                    '--i': i,
                  } as React.CSSProperties
                }
              >
                <Cut alt={`${b.name}, ${b.area}`} code={b.code} first />
                <span className="sk-b-card">
                  <b>{b.line}</b>
                  <span>
                    {b.homes} flats, {sizeRange(b)} sft
                  </span>
                </span>
                <span className="sk-b-name">
                  <b>{b.name}</b>
                  <span>{b.area}</span>
                </span>
              </Link>
            )
          })}
          <Garden trees={TREES} />
        </div>
      </div>
    </section>
  )
}
