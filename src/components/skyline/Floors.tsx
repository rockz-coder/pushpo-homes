'use client'

import Image from 'next/image'
import React, { useState } from 'react'

import type { Storey } from './types'

/*
 * Pushpo: the building cut open, drawn from the list "Floor by floor" of the project. A lift goes to
 * the chosen floors and the lights go on there.
 */
const W = 420
const TALL: Record<string, number> = {
  roof: 34,
  homes: 26,
  hall: 32,
  shops: 34,
  food: 36,
  ground: 38,
  parking: 30,
}

type Row = { kind: string; group: number; y: number; h: number; n: number }

const layout = (storeys: Storey[]) => {
  const rows: Row[] = []
  let y = 26
  let street = 0
  storeys.forEach((s, group) => {
    if (s.kind === 'parking' && !street) {
      street = y
      y += 10
    }
    for (let i = 0; i < s.count; i++) {
      const h = TALL[s.kind] || 26
      rows.push({ kind: s.kind, group, y, h, n: i })
      y += h
    }
  })
  return { rows, street: street || y, end: y + 8 }
}

/** What is inside one floor of the drawing. */
const Inside: React.FC<{ r: Row }> = ({ r }) => {
  const { y, h } = r
  if (r.kind === 'roof')
    return (
      <>
        <rect className="pool" height="8" width="120" x="70" y={y + h - 8} />
        <path
          className="leaf"
          d={`M218 ${y + h}v-13m-7 6a7 9 0 1 1 14 0M250 ${y + h}v-9m-5 4a5 7 0 1 1 10 0`}
        />
        <path className="thin" d={`M280 ${y + h}v-20h72v20M280 ${y + h - 20}l36-9 36 9`} />
        <path className="thin" d={`M60 ${y + h - 14}h138`} />
      </>
    )
  if (r.kind === 'parking')
    return (
      <>
        {[70, 142, 214, 286].map((x) => (
          <path className="car" d={`M${x} ${y + h - 6}v-7l9-2 7-7h20l8 7 8 2v7z`} key={x} />
        ))}
      </>
    )
  if (r.kind === 'ground')
    return (
      <>
        <path className="door" d={`M188 ${y + h}V${y + 8}h44v${h - 8}M210 ${y + 8}v${h - 8}`} />
        <rect className="win" height={h - 14} width="104" x="66" y={y + 8} />
        <rect className="win" height={h - 14} width="104" x="250" y={y + 8} />
      </>
    )
  if (r.kind === 'shops' || r.kind === 'food' || r.kind === 'hall') {
    const n = r.kind === 'hall' ? 4 : 5
    const w = 292 / n
    return (
      <>
        {Array.from({ length: n }, (_, i) => (
          <React.Fragment key={i}>
            <rect className="win" height={h - 15} width={w - 8} x={64 + i * w} y={y + 9} />
            {r.kind !== 'hall' && (
              <path className="shade" d={`M${62 + i * w} ${y + 9}h${w - 4}l3-4H${59 + i * w}z`} />
            )}
          </React.Fragment>
        ))}
      </>
    )
  }
  return (
    <>
      {[66, 104, 156, 194, 246, 284, 326].map((x, i) => (
        <rect className="win" height={h - 11} key={x} width={i % 2 ? 40 : 28} x={x} y={y + 5} />
      ))}
      <path className="rail" d={`M58 ${y + h - 6}h304`} />
    </>
  )
}

export const Floors: React.FC<{ storeys: Storey[]; name: string; children: React.ReactNode }> = ({
  storeys,
  name,
  children,
}) => {
  const [on, setOn] = useState(0)
  const { rows, street, end } = layout(storeys)
  const mine = rows.filter((r) => r.group === on)
  const mid = (mine[0].y + mine[mine.length - 1].y + mine[mine.length - 1].h) / 2
  const s = storeys[on]
  return (
    <div className="sk-floors">
      <div className="sk-wrap sk-floors-in">
        <div className="sk-floors-t">
          {children}
          <ul>
            {storeys.map((x, i) => (
              <li key={x.name}>
                <button
                  aria-pressed={i === on}
                  onClick={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  type="button"
                >
                  {x.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <svg
          aria-label={`${name}, drawn floor by floor. The lights are on at: ${s.name}`}
          className="sk-cut"
          role="img"
          viewBox={`0 0 ${W} ${end}`}
        >
          <rect className="earth" height={end - street} width={W} x="0" y={street} />
          {rows.map((r) => (
            <g
              className={`f ${r.kind} ${r.group === on ? 'on' : ''}`}
              key={`${r.group}-${r.n}`}
              onClick={() => setOn(r.group)}
              style={{ '--d': `${r.n * 45}ms` } as React.CSSProperties}
            >
              <rect
                className="slab"
                height={r.h}
                width={r.kind === 'roof' ? 316 : 312}
                x={r.kind === 'roof' ? 52 : 54}
                y={r.y}
              />
              <Inside r={r} />
            </g>
          ))}
          <path className="line" d={`M0 ${street}h${W}`} />
          <path className="shaft" d={`M30 ${rows[0].y + 8}V${end - 10}`} />
          <g className="lift" style={{ transform: `translateY(${mid}px)` }}>
            <rect height="28" width="22" x="19" y="-14" />
            <path d="M26-3l4-4 4 4M26 3l4 4 4-4" />
          </g>
        </svg>
        <div aria-live="polite" className="sk-floors-p" key={s.name}>
          {s.pic && (
            <figure>
              <Image
                alt={s.pic.alt}
                height={s.pic.h}
                quality={82}
                sizes="(max-width: 1000px) 100vw, 34vw"
                src={s.pic.src}
                width={s.pic.w}
              />
            </figure>
          )}
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </div>
      </div>
    </div>
  )
}
