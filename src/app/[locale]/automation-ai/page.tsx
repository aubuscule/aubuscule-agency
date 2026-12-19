import { setRequestLocale } from 'next-intl/server'
import '@/components/forfait-ia/forfait-ia.css'
import { ForfaitIaPage } from '@/components/forfait-ia/ForfaitIaPage'

export default async function AutomationAiRoute({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  return <ForfaitIaPage />
}
