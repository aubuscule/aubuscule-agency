import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ContactButton } from '@/components/shared/ContactButton'
import { DotLine, DotPattern, useSvgId } from '@/components/shared/Dots'

const PROJECT_KEYS = ['remplate', 'aubuscores', 'detour', 'einkPlanner', 'zonesTonales'] as const

// The five project drawings share the language of the Aubuscule mark: flat solid planes, each with a dotted
// twin of its outline pushed up and to the right, and everything secondary (page text, grids, shadows) as dots.
// Detour keeps its own logo as it is. Fills read the theme tokens; ids come from useId so that several
// copies (client navigations, other pages) never collide.
const ACC = 'var(--accent)'
const FG = 'var(--accent-fg)'
const PAPER = 'var(--surface)'
const INK = 'var(--ink)'
const SOFT = 'var(--ink-soft)'
const MUTE = 'var(--ink-mute)'
const MONO = 'var(--font-jetbrains-mono)'
const TWIN = 'translate(5 -4)'

function Board({ children }: { children: React.ReactNode }) {
  return (
    <svg width="240" height="130" viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {children}
    </svg>
  )
}

function AubuscoresVisual() {
  const p = useSvgId()
  const staff = [35, 41, 47, 53, 59]
  const notes: [number, number][] = [
    [48, 47],
    [68, 41],
    [88, 35],
  ]
  return (
    <Board>
      <defs>
        <DotPattern id={`${p}m`} fill={MUTE} size={4.2} r={0.85} />
        <DotPattern id={`${p}a`} fill={ACC} size={4.2} r={0.85} />
      </defs>
      {/* the open score: two pages, a spine */}
      <rect x="25" y="15" width="90" height="100" fill={`url(#${p}m)`} transform={TWIN} />
      <rect x="125" y="15" width="90" height="100" fill={`url(#${p}m)`} transform={TWIN} />
      <rect x="25" y="15" width="90" height="100" fill={PAPER} />
      <rect x="125" y="15" width="90" height="100" fill={PAPER} />
      <rect x="118.5" y="12" width="3" height="106" fill={SOFT} />
      {/* left page: five staves lines and three rising notes */}
      {staff.map((y) => (
        <rect key={`l${y}`} x="35" y={y} width="70" height="1" fill={SOFT} />
      ))}
      {notes.map(([x, y]) => (
        <g key={x}>
          <rect x={x + 2} y={y - 17} width="1.6" height="17" fill={ACC} />
          <circle cx={x} cy={y} r="3.4" fill={ACC} />
        </g>
      ))}
      {/* right page: the next staves, still only dots */}
      {staff.map((y) => (
        <rect key={`r${y}`} x="135" y={y} width="70" height="1" fill={SOFT} />
      ))}
      <rect x="135" y="72" width="70" height="20" fill={`url(#${p}m)`} />
      {/* the page-turn pedal: a plane, a dotted run and a solid head */}
      <rect x="35" y="92" width="26" height="15" fill={ACC} />
      <text x="48" y="102.5" fill={FG} fontSize="7" fontFamily={MONO} textAnchor="middle">PED</text>
      <DotLine x1={67} y1={99.5} x2={97} y2={99.5} step={4.5} r={1} />
      <path d="M100 94.5L109 99.5L100 104.5Z" fill={ACC} />
    </Board>
  )
}

function RemplateVisual() {
  const p = useSvgId()
  return (
    <Board>
      <defs>
        <DotPattern id={`${p}m`} fill={MUTE} size={4.2} r={0.85} />
        <DotPattern id={`${p}a`} fill={ACC} size={4.2} r={0.85} />
        <DotPattern id={`${p}g`} fill={ACC} size={10} r={1.5} rotate={0} />
      </defs>
      {/* the laptop, the command that runs on it */}
      <rect x="22" y="26" width="92" height="58" fill={`url(#${p}m)`} transform={TWIN} />
      <rect x="22" y="26" width="92" height="58" fill={PAPER} />
      <rect x="12" y="84" width="112" height="5" fill={SOFT} />
      <text x="30" y="46" fill={ACC} fontSize="8" fontFamily={MONO}>ssh reMarkable</text>
      <rect x="30" y="56" width="40" height="18" fill={`url(#${p}m)`} />
      {/* the wireless hop: a dotted run, a solid head */}
      <DotLine x1={127} y1={56} x2={146} y2={56} step={4.5} r={1.1} />
      <path d="M149 50L159 56L149 62Z" fill={ACC} />
      {/* the tablet: its page is a dot grid, which is what a template is */}
      <rect x="168" y="14" width="56" height="80" fill={`url(#${p}a)`} transform={TWIN} />
      <rect x="168" y="14" width="56" height="80" fill={ACC} />
      <rect x="174" y="20" width="44" height="68" fill={PAPER} />
      <rect x="176" y="24" width="40" height="60" fill={`url(#${p}g)`} />
      <text x="196" y="110" fill={SOFT} fontSize="8" fontFamily={MONO} textAnchor="middle">reMarkable 2 &amp; Pro</text>
    </Board>
  )
}

// Detour's own mark: a map marker whose shadow is the Aubuscule crescent, in halftone dots. Kept as designed.
function DetourVisual() {
  const p = useSvgId()
  return (
    <Board>
      <svg x="38" y="25" width="80" height="80" viewBox="-4 0 100 100" fill={ACC}>
        <defs>
          <mask id={`${p}hole`}>
            <rect x="-4" width="100" height="100" fill="#fff" />
            <circle cx="58" cy="36" r="7" fill="#000" />
          </mask>
          <mask id={`${p}shadow`}>
            <rect x="-4" width="100" height="100" fill="#000" />
            <circle cx="46" cy="52" r="34" fill="#fff" />
            <circle cx="58" cy="42" r="30" fill="#000" />
          </mask>
          <pattern id={`${p}dots`} width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
            <circle cx="2.2" cy="2.2" r="1.45" fill={ACC} />
          </pattern>
        </defs>
        <rect x="-4" width="100" height="100" fill={`url(#${p}dots)`} mask={`url(#${p}shadow)`} />
        <path d="M58 84L76.88 45.19A21 21 0 1 0 39.12 45.19Z" mask={`url(#${p}hole)`} />
      </svg>
      <text x="116" y="76" fill={INK} fontSize="30" fontWeight="700" fontFamily="var(--font-space-grotesk)" letterSpacing="-0.5">Detour</text>
    </Board>
  )
}

function EinkPlannerVisual() {
  const p = useSvgId()
  const tabs = ['2026', 'OCT', 'W42', 'NOTE']
  return (
    <Board>
      <defs>
        <DotPattern id={`${p}a`} fill={ACC} size={4.2} r={0.85} />
        <DotPattern id={`${p}g`} fill={MUTE} size={10} r={1.1} rotate={0} />
      </defs>
      {/* the e-ink tablet: bezel, screen */}
      <rect x="34" y="10" width="172" height="110" fill={`url(#${p}a)`} transform={TWIN} />
      <rect x="34" y="10" width="172" height="110" fill={ACC} />
      <rect x="40" y="16" width="160" height="98" fill={PAPER} />
      {/* month and week tabs down the left edge, October on */}
      {tabs.map((label, i) => {
        const on = label === 'OCT'
        return (
          <g key={label}>
            <rect x="40" y={16 + i * 24.5} width="26" height="24.5" fill={on ? ACC : 'none'} />
            <text x="53" y={31 + i * 24.5} fill={on ? FG : SOFT} fontSize="6.5" fontFamily={MONO} textAnchor="middle">{label}</text>
          </g>
        )
      })}
      <text x="76" y="31" fill={INK} fontSize="9" fontWeight="600" fontFamily="var(--font-space-grotesk)">Mercredi 21 Octobre</text>
      <rect x="76" y="36" width="116" height="1.5" fill={ACC} />
      {/* the dot grid of the page */}
      <rect x="76" y="44" width="116" height="40" fill={`url(#${p}g)`} />
      {/* a link jumps from the day to a note page */}
      <rect x="76" y="92" width="34" height="14" fill={ACC} />
      <text x="93" y="101.5" fill={FG} fontSize="6.5" fontFamily={MONO} textAnchor="middle">LINK</text>
      <DotLine x1={116} y1={99} x2={150} y2={99} step={4.5} r={1} />
      <path d="M153 93.5L162 99L153 104.5Z" fill={ACC} />
      <rect x="166" y="88" width="26" height="22" fill={`url(#${p}a)`} />
    </Board>
  )
}

// Zones tonales: the chromatic circle is a disc of dots, the I-IV-V chords are a flat plane cut on it.
function HarmonyVisual() {
  const p = useSvgId()
  const cx = 120
  const cy = 65
  const R = 46
  const at = (semi: number, r = R): [number, number] => {
    const a = ((semi * 30 - 90) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  }
  // C, F, G: 0, 5 and 7 semitones from the tonic
  const chord = [0, 5, 7]
  const labels = ['I', 'IV', 'V']
  const tri = chord.map((s) => at(s).map((n) => n.toFixed(1)).join(' ')).join('L')
  return (
    <Board>
      <defs>
        <DotPattern id={`${p}m`} fill={MUTE} size={4.2} r={0.85} />
        <DotPattern id={`${p}a`} fill={ACC} size={4.2} r={0.85} />
      </defs>
      <circle cx={cx} cy={cy} r={R - 7} fill={`url(#${p}m)`} />
      <path d={`M${tri}Z`} fill={`url(#${p}a)`} transform="translate(8 -4)" />
      <path d={`M${tri}Z`} fill={ACC} />
      {Array.from({ length: 12 }, (_, s) => {
        const [x, y] = at(s)
        const on = chord.includes(s)
        return <circle key={s} cx={x} cy={y} r={on ? 5.5 : 3} fill={on ? ACC : MUTE} />
      })}
      {chord.map((s, i) => {
        const [x, y] = at(s, R + 14)
        return (
          <text key={s} x={x} y={y + 3} fill={INK} fontSize="8" fontWeight="600" fontFamily={MONO} textAnchor="middle">
            {labels[i]}
          </text>
        )
      })}
    </Board>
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

                <div className="dev-project-footer">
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
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
