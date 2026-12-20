import { useId } from 'react'

// Illustration language shared by /design, /automation-ai and /dev: flat planes in front, dotted zones behind or inside.
// The dots echo the Aubuscule mark (same proportions: radius ~ 19% of the pitch); the colours live in illustration.css.

/** A pattern id that is safe in url(#...) and unique per rendered SVG. */
export function useDotsId() {
  return `dots-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}

/** The dot grid, to put in <defs>. `variant="inv"` draws it in --accent-fg, for dots on an accent plane. */
export function DotsPattern({ id, pitch = 4, r = 0.78, variant }: { id: string; pitch?: number; r?: number; variant?: 'inv' }) {
  return (
    <pattern id={id} width={pitch} height={pitch} patternUnits="userSpaceOnUse">
      <circle className={variant === 'inv' ? 'il-dot il-dot--inv' : 'il-dot'} cx={pitch / 2} cy={pitch / 2} r={r} />
    </pattern>
  )
}
