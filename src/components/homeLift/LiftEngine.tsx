'use client'

import { useEffect } from 'react'

import type { House } from './rooms'

/** Fixed versions with a checksum, so a changed file would not run. */
const THREE_JS = {
  src: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  integrity:
    'sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKXnVYdf3hU4JjM8uEhxf9nD1/ey98U3t2vZ0qQ==',
}
const LENIS_JS = {
  src: 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js',
  integrity: 'sha384-B2WBjDzEjJpYvhmi2UyEn7rektqkf5suS6sNoyyrf0EBAwBHdkiXxIlU0V5Ru2ed',
}
type LenisApi = {
  raf: (t: number) => void
  scrollTo: (to: number, o?: { duration?: number }) => void
  destroy: () => void
}

const scripts = new Map<string, Promise<void>>()
const loadScript = ({ src, integrity }: { src: string; integrity: string }) => {
  let p = scripts.get(src)
  if (!p) {
    p = new Promise<void>((ok, no) => {
      const s = document.createElement('script')
      Object.assign(s, { src, integrity, crossOrigin: 'anonymous', async: true })
      s.onload = () => ok()
      s.onerror = () => {
        scripts.delete(src)
        no(new Error(`${src} could not be loaded`))
      }
      document.head.append(s)
    })
    scripts.set(src, p)
  }
  return p
}

/** Pushpo: moves the lift and draws the floor that is on the screen (rooms.js). */
export const LiftEngine: React.FC = () => {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.pl')
    const holder = root?.querySelector<HTMLElement>('.pl-house')
    if (!root || !holder) return
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
    const phone = matchMedia('(max-width: 1240px), (max-aspect-ratio: 3/2)')
    const stop = new AbortController()
    const { signal } = stop
    const floors = [...root.querySelectorAll<HTMLElement>('[data-room]')]
    const buttons = [...root.querySelectorAll<HTMLAnchorElement>('[data-lift]')]
    const car = root.querySelector<HTMLElement>('.pl-car')
    const sign = root.querySelector<HTMLElement>('[data-sign]')
    let lenis: LenisApi | null = null
    let house: House | null = null
    let canvas: HTMLCanvasElement | null = null
    let raf = 0
    let now = -1
    let width = 0
    let height = 0

    if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches)
      loadScript(LENIS_JS)
        .then(() => {
          const L = (window as unknown as { Lenis?: new (o: object) => LenisApi }).Lenis
          if (!signal.aborted && L) lenis = new L({ lerp: 0.1, smoothWheel: true })
        })
        .catch(() => undefined) // normal scrolling stays

    window.addEventListener(
      'click',
      (e) => {
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
        const link = (e.target as Element | null)?.closest?.('a[data-lift]')
        const target = link && document.getElementById(link.getAttribute('href')!.slice(1))
        if (!target) return
        e.preventDefault()
        const y = target.getBoundingClientRect().top + window.scrollY
        if (lenis) lenis.scrollTo(y, { duration: 1.5 })
        else window.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' })
      },
      { signal },
    )

    const size = () => {
      const w = window.innerWidth
      const h = holder.clientHeight
      if (w === width && Math.abs(h - height) < 2) return
      width = w
      height = h
      house?.size(w, h)
    }
    window.addEventListener('resize', size, { signal })
    if (matchMedia('(hover:hover)').matches)
      window.addEventListener(
        'pointermove',
        (e) => house?.point((e.clientX / width) * 2 - 1, (e.clientY / height) * 2 - 1),
        { signal, passive: true },
      )

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (document.hidden) return
      lenis?.raf(t)
      const vh = height
      const small = phone.matches
      const rects = floors.map((f) => f.getBoundingClientRect())
      // The floor in the middle of the screen
      let at = 0
      rects.forEach((r, i) => {
        if (r.top < vh * 0.5) at = i
      })
      if (at !== now) {
        now = at
        buttons.forEach((b, i) =>
          i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'),
        )
        if (sign) sign.textContent = floors[at].dataset.floor || ''
      }
      if (car) {
        const r = rects[at]
        const part = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height))
        const y = Math.min(floors.length - 1, Math.max(0, at + part - 0.5))
        car.style.transform = `translateY(${(y * 100).toFixed(2)}%)`
      }
      if (house) {
        const stage = small ? Math.round(vh * 0.54) : vh
        // On a computer the floor stays while its text is read; on a phone it is above the text
        const tops = rects.map((r) =>
          small ? r.top : r.top > 0 ? r.top : Math.min(0, r.bottom - vh),
        )
        house.set(tops, stage, calm ? 1 : t / 1000)
      }
    }
    size()
    raf = requestAnimationFrame(frame)

    const start = async () => {
      try {
        if (!document.createElement('canvas').getContext('webgl2')) return
        await loadScript(THREE_JS)
        const { buildHouse } = await import('./rooms')
        if (signal.aborted) return
        const c = document.createElement('canvas')
        holder.append(c)
        canvas = c
        const h = buildHouse(
          c,
          floors.map((f) => f.dataset.room || 'living'),
          window.innerWidth < 900,
        )
        h.size(width, height)
        house = h
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('live')))
      } catch (e) {
        console.error('The 3D building could not start; the plain page stays.', e)
        canvas?.remove()
      }
    }
    void document.fonts.ready.then(() => void start())

    return () => {
      stop.abort()
      cancelAnimationFrame(raf)
      lenis?.destroy()
      house?.destroy()
      canvas?.remove()
      root.classList.remove('live')
    }
  }, [])
  return null
}
