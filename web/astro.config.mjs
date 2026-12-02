import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

const raizWeb = fileURLToPath(new URL('.', import.meta.url));

// Sitio estático: Astro genera las páginas al compilar y Netlify publica la carpeta dist.
// El dominio sale de SITE_URL (variable de entorno de Netlify); si no existe, usa la URL que
// Netlify asigna al sitio y, en local, una de ejemplo. Se usa en sitemap, canónicas y metadatos.
const site = (process.env.SITE_URL || process.env.URL || 'https://ejemplo.netlify.app').replace(/\/$/, '');

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (url) => !/\/(gracias|newsletter-gracias|newsletter-error|404|condiciones)\/?$/.test(url),
    }),
  ],
  vite: {
    server: { fs: { allow: [raizWeb] } },
    plugins: [{
      name: 'quitar-dependencias-de-barra-astro',
      enforce: 'post',
      configResolved(config) {
        config.optimizeDeps.include = (config.optimizeDeps.include ?? [])
          .filter((id) => !id.includes('aria-query') && !id.includes('axobject-query'));
      },
    }],
  },
});
