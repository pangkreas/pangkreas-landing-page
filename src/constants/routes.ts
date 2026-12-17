import type { ContactUnit, UnitId } from './units'

export const ROUTES = {
  home: '/',
  services: '/services',
  service: '/services/:unitId',
  about: '/about',
  blog: '/blog',
  contact: '/contact',
  privacy: '/privacy',
  cookies: '/cookies',
} as const

export const SECTION_IDS = {
  whatWeDo: 'what-we-do',
  itSolutions: 'it-solutions',
  philosophy: 'philosophy',
  ecosystem: 'ecosystem',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

export function serviceRoute(unitId: UnitId) {
  return `/services/${unitId}`
}

export function contactRoute(unit?: ContactUnit) {
  return unit ? `${ROUTES.contact}?unit=${unit}` : ROUTES.contact
}

export function sectionRoute(sectionId: SectionId) {
  return `${ROUTES.home}#${sectionId}`
}

export type AppRouteKey = keyof typeof ROUTES
export type AppRoutePath = (typeof ROUTES)[AppRouteKey]
