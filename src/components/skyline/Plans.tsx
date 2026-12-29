'use client'

import { useRouter } from 'next/navigation'
import React, { useEffect, useMemo, useRef, useState } from 'react'

import type { PlanRoom } from './planScene'
import { goTo, setChoice, useChoice } from './store'
import { type Building, flatName, nf } from './types'

const MIN = 1100
const MAX = 2100
const pct = (size: number) => ((size - MIN) / (MAX - MIN)) * 100

/** All flats on one line, from small to large. Flats of nearly the same size stand on each other. */
const placeDots = (buildings: Building[]) => {
  const all = buildings
    .flatMap((b, p) => b.flats.map((f, i) => ({ p, i, f, b, x: pct(f.size), row: 0 })))
    .sort((a, c) => a.f.size - c.f.size || a.p - c.p)
  const rows: number[] = []
  for (const d of all) {
    let r = rows.findIndex((end) => d.x - end >= 2.3)
    if (r < 0) r = rows.push(0) - 1
    rows[r] = d.x
    d.row = r
  }
  return { all, rows: rows.length }
}

export const Plans: React.FC<{ buildings: Building[]; note?: string | null }> = ({
  buildings,
  note,
}) => {
  const router = useRouter()
  const choice = useChoice()
  // on a project page there is only one building
  const project = choice.project < buildings.length ? choice.project : 0
  const b = buildings[project]
  const flat = choice.flat < b.flats.length ? choice.flat : 0
  const f = b.flats[flat]
  const drawn = b.code === 'dgc' // this brochure has a drawn picture, no plan to measure
  const flatOnly = drawn || !f.plan
  const host = useRef<HTMLDivElement>(null)
  const room = useRef<PlanRoom | null>(null)
  const pins = useRef<(HTMLElement | null)[]>([])
  const [ready, setReady] = useState<'wait' | 'yes' | 'no'>('wait')
  const [spot, setSpot] = useState<number | null>(null)
  const [above, setAbove] = useState(false)
  const [spots, setSpots] = useState<string[]>([])
  const dots = useMemo(() => placeDots(buildings), [buildings])

  useEffect(() => {
    // the choice of the page before does not belong to this building
    if (buildings.length === 1) setChoice({ project: 0, flat: 0 })
  }, [buildings])

  useEffect(() => {
    const el = host.current!
    let dead = false
    const tilt = () => setAbove(false)
    el.addEventListener('tilt', tilt)
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        try {
          const { makePlanRoom } = await import('./planScene')
          if (dead) return
          const made = await makePlanRoom(
            el,
            () => pins.current,
            matchMedia('(prefers-reduced-motion:reduce)').matches,
          )
          if (dead) return made.dispose()
          room.current = made
          setReady('yes')
        } catch {
          if (!dead) setReady('no') // no 3D on this device: the flat plan is shown
        }
      },
      { rootMargin: '900px 0px' },
    )
    io.observe(el)
    return () => {
      dead = true
      io.disconnect()
      el.removeEventListener('tilt', tilt)
      room.current?.dispose()
      room.current = null
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a new flat starts from the whole view
    setSpot(null)
    setSpots([])
    if (ready !== 'yes' || flatOnly) return
    let old = false
    room.current?.above(above)
    room.current
      ?.show(f.plan)
      .then(() => {
        if (!old) setSpots(f.rooms.map((r) => r[0]))
      })
      .catch(() => !old && setReady('no'))
    return () => {
      old = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- "above" has its own button
  }, [f.plan, ready, flatOnly])

  const pick = (p: number, i: number) => setChoice({ project: p, flat: i })
  const look = (i: number | null) => {
    setSpot(i)
    if (i !== null) setAbove(false)
    room.current?.look(i)
  }
  // "Premium A" → the letter A in the row "Premium"
  const groups: [string, [string, number][]][] = []
  b.flats.forEach((x, i) => {
    const cut = x.type.lastIndexOf(' ')
    const group = cut < 0 ? '' : x.type.slice(0, cut)
    const row = groups.find((g) => g[0] === group)
    if (row) row[1].push([x.type.slice(cut + 1), i])
    else groups.push([group, [[x.type.slice(cut + 1), i]]])
  })
  const three = ready === 'yes' && !flatOnly

  return (
    <div className="sk-finder">
      {buildings.length > 1 && (
        <div aria-label="Choose a building" className="sk-tabs" role="group">
          {buildings.map((x, p) => (
            <button
              aria-pressed={p === project}
              key={x.slug}
              onClick={() => pick(p, 0)}
              type="button"
            >
              {x.name}
            </button>
          ))}
        </div>
      )}

      <div className="sk-plan">
        <div className={`sk-stage ${three ? 'live' : ''} ${above ? 'above' : ''}`} ref={host}>
          {!three && f.planPic && (
            // eslint-disable-next-line @next/next/no-img-element -- a drawing with exact lines, already small
            <img
              alt={`Floor plan of ${flatName(b, f)}`}
              className={drawn ? 'iso' : 'flat'}
              key={f.planPic}
              loading="lazy"
              src={f.planPic}
            />
          )}
          {three &&
            spots.map((name, i) => (
              <button
                aria-pressed={spot === i}
                className="sk-pin"
                key={`${f.plan}-${name}`}
                onClick={() => look(spot === i ? null : i)}
                ref={(el) => {
                  pins.current[i] = el
                }}
                type="button"
              >
                {name.replace(' and dining', '')}
              </button>
            ))}
          {three && (
            <div aria-label="View of the model" className="sk-cam" role="group">
              <button
                aria-pressed={!above}
                onClick={() => {
                  setAbove(false)
                  setSpot(null)
                  room.current?.above(false)
                }}
                type="button"
              >
                3D
              </button>
              <button
                aria-pressed={above}
                onClick={() => {
                  setAbove(true)
                  setSpot(null)
                  room.current?.above(true)
                }}
                type="button"
              >
                From above
              </button>
              <button aria-label="Closer" onClick={() => room.current?.zoom(0.82)} type="button">
                +
              </button>
              <button
                aria-label="Further away"
                onClick={() => room.current?.zoom(1.22)}
                type="button"
              >
                −
              </button>
            </div>
          )}
          {three && <p className="sk-hint">Drag to turn. Click a room to look inside.</p>}
        </div>

        <div className="sk-flat">
          {groups.map(([group, list]) => (
            <div
              aria-label={`${group} flats in ${b.name}`}
              className="sk-types"
              key={group}
              role="group"
            >
              {group && <span>{group}</span>}
              {list.map(([letter, i]) => (
                <button
                  aria-pressed={i === flat}
                  key={letter}
                  onClick={() => pick(project, i)}
                  type="button"
                >
                  {letter}
                </button>
              ))}
            </div>
          ))}
          <div aria-live="polite">
            <h3>
              {nf(f.size)} <small>sft</small>
            </h3>
            <p>
              {b.name}, type {f.type}
            </p>
            <p className="sk-has">
              {f.beds} bedrooms, {f.baths} bathrooms, {f.verandas} verandas
            </p>
          </div>
          <ul className="sk-rooms">
            {f.rooms.map(([name, size], i) => (
              <li key={name}>
                <button
                  aria-pressed={spot === i}
                  disabled={!three}
                  onClick={() => look(spot === i ? null : i)}
                  type="button"
                >
                  <span>{name}</span>
                  <span>{size.replace(' x ', ' × ')}</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            className="sk-btn"
            onClick={() => {
              setChoice({ asked: flatName(b, f) })
              if (!goTo('visit')) router.push('/book-a-site-visit')
            }}
            type="button"
          >
            Ask the price of this flat
          </button>
          {note && <p className="sk-note">{note}</p>}
        </div>
      </div>

      <div className="sk-ruler" style={{ '--rows': dots.rows } as React.CSSProperties}>
        <p>{buildings.length > 1 ? `All ${dots.all.length}` : 'The'} flat types by size</p>
        <div>
          {dots.all.map((d) => (
            <button
              aria-label={`${flatName(d.b, d.f)}`}
              aria-pressed={d.p === project && d.i === flat}
              className={d.p === project ? 'mine' : ''}
              key={`${d.p}-${d.i}`}
              onClick={() => pick(d.p, d.i)}
              style={{ '--x': `${d.x}%`, '--r': d.row } as React.CSSProperties}
              type="button"
            >
              <span>
                <b>{d.b.name}</b> type {d.f.type}, {nf(d.f.size)} sft
              </span>
            </button>
          ))}
          <ol aria-hidden="true">
            {[1200, 1400, 1600, 1800, 2000].map((s) => (
              <li key={s} style={{ left: `${pct(s)}%` }}>
                {nf(s)} sft
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
