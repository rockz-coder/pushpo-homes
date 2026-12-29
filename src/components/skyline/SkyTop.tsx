'use client'

import React, { useRef } from 'react'

import { Cut, Garden } from './Cut'
import { HOURS, useSun } from './useSun'

const ROW = ['psc', 'esk', 'cgp', 'dgc']
const H: Record<string, number> = { psc: 62, esk: 83, cgp: 88, dgc: 100 }

/** The first screen of the inner pages: the same sky at another hour, with a building under it. */
export const SkyTop: React.FC<{
  sky: keyof typeof HOURS
  street: string
  children: React.ReactNode
}> = ({ sky, street, children }) => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const to = HOURS[sky]
  useSun(root, canvas, Math.max(0, to - 0.16), to, 2600)
  const row = street === 'all' ? ROW : street === 'none' ? [] : [street]
  return (
    <section
      className={`sk-hero sk-in ${row.length ? '' : 'plain'} ${row.length === 1 ? 'one' : ''}`}
      data-night={sky === 'sunset' || sky === 'night'}
      ref={root}
    >
      <canvas aria-hidden="true" className="sk-sky" ref={canvas} />
      <div aria-hidden="true" className="sk-in-row">
        {row.map((c, i) => (
          <span
            className="sk-in-b"
            key={c}
            style={{ '--t': H[c], '--i': i } as React.CSSProperties}
          >
            <Cut alt="" code={c} first />
          </span>
        ))}
        <Garden
          trees={
            row.length === 1
              ? [
                  [1, 56, 190],
                  [3, 95, 150],
                ]
              : [
                  [2, 48, 110],
                  [1, 99, 170],
                ]
          }
        />
      </div>
      <div className="sk-wrap sk-in-t">{children}</div>
    </section>
  )
}
