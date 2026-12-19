import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import { INSTAGRAM_URL, LINKEDIN_URL, SITE_URL } from '@/lib/site'
import '@/components/hub/hub.css'
import { HubHome } from '@/components/hub/HubHome'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    title: { absolute: t('homeTitle') },
    description: t('siteDescription'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: '/fr',
        en: '/en',
        nl: '/nl',
        'x-default': '/fr',
      },
    },
    openGraph: {
      title: t('homeTitle'),
      description: t('siteDescription'),
      locale: locale === 'fr' ? 'fr_BE' : locale === 'nl' ? 'nl_BE' : 'en_US',
      type: 'website',
      url: `${SITE_URL}/${locale}`,
      siteName: 'Aubuscule',
      images: [{ url: '/img/og-image.png', width: 1200, height: 630, alt: t('ogImageAlt') }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('homeTitle'),
      description: t('siteDescription'),
      images: ['/img/og-image.png'],
    },
  }
}

export default async function HubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: 'meta' }),
  ])

  // One @graph: the Organization is referenced by @id from the /dev and /design pillars.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Aubuscule',
        url: `${SITE_URL}/${locale}`,
        description: t('siteDescription'),
        inLanguage: locale === 'fr' ? 'fr-BE' : locale === 'nl' ? 'nl-BE' : 'en-US',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Aubuscule',
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        founder: { '@type': 'Person', name: 'Boris Rorsvort' },
        sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bruxelles',
          addressCountry: 'BE',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['home', 'nav'])}>
        <HubHome />
      </NextIntlClientProvider>
    </>
  )
}
