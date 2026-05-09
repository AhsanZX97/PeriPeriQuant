import { Link } from 'react-router-dom'
import logo from '@/assets/logo.png'
import { siteConfig } from '@/config/site'
import { DiscordButton } from '@/components/discord-button'

export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-brand-ink bg-brand-ink text-brand-cream">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <img
              src={logo}
              alt={siteConfig.name}
              className="h-14 w-auto rounded-xl bg-white p-2"
            />
            <p className="max-w-xs text-sm text-brand-cream/80">
              {siteConfig.tagline}
            </p>
            <DiscordButton variant="yellow" size="md" />
          </div>

          <div className="space-y-3">
            <p className="font-display text-sm uppercase tracking-widest text-brand-yellow">
              Explore
            </p>
            <ul className="space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-semibold uppercase tracking-wide text-brand-cream/80 hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/legal-ish"
                  className="font-semibold uppercase tracking-wide text-brand-cream/80 hover:text-brand-yellow"
                >
                  Legal-ish
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-display text-sm uppercase tracking-widest text-brand-yellow">
              Reach us
            </p>
            <ul className="space-y-2 text-sm text-brand-cream/80">
              <li>
                <span className="font-bold text-brand-cream">Discord:</span>{' '}
                we actually look at it
              </li>
              <li>
                <span className="font-bold text-brand-cream">Email:</span>{' '}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline hover:text-brand-yellow"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-brand-cream/20 pt-6 text-xs uppercase tracking-widest text-brand-cream/60 md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All vibes
            reserved.
          </p>
          <p>Not financial advice. Not chicken advice.</p>
        </div>
      </div>
    </footer>
  )
}
