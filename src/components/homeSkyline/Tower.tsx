'use client'

import Image from 'next/image'
import React, { useState } from 'react'

import { goTo, setChoice } from './store'
import { type Building, sizeRange } from './types'

/** One building: a full picture with its views, and a sheet with the facts. */
export const Tower: React.FC<{ b: Building; index: number }> = ({ b, index }) => {
  const [view, setView] = useState(0)
  // pictures are loaded when somebody asks for them
  const [seen, setSeen] = useState<number[]>([0])
  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]))
    setView(i)
  }
  return (
    <>
      {/* the building itself is sticky, so links jump to this point in front of it */}
      <span className="sk-tower-a" id={b.id} />
      <article className="sk-tower">
        <div className="sk-tower-pic">
          {b.pictures.map((p, i) =>
            seen.includes(i) ? (
              <Image
                alt={p.alt}
                className={i === view ? 'on' : ''}
                fill
                quality={82}
                key={p.src}
                sizes="(max-width: 1000px) 100vw, 74vw"
                src={p.src}
              />
            ) : null,
          )}
          <div aria-label={`Pictures of ${b.name}`} className="sk-views" role="group">
            {b.pictures.map((p, i) => (
              <button
                aria-pressed={i === view}
                key={p.src}
                onClick={() => show(i)}
                onPointerEnter={() => setSeen((s) => (s.includes(i) ? s : [...s, i]))}
                type="button"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="sk-sheet">
          <h3>{b.name}</h3>
          <p className="sk-sheet-a">{b.address}</p>
          <p>{b.text}</p>
          <dl>
            <div className="big">
              <dt>Flats</dt>
              <dd>{b.homes}</dd>
            </div>
            <div className="big">
              <dt>Square feet</dt>
              <dd>{sizeRange(b)}</dd>
            </div>
            {b.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="sk-row">
            <button
              className="sk-btn lime"
              onClick={() => {
                setChoice({ project: index, flat: 0 })
                goTo('plans')
              }}
              type="button"
            >
              See {b.flats.length} floor plans
            </button>
            <button
              className="sk-link"
              onClick={() => {
                setChoice({ asked: b.name })
                goTo('visit')
              }}
              type="button"
            >
              Get the brochure
            </button>
          </div>
        </div>
      </article>
    </>
  )
}
