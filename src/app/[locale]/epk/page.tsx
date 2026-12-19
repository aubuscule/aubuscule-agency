import { setRequestLocale } from 'next-intl/server'
import '@/components/epk/epk.css'
import { EpkPage } from '@/components/epk/EpkPage'

export default async function EpkRoute({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  return <EpkPage />
}
