'use client'

import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

export const CONTACT_EMAIL = 'contact@aubuscule.com'
const SIZE_KEYS = ['lt20', '20to50', '50to200', 'gt200'] as const
const REQUIRED = ['name', 'company', 'email', 'size'] as const
type Field = (typeof REQUIRED)[number]
const ERROR_KEY: Record<Field, 'errorName' | 'errorCompany' | 'errorEmail' | 'errorSize'> = {
  name: 'errorName',
  company: 'errorCompany',
  email: 'errorEmail',
  size: 'errorSize',
}

// No backend: the form writes the request into the visitor's mail app (mailto), like the
// agency form. Errors are checked on submit and shown under their own field.
export function CallRequestForm({ submitLabel }: { submitLabel: string }) {
  const t = useTranslations('forfaitIa.form')
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, true>>>({})
  const [opened, setOpened] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (key: string) => String(data.get(key) ?? '').trim()

    const next: Partial<Record<Field, true>> = {}
    for (const key of REQUIRED) if (!get(key)) next[key] = true
    if (get('email') && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get('email'))) next.email = true
    setErrors(next)
    const first = REQUIRED.find((key) => next[key])
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      setOpened(false)
      return
    }

    const size = get('size') as (typeof SIZE_KEYS)[number]
    const body = [
      `${t('labelName')} : ${get('name')}`,
      `${t('labelCompany')} : ${get('company')}`,
      `${t('labelEmail')} : ${get('email')}`,
      `${t('labelSize')} : ${SIZE_KEYS.includes(size) ? t(`sizeOptions.${size}`) : ''}`,
      '',
      `${t('labelRetype')} :`,
      get('retype'),
    ].join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      t('mailSubject', { name: get('name') }),
    )}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const errorCount = Object.keys(errors).length
  const describedBy = (key: Field) => (errors[key] ? `fia-${key}-error` : undefined)

  return (
    <form
      ref={formRef}
      className="fia-form"
      action={`mailto:${CONTACT_EMAIL}`}
      method="post"
      encType="text/plain"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="fia-form__row">
        <div className="field">
          <label htmlFor="fia-name">{t('labelName')}</label>
          <input id="fia-name" name="name" type="text" autoComplete="name" aria-invalid={errors.name ? true : undefined} aria-describedby={describedBy('name')} />
          {errors.name && <p className="field__error" id="fia-name-error">{t('errorName')}</p>}
        </div>
        <div className="field">
          <label htmlFor="fia-company">{t('labelCompany')}</label>
          <input id="fia-company" name="company" type="text" autoComplete="organization" aria-invalid={errors.company ? true : undefined} aria-describedby={describedBy('company')} />
          {errors.company && <p className="field__error" id="fia-company-error">{t('errorCompany')}</p>}
        </div>
      </div>
      <div className="fia-form__row">
        <div className="field">
          <label htmlFor="fia-email">{t('labelEmail')}</label>
          <input id="fia-email" name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy('email')} />
          {errors.email && <p className="field__error" id="fia-email-error">{t('errorEmail')}</p>}
        </div>
        <div className="field">
          <label htmlFor="fia-size">{t('labelSize')}</label>
          <span className="fia-select">
            <select id="fia-size" name="size" defaultValue="" aria-invalid={errors.size ? true : undefined} aria-describedby={describedBy('size')}>
              <option value="" disabled hidden />
              {SIZE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(`sizeOptions.${key}`)}
                </option>
              ))}
            </select>
          </span>
          {errors.size && <p className="field__error" id="fia-size-error">{t('errorSize')}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="fia-retype">{t('labelRetype')}</label>
        <textarea id="fia-retype" name="retype" rows={3} />
      </div>
      <div className="fia-form__foot">
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
        <p className="form__status" role="status" data-form-status>
          {errorCount > 0 && t('statusErrors', { count: errorCount })}
          {opened && (
            <>
              {t('successTitle')} {t('successSub')} {t('successFallback')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </>
          )}
        </p>
      </div>
    </form>
  )
}
