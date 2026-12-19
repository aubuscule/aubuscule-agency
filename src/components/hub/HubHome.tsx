'use client'

import { useRef, useState, useEffect } from 'react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { Mark } from '@/components/shared/Mark'
import { Starfield } from './Starfield'

// Each block leads to its pillar page. Design points to /agency until /design ships (lot 4).
const pillars = [
  { key: 'dev', href: '/dev' },
  { key: 'design', href: '/agency' },
  { key: 'automation', href: '/automation-ai' },
] as const

export function HubHome() {
  const t = useTranslations('home')
  const heroRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <main id="main-content" className="hub-page">
      <section
        ref={heroRef}
        className={`hub-hero ${visible ? 'hub-hero--visible' : ''}`}
        aria-labelledby="hub-heading"
      >
        <Starfield />
        <div className="hub-hero-parallax">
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

        <section className="hub-cards" aria-label={t('pillarsSectionLabel')}>
          {pillars.map((pillar) => (
            <Link key={pillar.key} href={pillar.href} className="hub-card">
              <span className="label hub-card-label">{t(`pillars.${pillar.key}.label`)}</span>
              <span className="hub-card-title">{t(`pillars.${pillar.key}.title`)}</span>
              <span className="hub-card-desc">{t(`pillars.${pillar.key}.desc`)}</span>
            </Link>
          ))}
        </section>
      </section>
    </main>
  )
}

