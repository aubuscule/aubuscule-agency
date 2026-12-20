import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { TESTIMONIALS, type TestimonialData } from '@/lib/testimonials'

// One referral card: quote, photo, name, translated role. Used by the /design grid
// and by the /automation-ai hero. The quote is French in every language.
export function Testimonial({ slug, as: Tag = 'div', className = '' }: {
  slug: TestimonialData['slug']
  as?: 'div' | 'li'
  className?: string
}) {
  const t = useTranslations('testimonials')
  const item = TESTIMONIALS[slug]

  return (
    <Tag className={`card testimonial-card ${className}`.trim()}>
      <blockquote lang="fr">
        <p className="testimonial-quote">{item.quote}</p>
        <footer className="testimonial-footer">
          <div className="testimonial-avatar" aria-hidden="true">
            <Image src={item.photo} alt="" width={48} height={48} sizes="48px" />
          </div>
          <div>
            <cite className="testimonial-name">{item.name}</cite>
            <p className="label testimonial-role">{t(`roles.${item.slug}`)}</p>
          </div>
        </footer>
      </blockquote>
    </Tag>
  )
}
