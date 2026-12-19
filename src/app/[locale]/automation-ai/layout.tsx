import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { SITE_URL } from '@/lib/site'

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

export default function AutomationAiLayout({ children }: { children: React.ReactNode }) {
  return children
}
