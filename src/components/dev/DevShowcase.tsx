import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ContactButton } from '@/components/shared/ContactButton'
import { DotsPattern, useDotsId } from '@/components/shared/Dots'

const PROJECT_KEYS = ['remplate', 'aubuscores', 'detour', 'einkPlanner', 'zonesTonales'] as const

// Project visuals on a 240 x 130 board. Same language as the other illustrations (illustration.css): flat planes
// in front, dotted zones behind or inside them, one accent. Decorative: the card text carries the meaning.
function Visual240({ children }: { children: (dots: string) => React.ReactNode }) {
  const d = useDotsId()
  return (
    <svg className="il" width="240" height="130" viewBox="0 0 240 130" aria-hidden="true" focusable="false">
      <defs>
        <DotsPattern id={d} />
        <DotsPattern id={`${d}-wide`} pitch={8} r={1.1} />
      </defs>
      {children(d)}
    </svg>
  )
}

export function AubuscoresVisual() {
  return (
    <Visual240>
      {(d) => (
        <>
          {/* a dotted mat under the open score: the spine shows through it */}
          <rect className="il-zone" x="14" y="8" width="212" height="114" fill={`url(#${d})`} />
          <rect className="il-sheet" x="24" y="16" width="90" height="98" rx="2" />
          <rect className="il-sheet" x="126" y="16" width="90" height="98" rx="2" />
          {[38, 44, 50, 56, 62].map((y) => (
            <g key={y}>
              <line className="il-line il-staff" x1="34" y1={y} x2="104" y2={y} />
              <line className="il-line il-staff" x1="136" y1={y} x2="206" y2={y} />
            </g>
          ))}
          {[84, 90, 96].map((y) => (
            <line key={y} className="il-line il-staff" x1="136" y1={y} x2="206" y2={y} />
          ))}
          {[48, 68, 88].map((x, i) => (
            <g key={x}>
              <circle className="il-acc" cx={x} cy={50 - i * 6} r="3.2" />
              <line className="il-stroke il-stem" x1={x + 3} y1={50 - i * 6} x2={x + 3} y2={34 - i * 6} />
            </g>
          ))}
          <rect className="il-acc" x="62" y="90" width="26" height="14" rx="2" />
          <text className="il-txt il-txt--inv" x="75" y="100" textAnchor="middle">PED</text>
          <path className="il-stroke" d="M94 97 H120 M116 93.5 L120 97 L116 100.5" />
        </>
      )}
    </Visual240>
  )
}

export function RemplateVisual() {
  return (
    <Visual240>
      {(d) => (
        <>
          {/* the Mac: screen, then its base */}
          <rect className="il-sheet" x="22" y="26" width="92" height="56" rx="3" />
          <rect className="il-tint" x="28" y="32" width="80" height="44" rx="1.5" />
          <text className="il-txt il-txt--acc" x="34" y="45" style={{ fontSize: 7.5 }}>ssh reMarkable</text>
          <line className="il-line" x1="34" y1="55" x2="62" y2="55" />
          <line className="il-line" x1="34" y1="63" x2="86" y2="63" />
          <rect className="il-base" x="12" y="82" width="112" height="5" rx="2.5" />
          {/* the wireless link: a row of dots and an arrow head */}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} className="il-acc" cx={128 + i * 6.5} cy={54} r="1.5" />
          ))}
          <path className="il-stroke" d="M152 49.5 L156.5 54 L152 58.5" strokeWidth="1.6" />
          {/* the tablet, its page of dots */}
          <rect className="il-sheet" x="162" y="14" width="58" height="84" rx="4" />
          <rect className="il-tint" x="168" y="20" width="46" height="72" rx="1.5" />
          <rect className="il-zone" x="172" y="26" width="38" height="40" fill={`url(#${d}-wide)`} />
          <line className="il-stroke" x1="172" y1="78" x2="194" y2="78" strokeWidth="2.4" />
          <text className="il-txt" x="191" y="113" textAnchor="middle" style={{ fontSize: 8 }}>reMarkable 2 &amp; Pro</text>
        </>
      )}
    </Visual240>
  )
}

export function DetourVisual() {
  const m = useDotsId()
  return (
    <svg className="il" width="240" height="130" viewBox="0 0 240 130" aria-hidden="true" focusable="false">
      <rect className="il-sheet" x="14" y="10" width="212" height="110" rx="3" />
      {/* a patch of ground, in dots, under the wordmark */}
      <DetourGround id={`${m}-g`} />
      {/* The Detour mark: a map marker whose shadow is the Aubuscule crescent, drawn in halftone dots */}
      <svg x="38" y="25" width="80" height="80" viewBox="-4 0 100 100" fill="var(--accent)">
        <defs>
          <mask id={`${m}-hole`}>
            <rect x="-4" width="100" height="100" fill="#fff" />
            <circle cx="58" cy="36" r="7" fill="#000" />
          </mask>
          <mask id={`${m}-shadow`}>
            <rect x="-4" width="100" height="100" fill="#000" />
            <circle cx="46" cy="52" r="34" fill="#fff" />
            <circle cx="58" cy="42" r="30" fill="#000" />
          </mask>
          <pattern id={`${m}-dots`} width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
            <circle cx="2.2" cy="2.2" r="1.45" fill="var(--accent)" />
          </pattern>
        </defs>
        <rect x="-4" width="100" height="100" fill={`url(#${m}-dots)`} mask={`url(#${m}-shadow)`} />
        <path d="M58 84L76.88 45.19A21 21 0 1 0 39.12 45.19Z" mask={`url(#${m}-hole)`} />
      </svg>
      {/* Wordmark */}
      <text className="il-display" x="116" y="76" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.5px' }}>Detour</text>
    </svg>
  )
}

function DetourGround({ id }: { id: string }) {
  return (
    <>
      <defs>
        <DotsPattern id={id} />
      </defs>
      <rect className="il-zone" x="130" y="92" width="88" height="20" fill={`url(#${id})`} />
    </>
  )
}

function EinkPlannerVisual() {
  return (
    <Visual240>
      {(d) => (
        <>
          <rect className="il-sheet" x="36" y="8" width="168" height="114" rx="4" />
          <rect className="il-tint" x="37" y="9" width="26" height="112" rx="3" />
          {[
            ['2026', 'il-txt', 28],
            ['OCT', 'il-txt il-txt--acc', 44],
            ['W42', 'il-txt', 60],
            ['NOTE', 'il-txt', 76],
          ].map(([t, c, y]) => (
            <text key={t} className={c as string} x="50" y={y as number} textAnchor="middle" style={{ fontSize: 6 }}>{t}</text>
          ))}
          <text className="il-display" x="74" y="30" style={{ fontSize: 9 }}>Mercredi 21 Octobre</text>
          <line className="il-line" x1="74" y1="37" x2="192" y2="37" style={{ strokeWidth: 1 }} />
          {/* the dot grid of the page */}
          <rect className="il-zone" x="74" y="44" width="118" height="46" fill={`url(#${d}-wide)`} />
          <path className="il-stroke" d="M150 104 H186 M180 100.5 L186 104 L180 107.5" strokeWidth="1.5" />
          <text className="il-txt il-txt--acc" x="144" y="106.5" textAnchor="end">LINK MESH</text>
        </>
      )}
    </Visual240>
  )
}

function HarmonyVisual() {
  return (
    <Visual240>
      {(d) => (
        <>
          {/* the zones: a dotted ring around a flat disc */}
          <circle className="il-zone" cx="120" cy="65" r="55" fill={`url(#${d})`} />
          <circle className="il-sheet" cx="120" cy="65" r="40" />
          {/* the twelve notes sit in the ring */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
            const rad = (angle * Math.PI) / 180
            const main = angle % 90 === 0
            return (
              <circle
                key={angle}
                className={main ? 'il-acc' : 'il-ink'}
                cx={120 + 47.5 * Math.cos(rad)}
                cy={65 + 47.5 * Math.sin(rad)}
                r={main ? 3.6 : 2}
                style={main ? undefined : { fillOpacity: 0.7 }}
              />
            )
          })}
          {/* the chord: I - IV - V */}
          <polygon className="il-acc" points="120,31 149,77 91,77" style={{ fillOpacity: 0.14, stroke: 'var(--accent)', strokeWidth: 1.5, strokeLinejoin: 'round' }} />
          <text className="il-txt" x="120" y="95" textAnchor="middle" style={{ fontWeight: 600 }}>I - IV - V</text>
        </>
      )}
    </Visual240>
  )
}

const VISUAL_COMPONENTS = {
  aubuscores: AubuscoresVisual,
  remplate: RemplateVisual,
  detour: DetourVisual,
  einkPlanner: EinkPlannerVisual,
  zonesTonales: HarmonyVisual,
} as const

export function DevShowcase() {
  const t = useTranslations('dev.showcase')
  // Read link fields from the raw object: next-intl turns a null leaf into its key path.
  const items = t.raw('items') as Record<string, { linkHref: string | null; external: boolean }>

  return (
    <section className="dev-section" id="realisations" aria-labelledby="dev-showcase-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="dev-showcase-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ul className="dev-showcase-grid" role="list">
        {PROJECT_KEYS.map((key) => {
          const Visual = VISUAL_COMPONENTS[key]
          // A null linkHref means the project has no public page yet: offer a call instead.
          const { linkHref, external: isExternal } = items[key]
          const linkText = t(`items.${key}.linkText`)

          return (
            <li key={key} className="dev-project-card">
              <div className="dev-project-visual">
                <Visual />
              </div>

              <div className="dev-project-body">
                <div className="dev-project-meta">
                  <span className="dev-project-type" aria-hidden="true">
                    {t(`items.${key}.num`)} · {t(`items.${key}.type`)}
                  </span>
                </div>

                <h3 className="dev-project-title">{t(`items.${key}.title`)}</h3>
                <p className="dev-project-summary">{t(`items.${key}.summary`)}</p>

                <div className={`dev-project-footer${key === 'remplate' ? ' dev-project-footer--links' : ''}`}>
                  {linkHref === null ? (
                    <>
                      <p className="dev-project-note">{linkText}</p>
                      <ContactButton variant="secondary" />
                    </>
                  ) : isExternal ? (
                    <a
                      href={linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dev-project-link"
                    >
                      {linkText}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  ) : (
                    <Link href={linkHref} className="dev-project-link">
                      {linkText}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </Link>
                  )}
                  {/* Remplate has two more public pages than its main link. */}
                  {key === 'remplate' && (
                    <>
                      <Link href="/products/remplate/templates" className="dev-project-link">
                        {t('items.remplate.templatesText')}
                      </Link>
                      <Link href="/products/remplate/faq" className="dev-project-link">
                        {t('items.remplate.faqText')}
                      </Link>
                    </>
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
