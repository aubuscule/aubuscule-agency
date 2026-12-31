import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { SITE_URL } from '@/lib/site'
import { ORGANIZATION_ID } from '@/lib/structured-data'

const PATH = '/automation-ai'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'forfaitIa.meta' })

  return {
    // Absolute title: the site template joins with a dash, which this page avoids.
    title: { absolute: `${t('title')} · Aubuscule` },
    description: t('description'),
    alternates: {
      canonical: `/${locale}${PATH}`,
      languages: {
        fr: `/fr${PATH}`,
        en: `/en${PATH}`,
        nl: `/nl${PATH}`,
        'x-default': `/fr${PATH}`,
      },
    },
    // tasteskill page kind (design-taste-frontend): a service, site-kind other
    other: { 'site-kind': 'other', 'page-type': 'service' },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale: locale === 'fr' ? 'fr_BE' : locale === 'nl' ? 'nl_BE' : 'en_US',
      type: 'website',
      url: `${SITE_URL}/${locale}${PATH}`,
      siteName: 'Aubuscule',
      images: [{ url: '/img/og-image.png', width: 1200, height: 630, alt: 'Aubuscule' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/img/og-image.png'],
    },
  }
}

// The page's own wording for who it serves (FAQ, "Pour qui ?").
const AREA_SERVED: Record<string, string> = {
  fr: 'Belgique francophone',
  en: 'Belgium',
  nl: 'België',
}

export default async function AutomationAiLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'forfaitIa.hero' })

  // No Offer: the price of a package only appears in the written proposal.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/${locale}${PATH}#service`,
    name: 'Forfait IA',
    serviceType: t('h1'),
    description: t('lead'),
    url: `${SITE_URL}/${locale}${PATH}`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'AdministrativeArea', name: AREA_SERVED[locale] ?? AREA_SERVED.fr },
    audience: {
      '@type': 'BusinessAudience',
      numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 20, maxValue: 200 },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  )
}
