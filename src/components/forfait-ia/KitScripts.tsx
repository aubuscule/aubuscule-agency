'use client'

import { useEffect } from 'react'

// The tasteskill kit's motion layer and moments rewrite the DOM (word spans, classes), so they
// load only after React has hydrated the page; loaded earlier they break hydration.
const MODULES = ['/assets/motion/motion.js', '/assets/moments/moments.js', '/assets/diagrams/mount.js']

export function KitScripts() {
  useEffect(() => {
    for (const src of MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) continue
      const s = document.createElement('script')
      s.type = 'module'
      s.src = src
      document.body.appendChild(s)
    }
  }, [])
  return null
}
