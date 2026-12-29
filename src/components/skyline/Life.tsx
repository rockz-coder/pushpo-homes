'use client'

import Image from 'next/image'
import React, { useState } from 'react'

import type { Pic } from './types'

type Item = { title: string; place?: string | null; text?: string | null; pic: Pic }

/** Large names; the one under the mouse (or tapped) opens its picture behind them. */
export const Life: React.FC<{ items: Item[]; children: React.ReactNode }> = ({
  items,
  children,
}) => {
  const [on, setOn] = useState(0)
  return (
    <div className="sk-life">
      <div className="sk-life-pics">
        {items.map((x, i) => (
          <Image
            alt={x.pic.alt}
            className={i === on ? 'on' : ''}
            fill
            quality={82}
            key={x.title}
            loading="lazy"
            sizes="100vw"
            src={x.pic.src}
          />
        ))}
      </div>
      <div className="sk-wrap sk-life-in">
        <div className="sk-life-h">{children}</div>
        <ul>
          {items.map((x, i) => (
            <li key={x.title}>
              <button
                aria-expanded={i === on}
                onClick={() => setOn(i)}
                onFocus={() => setOn(i)}
                onMouseEnter={() => setOn(i)}
                type="button"
              >
                {x.title}
              </button>
              <div className={i === on ? 'on' : ''}>
                <p>
                  {x.text} {x.place && <span>{x.place}.</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
