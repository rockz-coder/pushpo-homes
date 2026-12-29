'use client'

import { type RefObject, useEffect, useRef, useState } from 'react'

import { makeSky } from './sky'

/*
 * Pushpo: the sun of a scene. It paints the sky (sky.ts) and tells the CSS of the scene how much the
 * windows are lit (--lit), how dark it is (--dark) and how warm (--warm). 0 = first light, 1 = night.
 */
export const NOON = 0.4
export const HOURS = { morning: 0.1, day: NOON, sunset: 0.7, night: 1 }

const step = (a: number, b: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return k * k * (3 - 2 * k)
}
const word = (t: number) =>
  t < 0.16 ? 'Early morning' : t < 0.55 ? 'Day' : t < 0.8 ? 'Sunset' : 'Night'

const makeSun = (el: HTMLElement, canvas: HTMLCanvasElement, tell: (label: string) => void) => {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches
  const sky = makeSky(canvas, still)
  const range = el.querySelector<HTMLInputElement>('.sk-sun input')
  let now = 0
  let anim = 0
  const paint = (t: number) => {
    now = t
    const lit = step(0.7, 0.86, t)
    const warm = Math.max(
      step(0.42, 0.68, t) * (1 - step(0.78, 0.92, t)),
      0.6 * (1 - step(0, 0.2, t)),
    )
    el.style.setProperty('--lit', lit.toFixed(3))
    el.style.setProperty('--dark', step(0.55, 0.95, t).toFixed(3))
    el.style.setProperty('--warm', warm.toFixed(3))
    const a = Math.PI * (1 - t)
    el.style.setProperty('--kx', `${(50 + 46 * Math.cos(a)).toFixed(2)}%`)
    el.style.setProperty('--ky', `${(94 - 84 * Math.sin(a)).toFixed(2)}%`)
    el.dataset.night = String(t > 0.57)
    el.dataset.moon = String(t > 0.84)
    tell(word(t))
    if (range) range.value = String(Math.round(t * 100))
    sky?.set(t)
  }
  const travel = (goal: number, ms: number) => {
    cancelAnimationFrame(anim)
    const start = now
    const t0 = performance.now()
    const run = (n: number) => {
      const k = Math.min(1, Math.max(0, (n - t0) / ms))
      paint(start + (goal - start) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2))
      if (k < 1) anim = requestAnimationFrame(run)
    }
    anim = requestAnimationFrame(run)
  }
  const io = new IntersectionObserver(([e]) => sky?.run(e.isIntersecting))
  io.observe(el)
  return {
    still,
    paint,
    travel,
    hold: (t: number) => {
      cancelAnimationFrame(anim)
      paint(t)
    },
    turn: () => travel(now > 0.57 ? NOON : 1, still ? 1 : 2200),
    dispose: () => {
      cancelAnimationFrame(anim)
      io.disconnect()
      sky?.dispose()
    },
  }
}

/** The scene opens at the hour `from` and goes to `to`. */
export const useSun = (
  root: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  from: number,
  to: number,
  ms: number,
) => {
  const sun = useRef<ReturnType<typeof makeSun> | null>(null)
  const [label, setLabel] = useState(() => word(to))

  useEffect(() => {
    const el = root.current
    if (!el || !canvas.current) return
    const s = makeSun(el, canvas.current, setLabel)
    sun.current = s
    if (s.still || from === to) s.paint(to)
    else {
      s.paint(from)
      el.classList.add('wake')
      s.travel(to, ms)
    }
    return s.dispose
  }, [root, canvas, from, to, ms])

  return {
    label,
    /** somebody holds the sun */
    hold: (t: number) => sun.current?.hold(t),
    /** the button "See it at night" */
    turn: () => sun.current?.turn(),
  }
}
