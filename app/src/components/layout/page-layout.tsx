import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './header'
import { Footer } from './footer'

export function PageLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
