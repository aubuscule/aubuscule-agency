import '@/components/agency/agency.css'
// Testimonials and the team card moved to the design pillar; /agency goes away in batch 5.
import '@/components/dev/dev.css'
import '@/components/design/design.css'
import { Hero } from '@/components/agency/Hero'
import { Services } from '@/components/agency/Services'
import { Team } from '@/components/agency/Team'
import { Testimonials } from '@/components/design/Testimonials'
import { Contact } from '@/components/agency/Contact'

export default function AgencyHome() {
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
