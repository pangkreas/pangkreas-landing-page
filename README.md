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

The header nav is Home · Services · About · Blog · Contact. Blog and Contact are code-split and load on first visit.

Unknown paths redirect to `/`. Home sections are linked as `/#what-we-do`, `/#it-solutions`, `/#philosophy`, `/#ecosystem`.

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
| `VITE_CONTACT_EMAIL`   | Public contact address (default `contact@pangkreas.com`)                                     |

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

## Deployment

`Dockerfile` builds the site and serves `dist/` with nginx on port 3000 (`nginx.conf` provides the SPA fallback, asset caching, security headers, and 301 redirects from the previous site's routes). Pushing to `main` runs lint and build, then publishes `ghcr.io/pangkreas/pangkreas-landing-page`.

```bash
docker build -t pangkreas-landing-page .
docker run --rm -p 3000:3000 pangkreas-landing-page
```
