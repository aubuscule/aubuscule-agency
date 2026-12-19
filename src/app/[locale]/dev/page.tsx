import '@/components/dev/dev.css'
import { DevHero } from '@/components/dev/DevHero'
import { DevDomains } from '@/components/dev/DevDomains'
import { DevProcess } from '@/components/dev/DevProcess'
import { DevPrinciples } from '@/components/dev/DevPrinciples'
import { DevShowcase } from '@/components/dev/DevShowcase'
import { DevContact } from '@/components/dev/DevContact'

export default function DevPage() {
  return (
    <main id="main-content">
      <div className="wrap">
        <DevHero />
        <DevDomains />
        <DevProcess />
        <DevPrinciples />
        <DevShowcase />
        <DevContact />
      </div>
    </main>
  )
}
