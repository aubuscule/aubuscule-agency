import { DotPattern, useSvgId } from '@/components/shared/Dots'

// Hero illustration: two units of a studio rack, in the language of the Aubuscule mark.
// Flat solid planes in the accent, each with a dotted twin pushed up and to the right (the crescent
// behind the disc); the rack ears and the switch slots are dot fields instead of screws and bevels.
// Unit 1 is a patch bay: one cable leaves a single input, runs along one bus and drops on three outputs
// (typed once, sent everywhere). Unit 2 has six switches, two on (two automations already run).
// Marks are language-neutral (IN, OUT, 01-06); the accessible name comes from the page's i18n.
const X = [70, 138, 206, 274, 342, 410]
const NUM = ['01', '02', '03', '04', '05', '06']
const SOURCE = 1
const TARGETS = [0, 3, 5]
const LIT = [0, 3]
const BUS = 106
const FG = 'var(--accent-fg)'
const ACC = 'var(--accent)'

export function HeroRack({ label }: { label: string }) {
  const p = useSvgId()
  const dotsAcc = `url(#${p}a)`
  const dotsFg = `url(#${p}f)`
  const twin = 'translate(12 -10)'
  const cable = TARGETS.map((t) => `M${X[SOURCE]} 62V${BUS}H${X[t]}V146`).join('')

  return (
    <svg className="rk" viewBox="0 -12 494 358" role="img" aria-label={label}>
      <defs>
        <DotPattern id={`${p}a`} fill={ACC} size={6} r={1.35} />
        <DotPattern id={`${p}f`} fill={FG} size={5} r={1.05} />
      </defs>

      {/* unit 1: patch bay */}
      <rect x="0" y="0" width="480" height="206" fill={dotsAcc} transform={twin} />
      <rect x="0" y="0" width="480" height="206" fill={ACC} />
      <rect x="0" y="0" width="26" height="206" fill={dotsFg} />
      <rect x="454" y="0" width="26" height="206" fill={dotsFg} />
      <text className="rk-txt" fill={FG} transform="translate(46 62) rotate(-90)" textAnchor="middle">IN</text>
      <text className="rk-txt" fill={FG} transform="translate(46 146) rotate(-90)" textAnchor="middle">OUT</text>
      {X.map((x, i) => (
        <g key={`j${i}`}>
          <text className="rk-txt" fill={FG} x={x} y="30" textAnchor="middle">{NUM[i]}</text>
          <circle cx={x} cy={62} r="14" fill={FG} />
          <circle cx={x} cy={62} r="6.5" fill={ACC} />
          <circle cx={x} cy={146} r="14" fill={FG} />
          <circle cx={x} cy={146} r="6.5" fill={ACC} />
          <text className="rk-txt" fill={FG} x={x} y="186" textAnchor="middle">{NUM[i]}</text>
        </g>
      ))}
      {/* the cable: one source, one bus, three destinations */}
      <path d={cable} fill="none" stroke={FG} strokeWidth="6" strokeLinejoin="miter" />
      <rect x={X[SOURCE] - 8} y="54" width="16" height="16" fill={FG} />
      <rect x={X[SOURCE] - 3} y="59" width="6" height="6" fill={ACC} />
      {TARGETS.map((t) => (
        <g key={`p${t}`}>
          <rect x={X[t] - 8} y="138" width="16" height="16" fill={FG} />
          <rect x={X[t] - 3} y="143" width="6" height="6" fill={ACC} />
        </g>
      ))}

      {/* unit 2: six switches */}
      <rect x="0" y="226" width="480" height="120" fill={dotsAcc} transform={twin} />
      <rect x="0" y="226" width="480" height="120" fill={ACC} />
      <rect x="0" y="226" width="26" height="120" fill={dotsFg} />
      <rect x="454" y="226" width="26" height="120" fill={dotsFg} />
      {X.map((x, i) => {
        const on = LIT.includes(i)
        return (
          <g key={`s${i}`}>
            <circle cx={x} cy={246} r="5.5" fill={on ? FG : ACC} stroke={FG} strokeWidth="2" />
            <rect x={x - 11} y={260} width="22" height="46" fill={dotsFg} />
            <rect x={x - 11} y={on ? 260 : 290} width="22" height="16" fill={on ? FG : ACC} stroke={FG} strokeWidth="2" />
            <text className="rk-txt" fill={FG} x={x} y="330" textAnchor="middle">{NUM[i]}</text>
          </g>
        )
      })}
    </svg>
  )
}
