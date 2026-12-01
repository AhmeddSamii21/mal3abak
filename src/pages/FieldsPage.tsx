import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cities, fields, pitchTypes } from '../data/fields'
import { FieldCard } from '../components/FieldCard'

type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

const sortLabels: Record<SortKey, string> = {
  recommended: 'الأنسب',
  'price-asc': 'الأرخص أولًا',
  'price-desc': 'الأغلى أولًا',
  rating: 'الأعلى تقييمًا',
}

export function FieldsPage() {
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
        `${field.name} ${field.area} ${field.city} ${field.pitchType} ${field.description} ${field.amenities.join(' ')}`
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
  }, [city, type, query, sort])

  const hasFilters = Boolean(city || type || query || sortParam)

  return (
    <div className="section">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">دليل الملاعب</p>
          <h1>كل الملاعب</h1>
          <p className="page-head__lead">
            {results.length} ملعب متاح. استخدم الفلاتر لتوصل للملعب المناسب لفريقك وللميزانية.
          </p>
        </header>

        <div className="filters">
          <div className="field field--grow">
            <label htmlFor="filter-q">ابحث بالاسم أو المنطقة</label>
            <input
              id="filter-q"
              type="search"
              placeholder="مثال: التجمع، المعادي، بادل…"
              value={query}
              onChange={(event) => update('q', event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="filter-city">المدينة</label>
            <select id="filter-city" value={city} onChange={(event) => update('city', event.target.value)}>
              <option value="">كل المدن</option>
              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-type">نوع الملعب</label>
            <select id="filter-type" value={type} onChange={(event) => update('type', event.target.value)}>
              <option value="">كل الأنواع</option>
              {pitchTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-sort">الترتيب</label>
            <select id="filter-sort" value={sort} onChange={(event) => update('sort', event.target.value)}>
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters && (
          <button type="button" className="btn btn--ghost btn--sm filters__reset" onClick={() => setSearchParams({}, { replace: true })}>
            إزالة الفلاتر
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
            <h2>مفيش نتائج مطابقة</h2>
            <p>جرّب تغيّر المدينة أو نوع الملعب، أو امسح كلمة البحث.</p>
            <button type="button" className="btn btn--primary" onClick={() => setSearchParams({}, { replace: true })}>
              عرض كل الملاعب
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
