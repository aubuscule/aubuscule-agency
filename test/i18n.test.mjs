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

test('i18n: /dev réalisations et méta', () => {
  for (const l of LOCALES) {
    const d = load(l).dev
    assert.deepEqual(Object.keys(d.showcase.items), ['remplate', 'aubuscores', 'detour', 'einkPlanner', 'zonesTonales'], l)
    assert.equal(d.showcase.items.aubuscores.linkHref, 'https://aubuscule.gumroad.com/l/aubuscores')
    assert.equal(d.showcase.items.detour.linkHref, 'https://detour.aubuscule.com')
    assert.equal(d.showcase.items.remplate.linkHref, '/products/remplate')
    assert.equal(d.showcase.items.zonesTonales.linkHref, '/products/zones-tonales')
    assert.equal(d.showcase.items.einkPlanner.linkHref, null)
    assert.equal(d.contact.form, undefined, l)
    assert.equal(d.why, undefined, l)
    // Voix : la page parle au « on » / « we » / « wij », comme l'accueil (décision de Boris, PR 25).
    assert.doesNotMatch(JSON.stringify(d), { fr: /\b([Jj]e|[Mm]oi)\b|\b[Jj]’|-moi\b/, en: /\b(I|me|my|My)\b|\bI’/, nl: /\b([Ii]k|mij|me|mijn|Mijn)\b/ }[l], l)
  }
  assert.equal(load('fr').dev.meta.title, 'Logiciel sur mesure et applications')
  assert.equal(load('en').dev.meta.title, 'Custom software and apps')
  assert.equal(load('nl').dev.meta.title, 'Software op maat en apps')
})

test('i18n: /design', () => {
  for (const l of LOCALES) {
    const d = load(l).design
    assert.deepEqual(Object.keys(d.offers).filter((k) => !['eyebrow', 'h2', 'lead'].includes(k)), ['identity', 'site'], l)
    assert.deepEqual(Object.keys(d.work).filter((k) => !['eyebrow', 'h2', 'lead'].includes(k)), ['remplate', 'zonesTonales'], l)
    assert.deepEqual(Object.keys(d.process.steps), ['s1', 's2', 's3', 's4', 's5'], l)
    assert.deepEqual(Object.keys(d.sheet.routes), ['trait', 'gaffer', 'placeLibre', 'strates'], l)
    // Plus de collaborateur son, plus d'offre audio-vidéo : /design ne parle que d'image.
    assert.equal(d.collaborator, undefined, l)
    assert.deepEqual(Object.keys(d.process.steps.s1), ['num', 'title', 'text', 'tag'], l)
    assert.doesNotMatch(
      JSON.stringify(d) + JSON.stringify(load(l).home.pillars.design) + JSON.stringify(load(l).testimonials),
      /\bEPK|clip|\bmix|mastering|audio|vid[eé]o|Éric|geluid|opname|epk\.aubuscule|studio/i,
      l,
    )
    assert.deepEqual(Object.keys(load(l).testimonials.roles), ['yovanny', 'guy', 'rakel', 'fabrice'], l)
    // Le prix de l'offre une page est un « à partir de » : on garde le montant de base, plus de prix fixe.
    assert.match(d.offers.site.price, { fr: /^À\u00a0partir\u00a0de\u00a0600\u00a0€$/, en: /^From\u00a0600\u00a0€$/, nl: /^Vanaf\u00a0600\u00a0€$/ }[l], l)
    assert.match(d.offers.site.turnaround, { fr: /^À\u00a0partir\u00a0de\u00a0deux\u00a0semaines/, en: /^From\u00a0two\u00a0weeks/, nl: /^Vanaf\u00a0twee\u00a0weken/ }[l], l)
    // Pas de tiret cadratin dans les textes.
    assert.doesNotMatch(JSON.stringify(d), /—/, l)
    // Les anciens namespaces d'/agency, /epk et /products sont retirés.
    for (const k of ['hero', 'services', 'team', 'contact', 'form', 'epk', 'products']) assert.equal(load(l)[k], undefined, `${l}.${k}`)
    assert.equal(load(l).nav.agency, undefined, l)
    assert.equal(load(l).meta.agencyTitle, undefined, l)
    // Voix : « on » / « we » / « wij », comme l'accueil et /dev (décision de Boris).
    assert.doesNotMatch(JSON.stringify(d), { fr: /\b([Jj]e|[Mm]oi)\b|\b[Jj]’|-moi\b/, en: /\b(I|me|my|My)\b|\bI’/, nl: /\b([Ii]k|mij|me|mijn|Mijn)\b/ }[l], l)
  }
  assert.equal(load('fr').design.meta.title, 'Identité visuelle, logo et site web')
  assert.equal(load('en').design.meta.title, 'Visual identity, logo and website')
  assert.equal(load('nl').design.meta.title, 'Visuele identiteit, logo en website')
})
