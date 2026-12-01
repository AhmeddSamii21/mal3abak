import type { CSSProperties } from 'react'
import type { Field } from '../types'

interface PitchMediaProps {
  field: Field
  variant?: 'card' | 'hero'
}

export function PitchMedia({ field, variant = 'card' }: PitchMediaProps) {
  const style = { '--hue': field.hue } as CSSProperties

  return (
    <div className={`pitch-media pitch-media--${variant}`} style={style} aria-hidden="true">
      <svg className="pitch-media__lines" viewBox="0 0 400 240" preserveAspectRatio="none">
        <rect x="14" y="14" width="372" height="212" rx="6" />
        <line x1="200" y1="14" x2="200" y2="226" />
        <circle cx="200" cy="120" r="42" />
        <circle cx="200" cy="120" r="4" className="pitch-media__spot" />
        <rect x="14" y="70" width="42" height="100" />
        <rect x="344" y="70" width="42" height="100" />
        <rect x="14" y="95" width="16" height="50" />
        <rect x="370" y="95" width="16" height="50" />
      </svg>
      <span className="pitch-media__badge">{field.pitchType}</span>
    </div>
  )
}
