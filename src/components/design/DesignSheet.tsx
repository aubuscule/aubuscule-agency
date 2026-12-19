import { useTranslations } from 'next-intl'
import Image from 'next/image'

// Two sites on the first row, two posters on the second, so a row never mixes a landscape and a portrait frame.
const ROUTES = [
  { key: 'trait', logo: '/img/sheet/trait-logo.svg', shot: '/img/sheet/trait-site.webp', w: 1143, h: 300, poster: false },
  { key: 'strates', logo: '/img/sheet/strates-logo.svg', shot: '/img/sheet/strates-site.webp', w: 552, h: 132, poster: false },
  { key: 'gaffer', logo: '/img/sheet/gaffer-logo.svg', shot: '/img/sheet/gaffer-affiche.webp', w: 1672, h: 300, poster: true },
  { key: 'placeLibre', logo: '/img/sheet/place-libre-logo.svg', shot: '/img/sheet/place-libre-affiche.webp', w: 1132, h: 280, poster: true },
] as const

// One identity, four routes side by side. No route is singled out: the client has not chosen yet.
export function DesignSheet() {
  const t = useTranslations('design.sheet')

  return (
    <section className="dev-section" id="planche" aria-labelledby="design-sheet-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-sheet-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className="design-sheet-grid" role="list">
        {ROUTES.map(({ key, logo, shot, w, h, poster }) => (
          <li key={key} className="design-sheet-card">
            <figure className="design-sheet-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt={t(`routes.${key}.logoAlt`)} width={w} height={h} loading="lazy" decoding="async" />
            </figure>
            <figure className={poster ? 'design-sheet-shot design-sheet-shot--poster' : 'design-sheet-shot'}>
              {poster ? (
                <Image src={shot} alt={t(`routes.${key}.shotAlt`)} width={840} height={1188} sizes="(max-width: 719px) 100vw, 400px" />
              ) : (
                <Image src={shot} alt={t(`routes.${key}.shotAlt`)} width={1200} height={750} sizes="(max-width: 719px) 100vw, 540px" />
              )}
              <figcaption className="label-sm">{t(`routes.${key}.shot`)}</figcaption>
            </figure>
            <div className="design-sheet-text">
              <h3 className="dev-process-title">{t(`routes.${key}.name`)}</h3>
              <p className="dev-process-text">{t(`routes.${key}.desc`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
