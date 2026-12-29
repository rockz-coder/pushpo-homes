'use client'

import { useSyncExternalStore } from 'react'

/** Pushpo: the flat the visitor is looking at. The buildings, the plans and the form share it. */
type State = { project: number; flat: number; asked: string }
let state: State = { project: 0, flat: 0, asked: '' }
const start = state
const subs = new Set<() => void>()

export const setChoice = (next: Partial<State>) => {
  state = { ...state, ...next }
  subs.forEach((f) => f())
}
export const useChoice = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => state,
    () => start,
  )
export const goTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
  })
