import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'
import { t } from '../lib/translations'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const currentYear = new Date().getFullYear()

export function Layout({ children }: { children: ReactNode }) {
  const { lang, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label={lang === 'ar' ? 'ملعبك — الصفحة الرئيسية' : 'Mal3abak — Home'}>
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="11" />
                <path d="M16 5v22M5 16h22" />
              </svg>
            </span>
            <span className="brand__text">
              {t(lang, 'brand.name')}
              <small>{t(lang, 'brand.tagline')}</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
            >
              {t(lang, 'nav.home')}
            </NavLink>
            <NavLink
              to="/fields"
              className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
            >
              {t(lang, 'nav.fields')}
            </NavLink>
            <NavLink
              to="/bookings"
              end
              className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
            >
              {t(lang, 'nav.bookings')}
            </NavLink>
          </nav>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              onClick={toggleTheme}
              className="btn btn--ghost btn--sm"
              aria-label={theme === 'dark' ? (lang === 'ar' ? 'الوضع الفاتح' : 'Light mode') : (lang === 'ar' ? 'الوضع الداكن' : 'Dark mode')}
              style={{
                border: '1px solid var(--line-strong)',
                borderRadius: '999px',
                padding: '0.5rem 0.85rem',
                background: 'rgba(255, 255, 255, 0.02)',
                color: 'var(--text)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.85rem',
                fontWeight: '600',
              }}
            >
              {theme === 'dark' ? (lang === 'ar' ? '☀️ وضع فاتح' : '☀️ Light') : (lang === 'ar' ? '🌙 وضع داكن' : '🌙 Dark')}
            </button>

            <button
              onClick={toggleLanguage}
              className="btn btn--ghost btn--sm"
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              style={{
                border: '1px solid var(--line-strong)',
                borderRadius: '999px',
                padding: '0.5rem 0.85rem',
                background: 'rgba(255, 255, 255, 0.02)',
                color: 'var(--text)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.85rem',
                fontWeight: '600',
              }}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <Link to="/fields" className="btn btn--primary btn--sm site-header__cta">
              {t(lang, 'cta')}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <Link to="/" className="brand brand--footer">
              <span className="brand__mark" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="11" />
                  <path d="M16 5v22M5 16h22" />
                </svg>
              </span>
              <span className="brand__text">{t(lang, 'brand.name')}</span>
            </Link>
            <p className="site-footer__about">
              {lang === 'ar'
                ? 'منصة بسيطة لحجز ملاعب كرة القدم وكورتات البادل في مصر: اختار الملعب والوقت، وادفع عند الوصول.'
                : 'A simple platform to book football fields and padel courts in Egypt: choose the field and time, and pay on arrival.'}
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__title">{lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}</h2>
            <Link to="/fields">{lang === 'ar' ? 'كل الملاعب' : 'All Fields'}</Link>
            <Link to="/bookings">{lang === 'ar' ? 'حجوزاتي' : 'My Bookings'}</Link>
            <Link to="/football">{lang === 'ar' ? 'ملاعب خماسية' : 'Five-a-side'}</Link>
            <Link to="/padel">{lang === 'ar' ? 'كورتات بادل' : 'Padel Courts'}</Link>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__title">{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</h2>
            <a href="tel:+201000000000" dir="ltr">
              0100 000 0000
            </a>
            <a href="mailto:hello@mal3abak.app">hello@mal3abak.app</a>
            <span>{lang === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>© {currentYear} {t(lang, 'brand.name')}. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          <p>{lang === 'ar' ? 'صُنع بحب لمحبي الكرة ⚽' : 'Made with love for football lovers ⚽'}</p>
        </div>
      </footer>
    </div>
  )
}
