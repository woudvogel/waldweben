# Waldweben, website

Website voor Waldweben, een vakantiehuis in de Harz, gebouwd met [Astro](https://astro.build) als statische site op Cloudflare.

## Lokaal draaien

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # bouwt naar ./dist
npm run preview  # bekijk de build
```

## Waar pas je wat aan?

| Wat                                | Bestand                 |
| ---------------------------------- | ----------------------- |
| Teksten, navigatie, contact        | `src/data/site.ts`      |
| Impressum- en Datenschutz-gegevens | `src/data/legal.ts`     |
| Beelden                            | `src/data/images.ts`    |
| Kleuren en typografie              | `src/styles/global.css` |

### Eigen beelden

Zet foto's in `public/images/` en gebruik in `src/data/images.ts` `local('/images/bestand.jpg', 'alt')`. Lever beelden bij voorkeur aan in ca. 2400 px breed, als `.jpg` of `.webp`.

### Contactformulier

Het formulier op `/kontakt/` post naar `/api/kontakt`. Dat wordt afgehandeld door een kleine Cloudflare Worker (`worker/index.ts`), die het bericht via Cloudflare Email Routing mailt naar `email` in `src/data/site.ts`.

Eenmalig nodig in het Cloudflare-dashboard:

1. Domein → **Email** → **Email Routing** aanzetten (Cloudflare voegt zelf de DNS-records toe).
2. Bij **Destination addresses** het adres uit `site.email` toevoegen en bevestigen.
3. In `worker/index.ts` staat de afzender (`formular@<domein>`); die moet op hetzelfde domein staan.

### Nog in te vullen

- Domein (`astro.config.mjs`, `worker/index.ts`)
- Contactgegevens in `src/data/site.ts` en `src/data/legal.ts` (alles tussen [haken])
- Ontwerp, teksten en beelden (stap 2 en 3 van het plan)
