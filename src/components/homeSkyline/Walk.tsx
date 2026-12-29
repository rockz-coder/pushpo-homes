'use client'

import React, { useEffect, useRef, useState } from 'react'

/** The short film: it grows to the full width while the page moves, without sound. */
export const Walk: React.FC<{ src: string; poster: string; children: React.ReactNode }> = ({
  src,
  poster,
  children,
}) => {
  const box = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const wanted = useRef(true)

  useEffect(() => {
    const el = box.current!
    const v = film.current!
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    if (still) wanted.current = false
    let raf = 0
    const size = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85)))
      el.style.setProperty('--open', still ? '1' : k.toFixed(3))
    }
    const f = () => {
      if (!raf) raf = requestAnimationFrame(size)
    }
    size()
    addEventListener('scroll', f, { passive: true })
    addEventListener('resize', f)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause()
        else if (wanted.current) v.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      removeEventListener('scroll', f)
      removeEventListener('resize', f)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <div className="sk-walk" ref={box}>
      <div className="sk-walk-in">
        <video
          aria-label="Film of Pushpo City: the drive, the entrance and the lounge"
          loop
          muted
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          playsInline
          poster={poster}
          preload="none"
          ref={film}
          src={src}
        />
        <div className="sk-walk-t">
          {children}
          <button
            className="sk-play"
            onClick={() => {
              const v = film.current!
              wanted.current = v.paused
              if (v.paused) v.play().catch(() => {})
              else v.pause()
            }}
            type="button"
          >
            <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18">
              <path
                d={playing ? 'M4 2h3.6v14H4zM10.4 2H14v14h-3.6z' : 'M4 1.5 16 9 4 16.5z'}
                fill="currentColor"
              />
            </svg>
            {playing ? 'Pause' : 'Play the film'}
          </button>
        </div>
      </div>
    </div>
  )
}
