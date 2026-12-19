import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'

type WorkKey = 'remplate' | 'zonesTonales'

// Existing captures of the two products, reused as they are. Zones Tonales has one cover per language.
const ZT_COVER: Record<string, string> = {
  fr: '/images/zones-tonales-cover.png',
  en: '/images/tonal-zones-cover-en.png',
  nl: '/images/tonale-zones-cover-nl.png',
}

const WORKS: { key: WorkKey; href: string; width: number; height: number }[] = [
  { key: 'remplate', href: '/products/remplate', width: 1440, height: 1036 },
  { key: 'zonesTonales', href: '/products/zones-tonales', width: 842, height: 595 },
]

export function DesignWork() {
  const t = useTranslations('design.work')
  const locale = useLocale()
  const src: Record<WorkKey, string> = {
    remplate: '/img/remplate-app.webp',
    zonesTonales: ZT_COVER[locale] ?? ZT_COVER.fr,
  }

  return (
    <section className="dev-section" id="realisations" aria-labelledby="design-work-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-work-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className="dev-showcase-grid design-work-grid" role="list">
        {WORKS.map(({ key, href, width, height }) => (
          <li key={key} className="dev-project-card">
            <div className={`dev-project-visual design-work-shot design-work-shot--${key}`}>
              <Image src={src[key]} alt={t(`${key}.imageAlt`)} width={width} height={height} sizes="(max-width: 899px) 100vw, 540px" />
            </div>

            <div className="dev-project-body">
              <div className="dev-project-meta">
                <span className="dev-project-type">{t(`${key}.type`)}</span>
              </div>
              <h3 className="dev-project-title">{t(`${key}.title`)}</h3>
              <p className="dev-project-summary">{t(`${key}.summary`)}</p>

              <div className="dev-project-footer">
                <Link href={href} className="dev-project-link">
                  {t(`${key}.linkText`)}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
