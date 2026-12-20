import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { SITE_URL } from '@/lib/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'design.meta' })

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${locale}/design`,
      languages: {
        fr: '/fr/design',
        en: '/en/design',
        nl: '/nl/design',
        'x-default': '/fr/design',
      },
    },
    openGraph: {
      title: t('title'),
      description: t('ogDescription'),
      locale: locale === 'fr' ? 'fr_BE' : locale === 'nl' ? 'nl_BE' : 'en_US',
      type: 'website',
      url: `${SITE_URL}/${locale}/design`,
      siteName: 'Aubuscule',
      images: [{ url: '/img/og-image.png', width: 1200, height: 630, alt: 'Aubuscule' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('ogDescription'),
      images: ['/img/og-image.png'],
    },
  }
}

const SERVICE_NAME: Record<string, string> = {
  fr: 'Identité visuelle et site d’une page',
  en: 'Visual identity and one-page website',
  nl: 'Visuele identiteit en website van één pagina',
}

export default async function DesignLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'design.meta' })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/${locale}/design#service`,
    name: SERVICE_NAME[locale] ?? SERVICE_NAME.fr,
    description: t('description'),
    url: `${SITE_URL}/${locale}/design`,
    image: `${SITE_URL}/img/og-image.png`,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bruxelles',
      addressCountry: 'BE',
    },
    provider: { '@id': `${SITE_URL}/#organization` },
    knowsAbout: ['Visual Identity', 'Logo Design', 'One-Page Websites', 'Electronic Press Kits'],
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
