import type { CSSProperties } from 'react'
import type { Field } from '../types'
import { getPitchTypeLabel } from '../lib/format'
import { useLanguage } from '../context/LanguageContext'

interface PitchMediaProps {
  field: Field
  variant?: 'card' | 'hero'
}

export function PitchMedia({ field, variant = 'card' }: PitchMediaProps) {
  const { lang } = useLanguage()
  const style = { '--hue': field.hue } as CSSProperties
  const isPadel = field.pitchType === 'بادل'

  return (
    <div
      className={`pitch-media pitch-media--${variant}${isPadel ? ' pitch-media--padel' : ''}`}
      style={style}
      aria-hidden="true"
    >
      {isPadel ? (
        <svg className="pitch-media__lines" viewBox="0 0 400 240" preserveAspectRatio="none">
          <rect x="14" y="14" width="372" height="212" rx="6" className="pitch-media__glass" />
          <line x1="200" y1="14" x2="200" y2="226" className="pitch-media__net" />
          <line x1="142" y1="14" x2="142" y2="226" />
          <line x1="258" y1="14" x2="258" y2="226" />
          <line x1="14" y1="120" x2="142" y2="120" />
          <line x1="258" y1="120" x2="386" y2="120" />
          <circle cx="200" cy="120" r="4" className="pitch-media__spot" />
        </svg>
      ) : (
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
      )}
      <span className="pitch-media__badge">{getPitchTypeLabel(field.pitchType, lang)}</span>
    </div>
  )
}
