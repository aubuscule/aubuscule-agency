import { useTranslations } from 'next-intl'
import { DotsPattern, useDotsId } from '@/components/shared/Dots'

const STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'] as const
type StepKey = (typeof STEP_KEYS)[number]

// One drawing per step on a 200 x 100 board. Same language everywhere: flat planes in front, dotted zones behind
// or inside them (the halftone of the Aubuscule mark), one accent element per drawing. Colours come from the
// theme tokens (illustration.css), so light and dark both work. Decorative: the text carries the meaning.

function Board({ children }: { children: (id: string) => React.ReactNode }) {
  const id = useDotsId()
  return (
    <svg className="il" viewBox="0 0 200 100" aria-hidden="true" focusable="false">
      <defs>
        <DotsPattern id={id} />
        <DotsPattern id={`${id}-inv`} variant="inv" />
      </defs>
      {children(id)}
    </svg>
  )
}

// 1. What exists: a pile of documents. The oldest recede into dots, one is kept.
function ExistingArt() {
  return (
    <Board>
      {(d) => (
        <>
          <rect className="il-sheet" x="50" y="7" width="56" height="70" rx="2" />
          <rect className="il-zone" x="51" y="8" width="54" height="68" rx="1.5" fill={`url(#${d})`} />
          <rect className="il-sheet il-ground" x="72" y="15" width="56" height="70" rx="2" />
          <line className="il-line" x1="77" y1="30" x2="88" y2="30" />
          <line className="il-line" x1="77" y1="38" x2="85" y2="38" />
          <rect className="il-sheet il-sheet--acc" x="94" y="23" width="56" height="70" rx="2" />
          <circle className="il-acc" cx="116" cy="45" r="9" />
          <line className="il-line" x1="102" y1="67" x2="142" y2="67" />
          <line className="il-line" x1="102" y1="75" x2="129" y2="75" />
          <circle className="il-acc" cx="150" cy="23" r="8.5" />
          <path className="il-stroke il-stroke--inv" d="M145.5 23.2 L148.6 26.3 L154.5 19.7" />
        </>
      )}
    </Board>
  )
}

// 2. The conversation: a question and an answer, over what is left unsaid.
function InterviewArt() {
  return (
    <Board>
      {(d) => (
        <>
          <rect className="il-zone" x="128" y="8" width="62" height="36" fill={`url(#${d})`} />
          <rect className="il-zone" x="10" y="58" width="62" height="34" fill={`url(#${d})`} />
          <path className="il-sheet" d="M24 14 H108 a3 3 0 0 1 3 3 V44 a3 3 0 0 1 -3 3 H46 L34 58 V47 H24 a3 3 0 0 1 -3 -3 V17 a3 3 0 0 1 3 -3 Z" />
          <line className="il-line" x1="32" y1="26" x2="98" y2="26" />
          <line className="il-line" x1="32" y1="35" x2="82" y2="35" />
          <path className="il-acc" d="M92 44 H176 a3 3 0 0 1 3 3 V74 a3 3 0 0 1 -3 3 H166 V89 L154 77 H92 a3 3 0 0 1 -3 -3 V47 a3 3 0 0 1 3 -3 Z" />
          <text className="il-txt il-txt--inv" x="134" y="68" textAnchor="middle" style={{ fontSize: 24 }}>?</text>
        </>
      )}
    </Board>
  )
}

// 3. Three routes: three cards on one ground. A flat shape, a dotted one, and the two together.
function RoutesArt() {
  return (
    <Board>
      {(d) => (
        <>
          <rect className="il-ground" x="8" y="8" width="184" height="84" rx="3" />
          {[15, 75, 135].map((x) => (
            <rect key={x} className="il-sheet" x={x} y="17" width="50" height="66" rx="2" />
          ))}
          {/* 1: flat */}
          <circle className="il-acc" cx="40" cy="42" r="14" />
          {/* 2: dotted */}
          <circle className="il-zone" cx="100" cy="42" r="14" fill={`url(#${d})`} />
          <circle className="il-stroke" cx="100" cy="42" r="14" strokeWidth="1.2" />
          {/* 3: flat in front of dotted */}
          <circle className="il-zone" cx="165" cy="45" r="15" fill={`url(#${d})`} />
          <circle className="il-acc" cx="157" cy="37" r="9" />
          {[40, 100, 160].map((c) => (
            <g key={c}>
            <line className="il-line" x1={c - 15} y1="67" x2={c + 15} y2="67" />
            <line className="il-line" x1={c - 15} y1="74" x2={c + 4} y2="74" />
            </g>
          ))}
        </>
      )}
    </Board>
  )
}

// 4. One route pushed further: the mark, its palette, its typeface.
function DeepenArt() {
  return (
    <Board>
      {(d) => (
        <>
          <rect className="il-acc" x="14" y="12" width="68" height="76" rx="2" />
          <circle fill={`url(#${d}-inv)`} cx="48" cy="46" r="26" />
          <circle className="il-acc" cx="48" cy="46" r="17" />
          <circle className="il-inv" cx="48" cy="46" r="9" />
          <line className="il-line il-line--inv" x1="26" y1="78" x2="52" y2="78" />

          <rect className="il-ground" x="92" y="12" width="94" height="76" rx="2" />
          <rect className="il-acc" x="100" y="20" width="22" height="22" rx="1.5" />
          <rect className="il-ink" x="127" y="20" width="22" height="22" rx="1.5" />
          <rect className="il-sheet" x="154" y="20" width="22" height="22" rx="1.5" />
          <rect className="il-zone" x="155" y="21" width="20" height="20" fill={`url(#${d})`} />
          <text className="il-display" x="100" y="78" style={{ fontSize: 28 }}>Aa</text>
          <line className="il-line" x1="142" y1="58" x2="178" y2="58" />
          <line className="il-line" x1="142" y1="67" x2="170" y2="67" />
          <line className="il-line" x1="142" y1="76" x2="176" y2="76" />
        </>
      )}
    </Board>
  )
}

// 5. Everywhere: one identity on the web, on a phone, on paper, over a dotted halo.
function EverywhereArt() {
  return (
    <Board>
      {(d) => (
        <>
          <circle className="il-zone" cx="100" cy="50" r="46" fill={`url(#${d})`} />
          {/* browser */}
          <rect className="il-sheet" x="62" y="18" width="80" height="48" rx="2" />
          <line className="il-line" x1="62" y1="27" x2="142" y2="27" style={{ strokeWidth: 1 }} />
          <circle className="il-acc" cx="79" cy="45" r="7" />
          <line className="il-line" x1="92" y1="41" x2="130" y2="41" />
          <line className="il-line" x1="92" y1="49" x2="122" y2="49" />
          <line className="il-line" x1="92" y1="57" x2="126" y2="57" />
          {/* phone */}
          <rect className="il-sheet il-sheet--acc" x="130" y="40" width="28" height="52" rx="4" />
          <circle className="il-acc" cx="144" cy="56" r="5" />
          <line className="il-line" x1="137" y1="70" x2="151" y2="70" />
          <line className="il-line" x1="137" y1="77" x2="147" y2="77" />
          {/* business card */}
          <rect className="il-acc" x="40" y="62" width="54" height="30" rx="2" />
          <circle className="il-inv" cx="52" cy="72" r="4.5" />
          <line className="il-line il-line--inv" x1="48" y1="83" x2="82" y2="83" />
        </>
      )}
    </Board>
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
                <Art />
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
