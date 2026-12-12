# Waldweben

Astro-site voor Waldweben, een vakantiehuis in de Harz. Statisch, gehost op Cloudflare Workers (`npm run build`, output `dist`).
Opgezet vanuit dezelfde stack als woudvogel/werkstatt600.

- Hele site in het Duits (Sie-vorm); codecommentaar in het Nederlands.
- Teksten en instellingen centraal in `src/data/` (`site.ts`, `legal.ts`, `images.ts`).
- Geen cookies, geen analytics, lettertypen lokaal hosten. Verandert dat, pas dan `src/pages/datenschutz.astro` aan.
- Niets verzinnen: geen prijzen, recensies of voorzieningen die Peter niet heeft bevestigd.

## Design

Gebruik bij elk werk aan het uiterlijk van de site (nieuwe pagina's, secties, typografie, kleur, animatie, review) de skill `impeccable` in `.claude/skills/impeccable/`.
Bron: https://github.com/pbakaus/impeccable (Apache 2.0). Bijwerken: `npx impeccable install` vanuit de projectmap.
