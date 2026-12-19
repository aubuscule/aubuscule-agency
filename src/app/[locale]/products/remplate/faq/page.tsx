import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import { RemplateFAQ } from '@/components/products/RemplateFAQ'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'remplate.meta' })

  return {
    title: t('faqTitle'),
    description: t('faqDesc'),
    alternates: {
      canonical: `/${locale}/products/remplate/faq`,
      languages: {
        fr: '/fr/products/remplate/faq',
        en: '/en/products/remplate/faq',
        nl: '/nl/products/remplate/faq',
        'x-default': '/fr/products/remplate/faq',
      },
    },
    openGraph: {
      title: t('faqTitle'),
      description: t('faqDesc'),
      images: [
        {
          url: '/apps/remplate/screenshot.png',
          width: 1440,
          height: 1036,
          alt: t('faqTitle'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('faqTitle'),
      description: t('faqDesc'),
      images: ['/apps/remplate/screenshot.png'],
    },
  }
}

export default async function FAQRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()
  return (
    <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['remplate.faq'])}>
      <RemplateFAQ />
    </NextIntlClientProvider>
  )
}
