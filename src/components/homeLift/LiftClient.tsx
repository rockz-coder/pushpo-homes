'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

import { PushpoLogo } from '@/components/PushpoLogo'
import { telHref } from '@/utilities/linkHref'

import { formatTaka } from '@/lib/property/section'

/* Pushpo: the parts of the home design "Ride the lift" that react to the visitor. */

/* ---------------- header ---------------- */

export const LiftHeader: React.FC<{
  links: { label: string; url: string }[]
  phone?: string | null
  cta?: { label?: string | null; url?: string | null } | null
}> = ({ links, phone, cta }) => {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <header className={`pl-hd ${open ? 'open' : ''}`}>
      <Link aria-label="Pushpo Homes, home" className="pl-logo" href="/">
        <PushpoLogo height={42} />
      </Link>
      <div className="pl-hd-r">
        <nav aria-label="Main" id="pl-nav">
          <ul>
            {links.map((l) => (
              <li key={l.url}>
                <Link href={l.url} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
            {phone && (
              <li className="pl-only-s">
                <a href={telHref(phone)}>Call {phone}</a>
              </li>
            )}
          </ul>
        </nav>
        {cta?.label && cta.url && (
          <Link className="pl-btn" href={cta.url}>
            {cta.label}
          </Link>
        )}
        <p aria-hidden="true" className="pl-sign">
          <span data-sign>R</span>
        </p>
        <button
          aria-controls="pl-nav"
          aria-expanded={open}
          className="pl-burger"
          onClick={() => setOpen((v) => !v)}
          ref={button}
          type="button"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

/* ---------------- floor plans ---------------- */

type Room = [x: number, y: number, w: number, h: number, name: string, kind: string]
/** Example drawings, one for each "Floor-plan drawing" choice in the admin. */
const PLANS: Record<string, Room[]> = {
  '1': [
    [0, 0, 190, 170, 'Bedroom', 'bed'],
    [190, 0, 90, 105, 'Bath', 'bath'],
    [280, 0, 200, 200, 'Bedroom', 'bed'],
    [0, 170, 190, 170, 'Bedroom', 'bed'],
    [190, 105, 90, 95, 'Bath', 'bath'],
    [190, 200, 290, 140, 'Living and dining', 'live'],
    [480, 0, 120, 130, 'Kitchen', 'cook'],
    [480, 130, 120, 80, 'Bath', 'bath'],
    [480, 210, 120, 130, 'Veranda', 'out'],
  ],
  '2': [
    [0, 0, 185, 165, 'Bedroom', 'bed'],
    [185, 0, 85, 95, 'Bath', 'bath'],
    [270, 0, 190, 165, 'Main bedroom', 'bed'],
    [460, 0, 90, 165, 'Bath', 'bath'],
    [550, 0, 90, 165, 'Veranda', 'out'],
    [0, 165, 185, 175, 'Bedroom', 'bed'],
    [185, 95, 85, 105, 'Bath', 'bath'],
    [270, 165, 115, 35, '', 'pass'],
    [185, 200, 200, 140, 'Living', 'live'],
    [385, 165, 135, 175, 'Dining', 'dine'],
    [520, 165, 120, 95, 'Kitchen', 'cook'],
    [520, 260, 120, 80, 'Bath', 'bath'],
  ],
  '3': [
    [0, 0, 180, 160, 'Bedroom', 'bed'],
    [180, 0, 90, 90, 'Bath', 'bath'],
    [270, 0, 180, 160, 'Bedroom', 'bed'],
    [450, 0, 80, 160, 'Bath', 'bath'],
    [530, 0, 170, 160, 'Main bedroom', 'bed'],
    [0, 160, 180, 180, 'Parents’ room', 'bed'],
    [180, 90, 90, 100, 'Bath', 'bath'],
    [270, 160, 130, 30, '', 'pass'],
    [180, 190, 220, 150, 'Living', 'live'],
    [400, 160, 150, 180, 'Dining', 'dine'],
    [550, 160, 150, 100, 'Kitchen', 'cook'],
    [550, 260, 150, 80, 'Veranda', 'out'],
  ],
  '4': [
    [0, 0, 170, 165, 'Main bedroom', 'bed'],
    [170, 0, 85, 90, 'Bath', 'bath'],
    [0, 165, 170, 175, 'Bedroom', 'bed'],
    [170, 90, 85, 90, 'Stairs', 'step'],
    [170, 180, 200, 160, 'Living', 'live'],
    [255, 0, 170, 180, 'Bedroom', 'bed'],
    [425, 0, 80, 180, 'Bath', 'bath'],
    [505, 0, 245, 195, 'Roof terrace', 'out'],
    [370, 180, 135, 160, 'Dining', 'dine'],
    [505, 195, 120, 145, 'Kitchen', 'cook'],
    [625, 195, 125, 145, 'Family room', 'live'],
  ],
}
const Thing: React.FC<{ r: Room }> = ({ r: [x, y, w, h, , kind] }) => {
  const cx = x + w / 2
  switch (kind) {
    case 'bed':
      return (
        <>
          <rect height={h * 0.52} rx="5" width={w * 0.46} x={cx - w * 0.23} y={y + 9} />
          <rect className="soft" height={h * 0.13} rx="3" width={w * 0.18} x={cx - w * 0.2} y={y + 15} />
          <rect className="soft" height={h * 0.13} rx="3" width={w * 0.18} x={cx + w * 0.02} y={y + 15} />
        </>
      )
    case 'bath':
      return (
        <>
          <rect height="22" rx="10" width={w * 0.6} x={x + 9} y={y + 9} />
          <circle cx={x + w - 20} cy={y + h - 22} r="9" />
        </>
      )
    case 'live':
      return (
        <>
          <rect height="26" rx="8" width={w * 0.42} x={x + w * 0.1} y={y + h - 38} />
          <circle cx={x + w * 0.31} cy={y + h - 56} r="11" />
        </>
      )
    case 'dine':
      return (
        <>
          <rect height="34" rx="5" width={w * 0.5} x={cx - w * 0.25} y={y + h * 0.6} />
          {[-0.14, 0.14].flatMap((k) => [
            <circle cx={cx + w * k} cy={y + h * 0.6 - 10} key={`a${k}`} r="7" />,
            <circle cx={cx + w * k} cy={y + h * 0.6 + 44} key={`b${k}`} r="7" />,
          ])}
        </>
      )
    case 'cook':
      return (
        <>
          <rect height="20" rx="2" width={w - 20} x={x + 10} y={y + 9} />
          <circle cx={x + 32} cy={y + 19} r="5" />
          <circle cx={x + 48} cy={y + 19} r="5" />
        </>
      )
    case 'step':
      return (
        <path
          className="line"
          d={Array.from({ length: 7 }, (_, i) => `M${x + 8 + i * ((w - 16) / 6)} ${y + 10}v${h - 20}`).join('')}
        />
      )
    case 'pass':
      return null
    default:
      return (
        <>
          <circle className="leaf" cx={x + 22} cy={y + 22} r="12" />
          <circle className="leaf" cx={x + w - 24} cy={y + h - 24} r="14" />
        </>
      )
  }
}

export type SizeItem = {
  size: string
  unit: string | null
  tag: string | null
  beds: number | null
  baths: number | null
  price: string | null
  plan: string
  url: string | null
}

export const SizePicker: React.FC<{ sizes: SizeItem[]; start: number }> = ({ sizes, start }) => {
  const [i, setI] = useState(start)
  const s = sizes[i]
  if (!s) return null
  const rooms = PLANS[s.plan] || PLANS['1']
  const wide = Math.max(...rooms.map((r) => r[0] + r[2]))
  return (
    <div className="pl-sizes">
      <div aria-label="Flat size" className="pl-tabs" role="group">
        {sizes.map((x, j) => (
          <button aria-pressed={i === j} key={x.size} onClick={() => setI(j)} type="button">
            {x.size} <small>{x.unit}</small>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="pl-plan">
        <svg
          aria-label={`Example plan of ${s.size} ${s.unit || ''}`}
          key={s.plan}
          role="img"
          viewBox={`-6 -6 ${wide + 12} 352`}
        >
          {rooms.map((r, k) => (
            <g key={k} style={{ animationDelay: `${k * 45}ms` }}>
              <rect className={`room ${r[5]}`} height={r[3]} width={r[2]} x={r[0]} y={r[1]} />
              <Thing r={r} />
              <text x={r[0] + r[2] / 2} y={r[1] + r[3] * (r[5] === 'bed' ? 0.84 : r[5] === 'live' ? 0.3 : r[5] === 'cook' ? 0.7 : r[5] === 'dine' ? 0.28 : 0.6)}>
                {r[4]}
              </text>
            </g>
          ))}
        </svg>
        <dl>
          <div>
            <dt>Bedrooms</dt>
            <dd>{s.beds ?? '—'}</dd>
          </div>
          <div>
            <dt>Bathrooms</dt>
            <dd>{s.baths ?? '—'}</dd>
          </div>
          <div>
            <dt>Price from</dt>
            <dd>{s.price || 'On request'}</dd>
          </div>
          {s.url && (
            <Link className="pl-btn" href={s.url}>
              See these flats
            </Link>
          )}
        </dl>
      </div>
    </div>
  )
}

/* ---------------- monthly payment ---------------- */

const Pick: React.FC<{
  label: string
  options: number[]
  value: number
  suffix: string
  onChange: (n: number) => void
}> = ({ label, options, value, suffix, onChange }) => (
  <div aria-label={label} className="pl-pick" role="group">
    <span>{label}</span>
    {options.map((o) => (
      <button aria-pressed={o === value} key={o} onClick={() => onChange(o)} type="button">
        {o}
        {suffix}
      </button>
    ))}
  </div>
)
const uniq = (list: number[]) => [...new Set(list)].sort((a, b) => a - b)

export const MonthNote: React.FC<{
  start: { price: number; down: number; years: number; rate: number }
  note?: string | null
  link?: { label?: string | null; url?: string | null } | null
}> = ({ start, note, link }) => {
  const [price, setPrice] = useState(start.price)
  const [down, setDown] = useState(start.down)
  const [years, setYears] = useState(start.years)
  const [rate, setRate] = useState(start.rate)
  const loan = price * (1 - down / 100)
  const r = rate / 1200
  const n = years * 12
  const month = r === 0 ? loan / n : (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  return (
    <div className="pl-note">
      <label htmlFor="pl-price">
        The flat costs <b>{formatTaka(price)}</b>
      </label>
      <input
        aria-valuetext={formatTaka(price)}
        id="pl-price"
        max={30_000_000}
        min={5_000_000}
        onChange={(e) => setPrice(Number(e.target.value))}
        step={500_000}
        style={{ '--f': `${((price - 5e6) / 25e6) * 100}%` } as React.CSSProperties}
        type="range"
        value={price}
      />
      <Pick label="I pay first" onChange={setDown} options={uniq([10, 20, 30, start.down])} suffix="%" value={down} />
      <Pick label="Years" onChange={setYears} options={uniq([10, 15, 20, start.years])} suffix="" value={years} />
      <Pick label="Bank interest" onChange={setRate} options={uniq([9, 10, 11, start.rate])} suffix="%" value={rate} />
      <p aria-live="polite" className="pl-month">
        <span>Every month</span>
        <b>৳{Math.round(month).toLocaleString('en-IN')}</b>
        <span>after {formatTaka(price - loan)} first</span>
      </p>
      {link?.label && link.url && (
        <Link className="pl-btn" href={link.url}>
          {link.label}
        </Link>
      )}
      {note && <p className="pl-small">{note}</p>}
    </div>
  )
}
