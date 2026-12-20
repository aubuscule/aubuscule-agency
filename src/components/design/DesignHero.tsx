import { useTranslations } from 'next-intl'
import { ContactButton } from '@/components/shared/ContactButton'
import { Mark } from '@/components/shared/Mark'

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
          <a href="#planche" className="btn-primary">
            {t('ctaExample')}
          </a>
          <ContactButton variant="secondary" />
        </div>
      </div>
      {/* The standard brand mark, exactly as on / and /dev: never modified, never covered (see CLAUDE.md). */}
      <div className="dev-hero-visual" aria-hidden="true">
        <Mark idPrefix="design-h" className="dev-hero-svg" inkColor="url(#designHeroMarkGradient)">
          <linearGradient id="designHeroMarkGradient" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">
            <stop offset="0%" stopColor="var(--hero-accent-1)" />
            <stop offset="50%" stopColor="var(--hero-accent-2)" />
            <stop offset="100%" stopColor="var(--hero-accent-1)" />
            <animate attributeName="x1" values="0; 200" dur="8s" repeatCount="indefinite" />
            <animate attributeName="x2" values="200; 400" dur="8s" repeatCount="indefinite" />
          </linearGradient>
        </Mark>
      </div>
    </section>
  )
}
