import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import '@/components/dev/dev.css'
import { DevHero } from '@/components/dev/DevHero'
import { DevPrinciples } from '@/components/dev/DevPrinciples'
import { DevDomains } from '@/components/dev/DevDomains'
import { DevWhy } from '@/components/dev/DevWhy'
import { DevShowcase } from '@/components/dev/DevShowcase'
import { DevProcess } from '@/components/dev/DevProcess'
import { DevContact } from '@/components/dev/DevContact'

export default async function DevPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()
  return (
    <main id="main-content">
      <div className="wrap">
        <DevHero />
        <DevPrinciples />
        <DevDomains />
        <DevWhy />
        <DevShowcase />
        <DevProcess />
        <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['dev.contact.form'])}>
          <DevContact />
        </NextIntlClientProvider>
      </div>
    </main>
  )
}
