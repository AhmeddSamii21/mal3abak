import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'

const navItems = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/fields', label: 'الملاعب', end: false },
  { to: '/bookings', label: 'حجوزاتي', end: true },
]

const currentYear = new Date().getFullYear()

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        تخطَّ إلى المحتوى
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="ملعبك — الصفحة الرئيسية">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="11" />
                <path d="M16 5v22M5 16h22" />
              </svg>
            </span>
            <span className="brand__text">
              ملعبك
              <small>احجز والعب</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="التنقل الرئيسي">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/fields" className="btn btn--primary btn--sm site-header__cta">
            احجز ملعبك
          </Link>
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
              <span className="brand__text">ملعبك</span>
            </Link>
            <p className="site-footer__about">
              منصة بسيطة لحجز ملاعب كرة القدم وكورتات البادل في مصر: اختار الملعب والوقت، وادفع عند
              الوصول.
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__title">روابط سريعة</h2>
            <Link to="/fields">كل الملاعب</Link>
            <Link to="/bookings">حجوزاتي</Link>
            <Link to="/fields?type=خماسي">ملاعب خماسية</Link>
            <Link to="/fields?type=سباعي">ملاعب سباعية</Link>
            <Link to="/fields?type=بادل">كورتات بادل</Link>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__title">تواصل معنا</h2>
            <a href="tel:+201000000000" dir="ltr">
              0100 000 0000
            </a>
            <a href="mailto:hello@mal3abak.app">hello@mal3abak.app</a>
            <span>القاهرة، مصر</span>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>© {currentYear} ملعبك. جميع الحقوق محفوظة.</p>
          <p>صُنع بحب لمحبي الكرة ⚽</p>
        </div>
      </footer>
    </div>
  )
}
