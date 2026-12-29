'use client'

import React, { useRef } from 'react'

import { CUT, Cut, Garden } from './Cut'
import { SunArc } from './Sun'
import { NOON, useSun } from './useSun'

/** First screen of a project page: this one building under the sky, from first light to night. */
export const Solo: React.FC<{ code: string; name: string; children: React.ReactNode }> = ({
  code,
  name,
  children,
}) => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sun = useSun(root, canvas, 0, NOON, 3200)
  const ar = CUT[code].day[0] / CUT[code].day[1]
  return (
    <section
      className={`sk-hero sk-solo ${ar > 1 ? 'wide' : ''}`}
      data-night="false"
      ref={root}
      style={{ '--ar': ar } as React.CSSProperties}
    >
      <canvas aria-hidden="true" className="sk-sky" ref={canvas} />
      <div className="sk-solo-b">
        <Cut alt={name} code={code} first />
      </div>
      <Garden
        trees={[
          [1, 40, 250],
          [2, 47, 130],
          [3, 97, 190],
        ]}
      />
      <SunArc sun={sun} />
      <div className="sk-solo-t">{children}</div>
    </section>
  )
}
