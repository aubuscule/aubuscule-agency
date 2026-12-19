#!/usr/bin/env node
/**
 * HTTP smoke test. Usage: node scripts/smoke-routes.mjs <baseUrl>
 * Checks each expectation in scripts/smoke-expectations.mjs:
 *   status (number or array), location (path or absolute URL),
 *   contains / notContains (strings in the body), match / notMatch (RegExp),
 *   count: { pattern: RegExp, n: number } (exact number of matches),
 *   follow (one redirect hop must land on a 200).
 */
import { expectations } from './smoke-expectations.mjs'

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '')

function samePlace(actual, expected) {
  if (!actual) return false
  if (actual === expected) return true
  try {
    const a = new URL(actual, base)
    const e = new URL(expected, base)
    return a.pathname.replace(/\/$/, '') === e.pathname.replace(/\/$/, '') &&
      (expected.startsWith('/') || a.host === e.host)
  } catch {
    return false
  }
}

async function check(exp) {
  const errors = []
  const res = await fetch(base + exp.path, { redirect: 'manual' })
  const statuses = Array.isArray(exp.status) ? exp.status : [exp.status ?? 200]
  if (!statuses.includes(res.status)) errors.push(`status ${res.status}, attendu ${statuses.join(' ou ')}`)
  const location = res.headers.get('location')
  if (exp.location && !samePlace(location, exp.location)) {
    errors.push(`location ${location}, attendu ${exp.location}`)
  }
  if (exp.follow && location) {
    const next = await fetch(new URL(location, base + exp.path), { redirect: 'manual' })
    if (next.status !== 200) errors.push(`après redirection : ${next.status}, attendu 200 en une étape`)
  }
  const needsBody = exp.contains || exp.notContains || exp.match || exp.notMatch || exp.count
  if (needsBody) {
    const body = await res.text()
    for (const s of exp.contains ?? []) if (!body.includes(s)) errors.push(`absent : ${s}`)
    for (const s of exp.notContains ?? []) if (body.includes(s)) errors.push(`présent : ${s}`)
    for (const r of [].concat(exp.match ?? [])) if (!r.test(body)) errors.push(`motif absent : ${r}`)
    for (const r of [].concat(exp.notMatch ?? [])) if (r.test(body)) errors.push(`motif présent : ${r}`)
    for (const c of [].concat(exp.count ?? [])) {
      const n = (body.match(new RegExp(c.pattern.source, 'g')) ?? []).length
      if (n !== c.n) errors.push(`${c.pattern} : ${n} occurrence(s), attendu ${c.n}`)
    }
  }
  return errors
}

let failures = 0
for (const exp of expectations) {
  let errors
  try {
    errors = await check(exp)
  } catch (e) {
    errors = [`erreur réseau : ${e.message}`]
  }
  if (errors.length) {
    failures++
    console.log(`ÉCHEC ${exp.path}${exp.label ? ` (${exp.label})` : ''}\n  - ${errors.join('\n  - ')}`)
  }
}
console.log(`${expectations.length} attentes, ${failures} échec(s)`)
process.exit(failures ? 1 : 0)
