'use client'

import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { locales } from '@/i18n/config'
import { Select } from '@/components/shared/Select'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { ContactButton } from './ContactButton'
import { BOOKING_URL } from '@/lib/site'

type IconProps = { className?: string }

function DevIcon({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function DesignIcon({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5 4 7l8-3.5L20 7z" />
      <path d="M12 3.5v8" />
      <circle cx="12" cy="13" r="1.6" />
    </svg>
  )
}

function AutomationIcon({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12a8 8 0 0 1-13.7 5.6" />
      <path d="M4 12a8 8 0 0 1 13.7-5.6" />
      <polyline points="18 2.5 18 6.5 14 6.5" />
      <polyline points="6 21.5 6 17.5 10 17.5" />
    </svg>
  )
}

function ContactIcon({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 10h17" />
      <path d="M8 3v4M16 3v4" />
    </svg>
  )
}

// The three pillars. Design points to /agency until the /design page ships (batch 4).
export const navLinks = [
  { href: '/dev', key: 'dev', Icon: DevIcon },
  { href: '/agency', key: 'design', Icon: DesignIcon },
  { href: '/automation-ai', key: 'automation', Icon: AutomationIcon },
] as const

// Product pages belong to the Development pillar.
export function isNavActive(pathname: string, href: string) {
  if (href === '/dev') return pathname.startsWith('/dev') || pathname.startsWith('/products')
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Nav() {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const router = useRouter()
  const currentLocale = useLocale()

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Logo />
          <nav aria-label={t('ariaLabel')} className="nav-area">
            <ul className="nav-links" id="nav-menu">
              {navLinks.map(link => {
                const active = isNavActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`nav-link${active ? ' nav-link--active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <ContactButton variant="nav" className="nav-contact" />
            <Select
              value={currentLocale}
              onChange={(nextLocale) => router.replace(pathname, { locale: nextLocale as 'fr' | 'en' | 'nl' })}
              options={locales.map(loc => ({ value: loc, label: loc.toUpperCase() }))}
              align="right"
              className="nav-lang-select"
            />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <nav className="tabbar" aria-label={t('ariaLabel')}>
        <ul className="tabbar-list">
          {navLinks.map(({ href, key, Icon }) => {
            const active = isNavActive(pathname, href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`tabbar-link${active ? ' tabbar-link--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon className="tabbar-icon" />
                  <span className="tabbar-label">{t(key)}</span>
                </Link>
              </li>
            )
          })}
          <li>
            <a href={BOOKING_URL} className="tabbar-link" target="_blank" rel="noopener noreferrer">
              <ContactIcon className="tabbar-icon" />
              <span className="tabbar-label">{t('contact')}</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  )
}
