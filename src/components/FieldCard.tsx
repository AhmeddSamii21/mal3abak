import { Link } from 'react-router-dom'
import type { Field } from '../types'
import { formatEGP, getAmenityIcon } from '../lib/format'
import { PitchMedia } from './PitchMedia'
import { useLanguage } from '../context/LanguageContext'

export function FieldCard({ field }: { field: Field }) {
  const { lang } = useLanguage()
  
  return (
    <article className="field-card">
      <Link to={`/fields/${field.id}`} className="field-card__media-link" tabIndex={-1}>
        <PitchMedia field={field} />
      </Link>
      <div className="field-card__body">
        <div className="field-card__heading">
          <h3 className="field-card__title">
            <Link to={`/fields/${field.id}`}>{lang === 'ar' ? field.name : field.nameEn}</Link>
          </h3>
          <span className="rating" aria-label={`${lang === 'ar' ? 'التقييم' : 'Rating'} ${field.rating} ${lang === 'ar' ? 'من' : 'out of'} 5`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.6l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z" />
            </svg>
            {field.rating.toFixed(1)}
          </span>
        </div>
        <p className="field-card__meta">
          {lang === 'ar' ? `${field.area} · ${field.city}` : `${field.areaEn} · ${field.cityEn}`}
        </p>
        <ul className="field-card__tags">
          {field.amenities.slice(0, 3).map((amenity) => (
            <li key={amenity}>
              {getAmenityIcon(amenity)}
              <span>{lang === 'ar' ? amenity : field.amenitiesEn[field.amenities.indexOf(amenity)]}</span>
            </li>
          ))}
        </ul>
        <div className="field-card__footer">
          <p className="price">
            {formatEGP(field.pricePerHour, lang)}
            <span>{lang === 'ar' ? '/ ساعة' : '/ hour'}</span>
          </p>
          <Link to={`/fields/${field.id}`} className="btn btn--primary btn--sm">
            {lang === 'ar' ? 'احجز الآن' : 'Book Now'}
          </Link>
        </div>
      </div>
    </article>
  )
}
