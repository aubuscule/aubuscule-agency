import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Mark } from '@/components/shared/Mark'

type WorkKey = 'branding' | 'transversale' | 'shale' | 'justTwoLads' | 'epks'

const LINKS: Partial<Record<WorkKey, string>> = {
  shale: 'https://epk.aubuscule.com/shale/',
  justTwoLads: 'https://epk.aubuscule.com/just-two-lads/',
  epks: 'https://epk.aubuscule.com',
}

// The brand sheet: the mark next to the tokens it is drawn with. Swatches read the live tokens,
// so the card changes with the theme toggle.
function BrandingVisual() {
  const swatches: { name: string; value?: string; font?: string }[] = [
    { name: '--accent', value: 'var(--accent)' },
    { name: '--ink', value: 'var(--ink)' },
    { name: '--bg', value: 'var(--bg)' },
    { name: 'Space Grotesk', font: 'var(--font-space-grotesk)' },
    { name: 'JetBrains Mono', font: 'var(--font-jetbrains-mono)' },
  ]
  return (
    <div className="design-brand-sheet" aria-hidden="true">
      <Mark idPrefix="dw" className="design-brand-mark" />
      <ul className="design-brand-swatches" role="list">
        {swatches.map((s) => (
          <li key={s.name} className="design-brand-swatch">
            {s.value ? (
              <span className="design-brand-chip" style={{ background: s.value }} />
            ) : (
              <span className="design-brand-glyph" style={{ fontFamily: s.font }}>
                Aa
              </span>
            )}
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

function TransversaleVisual() {
  return (
    <svg width="240" height="130" viewBox="0 0 240 130" fill="none" aria-hidden="true">
      <rect x="20" y="15" width="200" height="100" rx="2" stroke="var(--hairline)" strokeDasharray="3 3" />
      <line x1="120" y1="15" x2="120" y2="115" stroke="var(--hairline)" strokeDasharray="3 3" />
      <line x1="20" y1="65" x2="220" y2="65" stroke="var(--hairline)" strokeDasharray="3 3" />
      <text x="120" y="69" fill="var(--ink-mute)" fontSize="10" fontFamily="var(--font-jetbrains-mono)" textAnchor="middle" letterSpacing="2">
        TRANSVERSALE
      </text>
    </svg>
  )
}

function EpksVisual() {
  return (
    <svg width="240" height="130" viewBox="0 0 240 130" fill="none" aria-hidden="true">
      {/* Three press pages on phones, side by side */}
      {[52, 106, 160].map((x, i) => (
        <g key={x}>
          <rect x={x} y="14" width="44" height="90" rx="4" fill="var(--surface)" stroke="var(--ink-soft)" strokeWidth="1.2" />
          <rect x={x + 5} y="22" width="34" height="26" rx="1" fill={i === 1 ? 'var(--accent)' : 'var(--hairline)'} />
          <rect x={x + 5} y="54" width="26" height="3" rx="1" fill="var(--ink-soft)" />
          <rect x={x + 5} y="61" width="34" height="2" rx="1" fill="var(--hairline)" />
          <rect x={x + 5} y="66" width="30" height="2" rx="1" fill="var(--hairline)" />
          <rect x={x + 5} y="80" width="16" height="7" rx="1" fill={i === 1 ? 'var(--accent)' : 'var(--ink-mute)'} />
        </g>
      ))}
      <text x="120" y="122" fill="var(--ink-soft)" fontSize="8" fontFamily="var(--font-jetbrains-mono)" textAnchor="middle">epk.aubuscule.com</text>
    </svg>
  )
}

export function DesignWork({ showTransversale }: { showTransversale: boolean }) {
  const t = useTranslations('design.work')
  // Transversale stays out of the rendered page until its owners approve it (SHOW_TRANSVERSALE).
  const keys: WorkKey[] = showTransversale ? ['branding', 'transversale', 'shale', 'justTwoLads', 'epks'] : ['branding', 'shale', 'justTwoLads', 'epks']

  return (
    <section className="dev-section" id="realisations" aria-labelledby="design-work-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-work-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className={`dev-showcase-grid design-work-grid design-work-grid--${keys.length}`} role="list">
        {keys.map((key) => {
          const href = LINKS[key]
          return (
            <li key={key} className="dev-project-card">
              {key === 'shale' || key === 'justTwoLads' ? (
                <div className="dev-project-visual design-work-shale">
                  <Image
                    src={key === 'shale' ? '/img/shale-epk.jpg' : '/img/just-two-lads-epk.webp'}
                    alt={t(`${key}.imageAlt`)}
                    width={1280}
                    height={800}
                    sizes="(max-width: 899px) 100vw, 540px"
                  />
                </div>
              ) : (
                <div className="dev-project-visual">
                  {key === 'branding' && <BrandingVisual />}
                  {key === 'transversale' && <TransversaleVisual />}
                  {key === 'epks' && <EpksVisual />}
                </div>
              )}

              <div className="dev-project-body">
                <div className="dev-project-meta">
                  <span className="dev-project-type">{t(`${key}.type`)}</span>
                </div>
                <h3 className="dev-project-title">{t(`${key}.title`)}</h3>
                <p className="dev-project-summary">{t(`${key}.summary`)}</p>

                <div className="dev-project-footer">
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="dev-project-link">
                      {t(`${key}.linkText`)}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  ) : (
                    <p className="dev-project-note">{t(`${key}.linkText`)}</p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
