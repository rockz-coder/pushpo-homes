import React from 'react'

import { cn } from '@/utilities/ui'

/*
 * Pushpo: brand logo — Pushpo Homes Ltd. "The Art of Living".
 * Redrawn in code from the shop sign: red roof with chimney and gable window,
 * red window frame, navy "PUSHPO / HOMES LTD." and a red serif tagline.
 * A static copy for other uses is in public/brand/pushpo-logo.svg.
 */

export const PUSHPO_NAVY = '#1f2a6b'
export const PUSHPO_RED = '#d7313b'
/** Lighter red that reads well on dark navy. */
const RED_ON_DARK = '#ec5a62'

const DISPLAY = "var(--font-bricolage), 'Bricolage Grotesque', 'Arial Black', Arial, sans-serif"
const SERIF = "Georgia, 'Times New Roman', serif"

type LogoProps = {
  className?: string
  /** Height in pixels (width follows). */
  height?: number
  /** "light" = white words, for dark backgrounds. */
  variant?: 'color' | 'light'
  /** Hide "The Art of Living" (small sizes). */
  hideTagline?: boolean
}

export const PushpoLogo: React.FC<LogoProps> = ({
  className,
  height = 56,
  variant = 'color',
  hideTagline = false,
}) => {
  const light = variant === 'light'
  const words = light ? '#ffffff' : PUSHPO_NAVY
  const red = light ? RED_ON_DARK : PUSHPO_RED
  const vbHeight = hideTagline ? 118 : 138
  return (
    <svg
      aria-label="Pushpo Homes Ltd. — The Art of Living"
      className={cn('block shrink-0', className)}
      height={height}
      role="img"
      viewBox={`0 0 264 ${vbHeight}`}
      width={Math.round((height * 264) / vbHeight)}
    >
      <path
        d="M60 52 L142 12 L240 56"
        fill="none"
        stroke={red}
        strokeLinecap="square"
        strokeWidth="7"
      />
      <path d="M189 34 V14 H202 V40" fill="none" stroke={red} strokeWidth="6" />
      <rect fill={red} height="14" width="14" x="135" y="27" />
      <path d="M142 27 V41 M135 34 H149" stroke={light ? '#121a4d' : '#ffffff'} strokeWidth="2" />
      <rect fill="none" height="54" stroke={red} strokeWidth="6" width="40" x="12" y="58" />
      <path d="M32 58 V112 M12 80 H52" stroke={red} strokeWidth="5" />
      <text
        fill={words}
        fontSize="33"
        fontWeight="800"
        lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: DISPLAY }}
        textLength="186"
        x="62"
        y="86"
      >
        PUSHPO
      </text>
      <text
        fill={words}
        fontSize="24"
        fontWeight="800"
        lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: DISPLAY }}
        textLength="186"
        x="62"
        y="112"
      >
        HOMES LTD.
      </text>
      {!hideTagline && (
        <text
          fill={red}
          fontSize="17"
          lengthAdjust="spacingAndGlyphs"
          style={{ fontFamily: SERIF }}
          textLength="160"
          x="63"
          y="130"
        >
          The Art of Living
        </text>
      )}
    </svg>
  )
}

type MarkProps = {
  size?: number
  /** Background of the rounded square. */
  bg?: string
  /** Colour of the window (navy on light squares, white on dark ones). */
  windowColor?: string
}

/** Square icon: roof + chimney over a window (admin, favicon, small places). */
export const PushpoMark: React.FC<MarkProps> = ({
  size = 42,
  bg = '#ffffff',
  windowColor = PUSHPO_NAVY,
}) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 48 48" width={size}>
    <rect fill={bg} height="48" rx="12" width="48" />
    <path d="M8 24 L24 10.5 L40 24" fill="none" stroke={PUSHPO_RED} strokeLinecap="square" strokeWidth="4.2" />
    <path d="M31.5 16.5 V10 H36 V20.5" fill="none" stroke={PUSHPO_RED} strokeWidth="3.2" />
    <rect fill="none" height="14" stroke={windowColor} strokeWidth="3" width="15" x="16.5" y="24.5" />
    <path d="M24 24.5 V38.5 M16.5 30.5 H31.5" stroke={windowColor} strokeWidth="2.4" />
  </svg>
)
