import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppContext, type AppActions } from './components/AppContext'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { InquirySheet } from './components/InquirySheet'
import { PrototypeBar, isEmbedded } from './components/PrototypeBar'
import { QuickView } from './components/QuickView'
import { LocaleProvider } from './i18n/LocaleContext'
import { routeKey, useHashRoute } from './lib/router'
import Collection from './pages/Collection'
import FragrancePage from './pages/FragrancePage'
import Home from './pages/Home'
import Maison from './pages/Maison'
import type { Fragrance, Route } from './types'

export default function App() {
  const route = useHashRoute()
  return (
    <LocaleProvider route={route}>
      <Site route={route} />
      {!isEmbedded && <PrototypeBar />}
    </LocaleProvider>
  )
}

function Site({ route }: { route: Route }) {
  const [inquiry, setInquiry] = useState<{ open: boolean; fragrance?: Fragrance }>({ open: false })
  const [quickView, setQuickView] = useState<Fragrance | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const key = routeKey(route)

  // A new page starts at the top. Language switches keep the scroll position (same key).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setQuickView(null)
  }, [key])

  const toast = useCallback((message: string) => {
    setToastMessage(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastMessage(null), 2400)
  }, [])

  const actions = useMemo<AppActions>(
    () => ({
      openInquiry: (fragrance) => setInquiry({ open: true, fragrance }),
      openQuickView: (fragrance) => setQuickView(fragrance),
      toast,
    }),
    [toast],
  )

  return (
    <AppContext.Provider value={actions}>
      <div className="site">
        <Header route={route} />
        <main key={key} className="page" id="main">
          {route.page === 'home' && <Home />}
          {route.page === 'collection' && <Collection />}
          {route.page === 'fragrance' && <FragrancePage slug={route.slug} />}
          {route.page === 'maison' && <Maison />}
        </main>
        <Footer />
        <QuickView fragrance={quickView} onClose={() => setQuickView(null)} />
        <InquirySheet
          open={inquiry.open}
          fragrance={inquiry.fragrance}
          onClose={() => setInquiry((s) => ({ ...s, open: false }))}
        />
        <div className={`toast ${toastMessage ? 'is-on' : ''}`} role="status" aria-live="polite">
          {toastMessage}
        </div>
      </div>
    </AppContext.Provider>
  )
}
