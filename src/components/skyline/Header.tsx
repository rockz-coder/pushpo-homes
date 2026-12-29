'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import { PushpoLogo } from '../PushpoLogo'
import type { Stop } from './types'

/*
 * Pushpo: the header of the website. A dark green bar with the logo on a white plate. A small sun
 * travels along its lower edge while the page is read, and "Projects" opens the street at dusk.
 * Texts and links: Admin → Header. The buildings: Admin → Projects.
 */
export type HeadLink = { label: string; url: string; text?: string; pic?: string }
export type HeadItem = HeadLink & { street: boolean; subs: HeadLink[] }

const TALL: Record<string, number> = { psc: 63, esk: 82, cgp: 88, dgc: 100 }

const Street: React.FC<{ stops: Stop[]; onGo: () => void }> = ({ stops, onGo }) => (
  <ul className="sh-street">
    {stops.map((b, i) => (
      <li key={b.slug} style={{ '--i': i, '--t': TALL[b.code] || 70 } as React.CSSProperties}>
        <Link href={b.url} onClick={onGo}>
          <span className="sh-b">
            {b.code ? (
              (['day', 'night'] as const).map((k) => (
                // eslint-disable-next-line @next/next/no-img-element -- transparent cut-outs
                <img
                  alt=""
                  className={k}
                  key={k}
                  loading="lazy"
                  src={`/homes/${b.code}-${k}.webp`}
                />
              ))
            ) : (
              <Image alt="" className="pic" fill quality={82} sizes="260px" src={b.pic} />
            )}
          </span>
          <b>{b.name}</b>
          <span>{b.area}</span>
        </Link>
      </li>
    ))}
  </ul>
)

export const SiteHeader: React.FC<{
  items: HeadItem[]
  stops: Stop[]
  phone: string
  tel: string
  cta: { label: string; url: string }
}> = ({ items, stops, phone, tel, cta }) => {
  const path = usePathname() || '/'
  const [open, setOpen] = useState<number | 'menu' | null>(null)
  // the panel stays filled while it closes
  const [shown, setShown] = useState<number>(-1)
  const [down, setDown] = useState(false)
  const [high, setHigh] = useState(0)
  const root = useRef<HTMLElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const wait = useRef(0)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const way = document.documentElement.scrollHeight - innerHeight
      const k = way > 0 ? Math.min(1, Math.max(0, scrollY / way)) : 0
      root.current?.style.setProperty('--sun', k.toFixed(4))
      if (root.current) root.current.dataset.moon = String(k > 0.86)
      setDown(scrollY > 60)
    }
    const f = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    addEventListener('scroll', f, { passive: true })
    addEventListener('resize', f)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', f)
      removeEventListener('resize', f)
    }
  }, [])

  const show = useCallback((next: number | 'menu' | null) => {
    window.clearTimeout(wait.current)
    if (typeof next === 'number') setShown(next)
    setOpen(next)
  }, [])
  const soon = (next: number | null, ms: number) => {
    window.clearTimeout(wait.current)
    wait.current = window.setTimeout(() => show(next), ms)
  }
  const close = () => show(null)

  useEffect(() => {
    if (typeof open === 'number' && inner.current) setHigh(inner.current.offsetHeight)
  }, [open, shown])

  useEffect(() => {
    if (open === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const back = root.current?.querySelector<HTMLElement>('[aria-expanded="true"]')
      show(null)
      back?.focus()
    }
    const out = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) show(null)
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', out)
    document.documentElement.classList.toggle('sk-lock', open === 'menu')
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', out)
      document.documentElement.classList.remove('sk-lock')
    }
  }, [open, show])

  /** The light plate under the menu words slides to the word under the mouse. */
  const slide = (el: HTMLElement | null) => {
    const ul = list.current
    if (!ul) return
    if (!el) return void (ul.dataset.on = 'false')
    ul.style.setProperty('--px', `${el.offsetLeft}px`)
    ul.style.setProperty('--pw', `${el.offsetWidth}px`)
    ul.dataset.on = 'true'
  }
  const here = (url: string) => url !== '/' && (path === url || path.startsWith(`${url}/`))
  const panel = items[shown]

  return (
    <>
      <div aria-hidden="true" className={`sh-shade ${open !== null ? 'on' : ''}`} />
      <header
        className={`sh ${down ? 'down' : ''} ${open === 'menu' ? 'all' : ''}`}
        onPointerLeave={(e) => {
          slide(null)
          if (e.pointerType === 'mouse' && typeof open === 'number') soon(null, 240)
        }}
        onPointerEnter={() => window.clearTimeout(wait.current)}
        ref={root}
      >
        <div className="sh-slab">
          <div className="sh-bar">
            <nav aria-label="Main">
              <ul onPointerLeave={() => slide(null)} ref={list}>
                {items.map((it, i) => (
                  <li
                    key={it.label}
                    onPointerEnter={(e) => {
                      slide(e.currentTarget)
                      if (e.pointerType !== 'mouse') return
                      if (it.street || it.subs.length) soon(i, open === null ? 110 : 60)
                      else if (open !== null) soon(null, 120)
                    }}
                  >
                    {it.street || it.subs.length ? (
                      <button
                        aria-controls="sh-panel"
                        aria-current={
                          here(it.url) || it.subs.some((s) => here(s.url)) ? 'page' : undefined
                        }
                        aria-expanded={open === i}
                        onClick={() => show(open === i ? null : i)}
                        type="button"
                      >
                        {it.label}
                        <svg aria-hidden="true" height="7" viewBox="0 0 12 8" width="11">
                          <path
                            d="m1 1.5 5 5 5-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>
                      </button>
                    ) : (
                      <Link
                        aria-current={here(it.url) ? 'page' : undefined}
                        href={it.url}
                        onClick={close}
                      >
                        {it.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            {phone && (
              <a className="sh-tel" href={tel}>
                <svg aria-hidden="true" height="17" viewBox="0 0 24 24" width="17">
                  <path
                    d="M6.6 2.5 10 3.4l1 5-2.4 1.9a13 13 0 0 0 5.1 5.1l1.9-2.4 5 1 .9 3.4c.2 2-1.4 4-3.4 4C9.7 21.4 2.6 14.3 2.6 5.9c0-2 2-3.6 4-3.4Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                  />
                </svg>
                {phone}
              </a>
            )}
            <Link className="sh-cta" href={cta.url} onClick={close}>
              {cta.label}
            </Link>
            <button
              aria-expanded={open === 'menu'}
              aria-label={open === 'menu' ? 'Close the menu' : 'Open the menu'}
              className="sh-burger"
              onClick={() => show(open === 'menu' ? null : 'menu')}
              type="button"
            >
              <i />
              <i />
            </button>
          </div>
          <span aria-hidden="true" className="sh-day">
            <i />
          </span>

          <div
            className="sh-room"
            id="sh-panel"
            inert={typeof open !== 'number'}
            style={{ height: typeof open === 'number' ? high : 0 }}
          >
            <div ref={inner}>
              {panel?.street && (
                <div className="sh-scene" key="street">
                  <div className="sh-scene-t">
                    {panel.text && <p>{panel.text}</p>}
                    {panel.subs.map((s) => (
                      <Link href={s.url} key={s.url} onClick={close}>
                        {s.label}
                      </Link>
                    ))}
                  </div>
                  <Street onGo={close} stops={stops} />
                </div>
              )}
              {panel && !panel.street && (
                <div className="sh-pages" key={panel.label}>
                  {panel.text && <p>{panel.text}</p>}
                  <ul>
                    {panel.subs.map((s) => (
                      <li key={s.url}>
                        <Link
                          aria-current={here(s.url) ? 'page' : undefined}
                          href={s.url}
                          onClick={close}
                        >
                          {s.pic && (
                            <span>
                              <Image alt="" fill quality={82} sizes="300px" src={s.pic} />
                            </span>
                          )}
                          <b>{s.label}</b>
                          {s.text && <small>{s.text}</small>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="sh-menu" hidden={open !== 'menu'}>
            <nav aria-label="Menu">
              {items.map((it) => (
                <React.Fragment key={it.label}>
                  {it.subs.length > 0 && !it.street ? (
                    <details name="sh-menu">
                      <summary>{it.label}</summary>
                      {it.subs.map((s) => (
                        <Link href={s.url} key={s.url} onClick={close}>
                          {s.label}
                        </Link>
                      ))}
                    </details>
                  ) : (
                    <Link href={it.url} onClick={close}>
                      {it.label}
                    </Link>
                  )}
                  {it.street && <Street onGo={close} stops={stops} />}
                </React.Fragment>
              ))}
            </nav>
            <div className="sh-menu-end">
              <Link className="sk-btn lime" href={cta.url} onClick={close}>
                {cta.label}
              </Link>
              {phone && <a href={tel}>Call {phone}</a>}
            </div>
          </div>
        </div>
        <Link aria-label="Pushpo Homes, home page" className="sh-logo" href="/" onClick={close}>
          <PushpoLogo height={52} />
        </Link>
      </header>
    </>
  )
}
