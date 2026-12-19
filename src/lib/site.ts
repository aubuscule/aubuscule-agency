// Canonical production origin. Single domain, path-based routing.
export const SITE_URL = 'https://www.aubuscule.com'

// Booking page for sales conversations (not for product support).
export const BOOKING_URL = 'https://cal.com/aubuscule/quick-call'

// Social profiles shown in the footer and in the Organization JSON-LD.
export const INSTAGRAM_URL = 'https://www.instagram.com/aubuscule_agency/'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/borisrorsvort/'

// Transversale block on /design: off unless the build sets NEXT_PUBLIC_SHOW_TRANSVERSALE=1.
// Production never sets it without the go-ahead of Boris, then of Nola and Laurence.
export const SHOW_TRANSVERSALE = process.env.NEXT_PUBLIC_SHOW_TRANSVERSALE === '1'
