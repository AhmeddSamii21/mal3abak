import { Link } from 'react-router-dom'
import type { Field } from '../types'
import { formatEGP } from '../lib/format'
import { PitchMedia } from './PitchMedia'

export function FieldCard({ field }: { field: Field }) {
  return (
    <article className="field-card">
      <Link to={`/fields/${field.id}`} className="field-card__media-link" tabIndex={-1}>
        <PitchMedia field={field} />
      </Link>
      <div className="field-card__body">
        <div className="field-card__heading">
          <h3 className="field-card__title">
            <Link to={`/fields/${field.id}`}>{field.name}</Link>
          </h3>
          <span className="rating" aria-label={`التقييم ${field.rating} من 5`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.6l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z" />
            </svg>
            {field.rating.toFixed(1)}
          </span>
        </div>
        <p className="field-card__meta">
          {field.area} · {field.city}
        </p>
        <ul className="field-card__tags">
          {field.amenities.slice(0, 3).map((amenity) => (
            <li key={amenity}>{amenity}</li>
          ))}
        </ul>
        <div className="field-card__footer">
          <p className="price">
            {formatEGP(field.pricePerHour)}
            <span>/ ساعة</span>
          </p>
          <Link to={`/fields/${field.id}`} className="btn btn--primary btn--sm">
            احجز الآن
          </Link>
        </div>
      </div>
    </article>
  )
}
