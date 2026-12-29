'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

import { PushpoLogo } from '../PushpoLogo'
import { type Building, sizeRange } from './types'

const LINKS = [
  { label: 'Floor plans', url: '#plans' },
  { label: 'Life inside', url: '#life' },
  { label: 'How we build', url: '#build' },
  { label: 'Addresses', url: '#places' },
]

export const SkyHeader: React.FC<{ buildings: Building[]; phone: string; tel: string }> = ({
  buildings,
  phone,
  tel,
}) => {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState<'' | 'projects' | 'menu'>('')
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen('')
      bar.current?.querySelector<HTMLElement>('[aria-expanded]')?.focus()
    }
    const out = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen('')
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', out)
    document.documentElement.classList.toggle('sk-lock', open === 'menu')
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', out)
      document.documentElement.classList.remove('sk-lock')
    }
  }, [open])

  const close = () => setOpen('')
  const cards = (
    <ul className="sk-nav-cards">
      {buildings.map((b) => (
        <li key={b.code}>
          <a href={`#${b.id}`} onClick={close}>
            <span>
              <Image
                alt=""
                fill
                quality={82}
                sizes="(max-width: 900px) 45vw, 320px"
                src={b.pictures[0].src}
              />
            </span>
            <b>{b.name}</b>
            <small>
              {b.area}, {sizeRange(b)} sft
            </small>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className={`sk-top ${solid || open ? 'solid' : ''}`} ref={bar}>
      <div className="sk-top-in">
        <Link aria-label="Pushpo Homes, home page" className="sk-logo" href="#top" onClick={close}>
          <PushpoLogo height={44} />
          <PushpoLogo height={44} variant="light" />
        </Link>
        <nav aria-label="Main">
          <button
            aria-controls="sk-projects"
            aria-expanded={open === 'projects'}
            onClick={() => setOpen(open === 'projects' ? '' : 'projects')}
            type="button"
          >
            Projects
            <svg aria-hidden="true" height="10" viewBox="0 0 12 8" width="12">
              <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          {LINKS.map((l) => (
            <a href={l.url} key={l.url} onClick={close}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="sk-tel" href={tel}>
          {phone}
        </a>
        <a className="sk-btn" href="#visit" onClick={close}>
          Book a site visit
        </a>
        <button
          aria-expanded={open === 'menu'}
          aria-label={open === 'menu' ? 'Close the menu' : 'Open the menu'}
          className="sk-burger"
          onClick={() => setOpen(open === 'menu' ? '' : 'menu')}
          type="button"
        >
          <i />
          <i />
        </button>
      </div>
      <div className="sk-panel" hidden={open !== 'projects'} id="sk-projects">
        {cards}
      </div>
      <div className="sk-menu" hidden={open !== 'menu'}>
        {cards}
        <div className="sk-menu-l">
          {LINKS.map((l) => (
            <a href={l.url} key={l.url} onClick={close}>
              {l.label}
            </a>
          ))}
        </div>
        <a className="sk-btn" href="#visit" onClick={close}>
          Book a site visit
        </a>
        <a className="sk-tel" href={tel}>
          Call {phone}
        </a>
      </div>
    </header>
  )
}
