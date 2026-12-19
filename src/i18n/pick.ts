import type { AbstractIntlMessages } from 'next-intl'

/**
 * Picks only the dot-separated namespace paths needed by client components on
 * a given route so we don't serialize the full locale dictionary into every
 * page's HTML and RSC payload.
 */
export function pickMessages(
  messages: AbstractIntlMessages,
  paths: readonly string[],
): AbstractIntlMessages {
  const out: AbstractIntlMessages = {}
  for (const path of paths) {
    const parts = path.split('.')
    let src: unknown = messages
    for (const part of parts) {
      if (src == null || typeof src !== 'object' || !(part in src)) {
        src = undefined
        break
      }
      src = (src as Record<string, unknown>)[part]
    }
    if (src === undefined) continue

    let dst: Record<string, unknown> = out
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i]
      if (typeof dst[part] !== 'object' || dst[part] === null) {
        dst[part] = {}
      }
      dst = dst[part] as Record<string, unknown>
    }
    dst[parts[parts.length - 1]] = src
  }
  return out
}
