import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { SITE_URL } from '@/lib/site'

// The Forfait IA page targets French-speaking Belgium: it exists in French only.
const PAGE_LOCALE = 'fr'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (locale !== PAGE_LOCALE) return {}
  const t = await getTranslations({ locale, namespace: 'forfaitIa.meta' })

  return {
    // Absolute title: the site template joins with a dash, which this page avoids.
    title: { absolute: `${t('title')} · Aubuscule` },
    description: t('description'),
    alternates: {
      canonical: '/fr/forfait-ia',
    },
    // tasteskill page kind (design-taste-frontend): a service, site-kind other
    other: { 'site-kind': 'other', 'page-type': 'service' },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale: 'fr_BE',
      type: 'website',
      url: `${SITE_URL}/fr/forfait-ia`,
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

export default async function ForfaitIaLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale !== PAGE_LOCALE) notFound()
  return children
}
