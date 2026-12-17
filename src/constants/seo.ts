/**
 * Search and social metadata for every public route.
 *
 * Used in two places: `usePageMeta` updates the document head on client-side
 * navigation, and the `prerenderRoutes` plugin in `vite.config.ts` writes one
 * HTML file per route with these tags, so crawlers and link previews see the
 * right metadata without running JavaScript. That plugin loads this file in
 * Node, so it must not import anything (unit names are repeated here for
 * that reason; keep them in step with `src/locales/en.ts`).
 *
 * Metadata is in English only: the site has one URL per page and the
 * language switch is a client-side preference.
 */
export const SITE_URL = 'https://pangkreas.com'
export const SITE_NAME = 'Pangkalan Kreasi'
export const SITE_ALTERNATE_NAME = 'Pangkreas'
export const OG_IMAGE_PATH = '/og-image.png'
export const LOGO_PATH = '/logo.png'

export type PageMeta = {
  path: string
  title: string
  description: string
  /** Kept out of the index and the sitemap when false. */
  indexable: boolean
}

const HOME_META: PageMeta = {
  path: '/',
  title: 'Pangkalan Kreasi | IT Solutions & Technology Services',
  description:
    'Pangkalan Kreasi provides IT solutions, technology consulting, software development, system integration, and continuous improvement.',
  indexable: true,
}

const UNIT_DESCRIPTIONS: Record<string, [name: string, description: string]> = {
  connectivity:
    ['Connectivity', 'Connectivity at Pangkalan Kreasi: pulsa, data, top-up and other digital connectivity services for individuals and businesses.'],
  'device-center':
    ['Device Center', 'Device Center at Pangkalan Kreasi: buy, sell, service and maintain laptops, PCs, networking equipment and other devices.'],
  'digital-infrastructure':
    ['Digital Infrastructure', 'Digital Infrastructure at Pangkalan Kreasi: structured cabling, office telephony, networking and local servers, moving toward IaaS.'],
  'digital-media-agency':
    ['Digital Media Agency', 'Digital Media Agency at Pangkalan Kreasi: digital content, media production, creative services and digital presence.'],
  'it-solutions':
    ['IT Solutions', 'IT Solutions at Pangkalan Kreasi: software development and technology solutions, starting from understanding your problem first.'],
  'research-lab':
    ['Research Lab', 'Research Lab at Pangkalan Kreasi: research, experimentation, prototyping and exploration of practical emerging technologies.'],
}

const UNIT_META: PageMeta[] = Object.entries(UNIT_DESCRIPTIONS).map(([id, [name, description]]) => ({
  path: `/services/${id}`,
  title: `${name} | ${SITE_NAME}`,
  description,
  indexable: true,
}))

export const PAGE_META: PageMeta[] = [
  HOME_META,
  {
    path: '/services',
    title: `Services | ${SITE_NAME}`,
    description:
      'Explore Pangkalan Kreasi services: IT solutions, digital infrastructure, connectivity, device center, digital media, and research.',
    indexable: true,
  },
  ...UNIT_META,
  {
    path: '/about',
    title: `About | ${SITE_NAME}`,
    description:
      'About Pangkalan Kreasi (Pangkreas): a technology company helping people and businesses explore ideas, solve technical problems and build working systems.',
    indexable: true,
  },
  {
    // No posts yet: an empty listing is thin content, so keep it out of the index until there are.
    path: '/blog',
    title: `Blog | ${SITE_NAME}`,
    description:
      'Notes from the field by Pangkalan Kreasi: projects, lessons learned, and how we approach technology problems.',
    indexable: false,
  },
  {
    path: '/contact',
    title: `Contact | ${SITE_NAME}`,
    description:
      'Contact Pangkalan Kreasi to discuss a technology idea, a technical problem, custom software, system integration or automation.',
    indexable: true,
  },
  {
    path: '/privacy',
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'How Pangkalan Kreasi collects, uses and protects personal data from website visitors and people who contact us.',
    indexable: true,
  },
  {
    path: '/cookies',
    title: `Cookie Policy | ${SITE_NAME}`,
    description:
      'Which cookies and similar technologies the Pangkalan Kreasi website uses, and how to change your preferences.',
    indexable: true,
  },
]

export const NOT_FOUND_META: PageMeta = {
  path: '/404',
  title: `Page not found | ${SITE_NAME}`,
  description: HOME_META.description,
  indexable: false,
}

export function findPageMeta(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  return PAGE_META.find((meta) => meta.path === path) ?? NOT_FOUND_META
}

export function canonicalUrl(path: string) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${LOGO_PATH}`,
} as const

/** The tags that differ per page, as one HTML string. */
export function renderHeadTags(meta: PageMeta, contactEmail?: string) {
  const url = canonicalUrl(meta.path)
  const image = `${SITE_URL}${OG_IMAGE_PATH}`
  const robots = meta.indexable ? 'index, follow' : 'noindex, follow'
  const jsonLd = meta.path === '/'
    ? `\n    <script type="application/ld+json">${JSON.stringify(
        contactEmail ? { ...ORGANIZATION_JSON_LD, email: contactEmail } : ORGANIZATION_JSON_LD,
      ).replace(/</g, '\\u003c')}</script>`
    : ''

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    meta.indexable ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${SITE_NAME} logo" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
    .filter(Boolean)
    .join('\n    ') + jsonLd
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
