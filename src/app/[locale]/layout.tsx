import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import '../globals.css'
import { ThemeProvider } from '@/components/shared/ThemeProvider'
import { Nav } from '@/components/shared/Nav'
import { Footer } from '@/components/shared/Footer'
import { SITE_URL } from '@/lib/site'
import { ORGANIZATION } from '@/lib/structured-data'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { pickMessages } from '@/i18n/pick'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

// Prerender every locale at build time: pages are served from the static
// assets cache instead of being rendered per request (Workers free plan has a
// 10 ms CPU limit, SSR of these pages exceeded it).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('siteTitle'),
      template: `%s — ${t('siteTitle')}`,
    },
    description: t('siteDescription'),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const messages = await getMessages()
  const chromeMessages = pickMessages(messages, ['nav', 'footer'])
  const t = await getTranslations({ locale })

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta name="google-adsense-account" content="ca-pub-9329042372767031" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ '@context': 'https://schema.org', ...ORGANIZATION }),
          }}
        />
        <NextIntlClientProvider locale={locale} messages={chromeMessages}>
          <a href="#main-content" className="skip-link">
            {t('skipLink')}
          </a>
          <ThemeProvider>
            <Nav />
            {children}
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
