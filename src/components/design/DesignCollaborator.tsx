import { useTranslations } from 'next-intl'
import Image from 'next/image'

export function DesignCollaborator() {
  const t = useTranslations('design.collaborator')
  const tags = t.raw('tags') as string[]

  return (
    <section className="dev-section design-collaborator" id="collaborateur" aria-labelledby="design-collaborator-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-collaborator-heading">
          {t('h2')}
        </h2>
      </div>
      <div className="card person-card">
        <div className="person-photo-col">
          <div className="person-photo">
            <Image
              src="/img/eric.jpg"
              alt={t('photoAlt')}
              fill
              sizes="(max-width: 719px) calc(100vw - 40px), 168px"
              className="person-photo-img"
            />
          </div>
        </div>
        <div className="person-info">
          <div>
            <p className="person-name">{t('name')}</p>
            <p className="label person-role">{t('role')}</p>
          </div>
          <p className="person-bio">{t('bio')}</p>
          <div className="person-specs">
            <p className="label person-specs-label">{t('specialties')}</p>
            <ul className="tag-row" role="list">
              {tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
