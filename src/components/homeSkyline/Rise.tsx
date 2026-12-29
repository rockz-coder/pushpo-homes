'use client'

import { useEffect } from 'react'

/** Parts with data-rise come up when they are reached. Without JavaScript everything simply stands there. */
export const Rise: React.FC = () => {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const all = [...document.querySelectorAll<HTMLElement>('.sk [data-rise]')].filter(
      (el) => el.getBoundingClientRect().top > innerHeight * 0.95,
    )
    const io = new IntersectionObserver(
      (list) => {
        let i = 0
        for (const e of list) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          io.unobserve(el)
          el.style.transitionDelay = `${Math.min(i++, 5) * 80}ms`
          el.classList.add('up')
        }
      },
      { rootMargin: '0px 0px -9% 0px' },
    )
    for (const el of all) {
      el.classList.add('sk-rise')
      io.observe(el)
    }
    return () => {
      io.disconnect()
      all.forEach((el) => el.classList.remove('sk-rise', 'up'))
    }
  }, [])
  return null
}
