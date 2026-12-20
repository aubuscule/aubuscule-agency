import { useTranslations } from 'next-intl'
import { DotLine, DotPattern, MiniMark, useSvgId } from '@/components/shared/Dots'

const STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'] as const
type StepKey = (typeof STEP_KEYS)[number]

// One drawing per step on a 200 x 100 board, in the language of the mark: flat solid planes, each with a
// dotted twin of its outline pushed up and to the right (the crescent behind the disc), and every
// secondary thing (body text, links, shadows) as a field of dots instead of lines.
// Fills read the theme tokens, so the light and dark themes both work. Decorative: the text carries the meaning.

const ACC = 'var(--accent)'
const FG = 'var(--accent-fg)'
const PLANE = 'var(--bg)'
const INK = 'var(--ink)'
const MUTE = 'var(--ink-mute)'

type P = { p: string }

// Dot fills used by all five drawings: accent dots, grey dots, light dots for use on an accent plane.
function Defs({ p }: P) {
  return (
    <defs>
      <DotPattern id={`${p}a`} fill={ACC} />
      <DotPattern id={`${p}m`} fill={MUTE} />
      <DotPattern id={`${p}f`} fill={FG} size={3.4} r={0.75} />
    </defs>
  )
}

const dots = (p: string, k: 'a' | 'm' | 'f') => `url(#${p}${k})`
const TWIN = 'translate(6 -5)'

// 1. What exists: a fan of old documents, one kept, one struck out.
function ExistingArt({ p }: P) {
  const kept = 'M54 30H92L106 44V90H54Z'
  return (
    <>
      <Defs p={p} />
      <g transform="translate(20 0)">
      {/* struck out: a field of dots under a bar */}
      <g transform="rotate(-9 50 56)">
        <rect x="22" y="22" width="50" height="62" fill={dots(p, 'm')} />
        <path d="M22 84L72 22" stroke={INK} strokeWidth="4" />
      </g>
      {/* an old mark, loose on its sheet */}
      <g transform="rotate(8 114 52)">
        <rect x="90" y="18" width="48" height="62" fill={dots(p, 'm')} transform={TWIN} />
        <rect x="90" y="18" width="48" height="62" fill={PLANE} />
        <circle cx="104" cy="34" r="7" fill={MUTE} />
        <rect x="98" y="52" width="32" height="20" fill={dots(p, 'm')} />
      </g>
      {/* kept */}
      <path d={kept} fill={dots(p, 'a')} transform={TWIN} />
      <path d={kept} fill={ACC} />
      <path d="M92 30V44H106Z" fill={FG} fillOpacity="0.35" />
      <MiniMark prefix={`${p}k`} x={64} y={42} size={22} ink={FG} dots={false} />
      <rect x="64" y="70" width="32" height="12" fill={dots(p, 'f')} />
      </g>
    </>
  )
}

// 2. The conversation: a question, an answer, and references we like or cannot stand.
function InterviewArt({ p }: P) {
  const ask = 'M10 12H78V40H34L22 52V40H10Z'
  const answer = 'M70 34H146V62H132V74L118 62H70Z'
  return (
    <>
      <Defs p={p} />
      <g transform="translate(20 0)">
      <path d={ask} fill={dots(p, 'm')} transform={TWIN} />
      <path d={ask} fill={PLANE} />
      <rect x="18" y="20" width="44" height="12" fill={dots(p, 'm')} />
      <path d={answer} fill={dots(p, 'a')} transform={TWIN} />
      <path d={answer} fill={ACC} />
      <path d="M101 42C101 33 117 33 117 42C117 49 109 49 109 55" stroke={FG} strokeWidth="5" fill="none" />
      <rect x="106.5" y="58" width="5" height="5" fill={FG} />
      {/* three references: two kept, one struck out */}
      {[12, 54, 96].map((x, i) => (
        <g key={x}>
          <rect x={x} y="72" width="36" height="22" fill={i === 1 ? dots(p, 'm') : PLANE} />
          {i === 0 && <rect x={x + 8} y="78" width="20" height="10" fill={ACC} />}
          {i === 2 && <circle cx={x + 18} cy="83" r="6" fill={ACC} />}
          {i === 1 && <path d={`M${x} 94L${x + 36} 72`} stroke={INK} strokeWidth="3.5" />}
        </g>
      ))}
      </g>
    </>
  )
}

// 3. Three routes: the same board, three different marks.
function RoutesArt({ p }: P) {
  return (
    <>
      <Defs p={p} />
      <g transform="translate(20 0)">
      {[2, 58, 114].map((x) => (
        <g key={x}>
          <rect x={x} y="14" width="44" height="72" fill={dots(p, 'm')} transform={TWIN} />
          <rect x={x} y="14" width="44" height="72" fill={PLANE} />
        </g>
      ))}
      {/* a bar through a word */}
      <rect x="10" y="52" width="28" height="14" fill={dots(p, 'm')} />
      <rect x="6" y="48" width="36" height="5" fill={ACC} />
      {/* stacked bands */}
      <rect x="66" y="26" width="28" height="12" fill={ACC} />
      <rect x="66" y="42" width="28" height="12" fill={dots(p, 'a')} />
      <rect x="66" y="58" width="28" height="12" fill={dots(p, 'm')} />
      {/* a ring of discs around a gap */}
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const r = (a * Math.PI) / 180
        return <circle key={a} cx={136 + 14 * Math.cos(r)} cy={50 + 14 * Math.sin(r)} r={a === 0 ? 5.5 : 4} fill={a === 0 ? ACC : MUTE} />
      })}
      </g>
    </>
  )
}

// 4. One route pushed further: the chosen board and a grid of its uses.
function DeepenArt({ p }: P) {
  const sizes = [8, 5, 7, 6]
  return (
    <>
      <Defs p={p} />
      <g transform="translate(20 0)">
      <rect x="8" y="14" width="64" height="74" fill={dots(p, 'a')} transform={TWIN} />
      <rect x="8" y="14" width="64" height="74" fill={ACC} />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const r = (a * Math.PI) / 180
        return <circle key={a} cx={40 + 17 * Math.cos(r)} cy={46 + 17 * Math.sin(r)} r={a === 0 ? 7 : 5.5} fill={FG} />
      })}
      <rect x="18" y="72" width="44" height="9" fill={dots(p, 'f')} />
      {/* shaft of dots, head solid */}
      <DotLine x1={80} y1={51} x2={93} y2={51} step={4} r={1.1} />
      <path d="M95 44L106 51L95 58Z" fill={ACC} />
      {[0, 1, 2, 3].map((i) => {
        const x = 112 + (i % 2) * 26
        const y = 16 + Math.floor(i / 2) * 38
        const on = i === 3
        return (
          <g key={i}>
            <rect x={x} y={y} width="22" height="32" fill={dots(p, 'm')} transform="translate(3 -3)" />
            <rect x={x} y={y} width="22" height="32" fill={on ? ACC : PLANE} />
            <circle cx={x + 11} cy={y + 14} r={sizes[i]} fill={on ? FG : ACC} />
            <rect x={x + 4} y={y + 25} width="14" height="3" fill={on ? dots(p, 'f') : dots(p, 'm')} />
          </g>
        )
      })}
      </g>
    </>
  )
}

// 5. Everywhere: the mark in the middle, its uses around it.
function EverywhereArt({ p }: P) {
  const links: [number, number, number, number][] = [
    [66, 40, 44, 30],
    [94, 40, 118, 30],
    [66, 62, 42, 72],
    [94, 62, 120, 72],
  ]
  return (
    <>
      <Defs p={p} />
      <g transform="translate(20 0)">
      {links.map(([x1, y1, x2, y2], i) => (
        <DotLine key={i} x1={x1} y1={y1} x2={x2} y2={y2} step={4.2} r={1} fill={MUTE} />
      ))}
      <rect x="62" y="34" width="36" height="32" fill={dots(p, 'a')} transform={TWIN} />
      <rect x="62" y="34" width="36" height="32" fill={ACC} />
      <MiniMark prefix={`${p}c`} x={70} y={39} size={20} ink={FG} dots={false} />
      {/* business card */}
      <rect x="0" y="10" width="42" height="26" fill={dots(p, 'm')} transform={TWIN} />
      <rect x="0" y="10" width="42" height="26" fill={PLANE} />
      <circle cx="10" cy="20" r="4.5" fill={ACC} />
      <rect x="6" y="27" width="28" height="5" fill={dots(p, 'm')} />
      {/* browser window */}
      <rect x="116" y="8" width="44" height="34" fill={dots(p, 'm')} transform="translate(4 -3)" />
      <rect x="116" y="8" width="44" height="34" fill={PLANE} />
      <rect x="116" y="8" width="44" height="7" fill={ACC} />
      <circle cx="130" cy="28" r="7" fill={ACC} />
      <rect x="141" y="24" width="14" height="10" fill={dots(p, 'm')} />
      {/* phone */}
      <rect x="14" y="56" width="24" height="38" fill={dots(p, 'm')} transform={TWIN} />
      <rect x="14" y="56" width="24" height="38" fill={PLANE} />
      <circle cx="26" cy="70" r="5" fill={ACC} />
      <rect x="19" y="82" width="14" height="7" fill={dots(p, 'm')} />
      {/* letterhead */}
      <rect x="122" y="56" width="34" height="38" fill={dots(p, 'm')} transform={TWIN} />
      <rect x="122" y="56" width="34" height="38" fill={PLANE} />
      <circle cx="131" cy="65" r="3.5" fill={ACC} />
      <rect x="128" y="74" width="22" height="14" fill={dots(p, 'm')} />
      </g>
    </>
  )
}

const ART: Record<StepKey, (props: P) => React.JSX.Element> = {
  s1: ExistingArt,
  s2: InterviewArt,
  s3: RoutesArt,
  s4: DeepenArt,
  s5: EverywhereArt,
}

// Five steps as a flow: a dashed line runs from node to node, each step with its drawing.
export function DesignProcess() {
  const t = useTranslations('design.process')
  const uid = useSvgId()

  return (
    <section className="dev-section" id="methode" aria-labelledby="design-process-heading">
      <div className="dev-section-header">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="dev-section-h2" id="design-process-heading">
          {t('h2')}
        </h2>
        <p className="dev-section-lead">{t('lead')}</p>
      </div>

      <ol className="design-flow" role="list">
        {STEP_KEYS.map((key) => {
          const Art = ART[key]
          return (
            <li key={key} className="design-flow-step">
              <span className="design-flow-chev" aria-hidden="true" />
              <span className="design-flow-node" aria-hidden="true">
                {t(`steps.${key}.num`)}
              </span>
              <div className="design-flow-visual">
                <svg viewBox="0 0 200 100" aria-hidden="true" focusable="false">
                  <Art p={`${uid}${key}`} />
                </svg>
              </div>
              <div className="design-flow-body">
                <p className="label design-flow-tag">{t(`steps.${key}.tag`)}</p>
                <h3 className="dev-process-title">{t(`steps.${key}.title`)}</h3>
                <p className="dev-process-text">{t(`steps.${key}.text`)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
