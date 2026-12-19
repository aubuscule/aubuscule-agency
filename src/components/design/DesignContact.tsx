import { useTranslations } from 'next-intl'
import { ContactButton } from '@/components/shared/ContactButton'
import { INSTAGRAM_URL } from '@/lib/site'

export function DesignContact() {
  const t = useTranslations('design.cta')
  const mailtoUrl = `mailto:contact@aubuscule.com?subject=${encodeURIComponent(t('h2'))}`

  return (
    <section className="dev-section dev-section-pb" id="contact" aria-labelledby="design-contact-heading">
      <div className="dev-contact-grid">
        <div className="dev-contact-col">
          <p className="eyebrow dev-contact-eyebrow">{t('eyebrow')}</p>
          <h2 className="dev-contact-h2" id="design-contact-heading">
            {t('h2')}
          </h2>
          <p className="dev-contact-lead">{t('text')}</p>
          <div className="dev-contact-cta">
            <ContactButton />
          </div>
        </div>

        <address className="dev-contact-details">
          <a href={mailtoUrl} className="dev-contact-item">
            <span className="label-sm">{t('emailLabel')}</span>
            <span className="dev-contact-item-value">contact@aubuscule.com</span>
          </a>
          <a href={INSTAGRAM_URL} className="dev-contact-item" target="_blank" rel="noopener noreferrer">
            <span className="label-sm">Instagram</span>
            <span className="dev-contact-item-value">@aubuscule_agency</span>
          </a>
        </address>
      </div>
    </section>
  )
}
