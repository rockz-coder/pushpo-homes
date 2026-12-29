'use client'

import React from 'react'

import { NOON, type useSun } from './useSun'

/** The arc with the sun that the visitor can move, and the button "See it at night". */
export const SunArc: React.FC<{ sun: ReturnType<typeof useSun> }> = ({ sun }) => (
  <div className="sk-sun">
    <svg aria-hidden="true" viewBox="0 0 200 104">
      <path d="M8 98A92 88 0 0 1 192 98" fill="none" pathLength={100} />
    </svg>
    <i aria-hidden="true" />
    <input
      aria-label="Time of the day"
      aria-valuetext={sun.label}
      defaultValue={NOON * 100}
      max={100}
      min={0}
      onChange={(e) => sun.hold(Number(e.target.value) / 100)}
      type="range"
    />
    <button onClick={sun.turn} type="button">
      {sun.label === 'Night' || sun.label === 'Sunset' ? 'Back to day' : 'See it at night'}
    </button>
  </div>
)
