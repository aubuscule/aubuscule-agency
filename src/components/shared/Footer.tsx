'use client'

import { Link, usePathname } from '@/i18n/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { locales, type Locale } from '@/i18n/config'
import { INSTAGRAM_URL, LINKEDIN_URL } from '@/lib/site'
import { Logo } from './Logo'
import { ContactButton } from './ContactButton'
import { navLinks } from './Nav'

// Each language named in itself: the labels are the same whatever the page language.
const localeNames: Record<Locale, string> = { fr: 'Français', en: 'English', nl: 'Nederlands' }

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const pathname = usePathname()
  const currentLocale = useLocale()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-brand">
          <Logo />
          <p className="footer-tagline">
            {t('tagline')}
          </p>
        </div>
        <nav className="footer-cols" aria-label={t('ariaLabel')}>
          <div className="footer-col">
            <span className="label-sm footer-col-label">{t('colNavigate')}</span>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="footer-link">
                {tNav(link.key)}
              </Link>
            ))}
          </div>
          <div className="footer-col">
            <span className="label-sm footer-col-label">{t('colContact')}</span>
            <a href="mailto:contact@aubuscule.com" className="footer-link">
              contact@aubuscule.com
            </a>
            <a href={INSTAGRAM_URL} className="footer-link footer-link-social" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="5.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              @aubuscule_agency
            </a>
            <a href={LINKEDIN_URL} className="footer-link footer-link-social" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" ry="3"/><path d="M7 10v7"/><circle cx="7" cy="7" r="0.6" fill="currentColor"/><path d="M11 17v-7"/><path d="M11 13a3 3 0 0 1 6 0v4"/></svg>
              {t('linkedin')}
            </a>
            <ContactButton variant="secondary" className="footer-contact" />
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">&copy; 2026 Aubuscule</span>
        {/* Real links to the same page in each language, so crawlers can follow them. */}
        <nav className="footer-langs" aria-label={tNav('languageLabel')}>
          {locales.map(locale => (
            <Link
              key={locale}
              href={pathname}
              locale={locale}
              hrefLang={locale}
              lang={locale}
              className="footer-lang"
              aria-current={locale === currentLocale ? 'true' : undefined}
            >
              {localeNames[locale]}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
