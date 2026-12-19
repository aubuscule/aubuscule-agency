// Hero illustration: two units of a studio rack. A patch bay where one cable leaves a single
// input and lands on three outputs (typed once, sent everywhere), above a module of six
// switches with two lit (two automations already run). Drawn in the site's own ink
// (--accent / --accent-fg, see forfait-ia.css), marks are language-neutral (IN, OUT, 01-06),
// the accessible name comes from the page's i18n.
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
    <g transform={`rotate(${a} ${cx} ${cy})`} className="rk-line">
      <circle cx={cx} cy={cy} r="6" />
      <path d={`M${cx - 4} ${cy}H${cx + 4}M${cx} ${cy - 4}V${cy + 4}`} />
    </g>
  )
}

export function HeroRack({ label }: { label: string }) {
  return (
    <svg className="rk" viewBox="0 0 480 346" role="img" aria-label={label}>
      {/* unit 1: patch bay */}
      <rect className="rk-panel" x="0" y="0" width="480" height="206" rx="3" />
      <rect className="rk-ear" x="0" y="0" width="26" height="206" rx="3" />
      <rect className="rk-ear" x="454" y="0" width="26" height="206" rx="3" />
      <Screw cx={13} cy={20} a={SCREW_ANGLES[0]} />
      <Screw cx={13} cy={186} a={SCREW_ANGLES[1]} />
      <Screw cx={467} cy={20} a={SCREW_ANGLES[2]} />
      <Screw cx={467} cy={186} a={SCREW_ANGLES[3]} />
      <text className="rk-txt" transform="translate(42 62) rotate(-90)" textAnchor="middle">IN</text>
      <text className="rk-txt" transform="translate(42 146) rotate(-90)" textAnchor="middle">OUT</text>
      {X.map((x, i) => (
        <g key={`in${i}`}>
          <text className="rk-txt rk-num" x={x} y="32" textAnchor="middle">{NUM[i]}</text>
          <circle className="rk-jack" cx={x} cy={62} r="14" />
          <circle className="rk-hole" cx={x} cy={62} r="7.5" />
        </g>
      ))}
      <line className="rk-rule" x1="46" x2="434" y1="108" y2="108" />
      {X.map((x, i) => (
        <g key={`out${i}`}>
          <circle className="rk-jack" cx={x} cy={146} r="14" />
          <circle className="rk-hole" cx={x} cy={146} r="7.5" />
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
            <rect className="rk-plug" x={x1 - 5} y={y1 - 6} width="10" height="16" rx="2" />
            <rect className="rk-plug" x={x2 - 5} y={y2 - 10} width="10" height="16" rx="2" />
          </g>
        )
      })}

      {/* unit 2: six switches */}
      <rect className="rk-panel" x="0" y="226" width="480" height="120" rx="3" />
      <rect className="rk-ear" x="0" y="226" width="26" height="120" rx="3" />
      <rect className="rk-ear" x="454" y="226" width="26" height="120" rx="3" />
      <Screw cx={13} cy={246} a={SCREW_ANGLES[4]} />
      <Screw cx={13} cy={326} a={SCREW_ANGLES[5]} />
      <Screw cx={467} cy={246} a={SCREW_ANGLES[6]} />
      <Screw cx={467} cy={326} a={SCREW_ANGLES[7]} />
      {X.map((x, i) => {
        const on = LIT.includes(i)
        return (
          <g key={`s${i}`}>
            <circle className={on ? 'rk-led rk-led--on' : 'rk-led'} cx={x} cy={246} r="5" />
            <rect className="rk-slot" x={x - 10} y={262} width="20" height="40" rx="10" />
            <circle className={on ? 'rk-lever rk-lever--on' : 'rk-lever'} cx={x} cy={on ? 274 : 290} r="7" />
            <text className="rk-txt rk-num" x={x} y="326" textAnchor="middle">{NUM[i]}</text>
          </g>
        )
      })}
    </svg>
  )
}
