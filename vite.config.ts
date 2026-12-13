import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { site } from './src/config/site'
import { es } from './src/i18n/es'
import { en } from './src/i18n/en'
import { sections } from './src/config/sections'
import { profile } from './src/content/profile'
import { existsSync } from 'node:fs'
export default defineConfig(({ mode }) => {
  const base = loadEnv(mode, process.cwd()).VITE_BASE || '/'
  const canonical = site.domain ? new URL(base, site.domain).href : ''
  const t = { es, en }[site.initial]
  const escape = (s: string) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  const title = escape(site.name + ' — ' + t.title)
  const desc = escape(t.description)
  return {
    base,
    define: {
      __CV__: JSON.stringify(
        Object.fromEntries(Object.entries(site.cv).filter(([, p]) => existsSync('public/' + p))),
      ),
    },
    plugins: [
      react(),
      tailwind(),
      {
        name: 'profile',
        transformIndexHtml(html) {
          return html.replace('lang="es"', 'lang="' + site.initial + '"').replace(
            '<!--profile-->',
            `
${sections.find((row) => row.visible)?.key === 'about' ? '<link rel="preload" as="image" fetchpriority="high" href="' + base + profile.portrait.src + '" imagesrcset="' + base + profile.portrait.small + ' 640w, ' + base + profile.portrait.src + ' ' + profile.portrait.width + 'w" imagesizes="(max-width: 760px) 95vw, (max-width: 1400px) 44vw, 600px">' : ''}
<title>${title}</title><meta name="description" content="${desc}"><link rel="icon" href="${base + site.icon}">
<meta property="og:title" content="${title}"><meta property="og:type" content="profile"><meta property="og:locale" content="${site.initial === 'es' ? 'es_MX' : 'en_US'}"><meta property="og:description" content="${desc}">
${canonical ? '<link rel="canonical" href="' + canonical + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + canonical + profile.portrait.src + '">' : ''}
<script>let theme='${site.theme}';if(window.matchMedia)theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';try{const saved=localStorage.getItem('theme');if(['light','dark'].includes(saved))theme=saved}catch{}document.documentElement.dataset.theme=theme</script>`,
          )
        },
        generateBundle() {
          if (canonical)
            this.emitFile({
              type: 'asset',
              fileName: 'sitemap.xml',
              source:
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                escape(canonical) +
                '</loc></url></urlset>',
            })
        },
      },
    ],
    test: { environment: 'jsdom', setupFiles: ['tests/setup.ts'] },
  }
})
