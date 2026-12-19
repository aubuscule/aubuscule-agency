import { useTranslations } from 'next-intl'

const STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'] as const
type StepKey = (typeof STEP_KEYS)[number]

// One small line drawing per step, all on a 160 x 100 board. Strokes and fills read the theme tokens
// (classes in design.css), so the drawings follow the light and dark themes. Decorative: the text carries the meaning.

// 1. What exists: a fan of old documents, one kept, one crossed out.
function ExistingArt() {
  return (
    <>
      <g transform="rotate(-8 56 54)">
        <rect className="fl-paper" x="30" y="20" width="52" height="62" rx="2" />
        <line className="fl-faint" x1="38" y1="34" x2="72" y2="34" />
        <line className="fl-faint" x1="38" y1="42" x2="66" y2="42" />
        <path className="fl-cross" d="M42 52 L70 74 M70 52 L42 74" />
      </g>
      <g transform="rotate(7 108 52)">
        <rect className="fl-paper" x="82" y="18" width="52" height="64" rx="2" />
        <circle className="fl-dot" cx="98" cy="34" r="6" />
        <line className="fl-faint" x1="90" y1="50" x2="124" y2="50" />
        <line className="fl-faint" x1="90" y1="58" x2="116" y2="58" />
        <line className="fl-faint" x1="90" y1="66" x2="120" y2="66" />
      </g>
      <rect className="fl-paper fl-keep" x="54" y="30" width="52" height="60" rx="2" />
      <rect className="fl-soft" x="62" y="40" width="20" height="14" rx="1" />
      <line className="fl-faint" x1="62" y1="64" x2="96" y2="64" />
      <line className="fl-faint" x1="62" y1="72" x2="86" y2="72" />
      <circle className="fl-badge" cx="106" cy="30" r="9" />
      <path className="fl-badge-mark" d="M101.5 30 L105 33.5 L111 26.5" />
    </>
  )
}

// 2. The conversation: two bubbles, and references we like or cannot stand.
function InterviewArt() {
  return (
    <>
      <path className="fl-paper" d="M16 14 H80 a3 3 0 0 1 3 3 V40 a3 3 0 0 1 -3 3 H36 L26 53 V43 H16 a3 3 0 0 1 -3 -3 V17 a3 3 0 0 1 3 -3 Z" />
      <line className="fl-faint" x1="22" y1="23" x2="72" y2="23" />
      <line className="fl-faint" x1="22" y1="31" x2="62" y2="31" />
      <path className="fl-bubble" d="M80 36 H144 a3 3 0 0 1 3 3 V60 a3 3 0 0 1 -3 3 H134 V73 L124 63 H80 a3 3 0 0 1 -3 -3 V39 a3 3 0 0 1 3 -3 Z" />
      <text className="fl-glyph" x="112" y="55" textAnchor="middle">?</text>
      {[22, 56, 90].map((x, i) => (
        <g key={x}>
          <rect className="fl-paper" x={x} y="72" width="32" height="20" rx="2" />
          {i === 1 ? (
            <path className="fl-cross" d="M66 78 L78 86 M78 78 L66 86" />
          ) : (
            <path className="fl-tick" d={`M${x + 10} 82 L${x + 14} 86 L${x + 22} 77`} />
          )}
        </g>
      ))}
    </>
  )
}

// 3. Three routes: the same board, three different marks.
function RoutesArt() {
  return (
    <>
      {[12, 60, 108].map((x) => (
        <rect key={x} className="fl-paper" x={x} y="16" width="40" height="68" rx="2" />
      ))}
      {/* a bar through a word */}
      <line className="fl-faint" x1="20" y1="64" x2="44" y2="64" />
      <line className="fl-faint" x1="20" y1="72" x2="38" y2="72" />
      <path className="fl-stroke-acc" d="M18 40 L46 30" />
      {/* stacked bands */}
      <rect className="fl-dot" x="68" y="28" width="24" height="6" />
      <rect className="fl-soft" x="68" y="38" width="24" height="6" />
      <rect className="fl-soft" x="68" y="48" width="24" height="6" />
      <line className="fl-faint" x1="68" y1="64" x2="92" y2="64" />
      <line className="fl-faint" x1="68" y1="72" x2="86" y2="72" />
      {/* dots around a gap */}
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const r = (a * Math.PI) / 180
        return <circle key={a} className={a === 0 ? 'fl-dot' : 'fl-soft'} cx={128 + 11 * Math.cos(r)} cy={42 + 11 * Math.sin(r)} r="4" />
      })}
      <line className="fl-faint" x1="116" y1="64" x2="140" y2="64" />
      <line className="fl-faint" x1="116" y1="72" x2="134" y2="72" />
    </>
  )
}

// 4. One route pushed further: the chosen board and a grid of its uses.
function DeepenArt() {
  return (
    <>
      <rect className="fl-paper fl-keep" x="12" y="14" width="62" height="72" rx="2" />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const r = (a * Math.PI) / 180
        return <circle key={a} className={a % 120 === 0 ? 'fl-dot' : 'fl-soft'} cx={43 + 15 * Math.cos(r)} cy={42 + 15 * Math.sin(r)} r="6" />
      })}
      <line className="fl-faint" x1="22" y1="68" x2="64" y2="68" />
      <line className="fl-faint" x1="22" y1="76" x2="52" y2="76" />
      <path className="fl-arrow" d="M80 50 H96 M91 45 L96 50 L91 55" />
      {[0, 1, 2, 3].map((i) => {
        const x = 104 + (i % 2) * 26
        const y = 18 + Math.floor(i / 2) * 36
        return (
          <g key={i}>
            <rect className={i === 3 ? 'fl-fill-acc' : 'fl-paper'} x={x} y={y} width="22" height="30" rx="2" />
            <circle className={i === 3 ? 'fl-dot-inv' : i === 1 ? 'fl-dot' : 'fl-soft'} cx={x + 11} cy={y + 12} r={i === 2 ? 4 : 6} />
            <line className={i === 3 ? 'fl-line-inv' : 'fl-faint'} x1={x + 5} y1={y + 23} x2={x + 17} y2={y + 23} />
          </g>
        )
      })}
    </>
  )
}

// 5. Everywhere: the mark in the middle, its uses around it.
function EverywhereArt() {
  return (
    <>
      <path className="fl-link" d="M68 40 L44 28 M92 40 L116 28 M68 60 L44 72 M92 60 L116 72" />
      <rect className="fl-paper fl-keep" x="62" y="34" width="36" height="32" rx="2" />
      <circle className="fl-dot" cx="80" cy="50" r="9" />
      {/* business card */}
      <rect className="fl-paper" x="12" y="14" width="40" height="26" rx="2" />
      <circle className="fl-dot" cx="21" cy="23" r="3.5" />
      <line className="fl-faint" x1="18" y1="32" x2="44" y2="32" />
      {/* browser window */}
      <rect className="fl-paper" x="108" y="12" width="42" height="32" rx="2" />
      <line className="fl-faint" x1="108" y1="19" x2="150" y2="19" />
      <rect className="fl-soft" x="113" y="24" width="18" height="14" rx="1" />
      <line className="fl-faint" x1="135" y1="28" x2="145" y2="28" />
      <line className="fl-faint" x1="135" y1="34" x2="143" y2="34" />
      {/* phone */}
      <rect className="fl-paper" x="22" y="58" width="22" height="36" rx="3" />
      <circle className="fl-dot" cx="33" cy="70" r="4" />
      <line className="fl-faint" x1="27" y1="82" x2="39" y2="82" />
      {/* letterhead */}
      <rect className="fl-paper" x="114" y="56" width="30" height="38" rx="2" />
      <circle className="fl-dot" cx="122" cy="64" r="3" />
      <line className="fl-faint" x1="120" y1="76" x2="138" y2="76" />
      <line className="fl-faint" x1="120" y1="82" x2="134" y2="82" />
    </>
  )
}

const ART: Record<StepKey, () => React.JSX.Element> = {
  s1: ExistingArt,
  s2: InterviewArt,
  s3: RoutesArt,
  s4: DeepenArt,
  s5: EverywhereArt,
}

// Five steps as a flow: a dashed line runs from node to node, each step with its drawing.
export function DesignProcess() {
  const t = useTranslations('design.process')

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
                <svg viewBox="0 0 160 100" aria-hidden="true" focusable="false">
                  <Art />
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
