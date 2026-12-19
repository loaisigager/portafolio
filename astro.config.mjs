import { defineConfig } from 'astro/config';

// En Vercel se usa el dominio de producción del proyecto; en local, el servidor de desarrollo.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: dominio ? `https://${dominio}` : 'http://localhost:4321',
  devToolbar: { enabled: false },
});
