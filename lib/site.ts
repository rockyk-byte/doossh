/**
 * Central site configuration.
 *
 * Values set to `null` have not been supplied yet. Components only render
 * them once they are filled in, so no unverified details reach the page.
 */

export const site = {
  name: 'DOOSSH',
  tagline: "Your city's best food, nights & celebrations — one app.",
  description:
    'DOOSSH is a lifestyle super app to discover restaurants, reserve tables, unlock live countdown offers, use Self Pickup, book event tickets and find celebration venues.',
}

export const appLinks: { googlePlay: string | null; appStore: string | null } = {
  googlePlay: null,
  appStore: null,
}

export const contact: {
  email: string | null
  businessEmail: string | null
  phone: string | null
  address: string | null
} = {
  email: null,
  businessEmail: null,
  phone: null,
  address: null,
}

export const socialLinks: { label: string; href: string }[] = []

/**
 * Form submission endpoints. No backend integration exists in this project
 * yet, so forms validate input and then explain that online submission is
 * not connected. Add the existing endpoint URL here to enable submission.
 */
export const formEndpoints: { businessListing: string | null; contact: string | null } = {
  businessListing: null,
  contact: null,
}

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Eat-In', href: '/eat-in' },
  { label: 'Club-In', href: '/party-events' },
  { label: 'Party-In', href: '/hotels-venues' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerNav = [
  {
    title: 'Explore',
    links: [
      { label: 'Eat-In', href: '/eat-in' },
      { label: 'Club-In', href: '/party-events' },
      { label: 'Party-In', href: '/hotels-venues' },
      { label: 'Hotels & Venues', href: '/hotels-venues' },
    ],
  },
  {
    title: 'For Businesses',
    links: [
      { label: 'For Businesses', href: '/for-businesses' },
      { label: 'List Your Business', href: '/list-your-business' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help', href: '/help' },
      { label: 'Support', href: '/support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Data Deletion', href: '/data-deletion' },
      { label: 'Refunds', href: '/refunds' },
    ],
  },
]
