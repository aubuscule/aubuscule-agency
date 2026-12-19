import { useTranslations } from 'next-intl'

const STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'] as const

export function DesignProcess() {
  const t = useTranslations('design.process')

  return (
    <section className="dev-section" id="methode" aria-labelledby="design-process-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-process-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ol className="design-process-list" role="list">
        {STEP_KEYS.map((key) => (
          <li key={key} className="dev-process-card design-process-step">
            <span className="dev-process-num" aria-hidden="true">
              {t(`steps.${key}.num`)}
            </span>
            <div className="design-process-body">
              <h3 className="dev-process-title">{t(`steps.${key}.title`)}</h3>
              <p className="dev-process-text">{t(`steps.${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
