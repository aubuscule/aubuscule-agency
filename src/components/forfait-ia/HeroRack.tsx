import { DotsPattern, useDotsId } from '@/components/shared/Dots'

// Hero illustration: two units of a studio rack. A patch bay where one cable leaves a single
// input and lands on three outputs (typed once, sent everywhere), above a module of six
// switches with two lit (two automations already run).
// Language of the site's illustrations (see illustration.css): flat planes stacked front to back
// (panel, recessed plate, jacks) and dotted zones for what is live: the bus the cables cross, the
// track of a switch that is on. One accent for the signal. Marks are language-neutral (IN, OUT,
// 01-06), the accessible name comes from the page's i18n.
const X = [70, 138, 206, 274, 342, 410]
const SCREW_ANGLES = [12, 71, 38, 160, 104, 27, 133, 58]
const NUM = ['01', '02', '03', '04', '05', '06']
const SOURCE = 1
const TARGETS = [0, 3, 5]
const LIT = [0, 3]
// each cable hangs a little differently: a stiff bundle at the plug, a free sag in between
const SAG = [58, 74, 66]

function Screw({ cx, cy, a }: { cx: number; cy: number; a: number }) {
  return (
    <g transform={`rotate(${a} ${cx} ${cy})`} className="rk-screw">
      <circle cx={cx} cy={cy} r="5.5" />
      <path d={`M${cx - 3.5} ${cy}H${cx + 3.5}`} />
    </g>
  )
}

function Unit({ y, h, screws }: { y: number; h: number; screws: [number, number, number, number] }) {
  return (
    <>
      <rect className="il-sheet" x="0.5" y={y + 0.5} width="479" height={h - 1} rx="3" />
      <rect className="il-tint" x="1" y={y + 1} width="25" height={h - 2} rx="2.5" />
      <rect className="il-tint" x="454" y={y + 1} width="25" height={h - 2} rx="2.5" />
      <Screw cx={13} cy={y + 20} a={SCREW_ANGLES[screws[0]]} />
      <Screw cx={13} cy={y + h - 20} a={SCREW_ANGLES[screws[1]]} />
      <Screw cx={467} cy={y + 20} a={SCREW_ANGLES[screws[2]]} />
      <Screw cx={467} cy={y + h - 20} a={SCREW_ANGLES[screws[3]]} />
    </>
  )
}

export function HeroRack({ label }: { label: string }) {
  const d = useDotsId()
  return (
    <svg className="rk il" viewBox="0 0 480 346" role="img" aria-label={label}>
      <defs>
        <DotsPattern id={d} pitch={6} r={1.15} />
      </defs>

      {/* unit 1: patch bay */}
      <Unit y={0} h={206} screws={[0, 1, 2, 3]} />
      <rect className="il-ground" x="50" y="12" width="380" height="182" rx="3" />
      {/* the bus: a perforated band between the inputs and the outputs, where the cables cross */}
      <rect className="il-zone" x="50" y="92" width="380" height="32" fill={`url(#${d})`} />
      <text className="rk-txt" transform="translate(38 62) rotate(-90)" textAnchor="middle">IN</text>
      <text className="rk-txt" transform="translate(38 146) rotate(-90)" textAnchor="middle">OUT</text>
      {X.map((x, i) => (
        <g key={`in${i}`}>
          <text className="rk-txt rk-num" x={x} y="34" textAnchor="middle">{NUM[i]}</text>
          <circle className={i === SOURCE ? 'rk-jack rk-jack--live' : 'rk-jack'} cx={x} cy={62} r="14" />
          <circle className="rk-hole" cx={x} cy={62} r="7" />
        </g>
      ))}
      {X.map((x, i) => (
        <g key={`out${i}`}>
          <circle className={TARGETS.includes(i) ? 'rk-jack rk-jack--live' : 'rk-jack'} cx={x} cy={146} r="14" />
          <circle className="rk-hole" cx={x} cy={146} r="7" />
          <text className="rk-txt rk-num" x={x} y="184" textAnchor="middle">{NUM[i]}</text>
        </g>
      ))}
      {/* the patch cables: one source, three destinations */}
      {TARGETS.map((t, k) => {
        const x1 = X[SOURCE]
        const x2 = X[t]
        const y1 = 76
        const y2 = 132
        return (
          <g key={`c${k}`}>
            <path className="rk-cable" d={`M${x1} ${y1}C${x1} ${y1 + SAG[k] * 0.7} ${x2} ${y2 - SAG[k] * 0.7} ${x2} ${y2}`} />
            <rect className="il-acc" x={x1 - 5} y={y1 - 6} width="10" height="16" rx="2" />
            <rect className="il-acc" x={x2 - 5} y={y2 - 10} width="10" height="16" rx="2" />
          </g>
        )
      })}

      {/* unit 2: six switches. A switch that is on gets a dotted track and an accent lever. */}
      <Unit y={226} h={120} screws={[4, 5, 6, 7]} />
      <rect className="il-ground" x="50" y="238" width="380" height="96" rx="3" />
      {X.map((x, i) => {
        const on = LIT.includes(i)
        return (
          <g key={`s${i}`}>
            <circle className={on ? 'rk-led rk-led--on' : 'rk-led'} cx={x} cy={252} r="4.5" />
            <rect className="il-sheet" x={x - 10} y={264} width="20" height="40" rx="10" />
            {on && <rect className="il-zone" x={x - 8.5} y={265.5} width="17" height="37" rx="8.5" fill={`url(#${d})`} />}
            <circle className={on ? 'rk-lever rk-lever--on' : 'rk-lever'} cx={x} cy={on ? 276 : 292} r="7" />
            <text className="rk-txt rk-num" x={x} y="324" textAnchor="middle">{NUM[i]}</text>
          </g>
        )
      })}
    </svg>
  )
}
