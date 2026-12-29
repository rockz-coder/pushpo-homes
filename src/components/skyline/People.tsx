'use client'

import Image from 'next/image'
import React, { useState } from 'react'

import type { Pic } from './types'

export type Person = { name: string; role: string; text: string; pic: Pic | null }

const initials = (n: string) =>
  n
    .replace(/^(Md\.?|MD\.?|Mohammad|Muhammad|Syed|A\.N\.M|S\.M)\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0])
    .join('')

const Face: React.FC<{ p: Person; sizes: string; first?: boolean }> = ({ p, sizes, first }) =>
  p.pic ? (
    <Image
      alt={`${p.name}, ${p.role}, Pushpo Homes Ltd.`}
      fill
      priority={first}
      quality={82}
      sizes={sizes}
      src={p.pic.src}
    />
  ) : (
    <i aria-hidden="true">{initials(p.name)}</i>
  )

/** The leadership: a wall of portraits. The chosen person stands large beside it. */
export const People: React.FC<{ people: Person[]; children?: React.ReactNode }> = ({
  people,
  children,
}) => {
  const [on, setOn] = useState(0)
  const p = people[on]
  return (
    <div className="sk-people">
      <div className="sk-wrap">
        {children}
        <div className="sk-people-in">
          <div aria-hidden="true" className="sk-person">
            <div key={p.name}>
              <span>
                <Face first p={p} sizes="(max-width: 1000px) 1px, 36vw" />
              </span>
              <p className="n">{p.name}</p>
              <p className="r">{p.role}</p>
              <p>{p.text}</p>
            </div>
          </div>
          <ul>
            {people.map((x, i) => (
              <li className={i === on ? 'on' : ''} key={`${x.name}-${i}`}>
                <button
                  aria-expanded={i === on}
                  onClick={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  onMouseEnter={() => setOn(i)}
                  type="button"
                >
                  <span>
                    <Face p={x} sizes="(max-width: 1000px) 30vw, 13vw" />
                  </span>
                  <b>{x.name}</b>
                  <small>{x.role}</small>
                </button>
                {x.text && (
                  <div>
                    <p>{x.text}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
