'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

export const CONTACT_EMAIL = 'contact@aubuscule.com'
const SIZE_KEYS = ['lt20', '20to50', '50to200', 'gt200'] as const

// No backend: the form composes an email in the visitor's mail app,
// like the agency contact form. The address stays visible as a fallback.
export function CallRequestForm() {
  const t = useTranslations('forfaitIa.form')
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const name = get('name')
    const size = get('size') as (typeof SIZE_KEYS)[number]

    const body = [
      `${t('labelName')} : ${name}`,
      `${t('labelCompany')} : ${get('company')}`,
      `${t('labelEmail')} : ${get('email')}`,
      `${t('labelSize')} : ${SIZE_KEYS.includes(size) ? t(`sizeOptions.${size}`) : ''}`,
      '',
      `${t('labelRetype')} :`,
      get('retype'),
    ].join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      t('mailSubject', { name }),
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="card fia-form fia-form-success" role="status">
        <p className="fia-form-success-title">{t('successTitle')}</p>
        <p className="fia-form-success-sub">{t('successSub')}</p>
        <p className="fia-form-success-sub">
          {t('successFallback')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    )
  }

  return (
    <form className="card fia-form" onSubmit={handleSubmit}>
      <div className="fia-form-row">
        <label className="fia-field">
          <span className="label-sm fia-field-label">{t('labelName')}</span>
          <input className="fia-input" name="name" type="text" required autoComplete="name" />
        </label>
        <label className="fia-field">
          <span className="label-sm fia-field-label">{t('labelCompany')}</span>
          <input className="fia-input" name="company" type="text" required autoComplete="organization" />
        </label>
      </div>
      <div className="fia-form-row">
        <label className="fia-field">
          <span className="label-sm fia-field-label">{t('labelEmail')}</span>
          <input className="fia-input" name="email" type="email" required autoComplete="work email" />
        </label>
        <label className="fia-field">
          <span className="label-sm fia-field-label">{t('labelSize')}</span>
          <span className="fia-select-wrap">
            <select className="fia-input fia-select" name="size" required defaultValue="">
              <option value="" disabled hidden />
              {SIZE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(`sizeOptions.${key}`)}
                </option>
              ))}
            </select>
          </span>
        </label>
      </div>
      <label className="fia-field">
        <span className="label-sm fia-field-label">
          {t('labelRetype')} <span className="fia-optional">({t('optional')})</span>
        </span>
        <textarea className="fia-input fia-textarea" name="retype" rows={3} placeholder={t('placeholderRetype')} />
      </label>
      <div className="fia-form-footer">
        <button type="submit" className="btn-primary">
          {t('submit')}
        </button>
        <p className="fia-form-notice">{t('notice')}</p>
      </div>
    </form>
  )
}
