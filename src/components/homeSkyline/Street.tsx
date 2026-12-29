'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

import { makeSky, type Sky } from './sky'
import { type Building, sizeRange } from './types'

/*
 * Pushpo: the four real buildings on one street. The visitor moves the sun: first light, day,
 * sunset, night (the windows go on). Pictures: public/homes/<code>-day.webp and -night.webp.
 */
const SPOTS: Record<
  string,
  { x: number; h: number; day: [number, number]; night: [number, number] }
> = {
  // x = middle on the street (of 100), h = height (of 1000)
  psc: { x: 16.5, h: 400, day: [907, 675], night: [675, 395] },
  esk: { x: 42, h: 545, day: [739, 839], night: [774, 811] },
  cgp: { x: 65, h: 575, day: [683, 922], night: [801, 912] },
  dgc: { x: 87.5, h: 640, day: [555, 920], night: [564, 910] },
}
const ORDER = ['psc', 'esk', 'cgp', 'dgc']
const step = (a: number, b: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return k * k * (3 - 2 * k)
}
const word = (t: number) =>
  t < 0.16 ? 'Early morning' : t < 0.55 ? 'Day' : t < 0.8 ? 'Sunset' : 'Night'
const NOON = 0.4

export const Street: React.FC<{ buildings: Building[]; children: React.ReactNode }> = ({
  buildings,
  children,
}) => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const sky = useRef<Sky | null>(null)
  const time = useRef(NOON)
  const anim = useRef(0)
  const [label, setLabel] = useState('Day')
  const [on, setOn] = useState<string | null>(null)

  const paint = useCallback((t: number) => {
    time.current = t
    const el = root.current
    if (!el) return
    const lit = Math.max(step(0.6, 0.86, t), 0.55 * (1 - step(0, 0.2, t)))
    const dark = step(0.55, 0.95, t)
    el.style.setProperty('--lit', lit.toFixed(3))
    el.style.setProperty('--dark', dark.toFixed(3))
    el.style.setProperty(
      '--warm',
      Math.max(
        step(0.42, 0.68, t) * (1 - step(0.78, 0.92, t)),
        0.6 * (1 - step(0, 0.2, t)),
      ).toFixed(3),
    )
    const a = Math.PI * (1 - t)
    el.style.setProperty('--kx', `${(50 + 46 * Math.cos(a)).toFixed(2)}%`)
    el.style.setProperty('--ky', `${(94 - 84 * Math.sin(a)).toFixed(2)}%`)
    const night = t > 0.57
    el.dataset.night = String(night)
    el.dataset.moon = String(t > 0.84)
    document.documentElement.dataset.skNight = String(night)
    setLabel(word(t))
    if (range.current) range.current.value = String(Math.round(t * 100))
    sky.current?.set(t)
  }, [])

  const travel = useCallback(
    (to: number, ms: number) => {
      cancelAnimationFrame(anim.current)
      const from = time.current
      const t0 = performance.now()
      const run = (n: number) => {
        const k = Math.min(1, (n - t0) / ms)
        paint(from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2))
        if (k < 1) anim.current = requestAnimationFrame(run)
      }
      anim.current = requestAnimationFrame(run)
    },
    [paint],
  )

  useEffect(() => {
    const el = root.current!
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    sky.current = makeSky(canvas.current!, still)
    const io = new IntersectionObserver(([e]) => sky.current?.run(e.isIntersecting))
    io.observe(el)
    if (still) paint(NOON)
    else {
      // the day begins when the page opens
      paint(0)
      el.classList.add('wake')
      travel(NOON, 3600)
    }
    return () => {
      cancelAnimationFrame(anim.current)
      io.disconnect()
      sky.current?.dispose()
      delete document.documentElement.dataset.skNight
    }
  }, [paint, travel])

  const list = ORDER.map((c) => buildings.find((b) => b.code === c)).filter(Boolean) as Building[]
  return (
    <section className="sk-hero" data-night="false" ref={root}>
      <canvas aria-hidden="true" className="sk-sky" ref={canvas} />
      <div className="sk-hero-t">{children}</div>

      <div className="sk-sun">
        <svg aria-hidden="true" viewBox="0 0 200 104">
          <path d="M8 98A92 88 0 0 1 192 98" fill="none" pathLength={100} />
        </svg>
        <i aria-hidden="true" />
        <input
          aria-label="Time of the day"
          aria-valuetext={label}
          defaultValue={NOON * 100}
          max={100}
          min={0}
          onChange={(e) => {
            cancelAnimationFrame(anim.current)
            paint(Number(e.target.value) / 100)
          }}
          ref={range}
          type="range"
        />
        <button onClick={() => travel(time.current > 0.57 ? NOON : 1, 2200)} type="button">
          {label === 'Night' || label === 'Sunset' ? 'Back to day' : 'See it at night'}
        </button>
      </div>

      <div className="sk-street" data-on={on || undefined}>
        <div className="sk-line">
          {list.map((b, i) => {
            const s = SPOTS[b.code]
            return (
              <a
                className={`sk-b ${on === b.code ? 'on' : ''}`}
                href={`#${b.id}`}
                key={b.code}
                onBlur={() => setOn(null)}
                onFocus={() => setOn(b.code)}
                onMouseEnter={() => setOn(b.code)}
                onMouseLeave={() => setOn(null)}
                style={
                  {
                    '--x': `${s.x}%`,
                    '--h': s.h,
                    '--ar': s.day[0] / s.day[1],
                    '--i': i,
                  } as React.CSSProperties
                }
              >
                <span className="sk-b-pic">
                  {/* eslint-disable-next-line @next/next/no-img-element -- transparent cut-outs, already small */}
                  <img
                    alt={`${b.name}, ${b.area}`}
                    className="day"
                    fetchPriority="high"
                    height={s.day[1]}
                    src={`/homes/${b.code}-day.webp`}
                    width={s.day[0]}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    className="night"
                    height={s.night[1]}
                    src={`/homes/${b.code}-night.webp`}
                    width={s.night[0]}
                  />
                </span>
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
              </a>
            )
          })}
          <span aria-hidden="true" className="sk-trees">
            {[
              [1, 3.5, 230],
              [3, 28, 150],
              [2, 31.5, 130],
              [1, 53.5, 235],
              [2, 57, 120],
              [3, 76, 170],
              [1, 98, 215],
            ].map(([n, x, h]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                key={x}
                src={`/homes/tree-${n}.webp`}
                style={{ '--x': `${x}%`, '--h': h } as React.CSSProperties}
              />
            ))}
          </span>
          <span aria-hidden="true" className="sk-ground" />
        </div>
      </div>
    </section>
  )
}
