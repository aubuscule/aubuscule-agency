import { useId } from 'react'

// Shared vocabulary of the illustrations, taken from the Aubuscule mark: a flat plane of solid ink,
// and behind it a twin of the same outline filled with a tilted grid of dots (the crescent of the mark).
// Everything secondary (text, shadow, context) is dots; everything primary is flat solid.

/** A prefix safe to use in SVG ids, unique per component instance (client navigations included). */
export function useSvgId(): string {
  const raw = useId()
  return 'i' + raw.replace(/[^a-zA-Z0-9]/g, '')
}

/** Tilted dot grid, same 8 degrees as the mark. Use as fill={`url(#${id})`}. */
export function DotPattern({
  id,
  fill,
  size = 4,
  r = 0.85,
  rotate = 8,
}: {
  id: string
  fill: string
  size?: number
  r?: number
  rotate?: number
}) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform={`rotate(${rotate})`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill={fill} />
    </pattern>
  )
}

/** A line made of dots, for links and arrow shafts. */
export function DotLine({
  x1,
  y1,
  x2,
  y2,
  step = 4.5,
  r = 1,
  fill = 'var(--accent)',
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  step?: number
  r?: number
  fill?: string
}) {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const n = Math.max(1, Math.round(len / step))
  return (
    <g fill={fill}>
      {Array.from({ length: n + 1 }, (_, i) => (
        <circle key={i} cx={x1 + ((x2 - x1) * i) / n} cy={y1 + ((y2 - y1) * i) / n} r={r} />
      ))}
    </g>
  )
}

/**
 * The mark at small size: a flat disc with its bite cut out of the upper right, and the dotted crescent behind it.
 * Same construction as Mark.tsx (the dots are coarser so they survive at 20 px).
 */
export function MiniMark({
  prefix,
  x,
  y,
  size,
  ink = 'var(--accent)',
  dots = true,
}: {
  prefix: string
  x: number
  y: number
  size: number
  ink?: string
  dots?: boolean
}) {
  const bite = `${prefix}b`
  const halo = `${prefix}h`
  const pat = `${prefix}p`
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <mask id={bite}>
          <rect width="100" height="100" fill="#fff" />
          <circle cx="63" cy="39" r="29" fill="#000" />
        </mask>
        <mask id={halo}>
          <rect width="100" height="100" fill="#000" />
          <circle cx="57" cy="47" r="35" fill="#fff" />
          <circle cx="50" cy="51" r="30" fill="#000" />
        </mask>
        <DotPattern id={pat} fill={ink} size={7} r={1.8} />
      </defs>
      {dots && <rect width="100" height="100" fill={`url(#${pat})`} mask={`url(#${halo})`} />}
      <circle cx="50" cy="51" r="29" fill={ink} mask={`url(#${bite})`} />
    </svg>
  )
}
