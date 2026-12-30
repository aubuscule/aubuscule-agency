import type { CSSProperties, ReactNode } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ContactButton } from '@/components/shared/ContactButton'
import { Mark } from '@/components/shared/Mark'
import { HeroRack } from '@/components/forfait-ia/HeroRack'
import { DotsPattern, useDotsId } from '@/components/shared/Dots'
import { AubuscoresVisual, DetourVisual, RemplateVisual } from '@/components/dev/DevShowcase'
import { Starfield } from './Starfield'

// The home page is a patch bay: one cable runs from the intro, through one rack panel per offer,
// to the booking button. The AI package is patched first: it is the offer we prospect.

const LOGOS = ['trait', 'strates', 'gaffer', 'place-libre'] as const

function Shot({ src }: { src: string }) {
  return <Image src={src} alt="" width={1000} height={625} sizes="(max-width: 719px) 100vw, 320px" />
}

// Screens show published work only. Each sits above the text that names it, so it is decorative.
const sections: { key: 'automation' | 'dev' | 'design'; href: '/automation-ai' | '/dev' | '/design'; items: [string, ReactNode][] }[] = [
  { key: 'automation', href: '/automation-ai', items: [['mail', null], ['base', null], ['docs', null]] },
  {
    key: 'dev',
    href: '/dev',
    items: [['remplate', <RemplateVisual key="v" />], ['detour', <DetourVisual key="v" />], ['aubuscores', <AubuscoresVisual key="v" />]],
  },
  {
    key: 'design',
    href: '/design',
    items: [
      ['identity', (
        <span key="v" className="patch-logos">
          {LOGOS.map((logo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={logo} src={`/img/sheet/${logo}-logo.svg`} alt="" loading="lazy" decoding="async" />
          ))}
        </span>
      )],
      ['site', <Shot key="v" src="/img/sheet/trait-site.webp" />],
      ['epk', <Shot key="v" src="/img/just-two-lads-epk.webp" />],
    ],
  },
]

// Where each cable run starts and ends, as a share of the column width: intro → AI → dev → design → call.
const RUNS = { automation: [16.667, 16.667], dev: [16.667, 83.333], design: [83.333, 16.667], start: [16.667, 50] } as const

// A patch cable: a barrel plug in a jack at each end. The first run starts from the jack of the output strip.
function Cable({ run }: { run: keyof typeof RUNS }) {
  const [from, to] = RUNS[run]
  return (
    <div className={`patch-cable patch-cable--${run}`} aria-hidden="true" style={{ '--from': `${from}%`, '--to': `${to}%` } as CSSProperties}>
      <svg className="patch-cable-line" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="patch-cable-wide" d={`M${from} 0C${from} 70 ${to} 30 ${to} 100`} vectorEffect="non-scaling-stroke" />
        {/* one column: the run drops straight under the first output */}
        <path className="patch-cable-narrow" d="M16.667 0V100" vectorEffect="non-scaling-stroke" />
      </svg>
      {run !== 'automation' && <span className="patch-jack patch-jack--from" />}
      <span className="patch-plug patch-plug--from" />
      <span className="patch-jack patch-jack--to" />
      <span className="patch-plug patch-plug--to" />
    </div>
  )
}

function Screws() {
  return (
    <span className="patch-screws" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  )
}

// The perforated band the cable lands on, as on the rack illustration.
function Bus() {
  const d = useDotsId()
  return (
    <svg className="il patch-bus" aria-hidden="true" focusable="false">
      <defs>
        <DotsPattern id={d} pitch={7} r={1.2} />
      </defs>
      <rect className="il-zone" width="100%" height="100%" fill={`url(#${d})`} />
    </svg>
  )
}

export function HubHome() {
  const t = useTranslations('home')
  const tRack = useTranslations('forfaitIa.hero')

  return (
    <main id="main-content" className="hub-page">
      <section className="hub-hero" aria-labelledby="hub-heading">
        <Starfield />
        <div className="hub-hero-mark">
          <Mark idPrefix="hub" className="hub-mark-svg" inkColor="url(#hubMarkGradient)">
            <linearGradient id="hubMarkGradient" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">
              <stop offset="0%" stopColor="var(--hero-accent-1)" />
              <stop offset="50%" stopColor="var(--hero-accent-2)" />
              <stop offset="100%" stopColor="var(--hero-accent-1)" />
              <animate attributeName="x1" values="0; 200" dur="8s" repeatCount="indefinite" />
              <animate attributeName="x2" values="200; 400" dur="8s" repeatCount="indefinite" />
            </linearGradient>
          </Mark>
        </div>
        <h1 className="hub-h1" id="hub-heading">Aubuscule</h1>
        <p className="hub-sub">{t('subtitle')}</p>
        <ContactButton className="hub-cta" />

        <nav className="patch-col patch-plate patch-outputs" aria-label={t('pillarsSectionLabel')}>
          <Screws />
          <ul role="list">
            {sections.map((section) => (
              <li key={section.key}>
                <a href={`#${section.key}`} className="patch-output">
                  {t(`pillars.${section.key}.label`)}
                  <span className="patch-jack" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className="patch-bay">
        {sections.map((section) => (
          <div key={section.key} className="patch-col">
            <Cable run={section.key} />
            <section id={section.key} className={`patch-plate patch-panel patch-panel--${section.key}`} aria-labelledby={`hub-${section.key}-heading`}>
              <Screws />
              <Bus />
              <div className="patch-head">
                <div className="patch-intro">
                  <h2 className="patch-h2" id={`hub-${section.key}-heading`}>{t(`pillars.${section.key}.title`)}</h2>
                  <p className="patch-lead">{t(`pillars.${section.key}.desc`)}</p>
                  <Link href={section.href} className="btn-secondary patch-link">{t(`sections.${section.key}.link`)}</Link>
                </div>
                {section.key === 'automation' && (
                  <div className="patch-rack">
                    <HeroRack label={tRack('illustrationAlt')} />
                  </div>
                )}
              </div>
              <ul className="patch-channels" role="list">
                {section.items.map(([item, visual]) => (
                  <li key={item} className="patch-channel">
                    {visual && <div className="patch-screen" aria-hidden="true">{visual}</div>}
                    <h3 className="patch-channel-title">{t(`sections.${section.key}.items.${item}.title`)}</h3>
                    <p className="patch-channel-text">{t(`sections.${section.key}.items.${item}.text`)}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ))}

        <div className="patch-col">
          <Cable run="start" />
          <section className="patch-plate patch-panel patch-end" aria-labelledby="hub-start-heading">
            <Screws />
            <Bus />
            <h2 className="patch-h2" id="hub-start-heading">{t('start.title')}</h2>
            <p className="patch-lead">{t('start.text')}</p>
            <ContactButton className="hub-cta" />
          </section>
        </div>
      </div>
    </main>
  )
}
