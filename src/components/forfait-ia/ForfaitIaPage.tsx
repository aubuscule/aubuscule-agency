import { useTranslations } from 'next-intl'
import { BOOKING_URL } from '@/lib/site'
import { KitScripts } from './KitScripts'
import { HeroRack } from './HeroRack'
import { Testimonial } from '@/components/shared/Testimonial'

const TASK_KEYS = ['mail', 'base', 'prospects', 'docs', 'sync', 'reply'] as const
const STEP_KEYS = ['call', 'offer', 'build', 'care'] as const
// Only the two free steps show a line here: the price of the package lives in the written proposal.
const PRICED: readonly string[] = ['call', 'offer']
const NEXT_KEYS = ['reply', 'call', 'honest'] as const
// Interface glyphs (kit icons, Lucide, ISC) fetched into public/assets/icons by icons.mjs
const ICON: Record<string, string> = {
  mail: 'mail', base: 'database', prospects: 'search', docs: 'file-text', sync: 'refresh-cw', reply: 'message-square',
  who: 'users', price: 'refresh-cw', data: 'lock', tools: 'wrench',
}
const NEXT_ICON: Record<string, string> = { reply: 'calendar', call: 'phone', honest: 'circle-check' }
// Painted in --ink through a CSS mask (one rule per glyph in forfait-ia.css), so they follow the theme.
function Icon({ name }: { name: string }) {
  return <span className={`fia-ic fia-ic--${name}`} aria-hidden="true" />
}
const FAQ_KEYS = ['who', 'price', 'data', 'tools'] as const

// Before the first paint: the tasteskill motion layer (hero entrance, hover) and the
// moments guard, as in the kit's starter.html head lines. Only this page loads the kit.
// The entrance holds the hero text invisible until motion.js runs (700 ms safety mark, then a 400 ms fade).
// On a phone the script lands after hydration, well past the mark, so the hold only delayed the first
// paragraph (LCP 1.7 s throttled against 0.6 s on /dev): below 900 px the hero is simply shown.
const HEAD_LINES = `(function(){var h=document.documentElement;h.setAttribute('data-motion','');h.setAttribute('data-type','service');h.classList.add('mo-js');if(matchMedia('(min-width:900px)').matches){h.classList.add('m-enter');setTimeout(function(){h.classList.add('m-enter-done')},700)}setTimeout(function(){h.classList.add('mo-safe')},2500)})()`

// The steps' one still diagram (kit layout free, with its flow animation): a mail in on the left, the
// automation in the middle, the team's usual tools on the right, and the reply looping back to the inbox. Generic glyphs, no brand.
type T = ReturnType<typeof useTranslations<'forfaitIa'>>
function diagramSpec(t: T) {
  return {
    layout: 'free',
    ground: 'none',
    // One loop, left to right: a mail comes in, goes through the automation, which updates the tools
    // on the right and writes the next mail, which comes back round to the start. The light runs the
    // three beats in turn (in, out to the tools and to the reply, back to the inbox). Reduced motion
    // holds one still (kit behaviour); flow overrides the kit's still for service pages (local patch
    // in diagram.js) and phoneLoop keeps it moving under 640 px.
    motion: { cycle: 3.8, flow: true },
    phoneLoop: true,
    alt: t('diagram.alt'),
    nodes: [
      { id: 'mail', label: t('diagram.mail'), icon: 'ui:mail', at: [0.12, 0.3], atCompact: [0.2, 0.08] },
      { id: 'auto', label: t('diagram.center'), icon: 'ui:bot', role: 'core', at: [0.44, 0.5], atCompact: [0.5, 0.36] },
      { id: 'quote', label: t('diagram.quote'), icon: 'ui:file-text', at: [0.84, 0.1], atCompact: [0.17, 0.64] },
      { id: 'invoice', label: t('diagram.invoice'), icon: 'ui:receipt-euro', at: [0.84, 0.3], atCompact: [0.5, 0.64] },
      { id: 'planning', label: t('diagram.planning'), icon: 'ui:calendar', at: [0.84, 0.5], atCompact: [0.83, 0.64] },
      { id: 'contacts', label: t('diagram.contacts'), icon: 'ui:users', at: [0.84, 0.7], atCompact: [0.3, 0.84] },
      { id: 'sheet', label: t('diagram.sheet'), icon: 'ui:table', at: [0.84, 0.9], atCompact: [0.74, 0.84] },
      { id: 'reply', label: t('diagram.reply'), icon: 'ui:message-square', at: [0.12, 0.78], atCompact: [0.8, 0.08] },
    ],
    edges: [
      { from: 'mail', to: 'auto' },
      { from: 'auto', to: 'quote' },
      { from: 'auto', to: 'invoice' },
      { from: 'auto', to: 'planning' },
      { from: 'auto', to: 'contacts' },
      { from: 'auto', to: 'sheet' },
      { from: 'auto', to: 'reply' },
      { from: 'reply', to: 'mail', axis: 'y' },
    ],
    shots: [[
      'mail>auto',
      ['auto>quote', 'auto>invoice', 'auto>planning', 'auto>contacts', 'auto>sheet', 'auto>reply'],
      'reply>mail',
    ]],
  }
}

export function ForfaitIaPage() {
  const t = useTranslations('forfaitIa')

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HEAD_LINES }} />
      <link rel="stylesheet" href="/assets/motion/motion.css" precedence="default" />
      <link rel="stylesheet" href="/assets/diagrams/diagram.css" precedence="default" />
      <link rel="modulepreload" href="/assets/moments/moments.js" />
      <link rel="modulepreload" href="/assets/moments/lib.js" />
      <KitScripts />

      <main id="main-content" className="fia">
        <div className="wrap fia-wrap">
          <section className="hero fia-hero" data-enter aria-labelledby="fia-hero-heading">
            <div className="fia-hero__grid fia-split">
              <div className="hero-text fia-hero__text">
                <p className="hero__kicker eyebrow">{t('hero.kicker')}</p>
                <h1 id="fia-hero-heading" className="fia-h1">
                  {t('hero.h1')}
                </h1>
                <p className="hero__lead fia-lead">{t('hero.lead')}</p>
                <div className="btn-row fia-hero__actions">
                  <a href={BOOKING_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
                    {t('cta')}
                  </a>
                </div>
                <p className="fia-honest">{t('hero.honest')}</p>
              </div>
              <div className="hero__media fia-hero__media">
                <figure className="fia-rack">
                  <HeroRack label={t('hero.illustrationAlt')} />
                </figure>
                <div className="fia-referral">
                  <p className="fia-referral__label">{t('hero.referral.label')}</p>
                  <Testimonial slug="fabrice" />
                </div>
              </div>
            </div>
          </section>

          <section className="fia-section fia-tasks-section" id="taches" aria-labelledby="fia-tasks-heading">
            <div>
              <div className="fia-head">
                <p className="eyebrow">{t('tasks.eyebrow')}</p>
                <h2 id="fia-tasks-heading" className="fia-h2">
                  {t('tasks.h2')} <span className="muted">{t('tasks.h2Muted')}</span>
                </h2>
              </div>
              <ul className="fia-tasks" role="list">
                {TASK_KEYS.map((key) => (
                  <li key={key} className="card fia-task">
                    <Icon name={ICON[key]} />
                    <h3 className="fia-task__title">{t(`tasks.items.${key}.title`)}</h3>
                    <p className="fia-task__text">{t(`tasks.items.${key}.text`)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="fia-section fia-statement" data-moment="word-highlight" aria-labelledby="fia-statement-heading">
            <div>
              <div className="fia-statement__grid fia-split">
                <div>
                  <p className="eyebrow fia-statement__eyebrow">{t('statement.eyebrow')}</p>
                  <h2 id="fia-statement-heading" className="fia-h2">
                    {t('statement.h2')}
                  </h2>
                  <p className="mo-wh__text fia-statement__text">
                    {t('statement.before')}{' '}
                    <strong>{t('statement.strong')}</strong>
                    {t('statement.after')}
                  </p>
                </div>
                <p className="fia-statement__bio">{t('statement.bio')}</p>
              </div>
              <div className="panel fia-diagram">
                <div className="dg" data-diagram="">
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(diagramSpec(t)) }} />
                </div>
              </div>
            </div>
          </section>

          <section className="fia-section fia-pricing" id="prix" aria-labelledby="fia-steps-heading">
            <div>
              <div className="fia-head">
                <p className="eyebrow">{t('steps.eyebrow')}</p>
                <h2 id="fia-steps-heading" className="fia-h2">
                  {t('steps.h2')}
                </h2>
                <p className="fia-pricing__intro">{t('steps.intro')}</p>
              </div>
              <ol className="fia-steps" role="list">
                {STEP_KEYS.map((key, i) => (
                  <li key={key} className={`fia-step${key === 'care' ? ' fia-step--option' : ''}`}>
                    <span className="fia-step__n" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="fia-step__title">{t(`steps.items.${key}.title`)}</h3>
                    {PRICED.includes(key) && <p className="fia-step__price">{t(`steps.items.${key}.price`)}</p>}
                    <p className="fia-step__text">{t(`steps.items.${key}.text`)}</p>
                  </li>
                ))}
              </ol>
              <div className="btn-row fia-pricing__cta">
                <a className="btn btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  {t('cta')}
                </a>
              </div>
            </div>
          </section>

          <section className="fia-section" id="questions" aria-labelledby="fia-faq-heading">
            <div className="fia-split fia-faq-split">
              <div className="fia-head">
                <p className="eyebrow">{t('faq.eyebrow')}</p>
                <h2 id="fia-faq-heading" className="fia-h2">
                  {t('faq.h2')}
                </h2>
              </div>
              <div className="fia-faq">
                {FAQ_KEYS.map((key) => (
                  <details key={key} className="fia-faq__item">
                    <summary className="fia-faq__q">
                      <Icon name={ICON[key]} />
                      <span>{t(`faq.items.${key}.q`)}</span>
                      <svg className="fia-faq__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </summary>
                    <p className="fia-faq__a">{t(`faq.items.${key}.a`)}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="fia-section fia-contact" id="contact" aria-labelledby="fia-contact-heading">
            <div className="fia-contact__grid fia-split">
              <div className="fia-contact__text">
                <p className="eyebrow">{t('contact.eyebrow')}</p>
                <h2 id="fia-contact-heading" className="fia-h2">
                  {t('contact.h2')}
                </h2>
                <p className="fia-contact__lead">{t('contact.lead')}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    {t('cta')}
                  </a>
                </div>
              </div>
              <ul className="fia-next" role="list">
                {NEXT_KEYS.map((key) => (
                  <li key={key} className="fia-next__item">
                    <Icon name={NEXT_ICON[key]} />
                    <span>{t(`contact.next.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
