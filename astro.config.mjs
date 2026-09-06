import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import { fileURLToPath } from 'node:url'

// Toolisme rebuilt on Astro (static SSG). Crawlers get full HTML at build time.
// Sitemap is hand-maintained at public/sitemap.xml (no trailing slash, matching
// internal links). Auto-generation was removed 2026-09-06: @astrojs/sitemap emits
// trailing-slash URLs that conflicted with the site's own link style.
// `site` is kept because Layout.astro uses it to build canonical URLs.
export default defineConfig({
  site: 'https://toolisme.com',
  integrations: [react()],
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
})
