import { setRequestLocale } from 'next-intl/server'
import '@/components/dev/dev.css'
import '@/components/design/design.css'
import { DesignHero } from '@/components/design/DesignHero'
import { DesignOffers } from '@/components/design/DesignOffers'
import { DesignProcess } from '@/components/design/DesignProcess'
import { DesignSheet } from '@/components/design/DesignSheet'
import { DesignWork } from '@/components/design/DesignWork'
import { Testimonials } from '@/components/design/Testimonials'
import { DesignCollaborator } from '@/components/design/DesignCollaborator'
import { DesignContact } from '@/components/design/DesignContact'
import { SHOW_TRANSVERSALE } from '@/lib/site'

export default async function DesignPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  return (
    <main id="main-content">
      <div className="wrap">
        <DesignHero />
        <DesignOffers />
        <DesignProcess />
        {SHOW_TRANSVERSALE && <DesignSheet />}
        <DesignWork showTransversale={SHOW_TRANSVERSALE} />
        <Testimonials />
        <DesignCollaborator />
        <DesignContact />
      </div>
    </main>
  )
}
