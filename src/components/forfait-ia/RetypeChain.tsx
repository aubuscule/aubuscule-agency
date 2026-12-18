import { useTranslations } from 'next-intl'

const ROW_KEYS = ['mail', 'sheet', 'quote', 'planning', 'invoice'] as const

// The page's signature: one piece of information, typed again in every tool.
// `after` shows the same chain once the tools are connected: typed once,
// filled in everywhere else.
export function RetypeChain({ after = false }: { after?: boolean }) {
  const t = useTranslations('forfaitIa.chain')
  const caption = after ? t('captionAfter') : t('caption')

  return (
    <figure className={`fia-chain card${after ? ' fia-chain--after' : ''}`}>
      <span className="label fia-chain-label">{t('label')}</span>
      <ol className="fia-chain-rows" role="list">
        {ROW_KEYS.map((key, i) => {
          const auto = after && i > 0
          return (
            <li key={key} className={`fia-chain-row${auto ? ' fia-chain-row--auto' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="fia-chain-tool">{t(`rows.${key}`)}</span>
              <span className="fia-chain-value">{t('value')}</span>
              <span className="fia-chain-tag">{auto ? t('auto') : ''}</span>
            </li>
          )
        })}
      </ol>
      <figcaption className="fia-chain-caption">{caption}</figcaption>
    </figure>
  )
}
