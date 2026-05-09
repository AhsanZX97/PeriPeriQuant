import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '@/assets/logo.png'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import { SendCvDialog } from '@/components/cv/send-cv-dialog'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-200',
        scrolled
          ? 'border-b-2 border-brand-ink bg-brand-cream/95 backdrop-blur'
          : 'border-b-2 border-transparent bg-brand-cream/80 backdrop-blur',
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label={siteConfig.name}
        >
          <img
            src={logo}
            alt={siteConfig.name}
            className="h-10 w-auto md:h-12 transition-transform group-hover:-rotate-3"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wide transition-colors',
                  isActive
                    ? 'bg-brand-ink text-brand-yellow'
                    : 'text-brand-ink hover:bg-brand-yellow/40',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <SendCvDialog buttonLabel="Send CV" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-brand-ink bg-white shadow-chunky-sm hover:bg-brand-yellow"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t-2 border-brand-ink bg-brand-cream">
          <div className="container flex flex-col gap-1 py-4">
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl border-2 border-transparent px-4 py-3 text-base font-bold uppercase tracking-wide transition-colors',
                    isActive
                      ? 'border-brand-ink bg-brand-ink text-brand-yellow'
                      : 'text-brand-ink hover:bg-brand-yellow/40',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3" onClick={closeMenu}>
              <SendCvDialog className="w-full" buttonLabel="Send CV" />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
