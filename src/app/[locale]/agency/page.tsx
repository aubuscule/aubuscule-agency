import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { pickMessages } from '@/i18n/pick'
import '@/components/agency/agency.css'
// Testimonials and the team card moved to the design pillar; /agency goes away in batch 5.
import '@/components/dev/dev.css'
import '@/components/design/design.css'
import { Hero } from '@/components/agency/Hero'
import { Services } from '@/components/agency/Services'
import { Team } from '@/components/agency/Team'
import { Testimonials } from '@/components/design/Testimonials'
import { Contact } from '@/components/agency/Contact'

export default async function AgencyHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = await getMessages()
  return (
    <main id="main-content">
      <div className="wrap">
        <Hero />
        <Services />
        <Team />
        <Testimonials />
        <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ['form'])}>
          <Contact />
        </NextIntlClientProvider>
      </div>
    </main>
  )
}
