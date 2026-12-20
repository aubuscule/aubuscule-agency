import { useTranslations } from 'next-intl'
import { Testimonial } from '@/components/shared/Testimonial'

const SLUGS = ['yovanny', 'guy', 'rakel'] as const

export function Testimonials() {
  const t = useTranslations('testimonials')

  return (
    <section className="dev-section" id="temoignages" aria-labelledby="testimonials-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="testimonials-heading">{t('h2')}</h2>
      </div>
      <ul className="testimonials-grid" role="list">
        {SLUGS.map(slug => <Testimonial key={slug} slug={slug} as="li" />)}
      </ul>
    </section>
  )
}

