import React from 'react'

import { cn } from '@/utilities/ui'

/*
 * Pushpo: brand logo — Pushpo Homes (new logo, 2026-12).
 * Blocky dark-green "PUSHPO" with a lime roof, chimney and four-pane window over the H,
 * and lime "HOMES" under it. Traced from the owner's logo file (1600 × 504).
 * A static copy for other uses is in public/brand/pushpo-logo.svg.
 */

export const PUSHPO_GREEN = '#0d5f51'
export const PUSHPO_LIME = '#8cc540'
/** Kept names so older imports still work. */
export const PUSHPO_NAVY = PUSHPO_GREEN
export const PUSHPO_RED = PUSHPO_LIME

/* Letter shapes in the logo's own grid (x 30–1570, y 6–498) */
const P = (dx: number) =>
  `M${38 + dx} 138 H${187 + dx} C${230 + dx} 138 ${264 + dx} 165 ${264 + dx} 213 C${264 + dx} 262 ${230 + dx} 290 ${187 + dx} 290 H${90 + dx} V343 H${38 + dx} V240 H${187 + dx} C${203 + dx} 240 ${213 + dx} 230 ${213 + dx} 214 C${213 + dx} 199 ${203 + dx} 190 ${187 + dx} 190 H${90 + dx} Z`
const U =
  'M295 135 H347 V250 C347 280 360 292 410 292 C460 292 472 280 472 250 V186 L523 135 V250 C523 315 490 343 410 343 C330 343 295 315 295 250 Z'
const S =
  'M770 138 L718 190 H620 C612 190 606 196 606 204 C606 213 612 219 620 219 H715 C760 219 780 240 780 276 C780 315 755 343 715 343 H523 L575 292 H713 C725 292 732 286 732 276 C732 266 725 260 713 260 H620 C580 260 553 237 553 199 C553 163 580 138 620 138 Z'
const H = 'M810 138 H862 V214 H966 V138 H1018 V343 H966 V266 H862 V343 H810 Z'
const O =
  'M1405 138 H1460 C1520 138 1562 185 1562 240 C1562 297 1520 343 1460 343 H1405 C1345 343 1303 297 1303 240 C1303 185 1345 138 1405 138 Z M1405 190 C1375 190 1355 212 1355 240 C1355 270 1375 292 1405 292 H1460 C1490 292 1510 270 1510 240 C1510 212 1490 190 1460 190 Z'
const ROOF = 'M765 158 L912 12 L972 72 V46 H1000 V100 L1057 157 L912 63 Z'
const WINDOWS = [
  [892, 121],
  [919, 121],
  [892, 148],
  [919, 148],
]

type LogoProps = {
  className?: string
  /** Height in pixels (width follows). */
  height?: number
  /** "light" = white "PUSHPO", for dark backgrounds. */
  variant?: 'color' | 'light'
  /** Kept for older calls; the new logo has no tagline. */
  hideTagline?: boolean
}

export const PushpoLogo: React.FC<LogoProps> = ({ className, height = 56, variant = 'color' }) => {
  const words = variant === 'light' ? '#ffffff' : PUSHPO_GREEN
  const W = 1540
  const Hh = 492
  return (
    <svg
      aria-label="Pushpo Homes"
      className={cn('block shrink-0', className)}
      height={height}
      role="img"
      viewBox={`30 6 ${W} ${Hh}`}
      width={Math.round((height * W) / Hh)}
    >
      <path d={ROOF} fill={PUSHPO_LIME} />
      {WINDOWS.map(([x, y]) => (
        <rect fill={PUSHPO_LIME} height="18" key={`${x}-${y}`} width="18" x={x} y={y} />
      ))}
      <g fill={words}>
        <path d={P(0)} />
        <path d={U} />
        <path d={S} />
        <path d={H} />
        <path d={P(1010)} />
        <path d={O} fillRule="evenodd" />
      </g>
      <text
        fill={PUSHPO_LIME}
        fontSize="152"
        fontWeight="500"
        lengthAdjust="spacing"
        style={{ fontFamily: "var(--font-manrope), 'Manrope', Arial, sans-serif" }}
        textLength="752"
        x="810"
        y="489"
      >
        HOMES
      </text>
    </svg>
  )
}

type MarkProps = {
  size?: number
  /** Background of the rounded square. */
  bg?: string
  /** Colour of the window panes. */
  windowColor?: string
}

/** Square icon: lime roof + chimney over the four-pane window (admin, favicon, small places). */
export const PushpoMark: React.FC<MarkProps> = ({
  size = 42,
  bg = PUSHPO_GREEN,
  windowColor = PUSHPO_LIME,
}) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 48 48" width={size}>
    <rect fill={bg} height="48" rx="12" width="48" />
    <path d="M7 29 L24 12 L31 19 V15 H34.5 V22.5 L41 29 L24 18 Z" fill={PUSHPO_LIME} />
    <rect fill={windowColor} height="4.6" width="4.6" x="19.2" y="25" />
    <rect fill={windowColor} height="4.6" width="4.6" x="24.6" y="25" />
    <rect fill={windowColor} height="4.6" width="4.6" x="19.2" y="30.4" />
    <rect fill={windowColor} height="4.6" width="4.6" x="24.6" y="30.4" />
  </svg>
)
