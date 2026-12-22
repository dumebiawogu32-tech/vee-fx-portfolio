import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
  The site's full web address, used for link previews (og:image needs a full URL).
  On Vercel it's picked up automatically from the production domain; set SITE_URL
  yourself to override it (for example once you add a custom domain).
*/
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '');

const fillSiteUrl = () => ({
  name: 'fill-site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
});

export default defineConfig({
  plugins: [react(), fillSiteUrl()],
  server: { port: 5173 },
});
