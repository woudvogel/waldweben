// @ts-check
import { defineConfig } from 'astro/config';

// Statische output voor Cloudflare (build: `npm run build`, map: `dist`).
export default defineConfig({
  site: 'https://waldweben.com',
  output: 'static',
  trailingSlash: 'ignore',
});
