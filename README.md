# Pangkreas — Technology that works

Bilingual (English / Bahasa Indonesia) landing page for Pangkreas, a technology and business group operating across connectivity, devices, infrastructure, software, media, and research. English is the default; a visitor's choice is remembered in `localStorage`.

Built on the [`pangkreas/react-vite-tailwind-template`](https://github.com/pangkreas/react-vite-tailwind-template) starter. See [ARCHITECTURE.md](./ARCHITECTURE.md) for the folder and dependency rules.

## Tech stack

- React 19, Vite, TypeScript
- Tailwind CSS 4
- React Router
- TanStack React Query + Axios (contact form submission)
- Zustand (language preference, persisted to `localStorage`)
- lucide-react icons

## Local development

Requires Node.js 22.12+ and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

## Scripts

```bash
npm run dev        # dev server
npm run lint       # ESLint
npm run typecheck  # TypeScript project build check
npm run build      # typecheck + production build to dist/
npm run preview    # serve dist/ locally
```

## Routes

| Path                 | Page                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| `/`                  | Home: hero, business units, IT Solutions, philosophy, ecosystem      |
| `/services`          | Services overview: all business units + IT Solutions approach        |
| `/services/:unitId`  | Business unit detail (`connectivity`, `device-center`, `digital-infrastructure`, `digital-media-agency`, `it-solutions`, `research-lab`) |
| `/about`             | About: intro, philosophy, ecosystem                                  |
| `/blog`              | Blog (placeholder until posts exist)                                 |
| `/contact?unit=<id>` | Contact form, preselecting a unit (or `general`)                     |
| `/privacy`           | Privacy Policy (EN/ID, with `[TO CONFIRM: …]` placeholders to fill in) |
| `/cookies`           | Cookie Policy (EN/ID)                                                |

The header nav is Home · Services · About · Blog · Contact. Blog, Contact and the legal pages are code-split and load on first visit. The footer links to the legal pages and reopens the cookie preferences.

Unknown paths get a real `404` from nginx (with a `noindex` page that sends the visitor home). Home sections are linked as `/#what-we-do`, `/#it-solutions`, `/#philosophy`, `/#ecosystem`.

## Project structure

```txt
src/
  app/          Router and providers
  assets/       Images (imported, so they are hashed at build time)
  components/   Template UI primitives and common components
  constants/    App info, routes, business unit ids and images
  features/
    home/       Home page (hero, closing call-to-action)
    services/   Services overview, unit pages, business units list, IT Solutions section
    about/      About page, philosophy and ecosystem sections
    blog/       Blog page
    contact/    Contact page, form, API call and validation
  hooks/        Shared hooks, including useTranslation
  layouts/      Site layout, header, footer
  lib/          Axios, React Query, env reader, cn helper
  locales/      Translation schema and id/en copy
  stores/       Global Zustand stores (language)
  styles/       Tailwind entry and global styles
```

All copy lives in `src/locales/id.ts` and `src/locales/en.ts`, typed by `src/locales/types.ts`. Add a key to the schema first and TypeScript will flag any locale missing it.

## Brand

- Logo icon: `BrandMark` (`src/components/common/BrandMark.tsx`), an SVG traced from the logo without the wordmark. The same artwork is in `src/assets/brand-mark.svg`.
- Colors are Tailwind theme tokens in `src/styles/globals.css`: `brand-50`…`brand-900` (logo blues, `brand-500` = `#4A7598`) and the neutrals `ink`, `muted`, `subtle`, `faint`, `line`, `canvas`, `surface`, `chip`, `night`. Use these instead of raw hex values.

## Motion

- Sections fade up as they scroll into view via `Reveal` (`src/components/common/Reveal.tsx`); pass `delay` to stagger lists.
- Pages fade in on navigation; the hero photo eases in with a slow zoom.
- The header has no bottom border. It fades out while scrolling down and back in when scrolling up.
- Easing and keyframes live in `src/styles/globals.css` (`ease-smooth` is the site-wide default). Everything is disabled under `prefers-reduced-motion`.

## Environment variables

Vite exposes every `VITE_` variable to the browser. Never put secrets in them.

| Variable               | Purpose                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `VITE_APP_NAME`        | Brand name shown in header and footer (default `Pangkreas`)                                  |
| `VITE_APP_DESCRIPTION` | Short description                                                                           |
| `VITE_API_BASE_URL`    | Base URL for the shared Axios client                                                        |
| `VITE_CONTACT_API_URL` | Full URL the contact form `POST`s to. If empty, the form opens the visitor's email app instead |
| `VITE_CONTACT_EMAIL`   | Public contact address (default `contact@pangkreas.com`); also used in the Organization JSON-LD |
| `VITE_UMAMI_WEBSITE_ID` | Umami website ID. Empty = analytics off                                                   |
| `VITE_UMAMI_SCRIPT_URL` | Umami tracker URL, e.g. `https://cloud.umami.is/script.js` or `https://<umami-host>/script.js`. Empty = analytics off |
| `VITE_UMAMI_DOMAINS`   | Hostnames to count, comma separated (default `pangkreas.com`)                                |

In Docker and CI these are build arguments (see `Dockerfile`), filled from the repository's GitHub Actions **variables** of the same names. `CSP_EXTRA_CONNECT_SRC` (build argument only) adds origins to the Content-Security-Policy: set it to `https://gateway.umami.is` when using Umami Cloud, whose tracker sends events there.

### Contact API

When `VITE_CONTACT_API_URL` is set, the form sends:

```json
{
  "name": "string",
  "emailOrPhone": "string",
  "unit": "connectivity | device-center | digital-infrastructure | digital-media-agency | it-solutions | research-lab | general",
  "message": "string",
  "locale": "id | en",
  "source": "website-contact"
}
```

Any 2xx response counts as success. The backend is responsible for validation, rate limiting, spam protection and CORS.

## SEO

- `src/constants/seo.ts` holds the title, description and indexability of every public route.
- At build time, the `prerenderRoutes` plugin in `vite.config.ts` writes `dist/<route>.html` for each route with its title, description, canonical URL, robots, Open Graph and Twitter tags (plus Organization JSON-LD on `/`), and generates `dist/sitemap.xml` from the indexable routes. `usePageMeta` keeps the head in step during client-side navigation.
- When adding a page: add it to `ROUTES`, the router, and `PAGE_META`.
- `/blog` is `noindex` and left out of the sitemap until it has posts.
- `public/og-image.png` (1200×630) and `public/logo.png` are rendered from the brand mark; replace `og-image.png` with a designed one whenever available.

## Analytics and cookie consent

- `src/features/consent/` holds the consent store (localStorage key `pangkreas_consent`, versioned), the banner, the preferences dialog and the tracking hook. Categories: necessary (always on), analytics (off until allowed), marketing (not used, always off).
- `src/lib/analytics.ts` injects the Umami script only after analytics consent and only when configured. Auto-tracking is off; the site sends page views itself plus `scroll_25/50/75/90` (once per page view), `service_view`, `contact_cta_clicked`, `contact_form_started`, `contact_form_submitted`. Event data is limited to paths and fixed labels, never form contents.
- Withdrawing consent stops all further sends and sets Umami's `umami.disabled` flag. `toGoogleConsentMode()` maps the choices to Google Consent Mode v2 if Google tags are ever added.
- Bump `CONSENT_VERSION` in `consent-store.ts` when categories or purposes change, so visitors are asked again, and update `/cookies`.

## Deployment

`Dockerfile` builds the site and serves `dist/` with nginx on port 3000. `nginx.conf` serves the prerendered pages at clean URLs, returns real 404s, caches hashed assets for a year, and 301-redirects trailing slashes and the previous site's routes. `docker/security-headers.conf` sets the security headers (CSP, HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy); the Dockerfile adds the analytics and contact API origins to the CSP. Pushing to `main` runs lint and build, then publishes `ghcr.io/pangkreas/pangkreas-landing-page`.

```bash
docker build -t pangkreas-landing-page .
docker run --rm -p 3000:3000 pangkreas-landing-page
```
