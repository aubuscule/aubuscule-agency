import { useTranslations } from 'next-intl'

const OFFER_KEYS = ['identity', 'site', 'av'] as const

export function DesignOffers() {
  const t = useTranslations('design.offers')

  return (
    <section className="dev-section" id="offres" aria-labelledby="design-offers-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-offers-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className="design-offers-grid" role="list">
        {OFFER_KEYS.map((key) => {
          const items = t.raw(`${key}.items`) as string[]
          return (
            <li key={key} className="card design-offer-card">
              <span className="dev-process-num" aria-hidden="true">
                {t(`${key}.num`)}
              </span>
              <h3 className="dev-process-title">{t(`${key}.title`)}</h3>
              <p className="dev-process-text">{t(`${key}.desc`)}</p>
              <ul className="design-offer-items" role="list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {key === 'site' && (
                <>
                  <dl className="design-offer-price">
                    <dt className="label-sm">{t('site.priceLabel')}</dt>
                    <dd className="design-offer-amount">{t('site.price')}</dd>
                    <dt className="label-sm">{t('site.turnaroundLabel')}</dt>
                    <dd>{t('site.turnaround')}</dd>
                  </dl>
                  <p className="design-offer-guarantee">{t('site.guarantee')}</p>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
