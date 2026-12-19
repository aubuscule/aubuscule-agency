import { setRequestLocale } from 'next-intl/server'
import '@/components/agency/agency.css'
import { Hero } from '@/components/agency/Hero'
import { Services } from '@/components/agency/Services'
import { Team } from '@/components/agency/Team'
import { Testimonials } from '@/components/agency/Testimonials'
import { Contact } from '@/components/agency/Contact'

export default async function AgencyHome({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  return (
    <main id="main-content">
      <div className="wrap">
        <Hero />
        <Services />
        <Team />
        <Testimonials />
        <Contact />
      </div>
    </main>
  )
}
