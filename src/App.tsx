import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { BookingsProvider } from './context/BookingsContext'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { useLanguage } from './context/LanguageContext'
import { HomePage } from './pages/HomePage'
import { FieldsPage } from './pages/FieldsPage'
import { FieldDetailsPage } from './pages/FieldDetailsPage'
import { BookingsPage } from './pages/BookingsPage'
import { FootballLandingPage } from './pages/FootballLandingPage'
import { FootballListingPage } from './pages/FootballListingPage'
import { PadelListingPage } from './pages/PadelListingPage'
import { NotFoundPage } from './pages/NotFoundPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

function DocumentTitle() {
  const { lang } = useLanguage()
  const { pathname } = useLocation()

  useEffect(() => {
    document.title =
      lang === 'ar'
        ? 'ملعبك | احجز ملعبك في ثوانٍ'
        : 'Mal3abak | Book your field in seconds'
  }, [lang, pathname])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BookingsProvider>
          <HashRouter>
            <ScrollToTop />
            <DocumentTitle />
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/football" element={<FootballLandingPage />} />
                <Route path="/football/:type" element={<FootballListingPage />} />
                <Route path="/padel" element={<PadelListingPage />} />
                <Route path="/fields" element={<FieldsPage />} />
                <Route path="/fields/:fieldId" element={<FieldDetailsPage />} />
                <Route path="/bookings" element={<BookingsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Layout>
          </HashRouter>
        </BookingsProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
