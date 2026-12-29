'use client'

import React, { useEffect, useRef, useState } from 'react'

type Step = { title: string; text?: string | null }

/** Six steps. The building beside them goes from a drawing to concrete, to finished, to lit. */
export const Build: React.FC<{ steps: Step[]; children: React.ReactNode }> = ({
  steps,
  children,
}) => {
  const list = useRef<HTMLOListElement>(null)
  const [on, setOn] = useState(0)

  useEffect(() => {
    let raf = 0
    const look = () => {
      raf = 0
      const rows = [...(list.current?.children || [])] as HTMLElement[]
      const mark = innerHeight * (innerWidth <= 760 ? 0.92 : 0.56)
      let best = 0
      rows.forEach((r, i) => {
        if (r.getBoundingClientRect().top < mark) best = i
      })
      setOn(best)
    }
    const f = () => {
      if (!raf) raf = requestAnimationFrame(look)
    }
    look()
    addEventListener('scroll', f, { passive: true })
    addEventListener('resize', f)
    return () => {
      removeEventListener('scroll', f)
      removeEventListener('resize', f)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="sk-build" data-step={on}>
      <div className="sk-wrap sk-build-in">
        <div className="sk-build-t">
          {children}
          <ol ref={list}>
            {steps.map((s, i) => (
              <li className={i === on ? 'on' : i < on ? 'done' : ''} key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="sk-build-pic">
          <div
            role="img"
            aria-label="Dubai Garden City, from the first drawing to the finished building with its lights on"
          >
            <svg aria-hidden="true" className="plot" viewBox="0 0 600 160">
              <path d="M60 84 330 20 560 78 300 146Z" pathLength={100} />
              <path d="M120 84 326 36 500 79 302 130Z" pathLength={100} />
              <path d="M190 84 324 53 436 80 304 112Z" pathLength={100} />
            </svg>
            {(['line', 'bare', 'day', 'night'] as const).map((k) => (
              // eslint-disable-next-line @next/next/no-img-element -- transparent cut-outs on top of each other
              <img alt="" className={k} key={k} loading="lazy" src={`/homes/dgc-${k}.webp`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
