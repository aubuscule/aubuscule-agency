import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import { RemplateTemplates } from '@/components/products/RemplateTemplates'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'remplate.meta' })

  return {
    title: t('templatesTitle'),
    description: t('templatesDesc'),
    alternates: {
      canonical: `/${locale}/products/remplate/templates`,
      languages: {
        fr: '/fr/products/remplate/templates',
        en: '/en/products/remplate/templates',
        nl: '/nl/products/remplate/templates',
        'x-default': '/fr/products/remplate/templates',
      },
    },
    openGraph: {
      title: t('templatesTitle'),
      description: t('templatesDesc'),
      images: [
        {
          url: '/img/remplate-og.png',
          width: 1200,
          height: 630,
          alt: t('templatesTitle'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('templatesTitle'),
      description: t('templatesDesc'),
      images: ['/img/remplate-og.png'],
    },
  }
}

export default async function TemplatesRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()
  return (
    <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['remplate.templates'])}>
      <RemplateTemplates />
    </NextIntlClientProvider>
  )
}
