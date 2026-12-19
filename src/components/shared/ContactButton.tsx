import { useTranslations } from 'next-intl'
import { BOOKING_URL } from '@/lib/site'

type Variant = 'primary' | 'secondary' | 'nav'

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  nav: 'nav-cta',
}

// The site's single call to action: opens the cal.com booking page.
export function ContactButton({
  variant = 'primary',
  className,
}: {
  variant?: Variant
  className?: string
}) {
  const t = useTranslations('nav')
  return (
    <a
      href={BOOKING_URL}
      className={[variantClass[variant], className].filter(Boolean).join(' ')}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t('contactCta')}
    </a>
  )
}
