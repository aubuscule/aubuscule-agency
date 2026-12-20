import { useTranslations } from 'next-intl'
import Image from 'next/image'

type EpkKey = 'shale' | 'justTwoLads'

const EPKS: { key: EpkKey; href: string; src: string }[] = [
  { key: 'shale', href: 'https://epk.aubuscule.com/shale/', src: '/img/shale-epk.webp' },
  { key: 'justTwoLads', href: 'https://epk.aubuscule.com/just-two-lads/', src: '/img/just-two-lads-epk.webp' },
]

const EXTERNAL_ICON = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

export function DesignEpk() {
  const t = useTranslations('design.epk')

  return (
    <section className="dev-section" id="exemple" aria-labelledby="design-epk-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-epk-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className="dev-showcase-grid design-epk-grid" role="list">
        {EPKS.map(({ key, href, src }) => (
          <li key={key} className="dev-project-card">
            <a href={href} target="_blank" rel="noopener noreferrer" className="dev-project-visual design-epk-shot" tabIndex={-1} aria-hidden="true">
              <Image src={src} alt="" width={1000} height={625} sizes="(max-width: 899px) 100vw, 540px" />
            </a>

            <div className="dev-project-body">
              <div className="dev-project-meta">
                <span className="dev-project-type">{t(`${key}.type`)}</span>
              </div>
              <h3 className="dev-project-title">{t(`${key}.title`)}</h3>
              <p className="dev-project-summary">{t(`${key}.summary`)}</p>

              <div className="dev-project-footer">
                <a href={href} target="_blank" rel="noopener noreferrer" className="dev-project-link">
                  {t(`${key}.linkText`)}
                  <span className="sr-only"> {t('newTab')}</span>
                  {EXTERNAL_ICON}
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
