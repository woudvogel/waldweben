// @ts-check
import { defineConfig } from 'astro/config';

// Statische output voor Cloudflare (build: `npm run build`, map: `dist`).
// TODO: definitief domein invullen zodra het bekend is.
export default defineConfig({
  site: 'https://waldweben.de',
  output: 'static',
  trailingSlash: 'ignore',
});
