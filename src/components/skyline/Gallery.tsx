'use client'

import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

import type { Pic } from './types'

/** All pictures of a project on one long strip: drag, swipe or use the arrows. A click opens it large. */
export const Gallery: React.FC<{ pics: Pic[]; name: string; children: React.ReactNode }> = ({
  pics,
  name,
  children,
}) => {
  const strip = useRef<HTMLUListElement>(null)
  const box = useRef<HTMLDialogElement>(null)
  const drag = useRef({ x: 0, from: 0, moved: false, on: false })
  const [big, setBig] = useState<number | null>(null)
  const [ends, setEnds] = useState<[boolean, boolean]>([true, false])

  useEffect(() => {
    const el = strip.current!
    const f = () =>
      setEnds([el.scrollLeft < 8, el.scrollLeft > el.scrollWidth - el.clientWidth - 8])
    f()
    el.addEventListener('scroll', f, { passive: true })
    return () => el.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (big !== null && !box.current?.open) box.current?.showModal()
  }, [big])

  const go = (d: number) => {
    const el = strip.current!
    el.scrollBy({ left: d * el.clientWidth * 0.62, behavior: 'smooth' })
  }
  const turn = (d: number) => setBig((b) => ((b ?? 0) + d + pics.length) % pics.length)

  return (
    <div className="sk-gal">
      <div className="sk-wrap sk-gal-h" data-rise>
        {children}
        <div className="sk-arrows">
          <button aria-label="Back" disabled={ends[0]} onClick={() => go(-1)} type="button">
            <svg aria-hidden="true" height="18" viewBox="0 0 24 18" width="24">
              <path d="M10 1 2 9l8 8M2 9h21" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
          <button aria-label="Further" disabled={ends[1]} onClick={() => go(1)} type="button">
            <svg aria-hidden="true" height="18" viewBox="0 0 24 18" width="24">
              <path d="m14 1 8 8-8 8M22 9H1" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
        </div>
      </div>
      <ul
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return
          drag.current = { x: e.clientX, from: strip.current!.scrollLeft, moved: false, on: true }
        }}
        onPointerLeave={() => (drag.current.on = false)}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d.on) return
          if (Math.abs(e.clientX - d.x) > 6) d.moved = true
          if (d.moved) strip.current!.scrollLeft = d.from - (e.clientX - d.x) * 1.4
        }}
        onPointerUp={() => (drag.current.on = false)}
        ref={strip}
      >
        {pics.map((p, i) => (
          <li key={p.src} style={{ '--r': p.w / p.h } as React.CSSProperties}>
            <button
              onClick={() => {
                if (!drag.current.moved) setBig(i)
              }}
              type="button"
            >
              <Image
                alt={p.alt}
                draggable={false}
                height={p.h}
                quality={82}
                sizes="(max-width: 760px) 86vw, 60vw"
                src={p.src}
                width={p.w}
              />
              <span>{p.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        aria-label={`Pictures of ${name}`}
        className="sk-big"
        onClick={(e) => {
          if (e.target === e.currentTarget) box.current?.close()
        }}
        onClose={() => setBig(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') turn(1)
          if (e.key === 'ArrowLeft') turn(-1)
        }}
        ref={box}
      >
        {big !== null && (
          <>
            <Image
              alt={pics[big].alt}
              height={pics[big].h}
              key={pics[big].src}
              quality={82}
              sizes="100vw"
              src={pics[big].src}
              width={pics[big].w}
            />
            <p>
              <button onClick={() => turn(-1)} type="button">
                Back
              </button>
              <span>{pics[big].label}</span>
              <button onClick={() => turn(1)} type="button">
                Next
              </button>
              <button onClick={() => box.current?.close()} type="button">
                Close
              </button>
            </p>
          </>
        )}
      </dialog>
    </div>
  )
}
