'use client'

import React, { useState } from 'react'

/** Large words. The one under the mouse becomes wide and tells what is meant. */
export const Words: React.FC<{
  items: { title: string; text?: string | null }[]
  dark?: boolean | null
  children: React.ReactNode
}> = ({ items, dark, children }) => {
  const [on, setOn] = useState(0)
  return (
    <div className={`sk-words ${dark ? 'dark' : ''}`}>
      <div className="sk-wrap">
        <div data-rise>{children}</div>
        <ul>
          {items.map((x, i) => (
            <li className={i === on ? 'on' : ''} data-rise key={x.title}>
              <button
                aria-expanded={i === on}
                onClick={() => setOn(i)}
                onFocus={() => setOn(i)}
                onMouseEnter={() => setOn(i)}
                type="button"
              >
                {x.title}
              </button>
              <div>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
