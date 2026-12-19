import { useTranslations } from 'next-intl'
import { ContactButton } from '@/components/shared/ContactButton'
import { Mark } from '@/components/shared/Mark'

// The eclipse mark drawn over the three circles it is cut from: the pillar shows its own construction.
function MarkConstruction() {
  return (
    <svg viewBox="0 0 100 100" className="design-construction" aria-hidden="true" focusable="false" style={{ overflow: 'visible' }}>
      <circle cx="50" cy="51" r="29" />
      <circle cx="63" cy="39" r="29" />
      <circle cx="57" cy="47" r="35" />
      <circle cx="50" cy="51" r="30" />
      <circle className="design-construction-centre" cx="50" cy="51" r="0.8" />
      <circle className="design-construction-centre" cx="63" cy="39" r="0.8" />
      <circle className="design-construction-centre" cx="57" cy="47" r="0.8" />
    </svg>
  )
}

export function DesignHero() {
  const t = useTranslations('design.hero')

  return (
    <section className="dev-hero" aria-labelledby="design-hero-heading">
      <div className="dev-hero-content">
        <p className="eyebrow" aria-hidden="true">
          {t('eyebrow')}
        </p>
        <h1 className="dev-hero-h1" id="design-hero-heading">
          {t('h1')}
        </h1>
        <p className="dev-hero-sub">
          {t.rich('sub', {
            bold: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>
        <div className="dev-hero-ctas">
          <a href="#realisations" className="btn-primary">
            {t('ctaWork')}
          </a>
          <ContactButton variant="secondary" />
        </div>
      </div>
      <div className="design-hero-visual" aria-hidden="true">
        <div className="design-hero-figure">
          <Mark idPrefix="design-h" />
          <MarkConstruction />
        </div>
      </div>
    </section>
  )
}
