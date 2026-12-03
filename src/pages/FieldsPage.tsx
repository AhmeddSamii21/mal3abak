import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cities, fields, pitchTypes } from '../data/fields'
import { FieldCard } from '../components/FieldCard'
import { useLanguage } from '../context/LanguageContext'
import { getCityLabel, getPitchTypeLabel } from '../lib/format'

type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

const sortLabels: Record<SortKey, { ar: string; en: string }> = {
  recommended: { ar: 'الأنسب', en: 'Recommended' },
  'price-asc': { ar: 'الأرخص أولًا', en: 'Price: Low to High' },
  'price-desc': { ar: 'الأغلى أولًا', en: 'Price: High to Low' },
  rating: { ar: 'الأعلى تقييمًا', en: 'Highest Rated' },
}

export function FieldsPage() {
  const { lang } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const city = searchParams.get('city') ?? ''
  const type = searchParams.get('type') ?? ''
  const query = searchParams.get('q') ?? ''
  const sortParam = searchParams.get('sort')
  const sort: SortKey =
    sortParam && sortParam in sortLabels ? (sortParam as SortKey) : 'recommended'

  function update(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    setSearchParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const needle = query.trim()
    const filtered = fields.filter((field) => {
      const matchesCity = !city || field.city === city
      const matchesType = !type || field.pitchType === type
      const matchesQuery =
        !needle ||
        `${lang === 'ar' ? field.name : field.nameEn} ${lang === 'ar' ? field.area : field.areaEn} ${lang === 'ar' ? field.city : field.cityEn} ${field.pitchType} ${lang === 'ar' ? field.description : field.descriptionEn} ${lang === 'ar' ? field.amenities.join(' ') : field.amenitiesEn.join(' ')}`
          .toLowerCase()
          .includes(needle.toLowerCase())
      return matchesCity && matchesType && matchesQuery
    })

    switch (sort) {
      case 'price-asc':
        return [...filtered].sort((a, b) => a.pricePerHour - b.pricePerHour)
      case 'price-desc':
        return [...filtered].sort((a, b) => b.pricePerHour - a.pricePerHour)
      case 'rating':
        return [...filtered].sort((a, b) => b.rating - a.rating)
      default:
        return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating)
    }
  }, [city, type, query, sort, lang])

  const hasFilters = Boolean(city || type || query || sortParam)

  return (
    <div className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">{lang === 'ar' ? 'دليل الملاعب' : 'Fields Guide'}</p>
          <h1>{lang === 'ar' ? 'كل الملاعب' : 'All Fields'}</h1>
          <p className="page-head__lead">
            {results.length} {lang === 'ar' ? 'ملعب متاح' : 'fields available'}. {lang === 'ar' ? 'استخدم الفلاتر لتوصل للملعب المناسب لفريقك وللميزانية' : 'Use filters to find the right field for your team and budget'}.
          </p>
        </header>

        <div className="filters">
          <div className="field field--grow">
            <label htmlFor="filter-q">{lang === 'ar' ? 'ابحث بالاسم أو المنطقة' : 'Search by name or area'}</label>
            <input
              id="filter-q"
              type="search"
              placeholder={lang === 'ar' ? 'مثال: التجمع، المعادي، بادل…' : 'e.g: Nasr City, Maadi, padel...'}
              value={query}
              onChange={(event) => update('q', event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="filter-city">{lang === 'ar' ? 'المدينة' : 'City'}</label>
            <select id="filter-city" value={city} onChange={(event) => update('city', event.target.value)}>
              <option value="">{lang === 'ar' ? 'كل المدن' : 'All Cities'}</option>
              {cities.map((item) => (
                <option key={item} value={item}>
                  {getCityLabel(item, lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-type">{lang === 'ar' ? 'نوع الملعب' : 'Pitch Type'}</label>
            <select id="filter-type" value={type} onChange={(event) => update('type', event.target.value)}>
              <option value="">{lang === 'ar' ? 'كل الأنواع' : 'All Types'}</option>
              {pitchTypes.map((item) => (
                <option key={item} value={item}>
                  {getPitchTypeLabel(item, lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-sort">{lang === 'ar' ? 'الترتيب' : 'Sort By'}</label>
            <select id="filter-sort" value={sort} onChange={(event) => update('sort', event.target.value)}>
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters && (
          <button type="button" className="btn btn--ghost btn--sm filters__reset" onClick={() => setSearchParams({}, { replace: true })}>
            {lang === 'ar' ? 'إزالة الفلاتر' : 'Clear Filters'}
          </button>
        )}

        {results.length > 0 ? (
          <div className="fields-grid">
            {results.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty__icon" aria-hidden="true">🔍</p>
            <h2>{lang === 'ar' ? 'مفيش نتائج مطابقة' : 'No matching results'}</h2>
            <p>{lang === 'ar' ? 'جرّب تغيّر المدينة أو نوع الملعب، أو امسح كلمة البحث.' : 'Try changing the city or pitch type, or clear your search.'}</p>
            <button type="button" className="btn btn--primary" onClick={() => setSearchParams({}, { replace: true })}>
              {lang === 'ar' ? 'عرض كل الملاعب' : 'Show all fields'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
