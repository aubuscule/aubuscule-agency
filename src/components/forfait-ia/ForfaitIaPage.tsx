import { useTranslations } from 'next-intl'
import { RetypeChain } from './RetypeChain'
import { CallRequestForm, CONTACT_EMAIL } from './CallRequestForm'

const CHANGE_KEYS = ['mail', 'once', 'followups'] as const
const PROOF_KEYS = ['mail', 'pipeline', 'production'] as const
const STEP_KEYS = ['call', 'verdict', 'build'] as const
const FAQ_KEYS = ['price', 'chatgpt', 'tools'] as const

export function ForfaitIaPage() {
  const t = useTranslations('forfaitIa')

  return (
    <main id="main-content" className="fia">
      <div className="wrap">
        <section className="fia-hero" aria-labelledby="fia-hero-heading">
          <div className="fia-hero-text">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <h1 className="fia-h1" id="fia-hero-heading">
              {t('hero.h1')}
            </h1>
            <p className="fia-sub">{t('hero.sub')}</p>
            <div className="fia-cta-row">
              <a href="#contact" className="btn-primary">
                {t('cta')}
              </a>
              <span className="fia-honest">{t('hero.honest')}</span>
            </div>
          </div>
          <RetypeChain />
        </section>

        <section className="fia-section" aria-labelledby="fia-problem-heading">
          <p className="eyebrow">{t('problem.eyebrow')}</p>
          <h2 className="fia-h2 fia-h2--wide" id="fia-problem-heading">
            {t('problem.h2')}
          </h2>
          <div className="fia-columns">
            <p className="fia-body">{t('problem.p1')}</p>
            <div className="fia-stack">
              <p className="fia-body">{t('problem.p2')}</p>
              <p className="fia-body fia-body--strong">{t('problem.p3')}</p>
            </div>
          </div>
        </section>

        <section className="fia-section fia-split" aria-labelledby="fia-change-heading">
          <div className="fia-stack">
            <p className="eyebrow">{t('change.eyebrow')}</p>
            <h2 className="fia-h2" id="fia-change-heading">
              {t('change.h2')}
            </h2>
            <ul className="fia-list" role="list">
              {CHANGE_KEYS.map((key) => (
                <li key={key}>{t(`change.items.${key}`)}</li>
              ))}
            </ul>
            <p className="fia-body fia-body--strong">{t('change.outro')}</p>
          </div>
          <RetypeChain after />
        </section>

        <section className="fia-section" aria-labelledby="fia-guide-heading">
          <div className="fia-split">
            <div className="fia-stack">
              <p className="eyebrow">{t('guide.eyebrow')}</p>
              <h2 className="fia-h2" id="fia-guide-heading">
                {t('guide.h2')}
              </h2>
              <p className="fia-body">{t('guide.p1')}</p>
            </div>
            <div className="fia-figure">
              <span className="fia-figure-number">{t('guide.proofs.venues.figure')}</span>
              <p className="fia-figure-text">{t('guide.proofs.venues.text')}</p>
            </div>
          </div>
          <h3 className="label fia-proofs-label">{t('guide.listLabel')}</h3>
          <ul className="fia-proofs" role="list">
            {PROOF_KEYS.map((key) => (
              <li key={key} className="fia-proof">
                <p className="fia-proof-title">{t(`guide.proofs.${key}.title`)}</p>
                <p className="fia-proof-text">{t(`guide.proofs.${key}.text`)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="fia-section" aria-labelledby="fia-plan-heading">
          <p className="eyebrow">{t('plan.eyebrow')}</p>
          <h2 className="fia-h2 fia-h2--wide" id="fia-plan-heading">
            {t('plan.h2')}
          </h2>
          <ol className="fia-steps" role="list">
            {STEP_KEYS.map((key, i) => (
              <li key={key} className="fia-step">
                <span className="label" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="fia-step-text">{t(`plan.steps.${key}`)}</p>
              </li>
            ))}
          </ol>
          <a href="#contact" className="btn-primary">
            {t('cta')}
          </a>
        </section>

        <section className="fia-section fia-split" aria-labelledby="fia-fit-heading">
          <div className="fia-stack">
            <p className="eyebrow">{t('fit.eyebrow')}</p>
            <h2 className="fia-h2" id="fia-fit-heading">
              {t('fit.h2')}
            </h2>
            <p className="fia-body">{t('fit.p1')}</p>
          </div>
          <p className="fia-notfor">{t('fit.notFor')}</p>
        </section>

        <section className="fia-section" aria-labelledby="fia-faq-heading">
          <h2 className="eyebrow" id="fia-faq-heading">
            {t('faq.eyebrow')}
          </h2>
          <dl className="fia-faq">
            {FAQ_KEYS.map((key) => (
              <div key={key} className="fia-faq-item">
                <dt className="fia-faq-q">{t(`faq.items.${key}.q`)}</dt>
                <dd className="fia-faq-a">{t(`faq.items.${key}.a`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="fia-section fia-section-last fia-contact" id="contact" aria-labelledby="fia-contact-heading">
          <div className="fia-stack">
            <p className="eyebrow">{t('contact.eyebrow')}</p>
            <h2 className="fia-h2" id="fia-contact-heading">
              {t('contact.h2')}
            </h2>
            <p className="fia-body">{t('contact.lead')}</p>
            <p className="fia-body fia-body--strong">{t('contact.no')}</p>
            <p className="fia-direct">
              {t('contact.direct')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <CallRequestForm />
        </section>

        <p className="fia-closing">{t('contact.closing')}</p>
      </div>
    </main>
  )
}
