import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const LOCALES = ['fr', 'en', 'nl']

export function load(locale) {
  const url = new URL(`../src/i18n/messages/${locale}.json`, import.meta.url)
  return JSON.parse(fs.readFileSync(url, 'utf8'))
}

// Flattens an object into dotted key paths. Arrays and primitives are leaves.
export function flattenKeys(obj, prefix = '') {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [prefix]
  return Object.entries(obj).flatMap(([k, v]) => flattenKeys(v, prefix ? `${prefix}.${k}` : k))
}

test('i18n: fr, en et nl ont exactement les mêmes clés', () => {
  const [fr, en, nl] = LOCALES.map(load).map((m) => flattenKeys(m))
  assert.deepEqual(en.filter((k) => !fr.includes(k)), [], 'clés en absentes de fr')
  assert.deepEqual(nl.filter((k) => !fr.includes(k)), [], 'clés nl absentes de fr')
  assert.deepEqual(fr.filter((k) => !en.includes(k) || !nl.includes(k)), [], 'clés fr absentes de en ou nl')
})

test('i18n: libellés du bouton Contact', () => {
  assert.equal(load('fr').nav.contactCta, 'Parler de votre projet')
  assert.equal(load('en').nav.contactCta, 'Talk about your project')
  assert.equal(load('nl').nav.contactCta, 'Vertel over uw project')
  for (const l of LOCALES) assert.equal(load(l).nav.contact, 'Contact')
})

test('i18n: accueil sans studio, trois piliers', () => {
  for (const l of LOCALES) {
    const m = load(l)
    assert.doesNotMatch(m.meta.homeTitle + m.meta.siteDescription, /studio/i, l)
    assert.deepEqual(Object.keys(m.home.pillars), ['dev', 'design', 'automation'], l)
    assert.equal(m.home.cards, undefined, l)
    for (const k of ['dev', 'design', 'automation']) assert.equal(m.home.pillars[k].label, m.nav[k], `${l} ${k}`)
  }
})
