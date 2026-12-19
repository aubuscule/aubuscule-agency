import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'
import { SHOW_TRANSVERSALE } from '@/lib/site'

type Messages = Record<string, unknown> & { design: Record<string, unknown> & { work: Record<string, unknown> } }

// Every message ships to the client, so the Transversale copy is removed from the
// messages themselves while the switch is off, not only from the rendered card.
function withoutTransversale(messages: Messages): Messages {
  const { transversale, ...work } = messages.design.work
  const { sheet, ...design } = messages.design
  return { ...messages, design: { ...design, work } }
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !routing.locales.includes(locale as typeof routing.locales[number])) {
    locale = routing.defaultLocale
  }
  const messages = (await import(`./messages/${locale}.json`)).default as Messages
  return {
    locale,
    messages: SHOW_TRANSVERSALE ? messages : withoutTransversale(messages),
  }
})
