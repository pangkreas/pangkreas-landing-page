import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import {
  canonicalUrl,
  findPageMeta,
  NOT_FOUND_META,
  PAGE_META,
  renderHeadTags,
  type PageMeta,
} from './src/constants/seo.ts'

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/

/**
 * Writes the page-specific head tags into index.html, then, after the build,
 * one `<route>.html` per public route plus `404.html` and `sitemap.xml`.
 * nginx serves `/about` from `about.html`, so every page arrives with its own
 * title, description, canonical URL and social tags before any JavaScript runs.
 */
function prerenderRoutes(contactEmail: string): Plugin {
  let outDir = 'dist'
  const withMeta = (html: string, meta: PageMeta) =>
    html.replace(SEO_BLOCK, `<!-- seo:start -->\n    ${renderHeadTags(meta, contactEmail)}\n    <!-- seo:end -->`)

  return {
    name: 'pangkreas:prerender-routes',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html, context) {
      // In dev, the SPA fallback serves index.html for every path, so use the requested one.
      return withMeta(html, findPageMeta(context.originalUrl?.split(/[?#]/)[0] ?? '/'))
    },
    async writeBundle() {
      const shell = await readFile(path.join(outDir, 'index.html'), 'utf8')

      for (const meta of [...PAGE_META, NOT_FOUND_META]) {
        if (meta.path === '/') continue
        const file = path.join(outDir, `${meta.path}.html`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, withMeta(shell, meta))
      }

      const urls = PAGE_META.filter((meta) => meta.indexable)
        .map((meta) => `  <url><loc>${canonicalUrl(meta.path)}</loc></url>`)
        .join('\n')
      await writeFile(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'VITE_')

  return {
    root: import.meta.dirname,
    build: {
      outDir: 'dist',
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      prerenderRoutes(env.VITE_CONTACT_EMAIL?.trim() || 'contact@pangkreas.com'),
    ],
  }
})
