'use client'

import { useEffect } from 'react'

// The tasteskill kit's motion layer and moments rewrite the DOM (word spans, classes), so they
// load only after React has hydrated the page; loaded earlier they break hydration.
//
// The kit files are ES modules that start themselves when first evaluated, and a module is evaluated
// once per document. On a Next.js client navigation there is no document load, so appending the
// <script> tags again does nothing the second time and the diagram stays an empty box (it only
// showed after a full reload). We import() the modules instead (cached, one instance each) and drive
// their public API on every mount, then tear the instances down on unmount so repeated navigation
// leaks no observers or nodes.
const MOTION = '/assets/motion/motion.js'
const MOMENTS = '/assets/moments/moments.js'
const DIAGRAMS = '/assets/diagrams/diagram.js'

type Fn = (...a: unknown[]) => unknown
type Mod = Record<string, Fn>

// webpackIgnore: static files served from /public, not bundled modules.
const load = (src: string) => import(/* webpackIgnore: true */ src) as Promise<Mod>

// Modules whose self-start already ran in this document: a later mount must start them by hand.
const started = new Set<string>()

export function KitScripts() {
  useEffect(() => {
    let cancelled = false
    // What the page's inline head script sets on a full load; it does not run on a client navigation.
    const html = document.documentElement
    html.setAttribute('data-motion', '')
    html.setAttribute('data-type', 'service')
    html.classList.add('mo-js')

    ;(async () => {
      const again = (src: string) => { const had = started.has(src); started.add(src); return had }
      const motionAgain = again(MOTION)
      const momentsAgain = again(MOMENTS)
      const [motion, moments, dg] = await Promise.all([load(MOTION), load(MOMENTS), load(DIAGRAMS)])
      if (cancelled) return
      if (motionAgain) motion.refresh()
      if (momentsAgain) { moments.unmountAll(); moments.mountAll() }
      // diagram.js has no self-start (mount.js is the one-line starter), so it is mounted here.
      await dg.auto(document)
    })().catch((e) => console.warn('kit scripts:', e))

    return () => {
      cancelled = true
      const w = window as unknown as { TPDiagram?: { instances: Set<{ destroy(): void }> } }
      w.TPDiagram?.instances.forEach((d) => d.destroy())
      load(MOMENTS).then((m) => m.unmountAll()).catch(() => {})
    }
  }, [])
  return null
}
