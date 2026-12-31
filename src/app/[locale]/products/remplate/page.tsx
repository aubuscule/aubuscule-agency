import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import { RemplatePage } from '@/components/products/RemplatePage'
import { SITE_URL } from '@/lib/site'
import { ORGANIZATION_ID } from '@/lib/structured-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'remplate.meta' })

  return {
    title: t('overviewTitle'),
    description: t('overviewDesc'),
    alternates: {
      canonical: `/${locale}/products/remplate`,
      languages: {
        fr: '/fr/products/remplate',
        en: '/en/products/remplate',
        nl: '/nl/products/remplate',
        'x-default': '/fr/products/remplate',
      },
    },
    openGraph: {
      title: t('overviewTitle'),
      description: t('overviewDesc'),
      images: [
        {
          url: '/img/remplate-og.png',
          width: 1200,
          height: 630,
          alt: t('overviewTitle'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('overviewTitle'),
      description: t('overviewDesc'),
      images: ['/img/remplate-og.png'],
    },
  }
}

export default async function RemplateRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()
  const t = await getTranslations({ locale, namespace: 'remplate.overview' })

  // No rating or review: the page shows none.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/${locale}/products/remplate#app`,
    name: 'Remplate',
    description: t('heroLead'),
    url: `${SITE_URL}/${locale}/products/remplate`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'macOS',
    screenshot: `${SITE_URL}/apps/remplate/screenshot.png`,
    offers: {
      '@type': 'Offer',
      price: '15',
      priceCurrency: 'EUR',
      url: 'https://gumroad.com/l/remplate',
    },
    publisher: { '@id': ORGANIZATION_ID },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['remplate.overview'])}>
        <RemplatePage />
      </NextIntlClientProvider>
    </>
  )
}
