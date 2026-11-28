// @ts-check
import { defineConfig } from 'astro/config';

/*
 * SITE_URL y BASE_PATH los completa automáticamente GitHub Actions al publicar
 * (ver .github/workflows/deploy.yml). En tu computadora no hace falta tocarlos.
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
