'use client'

import { useRef, useState, useEffect } from 'react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { Mark } from '@/components/shared/Mark'
import { Starfield } from './Starfield'

// One section per kind of page, each leading to it. The AI package comes first: it is the offer we prospect.
const sections = [
  { key: 'automation', href: '/automation-ai', items: ['mail', 'base', 'docs'] },
  { key: 'dev', href: '/dev', items: ['remplate', 'detour', 'aubuscores'] },
  { key: 'design', href: '/design', items: ['identity', 'site', 'epk'] },
] as const

// Our own products. `href` is the product page, when there is one; `extra` is a second link.
const products = [
  { key: 'remplate', href: '/products/remplate', extra: { key: 'faq', href: '/products/remplate/faq' } },
  { key: 'templates', href: '/products/remplate/templates', extra: null },
  { key: 'zonesTonales', href: '/products/zones-tonales', extra: null },
  { key: 'booking', href: null, extra: null },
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
      </section>

      <div className="hub-more">
        {sections.map((section) => (
          <section key={section.key} className="hub-section" aria-labelledby={`hub-${section.key}-heading`}>
            <div className="hub-more-header">
              <p className="label">{t(`pillars.${section.key}.label`)}</p>
              <h2 className="hub-more-h2" id={`hub-${section.key}-heading`}>{t(`pillars.${section.key}.title`)}</h2>
              <p className="hub-more-lead">{t(`pillars.${section.key}.desc`)}</p>
            </div>
            <ul className="hub-products" role="list">
              {section.items.map((item) => (
                <li key={item} className="hub-product">
                  <h3 className="hub-product-title">{t(`sections.${section.key}.items.${item}.title`)}</h3>
                  <p className="hub-product-desc">{t(`sections.${section.key}.items.${item}.text`)}</p>
                </li>
              ))}
            </ul>
            <Link href={section.href} className="hub-product-link hub-section-all">{t(`sections.${section.key}.link`)}</Link>
          </section>
        ))}

        <section className="hub-section" aria-labelledby="hub-products-heading">
          <div className="hub-more-header">
            <h2 className="hub-more-h2" id="hub-products-heading">{t('products.title')}</h2>
            <p className="hub-more-lead">{t('products.lead')}</p>
          </div>
          <ul className="hub-products hub-products--pairs" role="list">
            {products.map((product) => (
              <li key={product.key} className="hub-product">
                <h3 className="hub-product-title">{t(`products.${product.key}.title`)}</h3>
                <p className="hub-product-desc">{t(`products.${product.key}.desc`)}</p>
                {product.href && (
                  <div className="hub-product-links">
                    <Link href={product.href} className="hub-product-link">{t(`products.${product.key}.link`)}</Link>
                    {product.extra && (
                      <Link href={product.extra.href} className="hub-product-link">{t(`products.${product.key}.${product.extra.key}`)}</Link>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <div className="hub-more-header hub-section">
          <h2 className="hub-more-h2">{t('start.title')}</h2>
          <p className="hub-more-lead">{t('start.text')}</p>
        </div>
      </div>
    </main>
  )
}
