import { INSTAGRAM_URL, LINKEDIN_URL, SITE_URL } from './site'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`

// Emitted on every page by the locale layout, so the other JSON-LD blocks can
// point at it by @id. Only what the footer of every page shows.
export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Aubuscule',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  email: 'contact@aubuscule.com',
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
}
